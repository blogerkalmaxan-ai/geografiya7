import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHAPTERS, TOC } from '../content/chapters';
import { AVAILABLE, TOPICS } from '../content/topics';
import { PageHead, RequireLogin } from '../components/Layout';
import { useAuth } from '../lib/auth';
import { useMySubmissions } from '../lib/data';
import { effective, supabase } from '../lib/supabase';
import { GAMES_BY_TOPIC, GameCard, GameShell, type GameDef } from '../games/Games';
import type { Topic } from '../content/types';

const actsOf = (t: Topic) => [...t.tasks.map((x) => x.id), t.crossword.id, `${t.id}-rebus`, `${t.id}-test`, ...(t.id === '2.2' ? ['2.2-idea'] : [])];

/* ───── Mavzular va boblar (mundarija) ───── */
export function TopicsPage() {
  const { subs } = useMySubmissions();
  const { session } = useAuth();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHead title="Mavzular va boblar" sub="Kitob mundarijasi: 5 bob, 60 mavzu — darslikdagi raqamlash va ketma-ketlikda." />
      <div className="space-y-8">
        {CHAPTERS.map((c) => {
          const list = TOC.filter((t) => t.chapter === c.n);
          let group = '';
          return (
            <section key={c.n} id={`bob-${c.n}`} className="card scroll-mt-24 overflow-hidden">
              <div className="flex items-center gap-4 px-5 py-4 text-white" style={{ background: c.color }}>
                <span className="font-display text-3xl font-extrabold">{c.roman}</span>
                <div><div className="text-xs font-semibold uppercase tracking-wider opacity-80">{c.roman} BOB</div><div className="font-display text-xl font-extrabold">{c.title}</div></div>
              </div>
              <ul className="divide-y divide-slate-100 dark:divide-slate-700/60">
                {list.map((t) => {
                  const av = AVAILABLE.has(t.id);
                  const topic = TOPICS.find((x) => x.id === t.id);
                  const done = topic ? actsOf(topic).filter((a) => subs[a]).length : 0;
                  const total = topic ? actsOf(topic).length : 0;
                  const head = t.group && t.group !== group ? (group = t.group) : null;
                  return (
                    <li key={t.id}>
                      {head && <div className="bg-slate-50 px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800/50">{head}</div>}
                      {av ? (
                        <Link to={`/mavzu/${t.id}`} className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <span className="w-12 font-mono font-bold" style={{ color: c.color }}>{t.id}</span>
                          <span className="flex-1 font-semibold">{t.title}</span>
                          {session && <span className="hidden text-xs text-slate-500 sm:block">{done}/{total}</span>}
                          {session && <span className="h-2 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><span className="block h-full" style={{ width: `${(done / total) * 100}%`, background: c.color }} /></span>}
                          <span className="text-slate-400">→</span>
                        </Link>
                      ) : (
                        <div className="flex items-center gap-4 px-5 py-3.5 text-slate-400">
                          <span className="w-12 font-mono font-bold">{t.id}</span>
                          <span className="flex-1">{t.title}</span>
                          <span className="chip bg-slate-100 text-slate-500 dark:bg-slate-800">keyingi bosqich</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ───── Geografik o‘yinlar ───── */
export function GamesPage() {
  const [sel, setSel] = useState<{ g: GameDef; t: Topic } | null>(null);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHead title="Geografik elektron o‘yinlar" sub="Har bir mavzu uchun 3 ta o‘yin — faqat shu mavzu tushunchalari asosida. Darajalar bosqichma-bosqich qiyinlashadi." />
      {sel ? <GameShell game={sel.g} topic={sel.t} onClose={() => setSel(null)} /> : (
        <div className="space-y-8">
          {TOPICS.map((t) => (
            <section key={t.id}>
              <h2 className="mb-3 text-lg font-bold"><span className="font-mono text-ocean-600">{t.id}</span> {t.title}</h2>
              <div className="grid gap-3 md:grid-cols-3">{(GAMES_BY_TOPIC[t.id] ?? []).map((g) => <GameCard key={g.id} g={g} onPlay={() => { setSel({ g, t }); window.scrollTo(0, 0); }} />)}</div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───── Bilimlarni tekshirish ───── */
export function TestsPage() {
  const { subs } = useMySubmissions();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHead title="Bilimlarni tekshirish va testlar" sub="Har bir mavzu oxirida 8 savollik test: bir javobli, bir nechta javobli, to‘g‘ri/noto‘g‘ri, moslashtirish, ketma-ketlik, rasm va xarita asosida, qisqa yozma javob." />
      <div className="grid gap-3 sm:grid-cols-2">
        {TOPICS.map((t) => {
          const s = subs[`${t.id}-test`];
          return (
            <Link key={t.id} to={`/mavzu/${t.id}#test`} className="card flex items-center gap-4 p-4 transition hover:-translate-y-0.5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-ocean-100 font-mono font-bold text-ocean-700 dark:bg-ocean-900/50 dark:text-ocean-200">{t.id}</span>
              <div className="flex-1"><div className="font-bold">{t.title}</div><div className="text-xs text-slate-500">{t.test.length} savol</div></div>
              {s ? <span className="chip bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">{s.best_score}/{s.max_score}</span> : <span className="chip bg-slate-100 text-slate-500 dark:bg-slate-800">boshlash</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ───── Mustaqil izlanish ───── */
export function ResearchPage() {
  const { session } = useAuth();
  const [notes, setNotes] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!session) return;
    supabase.from('reflections').select('topic_id,research').eq('user_id', session.user.id).then(({ data }) => {
      const m: Record<string, string> = {}; data?.forEach((r) => { if (r.research) m[r.topic_id] = r.research; }); setNotes(m);
    });
  }, [session]);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHead title="Mustaqil izlanish" sub="Uyda yoki mahallada bajariladigan kichik tadqiqotlar. Kuzatishlaringizni mavzu sahifasida yozib saqlang." />
      <div className="grid gap-4 md:grid-cols-2">
        {TOPICS.map((t) => (
          <div key={t.id} className="card p-5">
            <div className="mb-1 font-mono text-sm font-bold text-ocean-600">{t.id} · {t.title}</div>
            <p className="font-medium">🔍 {t.research.text}</p>
            <a href={t.research.link.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-ocean-600 hover:underline">📱 {t.research.link.label} ↗</a>
            {notes[t.id] && <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm dark:bg-emerald-900/30"><b>Mening yozuvim:</b> {notes[t.id]}</div>}
            <Link to={`/mavzu/${t.id}#izlanish`} className="btn-ghost mt-3">{notes[t.id] ? 'Tahrirlash' : 'Yozish'}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───── Mening ish daftarim ───── */
export function WorkbookPage() {
  const { session } = useAuth();
  const { subs } = useMySubmissions();
  if (!session) return <div className="px-4 py-16"><RequireLogin what="Ish daftari" /></div>;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHead title="Mening ish daftarim" sub="Har bir mavzudagi topshiriqlar holati: bajarilgan, xatosi bor yoki o‘qituvchi tekshirmoqda." />
      <div className="space-y-4">
        {TOPICS.map((t) => (
          <div key={t.id} className="card p-5">
            <div className="mb-3 flex items-center justify-between"><Link to={`/mavzu/${t.id}`} className="font-bold hover:text-ocean-600"><span className="font-mono text-ocean-600">{t.id}</span> {t.title}</Link></div>
            <div className="flex flex-wrap gap-2">
              {[...t.tasks.map((x) => [x.id, `${x.n}-topshiriq`, x.kind] as const), ...(t.id === '2.2' ? [['2.2-idea', 'Taqqoslash jadvali', 'auto'] as const] : []), [t.crossword.id, 'Krossvord', 'auto'] as const, [`${t.id}-rebus`, 'Rebus', 'auto'] as const, [`${t.id}-test`, 'Test', 'auto'] as const].map(([id, label, kind]) => {
                const s = subs[id];
                const st = !s ? 'none' : kind === 'open' && s.teacher_score == null ? 'wait' : effective(s) >= s.max_score ? 'full' : 'part';
                const cls = { none: 'bg-slate-100 text-slate-500 dark:bg-slate-800', wait: 'bg-amber-100 text-amber-800', full: 'bg-emerald-100 text-emerald-800', part: 'bg-rose-100 text-rose-800' }[st];
                return <Link key={id} to={`/mavzu/${t.id}#${id.endsWith('-xw') ? 'krossvord' : id.endsWith('-rebus') ? 'rebus' : id.endsWith('-test') ? 'test' : id.endsWith('idea') ? 'goya' : id}`} className={`chip px-3 py-1.5 ${cls}`}>{label}{s && st !== 'wait' ? ` · ${effective(s)}/${s.max_score}` : st === 'wait' ? ' · ⏳' : ''}</Link>;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
