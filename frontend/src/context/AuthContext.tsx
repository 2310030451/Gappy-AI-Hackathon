import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../lib/api';

type AuthUser = {
  id: number;
  email: string;
  name: string;
  role: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  signup: (payload: { email: string; password: string; name: string; role: string }) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const storageKey = 'businessos-session';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === 'undefined') return null;
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return null;
    try {
      return JSON.parse(stored).user as AuthUser | null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return null;
    try {
      return JSON.parse(stored).token as string | null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user && token) {
      window.localStorage.setItem(storageKey, JSON.stringify({ user, token }));
    } else {
      window.localStorage.removeItem(storageKey);
    }
  }, [user, token]);

  const login = async (payload: { email: string; password: string }) => {
    const response = await authApi.login(payload);
    if (!response) {
      throw new Error('Authentication failed');
    }
    setToken(response.token);
    setUser(response.user);
  };

  const signup = async (payload: { email: string; password: string; name: string; role: string }) => {
    const response = await authApi.signup(payload);
    if (!response) {
      throw new Error('Authentication failed');
    }
    setToken(response.token);
    setUser(response.user);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, isAuthenticated: Boolean(user && token), login, signup, logout }),
    [user, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
