import type { StoredFile } from '../types';

const SAVED_RESUMES_KEY = 'sbs-evaluator-saved-resumes';
const SAVED_JDS_KEY = 'sbs-evaluator-saved-jds';

const getStorageKey = (type: 'resume' | 'jobDescription'): string => {
    return type === 'resume' ? SAVED_RESUMES_KEY : SAVED_JDS_KEY;
};

export const getFiles = (type: 'resume' | 'jobDescription'): StoredFile[] => {
    try {
        const filesJson = localStorage.getItem(getStorageKey(type));
        return filesJson ? JSON.parse(filesJson) : [];
    } catch (error) {
        console.error(`Failed to retrieve saved ${type}s:`, error);
        return [];
    }
};

export const saveFile = (type: 'resume' | 'jobDescription', name: string, content: string): void => {
    try {
        const files = getFiles(type);
        // Avoid duplicates based on content
        const exists = files.some(file => file.content.trim() === content.trim());
        if (!exists) {
            const newFile: StoredFile = { name, content };
            // Add to the beginning of the list
            const updatedFiles = [newFile, ...files];
            localStorage.setItem(getStorageKey(type), JSON.stringify(updatedFiles));
        }
    } catch (error) {
        console.error(`Failed to save ${type}:`, error);
    }
};

export const deleteFile = (type: 'resume' | 'jobDescription', name: string): void => {
    try {
        const files = getFiles(type);
        // Filter out the file with the matching name
        const updatedFiles = files.filter(file => file.name !== name);
        localStorage.setItem(getStorageKey(type), JSON.stringify(updatedFiles));
    } catch (error) {
        console.error(`Failed to delete ${type}:`, error);
    }
};