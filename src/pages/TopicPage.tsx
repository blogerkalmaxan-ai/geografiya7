import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { topicById, TOPICS } from '../content/topics';
import { chapterOf, TOC } from '../content/chapters';
import type { Task } from '../content/types';
import { useAuth } from '../lib/auth';
import { touchProgress, useMySubmissions } from '../lib/data';
import TaskView from '../components/topic/TaskView';
import Crossword from '../components/topic/Crossword';
import Rebus from '../components/topic/Rebus';
import TestView from '../components/topic/TestView';
import Reflection, { useReflection } from '../components/topic/Reflection';
import { Idea, Infographic } from '../components/topic/Visuals';
import { GAMES_BY_TOPIC, GameCard, GameShell, type GameDef } from '../games/Games';

const SECTIONS = [
  ['mohiyat', 'Mohiyat'], ['tushunchalar', 'Tushunchalar'], ['goya', 'Asosiy g‘oya'], ['infografika', 'Infografika'],
  ['topshiriqlar', 'Topshiriqlar'], ['krossvord', 'Krossvord'], ['rebus', 'Rebus'], ['izlanish', 'Mustaqil izlanish'],
  ['oyinlar', 'O‘yinlar'], ['test', 'Bilimni tekshirish'], ['refleksiya', 'Refleksiya'],
] as const;

const IDEA_22: Task = {
  id: '2.2-idea', n: 0, icon: '🧭', title: 'Taqqoslash jadvali', badge: 'Bo‘sh kataklarni to‘ldiring', kind: 'auto', maxScore: 4,
  instruction: 'Geografik kenglik va uzunlikni taqqoslang.',
  table: {
    columns: ['Belgi', 'Geografik kenglik', 'Geografik uzunlik'],
    rows: [
      ['Hisob boshi', 'ekvator (0°)', 'Bosh meridian (0°)'],
      ['Qaysi chiziqlar bildiradi', 'parallellar', { id: 'b1', type: 'select', options: ['parallellar', 'meridianlar'] }],
      ['Qiymat oralig‘i', { id: 'b2', type: 'select', options: ['0° — 90°', '0° — 180°'] }, '0° — 180°'],
      ['Yo‘nalishlar', 'shimoliy / janubiy', { id: 'b3', type: 'select', options: ['shimoliy / janubiy', 'sharqiy / g‘arbiy'] }],
      ['Xaritada qayerda yozilgan', { id: 'b4', type: 'select', options: ['chap va o‘ng ramkada', 'yuqori va pastki ramkada'] }, 'yuqori va pastki ramkada'],
    ],
  },
};

function Section({ id, title, icon, children }: { id: string; title: string; icon: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold"><span>{icon}</span>{title}</h2>
      {children}
    </section>
  );
}

export default function TopicPage() {
  const { id = '' } = useParams();
  const topic = topicById(id);
  const { session } = useAuth();
  const { subs, reload } = useMySubmissions(id);
  const refl = useReflection(id);
  const [game, setGame] = useState<GameDef | null>(null);
  const [researchDraft, setResearchDraft] = useState('');
  const [researchSaved, setResearchSaved] = useState(false);

  useEffect(() => { if (session && topic) touchProgress(session.user.id, topic.id); }, [session, topic]);
  useEffect(() => { setResearchDraft(refl.r.research); }, [refl.r.research]);
  useEffect(() => { setGame(null); }, [id]);

  if (!topic) {
    const t = TOC.find((x) => x.id === id);
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="text-5xl">🗺</div>
        <h1 className="mt-4 text-2xl font-extrabold">{t ? `${t.id}. ${t.title}` : 'Mavzu topilmadi'}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{t ? 'Bu mavzu platformaning keyingi bosqichida qo‘shiladi. Hozir ochiq mavzular «Mavzular» bo‘limida belgilangan.' : 'Bunday mavzu kitobda yo‘q.'}</p>
        <Link to="/mavzular" className="btn-primary mt-6">Mavzular ro‘yxatiga</Link>
      </div>
    );
  }
  const ch = chapterOf(topic.chapter);
  const idx = TOPICS.findIndex((t) => t.id === topic.id);
  const prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  const games = GAMES_BY_TOPIC[topic.id] ?? [];

  const acts = [...topic.tasks.map((t) => t.id), topic.crossword.id, `${topic.id}-rebus`, `${topic.id}-test`, ...(topic.id === '2.2' ? ['2.2-idea'] : [])];
  const doneCount = acts.filter((a) => subs[a]).length;

  return (
    <div>
      {/* Sarlavha */}
      <div className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${ch.color}, #0b1f3a)` }}>
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-white md:grid-cols-[1.4fr_1fr] md:py-12">
          <div>
            <Link to="/mavzular" className="text-sm font-semibold opacity-80 hover:opacity-100">← {ch.roman} BOB · {ch.title.toUpperCase()}</Link>
            <div className="mt-3 flex items-start gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 font-display text-2xl font-extrabold backdrop-blur">{topic.id}</span>
              <div>
                <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{topic.title}</h1>
                {topic.badge && <span className="chip mt-2 bg-white/20 text-white">{topic.badge}</span>}
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed opacity-95"><b>Mavzu mohiyati.</b> {topic.essence}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="chip bg-white/20 text-white">📘 {topic.textbook}</span>
              <span className="chip bg-white/20 text-white">📄 Ish daftari: {topic.bookPage}-bet</span>
              {session && <span className="chip bg-white/20 text-white">✅ {doneCount}/{acts.length} faoliyat</span>}
            </div>
          </div>
          <div className="flex items-center justify-center">
            {topic.image ? <img src={topic.image} alt={topic.title} className="max-h-64 w-full rounded-2xl object-cover shadow-2xl" /> : (
              <div className="grid h-56 w-full place-items-center rounded-2xl bg-white/10 text-center backdrop-blur">
                <div><div className="text-6xl">{['🌍', '🗺', '⛰', '🌊', '🌏'][topic.chapter - 1]}</div><div className="mt-2 font-display text-xl font-bold">{ch.title}</div></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="no-print hidden lg:block">
          <nav className="sticky top-24 space-y-0.5 text-sm">
            {SECTIONS.map(([sid, label]) => <a key={sid} href={`#${sid}`} onClick={(e) => { e.preventDefault(); document.getElementById(sid)?.scrollIntoView({ behavior: 'smooth' }); }} className="block rounded-lg px-3 py-1.5 font-medium text-slate-600 hover:bg-white hover:text-ink dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">{label}</a>)}
            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
              {prev && <Link to={`/mavzu/${prev.id}`} className="block truncate px-3 py-1 text-xs text-slate-500 hover:text-ocean-600">← {prev.id} {prev.title}</Link>}
              {next && <Link to={`/mavzu/${next.id}`} className="block truncate px-3 py-1 text-xs text-slate-500 hover:text-ocean-600">{next.id} {next.title} →</Link>}
            </div>
          </nav>
        </aside>

        <div className="min-w-0 space-y-12">
          <div className="no-print -mt-2 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {SECTIONS.map(([sid, label]) => <a key={sid} href={`#${sid}`} onClick={(e) => { e.preventDefault(); document.getElementById(sid)?.scrollIntoView({ behavior: 'smooth' }); }} className="chip shrink-0 border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">{label}</a>)}
          </div>

          <Section id="mohiyat" title="Mavzuning qisqacha mohiyati" icon="📌">
            <div className="card p-5">
              <p className="leading-relaxed">{topic.essence}</p>
              <div className="mt-4 rounded-xl bg-ocean-50 p-4 dark:bg-ocean-900/30">
                <div className="font-bold">🎯 O‘rganish maqsadi — mavzu oxirida men:</div>
                <ul className="mt-2 grid gap-1 sm:grid-cols-3">{topic.reflection.map((r) => <li key={r} className="text-sm">✔ {r.toLowerCase()}</li>)}</ul>
              </div>
            </div>
          </Section>

          <Section id="tushunchalar" title="Asosiy tushunchalar" icon="🔑">
            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {topic.concepts.map(([t, d]) => (
                    <tr key={t} className="border-b border-slate-100 last:border-0 dark:border-slate-700/60">
                      <th className="w-2/5 bg-slate-50 px-4 py-3 text-left font-bold align-top dark:bg-slate-800/50">{t}</th>
                      <td className="px-4 py-3">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="goya" title={topic.ideaTitle} icon="🧭">
            {topic.id === '2.2' ? <TaskView task={IDEA_22} sub={subs['2.2-idea']} onSaved={reload} color={ch.color} /> : <div className="card p-5"><Idea topic={topic.id} /></div>}
            <div className="mt-4 flex gap-3 rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-900/20">
              <span className="text-2xl">💡</span>
              <div><div className="font-bold">Eslab qoling!</div><p className="text-sm leading-relaxed">{topic.remember}</p></div>
            </div>
          </Section>

          <Section id="infografika" title={topic.infoTitle} icon="📊">
            <div className="card p-5"><Infographic topic={topic.id} /></div>
          </Section>

          <Section id="topshiriqlar" title="Interaktiv topshiriqlar" icon="✏️">
            <div className="space-y-6">
              {topic.tasks.map((t) => <TaskView key={t.id} task={t} sub={subs[t.id]} onSaved={reload} color={ch.color} />)}
            </div>
          </Section>

          <Section id="krossvord" title="Geografik krossvord" icon="🧩">
            <div className="card p-5"><Crossword xw={topic.crossword} sub={subs[topic.crossword.id]} onSaved={reload} color={ch.color} /></div>
          </Section>

          <Section id="rebus" title="Rebus laboratoriyasi" icon="🎯">
            <div className="card p-5"><Rebus id={`${topic.id}-rebus`} parts={topic.rebus} sub={subs[`${topic.id}-rebus`]} onSaved={reload} /></div>
          </Section>

          <Section id="izlanish" title="Mustaqil izlanish" icon="🔍">
            <div className="card grid gap-4 p-5 md:grid-cols-[1fr_auto]">
              <div>
                <p className="font-medium">{topic.research.text}</p>
                <textarea className="input mt-3" rows={4} placeholder="Kuzatishlaringizni shu yerga yozing…" value={researchDraft} disabled={!session} onChange={(e) => setResearchDraft(e.target.value)} />
                <div className="mt-2 flex items-center gap-3">
                  {session ? <button className="btn-primary" disabled={researchDraft === refl.r.research} onClick={async () => { const ok = await refl.save({ ...refl.r, research: researchDraft }); setResearchSaved(ok); setTimeout(() => setResearchSaved(false), 1500); }}>Saqlash</button> : <Link to="/kirish" className="btn-primary">Saqlash uchun kiring</Link>}
                  {researchSaved && <span className="text-sm font-semibold text-emerald-600">Saqlandi ✓</span>}
                </div>
              </div>
              <a href={topic.research.link.url} target="_blank" rel="noreferrer" className="flex max-w-[220px] items-center gap-3 self-start rounded-2xl border border-slate-200 p-3 hover:border-ocean-400 dark:border-slate-700">
                <span className="text-3xl">📱</span><span className="text-sm font-semibold">{topic.research.link.label} ↗</span>
              </a>
            </div>
          </Section>

          <Section id="oyinlar" title="Mavzuga oid elektron o‘yinlar" icon="🎮">
            {game ? <GameShell game={game} topic={topic} onClose={() => setGame(null)} /> : (
              <div className="grid gap-3 md:grid-cols-3">{games.map((g) => <GameCard key={g.id} g={g} onPlay={() => setGame(g)} />)}</div>
            )}
          </Section>

          <Section id="test" title="Bilimni tekshirish" icon="📝">
            <TestView id={`${topic.id}-test`} questions={topic.test} sub={subs[`${topic.id}-test`]} onSaved={reload} />
          </Section>

          <Section id="refleksiya" title="Refleksiya va o‘zini baholash" icon="✍">
            <div className="card p-5"><Reflection items={topic.reflection} refl={refl} /></div>
          </Section>

          <div className="no-print flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-700">
            {prev ? <Link to={`/mavzu/${prev.id}`} className="btn-ghost">← {prev.id} {prev.title}</Link> : <span />}
            {next ? <Link to={`/mavzu/${next.id}`} className="btn-primary">{next.id} {next.title} →</Link> : <Link to="/mavzular" className="btn-primary">Mundarijaga qaytish</Link>}
          </div>
        </div>
      </div>
    </div>
  );
}
