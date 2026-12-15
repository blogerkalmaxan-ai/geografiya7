import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GLOSSARY } from '../content/glossary';
import { TOPICS } from '../content/topics';
import { PageHead } from '../components/Layout';

const ORDER = ['A', 'B', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z', 'O‘', 'G‘', 'Sh', 'Ch', '#'];
const norm = (s: string) => s.toLowerCase().replace(/[ʻʼ’`']/g, '‘');
function letterOf(t: string) {
  const s = t.replace(/^[«"(]/, '');
  const two = s.slice(0, 2);
  if (/^O[‘ʻʼ’']/i.test(s)) return 'O‘';
  if (/^G[‘ʻʼ’']/i.test(s)) return 'G‘';
  if (/^sh/i.test(two)) return 'Sh';
  if (/^ch/i.test(two)) return 'Ch';
  const c = s[0]?.toUpperCase();
  return ORDER.includes(c) ? c : '#';
}
const titleOf = (id: string) => TOPICS.find((t) => t.id === id)?.title ?? '';

export default function Glossary() {
  const [q, setQ] = useState('');
  const [L, setL] = useState<string | null>(null);
  const items = useMemo(() => {
    const n = norm(q.trim());
    return GLOSSARY.filter((g) => (!n || norm(g.t).includes(n) || norm(g.d).includes(n)) && (!L || letterOf(g.t) === L));
  }, [q, L]);
  const groups = useMemo(() => {
    const m = new Map<string, typeof GLOSSARY>();
    for (const g of items) { const k = letterOf(g.t); if (!m.has(k)) m.set(k, []); m.get(k)!.push(g); }
    return ORDER.filter((k) => m.has(k)).map((k) => [k, m.get(k)!] as const);
  }, [items]);
  const present = useMemo(() => new Set(GLOSSARY.map((g) => letterOf(g.t))), []);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHead title="Geografik atamalar lug‘ati" sub={`Ish daftaridagi ${GLOSSARY.length} ta atama. Har bir atama yonida u o‘rganiladigan mavzu ko‘rsatilgan.`} />
      <div className="card z-10 mb-5 space-y-3 p-4 md:sticky md:top-16">
        <input className="input" placeholder="Atama yoki so‘zni qidiring: masalan, musson, Baykal, plita…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setL(null)} className={`rounded-lg px-2.5 py-1 text-sm font-bold ${!L ? 'bg-ocean-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>Hammasi</button>
          {ORDER.filter((k) => present.has(k)).map((k) => (
            <button key={k} onClick={() => setL(L === k ? null : k)} className={`min-w-[2.2rem] rounded-lg px-2 py-1 text-sm font-bold ${L === k ? 'bg-ocean-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>{k === '#' ? '1°' : k}</button>
          ))}
        </div>
        <div className="text-xs text-slate-500">Topildi: {items.length} ta</div>
      </div>
      {groups.length === 0 && <div className="card p-8 text-center text-slate-500">Hech narsa topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>}
      <div className="space-y-6">
        {groups.map(([k, list]) => (
          <section key={k}>
            <h2 className="mb-2 font-display text-2xl font-extrabold text-ocean-600">{k === '#' ? '1°' : k}</h2>
            <div className="grid gap-2 md:grid-cols-2">
              {list.map((g, i) => (
                <div key={k + i} className="card p-4">
                  <div className="font-bold">{g.t}</div>
                  <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">{g.d}</p>
                  <Link to={`/mavzu/${g.r}`} className="mt-2 inline-block text-xs font-semibold text-ocean-600 hover:underline">📘 {g.r} · {titleOf(g.r)} →</Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
