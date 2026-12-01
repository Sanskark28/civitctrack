import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

// null when the keys are missing, so the app can show a helpful message
// instead of crashing with a blank page.
export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null;
