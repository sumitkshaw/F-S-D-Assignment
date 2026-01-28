'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi } from '@/lib/api';
import { User } from '@/lib/types';
import Cookies from 'js-cookie';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, companyName?: string) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const refreshUser = async () => {
        try {
            // Check for token in cookie first, then localStorage
            let token = Cookies.get('token');
            if (!token && typeof window !== 'undefined') {
                token = localStorage.getItem('token') || undefined;
                // If found in localStorage but not in cookie, restore cookie
                if (token) {
                    Cookies.set('token', token, { expires: 7 });
                }
            }

            if (!token) {
                setUser(null);
                setIsLoading(false);
                return;
            }

            const response = await authApi.getMe();
            if (response.data.success) {
                setUser(response.data.user);
            }
        } catch {
            setUser(null);
            Cookies.remove('token');
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        refreshUser();
    }, []);

    const login = async (email: string, password: string) => {
        const response = await authApi.login({ email, password });
        if (response.data.success) {
            Cookies.set('token', response.data.token, { expires: 7 });
            localStorage.setItem('token', response.data.token);
            setUser(response.data.user);
        } else {
            throw new Error(response.data.message || 'Login failed');
        }
    };

    const register = async (name: string, email: string, password: string, companyName?: string) => {
        const response = await authApi.register({ name, email, password, companyName });
        if (response.data.success) {
            Cookies.set('token', response.data.token, { expires: 7 });
            localStorage.setItem('token', response.data.token);
            setUser(response.data.user);
        } else {
            throw new Error(response.data.message || 'Registration failed');
        }
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } finally {
            Cookies.remove('token');
            localStorage.removeItem('token');
            setUser(null);
        }
    };

    const value: AuthContextType = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
