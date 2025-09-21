
import React, { useState, useEffect } from 'react';
import { getHistoryEntries } from '../services/historyService';
// Fix: Correctly import types from the types.ts file.
import type { HistoryEntry } from '../types';
import HistorySessionCard from './HistorySessionCard';
import Spinner from './Spinner';

interface HistoryViewProps {
  onLoadSession: (sessionId: string) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ onLoadSession }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const entries = getHistoryEntries();
    setHistory(entries);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-slate-100">Evaluation History</h2>
      {history.length === 0 ? (
        <p className="text-center text-slate-400 py-10">No past sessions found.</p>
      ) : (
        <div className="space-y-4">
          {history.map(entry => (
            <HistorySessionCard 
              key={entry.id} 
              entry={entry} 
              onLoadSession={onLoadSession}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryView;