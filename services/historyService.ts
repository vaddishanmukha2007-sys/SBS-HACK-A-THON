
// Fix: Correctly import types from the types.ts file.
import type { EvaluationSession, HistoryEntry } from '../types';

const HISTORY_KEY = 'resume-evaluator-history';

export const saveSession = (session: EvaluationSession): void => {
  try {
    const history = getHistory();
    const existingIndex = history.findIndex(s => s.id === session.id);
    if (existingIndex > -1) {
        history[existingIndex] = session;
    } else {
        history.unshift(session); // Add new session to the top
    }
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error("Failed to save session to history:", error);
  }
};

export const getHistory = (): EvaluationSession[] => {
  try {
    const historyJson = localStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error("Failed to retrieve history:", error);
    return [];
  }
};

export const getHistoryEntries = (): HistoryEntry[] => {
    return getHistory().map(({ id, timestamp, jobTitle, results }) => ({
        id,
        timestamp,
        jobTitle,
        resultCount: results.length,
    }));
};


export const getSession = (id: string): EvaluationSession | undefined => {
  return getHistory().find(session => session.id === id);
}

export const clearHistory = (): void => {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error("Failed to clear history:", error);
  }
};