import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProfile } from '../types/agronomy.types';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signIn: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  isDevMode: boolean;
}

const defaultDevUser: UserProfile = {
  id: 'dev-user-0000-0000-000000000000',
  full_name: 'Dr. Evelyn Vance',
  organization: 'Apex Agri-Tech Labs',
  role: 'agronomist',
  unit_preference: 'metric'
};

const AuthContext = createContext<AuthContextType>({
  user: defaultDevUser,
  loading: false,
  signIn: async () => {},
  signOut: async () => {},
  isDevMode: !isSupabaseConfigured,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(defaultDevUser);
  const [loading, setLoading] = useState<boolean>(true);
  const isDevMode = !isSupabaseConfigured;

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setUser(defaultDevUser);
      setLoading(false);
      return;
    }

    // Check active Supabase session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Farmer User',
          organization: session.user.user_metadata?.organization || 'Independent Farm',
          role: session.user.user_metadata?.role || 'farmer',
          unit_preference: 'metric'
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Farmer User',
          organization: session.user.user_metadata?.organization || 'Independent Farm',
          role: session.user.user_metadata?.role || 'farmer',
          unit_preference: 'metric'
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string) => {
    if (!isSupabaseConfigured) {
      setUser({
        ...defaultDevUser,
        full_name: email.split('@')[0],
      });
      return;
    }
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) throw error;
  };

  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, isDevMode }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
