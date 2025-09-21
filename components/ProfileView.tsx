import React, { useState, useEffect, useRef } from 'react';
import { checkAuth, getProfilePicture, saveProfilePicture, getUserDetails, updateUserDetails } from '../services/authService';
import { getFiles, deleteFile } from '../services/fileStorageService';
import { SbsLogoIcon, LogoutIcon, CameraIcon, EditIcon, TrashIcon, EyeIcon, XIcon, FileIcon } from './Icons';
import type { UserDetails, StoredFile } from '../types';

interface ProfileViewProps {
    onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onLogout }) => {
    const user = checkAuth();
    const [profilePicture, setProfilePicture] = useState<string | null>(null);
    const [userDetails, setUserDetails] = useState<UserDetails>({ name: '', role: '' });
    const [isEditing, setIsEditing] = useState(false);
    
    const [savedResumes, setSavedResumes] = useState<StoredFile[]>([]);
    const [savedJds, setSavedJds] = useState<StoredFile[]>([]);

    const [modalContent, setModalContent] = useState<{ title: string; content: string } | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const fetchProfileData = () => {
        if (user?.email) {
            setProfilePicture(getProfilePicture(user.email));
            setUserDetails(getUserDetails(user.email) || { name: user.email, role: 'User' });
            setSavedResumes(getFiles('resume'));
            setSavedJds(getFiles('jobDescription'));
        }
    };

    useEffect(() => {
        fetchProfileData();
    }, [user?.email]);

    const handlePictureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && user?.email) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                saveProfilePicture(user.email, base64String);
                setProfilePicture(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSaveDetails = () => {
        if (user?.email) {
            updateUserDetails(user.email, userDetails);
            setIsEditing(false);
        }
    };
    
    const handleCancelEdit = () => {
        // Revert changes by refetching original data from the service
        if (user?.email) {
            setUserDetails(getUserDetails(user.email) || { name: user.email, role: 'User' });
        }
        setIsEditing(false);
    };

    const handleDeleteFile = (type: 'resume' | 'jobDescription', name: string) => {
        deleteFile(type, name);
        // Refresh the list after deletion
        if (type === 'resume') {
            setSavedResumes(getFiles('resume'));
        } else {
            setSavedJds(getFiles('jobDescription'));
        }
    };

    const FileList: React.FC<{ title: string; files: StoredFile[]; type: 'resume' | 'jobDescription' }> = ({ title, files, type }) => (
        <div className="bg-slate-900/50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gold mb-3">{title}</h3>
            {files.length > 0 ? (
                <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {files.map(file => (
                        <li key={file.name} className="flex items-center justify-between bg-slate-700 p-2 rounded-md">
                            <span className="text-sm text-slate-200 truncate pr-2">{file.name}</span>
                            <div className="flex items-center space-x-2 flex-shrink-0">
                                <button onClick={() => setModalContent({ title: file.name, content: file.content })} className="text-slate-400 hover:text-gold"><EyeIcon className="w-5 h-5" /></button>
                                <button onClick={() => handleDeleteFile(type, file.name)} className="text-slate-400 hover:text-red-400"><TrashIcon className="w-5 h-5" /></button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-slate-500 text-center py-4">No saved {type === 'resume' ? 'resumes' : 'job descriptions'} found.</p>
            )}
        </div>
    );
    
    return (
        <>
            <div className="bg-slate-800 p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column: Profile Pic & Basic Info */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <div className="relative mb-4">
                            <input type="file" ref={fileInputRef} onChange={handlePictureUpload} accept="image/*" className="hidden" />
                            <div className="w-32 h-32 rounded-full bg-slate-700 flex items-center justify-center cursor-pointer ring-4 ring-slate-700 hover:ring-gold transition-all duration-300 group" onClick={() => fileInputRef.current?.click()}>
                                {profilePicture ? <img src={profilePicture} alt="Profile" className="w-full h-full rounded-full object-cover" /> : <SbsLogoIcon className="w-16 h-16 text-slate-500" />}
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-full flex items-center justify-center transition-opacity duration-300">
                                    <CameraIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            </div>
                        </div>
                        {isEditing ? (
                            <div className="w-full space-y-2">
                                <input type="text" name="name" value={userDetails.name} onChange={handleDetailsChange} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                                <input type="text" name="role" value={userDetails.role} onChange={handleDetailsChange} className="w-full bg-slate-700 text-slate-100 p-2 rounded border border-slate-600 focus:ring-gold focus:border-gold"/>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold text-slate-100">{userDetails.name}</h2>
                                <p className="text-gold">{userDetails.role}</p>
                                <p className="text-sm text-slate-400 mt-1">{user?.email}</p>
                            </>
                        )}
                        <div className="mt-4 flex space-x-2">
                            {isEditing ? (
                                <>
                                    <button onClick={handleSaveDetails} className="bg-gold text-slate-900 font-semibold px-4 py-2 rounded-md text-sm">Save</button>
                                    <button onClick={handleCancelEdit} className="bg-slate-600 text-slate-200 font-semibold px-4 py-2 rounded-md text-sm">Cancel</button>
                                </>
                            ) : (
                                <button onClick={() => setIsEditing(true)} className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold px-4 py-2 rounded-md text-sm">
                                    <EditIcon className="w-4 h-4" /><span>Edit Profile</span>
                                </button>
                            )}
                        </div>
                         <button onClick={onLogout} className="mt-4 flex items-center justify-center space-x-2 bg-red-900/50 hover:bg-red-900/80 text-red-300 font-bold py-2 px-4 rounded-lg transition-colors w-full">
                            <LogoutIcon className="w-5 h-5" /><span>Logout</span>
                        </button>
                    </div>

                    {/* Right Column: Saved Files */}
                    <div className="md:col-span-2 space-y-6">
                        <FileList title="Saved Resumes" files={savedResumes} type="resume" />
                        <FileList title="Saved Job Descriptions" files={savedJds} type="jobDescription" />
                    </div>
                </div>
            </div>

            {/* File Content Modal */}
            {modalContent && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
                        <div className="flex items-center justify-between p-4 border-b border-slate-700">
                            <h3 className="text-lg font-bold text-gold truncate">{modalContent.title}</h3>
                            <button onClick={() => setModalContent(null)} className="text-slate-400 hover:text-white"><XIcon className="w-6 h-6" /></button>
                        </div>
                        <pre className="p-6 text-sm text-slate-200 overflow-y-auto whitespace-pre-wrap font-sans">
                            {modalContent.content}
                        </pre>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProfileView;