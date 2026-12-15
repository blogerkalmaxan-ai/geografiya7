import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';

type R = { checks: boolean[]; stars: number; research: string };

export function useReflection(topicId: string) {
  const { session } = useAuth();
  const [r, setR] = useState<R>({ checks: [false, false, false], stars: 0, research: '' });
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!session) { setLoaded(true); return; }
    supabase.from('reflections').select('*').eq('user_id', session.user.id).eq('topic_id', topicId).maybeSingle().then(({ data }) => {
      if (data) setR({ checks: (data.checks as boolean[]) ?? [false, false, false], stars: data.stars ?? 0, research: data.research ?? '' });
      setLoaded(true);
    });
  }, [session, topicId]);
  const save = async (next: R) => {
    setR(next);
    if (!session) return false;
    const { error } = await supabase.from('reflections').upsert({ user_id: session.user.id, topic_id: topicId, checks: next.checks, stars: next.stars, research: next.research, updated_at: new Date().toISOString() }, { onConflict: 'user_id,topic_id' });
    return !error;
  };
  return { r, save, loaded, canSave: !!session };
}

export default function Reflection({ items, refl }: { items: string[]; refl: ReturnType<typeof useReflection> }) {
  const { r, save, canSave } = refl;
  const [saved, setSaved] = useState(false);
  const upd = async (n: R) => { const ok = await save(n); setSaved(ok); setTimeout(() => setSaved(false), 1500); };
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <button key={it} disabled={!canSave} onClick={() => { const c = [...r.checks]; c[i] = !c[i]; upd({ ...r, checks: c }); }}
          className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-semibold transition ${r.checks[i] ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/30' : 'border-slate-200 dark:border-slate-700'}`}>
          <span className={`grid h-6 w-6 place-items-center rounded-md border-2 ${r.checks[i] ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-400'}`}>{r.checks[i] ? '✓' : ''}</span>
          {it}
          <span className="ml-auto text-xs font-normal text-slate-500">{r.checks[i] ? 'bajaraman' : 'hali yo‘q'}</span>
        </button>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold">Mavzuni o‘zlashtirishimga bahom:</span>
        {[1, 2, 3, 4, 5].map((s) => (
          <button key={s} disabled={!canSave} aria-label={`${s} yulduz`} onClick={() => upd({ ...r, stars: s })} className={`text-3xl transition hover:scale-110 ${s <= r.stars ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`}>★</button>
        ))}
        {saved && <span className="text-sm font-semibold text-emerald-600">Saqlandi ✓</span>}
      </div>
      {!canSave && <p className="text-sm text-slate-500">Refleksiyani saqlash uchun tizimga kiring.</p>}
    </div>
  );
}
