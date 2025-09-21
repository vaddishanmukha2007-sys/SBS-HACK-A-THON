import React, { useState } from 'react';
import type { ResumeData } from '../types';
import { PlusIcon, XIcon } from './Icons';

interface ResumeFormProps {
    resumeData: ResumeData;
    onDataChange: (newData: ResumeData) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ resumeData, onDataChange }) => {
    const [currentSkill, setCurrentSkill] = useState('');

    const handleSimpleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const [section, field] = name.split('.');

        if (field) { // Nested object like personalInfo.name
             onDataChange({
                ...resumeData,
                [section]: {
                    ...resumeData[section as keyof Omit<ResumeData, 'summary' | 'experience' | 'education' | 'skills'>],
                    [field]: value,
                },
            });
        } else { // Top-level field like summary
            onDataChange({ ...resumeData, [name]: value });
        }
    };

    const handleArrayChange = <T extends 'experience' | 'education'>(
        section: T,
        index: number,
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        const updatedItems = [...resumeData[section]];
        const item = { ...updatedItems[index] };
        (item as any)[name] = name === 'responsibilities' ? value.split('\n') : value;
        updatedItems[index] = item;
        onDataChange({ ...resumeData, [section]: updatedItems });
    };

    const handleAddItem = <T extends 'experience' | 'education'>(section: T) => {
        let newItem;
        if (section === 'experience') {
            newItem = { title: '', company: '', dates: '', responsibilities: [''] };
        } else {
            newItem = { degree: '', school: '', dates: '' };
        }
        onDataChange({ ...resumeData, [section]: [...resumeData[section], newItem] as any });
    };

    const handleRemoveItem = <T extends 'experience' | 'education'>(section: T, index: number) => {
        const updatedItems = resumeData[section].filter((_, i) => i !== index);
        onDataChange({ ...resumeData, [section]: updatedItems });
    };
    
    const handleAddSkill = () => {
        if (currentSkill.trim() && !resumeData.skills.includes(currentSkill.trim())) {
            onDataChange({
                ...resumeData,
                skills: [...resumeData.skills, currentSkill.trim()],
            });
            setCurrentSkill('');
        }
    };

    const handleRemoveSkill = (index: number) => {
        onDataChange({
            ...resumeData,
            skills: resumeData.skills.filter((_, i) => i !== index),
        });
    };

    return (
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-100">Resume Builder</h2>
            
            {/* Personal Info */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gold border-b border-slate-700 pb-2">Contact Information</h3>
                <div>
                    <label className="block text-sm font-medium text-slate-300">Full Name</label>
                    <input type="text" name="personalInfo.name" value={resumeData.personalInfo.name} onChange={handleSimpleChange} className="w-full bg-slate-700 text-slate-100 mt-1 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300">Email</label>
                    <input type="email" name="personalInfo.email" value={resumeData.personalInfo.email} onChange={handleSimpleChange} className="w-full bg-slate-700 text-slate-100 mt-1 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-300">Phone</label>
                    <input type="tel" name="personalInfo.phone" value={resumeData.personalInfo.phone} onChange={handleSimpleChange} className="w-full bg-slate-700 text-slate-100 mt-1 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-300">LinkedIn Profile URL</label>
                    <input type="url" name="personalInfo.linkedin" value={resumeData.personalInfo.linkedin} onChange={handleSimpleChange} className="w-full bg-slate-700 text-slate-100 mt-1 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                </div>
            </div>

            {/* Summary */}
            <div>
                 <h3 className="text-lg font-semibold text-gold border-b border-slate-700 pb-2">Professional Summary</h3>
                <textarea name="summary" value={resumeData.summary} onChange={handleSimpleChange} rows={4} className="w-full bg-slate-700 text-slate-100 mt-2 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
            </div>

            {/* Skills */}
            <div>
                 <h3 className="text-lg font-semibold text-gold border-b border-slate-700 pb-2">Skills</h3>
                <div className="flex items-center space-x-2 mt-2">
                    <input
                        type="text"
                        value={currentSkill}
                        onChange={(e) => setCurrentSkill(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                        placeholder="e.g., React, TypeScript"
                        className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"
                    />
                    <button type="button" onClick={handleAddSkill} className="p-2 bg-gold text-slate-900 rounded hover:bg-gold-dark">
                        <PlusIcon className="h-5 w-5" />
                    </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                    {resumeData.skills.map((skill, index) => (
                        <div key={index} className="flex items-center bg-slate-700 rounded-full px-3 py-1 text-sm text-slate-200">
                            <span>{skill}</span>
                            <button type="button" onClick={() => handleRemoveSkill(index)} className="ml-2 text-slate-400 hover:text-white">
                                <XIcon className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Experience */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gold border-b border-slate-700 pb-2">Professional Experience</h3>
                {resumeData.experience.map((job, index) => (
                    <div key={index} className="space-y-3 p-4 border border-slate-700 rounded-lg relative">
                        <button onClick={() => handleRemoveItem('experience', index)} className="absolute top-2 right-2 p-1 text-slate-400 hover:text-white">
                            <XIcon className="h-4 w-4" />
                        </button>
                        <input type="text" name="title" placeholder="Job Title" value={job.title} onChange={(e) => handleArrayChange('experience', index, e)} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                        <input type="text" name="company" placeholder="Company" value={job.company} onChange={(e) => handleArrayChange('experience', index, e)} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                        <input type="text" name="dates" placeholder="Dates (e.g., Jan 2020 - Present)" value={job.dates} onChange={(e) => handleArrayChange('experience', index, e)} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                        <textarea name="responsibilities" placeholder="Responsibilities (one per line)" value={job.responsibilities.join('\n')} onChange={(e) => handleArrayChange('experience', index, e)} rows={4} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                    </div>
                ))}
                <button type="button" onClick={() => handleAddItem('experience')} className="flex items-center space-x-2 text-gold hover:underline">
                    <PlusIcon className="h-4 w-4" />
                    <span>Add Experience</span>
                </button>
            </div>

            {/* Education */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gold border-b border-slate-700 pb-2">Education</h3>
                {resumeData.education.map((edu, index) => (
                    <div key={index} className="space-y-3 p-4 border border-slate-700 rounded-lg relative">
                        <button onClick={() => handleRemoveItem('education', index)} className="absolute top-2 right-2 p-1 text-slate-400 hover:text-white">
                            <XIcon className="h-4 w-4" />
                        </button>
                        <input type="text" name="degree" placeholder="Degree (e.g., B.S. in Computer Science)" value={edu.degree} onChange={(e) => handleArrayChange('education', index, e)} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                        <input type="text" name="school" placeholder="School Name" value={edu.school} onChange={(e) => handleArrayChange('education', index, e)} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                        <input type="text" name="dates" placeholder="Dates (e.g., Aug 2016 - May 2020)" value={edu.dates} onChange={(e) => handleArrayChange('education', index, e)} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                    </div>
                ))}
                 <button type="button" onClick={() => handleAddItem('education')} className="flex items-center space-x-2 text-gold hover:underline">
                    <PlusIcon className="h-4 w-4" />
                    <span>Add Education</span>
                </button>
            </div>

        </div>
    );
};

export default ResumeForm;
