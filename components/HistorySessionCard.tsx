
import React from 'react';
// Fix: Correctly import types from the types.ts file.
import type { HistoryEntry } from '../types';
// Fix: Correctly import icons from the Icons.tsx file.
import { FileIcon } from './Icons';

interface HistorySessionCardProps {
  entry: HistoryEntry;
  onLoadSession: (sessionId: string) => void;
}

const HistorySessionCard: React.FC<HistorySessionCardProps> = ({ entry, onLoadSession }) => {
  const formattedDate = new Date(entry.timestamp).toLocaleString();

  return (
    <div className="border border-slate-700 rounded-lg p-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors">
      <div className="flex items-center space-x-4">
        <FileIcon className="h-8 w-8 text-slate-500" />
        <div>
          <p className="font-bold text-slate-100">{entry.jobTitle}</p>
          <p className="text-sm text-slate-400">
            {entry.resultCount} candidate{entry.resultCount !== 1 ? 's' : ''} evaluated on {formattedDate}
          </p>
        </div>
      </div>
      <button
        onClick={() => onLoadSession(entry.id)}
        className="bg-gold/10 text-gold hover:bg-gold/20 font-semibold px-4 py-2 rounded-md text-sm transition"
      >
        View Results
      </button>
    </div>
  );
};

export default HistorySessionCard;