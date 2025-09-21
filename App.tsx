import React, { useState, useEffect, useCallback, useMemo } from 'react';
import JobInfoInput from './components/JobInfoInput';
import ResumeUploader from './components/ResumeUploader';
import EvaluationResults from './components/EvaluationResults';
import FilterControls from './components/FilterControls';
import Spinner from './components/Spinner';
import Header from './components/Header';
import HistoryView from './components/HistoryView';
import LoginView from './components/LoginView';
import ResumeBuilderView from './components/ResumeBuilderView';
import ProfileView from './components/ProfileView';
import SplashScreen from './components/SplashScreen';
import { evaluateResumes } from './services/evaluationService';
import { saveSession, getSession } from './services/historyService';
import { checkAuth, logoutUser } from './services/authService';
import type { EvaluationResult, Filters, EvaluationSession, UploadableFile } from './types';
import { Verdict } from './types';

type View = 'evaluator' | 'builder' | 'history' | 'profile';

const App: React.FC = () => {
    const [jobTitle, setJobTitle] = useState('');
    const [jobDescriptionFile, setJobDescriptionFile] = useState<UploadableFile | null>(null);
    const [resumeFiles, setResumeFiles] = useState<UploadableFile[]>([]);
    const [results, setResults] = useState<EvaluationResult[]>([]);
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
    const [filters, setFilters] = useState<Filters>({
        verdict: 'All',
        scoreRange: [0, 100],
    });

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentView, setCurrentView] = useState<View>('evaluator');
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const auth = checkAuth();
        if (auth) {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        logoutUser();
        setIsAuthenticated(false);
        setCurrentView('evaluator'); // Reset to default view
    };

    const handleFilterChange = (newFilters: Partial<Filters>) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    const filteredResults = useMemo(() => {
        return results.filter(result => {
            const verdictMatch = filters.verdict === 'All' || result.verdict === filters.verdict;
            const scoreMatch = result.score >= filters.scoreRange[0] && result.score <= filters.scoreRange[1];
            return verdictMatch && scoreMatch;
        });
    }, [results, filters]);

    const handleEvaluate = async () => {
        const successfulResumes = resumeFiles.filter(f => f.status === 'success');
        if (!jobTitle || jobDescriptionFile?.status !== 'success' || successfulResumes.length === 0) {
            setError('Please fill the Job Title, and successfully upload a Job Description and at least one Resume.');
            return;
        }
        setError('');
        setIsLoading(true);
        setResults([]);
        setSummary('');
        try {
            const { results: newResults, summary: newSummary } = await evaluateResumes(
                jobTitle,
                jobDescriptionFile.file,
                successfulResumes.map(f => f.file)
            );
            setResults(newResults);
            setSummary(newSummary);
            
            // Save the new session to history
            const newSession: EvaluationSession = {
                id: `session-${Date.now()}`,
                timestamp: Date.now(),
                jobTitle,
                results: newResults,
                summary: newSummary,
            };
            saveSession(newSession);
            setCurrentSessionId(newSession.id);

        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const resetForm = () => {
        setJobTitle('');
        setJobDescriptionFile(null);
        setResumeFiles([]);
        setResults([]);
        setSummary('');
        setError('');
        setCurrentSessionId(null);
        setFilters({ verdict: 'All', scoreRange: [0, 100] });
    };

    const loadSession = useCallback((sessionId: string) => {
        const session = getSession(sessionId);
        if (session) {
            setJobTitle(session.jobTitle);
            setJobDescriptionFile(null); // Can't restore file objects
            setResumeFiles([]); // Can't restore file objects
            setResults(session.results);
            setSummary(session.summary);
            setCurrentSessionId(session.id);
            setCurrentView('evaluator');
            setError('');
        }
    }, []);

    const renderMainView = () => {
        switch(currentView) {
            case 'evaluator':
                return (
                     <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                            <div className="space-y-8">
                                <JobInfoInput 
                                    jobTitle={jobTitle} 
                                    onJobTitleChange={setJobTitle}
                                    jobDescriptionFile={jobDescriptionFile}
                                    onJobDescriptionChange={setJobDescriptionFile}
                                />
                                <ResumeUploader onFilesChange={setResumeFiles} currentFiles={resumeFiles} />
                                <div className="flex space-x-4">
                                    <button
                                        onClick={handleEvaluate}
                                        disabled={isLoading}
                                        className="w-full bg-gold text-slate-900 font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-gold-dark transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
                                    >
                                        {isLoading && <Spinner className="h-5 w-5 mr-2" />}
                                        {isLoading ? 'Evaluating...' : 'Evaluate Resumes'}
                                    </button>
                                     <button
                                        onClick={resetForm}
                                        disabled={isLoading}
                                        className="w-1/3 bg-slate-700 text-slate-200 font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-slate-600 transition-colors disabled:bg-slate-800"
                                    >
                                       New
                                    </button>
                                </div>
                            </div>
                            <div className="bg-slate-800 p-6 rounded-lg shadow-lg min-h-[300px]">
                                <h2 className="text-xl font-bold mb-4 text-slate-100">Results</h2>
                                {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}
                                {isLoading && (
                                    <div className="flex flex-col items-center justify-center h-full py-10">
                                        <Spinner />
                                        <p className="mt-4 text-slate-400">The AI is analyzing the resumes...</p>
                                    </div>
                                )}
                                {!isLoading && results.length > 0 && (
                                    <div className="space-y-6">
                                         <div>
                                            <h3 className="font-bold text-gold mb-2">Executive Summary</h3>
                                            <p className="text-sm text-slate-300 bg-slate-900/50 p-4 rounded-md">{summary}</p>
                                        </div>
                                        <FilterControls filters={filters} onFilterChange={handleFilterChange} />
                                        <EvaluationResults results={filteredResults} />
                                    </div>
                                )}
                                {!isLoading && !error && results.length === 0 && (
                                    <div className="text-center py-10">
                                        <p className="text-slate-500">Evaluation results will appear here.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                );
            case 'builder':
                return <ResumeBuilderView />;
            case 'history':
                return <HistoryView onLoadSession={loadSession} />;
            case 'profile':
                return <ProfileView onLogout={handleLogout} />;
            default:
                return null;
        }
    }
    
    if (showSplash) {
        return <SplashScreen onAnimationEnd={() => setShowSplash(false)} />
    }
    
    if (!isAuthenticated) {
        return <LoginView onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div className="bg-slate-900 text-slate-200 min-h-screen">
            <Header currentView={currentView} onViewChange={setCurrentView} onLogout={handleLogout} />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {renderMainView()}
            </main>
        </div>
    );
};

export default App;
