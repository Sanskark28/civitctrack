import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(isSupabaseConfigured);
  const [profileState, setProfileState] = useState({ userId: null, data: null });

  const user = session?.user ?? null;
  const userId = user?.id ?? null;

  // Restore the session on page load and listen for login/logout.
  useEffect(() => {
    if (!supabase) return undefined;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setSessionLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load the profile row whenever the signed-in user changes.
  useEffect(() => {
    if (!supabase || !userId) return undefined;

    let cancelled = false;
    supabase
      .from('profiles')
      .select('full_name, role')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setProfileState({ userId, data: data ?? null });
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const profile = profileState.userId === userId ? profileState.data : null;
  const profileReady = !userId || profileState.userId === userId;

  const signUp = (fullName, email, password) =>
    supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

  const signIn = (email, password) =>
    supabase.auth.signInWithPassword({ email, password });

  const signOut = () => supabase.auth.signOut();

  // Emails a link that opens /reset-password with a temporary session.
  const sendPasswordReset = (email) =>
    supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

  const updatePassword = (password) => supabase.auth.updateUser({ password });

  const value = {
    user,
    profile,
    isAdmin: profile?.role === 'admin',
    // Stay in "loading" until we also know the user's role.
    loading: sessionLoading || !profileReady,
    configured: isSupabaseConfigured,
    signUp,
    signIn,
    signOut,
    sendPasswordReset,
    updatePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
