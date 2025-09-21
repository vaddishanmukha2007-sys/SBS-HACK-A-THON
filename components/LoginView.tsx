import React, { useState } from 'react';
// Fix: Correctly import icons from the Icons.tsx file.
import { SbsLogoIcon, EmailIcon, LockIcon, GoogleIcon, AppleIcon, FacebookIcon, LinkedInIcon, PhoneIcon } from './Icons';
import { registerUser, loginUser } from '../services/authService';

interface LoginViewProps {
  onLoginSuccess: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (isRegistering) {
            const result = registerUser(email, password);
            if (result.success) {
                setSuccessMessage(result.message);
                setIsRegistering(false); // Switch back to login view
                setEmail('');
                setPassword('');
            } else {
                setError(result.message);
            }
        } else {
            const result = loginUser(email, password);
            if (result.success) {
                onLoginSuccess();
            } else {
                setError(result.message);
            }
        }
    };
    
    const toggleMode = () => {
        setIsRegistering(!isRegistering);
        setError('');
        setSuccessMessage('');
        setEmail('');
        setPassword('');
    }

    // Placeholder for social logins
    const handleSocialLogin = (provider: string) => {
        console.log(`Attempting to log in with ${provider}`);
        // In a real app, you would initiate the OAuth flow here.
        // For this demo, we'll just log the attempt.
        setError(`Login with ${provider} is not implemented in this demo.`);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full mx-auto bg-slate-800 p-8 rounded-xl shadow-lg">
                <div className="text-center mb-8">
                    <SbsLogoIcon className="h-12 w-12 text-gold mx-auto" />
                    <h1 className="text-2xl font-bold text-slate-100 mt-4">SBS Resume Evaluator</h1>
                    <p className="text-slate-400">{isRegistering ? 'Create a new account' : 'Sign in to continue'}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-slate-200">Email Address</label>
                        <div className="mt-1 relative">
                             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <EmailIcon className="h-5 w-5 text-slate-400" />
                            </span>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-700 text-slate-100 pl-10 pr-3 py-2 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-gold focus:border-gold"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="password"className="text-sm font-medium text-slate-200">Password</label>
                        <div className="mt-1 relative">
                             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <LockIcon className="h-5 w-5 text-slate-400" />
                            </span>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-700 text-slate-100 pl-10 pr-3 py-2 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-gold focus:border-gold"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    
                    {error && <p className="text-sm text-red-400 text-center">{error}</p>}
                    {successMessage && <p className="text-sm text-green-400 text-center">{successMessage}</p>}


                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-slate-900 bg-gold hover:bg-gold-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-gold"
                        >
                            {isRegistering ? 'Create Account' : 'Sign In'}
                        </button>
                    </div>
                </form>
                
                 <div className="mt-6 text-center">
                    <p className="text-sm text-slate-400">
                        {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
                        <button onClick={toggleMode} className="font-medium text-gold hover:underline focus:outline-none">
                            {isRegistering ? 'Sign In' : 'Sign Up'}
                        </button>
                    </p>
                </div>
                
                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-600" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-slate-800 text-slate-400">Or continue with</span>
                        </div>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                         <button onClick={() => handleSocialLogin('Google')} className="w-full inline-flex justify-center items-center py-2 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-600">
                            <GoogleIcon className="h-5 w-5 mr-2" />
                            <span>Google</span>
                        </button>
                        <button onClick={() => handleSocialLogin('Apple')} className="w-full inline-flex justify-center items-center py-2 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-600">
                            <AppleIcon className="h-5 w-5 mr-2" />
                            <span>Apple</span>
                        </button>
                        <button onClick={() => handleSocialLogin('Facebook')} className="w-full inline-flex justify-center items-center py-2 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-600">
                            <FacebookIcon className="h-5 w-5 mr-2" />
                            <span>Facebook</span>
                        </button>
                        <button onClick={() => handleSocialLogin('LinkedIn')} className="w-full inline-flex justify-center items-center py-2 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-600">
                            <LinkedInIcon className="h-5 w-5 mr-2" />
                            <span>LinkedIn</span>
                        </button>
                    </div>
                     <div className="mt-3">
                        <button onClick={() => handleSocialLogin('Mobile Number')} className="w-full inline-flex justify-center items-center py-2 px-4 border border-slate-600 rounded-md shadow-sm bg-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-600">
                            <PhoneIcon className="h-5 w-5 mr-2" />
                            <span>Sign in with Mobile Number</span>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LoginView;