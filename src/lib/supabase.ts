import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isValidUrl = (url: string | undefined): url is string => {
  if (!url || url === 'https://your-project-url.supabase.co') return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const isConfigured = isValidUrl(supabaseUrl) && !!supabaseAnonKey && supabaseAnonKey !== 'your-anon-key';

const finalUrl = isConfigured ? supabaseUrl : 'https://invalid-placeholder-to-trigger-error.supabase.co';
const finalKey = isConfigured ? supabaseAnonKey : 'invalid-key';

if (!isConfigured) {
  console.error('SUPABASE ERROR: Configuration is missing or using default placeholders.');
  console.error('Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your AI Studio Secrets.');
}

export const supabase = createClient(finalUrl, finalKey);
export { isConfigured };
