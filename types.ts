export enum Verdict {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export interface EvaluationResult {
  id: string;
  candidateName: string;
  score: number;
  verdict: Verdict;
  feedback: string;
  gaps: string[];
}

export interface EvaluationSession {
    id: string;
    timestamp: number;
    jobTitle: string;
    results: EvaluationResult[];
    summary: string;
}

export interface HistoryEntry {
    id: string;
    timestamp: number;
    jobTitle: string;
    resultCount: number;
}

export interface Filters {
    verdict: Verdict | 'All';
    scoreRange: [number, number];
}

export interface PersonalInfo {
    name: string;
    email: string;
    phone: string;
    linkedin: string;
}

export interface Experience {
    title: string;
    company: string;
    dates: string;
    responsibilities: string[];
}

export interface Education {
    degree: string;
    school: string;
    dates: string;
}

export interface ResumeData {
    personalInfo: PersonalInfo;
    summary: string;
    skills: string[];
    experience: Experience[];
    education: Education[];
}

export interface UserDetails {
    name: string;
    role: string;
}

export interface StoredFile {
    name: string;
    content: string;
}

export interface UploadableFile {
  id: string;
  file: File;
  status: 'reading' | 'success' | 'error';
  progress: number;
  errorMessage?: string;
}
