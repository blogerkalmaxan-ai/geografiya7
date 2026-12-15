import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const KEY = import.meta.env.VITE_SUPABASE_KEY as string;

/* localStorage ba’zi ko‘rgichlarda taqiqlangan — xotiradagi zaxira bilan ishlaymiz */
const mem = new Map<string, string>();
const safeStorage = {
  getItem: (k: string) => { try { return window.localStorage.getItem(k); } catch { return mem.get(k) ?? null; } },
  setItem: (k: string, v: string) => { try { window.localStorage.setItem(k, v); } catch { mem.set(k, v); } },
  removeItem: (k: string) => { try { window.localStorage.removeItem(k); } catch { mem.delete(k); } },
};

export const supabase = createClient(SUPABASE_URL, KEY, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: 'geo7-auth', storage: safeStorage, detectSessionInUrl: false },
});

export const STUDENT_DOMAIN = 'oquvchi.geo7.uz';
export const studentEmail = (login: string, code: string) =>
  `${login.trim().toLowerCase()}.${code.trim().toLowerCase()}@${STUDENT_DOMAIN}`;

export async function callAccounts<T = any>(body: Record<string, unknown>): Promise<T> {
  const { data: s } = await supabase.auth.getSession();
  const res = await fetch(`${SUPABASE_URL}/functions/v1/accounts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: KEY,
      ...(s.session ? { Authorization: `Bearer ${s.session.access_token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({ error: 'Server javobi noto‘g‘ri' }));
  if (!res.ok || json.error) throw new Error(json.error || 'Xatolik yuz berdi');
  return json as T;
}

export type Profile = {
  id: string;
  role: 'student' | 'teacher' | 'admin';
  full_name: string;
  login: string | null;
  class_id: string | null;
  group_id: string | null;
  school: string | null;
  last_topic: string | null;
};

export type Submission = {
  id: string;
  user_id: string;
  activity_id: string;
  topic_id: string;
  response: Record<string, any>;
  result: Record<string, boolean>;
  score: number | null;
  best_score: number | null;
  max_score: number;
  attempts: number;
  teacher_score: number | null;
  teacher_comment: string | null;
  updated_at: string;
};

export const effective = (s: Pick<Submission, 'teacher_score' | 'best_score'>) => Number(s.teacher_score ?? s.best_score ?? 0);

export function randomCode(n = 6) {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: n }, () => a[Math.floor(Math.random() * a.length)]).join('');
}
