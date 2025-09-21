
import React from 'react';
// Fix: Correctly import types from the types.ts file.
import type { EvaluationResult } from '../types';
import ResultCard from './ResultCard';

interface EvaluationResultsProps {
  results: EvaluationResult[];
}

const EvaluationResults: React.FC<EvaluationResultsProps> = ({ results }) => {
  if (results.length === 0) {
    return <p className="text-center text-gray-500">No results to display.</p>;
  }

  return (
    <div className="space-y-4">
      {results.map((result) => (
        <ResultCard key={result.id} result={result} />
      ))}
    </div>
  );
};

export default EvaluationResults;