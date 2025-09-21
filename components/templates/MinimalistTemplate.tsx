import React from 'react';
import type { ResumeData } from '../../types';

const MinimalistTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
    <div className="font-sans text-xs leading-relaxed text-slate-300">
        <header className="mb-4">
            <h1 className="text-2xl font-light tracking-widest uppercase text-slate-100">{data.personalInfo.name}</h1>
            <p className="text-slate-400 mt-1">
                {data.personalInfo.email} // {data.personalInfo.phone} // {data.personalInfo.linkedin}
            </p>
        </header>
        <section className="mb-3">
            <p className="text-slate-300">{data.summary}</p>
        </section>
        
        <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1">
                 {data.skills.length > 0 && (
                    <section className="mb-3">
                        <h2 className="font-semibold tracking-wider uppercase mb-1 text-gold">Skills</h2>
                        <ul className="list-none">
                           {data.skills.map(skill => <li key={skill}>{skill}</li>)}
                        </ul>
                    </section>
                )}
                {data.education.length > 0 && data.education[0].degree && (
                    <section>
                        <h2 className="font-semibold tracking-wider uppercase mb-1 text-gold">Education</h2>
                        {data.education.map((edu, i) => (
                            <div key={i} className="mb-2">
                                <h3 className="font-bold text-slate-200">{edu.degree}</h3>
                                <p>{edu.school}</p>
                                <p className="text-slate-500">{edu.dates}</p>
                            </div>
                        ))}
                    </section>
                )}
            </div>
            <div className="col-span-2">
                 {data.experience.length > 0 && data.experience[0].title && (
                    <section>
                        <h2 className="font-semibold tracking-wider uppercase mb-1 text-gold">Experience</h2>
                        {data.experience.map((job, i) => (
                            <div key={i} className="mb-3">
                                <h3 className="font-bold text-slate-200">{job.title}, {job.company}</h3>
                                <p className="text-slate-500">{job.dates}</p>
                                <ul className="list-disc list-inside mt-1 text-slate-300">
                                    {job.responsibilities.map((r, j) => <li key={j}>{r}</li>)}
                                </ul>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </div>
    </div>
);

export default MinimalistTemplate;