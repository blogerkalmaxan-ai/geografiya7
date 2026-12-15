import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { ACHIEVEMENTS, useMySubmissions } from '../lib/data';
import { effective, supabase } from '../lib/supabase';
import { AVAILABLE, TOPICS, topicById } from '../content/topics';
import { chapterOf, TOC } from '../content/chapters';
import { PageHead, RequireLogin } from '../components/Layout';

type Assignment = { id: string; topic_id: string; kind: string; title: string; note: string | null; due_at: string | null };

export default function StudentCabinet() {
  const { profile, session, isStaff, loading } = useAuth();
  const { subs } = useMySubmissions();
  const [cls, setCls] = useState<{ name: string; school: string | null } | null>(null);
  const [games, setGames] = useState<{ game: string; topic_id: string; score: number; max_score: number; created_at: string }[]>([]);
  const [ach, setAch] = useState<string[]>([]);
  const [refl, setRefl] = useState<{ topic_id: string; stars: number; checks: boolean[] }[]>([]);
  const [asg, setAsg] = useState<Assignment[]>([]);
  const [board, setBoard] = useState<{ name: string; points: number; is_me: boolean }[]>([]);

  useEffect(() => {
    if (!session || !profile) return;
    const uid = session.user.id;
    if (profile.class_id) supabase.from('classes').select('name,school').eq('id', profile.class_id).maybeSingle().then(({ data }) => setCls(data));
    supabase.from('game_scores').select('game,topic_id,score,max_score,created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(50).then(({ data }) => setGames(data ?? []));
    supabase.from('achievements').select('code').eq('user_id', uid).then(({ data }) => setAch((data ?? []).map((d) => d.code)));
    supabase.from('reflections').select('topic_id,stars,checks').eq('user_id', uid).then(({ data }) => setRefl((data as any) ?? []));
    supabase.from('assignments').select('*').order('due_at', { ascending: true }).then(({ data }) => setAsg(data ?? []));
    supabase.rpc('class_leaderboard').then(({ data }) => setBoard(data ?? []));
  }, [session, profile]);

  if (loading) return null;
  if (!session) return <div className="px-4 py-16"><RequireLogin what="O‘quvchi kabineti" /></div>;
  if (isStaff) return <Navigate to="/oqituvchi" replace />;

  const list = Object.values(subs);
  const graded = list.filter((s) => s.best_score != null || s.teacher_score != null);
  const total = graded.reduce((a, s) => a + effective(s), 0);
  const max = graded.reduce((a, s) => a + Number(s.max_score), 0);
  const pct = max ? Math.round((total / max) * 100) : 0;
  const correct = list.reduce((a, s) => a + Object.values(s.result ?? {}).filter(Boolean).length, 0);
  const topicsTouched = new Set(list.map((s) => s.topic_id));
  const mistakes = list.filter((s) => s.best_score != null && Number(s.best_score) < Number(s.max_score) && s.teacher_score == null);
  const last = profile?.last_topic && AVAILABLE.has(profile.last_topic) ? profile.last_topic : '1.1';
  const lastT = topicById(last)!;

  const actLabel = (id: string) => { const t = topicById(id.split('-')[0]); const suf = id.split('-')[1]; const task = t?.tasks.find((x) => x.id === id); return task ? `${task.n}-topshiriq: ${task.title}` : suf === 'xw' ? 'Krossvord' : suf === 'rebus' ? 'Rebus' : suf === 'test' ? 'Test' : 'Taqqoslash jadvali'; };
  const anchor = (id: string) => id.endsWith('-xw') ? 'krossvord' : id.endsWith('-rebus') ? 'rebus' : id.endsWith('-test') ? 'test' : id.endsWith('idea') ? 'goya' : id;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageHead title={`Salom, ${profile?.full_name.split(' ')[0]}! 👋`} sub={`${cls ? `${cls.name}${cls.school ? ' · ' + cls.school : ''}` : 'Sinfga biriktirilmagan'} · login: ${profile?.login ?? '—'}`}>
        <Link to={`/mavzu/${last}`} className="btn-green !py-3">▶ Davom ettirish: {last} {lastT.title}</Link>
      </PageHead>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {[[`${pct}%`, 'O‘zlashtirish'], [`${Math.round(total)}`, 'Umumiy ball'], [`${correct}`, 'To‘g‘ri javoblar'], [`${list.length}`, 'Bajarilgan faoliyat'], [`${topicsTouched.size}/${TOPICS.length}`, 'O‘tilgan mavzular'], [`${games.length}`, 'O‘yinlar']].map(([n, t]) => (
          <div key={t} className="card p-4"><div className="font-display text-3xl font-extrabold text-ocean-600 dark:text-ocean-300">{n}</div><div className="text-xs font-semibold text-slate-500">{t}</div></div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {asg.length > 0 && (
            <div className="card p-5">
              <h2 className="mb-3 text-lg font-bold">📌 Vazifalarim</h2>
              <ul className="space-y-2">
                {asg.map((a) => {
                  const t = topicById(a.topic_id);
                  const done = a.kind === 'test' ? !!subs[`${a.topic_id}-test`] : t ? t.tasks.every((x) => subs[x.id]) : false;
                  const late = a.due_at && new Date(a.due_at) < new Date() && !done;
                  return (
                    <li key={a.id}>
                      <Link to={`/mavzu/${a.topic_id}${a.kind === 'test' ? '#test' : '#topshiriqlar'}`} className={`flex flex-wrap items-center gap-3 rounded-xl border p-3 transition hover:border-ocean-400 ${done ? 'border-emerald-300 bg-emerald-50/50 dark:bg-emerald-900/20' : late ? 'border-rose-300 bg-rose-50/50 dark:bg-rose-900/20' : 'border-slate-200 dark:border-slate-700'}`}>
                        <span className="chip bg-ocean-100 text-ocean-800 dark:bg-ocean-900/50 dark:text-ocean-200">{a.kind === 'test' ? 'Test' : a.kind === 'topic' ? 'Mavzu' : 'Uyga vazifa'}</span>
                        <span className="flex-1 font-semibold">{a.title}<span className="block text-xs font-normal text-slate-500">{a.topic_id} {t?.title}{a.note ? ` · ${a.note}` : ''}</span></span>
                        <span className="text-xs font-semibold">{done ? '✅ bajarildi' : a.due_at ? `${late ? '⚠ muddati o‘tdi: ' : 'muddat: '}${new Date(a.due_at).toLocaleString('uz-UZ', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}` : ''}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="card p-5">
            <h2 className="mb-3 text-lg font-bold">📚 Boblar va mavzular bo‘yicha o‘zlashtirish</h2>
            <div className="space-y-2">
              {TOPICS.map((t) => {
                const ss = list.filter((s) => s.topic_id === t.id);
                const got = ss.reduce((a, s) => a + effective(s), 0), mx = ss.reduce((a, s) => a + Number(s.max_score), 0);
                const p = mx ? Math.round((got / mx) * 100) : 0;
                return (
                  <Link key={t.id} to={`/mavzu/${t.id}`} className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <span className="w-10 font-mono text-sm font-bold" style={{ color: chapterOf(t.chapter).color }}>{t.id}</span>
                    <span className="flex-1 truncate text-sm">{t.title}</span>
                    <span className="h-2 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><span className="block h-full rounded-full" style={{ width: `${p}%`, background: chapterOf(t.chapter).color }} /></span>
                    <span className="w-10 text-right text-xs font-semibold">{ss.length ? `${p}%` : '—'}</span>
                  </Link>
                );
              })}
              <p className="pt-2 text-xs text-slate-500">Qolgan {TOC.length - TOPICS.length} ta mavzu keyingi bosqichlarda qo‘shiladi.</p>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="mb-3 text-lg font-bold">🔁 Xatolar ustida ishlash</h2>
            {mistakes.length ? (
              <ul className="space-y-2">
                {mistakes.map((s) => (
                  <li key={s.id}><Link to={`/mavzu/${s.topic_id}#${anchor(s.activity_id)}`} className="flex items-center gap-3 rounded-xl border border-rose-200 p-3 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-900/20">
                    <span className="font-mono text-sm font-bold">{s.topic_id}</span><span className="flex-1 text-sm font-semibold">{actLabel(s.activity_id)}</span>
                    <span className="chip bg-rose-100 text-rose-800">{s.best_score}/{s.max_score}</span><span className="text-sm font-semibold text-ocean-600">Qayta ishlash →</span>
                  </Link></li>
                ))}
              </ul>
            ) : <p className="text-sm text-slate-500">{list.length ? 'Ajoyib — tuzatiladigan xato yo‘q! 🎉' : 'Hali topshiriq bajarilmagan.'}</p>}
          </div>

          <div className="card p-5">
            <h2 className="mb-3 text-lg font-bold">🎮 O‘yin natijalari</h2>
            {games.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {games.slice(0, 10).map((g, i) => <div key={i} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/40"><span><b className="font-mono">{g.topic_id}</b> · {g.game}</span><span className="font-semibold">{g.score}/{g.max_score}</span></div>)}
              </div>
            ) : <p className="text-sm text-slate-500">Hali o‘yin o‘ynalmagan. <Link to="/oyinlar" className="font-semibold text-ocean-600">O‘yinlarga →</Link></p>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-5">
            <h2 className="mb-3 text-lg font-bold">🏅 Yutuqlar va medallar</h2>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(ACHIEVEMENTS).map(([code, a]) => {
                const has = ach.includes(code);
                return <div key={code} title={a.text} className={`rounded-xl border p-3 text-center ${has ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/20' : 'border-slate-200 opacity-50 grayscale dark:border-slate-700'}`}><div className="text-3xl">{a.icon}</div><div className="text-xs font-bold">{a.title}</div><div className="text-[10px] text-slate-500">{a.text}</div></div>;
              })}
            </div>
          </div>
          <div className="card p-5">
            <h2 className="mb-3 text-lg font-bold">🏆 Sinf reytingi</h2>
            {board.length ? (
              <ol className="space-y-1">
                {board.map((b, i) => <li key={i} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${b.is_me ? 'bg-ocean-50 font-bold dark:bg-ocean-900/40' : ''}`}><span className="w-6 text-center">{['🥇', '🥈', '🥉'][i] ?? i + 1}</span><span className="flex-1">{b.name}{b.is_me ? ' (siz)' : ''}</span><span className="font-mono">{Math.round(b.points)}</span></li>)}
              </ol>
            ) : <p className="text-sm text-slate-500">Reyting sinfdoshlar natijalari bilan to‘ladi.</p>}
          </div>
          <div className="card p-5">
            <h2 className="mb-3 text-lg font-bold">✍ O‘zini baholash</h2>
            {refl.length ? refl.map((r) => (
              <div key={r.topic_id} className="flex items-center justify-between py-1 text-sm"><span className="font-mono font-bold">{r.topic_id}</span><span>{(r.checks ?? []).filter(Boolean).length}/3 ✔</span><span className="text-amber-400">{'★'.repeat(r.stars ?? 0)}<span className="text-slate-300">{'★'.repeat(5 - (r.stars ?? 0))}</span></span></div>
            )) : <p className="text-sm text-slate-500">Har mavzu oxiridagi refleksiyani to‘ldiring.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
