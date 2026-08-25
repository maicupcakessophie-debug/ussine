import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tgkumuiiscfezrphioep.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// normalize URL if rest/v1 was included
export const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, '');

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL 또는 Anon Key가 설정되지 않았습니다. .env 파일을 확인해 주세요.');
}

// Client for standard frontend operations
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Designated Administrator Accounts
export const ADMIN_EMAILS = [
  'maicupcake@naver.com'
];

export const isAdminEmail = (email) => {
  if (!email) return false;
  return ADMIN_EMAILS.some(adminEmail => adminEmail.toLowerCase() === email.trim().toLowerCase());
};

export default supabase;
