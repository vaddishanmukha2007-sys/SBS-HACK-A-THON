import type { ResumeData } from '../types';
import { GoogleGenAI } from "@google/genai";

/**
 * Generates a plain text resume from the structured ResumeData object.
 * @param data - The resume data.
 * @returns A string representing the formatted resume.
 */
export const generateResumeText = (data: ResumeData): string => {
  let content = '';

  // Personal Info
  content += `${data.personalInfo.name}\n`;
  content += `${data.personalInfo.email} | ${data.personalInfo.phone} | ${data.personalInfo.linkedin}\n`;
  content += '--------------------------------------------------\n\n';

  // Summary
  content += 'PROFESSIONAL SUMMARY\n';
  content += `${data.summary}\n\n`;

  // Skills
  if (data.skills.length > 0) {
    content += 'SKILLS\n';
    content += `${data.skills.join(', ')}\n\n`;
  }

  // Experience
  if (data.experience.length > 0 && data.experience[0].title) {
    content += 'PROFESSIONAL EXPERIENCE\n';
    data.experience.forEach(job => {
      content += `${job.title.toUpperCase()} | ${job.company}\n`;
      content += `${job.dates}\n`;
      job.responsibilities.forEach(resp => {
        content += `- ${resp}\n`;
      });
      content += '\n';
    });
  }

  // Education
  if (data.education.length > 0 && data.education[0].degree) {
    content += 'EDUCATION\n';
    data.education.forEach(edu => {
      content += `${edu.degree}, ${edu.school}\n`;
      content += `${edu.dates}\n\n`;
    });
  }

  return content;
};

/**
 * Gets resume improvement suggestions from the Gemini API.
 * @param resumeText The user's current resume text.
 * @param jobDescription The target job description text.
 * @returns An array of string suggestions.
 */
export const getResumeSuggestions = async (resumeText: string, jobDescription: string): Promise<string[]> => {
    // Fix: Initialize the GoogleGenAI client with the API key from environment variables as per guidelines.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

    const prompt = `
      As an expert career coach and resume writer, analyze the following resume in the context of the provided job description.
      Provide 3-5 specific, actionable suggestions for improvement. Focus on tailoring the resume to the job, quantifying achievements, and improving clarity.
      Return your response as a simple JSON array of strings.

      **Job Description:**
      ---
      ${jobDescription}
      ---

      **Resume:**
      ---
      ${resumeText}
      ---

      Provide only the JSON array of suggestions.
    `;
    
    try {
        // Fix: Call the Gemini API using ai.models.generateContent with the correct model and configuration.
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
            },
        });

        // Fix: Extract the text response and parse it as JSON, according to the correct practice.
        const jsonText = response.text.trim();
        const suggestions: string[] = JSON.parse(jsonText);
        return suggestions;

    } catch(error) {
        console.error("Error getting resume suggestions from Gemini API:", error);
        throw new Error("Failed to get suggestions from the AI model. Please check the console for details.");
    }
};
