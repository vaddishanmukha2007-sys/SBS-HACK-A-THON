import React, { useState } from 'react';
import type { ResumeData } from '../types';
import ProfessionalTemplate from './templates/ProfessionalTemplate';
import ModernTemplate from './templates/ModernTemplate';
import MinimalistTemplate from './templates/MinimalistTemplate';

interface ResumePreviewProps {
    resumeData: ResumeData;
}

type Template = 'Professional' | 'Modern' | 'Minimalist';

const ResumePreview: React.FC<ResumePreviewProps> = ({ resumeData }) => {
    const [activeTemplate, setActiveTemplate] = useState<Template>('Professional');

    const renderTemplate = () => {
        switch (activeTemplate) {
            case 'Modern':
                return <ModernTemplate data={resumeData} />;
            case 'Minimalist':
                return <MinimalistTemplate data={resumeData} />;
            case 'Professional':
            default:
                return <ProfessionalTemplate data={resumeData} />;
        }
    };
    
    const TemplateButton: React.FC<{ name: Template }> = ({ name }) => (
        <button
            onClick={() => setActiveTemplate(name)}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-gold ${
                activeTemplate === name
                ? 'bg-gold text-slate-900'
                : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
            }`}
        >
            {name}
        </button>
    );

    return (
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-slate-100">Resume Preview</h2>
            
            <div className="mb-4 flex items-center space-x-2">
                <TemplateButton name="Professional" />
                <TemplateButton name="Modern" />
                <TemplateButton name="Minimalist" />
            </div>

            <div id="resume-preview" className="bg-slate-900 text-slate-300 p-8 rounded shadow-inner min-h-[500px]">
                {renderTemplate()}
            </div>
        </div>
    );
};

export default ResumePreview;