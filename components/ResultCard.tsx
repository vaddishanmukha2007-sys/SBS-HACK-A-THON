
import React, { useState } from 'react';
// Fix: Correctly import types from the types.ts file.
import type { EvaluationResult } from '../types';
import { Verdict } from '../types';
// Fix: Correctly import icons from the Icons.tsx file.
import { ChevronDownIcon } from './Icons';

const getVerdictStyles = (verdict: Verdict): { bg: string, text: string, ring: string } => {
    switch (verdict) {
        case Verdict.High:
            return { bg: 'bg-green-900/50', text: 'text-green-300', ring: 'ring-green-400' };
        case Verdict.Medium:
            return { bg: 'bg-yellow-900/50', text: 'text-yellow-300', ring: 'ring-yellow-400' };
        case Verdict.Low:
            return { bg: 'bg-red-900/50', text: 'text-red-300', ring: 'ring-red-400' };
        default:
            return { bg: 'bg-slate-700', text: 'text-slate-300', ring: 'ring-slate-500' };
    }
};

const ScoreCircle: React.FC<{ score: number, verdict: Verdict }> = ({ score, verdict }) => {
    const { ring } = getVerdictStyles(verdict);
    const circumference = 2 * Math.PI * 20; // 2 * pi * r
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative h-16 w-16">
            <svg className="transform -rotate-90" width="100%" height="100%" viewBox="0 0 44 44">
                <circle className="text-slate-600" strokeWidth="4" stroke="currentColor" fill="transparent" r="20" cx="22" cy="22" />
                <circle
                    className={ring.replace('ring-','text-')} // convert ring color to text color
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="20"
                    cx="22"
                    cy="22"
                />
            </svg>
            <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-slate-200">
                {score}
            </span>
        </div>
    );
};


const ResultCard: React.FC<{ result: EvaluationResult }> = ({ result }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { bg, text } = getVerdictStyles(result.verdict);

    return (
        <div className="border border-slate-700 rounded-lg shadow-sm overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-slate-800 p-4 flex items-center justify-between hover:bg-slate-700/50 transition"
            >
                <div className="flex items-center space-x-4">
                    <ScoreCircle score={result.score} verdict={result.verdict} />
                    <div>
                        <h3 className="text-lg font-bold text-slate-100 text-left">{result.candidateName}</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
                            {result.verdict} Match
                        </span>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-slate-400 hidden sm:block">
                        {isOpen ? 'Hide Details' : 'Show Details'}
                    </span>
                    <ChevronDownIcon className={`h-6 w-6 text-slate-400 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>
            {isOpen && (
                <div className="p-6 bg-slate-900/50 border-t border-slate-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-bold text-slate-200 mb-2">Feedback</h4>
                            <p className="text-sm text-slate-300 leading-relaxed">{result.feedback}</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-200 mb-2">Identified Gaps</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
                                {result.gaps.map((gap, index) => (
                                    <li key={index}>{gap}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResultCard;