"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { WAITERS, Waiter } from '../data/mock';
import { useRouter, usePathname } from 'next/navigation';

interface AuthContextType {
    user: Waiter | null;
    login: (pin: string) => boolean;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<Waiter | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check local storage for session
        const storedUserId = localStorage.getItem('comandero_user_id');
        if (storedUserId) {
            const foundUser = WAITERS.find(w => w.id === storedUserId);
            if (foundUser) {
                setUser(foundUser);
            }
        }
        setIsLoading(false);
    }, []);

    const login = (pin: string) => {
        const foundUser = WAITERS.find(w => w.pin === pin);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem('comandero_user_id', foundUser.id);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('comandero_user_id');
        router.push('/login');
    };

    // Protect routes
    useEffect(() => {
        if (!isLoading && !user && pathname !== '/login') {
            router.push('/login');
        }
    }, [user, isLoading, pathname, router]);

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
