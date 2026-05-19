import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { User } from '../types';
import type { UserPreferences } from '../services/matcher';
import { login as authLogin, logout as authLogout, getMockUsers } from '../services/auth';
import { getUser, saveUser, getPreferences, savePreferences } from '../services/persistence';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import { getSupabaseUser, getSupabasePreferences, saveSupabasePreferences } from '../services/supabase-persistence';

const useSupabase = isSupabaseConfigured() && import.meta.env.VITE_AUTH_MOCK !== 'true';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username?: string) => Promise<void>;
  logout: () => Promise<void>;
  availableUsers: User[];
  prefs: UserPreferences;
  updatePrefs: (prefs: UserPreferences) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [prefs, setPrefs] = useState<UserPreferences>(() =>
    !useSupabase ? getPreferences() : { languages: [], maxDifficulty: 'hard' }
  );

  useEffect(() => {
    if (!useSupabase) {
      const saved = getUser();
      if (saved) {
        setUser(saved);
        setIsAuthenticated(true);
        setPrefs(getPreferences());
      }
      setIsLoading(false);
      return;
    }

    supabase!.auth.getSession().then(async ({ data: { session } }: any) => {
      try {
        if (session) {
          const u = await getSupabaseUser();
          if (u) {
            setUser(u);
            setIsAuthenticated(true);
            const p = await getSupabasePreferences();
            setPrefs(p);
          }
        }
      } finally {
        setIsLoading(false);
      }
    });

    const { data: { subscription } } = supabase!.auth.onAuthStateChange(async (_event: any, session: any) => {
      try {
        if (session) {
          const u = await getSupabaseUser();
          if (u) {
            setUser(u);
            setIsAuthenticated(true);
            const p = await getSupabasePreferences();
            setPrefs(p);
          }
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } finally {
        setIsLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = useCallback(async (username?: string) => {
    if (!useSupabase) {
      const loggedIn = authLogin(username);
      setUser(loggedIn);
      saveUser(loggedIn);
      setIsAuthenticated(true);
      return;
    }

    await supabase!.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: window.location.origin,
      },
    });
  }, []);

  const logout = useCallback(async () => {
    if (!useSupabase) {
      authLogout();
      setIsAuthenticated(false);
      setUser(null);
      return;
    }

    await supabase!.auth.signOut();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const updatePrefs = useCallback(async (newPrefs: UserPreferences) => {
    setPrefs(newPrefs);
    if (!useSupabase) {
      savePreferences(newPrefs);
    } else {
      await saveSupabasePreferences(newPrefs);
    }
  }, []);

  const availableUsers = !useSupabase ? getMockUsers() : [];

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout, availableUsers, prefs, updatePrefs }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
