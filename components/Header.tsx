import React from 'react';
import { SbsLogoIcon } from './Icons';

type View = 'evaluator' | 'builder' | 'history' | 'profile';

interface HeaderProps {
    currentView: View;
    onViewChange: (view: View) => void;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, onLogout }) => {
    
    const NavButton: React.FC<{ view: View; children: React.ReactNode }> = ({ view, children }) => {
        const isActive = currentView === view;
        return (
            <button
                onClick={() => onViewChange(view)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                        ? 'bg-slate-700 text-gold'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
            >
                {children}
            </button>
        );
    };

    return (
        <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                             <SbsLogoIcon className="h-8 w-8 text-gold" />
                        </div>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <NavButton view="evaluator">Resume Evaluator</NavButton>
                                <NavButton view="builder">Resume Builder</NavButton>
                                <NavButton view="history">History</NavButton>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-4 flex items-center md:ml-6">
                            <NavButton view="profile">Profile</NavButton>
                            <button
                                onClick={onLogout}
                                className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                    {/* Mobile menu button could be added here */}
                </div>
            </div>
        </header>
    );
};

export default Header;