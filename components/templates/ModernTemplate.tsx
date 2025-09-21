import React from 'react';
import type { ResumeData } from '../../types';

const ModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
    <div className="font-sans text-sm text-slate-300">
        <div className="flex justify-between items-center bg-slate-800 text-slate-100 p-4 rounded-t-md">
            <div>
                <h1 className="text-2xl font-bold">{data.personalInfo.name}</h1>
            </div>
            <div className="text-right text-xs text-slate-300">
                <p>{data.personalInfo.email}</p>
                <p>{data.personalInfo.phone}</p>
                <p>{data.personalInfo.linkedin}</p>
            </div>
        </div>
        <div className="p-4">
            <section className="mb-4">
                <h2 className="text-lg font-semibold text-slate-200 border-l-4 border-gold pl-2 mb-2">Summary</h2>
                <p className="text-slate-300">{data.summary}</p>
            </section>
            {data.skills.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-lg font-semibold text-slate-200 border-l-4 border-gold pl-2 mb-2">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map(skill => <span key={skill} className="bg-slate-700 text-gold px-2 py-1 rounded text-xs font-semibold">{skill}</span>)}
                    </div>
                </section>
            )}
             {data.experience.length > 0 && data.experience[0].title && (
                <section className="mb-4">
                    <h2 className="text-lg font-semibold text-slate-200 border-l-4 border-gold pl-2 mb-2">Experience</h2>
                    {data.experience.map((job, i) => (
                        <div key={i} className="mb-3">
                            <h3 className="font-bold text-slate-200">{job.title} <span className="font-normal text-slate-400">at {job.company}</span></h3>
                            <p className="text-xs text-slate-500">{job.dates}</p>
                            <ul className="list-disc list-inside mt-1 text-slate-300">
                                {job.responsibilities.map((r, j) => <li key={j}>{r}</li>)}
                            </ul>
                        </div>
                    ))}
                </section>
            )}
            {data.education.length > 0 && data.education[0].degree && (
                <section>
                    <h2 className="text-lg font-semibold text-slate-200 border-l-4 border-gold pl-2 mb-2">Education</h2>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-slate-200">{edu.degree}</h3>
                            <p className="text-slate-400">{edu.school} <span className="text-slate-500">({edu.dates})</span></p>
                        </div>
                    ))}
                </section>
            )}
        </div>
    </div>
);

export default ModernTemplate;