
import React, { useRef, useState, useCallback, DragEvent } from 'react';
import type { UploadableFile } from '../types';
// Fix: Correctly import icons from the Icons.tsx file.
import { UploadIcon, FileIcon, CheckCircleIcon, XIcon, ExclamationCircleIcon } from './Icons';

interface JobInfoInputProps {
  jobTitle: string;
  onJobTitleChange: (title: string) => void;
  jobDescriptionFile: UploadableFile | null;
  onJobDescriptionChange: React.Dispatch<React.SetStateAction<UploadableFile | null>>;
}

const JobInfoInput: React.FC<JobInfoInputProps> = ({ 
  jobTitle, 
  onJobTitleChange,
  jobDescriptionFile,
  onJobDescriptionChange,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      const id = `${file.name}-${Date.now()}`;

      if (!validTypes.includes(file.type) && !/\.(txt|pdf|doc|docx)$/i.test(file.name)) {
        onJobDescriptionChange({
            id,
            file,
            status: 'error',
            progress: 0,
            errorMessage: 'Invalid file type. Please use PDF, DOCX, or TXT.'
        });
        return;
      }
      
      const newFile: UploadableFile = {
        id,
        file,
        status: 'reading',
        progress: 0,
      };
      onJobDescriptionChange(newFile);

      // Simulate progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        if (progress >= 100) {
          clearInterval(interval);
          onJobDescriptionChange(prev => (prev && prev.id === id ? { ...prev, status: 'success', progress: 100 } : prev));
        } else {
          onJobDescriptionChange(prev => (prev && prev.id === id ? { ...prev, progress } : prev));
        }
      }, 100);
    }
  };

  const handleDragEnter = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  }, [onJobDescriptionChange]);


  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg space-y-4">
      <h2 className="text-xl font-bold text-slate-100">1. Enter Job Details</h2>
      
      <div>
          <label htmlFor="job-title" className="block text-sm font-medium text-slate-200 mb-1">Job Title</label>
          <input
            type="text"
            id="job-title"
            value={jobTitle}
            onChange={(e) => onJobTitleChange(e.target.value)}
            placeholder="e.g., Senior Frontend Engineer"
            className="w-full bg-slate-700 text-slate-100 px-3 py-2 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-gold focus:border-gold"
          />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200 mb-1">Job Description File</label>
        {!jobDescriptionFile ? (
            <div
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragging ? 'border-gold bg-gold/10' : 'border-slate-600 hover:border-gold'
                }`}
                onClick={() => inputRef.current?.click()}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <input
                type="file"
                ref={inputRef}
                className="hidden"
                accept=".txt,.pdf,.doc,.docx"
                onChange={(e) => handleFileChange(e.target.files)}
                />
                <UploadIcon className="mx-auto h-10 w-10 text-slate-500" />
                <p className="mt-2 text-sm text-slate-400">
                <span className="font-semibold text-gold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-slate-500">PDF, DOCX, or TXT</p>
            </div>
        ) : (
            <div className={`mt-2 p-3 rounded-lg transition-all ${jobDescriptionFile.status === 'error' ? 'bg-red-900/40 ring-1 ring-red-500/50' : 'bg-slate-700'}`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 overflow-hidden">
                        <FileIcon className="h-6 w-6 text-slate-400 flex-shrink-0" />
                        <span className="text-sm font-medium text-slate-200 truncate">{jobDescriptionFile.file.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        {jobDescriptionFile.status === 'success' && <CheckCircleIcon className="h-6 w-6 text-green-400" />}
                        <button onClick={() => onJobDescriptionChange(null)} className="p-1 rounded-full hover:bg-slate-600">
                            <XIcon className="h-4 w-4 text-slate-300" />
                        </button>
                    </div>
                </div>

                {jobDescriptionFile.status === 'reading' && (
                    <div className="mt-2 pl-9">
                        <div className="w-full bg-slate-600 rounded-full h-2">
                            <div className="bg-gold h-2 rounded-full transition-all duration-150" style={{ width: `${jobDescriptionFile.progress}%` }}></div>
                        </div>
                    </div>
                )}
                
                {jobDescriptionFile.status === 'error' && (
                    <div className="flex items-center text-red-400 text-xs mt-1.5 pl-9">
                        <ExclamationCircleIcon className="h-4 w-4 mr-1.5 flex-shrink-0" />
                        <span className="truncate">{jobDescriptionFile.errorMessage}</span>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default JobInfoInput;
