import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Crossword as XW } from '../../content/types';
import type { Submission } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { checkActivity } from '../../lib/data';
import { ScoreBadge } from './Fields';

type W = { key: string; n: number; clue: string; len: number; row: number; col: number; dir: 'a' | 'd' };

const normLetter = (s: string) => s.toUpperCase().replace(/[ʻʼ’`']/g, '‘');

export default function Crossword({ xw, sub, onSaved, color }: { xw: XW; sub?: Submission; onSaved: () => void; color: string }) {
  const { session } = useAuth();
  const words: W[] = useMemo(() => [
    ...xw.across.map((w) => ({ ...w, dir: 'a' as const, key: 'a' + w.n })),
    ...xw.down.map((w) => ({ ...w, dir: 'd' as const, key: 'd' + w.n })),
  ], [xw]);
  const cells = useMemo(() => {
    const m = new Map<string, { r: number; c: number; num?: number; words: string[] }>();
    for (const w of words) for (let i = 0; i < w.len; i++) {
      const r = w.row + (w.dir === 'd' ? i : 0), c = w.col + (w.dir === 'a' ? i : 0), k = `${r},${c}`;
      const cell = m.get(k) ?? { r, c, words: [] };
      cell.words.push(w.key);
      if (i === 0) cell.num = w.n;
      m.set(k, cell);
    }
    return m;
  }, [words]);
  const rows = Math.max(...[...cells.values()].map((c) => c.r)) + 1;
  const cols = Math.max(...[...cells.values()].map((c) => c.c)) + 1;

  const initial = useMemo(() => {
    const g: Record<string, string> = {};
    const resp = sub?.response ?? {};
    for (const w of words) {
      const ans: string = resp[w.key] ?? '';
      const letters = ans.match(/[OG]‘|./g) ?? [];
      letters.forEach((ch, i) => { if (ch.trim()) g[`${w.row + (w.dir === 'd' ? i : 0)},${w.col + (w.dir === 'a' ? i : 0)}`] = ch; });
    }
    return g;
  }, [sub, words]);
  const [grid, setGrid] = useState<Record<string, string>>(initial);
  const [res, setRes] = useState<Record<string, boolean>>(sub?.result ?? {});
  const [dir, setDir] = useState<'a' | 'd'>('a');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLInputElement | null>>({});
  useEffect(() => { setGrid(initial); setRes(sub?.result ?? {}); }, [initial, sub]);

  const wordOf = (w: W) => Array.from({ length: w.len }, (_, i) => grid[`${w.row + (w.dir === 'd' ? i : 0)},${w.col + (w.dir === 'a' ? i : 0)}`] ?? ' ').join('');
  const filledWord = (w: W) => !wordOf(w).includes(' ');

  const move = (r: number, c: number, step: number) => {
    const k = dir === 'a' ? `${r},${c + step}` : `${r + step},${c}`;
    const alt = dir === 'a' ? `${r + step},${c}` : `${r},${c + step}`;
    (refs.current[k] ?? (step > 0 ? refs.current[alt] : null))?.focus();
  };

  async function check() {
    setBusy(true); setMsg(null);
    try {
      const resp: Record<string, string> = {};
      words.forEach((w) => (resp[w.key] = wordOf(w).replace(/ /g, '')));
      const r = await checkActivity(xw.id, resp);
      setRes(r.items);
      setMsg(r.score === r.max ? 'Ajoyib! Krossvord to‘liq yechildi 🎉' : `${r.score}/${r.max} so‘z to‘g‘ri. Qizil so‘zlarni qayta o‘ylab ko‘ring.`);
      onSaved();
    } catch (e: any) { setMsg(e.message); }
    setBusy(false);
  }

  const cellState = (k: string) => {
    const c = cells.get(k)!;
    if (c.words.some((w) => res[w] === true)) return 'ok';
    if (c.words.some((w) => res[w] === false && filledWord(words.find((x) => x.key === w)!))) return 'bad';
    return '';
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
      <div className="overflow-x-auto">
        <div className="inline-grid gap-[3px] rounded-xl p-2" style={{ gridTemplateColumns: `repeat(${cols}, 2.25rem)`, gridTemplateRows: `repeat(${rows}, 2.25rem)` }}>
          {Array.from({ length: rows * cols }, (_, i) => {
            const r = Math.floor(i / cols), c = i % cols, k = `${r},${c}`, cell = cells.get(k);
            if (!cell) return <div key={k} />;
            return (
              <div key={k} className="relative">
                {cell.num && <span className="pointer-events-none absolute left-0.5 top-0 z-10 text-[9px] font-bold" style={{ color }}>{cell.num}</span>}
                <input
                  ref={(el) => { refs.current[k] = el; }}
                  aria-label={`katak ${r + 1}-${c + 1}`}
                  disabled={!session}
                  value={grid[k] ?? ''}
                  onFocus={() => { if (cell.words.length === 1) setDir(cell.words[0][0] as 'a' | 'd'); }}
                  onClick={() => { if (cell.words.length > 1) setDir((d) => (d === 'a' ? 'd' : 'a')); }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !grid[k]) { e.preventDefault(); move(r, c, -1); }
                    if (e.key === 'ArrowRight') { setDir('a'); refs.current[`${r},${c + 1}`]?.focus(); }
                    if (e.key === 'ArrowLeft') { setDir('a'); refs.current[`${r},${c - 1}`]?.focus(); }
                    if (e.key === 'ArrowDown') { setDir('d'); refs.current[`${r + 1},${c}`]?.focus(); }
                    if (e.key === 'ArrowUp') { setDir('d'); refs.current[`${r - 1},${c}`]?.focus(); }
                  }}
                  onChange={(e) => {
                    let v = e.target.value;
                    const prev = grid[k] ?? '';
                    // O‘ va G‘ — bitta katakka: oldingi O/G dan keyin apostrof yozilsa birlashtiramiz
                    if (/^[OoGg]$/.test(prev) && /^[OoGg][ʻʼ’`'‘]$/.test(v)) v = prev.toUpperCase() + '‘';
                    else v = v.slice(-1);
                    v = normLetter(v);
                    setGrid((g) => ({ ...g, [k]: v }));
                    setRes((old) => { const n = { ...old }; cell.words.forEach((w) => delete n[w]); return n; });
                    if (v && !/^[OG]$/.test(v)) move(r, c, 1);
                    else if (v && /^[OG]$/.test(v)) { /* O‘/G‘ bo‘lishi mumkin — kutamiz */ }
                  }}
                  className={`h-9 w-9 rounded-md border-2 border-slate-400 bg-white text-center text-base font-bold uppercase outline-none focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 dark:border-slate-500 dark:bg-slate-900 ${cellState(k)}`}
                />
              </div>
            );
          })}
        </div>
        <p className="mt-1 text-xs text-slate-500">O‘ va G‘ — bitta katakka (O yoki G dan keyin ‘ yoki ' yozing). Kesishgan katakni yana bossangiz yo‘nalish o‘zgaradi: <b>{dir === 'a' ? 'eniga ➡' : 'bo‘yiga ⬇'}</b></p>
      </div>
      <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {([['a', '➡ Eniga'], ['d', '⬇ Bo‘yiga']] as const).map(([d, t]) => (
          <div key={d}>
            <h4 className="mb-2 font-bold">{t}</h4>
            <ol className="space-y-1.5 text-sm">
              {words.filter((w) => w.dir === d).map((w) => (
                <li key={w.key} className={`rounded-lg px-2 py-1 ${res[w.key] === true ? 'bg-emerald-50 dark:bg-emerald-900/30' : res[w.key] === false ? 'bg-rose-50 dark:bg-rose-900/30' : ''}`}>
                  <b>{w.n}.</b> {w.clue} <span className="text-slate-500">({w.len})</span> {res[w.key] === true ? '✅' : res[w.key] === false ? '❌' : ''}
                </li>
              ))}
            </ol>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-1">
          {session ? <button className="btn-primary" onClick={check} disabled={busy}>{busy ? 'Tekshirilmoqda…' : 'Krossvordni tekshirish'}</button> : <Link to="/kirish" className="btn-primary">Yechish uchun kiring</Link>}
          <ScoreBadge score={sub?.best_score} max={words.length} />
          {msg && <span className="text-sm font-semibold">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
