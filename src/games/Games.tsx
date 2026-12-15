import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useAuth } from '../lib/auth';
import { saveGame } from '../lib/data';
import type { Topic } from '../content/types';
import { BANDS } from '../components/topic/Figures';
import WorldMap from '../components/WorldMap';
import { BOOK_CITIES, fmtLat, fmtLon, haversineKm } from '../components/geo';

const rnd = (n: number) => Math.floor(Math.random() * n);
function shuffle<T>(a: T[]) { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = rnd(i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }

export type GameDef = { id: string; icon: string; title: string; kind: string; desc: string; render: (p: GameProps) => ReactNode };
type GameProps = { topic: Topic; onFinish: (score: number, max: number, level: number) => void };

/* ───────── Umumiy qobiq: natija va saqlash ───────── */
export function GameShell({ game, topic, onClose }: { game: GameDef; topic: Topic; onClose?: () => void }) {
  const { session } = useAuth();
  const [done, setDone] = useState<{ score: number; max: number; level: number; saved: boolean } | null>(null);
  const [round, setRound] = useState(0);
  const finish = async (score: number, max: number, level: number) => {
    const saved = await saveGame(session?.user.id, topic.id, game.id, score, max, level);
    setDone({ score, max, level, saved });
  };
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-ocean-600 to-leaf-600 px-5 py-3 text-white dark:border-slate-700">
        <span className="text-2xl">{game.icon}</span>
        <div><div className="font-display text-lg font-extrabold">{game.title}</div><div className="text-xs opacity-90">{game.kind} · {topic.id} {topic.title}</div></div>
        {onClose && <button className="ml-auto rounded-lg bg-white/20 px-3 py-1.5 text-sm font-semibold hover:bg-white/30" onClick={onClose}>✕ Yopish</button>}
      </div>
      <div className="p-5">
        {done ? (
          <div className="animate-pop py-6 text-center">
            <div className="text-5xl">{done.score / done.max >= 0.8 ? '🏆' : done.score / done.max >= 0.5 ? '⭐' : '💪'}</div>
            <div className="mt-2 font-display text-3xl font-extrabold">{done.score} / {done.max}</div>
            <div className="text-sm text-slate-500">{done.level}-daraja</div>
            <p className="mt-2 text-sm">{done.saved ? 'Natija kabinetingizga saqlandi ✅' : session ? 'Natijani saqlab bo‘lmadi' : 'Natijani saqlash uchun tizimga kiring'}</p>
            <div className="mt-4 flex justify-center gap-2">
              <button className="btn-primary" onClick={() => { setDone(null); setRound((r) => r + 1); }}>Yana o‘ynash</button>
              {onClose && <button className="btn-ghost" onClick={onClose}>O‘yinlarga qaytish</button>}
            </div>
          </div>
        ) : <div key={round}>{game.render({ topic, onFinish: finish })}</div>}
      </div>
    </div>
  );
}

function LevelPick({ onPick, labels = ['1-daraja', '2-daraja', '3-daraja'], note }: { onPick: (l: number) => void; labels?: string[]; note?: string }) {
  return (
    <div className="py-4 text-center">
      {note && <p className="mb-4 text-slate-600 dark:text-slate-300">{note}</p>}
      <div className="flex flex-wrap justify-center gap-2">
        {labels.map((l, i) => <button key={l} className={i === 0 ? 'btn-green' : 'btn-primary'} onClick={() => onPick(i + 1)}>{['🌱', '🌿', '🌳'][i]} {l}</button>)}
      </div>
    </div>
  );
}

/* ───────── 1. Geografik xotira (kartochkalar) ───────── */
function Memory({ topic, onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  const [cards, setCards] = useState<{ id: number; pair: number; text: string; kind: 't' | 'd' }[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const fired = useRef(false);
  const start = (l: number) => {
    const n = [4, 6, 8][l - 1];
    const pairs = shuffle(topic.concepts).slice(0, Math.min(n, topic.concepts.length));
    setCards(shuffle(pairs.flatMap(([t, d], i) => [{ id: i * 2, pair: i, text: t, kind: 't' as const }, { id: i * 2 + 1, pair: i, text: d.length > 70 ? d.slice(0, 68) + '…' : d, kind: 'd' as const }])));
    setLevel(l); setFound(new Set()); setOpen([]); setMoves(0);
  };
  const pairs = cards.length / 2;
  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open.map((i) => cards[i]);
    const t = setTimeout(() => {
      if (a.pair === b.pair) setFound((f) => new Set(f).add(a.pair));
      setOpen([]);
    }, a.pair === b.pair ? 300 : 900);
    return () => clearTimeout(t);
  }, [open, cards]);
  useEffect(() => { if (level && pairs && found.size === pairs && !fired.current) { fired.current = true; const score = Math.max(1, Math.round(pairs * 10 - Math.max(0, moves - pairs) * 2)); onFinish(Math.min(score, pairs * 10), pairs * 10, level); } }, [found, pairs, level, moves, onFinish]);
  if (!level) return <LevelPick onPick={start} labels={['4 juft', '6 juft', '8 juft']} note="Kartochkalarni oching va atamani uning ta’rifi bilan juftlang." />;
  return (
    <div>
      <div className="mb-3 flex justify-between text-sm font-semibold"><span>Topildi: {found.size}/{pairs}</span><span>Yurishlar: {moves}</span></div>
      <div className={`grid gap-2 ${pairs > 6 ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-4'}`}>
        {cards.map((c, i) => {
          const shown = open.includes(i) || found.has(c.pair);
          return (
            <button key={c.id} disabled={shown || open.length === 2} onClick={() => { setOpen((o) => [...o, i]); if (open.length === 1) setMoves((m) => m + 1); }}
              className={`min-h-[92px] rounded-xl border-2 p-2 text-xs font-semibold transition sm:text-sm ${found.has(c.pair) ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/30' : shown ? 'border-ocean-400 bg-white dark:bg-slate-800' : 'border-transparent bg-gradient-to-br from-ocean-500 to-ocean-700 text-white'}`}>
              {shown ? <span className={c.kind === 't' ? 'font-display text-sm font-extrabold sm:text-base' : ''}>{c.text}</span> : <span className="text-2xl">🌍</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── 2. Tezkor geograf (vaqtga qarshi) ───────── */
function Quick({ topic, onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [asked, setAsked] = useState(0);
  const [q, setQ] = useState<{ def: string; opts: string[]; ans: string } | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const next = () => {
    const [t, d] = topic.concepts[rnd(topic.concepts.length)];
    const others = shuffle(topic.concepts.filter((c) => c[0] !== t)).slice(0, 3).map((c) => c[0]);
    setQ({ def: d, ans: t, opts: shuffle([t, ...others]) });
  };
  const start = (l: number) => { setLevel(l); setTime([60, 45, 30][l - 1]); setScore(0); setAsked(0); next(); };
  useEffect(() => {
    if (!level) return;
    if (time <= 0) { onFinish(score, Math.max(asked, 1) * 10, level); return; }
    const t = setTimeout(() => setTime((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [time, level]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!level) return <LevelPick onPick={start} labels={['60 soniya', '45 soniya', '30 soniya']} note="Ta’rifga mos atamani tez toping. Har bir to‘g‘ri javob — 10 ball." />;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="chip bg-ocean-100 text-lg text-ocean-800 dark:bg-ocean-900/40 dark:text-ocean-200">⭐ {score}</span>
        <div className="h-2 flex-1 mx-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-gradient-to-r from-leaf-500 to-ocean-500 transition-all" style={{ width: `${(time / [60, 45, 30][level - 1]) * 100}%` }} /></div>
        <span className="font-mono font-bold">⏱ {time}s</span>
      </div>
      {q && (
        <div className={`rounded-2xl p-4 transition ${flash === 'ok' ? 'bg-emerald-50 dark:bg-emerald-900/30' : flash === 'bad' ? 'bg-rose-50 dark:bg-rose-900/30' : 'bg-slate-50 dark:bg-slate-800/40'}`}>
          <p className="mb-4 text-center text-lg font-semibold">«{q.def}»</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.opts.map((o) => <button key={o} className="rounded-xl border-2 border-slate-200 bg-white px-3 py-3 font-semibold hover:border-ocean-400 dark:border-slate-700 dark:bg-slate-900" onClick={() => { const ok = o === q.ans; setFlash(ok ? 'ok' : 'bad'); setTimeout(() => setFlash(null), 300); if (ok) setScore((s) => s + 10); setAsked((a) => a + 1); next(); }}>{o}</button>)}
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────── Turli savolli raundlar uchun umumiy mexanika ───────── */
function Rounds<T>({ make, render, n = 10, level, onFinish, check, explain }: { make: () => T; render: (q: T, answer: (a: string) => void) => ReactNode; n?: number; level: number; onFinish: GameProps['onFinish']; check: (q: T, a: string) => boolean; explain?: (q: T) => string }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState<T>(() => make());
  const [fb, setFb] = useState<{ ok: boolean; text?: string } | null>(null);
  const answer = (a: string) => {
    if (fb) return;
    const ok = check(q, a);
    setFb({ ok, text: explain?.(q) });
    const s = score + (ok ? 10 : 0);
    setScore(s);
    setTimeout(() => {
      setFb(null);
      if (i + 1 >= n) onFinish(s, n * 10, level);
      else { setI(i + 1); setQ(make()); }
    }, ok ? 700 : 1600);
  };
  return (
    <div>
      <div className="mb-3 flex justify-between text-sm font-semibold"><span>Savol {i + 1}/{n}</span><span>⭐ {score}</span></div>
      {render(q, answer)}
      {fb && <div className={`mt-3 animate-pop rounded-xl p-3 text-center font-semibold ${fb.ok ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-200'}`}>{fb.ok ? '✅ To‘g‘ri!' : '❌ Noto‘g‘ri.'} {!fb.ok && fb.text}</div>}
    </div>
  );
}
const Btns = ({ opts, onPick }: { opts: string[]; onPick: (o: string) => void }) => (
  <div className="grid gap-2 sm:grid-cols-2">{opts.map((o) => <button key={o} className="rounded-xl border-2 border-slate-200 bg-white px-3 py-3 font-semibold transition hover:border-ocean-400 hover:bg-ocean-50 dark:border-slate-700 dark:bg-slate-900" onClick={() => onPick(o)}>{o}</button>)}</div>
);

/* ───────── 1.1: Geografik detektiv — tarmoqni guruhga ajrat ───────── */
const BRANCH_GROUP: [string, string, string][] = [['🌦', 'Iqlimshunoslik', 'T'], ['💧', 'Gidrologiya', 'T'], ['⛰', 'Geomorfologiya', 'T'], ['🌿', 'Biogeografiya', 'T'], ['🟫', 'Tuproqlar geografiyasi', 'T'], ['👥', 'Aholi geografiyasi', 'I'], ['🏙', 'Shaharlar geografiyasi', 'I'], ['🏭', 'Sanoat geografiyasi', 'I']];
function Detective({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} labels={['8 savol', '12 savol', '16 savol']} note="Har bir tarmoq qaysi guruhga kiradi: TABIIY yoki IJTIMOIY-IQTISODIY geografiya?" />;
  return <Rounds level={level} n={[8, 12, 16][level - 1]} onFinish={onFinish} make={() => BRANCH_GROUP[rnd(BRANCH_GROUP.length)]}
    check={(q, a) => a === q[2]} explain={(q) => `${q[1]} — ${q[2] === 'T' ? 'tabiiy' : 'ijtimoiy-iqtisodiy'} geografiya.`}
    render={(q, ans) => (
      <div className="text-center">
        <div className="text-6xl">{q[0]}</div><div className="mt-2 font-display text-2xl font-extrabold">{q[1]}</div>
        <div className="mt-5 grid grid-cols-2 gap-3"><button className="btn-green !py-4 text-base" onClick={() => ans('T')}>🌿 Tabiiy</button><button className="btn bg-amber-500 !py-4 text-base text-white hover:bg-amber-600" onClick={() => ans('I')}>🏙 Ijtimoiy-iqtisodiy</button></div>
      </div>
    )} />;
}

/* ───────── 1.2: Qaysi biri oldin? (vaqt chizig‘i) ───────── */
const EVENTS: [number, string, string][] = [[-250, 'mil. avv. III asr', 'Eratosfen — «Geografika»'], [150, 'II asr', 'Ptolemey — mukammalroq xarita'], [850, 'IX asr', 'Xorazmiy — «Surat ul-Arz»'], [1030, 'XI asr', 'Beruniy — Shimoliy yarimshar globusi'], [1492, '1492', 'Kolumb Amerikaga yetdi'], [1498, '1498', 'Vasko da Gama Hindistonga'], [1520, '1519–1522', 'Magellan dunyoni aylanib chiqdi'], [1605, '1605', 'Yanszon — Avstraliya kashfi'], [1820, '1820', 'Antarktida kashfi'], [1984, '1984', 'Toshkent globusi']];
function Timeline({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} labels={['Oson', 'O‘rta', 'Qiyin']} note="Ikki voqeadan qaysi biri OLDIN bo‘lganini tanlang. Qiyin darajada voqealar bir-biriga yaqin." />;
  return <Rounds level={level} n={10} onFinish={onFinish}
    make={() => { let a, b; do { a = rnd(EVENTS.length); b = rnd(EVENTS.length); } while (a === b || (level === 1 && Math.abs(a - b) < 3) || (level === 3 && Math.abs(a - b) > 2)); return [EVENTS[a], EVENTS[b]]; }}
    check={(q, a) => a === (q[0][0] < q[1][0] ? q[0][2] : q[1][2])}
    explain={(q) => `${q[0][2]} — ${q[0][1]}; ${q[1][2]} — ${q[1][1]}.`}
    render={(q, ans) => (
      <div><p className="mb-3 text-center font-semibold">Qaysi biri oldin bo‘lgan?</p>
        <div className="grid gap-3 sm:grid-cols-2">{q.map((e) => <button key={e[2]} className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-lg font-bold hover:border-ocean-400 dark:border-slate-700 dark:bg-slate-900" onClick={() => ans(e[2])}>⛵ {e[2]}</button>)}</div></div>
    )} />;
}

/* ───────── 2.1: Rang = balandlik ───────── */
function ColorHeight({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  const names = ['ko‘k', 'yashil', 'sariq', 'jigarrang'];
  const band = (h: number) => (h < 0 ? 0 : h < 200 ? 1 : h < 500 ? 2 : 3);
  if (!level) return <LevelPick onPick={setLevel} note="Balandlik berilgan. Balandliklar shkalasida u qaysi rang bilan bo‘yaladi?" />;
  return <Rounds level={level} n={10} onFinish={onFinish}
    make={() => { const edges = [-150, 0, 200, 500]; if (level === 3 && Math.random() < 0.6) { const e = edges[1 + rnd(3)]; return e + (Math.random() < 0.5 ? -rnd(25) - 5 : rnd(25) + 5); } const r = [[-280, -10], [10, 190], [210, 490], [520, 1990]][rnd(4)]; return Math.round((r[0] + Math.random() * (r[1] - r[0])) / (level === 1 ? 50 : 10)) * (level === 1 ? 50 : 10); }}
    check={(h, a) => a === names[band(h)]}
    explain={(h) => `${h} m — ${BANDS[band(h)].name}.`}
    render={(h, ans) => (
      <div className="text-center"><div className="font-display text-5xl font-extrabold">{h > 0 ? '+' : ''}{h} m</div><p className="mt-1 text-sm text-slate-500">{h < 0 ? 'dengiz sathidan past' : 'dengiz sathidan baland'}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{BANDS.map((b, i) => <button key={b.color} onClick={() => ans(names[i])} className="rounded-xl border-2 border-white py-5 font-bold text-ink shadow hover:scale-105" style={{ background: b.color }}>{names[i]}</button>)}</div></div>
    )} />;
}

/* ───────── 2.2: Xaritada top ───────── */
function MapFind({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [pick, setPick] = useState<[number, number] | null>(null);
  const cities = useMemo(() => shuffle(BOOK_CITIES).slice(0, 5), []);
  const N = 5;
  const target = cities[i];
  if (!level) return <LevelPick onPick={setLevel} labels={['Nom + koordinata', 'Faqat koordinata', 'Koordinata, to‘rsiz']} note="Kitobdagi shaharlarni koordinatasi bo‘yicha xaritadan toping. Qanchalik yaqin bossangiz, shuncha ko‘p ball." />;
  const dist = pick ? haversineKm([pick[1], pick[0]], [target.lon, target.lat]) : 0;
  const pts = pick ? Math.max(0, Math.round(20 - dist / 150)) : 0;
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="rounded-xl bg-ocean-50 px-4 py-2 font-semibold dark:bg-ocean-900/30">📍 {level === 1 ? <b>{target.name}: </b> : 'Toping: '}<span className="font-mono">{fmtLat(target.lat)}, {fmtLon(target.lon)}</span></div>
        <span className="text-sm font-semibold">{i + 1}/{N} · ⭐ {score}</span>
      </div>
      <WorldMap showGrid={level < 3} onPick={(la, lo) => { if (!pick) { setPick([la, lo]); } }}
        markers={pick ? [{ lat: pick[0], lon: pick[1], color: '#2563eb' }, { lat: target.lat, lon: target.lon, label: target.name, color: '#10b981' }] : []}
        lines={pick ? [[[pick[1], pick[0]], [target.lon, target.lat]]] : []} />
      {pick && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
          <span>Siz bosgan joy: <b className="font-mono">{fmtLat(pick[0])}, {fmtLon(pick[1])}</b> · xato: <b>{Math.round(dist)} km</b> · <b>+{pts}</b> ball</span>
          <button className="btn-primary" onClick={() => { const s = score + pts; setScore(s); setPick(null); if (i + 1 >= N) onFinish(s, N * 20, level); else setI(i + 1); }}>{i + 1 >= N ? 'Yakunlash' : 'Keyingisi ➜'}</button>
        </div>
      )}
    </div>
  );
}

/* ───────── 2.3: Masshtab ustasi ───────── */
function ScaleGame({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/,/g, ' ');
  if (!level) return <LevelPick onPick={setLevel} note="Sonli masshtabni nomli masshtabga aylantiring. 3-darajada xaritadagi masofadan joydagi masofani toping (J = X × M)." />;
  return <Rounds level={level} n={10} onFinish={onFinish}
    make={() => {
      const pool = [10000, 25000, 50000, 100000, 200000, 500000, 1000000, 1500000, 2000000, 4000000, 10000000, 22000000];
      const N = pool[rnd(pool.length)];
      if (level === 1) { const ans = N / 100; return { q: `1 : ${fmt(N)} — 1 cm da necha metr?`, ans: `${fmt(ans)} m`, opts: shuffle([ans, ans * 10, ans / 10, ans * 100]).map((x) => `${fmt(x)} m`) }; }
      if (level === 2) { const ans = N / 100000; return { q: `1 : ${fmt(N)} — 1 cm da necha km?`, ans: `${fmt(ans)} km`, opts: shuffle([ans, ans * 10, ans / 10, ans * 100]).map((x) => `${fmt(x)} km`) }; }
      const X = 2 + rnd(7), M = N / 100000, ans = X * M;
      return { q: `Masshtab 1 : ${fmt(N)}. Xaritada ${X} cm. Joyda necha km?`, ans: `${fmt(ans)} km`, opts: shuffle([ans, ans * 10, ans / 10, X + M]).filter((v, i, a) => a.indexOf(v) === i).map((x) => `${fmt(x)} km`) };
    }}
    check={(q, a) => a === q.ans} explain={(q) => `To‘g‘ri javob: ${q.ans}. («m» — oxirgi 2 nol, «km» — 5 nol olib tashlanadi.)`}
    render={(q, ans) => <div><p className="mb-4 text-center font-display text-xl font-bold">{q.q}</p><Btns opts={q.opts} onPick={ans} /></div>} />;
}

/* ───────── 2.4: Yarimsharlar saralash ───────── */
function Hemi({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  const Q = ['SHIMOLIY + G‘ARBIY', 'SHIMOLIY + SHARQIY', 'JANUBIY + G‘ARBIY', 'JANUBIY + SHARQIY'];
  if (!level) return <LevelPick onPick={setLevel} labels={['Shaharlar', 'Tasodifiy nuqtalar', 'Tuzoqlar bilan']} note="Koordinatasiga qarab nuqta qaysi yarimsharlarda joylashganini aniqlang." />;
  return <Rounds level={level} n={10} onFinish={onFinish}
    make={() => {
      if (level === 1) { const c = BOOK_CITIES.filter((x) => x.lat !== 0 && x.lon !== 0)[rnd(9)]; return { name: c.name, lat: c.lat, lon: c.lon }; }
      if (level === 3 && Math.random() < 0.3) return Math.random() < 0.5 ? { name: '', lat: 0, lon: (1 + rnd(17)) * 10 * (Math.random() < 0.5 ? -1 : 1) } : { name: '', lat: (1 + rnd(8)) * 10 * (Math.random() < 0.5 ? -1 : 1), lon: 0 };
      return { name: '', lat: (1 + rnd(85)) * (Math.random() < 0.5 ? -1 : 1), lon: (1 + rnd(179)) * (Math.random() < 0.5 ? -1 : 1) };
    }}
    check={(q, a) => (q.lat === 0 ? a === 'EKVATOR USTIDA' : q.lon === 0 ? a === 'BOSH MERIDIAN USTIDA' : a === Q[(q.lat > 0 ? 0 : 2) + (q.lon > 0 ? 1 : 0)])}
    explain={(q) => (q.lat === 0 ? '0° kenglik — ekvator ustida.' : q.lon === 0 ? '0° uzunlik — Bosh meridian ustida.' : `${q.lat > 0 ? 'sh.k. — Shimoliy' : 'j.k. — Janubiy'}, ${q.lon > 0 ? 'sh.u. — Sharqiy' : 'g‘.u. — G‘arbiy'}.`)}
    render={(q, ans) => (
      <div><div className="mb-4 text-center"><div className="font-display text-xl font-bold">{q.name || 'Nuqta'}</div><div className="font-mono text-2xl font-extrabold text-ocean-700 dark:text-ocean-300">{fmtLat(q.lat)}, {fmtLon(q.lon)}</div></div>
        <div className="grid grid-cols-2 gap-2">{Q.map((o) => <button key={o} className="rounded-xl border-2 border-slate-200 bg-white px-2 py-4 text-sm font-bold hover:border-ocean-400 dark:border-slate-700 dark:bg-slate-900" onClick={() => ans(o)}>{o}</button>)}</div>
        {level === 3 && <div className="mt-2 grid grid-cols-2 gap-2">{['EKVATOR USTIDA', 'BOSH MERIDIAN USTIDA'].map((o) => <button key={o} className="rounded-xl border-2 border-dashed border-amber-400 px-2 py-3 text-xs font-bold" onClick={() => ans(o)}>⚠ {o}</button>)}</div>}
      </div>
    )} />;
}


/* ───────── Umumiy saralash o‘yini (III–V boblar uchun) ───────── */
type SortItem = [string, string, string]; // [ikon, nom, to‘g‘ri guruh]
function makeSorter(items: SortItem[], groups: string[], note: string, explain: (it: SortItem) => string) {
  return function Sorter({ onFinish }: GameProps) {
    const [level, setLevel] = useState(0);
    if (!level) return <LevelPick onPick={setLevel} labels={['8 savol', '12 savol', '16 savol']} note={note} />;
    return <Rounds level={level} n={[8, 12, 16][level - 1]} onFinish={onFinish} make={() => items[rnd(items.length)]}
      check={(q, a) => a === q[2]} explain={explain}
      render={(q, ans) => (
        <div className="text-center">
          <div className="text-6xl">{q[0]}</div><div className="mt-2 font-display text-2xl font-extrabold">{q[1]}</div>
          <div className={`mt-5 grid gap-2 ${groups.length > 3 ? 'grid-cols-2 sm:grid-cols-3' : `grid-cols-${groups.length}`}`}>{groups.map((g) => <button key={g} className="rounded-xl border-2 border-slate-200 bg-white px-3 py-4 font-bold hover:border-ocean-400 hover:bg-ocean-50 dark:border-slate-700 dark:bg-slate-900" onClick={() => ans(g)}>{g}</button>)}</div>
        </div>
      )} />;
  };
}

const Spheres = makeSorter([
  ['🌊', 'Okean', 'Gidrosfera'], ['🏞', 'Daryo', 'Gidrosfera'], ['🧊', 'Muzlik', 'Gidrosfera'], ['🌿', 'O‘simliklar', 'Biosfera'], ['🦊', 'Hayvonlar', 'Biosfera'],
  ['🪨', 'Tog‘ jinslari', 'Litosfera'], ['⛰', 'Tog‘lar', 'Litosfera'], ['☁', 'Bulutlar', 'Atmosfera'], ['🌬', 'Shamol', 'Atmosfera'], ['🛡', 'Ozon qatlami', 'Atmosfera'],
], ['Atmosfera', 'Gidrosfera', 'Litosfera', 'Biosfera'], 'Har bir obyekt qaysi qobiqqa tegishli?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);

const Eras = makeSorter([
  ['🦠', 'Bakteriyalar va suvo‘tlar', 'Arxey'], ['🌊', 'Yashil suvo‘tlar', 'Proterozoy'], ['🐟', 'Baliqlar paydo bo‘ldi', 'Paleozoy'], ['⚫', 'Toshko‘mir hosil bo‘ldi', 'Paleozoy'],
  ['🦕', 'Dinozavrlar', 'Mezozoy'], ['🐘', 'Sutemizuvchilar', 'Kaynozoy'], ['🧍', 'Odam paydo bo‘ldi', 'Kaynozoy'], ['🏔', 'Yosh tog‘lar shakllandi', 'Kaynozoy'],
], ['Arxey', 'Proterozoy', 'Paleozoy', 'Mezozoy', 'Kaynozoy'], 'Geoxronologik jadval bo‘yicha voqea qaysi erada bo‘lgan?', (q) => `${q[1]} — ${q[2].toLowerCase()} erasi.`);

const RELIEF_NAMES = ['cho‘kma', 'pasttekislik', 'qir', 'past tog‘', 'o‘rtacha tog‘', 'o‘rtacha baland tog‘', 'baland tog‘'];
const reliefOf = (h: number) => (h < 0 ? 0 : h < 200 ? 1 : h < 500 ? 2 : h < 1000 ? 3 : h < 2000 ? 4 : h < 3000 ? 5 : 6);
function ReliefGame({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} note="Balandlik berilgan — balandlik shkalasi bo‘yicha relyef shaklini tanlang." />;
  return <Rounds level={level} n={10} onFinish={onFinish}
    make={() => { const ranges = [[-400, -10], [10, 190], [210, 490], [520, 980], [1050, 1950], [2050, 2950], [3100, 8800]]; const r = ranges[rnd(7)]; const step = level === 1 ? 100 : 10; let h = Math.round((r[0] + Math.random() * (r[1] - r[0])) / step) * step; if (level === 3 && Math.random() < 0.5) { const e = [0, 200, 500, 1000, 2000, 3000][rnd(6)]; h = e + (Math.random() < 0.5 ? -20 : 20); } return h; }}
    check={(h, a) => a === RELIEF_NAMES[reliefOf(h)]} explain={(h) => `${h} m — ${RELIEF_NAMES[reliefOf(h)]}.`}
    render={(h, ans) => <div className="text-center"><div className="font-display text-5xl font-extrabold">{h} m</div><div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{RELIEF_NAMES.map((n) => <button key={n} className="rounded-xl border-2 border-slate-200 bg-white px-2 py-3 text-sm font-bold hover:border-ocean-400 dark:border-slate-700 dark:bg-slate-900" onClick={() => ans(n)}>{n}</button>)}</div></div>} />;
}

const ZoneKind = makeSorter([
  ['🌴', 'Ekvatorial', 'asosiy'], ['🌦', 'Subekvatorial', 'oraliq'], ['☀', 'Tropik', 'asosiy'], ['🍊', 'Subtropik', 'oraliq'], ['🍂', 'Mo‘tadil', 'asosiy'],
  ['🌲', 'Subarktika', 'oraliq'], ['🧊', 'Arktika', 'asosiy'], ['🌫', 'Subantarktika', 'oraliq'], ['🐧', 'Antarktika', 'asosiy'],
], ['asosiy', 'oraliq'], 'Iqlim mintaqasi asosiymi yoki oraliq? («sub» — yoni, demak oraliq)', (q) => `${q[1]} — ${q[2]} mintaqa.`);

function AltitudeGame({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} note="Tog‘da har 100 m ko‘tarilganda harorat 0,6 °C ga pasayadi. Balandlikdagi haroratni toping." />;
  return <Rounds level={level} n={8} onFinish={onFinish}
    make={() => { const base = level === 1 ? 24 : [20, 22, 24, 26, 28, 30][rnd(6)]; const h = (level === 3 ? 1 + rnd(30) : (1 + rnd(5)) * 5) * 100; const t = Math.round((base - h * 0.006) * 10) / 10; const opts = [...new Set([t, Math.round((t + 6) * 10) / 10, Math.round((t - 3) * 10) / 10, Math.round((base - h * 0.06) * 10) / 10])].sort(() => Math.random() - 0.5); return { base, h, t, opts }; }}
    check={(q, a) => a === String(q.t)} explain={(q) => `${q.base} − ${q.h} ÷ 100 × 0,6 = ${String(q.t).replace('.', ',')} °C.`}
    render={(q, ans) => <div className="text-center"><p className="text-lg">Etakda <b>+{q.base} °C</b>. <b>{q.h.toLocaleString('ru-RU')} m</b> balandlikda harorat qancha?</p><div className="mt-5 grid grid-cols-2 gap-2">{q.opts.map((o) => <button key={o} className="rounded-xl border-2 border-slate-200 bg-white px-2 py-4 text-lg font-bold hover:border-ocean-400 dark:border-slate-700 dark:bg-slate-900" onClick={() => ans(String(o))}>{String(o).replace('.', ',')} °C</button>)}</div></div>} />;
}

const POP: [string, string][] = [['1804', '1 mlrd'], ['1927', '2 mlrd'], ['1960', '3 mlrd'], ['1974', '4 mlrd'], ['1987', '5 mlrd'], ['1999', '6 mlrd'], ['2011', '7 mlrd'], ['2022', '8 mlrd']];
function PopGame({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} labels={['Yil → aholi', 'Aholi → yil', 'Aralash']} note="Darslik va BMT ma’lumotlari: Yer aholisi qaysi yilda necha mlrd bo‘lgan?" />;
  return <Rounds level={level} n={8} onFinish={onFinish}
    make={() => { const [y, p] = POP[rnd(POP.length)]; const rev = level === 2 || (level === 3 && Math.random() < 0.5); const pool = POP.map((x) => (rev ? x[0] : x[1])); const ans = rev ? y : p; return { y, p, rev, ans, opts: shuffle([ans, ...shuffle(pool.filter((x) => x !== ans)).slice(0, 3)]) }; }}
    check={(q, a) => a === q.ans} explain={(q) => `${q.y}-yil — ${q.p} kishi.`}
    render={(q, ans) => <div><p className="mb-4 text-center font-display text-xl font-bold">{q.rev ? `Aholi qachon ${q.p} kishiga yetgan?` : `${q.y}-yilda Yer aholisi qancha edi?`}</p><Btns opts={q.opts} onPick={ans} /></div>} />;
}


/* ───────── IV bob ───────── */
const OceanParts = makeSorter([
  ['💧', 'Qora', 'Dengiz'], ['💧', 'Sargasso', 'Dengiz'], ['💧', 'O‘rta', 'Dengiz'], ['💧', 'Arabiston', 'Dengiz'],
  ['💧', 'Meksika', 'Qo‘ltiq'], ['💧', 'Bengaliya', 'Qo‘ltiq'], ['💧', 'Gudzon', 'Qo‘ltiq'],
  ['💧', 'Gibraltar', 'Bo‘g‘iz'], ['💧', 'Dreyk', 'Bo‘g‘iz'], ['💧', 'La-Mansh', 'Bo‘g‘iz'], ['💧', 'Mozambik', 'Bo‘g‘iz'], ['💧', 'Bering', 'Bo‘g‘iz'],
], ['Dengiz', 'Qo‘ltiq', 'Bo‘g‘iz'], 'Suv obyekti dengizmi, qo‘ltiqmi yoki bo‘g‘iz?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);

const DEPTH_ZONES = ['shelf', 'materik yonbag‘ri', 'abissal', 'okean botig‘i'];
const depthZone = (m: number) => (m <= 200 ? 0 : m <= 3000 ? 1 : m <= 6000 ? 2 : 3);
function DepthGame({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} note="Exolot chuqurlikni ko‘rsatdi. Shelf — 200 m gacha, materik yonbag‘ri — 3 000 m gacha, abissal — 6 000 m gacha, undan chuqur — okean botig‘i." />;
  return <Rounds level={level} n={10} onFinish={onFinish}
    make={() => { const r = [[20, 190], [300, 2900], [3100, 5900], [6100, 11000]][rnd(4)]; const step = level === 1 ? 100 : 10; let m = Math.round((r[0] + Math.random() * (r[1] - r[0])) / step) * step; if (level === 3 && Math.random() < 0.5) { const e = [200, 3000, 6000][rnd(3)]; m = e + (Math.random() < 0.5 ? -50 : 50); } return m; }}
    check={(m, a) => a === DEPTH_ZONES[depthZone(m)]} explain={(m) => `${m.toLocaleString('ru-RU')} m — ${DEPTH_ZONES[depthZone(m)]}.`}
    render={(m, ans) => <div className="text-center"><div className="text-5xl">🚢</div><div className="mt-2 font-display text-5xl font-extrabold">{m.toLocaleString('ru-RU')} m</div><div className="mt-5 grid grid-cols-2 gap-2">{DEPTH_ZONES.map((n) => <button key={n} className="rounded-xl border-2 border-slate-200 bg-white px-2 py-4 font-bold hover:border-ocean-400 dark:border-slate-700 dark:bg-slate-900" onClick={() => ans(n)}>{n}</button>)}</div></div>} />;
}

const WarmCold = makeSorter([
  ['🌀', 'Golfstrim', 'iliq'], ['🌀', 'Kurosio', 'iliq'], ['🌀', 'Braziliya', 'iliq'],
  ['🌀', 'Labrador', 'sovuq'], ['🌀', 'Kanar', 'sovuq'], ['🌀', 'Kaliforniya', 'sovuq'], ['🌀', 'Peru', 'sovuq'], ['🌀', 'Benguela', 'sovuq'], ['🌀', 'G‘arbiy shamollar', 'sovuq'],
], ['iliq', 'sovuq'], 'Oqim iliqmi yoki sovuq? Ekvatordan qutbga — iliq, qutbdan ekvatorga — sovuq.', (q) => `${q[1]} oqimi — ${q[2]}.`);

const SeaLife = makeSorter([
  ['🐋', 'kit', 'Nekton'], ['🦈', 'akula', 'Nekton'], ['🐬', 'delfin', 'Nekton'], ['🦑', 'kalmar', 'Nekton'], ['🐟', 'tunets', 'Nekton'],
  ['🪼', 'meduza', 'Plankton'], ['🦐', 'krill', 'Plankton'], ['🦠', 'diatom suvo‘tlar', 'Plankton'],
  ['🦀', 'qisqichbaqa', 'Bentos'], ['🪸', 'marjon', 'Bentos'], ['⭐', 'dengiz yulduzi', 'Bentos'], ['🦪', 'ustritsa', 'Bentos'],
], ['Plankton', 'Nekton', 'Bentos'], 'Jonzot muallaq suzadimi (plankton), faol suzadimi (nekton) yoki tubda yashaydimi (bentos)?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);

function EchoGame({ onFinish }: GameProps) {
  const [level, setLevel] = useState(0);
  if (!level) return <LevelPick onPick={setLevel} note="Exolot: h = 1 500 × t ÷ 2. Tovush qaytib kelgan vaqtdan chuqurlikni toping. 3-darajada mintaqani ham aniqlaysiz." />;
  return <Rounds level={level} n={8} onFinish={onFinish}
    make={() => { const t = level === 1 ? 1 + rnd(10) : Math.round((0.1 + Math.random() * 13) * 10) / 10; const h = Math.round(1500 * t / 2); const zone = DEPTH_ZONES[depthZone(h)];
      const ans = level === 3 ? `${h.toLocaleString('ru-RU')} m — ${zone}` : `${h.toLocaleString('ru-RU')} m`;
      const wrongH = [...new Set([1500 * t, Math.round(1500 / t / 2), Math.round(h / 2)].map((x) => Math.round(x)).filter((x) => x !== h))];
      const pool = level === 3 ? [...wrongH.map((x) => `${x.toLocaleString('ru-RU')} m — ${DEPTH_ZONES[depthZone(x)]}`), `${h.toLocaleString('ru-RU')} m — ${DEPTH_ZONES[(depthZone(h) + 1) % 4]}`] : wrongH.map((x) => `${x.toLocaleString('ru-RU')} m`);
      return { t, h, zone, ans, opts: shuffle([ans, ...shuffle([...new Set(pool)].filter((x) => x !== ans)).slice(0, 3)]) }; }}
    check={(q, a) => a === q.ans} explain={(q) => `1 500 × ${String(q.t).replace('.', ',')} ÷ 2 = ${q.h.toLocaleString('ru-RU')} m — ${q.zone}.`}
    render={(q, ans) => <div><p className="mb-4 text-center font-display text-xl font-bold">Tovush <b>{String(q.t).replace('.', ',')} s</b> da qaytdi. Chuqurlik{level === 3 ? ' va mintaqa' : ''} qancha?</p><Btns opts={q.opts} onPick={ans} /></div>} />;
}


/* ───────── V bob: Afrika ───────── */
const Explorers = makeSorter([['📍', 'Zambezi daryosi', 'D. Livingston'], ['📍', 'Viktoriya sharsharasi', 'D. Livingston'], ['📍', 'Nyasa ko‘li', 'D. Livingston'], ['📍', 'Kalaxari', 'D. Livingston'], ['📍', 'Viktoriya ko‘li, Kongo daryosi', 'G. M. Stenli'], ['📍', 'Yaxshi Umid burnigacha (1487)', 'B. Dias'], ['📍', 'Afrikani aylanib Hindistonga (1498)', 'Vasko da Gama'], ['📍', 'Nil havzasi (XIV asr)', 'Ibn Battuta'], ['📍', 'Shimoliy va Sharqiy Afrika', 'Ibn Battuta'], ['📍', 'Efiopiya — bug‘doy vatani', 'N. Vavilov']], ['Ibn Battuta', 'B. Dias', 'Vasko da Gama', 'D. Livingston', 'G. M. Stenli', 'N. Vavilov'], 'Kim nimani o‘rgangan? Sayyohni toping.', (q) => `${q[1]} — ${q[2]}.`);
const LowHigh = makeSorter([['📍', 'Sahroi Kabir', '«Past» Afrika'], ['📍', 'Kongo botig‘i', '«Past» Afrika'], ['📍', 'Atlas tog‘lari', '«Past» Afrika'], ['📍', 'Shimoliy Afrika', '«Past» Afrika'], ['📍', 'G‘arbiy Afrika', '«Past» Afrika'], ['📍', 'Kilimanjaro', '«Baland» Afrika'], ['📍', 'Efiopiya tog‘ligi', '«Baland» Afrika'], ['📍', 'Tanganika grabeni', '«Baland» Afrika'], ['📍', 'Kalaxari', '«Baland» Afrika'], ['📍', 'Drakon tog‘lari', '«Baland» Afrika']], ['«Past» Afrika', '«Baland» Afrika'], '«Past» Afrika — 1 000 m gacha (shimol va g‘arb), «baland» — Sharqiy va Janubiy Afrika.', (q) => `${q[1]} — ${q[2]}.`);
const ClimBelt = makeSorter([['📍', 'yil bo‘yi +26 °C, yog‘in ko‘p va bir tekis', 'ekvatorial'], ['📍', 'bitta fasl — yoz', 'ekvatorial'], ['📍', 'sernam yoz va quruq qish', 'subekvatorial'], ['📍', 'Sahroi Kabir', 'tropik'], ['📍', 'qum yuzasi +70…+80 °C gacha qiziydi', 'tropik'], ['📍', 'Namib cho‘li', 'tropik'], ['📍', 'yoz quruq va issiq, qish iliq va sernam', 'subtropik'], ['📍', 'qish +10…+12 °C, sernam', 'subtropik']], ['ekvatorial', 'subekvatorial', 'tropik', 'subtropik'], 'Belgiga qarab Afrika iqlim mintaqasini toping.', (q) => `${q[1]} — ${q[2]} mintaqa.`);
const Basins = makeSorter([['🌊', 'Nil', 'Atlantika'], ['🌊', 'Kongo', 'Atlantika'], ['🌊', 'Niger', 'Atlantika'], ['🌊', 'Senegal', 'Atlantika'], ['🌊', 'Oranj', 'Atlantika'], ['🌊', 'Zambezi', 'Hind okeani'], ['🌊', 'Limpopo', 'Hind okeani'], ['🌊', 'Rufiji', 'Hind okeani'], ['🌊', 'Jubba', 'Hind okeani'], ['🌊', 'Shari → Chad ko‘li', 'berk havza']], ['Atlantika', 'Hind okeani', 'berk havza'], 'Daryo qaysi havzaga tegishli?', (q) => `${q[1]} — ${q[2]}.`);
const ObjType = makeSorter([['📍', 'Madagaskar', 'orol'], ['📍', 'Somali', 'yarimorol'], ['📍', 'Gvineya', 'qo‘ltiq'], ['📍', 'O‘rta', 'dengiz'], ['📍', 'Qizil', 'dengiz'], ['📍', 'Namib', 'cho‘l'], ['📍', 'Atlas', 'tog‘lar'], ['📍', 'Drakon', 'tog‘lar'], ['📍', 'Sahroi Kabir', 'cho‘l']], ['orol', 'yarimorol', 'qo‘ltiq', 'dengiz', 'cho‘l', 'tog‘lar'], 'Obyekt turini aniqlang.', (q) => `${q[1]} — ${q[2]}.`);
const ZoneLife = makeSorter([['🦍', 'gorilla', 'Ekvatorial o‘rmon'], ['🦓', 'okapi', 'Ekvatorial o‘rmon'], ['🌳', 'seyba', 'Ekvatorial o‘rmon'], ['🌴', 'moyli palma', 'Ekvatorial o‘rmon'], ['🦒', 'jirafa', 'Savanna'], ['🌳', 'baobab', 'Savanna'], ['🦓', 'zebra', 'Savanna'], ['🌳', 'akatsiya', 'Savanna'], ['🦛', 'begemot', 'Savanna'], ['🌿', 'velvichiya', 'Cho‘l'], ['🐪', 'tuya', 'Cho‘l'], ['🌴', 'xurmo (vohalarda)', 'Cho‘l'], ['🫒', 'zaytun', 'Subtropik o‘rmon'], ['🌲', 'atlas kedri', 'Subtropik o‘rmon'], ['🌳', 'probka emani', 'Subtropik o‘rmon']], ['Ekvatorial o‘rmon', 'Savanna', 'Cho‘l', 'Subtropik o‘rmon'], 'Jonzot qaysi tabiat zonasida yashaydi?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);
const Regions = makeSorter([['📍', 'Atlas tog‘lari', 'Shimoliy'], ['📍', 'Sahroi Kabir', 'Shimoliy'], ['📍', 'Saxel', 'Shimoliy'], ['📍', 'Kongo havzasi', 'Markaziy'], ['📍', 'Gvineya qo‘ltig‘i sohillari', 'Markaziy'], ['📍', 'Virunga', 'Markaziy'], ['📍', 'Efiopiya tog‘ligi', 'Sharqiy'], ['📍', 'Kilimanjaro', 'Sharqiy'], ['📍', 'Serengeti', 'Sharqiy'], ['📍', 'Ngorongoro', 'Sharqiy'], ['📍', 'Kalaxari', 'Janubiy'], ['📍', 'Namib', 'Janubiy'], ['📍', 'Drakon tog‘lari', 'Janubiy'], ['📍', 'Madagaskar', 'Janubiy'], ['📍', 'Etosha', 'Janubiy'], ['📍', 'Kryuger', 'Janubiy']], ['Shimoliy', 'Markaziy', 'Sharqiy', 'Janubiy'], 'Obyekt Afrikaning qaysi tabiiy geografik o‘lkasida?', (q) => `${q[1]} — ${q[2]} Afrika.`);
const AtlObj = makeSorter([['📍', 'Sargasso', 'dengiz'], ['📍', 'Karib', 'dengiz'], ['📍', 'O‘rta', 'dengiz'], ['📍', 'Meksika', 'qo‘ltiq'], ['📍', 'Gvineya', 'qo‘ltiq'], ['📍', 'Fandi', 'qo‘ltiq'], ['📍', 'Golfstrim', 'oqim'], ['📍', 'Labrador', 'oqim'], ['📍', 'Kanar', 'oqim'], ['📍', 'Islandiya', 'orol'], ['📍', 'Folklend', 'orol'], ['📍', 'Puerto-Riko', 'cho‘kma']], ['dengiz', 'qo‘ltiq', 'oqim', 'orol', 'cho‘kma'], 'Atlantikadagi obyekt — dengizmi, qo‘ltiqmi, oqimmi, orolmi yoki cho‘kma?', (q) => `${q[1]} — ${q[2]}.`);
const RedBengal = makeSorter([['📍', 'sho‘rlik 42 ‰', 'Qizil dengiz'], ['📍', 'yog‘in juda kam', 'Qizil dengiz'], ['📍', 'daryo quyilmaydi', 'Qizil dengiz'], ['📍', 'bug‘lanish juda kuchli', 'Qizil dengiz'], ['📍', 'sho‘rlik 30–34 ‰', 'Bengaliya qo‘ltig‘i'], ['📍', 'musson yomg‘irlari ko‘p', 'Bengaliya qo‘ltig‘i'], ['📍', 'Gang va Braxmaputra quyiladi', 'Bengaliya qo‘ltig‘i'], ['📍', 'eng katta suvosti deltasi', 'Bengaliya qo‘ltig‘i']], ['Qizil dengiz', 'Bengaliya qo‘ltig‘i'], 'Belgi qaysi suv havzasiga tegishli?', (q) => `${q[1]} — ${q[2]}.`);
const AtlInd = makeSorter([['📍', 'qirg‘oqsiz dengizi bor', 'Atlantika'], ['📍', 'Golfstrim', 'Atlantika'], ['📍', 'Puerto-Riko cho‘kmasi', 'Atlantika'], ['📍', 'Islandiya', 'Atlantika'], ['📍', 'Sargasso dengizi', 'Atlantika'], ['📍', 'Gvineya qo‘ltig‘i', 'Atlantika'], ['📍', 'eng baland qalqish — Fandi', 'Atlantika'], ['📍', 'musson oqimlari', 'Hind'], ['📍', 'eng sho‘r dengizi — Qizil dengiz', 'Hind'], ['📍', 'asosiy qismi Janubiy yarimsharda', 'Hind'], ['📍', 'Fors qo‘ltig‘i neft konlari', 'Hind'], ['📍', 'Zond cho‘kmasi', 'Hind'], ['📍', 'Bengaliya qo‘ltig‘i', 'Hind'], ['📍', 'Maldiv orollari', 'Hind']], ['Atlantika', 'Hind'], 'Ma’lumot Atlantika yoki Hind okeaniga tegishli?', (q) => `${q[1]} — ${q[2]} okeani.`);
const Review511 = makeSorter([['📍', 'Kilimanjaro', 'Afrika'], ['📍', 'Nil', 'Afrika'], ['📍', 'Sahroi Kabir', 'Afrika'], ['📍', 'Tanganika', 'Afrika'], ['📍', 'Serengeti', 'Afrika'], ['📍', 'Golfstrim', 'Atlantika'], ['📍', 'Sargasso dengizi', 'Atlantika'], ['📍', 'Islandiya', 'Atlantika'], ['📍', 'Puerto-Riko cho‘kmasi', 'Atlantika'], ['📍', 'musson oqimlari', 'Hind okeani'], ['📍', 'Qizil dengiz', 'Hind okeani'], ['📍', 'Fors qo‘ltig‘i', 'Hind okeani'], ['📍', 'Maldiv orollari', 'Hind okeani']], ['Afrika', 'Atlantika', 'Hind okeani'], 'Bu Afrika materigiga, Atlantika yoki Hind okeaniga tegishli?', (q) => `${q[1]} — ${q[2]}.`);


/* ───────── V bob: Avstraliya, Tinch okean ───────── */
const AusRelief = makeSorter([['📍', 'Makdonnell tog‘lari', 'G‘arbiy yassitog‘lik'], ['📍', 'Gibson cho‘li', 'G‘arbiy yassitog‘lik'], ['📍', 'Zil cho‘qqisi — 1 510 m', 'G‘arbiy yassitog‘lik'], ['📍', 'Eyr Nord ko‘li', 'Markaziy pasttekislik'], ['📍', 'dengiz sathidan 16 m past', 'Markaziy pasttekislik'], ['📍', 'Kossyushko — 2 228 m', 'Katta Suvayirg‘ich tizmasi'], ['📍', 'Murrey va Darling boshlanadi', 'Katta Suvayirg‘ich tizmasi'], ['📍', 'Tinch okean qirg‘og‘i bo‘yida', 'Katta Suvayirg‘ich tizmasi']], ['G‘arbiy yassitog‘lik', 'Markaziy pasttekislik', 'Katta Suvayirg‘ich tizmasi'], 'Obyekt Avstraliya relyefining qaysi qismida?', (q) => `${q[1]} — ${q[2]}.`);
const AusAnimals = makeSorter([['🦘', 'kenguru', 'xaltali'], ['🐨', 'koala', 'xaltali'], ['🐻', 'vombat', 'xaltali'], ['😈', 'xaltali iblis', 'xaltali'], ['🦆', 'o‘rdakburun', 'tuxum qo‘yuvchi sutemizuvchi'], ['🦔', 'yexidna', 'tuxum qo‘yuvchi sutemizuvchi'], ['🐦', 'emu', 'qush'], ['🦜', 'lirodum', 'qush']], ['xaltali', 'tuxum qo‘yuvchi sutemizuvchi', 'qush'], 'Avstraliya hayvoni qaysi guruhga kiradi?', (q) => `${q[1]} — ${q[2]}.`);
const AusHuman = makeSorter([['📍', 'quyonlar yaylovlarni yeb bitirdi', 'Inson ta’siri'], ['📍', 'xaltali bo‘ri qirilib ketdi', 'Inson ta’siri'], ['📍', 'o‘rmon o‘rnida bug‘doyzor', 'Inson ta’siri'], ['📍', 'konlar va shaharlar', 'Inson ta’siri'], ['📍', 'Kakadu milliy bog‘i', 'Muhofaza'], ['📍', 'Buyuk To‘siq rifi — YUNESKO merosi', 'Muhofaza'], ['📍', '«Dingo devori»', 'Muhofaza'], ['📍', 'noyob turlarni qayta ko‘paytirish', 'Muhofaza']], ['Inson ta’siri', 'Muhofaza'], 'Bu inson ta’sirimi yoki tabiatni muhofaza qilishmi?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);
const AfrAus = makeSorter([['📍', 'vulqon bor', 'Afrika'], ['📍', 'katta daryolar', 'Afrika'], ['📍', 'Sahroi Kabir', 'Afrika'], ['📍', 'ekvatorial o‘rmon', 'Afrika'], ['📍', 'Kilimanjaro', 'Afrika'], ['📍', 'xaltalilar', 'Avstraliya'], ['📍', 'evkalipt', 'Avstraliya'], ['📍', 'kriklar', 'Avstraliya'], ['📍', 'vulqon yo‘q', 'Avstraliya'], ['📍', 'eng quruq materik', 'Avstraliya'], ['📍', 'Kossyushko', 'Avstraliya'], ['📍', 'Gondvana bo‘lagi', 'Ikkalasi'], ['📍', 'qadimgi platforma', 'Ikkalasi'], ['📍', 'savanna', 'Ikkalasi']], ['Afrika', 'Avstraliya', 'Ikkalasi'], 'Belgi Afrikaga, Avstraliyaga yoki ikkalasiga tegishli?', (q) => `${q[1]} — ${q[2]}.`);
const Trenches = makeSorter([['📍', 'Mariana cho‘kmasi', 'Tinch'], ['📍', 'Tonga cho‘kmasi', 'Tinch'], ['📍', 'Kermadek cho‘kmasi', 'Tinch'], ['📍', 'Kuril-Kamchatka cho‘kmasi', 'Tinch'], ['📍', 'Kurosio', 'Tinch'], ['📍', 'Peru oqimi', 'Tinch'], ['📍', 'Gavayi orollari', 'Tinch'], ['📍', 'Puerto-Riko cho‘kmasi', 'Atlantika'], ['📍', 'Golfstrim', 'Atlantika'], ['📍', 'Islandiya', 'Atlantika'], ['📍', 'Zond cho‘kmasi', 'Hind'], ['📍', 'Qizil dengiz', 'Hind'], ['📍', 'Maldiv orollari', 'Hind']], ['Tinch', 'Atlantika', 'Hind'], 'Obyekt qaysi okeanda?', (q) => `${q[1]} — ${q[2]} okeani.`);
const IslandOrigin = makeSorter([['📍', 'Yangi Gvineya', 'Materik oroli'], ['📍', 'Yangi Zelandiya', 'Materik oroli'], ['📍', 'Tasmaniya', 'Materik oroli'], ['📍', 'Gavayi', 'Vulqon oroli'], ['📍', 'Pasxa oroli', 'Vulqon oroli'], ['📍', 'Tuamotu', 'Marjon oroli'], ['📍', 'Marshall orollari', 'Marjon oroli'], ['📍', 'Maldiv orollari', 'Marjon oroli']], ['Materik oroli', 'Vulqon oroli', 'Marjon oroli'], 'Orol qanday hosil bo‘lgan?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);
const ThreeOceans = makeSorter([['📍', '178,7 mln km²', 'Tinch'], ['📍', '«olovli halqa»', 'Tinch'], ['📍', 'Sharqiy Avstraliya oqimi', 'Tinch'], ['📍', 'tayfunlar', 'Tinch'], ['📍', '91,7 mln km²', 'Atlantika'], ['📍', 'eng baland qalqish — Fandi', 'Atlantika'], ['📍', 'Braziliya oqimi', 'Atlantika'], ['📍', 'Sargasso dengizi', 'Atlantika'], ['📍', '76,2 mln km²', 'Hind'], ['📍', 'musson oqimlari', 'Hind'], ['📍', 'Mozambik oqimi', 'Hind'], ['📍', 'Fors qo‘ltig‘i', 'Hind']], ['Tinch', 'Atlantika', 'Hind'], 'Ma’lumot qaysi okeanga tegishli?', (q) => `${q[1]} — ${q[2]} okeani.`);


/* ───────── V bob: Antarktida, Janubiy Amerika ───────── */
const AntFacts = makeSorter([['📍', '1820 — materik kashf etildi', 'Bellinsgauzen va Lazarev'], ['📍', '«Vostok» va «Mirniy» kemalari', 'Bellinsgauzen va Lazarev'], ['📍', '1911-yil 14-dekabr — qutbda', 'R. Amundsen'], ['📍', 'qutbga birinchi yetgan', 'R. Amundsen'], ['📍', '1912-yil yanvar — qutbda', 'R. Skott'], ['📍', 'qutbga ikkinchi yetgan', 'R. Skott']], ['Bellinsgauzen va Lazarev', 'R. Amundsen', 'R. Skott'], 'Kim nima qilgan?', (q) => `${q[1]} — ${q[2]}.`);
const AntLife = makeSorter([['🌿', 'mox', 'O‘simlik'], ['🪨', 'lishaynik', 'O‘simlik'], ['🦠', 'suvo‘tlar', 'O‘simlik'], ['🐧', 'imperator pingvini', 'Qush'], ['🐧', 'adeli pingvini', 'Qush'], ['🕊', 'albatros', 'Qush'], ['🦐', 'krill', 'Dengiz hayvoni'], ['🦭', 'tyulen', 'Dengiz hayvoni'], ['🐋', 'kasatka', 'Dengiz hayvoni'], ['🐋', 'ko‘k kit', 'Dengiz hayvoni']], ['O‘simlik', 'Qush', 'Dengiz hayvoni'], 'Antarktida jonzoti qaysi guruhga kiradi?', (q) => `${q[1]} — ${q[2].toLowerCase()}.`);
const WestEast = makeSorter([['📍', 'yosh (Alp burmalanishi)', 'G‘arb (And)'], ['📍', 'faol vulqonlar', 'G‘arb (And)'], ['📍', 'kuchli zilzilalar', 'G‘arb (And)'], ['📍', 'mis, qalay, kumush', 'G‘arb (And)'], ['📍', 'Akonkagua', 'G‘arb (And)'], ['📍', 'Titikaka ko‘li', 'G‘arb (And)'], ['📍', 'qadimgi platforma', 'Sharq'], ['📍', 'temir, marganes', 'Sharq'], ['📍', 'Amazoniya pasttekisligi', 'Sharq'], ['📍', 'Braziliya yassitog‘ligi', 'Sharq'], ['📍', 'Gviana yassitog‘ligi', 'Sharq']], ['G‘arb (And)', 'Sharq'], 'Belgi Janubiy Amerikaning g‘arbiga yoki sharqiga tegishli?', (q) => `${q[1]} — ${q[2]}.`);
const SAWaters = makeSorter([['📍', 'Amazonka', 'daryo'], ['📍', 'Parana', 'daryo'], ['📍', 'Orinoko', 'daryo'], ['📍', 'San-Fransisku', 'daryo'], ['📍', 'Titikaka', 'ko‘l'], ['📍', 'Marakaybo', 'ko‘l'], ['📍', 'Anxel', 'sharshara'], ['📍', 'Iguasu', 'sharshara']], ['daryo', 'ko‘l', 'sharshara'], 'Suv obyekti daryomi, ko‘lmi yoki sharshara?', (q) => `${q[1]} — ${q[2]}.`);
const Explorers2 = makeSorter([['📍', '1492 — Amerikani kashf etgan', 'X. Kolumb'], ['📍', 'San-Salvador oroli', 'X. Kolumb'], ['📍', 'Yangi Dunyo ekanini isbotlagan', 'A. Vespuchchi'], ['📍', 'materikka nom bergan', 'A. Vespuchchi'], ['📍', '1520 — janubdan aylanib o‘tgan', 'F. Magellan'], ['📍', '«Amerikaning ikkinchi kashfi»', 'A. Gumbolt'], ['📍', 'madaniy o‘simliklar vatani', 'N. Vavilov']], ['X. Kolumb', 'A. Vespuchchi', 'F. Magellan', 'A. Gumbolt', 'N. Vavilov'], 'Kim nimani qilgan?', (q) => `${q[1]} — ${q[2]}.`);
const SAZones = makeSorter([['🐆', 'yaguar', 'selva'], ['🦥', 'yalqov', 'selva'], ['🐍', 'anakonda', 'selva'], ['🌳', 'geveya', 'selva'], ['🐜', 'chumolixo‘r', 'savanna'], ['🐗', 'pekar', 'savanna'], ['🦌', 'pampa bug‘usi', 'pampa'], ['🐦', 'nandu', 'pampa'], ['🦫', 'nutriya', 'Patagoniya'], ['🛡', 'zirhli hayvonlar', 'Patagoniya'], ['🦙', 'lama', 'And tog‘lari'], ['🦅', 'kondor', 'And tog‘lari'], ['🐭', 'shinshilla', 'And tog‘lari']], ['selva', 'savanna', 'pampa', 'Patagoniya', 'And tog‘lari'], 'Jonzot qayerda yashaydi?', (q) => `${q[1]} — ${q[2]}.`);
const SARegions = makeSorter([['📍', 'Shimoliy And', 'Tog‘li G‘arb'], ['📍', 'Markaziy And', 'Tog‘li G‘arb'], ['📍', 'Janubiy And', 'Tog‘li G‘arb'], ['📍', 'inklar davlati', 'Tog‘li G‘arb'], ['📍', 'Manu milliy bog‘i', 'Tog‘li G‘arb'], ['📍', 'Amazoniya', 'Tekislikli Sharq'], ['📍', 'pampa', 'Tekislikli Sharq'], ['📍', 'Patagoniya', 'Tekislikli Sharq'], ['📍', 'Pantanal', 'Tekislikli Sharq'], ['📍', 'Kanayma', 'Tekislikli Sharq'], ['📍', 'Iguasu', 'Tekislikli Sharq']], ['Tog‘li G‘arb', 'Tekislikli Sharq'], 'Obyekt qaysi o‘lkada?', (q) => `${q[1]} — ${q[2]}.`);


/* ───────── V bob: Shimoliy Amerika, Shimoliy Muz okeani ───────── */
const NaRelief = makeSorter([['📍', 'Denali', 'Kordilyera'], ['📍', 'Ajal vodiysi', 'Kordilyera'], ['📍', 'Katta Kanyon', 'Kordilyera'], ['📍', 'Kolorado platosi', 'Kordilyera'], ['📍', 'Buyuk tekisliklar', 'Tekisliklar'], ['📍', 'Markaziy tekisliklar', 'Tekisliklar'], ['📍', 'Missisipi pasttekisligi', 'Tekisliklar'], ['📍', 'Mitchell cho‘qqisi', 'Appalachi'], ['📍', 'qadimgi, yemirilgan tog‘lar', 'Appalachi']], ['Kordilyera', 'Tekisliklar', 'Appalachi'], 'Obyekt relyefning qaysi qismida?', (q) => `${q[1]} — ${q[2]}.`);
const NaWaters = makeSorter([['📍', 'Missisipi', 'daryo'], ['📍', 'Missuri', 'daryo'], ['📍', 'Makenzi', 'daryo'], ['📍', 'Yukon', 'daryo'], ['📍', 'Kolorado', 'daryo'], ['📍', 'Yuqori', 'ko‘l'], ['📍', 'Michigan', 'ko‘l'], ['📍', 'Guron', 'ko‘l'], ['📍', 'Eri', 'ko‘l'], ['📍', 'Ontario', 'ko‘l'], ['📍', 'Niagara', 'sharshara']], ['daryo', 'ko‘l', 'sharshara'], 'Suv obyekti daryomi, ko‘lmi yoki sharshara?', (q) => `${q[1]} — ${q[2]}.`);
const NaZones = makeSorter([['🐻‍❄️', 'oq ayiq', 'Arktika cho‘llari'], ['🦭', 'morj', 'Arktika cho‘llari'], ['🦌', 'karibu', 'tundra'], ['🦊', 'oq tulki', 'tundra'], ['🫎', 'los', 'tayga'], ['🐈', 'Kanada silovsini', 'tayga'], ['🍁', 'zarang', 'keng bargli o‘rmon'], ['🌸', 'magnoliya', 'keng bargli o‘rmon'], ['🦬', 'bizon', 'preriya'], ['🐺', 'koyot', 'preriya'], ['🌵', 'kaktus', 'cho‘l'], ['🌿', 'yukka', 'cho‘l']], ['Arktika cho‘llari', 'tundra', 'tayga', 'keng bargli o‘rmon', 'preriya', 'cho‘l'], 'Jonzot qaysi zonada yashaydi?', (q) => `${q[1]} — ${q[2]}.`);
const MapGlobe = makeSorter([['📍', 'shakl va maydon buzilmaydi', 'Globus'], ['📍', 'Yerning eng aniq kichraytirilgan modeli', 'Globus'], ['📍', 'Grenlandiya haqiqiy o‘lchamda', 'Globus'], ['📍', 'Grenlandiya Afrikaga teng ko‘rinadi', 'Merkator xaritasi'], ['📍', 'qutbga tomon maydonlar kattalashadi', 'Merkator xaritasi'], ['📍', 'sharsimon yuzani tekislikda tasvirlaydi', 'Merkator xaritasi']], ['Globus', 'Merkator xaritasi'], 'Bu globusgami yoki Merkator xaritasigami tegishli?', (q) => `${q[1]} — ${q[2]}.`);
const NaRegions = makeSorter([['📍', 'Grenlandiya', 'Arktika orollari'], ['📍', 'Kanada-Arktika arxipelagi', 'Arktika orollari'], ['📍', 'Lavrentiy qirlari', 'Sharq'], ['📍', 'Buyuk tekisliklar', 'Sharq'], ['📍', 'Appalachi', 'Sharq'], ['📍', 'Alyaska', 'Kordilyera'], ['📍', 'Katta Havza', 'Kordilyera'], ['📍', 'Kolorado platosi', 'Kordilyera'], ['📍', 'Yukatan', 'Markaziy Amerika'], ['📍', 'Kuba', 'Markaziy Amerika'], ['📍', 'Yamayka', 'Markaziy Amerika']], ['Arktika orollari', 'Sharq', 'Kordilyera', 'Markaziy Amerika'], 'Obyekt qaysi tabiiy geografik o‘lkada?', (q) => `${q[1]} — ${q[2]}.`);
const ArcticSeas = makeSorter([['🌊', 'Barens dengizi', 'Yevrosiyo qirg‘og‘ida'], ['🌊', 'Kara dengizi', 'Yevrosiyo qirg‘og‘ida'], ['🌊', 'Laptevlar dengizi', 'Yevrosiyo qirg‘og‘ida'], ['🌊', 'Sharqiy Sibir dengizi', 'Yevrosiyo qirg‘og‘ida'], ['🌊', 'Bofort dengizi', 'Shimoliy Amerika qirg‘og‘ida'], ['🌊', 'Chukotka dengizi', 'ikki materik orasida'], ['🌊', 'Grenlandiya dengizi', 'Grenlandiya va Skandinaviya orasida']], ['Yevrosiyo qirg‘og‘ida', 'Shimoliy Amerika qirg‘og‘ida', 'ikki materik orasida', 'Grenlandiya va Skandinaviya orasida'], 'Dengiz qayerda joylashgan?', (q) => `${q[1]} — ${q[2]}.`);
const NaReview = makeSorter([['📍', 'Denali', 'Shimoliy Amerika'], ['📍', 'Missisipi', 'Shimoliy Amerika'], ['📍', 'Niagara', 'Shimoliy Amerika'], ['📍', 'preriya', 'Shimoliy Amerika'], ['📍', 'Ajal vodiysi', 'Shimoliy Amerika'], ['📍', 'Lomonosov tizmasi', 'Shimoliy Muz okeani'], ['📍', 'toroslar', 'Shimoliy Muz okeani'], ['📍', 'Barens dengizi', 'Shimoliy Muz okeani'], ['📍', 'Nansen botig‘i', 'Shimoliy Muz okeani'], ['📍', 'keng shelf', 'Shimoliy Muz okeani']], ['Shimoliy Amerika', 'Shimoliy Muz okeani'], 'Obyekt materikkami yoki okeangami tegishli?', (q) => `${q[1]} — ${q[2]}.`);


/* ───────── V bob: Yevrosiyo ───────── */
const EuParts = makeSorter([['📍', 'Rok burni', 'Yevropa'], ['📍', 'Elbrus', 'Yevropa'], ['📍', 'Alp tog‘lari', 'Yevropa'], ['📍', 'Gibraltar bo‘g‘izi', 'Yevropa'], ['📍', 'Dejnyov burni', 'Osiyo'], ['📍', 'Chelyuskin burni', 'Osiyo'], ['📍', 'Piay burni', 'Osiyo'], ['📍', 'Jomolungma', 'Osiyo'], ['📍', 'Arabiston yarimoroli', 'Osiyo']], ['Yevropa', 'Osiyo'], 'Obyekt qaysi qit’ada?', (q) => `${q[1]} — ${q[2]}.`);
const EuRelief = makeSorter([['📍', 'Himolay', 'yosh tog‘lar'], ['📍', 'Alp', 'yosh tog‘lar'], ['📍', 'Kavkaz', 'yosh tog‘lar'], ['📍', 'Pomir', 'yosh tog‘lar'], ['📍', 'Ural', 'qadimgi tog‘lar'], ['📍', 'Tyanshan', 'qadimgi tog‘lar'], ['📍', 'Sharqiy Yevropa tekisligi', 'tekislik'], ['📍', 'G‘arbiy Sibir pasttekisligi', 'tekislik'], ['📍', 'Dekan yassitog‘ligi', 'tekislik'], ['📍', 'Klyuchi Sopkasi', 'vulqon'], ['📍', 'Etna', 'vulqon']], ['yosh tog‘lar', 'qadimgi tog‘lar', 'tekislik', 'vulqon'], 'Relyef shaklini turiga ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const EuClimF = makeSorter([['📍', 'Golfstrim iliqligi', 'okean'], ['📍', 'Atlantika nam havosi', 'okean'], ['📍', 'yozgi musson', 'okean'], ['📍', 'Himolay sovuq havoni to‘sadi', 'relyef'], ['📍', 'Alp va Kavkaz to‘sig‘i', 'relyef'], ['📍', 'ichkariga nam yetmaydi', 'materik kattaligi'], ['📍', 'Oymyakon sovuqligi', 'materik kattaligi'], ['📍', 'shimolda +12 °C, janubda +28 °C', 'kenglik']], ['okean', 'relyef', 'materik kattaligi', 'kenglik'], 'Belgi qaysi omilga tegishli?', (q) => `${q[1]} — ${q[2]}.`);
const EuBelts = makeSorter([['📍', 'Arktika orollari', 'Arktika'], ['📍', 'Taymir sohili', 'Arktika'], ['📍', 'G‘arbiy Yevropa', 'mo‘tadil'], ['📍', 'Sibir', 'mo‘tadil'], ['📍', 'Rim', 'subtropik'], ['📍', 'Shanxay', 'subtropik'], ['📍', 'Arabiston', 'tropik'], ['📍', 'Ar-Riyod', 'tropik'], ['📍', 'Hindiston', 'subekvatorial'], ['📍', 'Singapur', 'ekvatorial'], ['📍', 'Zond orollari', 'ekvatorial']], ['Arktika', 'mo‘tadil', 'subtropik', 'tropik', 'subekvatorial', 'ekvatorial'], 'Hududni iqlim mintaqasiga ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const EuBasins = makeSorter([['💧', 'Ob', 'Shimoliy Muz'], ['💧', 'Yenisey', 'Shimoliy Muz'], ['💧', 'Lena', 'Shimoliy Muz'], ['💧', 'Amur', 'Tinch'], ['💧', 'Yanszi', 'Tinch'], ['💧', 'Xuanxe', 'Tinch'], ['💧', 'Gang', 'Hind'], ['💧', 'Hind', 'Hind'], ['💧', 'Dunay', 'Atlantika'], ['💧', 'Reyn', 'Atlantika'], ['💧', 'Volga', 'berk havza'], ['💧', 'Amudaryo', 'berk havza']], ['Shimoliy Muz', 'Tinch', 'Hind', 'Atlantika', 'berk havza'], 'Daryoni havzasiga ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const EuFlight = makeSorter([['📍', 'Taymir yarimoroli', 'tundra'], ['📍', 'O‘rta Sibir yassitog‘ligi', 'tayga'], ['📍', 'Angara', 'tayga'], ['📍', 'Gobi chekkasi', 'dasht va cho‘l'], ['📍', 'Mo‘g‘uliston', 'dasht va cho‘l'], ['📍', 'Yanszi', 'subtropik o‘rmon'], ['📍', 'Mekong', 'subekvatorial o‘rmon'], ['📍', 'Malakka yarimoroli', 'ekvatorial o‘rmon']], ['tundra', 'tayga', 'dasht va cho‘l', 'subtropik o‘rmon', 'subekvatorial o‘rmon', 'ekvatorial o‘rmon'], 'Obyekt qaysi zonada?', (q) => `${q[1]} — ${q[2]}.`);
const EuZones = makeSorter([['🦌', 'shimol bug‘usi', 'tundra'], ['🐹', 'lemming', 'tundra'], ['🐈', 'silovsin', 'tayga'], ['🐿', 'olmaxon', 'tayga'], ['🐀', 'sug‘ur', 'dasht'], ['🦌', 'sayg‘oq', 'dasht'], ['🐫', 'tuya', 'cho‘l'], ['🌵', 'saksovul', 'cho‘l'], ['🐼', 'panda', 'musson o‘rmoni'], ['🦧', 'orangutan', 'ekvatorial o‘rmon']], ['tundra', 'tayga', 'dasht', 'cho‘l', 'musson o‘rmoni', 'ekvatorial o‘rmon'], 'Jonzotni zonasiga ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const EuLangs = makeSorter([['📍', 'nemislar', 'german'], ['📍', 'inglizlar', 'german'], ['📍', 'shvedlar', 'german'], ['📍', 'italyanlar', 'roman'], ['📍', 'fransuzlar', 'roman'], ['📍', 'ispanlar', 'roman'], ['📍', 'ruslar', 'slavyan'], ['📍', 'polyaklar', 'slavyan'], ['📍', 'ukrainlar', 'slavyan'], ['📍', 'o‘zbeklar', 'turkiy'], ['📍', 'qozoqlar', 'turkiy'], ['📍', 'tatarlar', 'turkiy']], ['german', 'roman', 'slavyan', 'turkiy'], 'Xalqni til guruhiga ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const EuRegions = makeSorter([['📍', 'Volga', 'Sharqiy Yevropa'], ['📍', 'Dnepr', 'Sharqiy Yevropa'], ['📍', 'Ob', 'G‘arbiy Sibir'], ['📍', 'Irtish', 'G‘arbiy Sibir'], ['📍', 'Putorana', 'Sharqiy Sibir'], ['📍', 'Lena', 'Sharqiy Sibir'], ['📍', 'Qizilqum', 'O‘rta Osiyo'], ['📍', 'Amudaryo', 'O‘rta Osiyo'], ['📍', 'Chogori', 'Markaziy Osiyo'], ['📍', 'Lobnor', 'Markaziy Osiyo']], ['Sharqiy Yevropa', 'G‘arbiy Sibir', 'Sharqiy Sibir', 'O‘rta Osiyo', 'Markaziy Osiyo'], 'Obyektni o‘lkasiga ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const EuComplex = makeSorter([['🌾', 'bug‘doy dalasi', 'antropogen'], ['💧', 'Chorvoq suv ombori', 'antropogen'], ['🏙', 'Toshkent shahri', 'antropogen'], ['⛏', 'Olmaliq karyeri', 'antropogen'], ['🛣', 'avtomobil yo‘li', 'antropogen'], ['🌲', 'Baykal sohilidagi tayga', 'tabiiy'], ['🏜', 'Qizilqum barxanlari', 'tabiiy'], ['🏔', 'tog‘ muzligi', 'tabiiy'], ['🌊', 'ko‘l', 'tabiiy']], ['tabiiy', 'antropogen'], 'Kompleksni ajrating.', (q) => `${q[1]} — ${q[2]}.`);
const ContRecords = makeSorter([['📍', 'eng katta materik', 'Yevrosiyo'], ['📍', 'Jomolungma', 'Yevrosiyo'], ['📍', 'eng issiq materik', 'Afrika'], ['📍', 'Nil', 'Afrika'], ['📍', 'eng sovuq materik', 'Antarktida'], ['📍', 'eng baland o‘rtacha balandlik', 'Antarktida'], ['📍', 'eng kichik materik', 'Avstraliya'], ['📍', 'eng quruq yashaladigan materik', 'Avstraliya'], ['📍', 'Amazonka', 'Janubiy Amerika'], ['📍', 'eng sernam materik', 'Janubiy Amerika']], ['Yevrosiyo', 'Afrika', 'Antarktida', 'Avstraliya', 'Janubiy Amerika'], 'Rekord qaysi materikka tegishli?', (q) => `${q[1]} — ${q[2]}.`);

/* ───────── Ro‘yxat ───────── */
const MEMORY: GameDef = { id: 'memory', icon: '🃏', title: 'Geografik xotira', kind: 'Kartochkalar', desc: 'Atamani ta’rifi bilan juftlang.', render: (p) => <Memory {...p} /> };
const QUICK: GameDef = { id: 'quick', icon: '⚡', title: 'Tezkor geograf', kind: 'Geo challenge', desc: 'Vaqtga qarshi: ta’rifga mos atamani toping.', render: (p) => <Quick {...p} /> };

export const GAMES_BY_TOPIC: Record<string, GameDef[]> = {
  '1.1': [{ id: 'detective', icon: '🕵️', title: 'Geografik detektiv', kind: 'Saralash', desc: 'Tarmoqni tabiiy yoki ijtimoiy-iqtisodiy guruhga ajrating.', render: (p) => <Detective {...p} /> }, MEMORY, QUICK],
  '1.2': [{ id: 'timeline', icon: '⏳', title: 'Qaysi biri oldin?', kind: 'Vaqt chizig‘i', desc: 'Kashfiyotlarni vaqt bo‘yicha taqqoslang.', render: (p) => <Timeline {...p} /> }, MEMORY, QUICK],
  '2.1': [{ id: 'colors', icon: '🎨', title: 'Rang = balandlik', kind: 'Sabab va oqibat', desc: 'Balandlikka mos rangni tanlang.', render: (p) => <ColorHeight {...p} /> }, MEMORY, QUICK],
  '2.2': [{ id: 'mapfind', icon: '📍', title: 'Xaritada top', kind: 'Xarita o‘yini', desc: 'Kitobdagi shaharlarni koordinatasi bo‘yicha toping.', render: (p) => <MapFind {...p} /> }, MEMORY, QUICK],
  '2.3': [{ id: 'scale', icon: '📏', title: 'Masshtab ustasi', kind: 'Hisob-kitob', desc: 'Sonli masshtabni aylantiring va masofani hisoblang.', render: (p) => <ScaleGame {...p} /> }, MEMORY, QUICK],
  '3.1': [{ id: 'spheres', icon: '🌍', title: 'Qaysi qobiq?', kind: 'Saralash', desc: 'Obyektni to‘g‘ri qobiqqa joylang.', render: (p) => <Spheres {...p} /> }, MEMORY, QUICK],
  '3.2': [{ id: 'eras', icon: '🦕', title: 'Eralar detektivi', kind: 'Vaqt detektivi', desc: 'Voqea qaysi erada bo‘lganini toping.', render: (p) => <Eras {...p} /> }, MEMORY, QUICK],
  '3.3': [{ id: 'relief', icon: '⛰', title: 'Relyef shkalasi', kind: 'Shkala bilan ishlash', desc: 'Balandlikka qarab relyef shaklini aniqlang.', render: (p) => <ReliefGame {...p} /> }, MEMORY, QUICK],
  '3.4': [{ id: 'zones', icon: '🌦', title: 'Asosiy yoki oraliq?', kind: 'Saralash', desc: 'Iqlim mintaqasi turini aniqlang.', render: (p) => <ZoneKind {...p} /> }, MEMORY, QUICK],
  '3.5': [{ id: 'altitude', icon: '🏔', title: 'Tog‘dagi harorat', kind: 'Hisob-kitob', desc: 'Har 100 m da 0,6 °C — haroratni hisoblang.', render: (p) => <AltitudeGame {...p} /> }, MEMORY, QUICK],
  '3.6': [{ id: 'population', icon: '👥', title: 'Aholi o‘sishi', kind: 'Geo challenge', desc: 'Yil va aholi sonini moslang.', render: (p) => <PopGame {...p} /> }, MEMORY, QUICK],
  '5.1': [{ id: 'explorers', icon: '🧭', title: 'Kim nimani o‘rgangan?', kind: 'Saralash', desc: 'Sayyoh va u o‘rgangan joyni toping.', render: (p) => <Explorers {...p} /> }, MEMORY, QUICK],
  '5.2': [{ id: 'lowhigh', icon: '⛰', title: 'Past yoki baland Afrika?', kind: 'Saralash', desc: 'Relyef shaklini to‘g‘ri guruhga ajrating.', render: (p) => <LowHigh {...p} /> }, MEMORY, QUICK],
  '5.3': [{ id: 'climbelt', icon: '🌡', title: 'Qaysi mintaqa?', kind: 'Saralash', desc: 'Belgiga qarab iqlim mintaqasini toping.', render: (p) => <ClimBelt {...p} /> }, MEMORY, QUICK],
  '5.4': [{ id: 'basins', icon: '🌊', title: 'Qaysi havza?', kind: 'Saralash', desc: 'Daryoni havzasiga ajrating.', render: (p) => <Basins {...p} /> }, MEMORY, QUICK],
  '5.5': [{ id: 'objtype', icon: '🗺', title: 'Obyekt turi', kind: 'Saralash', desc: 'Orol, yarimorol, qo‘ltiq, dengiz, cho‘l yoki tog‘?', render: (p) => <ObjType {...p} /> }, MEMORY, QUICK],
  '5.6': [{ id: 'zonelife', icon: '🦒', title: 'Kim qayerda yashaydi?', kind: 'Saralash', desc: 'Jonzotni tabiat zonasiga moslang.', render: (p) => <ZoneLife {...p} /> }, MEMORY, QUICK],
  '5.7': [{ id: 'regions', icon: '🏞', title: 'To‘rt o‘lka', kind: 'Saralash', desc: 'Obyekt qaysi o‘lkada?', render: (p) => <Regions {...p} /> }, MEMORY, QUICK],
  '5.8': [{ id: 'atlobj', icon: '⛵', title: 'Atlantika obyektlari', kind: 'Saralash', desc: 'Dengiz, qo‘ltiq, oqim, orol yoki cho‘kma?', render: (p) => <AtlObj {...p} /> }, MEMORY, QUICK],
  '5.9': [{ id: 'redbengal', icon: '🧂', title: 'Qizil dengiz yoki Bengaliya?', kind: 'Saralash', desc: 'Belgini suv havzasiga ajrating.', render: (p) => <RedBengal {...p} /> }, MEMORY, QUICK],
  '5.10': [{ id: 'atlind', icon: '🚢', title: 'Atlantika yoki Hind?', kind: 'Saralash', desc: 'Ma’lumotni okeanga ajrating.', render: (p) => <AtlInd {...p} /> }, MEMORY, QUICK],
  '5.11': [{ id: 'review511', icon: '🏆', title: 'Afrika va ikki okean', kind: 'Takrorlash', desc: 'Obyekt qayerga tegishli?', render: (p) => <Review511 {...p} /> }, MEMORY, QUICK],
  '5.12': [{ id: 'ausrelief', icon: '⛰', title: 'Relyefning uch qismi', kind: 'Saralash', desc: 'Obyekt qaysi relyef qismida?', render: (p) => <AusRelief {...p} /> }, MEMORY, QUICK],
  '5.13': [{ id: 'ausanimals', icon: '🦘', title: 'Faqat Avstraliyada', kind: 'Saralash', desc: 'Hayvonni guruhga ajrating.', render: (p) => <AusAnimals {...p} /> }, MEMORY, QUICK],
  '5.14': [{ id: 'aushuman', icon: '🏞', title: 'Ta’sir yoki muhofaza?', kind: 'Saralash', desc: 'Inson ta’siri va muhofazani farqlang.', render: (p) => <AusHuman {...p} /> }, MEMORY, QUICK],
  '5.15': [{ id: 'afraus', icon: '⇄', title: 'Afrika yoki Avstraliya?', kind: 'Taqqoslash', desc: 'Belgi qaysi materikka tegishli?', render: (p) => <AfrAus {...p} /> }, MEMORY, QUICK],
  '5.16': [{ id: 'trenches', icon: '🌋', title: 'Qaysi okeanda?', kind: 'Saralash', desc: 'Cho‘kma, oqim va orollarni okeanga ajrating.', render: (p) => <Trenches {...p} /> }, MEMORY, QUICK],
  '5.17': [{ id: 'islandorigin', icon: '🏝', title: 'Orol qanday hosil bo‘lgan?', kind: 'Saralash', desc: 'Materik, vulqon yoki marjon oroli?', render: (p) => <IslandOrigin {...p} /> }, MEMORY, QUICK],
  '5.18': [{ id: 'threeoceans', icon: '🌊', title: 'Uch okean', kind: 'Saralash', desc: 'Ma’lumotni okeanga ajrating.', render: (p) => <ThreeOceans {...p} /> }, MEMORY, QUICK],
  '5.19': [{ id: 'antfacts', icon: '🧭', title: 'Antarktida kashfiyotchilari', kind: 'Saralash', desc: 'Kim nima qilgan?', render: (p) => <AntFacts {...p} /> }, MEMORY, QUICK],
  '5.20': [{ id: 'antlife', icon: '🐧', title: 'Antarktida jonzotlari', kind: 'Saralash', desc: 'O‘simlik, qush yoki dengiz hayvoni?', render: (p) => <AntLife {...p} /> }, MEMORY, QUICK],
  '5.21': [{ id: 'westeast', icon: '⛰', title: 'G‘arb yoki Sharq?', kind: 'Saralash', desc: 'Belgini materik qismiga ajrating.', render: (p) => <WestEast {...p} /> }, MEMORY, QUICK],
  '5.22': [{ id: 'sawaters', icon: '🌊', title: 'Daryo, ko‘l, sharshara', kind: 'Saralash', desc: 'Suv obyekti turini aniqlang.', render: (p) => <SAWaters {...p} /> }, MEMORY, QUICK],
  '5.23': [{ id: 'explorers2', icon: '⛵', title: 'Kim nimani qildi?', kind: 'Saralash', desc: 'Sayyoh va xizmatini moslang.', render: (p) => <Explorers2 {...p} /> }, MEMORY, QUICK],
  '5.24': [{ id: 'sazones', icon: '🦥', title: 'Janubiy Amerika jonzotlari', kind: 'Saralash', desc: 'Jonzotni zonasiga ajrating.', render: (p) => <SAZones {...p} /> }, MEMORY, QUICK],
  '5.25': [{ id: 'saregions', icon: '🏞', title: 'Ikki o‘lka', kind: 'Saralash', desc: 'Obyekt qaysi o‘lkada?', render: (p) => <SARegions {...p} /> }, MEMORY, QUICK],
  '5.26': [{ id: 'narelief', icon: '⛰', title: 'Kordilyera, tekislik, Appalachi', kind: 'Saralash', desc: 'Obyektni relyef qismiga ajrating.', render: (p) => <NaRelief {...p} /> }, MEMORY, QUICK],
  '5.27': [{ id: 'nawaters', icon: '🌊', title: 'Daryo, ko‘l yoki sharshara?', kind: 'Saralash', desc: 'Suv obyekti turini aniqlang.', render: (p) => <NaWaters {...p} /> }, MEMORY, QUICK],
  '5.28': [{ id: 'nazones', icon: '🦬', title: 'Zonalar va jonzotlar', kind: 'Saralash', desc: 'Jonzotni zonasiga ajrating.', render: (p) => <NaZones {...p} /> }, MEMORY, QUICK],
  '5.29': [{ id: 'mapglobe', icon: '🌐', title: 'Globus yoki xarita?', kind: 'Saralash', desc: 'Belgini globus yoki xaritaga ajrating.', render: (p) => <MapGlobe {...p} /> }, MEMORY, QUICK],
  '5.30': [{ id: 'naregions', icon: '🗺', title: 'Shimoliy Amerika o‘lkalari', kind: 'Saralash', desc: 'Obyektni o‘lkasiga ajrating.', render: (p) => <NaRegions {...p} /> }, MEMORY, QUICK],
  '5.31': [{ id: 'arcticseas', icon: '🧊', title: 'Arktika dengizlari', kind: 'Saralash', desc: 'Dengiz qayerda joylashgan?', render: (p) => <ArcticSeas {...p} /> }, MEMORY, QUICK],
  '5.32': [{ id: 'nareview', icon: '🔁', title: 'Materik yoki okean?', kind: 'Saralash', desc: 'Obyektni ajrating.', render: (p) => <NaReview {...p} /> }, MEMORY, QUICK],
  '5.33': [{ id: 'euparts', icon: '🧭', title: 'Yevropa yoki Osiyo?', kind: 'Saralash', desc: 'Obyekt qaysi qit’ada?', render: (p) => <EuParts {...p} /> }, MEMORY, QUICK],
  '5.34': [{ id: 'eurelief', icon: '⛰', title: 'Tog‘ yoki tekislik?', kind: 'Saralash', desc: 'Relyef shaklini turiga ajrating.', render: (p) => <EuRelief {...p} /> }, MEMORY, QUICK],
  '5.35': [{ id: 'euclimf', icon: '🌡', title: 'Iqlim omillari', kind: 'Saralash', desc: 'Belgi qaysi omilga tegishli?', render: (p) => <EuClimF {...p} /> }, MEMORY, QUICK],
  '5.36': [{ id: 'eubelts', icon: '🗺', title: 'Yevrosiyo mintaqalari', kind: 'Saralash', desc: 'Hududni iqlim mintaqasiga ajrating.', render: (p) => <EuBelts {...p} /> }, MEMORY, QUICK],
  '5.37': [{ id: 'eubasins', icon: '🌊', title: 'Daryo qayerga quyiladi?', kind: 'Saralash', desc: 'Daryoni havzasiga ajrating.', render: (p) => <EuBasins {...p} /> }, MEMORY, QUICK],
  '5.38': [{ id: 'euflight', icon: '✈', title: 'Shimoldan janubga', kind: 'Saralash', desc: 'Obyekt qaysi zonada?', render: (p) => <EuFlight {...p} /> }, MEMORY, QUICK],
  '5.39': [{ id: 'euzones', icon: '🐻', title: 'Yevrosiyo jonzotlari', kind: 'Saralash', desc: 'Jonzotni zonasiga ajrating.', render: (p) => <EuZones {...p} /> }, MEMORY, QUICK],
  '5.40': [{ id: 'eulangs', icon: '🗣', title: 'Til guruhlari', kind: 'Saralash', desc: 'Xalqni til guruhiga ajrating.', render: (p) => <EuLangs {...p} /> }, MEMORY, QUICK],
  '5.41': [{ id: 'euregions', icon: '🧩', title: 'Qaysi o‘lka?', kind: 'Saralash', desc: 'Obyektni o‘lkasiga ajrating.', render: (p) => <EuRegions {...p} /> }, MEMORY, QUICK],
  '5.42': [{ id: 'eucomplex', icon: '🏙', title: 'Tabiat yoki inson ishi?', kind: 'Saralash', desc: 'Kompleksni ajrating.', render: (p) => <EuComplex {...p} /> }, MEMORY, QUICK],
  '5.43': [{ id: 'contrecords', icon: '🏆', title: 'Materiklar rekordi', kind: 'Saralash', desc: 'Rekord qaysi materikka tegishli?', render: (p) => <ContRecords {...p} /> }, MEMORY, QUICK],
  '4.1': [{ id: 'oceanparts', icon: '🌊', title: 'Dengiz, qo‘ltiq yoki bo‘g‘iz?', kind: 'Saralash', desc: 'Suv obyektini to‘g‘ri guruhga ajrating.', render: (p) => <OceanParts {...p} /> }, MEMORY, QUICK],
  '4.2': [{ id: 'depth', icon: '🚢', title: 'Chuqurlik detektivi', kind: 'Shkala bilan ishlash', desc: 'Chuqurlikka qarab okean tubi mintaqasini aniqlang.', render: (p) => <DepthGame {...p} /> }, MEMORY, QUICK],
  '4.3': [{ id: 'currents', icon: '🌀', title: 'Iliq yoki sovuq?', kind: 'Saralash', desc: 'Okean oqimi turini aniqlang.', render: (p) => <WarmCold {...p} /> }, MEMORY, QUICK],
  '4.4': [{ id: 'sealife', icon: '🐋', title: 'Plankton, nekton, bentos', kind: 'Saralash', desc: 'Jonzotni yashash tarziga qarab guruhlang.', render: (p) => <SeaLife {...p} /> }, MEMORY, QUICK],
  '4.5': [{ id: 'echo', icon: '📡', title: 'Exolot', kind: 'Hisob-kitob', desc: 'h = 1 500 × t ÷ 2 — chuqurlikni hisoblang.', render: (p) => <EchoGame {...p} /> }, MEMORY, QUICK],
  '2.4': [{ id: 'hemi', icon: '🌐', title: 'Qaysi yarimshar?', kind: 'Saralash', desc: 'Koordinata bo‘yicha yarimsharni aniqlang.', render: (p) => <Hemi {...p} /> }, MEMORY, QUICK],
};

export function GameCard({ g, onPlay }: { g: GameDef; onPlay: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button ref={ref} onClick={onPlay} className="card group flex items-start gap-3 p-4 text-left transition hover:-translate-y-0.5 hover:border-ocean-300">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-ocean-100 to-leaf-400/30 text-2xl transition group-hover:scale-110">{g.icon}</span>
      <span><span className="block font-bold">{g.title}</span><span className="block text-xs font-semibold uppercase tracking-wide text-ocean-600 dark:text-ocean-300">{g.kind}</span><span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">{g.desc}</span></span>
    </button>
  );
}
