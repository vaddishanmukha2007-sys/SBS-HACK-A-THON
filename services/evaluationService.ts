// Fix: Import GoogleGenAI and Type for making API calls and defining schemas.
import { GoogleGenAI, Type } from "@google/genai";
// Fix: Import types from the newly created types.ts file.
import type { EvaluationResult } from '../types';
import { Verdict } from '../types';
import { saveFile } from './fileStorageService';

export const evaluateResumes = async (
  jobTitle: string,
  jobDescription: File,
  resumes: File[]
): Promise<{ results: EvaluationResult[]; summary: string }> => {
  // Fix: Initialize the GoogleGenAI client with the API key from environment variables as per guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

  const jdText = await jobDescription.text();
  saveFile('jobDescription', jobDescription.name, jdText);

  const resumeTexts = await Promise.all(resumes.map(async (resume) => {
    const content = await resume.text();
    // Use the filename without extension as the candidate name fallback
    const name = resume.name.replace(/\.(pdf|docx)$/i, '').replace(/_/g, ' ');
    saveFile('resume', resume.name, content);
    return { name, content };
  }));

  const evaluationPrompt = `
    You are an expert HR professional and talent acquisition specialist with years of experience.
    Your task is to evaluate a list of resumes for the position of **${jobTitle}** against the given job description.
    Analyze each resume thoroughly and provide a detailed evaluation in JSON format.

    **Job Description:**
    ---
    ${jdText}
    ---

    **Resumes to Evaluate:**
    ---
    ${resumeTexts.map((r, i) => `
    Resume ${i + 1} (Candidate Name from filename: ${r.name}):
    ${r.content}
    ---`).join('\n')}

    For each resume, you must provide the following information:
    1.  **candidateName**: The name of the candidate, taken from the filename provided above. Do not try to extract it from the resume content.
    2.  **score**: An integer score from 0 to 100 representing how well the candidate's experience and skills match the job description. A score of 100 is a perfect match.
    3.  **verdict**: Your professional verdict. Must be one of three values: "High", "Medium", or "Low".
        - "High": The candidate is a strong match and should be interviewed.
        - "Medium": The candidate has potential but may be missing some key qualifications.
        - "Low": The candidate is not a good match for this role.
    4.  **feedback**: A concise, personalized paragraph of constructive feedback for the candidate. Explain the reasoning for the score and verdict. Highlight strengths and suggest areas for improvement relevant to the job.
    5.  **gaps**: A list of 3-5 bullet points identifying specific missing skills, experiences, or qualifications based on the job description.

    Return your response as a single JSON array of objects, where each object represents the evaluation for one resume. Do not include any text or markdown formatting before or after the JSON array. The order of results in the array must match the order of resumes provided.
  `;

  // Fix: Define the expected JSON output schema for the model to ensure structured responses.
  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        candidateName: { type: Type.STRING },
        score: { type: Type.INTEGER },
        verdict: { 
          type: Type.STRING,
          description: 'Must be one of "High", "Medium", or "Low".'
        },
        feedback: { type: Type.STRING },
        gaps: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["candidateName", "score", "verdict", "feedback", "gaps"],
    },
  };

  try {
    // Fix: Call the Gemini API using ai.models.generateContent with the correct model and configuration.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: evaluationPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema,
      },
    });

    // Fix: Extract the text response and parse it as JSON, according to the correct practice.
    const jsonText = response.text.trim();
    // Fix: Corrected the type definition by adding parentheses to ensure it's an array of objects.
    const resultsFromAI: (Omit<EvaluationResult, 'id'|'verdict'> & { verdict: string })[] = JSON.parse(jsonText);
    
    // Add a unique ID to each result and cast verdict to enum
    const evaluationResults = resultsFromAI.map((result, index) => ({
        ...result,
        id: `result-${index}-${Date.now()}`,
        verdict: Object.values(Verdict).includes(result.verdict as Verdict) ? result.verdict as Verdict : Verdict.Low,
    }));

    // Generate the summary analysis
    const summaryPrompt = `
      You are an expert hiring manager providing a high-level analysis.
      Based on the job description and the following individual resume evaluation results, provide a concise summary explaining the overall scoring.
      
      Job Description: ${jdText}
      
      Evaluation Results (JSON): ${JSON.stringify(evaluationResults, null, 2)}
      
      Your summary should:
      - Be a single paragraph.
      - Explain the key reasons why candidates scored high or low.
      - Mention common strengths or weaknesses found across the applicants related to the job description.
      - Conclude with a brief statement about the overall quality of the candidate pool for this role.
      
      Do not repeat the individual feedback. Provide a meta-analysis of the results.
    `;

    const summaryResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: summaryPrompt,
    });

    const summary = summaryResponse.text.trim();

    return { results: evaluationResults, summary };

  } catch (error) {
    console.error("Error evaluating resumes with Gemini API:", error);
    if (error instanceof SyntaxError) {
      throw new Error("The AI model returned an invalid JSON response. Please try again.");
    }
    throw new Error("Failed to get evaluation from the AI model. Please check the console for more details and ensure your API key is configured correctly.");
  }
};