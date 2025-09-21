import type { UserDetails } from '../types';

const USERS_KEY = 'resume-evaluator-users';
const SESSION_KEY = 'resume-evaluator-session';

const getStoredUsers = () => {
    try {
        const users = localStorage.getItem(USERS_KEY);
        if (!users) {
            // Initialize with a default user if none exist
            const defaultUsers = {
                'test@innomatics.com': {
                    password: 'password',
                    profilePicture: null,
                    details: {
                        name: 'Test User',
                        role: 'Hiring Manager'
                    }
                }
            };
            localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
            return defaultUsers;
        }
        return JSON.parse(users);
    } catch (e) {
        return {};
    }
};

const setStoredUsers = (users: object) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (email: string, password: string) => {
    if (!email || !password) {
        return { success: false, message: 'Email and password are required.' };
    }
    const users = getStoredUsers();
    if (users[email]) {
        return { success: false, message: 'User with this email already exists.' };
    }
    users[email] = { 
        password, 
        profilePicture: null,
        details: {
            name: email.split('@')[0], // Default name from email
            role: 'Team Member'
        }
    };
    setStoredUsers(users);
    return { success: true, message: 'Registration successful! You can now sign in.' };
};

export const loginUser = (email: string, password: string) => {
    const users = getStoredUsers();
    if (users[email] && users[email].password === password) {
        try {
            localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
            return { success: true, message: 'Login successful.' };
        } catch (e) {
            return { success: false, message: 'Could not create session.' };
        }
    }
    return { success: false, message: 'Invalid email or password.' };
};

export const logoutUser = () => {
    try {
        localStorage.removeItem(SESSION_KEY);
    } catch (e) {
        console.error('Failed to logout:', e);
    }
};

export const checkAuth = (): { email: string } | null => {
    try {
        const session = localStorage.getItem(SESSION_KEY);
        return session ? JSON.parse(session) : null;
    } catch (e) {
        return null;
    }
};

export const saveProfilePicture = (email: string, imageDataUrl: string) => {
    const users = getStoredUsers();
    if (users[email]) {
        users[email].profilePicture = imageDataUrl;
        setStoredUsers(users);
    }
};

export const getProfilePicture = (email: string): string | null => {
    const users = getStoredUsers();
    return users[email]?.profilePicture || null;
};

export const getUserDetails = (email: string): UserDetails | null => {
    const users = getStoredUsers();
    return users[email]?.details || null;
}

export const updateUserDetails = (email: string, details: UserDetails) => {
    const users = getStoredUsers();
    if (users[email]) {
        users[email].details = details;
        setStoredUsers(users);
    }
};