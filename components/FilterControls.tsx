
import React from 'react';
// Fix: Correctly import types from the types.ts file.
import type { Filters } from '../types';
import { Verdict } from '../types';

interface FilterControlsProps {
    filters: Filters;
    onFilterChange: (newFilters: Partial<Filters>) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ filters, onFilterChange }) => {
    
    const handleScoreChange = (part: 'min' | 'max', value: number) => {
        const newRange = [...filters.scoreRange] as [number, number];
        if (part === 'min') {
            // Ensure min slider doesn't go past max slider
            newRange[0] = Math.min(value, newRange[1]);
        } else {
            // Ensure max slider doesn't go below min slider
            newRange[1] = Math.max(value, newRange[0]);
        }
        onFilterChange({ scoreRange: newRange });
    };

    const verdictOptions: (Verdict | 'All')[] = ['All', Verdict.High, Verdict.Medium, Verdict.Low];

    return (
        <div className="bg-slate-800 p-4 rounded-lg mb-6 flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Verdict Buttons */}
            <div className="w-full lg:w-auto">
                <label className="block text-sm font-medium text-slate-200 mb-2">
                    Filter by Verdict
                </label>
                <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                    {verdictOptions.map(verdict => (
                        <button
                            key={verdict}
                            onClick={() => onFilterChange({ verdict })}
                            className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-gold ${
                                filters.verdict === verdict
                                ? 'bg-gold text-slate-900'
                                : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                            }`}
                        >
                            {verdict}
                        </button>
                    ))}
                </div>
            </div>
            
            {/* Score Sliders */}
            <div className="flex-grow w-full">
                <label className="block text-sm font-medium text-slate-200 mb-2">
                    Filter by Score Range: <span className="font-bold text-gold">{filters.scoreRange[0]} &mdash; {filters.scoreRange[1]}</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div>
                        <label htmlFor="min-score" className="text-xs text-slate-400">Min: {filters.scoreRange[0]}</label>
                        <input
                            id="min-score"
                            type="range"
                            min="0"
                            max="100"
                            value={filters.scoreRange[0]}
                            onChange={(e) => handleScoreChange('min', parseInt(e.target.value, 10))}
                            className="w-full"
                            aria-label="Minimum score"
                        />
                    </div>
                    <div>
                        <label htmlFor="max-score" className="text-xs text-slate-400">Max: {filters.scoreRange[1]}</label>
                        <input
                            id="max-score"
                            type="range"
                            min="0"
                            max="100"
                            value={filters.scoreRange[1]}
                            onChange={(e) => handleScoreChange('max', parseInt(e.target.value, 10))}
                            className="w-full"
                            aria-label="Maximum score"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterControls;