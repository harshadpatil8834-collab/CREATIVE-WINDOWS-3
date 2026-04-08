import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isValidUrl = (url: string | undefined): url is string => {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const finalUrl = isValidUrl(supabaseUrl) ? supabaseUrl : 'https://placeholder-project.supabase.co';
const finalKey = supabaseAnonKey || 'placeholder-key';

const isConfigured = isValidUrl(supabaseUrl) && !!supabaseAnonKey;

if (!isConfigured) {
  console.warn('Supabase configuration is incomplete or invalid. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.');
} else {
  console.log('Supabase is configured with URL:', supabaseUrl?.substring(0, 15) + '...');
}

export const supabase = createClient(finalUrl, finalKey);
export { isConfigured };
