import { useCallback, useEffect, useState } from 'react';
import { supabase, type Submission } from './supabase';
import { useAuth } from './auth';

export function useMySubmissions(topicId?: string) {
  const { session } = useAuth();
  const [subs, setSubs] = useState<Record<string, Submission>>({});
  const [loading, setLoading] = useState(false);
  const reload = useCallback(async () => {
    if (!session) { setSubs({}); return; }
    setLoading(true);
    let q = supabase.from('submissions').select('*').eq('user_id', session.user.id);
    if (topicId) q = q.eq('topic_id', topicId);
    const { data } = await q;
    const m: Record<string, Submission> = {};
    (data as Submission[] | null)?.forEach((s) => (m[s.activity_id] = s));
    setSubs(m);
    setLoading(false);
  }, [session, topicId]);
  useEffect(() => { reload(); }, [reload]);
  return { subs, reload, loading };
}

export type CheckResult = { items: Record<string, boolean>; score: number; max: number; details?: Record<string, { ok: boolean; why: string; answer: unknown }> | null };

export async function checkActivity(activity: string, response: Record<string, unknown>): Promise<CheckResult> {
  const { data, error } = await supabase.rpc('check_activity', { p_activity: activity, p_response: response });
  if (error) throw new Error(error.message);
  return data as CheckResult;
}

export async function submitOpen(activity: string, response: Record<string, unknown>) {
  const { error } = await supabase.rpc('submit_open', { p_activity: activity, p_response: response });
  if (error) throw new Error(error.message);
}

export async function saveGame(userId: string | undefined, topic: string | null, game: string, score: number, max: number, level = 1) {
  if (!userId) return false;
  const { error } = await supabase.from('game_scores').insert({ user_id: userId, topic_id: topic, game, score: Math.max(0, Math.min(1000, Math.round(score))), max_score: Math.max(1, Math.min(1000, Math.round(max))), level });
  return !error;
}

export async function touchProgress(userId: string, topicId: string) {
  await supabase.from('progress').upsert({ user_id: userId, topic_id: topicId, last_seen: new Date().toISOString() }, { onConflict: 'user_id,topic_id' });
  await supabase.from('profiles').update({ last_topic: topicId }).eq('id', userId);
}

export const ACHIEVEMENTS: Record<string, { icon: string; title: string; text: string }> = {
  first_step: { icon: '🚀', title: 'Birinchi qadam', text: 'Birinchi topshiriqni topshirdingiz' },
  sharp_eye: { icon: '🦅', title: 'O‘tkir ko‘z', text: '5 ta topshiriqni xatosiz bajardingiz' },
  crossword_master: { icon: '🧩', title: 'Krossvord ustasi', text: '3 ta krossvordni to‘liq yechdingiz' },
  test_hero: { icon: '🏅', title: 'Test qahramoni', text: '3 ta testdan 80% dan yuqori natija' },
  gamer: { icon: '🎮', title: 'Geo-o‘yinchi', text: '10 marta geografik o‘yin o‘ynadingiz' },
  explorer: { icon: '🧭', title: 'Kashfiyotchi', text: '6 ta mavzuda ishladingiz' },
  cartographer: { icon: '🗺', title: 'Kartograf', text: 'II bobdagi 6 ta topshiriqni xatosiz bajardingiz' },
};
