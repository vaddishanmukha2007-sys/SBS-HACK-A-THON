
import React, { useRef, useState, useCallback, DragEvent } from 'react';
import type { UploadableFile } from '../types';
// Fix: Correctly import icons from the Icons.tsx file.
import { UploadIcon, FileIcon, XIcon, CheckCircleIcon, ExclamationCircleIcon } from './Icons';

interface ResumeUploaderProps {
  onFilesChange: React.Dispatch<React.SetStateAction<UploadableFile[]>>;
  currentFiles: UploadableFile[];
}

const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onFilesChange, currentFiles }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFilesChange = (files: FileList | null) => {
    if (!files) return;

    const newUploadableFiles: UploadableFile[] = Array.from(files).map(file => {
        const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        const isValid = validTypes.includes(file.type) || /\.(txt|pdf|doc|docx)$/i.test(file.name);
        return {
            id: `${file.name}-${Date.now()}-${Math.random()}`,
            file,
            status: isValid ? 'reading' : 'error',
            progress: 0,
            errorMessage: isValid ? undefined : 'Invalid file type. Please upload PDF, DOCX, or TXT.'
        };
    });

    onFilesChange(prev => [...prev, ...newUploadableFiles]);

    newUploadableFiles.filter(f => f.status === 'reading').forEach(newFile => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            if (progress >= 100) {
                clearInterval(interval);
                onFilesChange(prev => prev.map(f => f.id === newFile.id ? { ...f, status: 'success', progress: 100 } : f));
            } else {
                onFilesChange(prev => prev.map(f => f.id === newFile.id ? { ...f, progress } : f));
            }
        }, 50);
    });
  };

  const removeFile = (id: string) => {
    onFilesChange(prev => prev.filter(f => f.id !== id));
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
    handleFilesChange(e.dataTransfer.files);
  }, [onFilesChange]);

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-slate-100">2. Upload Resumes</h2>
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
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
          multiple
          onChange={(e) => handleFilesChange(e.target.files)}
        />
        <UploadIcon className="mx-auto h-12 w-12 text-slate-500" />
        <p className="mt-2 text-sm text-slate-400">
          <span className="font-semibold text-gold">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-slate-500">Upload one or more resumes</p>
      </div>
      {currentFiles.length > 0 && (
        <div className="mt-4 space-y-2 max-h-48 overflow-y-auto pr-2">
          {currentFiles.map((uploadableFile) => (
            <div key={uploadableFile.id} className={`p-2 rounded-lg flex flex-col transition-all ${uploadableFile.status === 'error' ? 'bg-red-900/40 ring-1 ring-red-500/50' : 'bg-slate-700'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 overflow-hidden">
                  <FileIcon className="h-5 w-5 text-slate-400 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-200 truncate">{uploadableFile.file.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {uploadableFile.status === 'success' && <CheckCircleIcon className="h-5 w-5 text-green-400" />}
                  <button onClick={() => removeFile(uploadableFile.id)} className="p-1 rounded-full hover:bg-slate-600">
                    <XIcon className="h-4 w-4 text-slate-300" />
                  </button>
                </div>
              </div>
              {uploadableFile.status === 'reading' && (
                <div className="mt-2 pl-7">
                  <div className="w-full bg-slate-600 rounded-full h-1.5">
                    <div className="bg-gold h-1.5 rounded-full transition-all duration-100" style={{ width: `${uploadableFile.progress}%` }}></div>
                  </div>
                </div>
              )}
              {uploadableFile.status === 'error' && (
                <div className="flex items-center text-red-400 text-xs mt-1 pl-7">
                    <ExclamationCircleIcon className="h-4 w-4 mr-1.5 flex-shrink-0" />
                    <span className="truncate">{uploadableFile.errorMessage}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;
