import React from 'react';
import type { ResumeData } from '../../types';

const ProfessionalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
    <div className="font-serif text-sm text-slate-300">
        <header className="text-center mb-6">
            <h1 className="text-3xl font-bold tracking-wider uppercase text-slate-100">{data.personalInfo.name}</h1>
            <p className="text-xs text-slate-400 mt-1">
                {data.personalInfo.email} | {data.personalInfo.phone} | {data.personalInfo.linkedin}
            </p>
        </header>
        <section className="mb-4">
            <h2 className="text-sm font-bold uppercase border-b-2 border-gold pb-1 mb-2 text-gold">Summary</h2>
            <p>{data.summary}</p>
        </section>
        {data.skills.length > 0 && (
            <section className="mb-4">
                <h2 className="text-sm font-bold uppercase border-b-2 border-gold pb-1 mb-2 text-gold">Skills</h2>
                <p>{data.skills.join(' • ')}</p>
            </section>
        )}
        {data.experience.length > 0 && data.experience[0].title && (
            <section className="mb-4">
                <h2 className="text-sm font-bold uppercase border-b-2 border-gold pb-1 mb-2 text-gold">Experience</h2>
                {data.experience.map((job, i) => (
                    <div key={i} className="mb-3">
                        <h3 className="font-bold text-slate-200">{job.title} | {job.company}</h3>
                        <p className="text-xs italic text-slate-400">{job.dates}</p>
                        <ul className="list-disc list-inside mt-1 text-slate-300">
                            {job.responsibilities.map((r, j) => <li key={j}>{r}</li>)}
                        </ul>
                    </div>
                ))}
            </section>
        )}
        {data.education.length > 0 && data.education[0].degree && (
            <section>
                <h2 className="text-sm font-bold uppercase border-b-2 border-gold pb-1 mb-2 text-gold">Education</h2>
                {data.education.map((edu, i) => (
                    <div key={i} className="mb-2">
                        <h3 className="font-bold text-slate-200">{edu.degree}</h3>
                        <p>{edu.school} - {edu.dates}</p>
                    </div>
                ))}
            </section>
        )}
    </div>
);

export default ProfessionalTemplate;