import React, { useState } from 'react';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';
import { getResumeSuggestions, generateResumeText } from '../services/resumeService';
import type { ResumeData } from '../types';
import Spinner from './Spinner';
import { LightbulbIcon } from './Icons';

const initialResumeData: ResumeData = {
    personalInfo: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
        linkedin: 'linkedin.com/in/johndoe',
    },
    summary: 'A passionate developer with experience in building web applications.',
    skills: ['React', 'TypeScript', 'Node.js'],
    experience: [
        {
            title: 'Software Engineer',
            company: 'Tech Company',
            dates: 'Jan 2020 - Present',
            responsibilities: ['Developed new features', 'Fixed bugs'],
        },
    ],
    education: [
        {
            degree: 'B.S. in Computer Science',
            school: 'University of Technology',
            dates: '2016 - 2020',
        },
    ],
};


const ResumeBuilderView: React.FC = () => {
    const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
    const [jobDescription, setJobDescription] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGetSuggestions = async () => {
        if (!jobDescription) {
            setError('Please provide a job description to get suggestions.');
            return;
        }
        setIsLoading(true);
        setError('');
        setSuggestions([]);
        try {
            const resumeText = generateResumeText(resumeData);
            const newSuggestions = await getResumeSuggestions(resumeText, jobDescription);
            setSuggestions(newSuggestions);
        } catch (e: any) {
            setError(e.message || 'Failed to get suggestions.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
                <ResumeForm resumeData={resumeData} onDataChange={setResumeData} />
            </div>
            <div className="space-y-6">
                <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold mb-4 text-slate-100">AI Suggestions</h2>
                    <div>
                        <label htmlFor="job-description" className="block text-sm font-medium text-slate-300 mb-1">
                            Paste Target Job Description
                        </label>
                        <textarea
                            id="job-description"
                            rows={6}
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="w-full bg-slate-700 text-slate-100 mt-1 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"
                            placeholder="Paste the job description here to get tailored suggestions..."
                        />
                    </div>
                    <button
                        onClick={handleGetSuggestions}
                        disabled={isLoading || !jobDescription}
                        className="mt-4 w-full bg-gold text-slate-900 font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-gold-dark transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Getting Suggestions...' : 'Get AI Suggestions'}
                    </button>
                    {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                    {suggestions.length > 0 && !isLoading && (
                        <div className="mt-4 space-y-3">
                            <h3 className="font-semibold text-slate-200">Suggestions for Improvement:</h3>
                            <ul className="list-disc list-inside space-y-2 text-sm text-slate-300">
                                {suggestions.map((s, i) => (
                                    <li key={i} className="flex items-start">
                                        <LightbulbIcon className="h-4 w-4 text-gold mr-2 mt-1 flex-shrink-0" />
                                        <span>{s}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                     {isLoading && (
                        <div className="flex justify-center items-center mt-4">
                            <Spinner />
                        </div>
                    )}
                </div>
                <ResumePreview resumeData={resumeData} />
            </div>
        </div>
    );
};

export default ResumeBuilderView;
