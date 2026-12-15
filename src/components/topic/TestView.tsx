import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { TestQ } from '../../content/types';
import type { Submission } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { checkActivity, type CheckResult } from '../../lib/data';
import { Figure } from './Figures';
import { ScoreBadge } from './Fields';

function shuffle<T>(a: T[], seed: number): T[] {
  const r = [...a]; let s = seed;
  for (let i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
const TYPE_LABEL: Record<string, string> = { single: 'Bir javobli', multi: 'Bir nechta javob', tf: 'To‘g‘ri / noto‘g‘ri', match: 'Moslashtirish', order: 'Ketma-ketlik', short: 'Qisqa javob', image: 'Rasm asosida', map: 'Xarita asosida' };

export default function TestView({ id, questions, sub, onSaved }: { id: string; questions: TestQ[]; sub?: Submission; onSaved: () => void }) {
  const { session } = useAuth();
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 10000));
  const [ans, setAns] = useState<Record<string, any>>({});
  const [result, setResult] = useState<CheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const order = useMemo(() => {
    const o: Record<string, number[]> = {};
    questions.forEach((q, qi) => {
      const n = 'options' in q ? q.options.length : q.type === 'match' ? q.right.length : q.type === 'order' ? q.items.length : 0;
      o[q.id] = shuffle(Array.from({ length: n }, (_, i) => i), seed + qi * 17);
    });
    return o;
  }, [questions, seed]);

  // ketma-ketlik savollari uchun boshlang‘ich (aralash) tartib
  const orderVal = (q: TestQ) => ans[q.id] ?? order[q.id];
  const set = (qid: string, v: any) => { if (!result) setAns((a) => ({ ...a, [qid]: v })); };

  const complete = questions.every((q) => q.type === 'order' || (q.type === 'match' ? (ans[q.id] && ans[q.id].every((x: any) => x !== null && x !== undefined)) : ans[q.id] !== undefined && ans[q.id] !== '' && !(Array.isArray(ans[q.id]) && ans[q.id].length === 0)));

  async function submit() {
    setBusy(true); setErr(null);
    const payload: Record<string, any> = {};
    questions.forEach((q) => {
      if (q.type === 'order') payload[q.id] = orderVal(q);
      else if (q.type === 'short') payload[q.id] = String(ans[q.id] ?? '');
      else payload[q.id] = ans[q.id];
    });
    try { const r = await checkActivity(id, payload); setResult(r); onSaved(); window.scrollTo({ top: (document.getElementById('test')?.offsetTop ?? 0) - 80, behavior: 'smooth' }); }
    catch (e: any) { setErr(e.message); }
    setBusy(false);
  }
  const restart = () => { setAns({}); setResult(null); setSeed(Math.floor(Math.random() * 10000)); };

  const correctText = (q: TestQ, a: any): string => {
    if (q.type === 'tf') return a?.[0] === 'true' ? 'To‘g‘ri' : 'Noto‘g‘ri';
    if (q.type === 'multi') return (a as number[]).map((i) => q.options[i]).join(', ');
    if (q.type === 'single' || q.type === 'image' || q.type === 'map') return q.options[a as number];
    if (q.type === 'order') return (a as number[]).map((i) => q.items[i]).join(' → ');
    if (q.type === 'match') return q.left.map((l, i) => `${l} — ${q.right[(a as number[])[i]]}`).join('; ');
    if (q.type === 'short') return Array.isArray(a) ? a[0] : String(a);
    return '';
  };

  return (
    <div className="space-y-4">
      {result && (
        <div className="card animate-pop flex flex-wrap items-center gap-4 p-5">
          <div className="text-4xl">{result.score / result.max >= 0.8 ? '🏆' : result.score / result.max >= 0.5 ? '👍' : '📚'}</div>
          <div>
            <div className="font-display text-2xl font-extrabold">{result.score} / {result.max} ball · {Math.round((result.score / result.max) * 100)}%</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Har bir savol ostida to‘g‘ri javob va izoh berilgan. Xato savollarni qayta ishlash uchun testni qayta boshlang.</div>
          </div>
          <button className="btn-ghost ml-auto" onClick={restart}>Qayta ishlash</button>
        </div>
      )}
      {!result && sub && <div className="text-sm text-slate-600 dark:text-slate-400">Oldingi eng yaxshi natija: <ScoreBadge score={sub.best_score} max={sub.max_score} /> · urinishlar: {sub.attempts}</div>}
      {questions.map((q, qi) => {
        const d = result?.details?.[q.id];
        return (
          <div key={q.id} className={`card p-5 ${d ? (d.ok ? 'ring-2 ring-emerald-400' : 'ring-2 ring-rose-400') : ''}`}>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="chip bg-ocean-100 text-ocean-800 dark:bg-ocean-900/50 dark:text-ocean-200">{qi + 1}-savol</span>
              <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{TYPE_LABEL[q.type]}</span>
              {d && <span className="ml-auto text-lg">{d.ok ? '✅' : '❌'}</span>}
            </div>
            <p className="mb-3 font-semibold">{q.q}</p>
            {'figure' in q && q.figure && <div className="mb-3"><Figure id={q.figure} /></div>}

            {(q.type === 'single' || q.type === 'image' || q.type === 'map') && (
              <div className="grid gap-2 sm:grid-cols-2">
                {order[q.id].map((oi) => (
                  <button key={oi} onClick={() => set(q.id, oi)} className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition ${ans[q.id] === oi ? 'border-ocean-500 bg-ocean-50 dark:bg-ocean-900/40' : 'border-slate-200 hover:border-ocean-300 dark:border-slate-700'}`}>{q.options[oi]}</button>
                ))}
              </div>
            )}
            {q.type === 'multi' && (
              <div className="grid gap-2 sm:grid-cols-2">
                {order[q.id].map((oi) => {
                  const on = (ans[q.id] ?? []).includes(oi);
                  return (
                    <button key={oi} onClick={() => set(q.id, on ? ans[q.id].filter((x: number) => x !== oi) : [...(ans[q.id] ?? []), oi])} className={`flex items-center gap-2 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition ${on ? 'border-ocean-500 bg-ocean-50 dark:bg-ocean-900/40' : 'border-slate-200 dark:border-slate-700'}`}>
                      <span className={`grid h-5 w-5 place-items-center rounded border-2 text-xs ${on ? 'border-ocean-600 bg-ocean-600 text-white' : 'border-slate-400'}`}>{on ? '✓' : ''}</span>{q.options[oi]}
                    </button>
                  );
                })}
              </div>
            )}
            {q.type === 'tf' && (
              <div className="flex gap-3">
                {[['true', '✔ To‘g‘ri'], ['false', '✘ Noto‘g‘ri']].map(([v, l]) => (
                  <button key={v} onClick={() => set(q.id, v)} className={`flex-1 rounded-xl border-2 px-4 py-3 font-semibold ${ans[q.id] === v ? 'border-ocean-500 bg-ocean-50 dark:bg-ocean-900/40' : 'border-slate-200 dark:border-slate-700'}`}>{l}</button>
                ))}
              </div>
            )}
            {q.type === 'match' && (
              <div className="space-y-2">
                {q.left.map((l, li) => (
                  <div key={l} className="grid items-center gap-2 sm:grid-cols-[180px_1fr]">
                    <span className="font-semibold">{l}</span>
                    <select className="input" value={ans[q.id]?.[li] ?? ''} onChange={(e) => { const cur = [...(ans[q.id] ?? q.left.map(() => null))]; cur[li] = e.target.value === '' ? null : +e.target.value; set(q.id, cur); }}>
                      <option value="">— ta’rifni tanlang —</option>
                      {order[q.id].map((ri) => <option key={ri} value={ri}>{q.right[ri]}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            )}
            {q.type === 'order' && (
              <ol className="space-y-2">
                {(orderVal(q) as number[]).map((ii, pos, arr) => (
                  <li key={ii} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/50">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-white dark:bg-ocean-600">{pos + 1}</span>
                    <span className="flex-1 text-sm font-medium">{q.items[ii]}</span>
                    <button aria-label="yuqoriga" className="btn-ghost !px-2 !py-1" disabled={pos === 0 || !!result} onClick={() => { const a = [...arr]; [a[pos - 1], a[pos]] = [a[pos], a[pos - 1]]; set(q.id, a); }}>↑</button>
                    <button aria-label="pastga" className="btn-ghost !px-2 !py-1" disabled={pos === arr.length - 1 || !!result} onClick={() => { const a = [...arr]; [a[pos + 1], a[pos]] = [a[pos], a[pos + 1]]; set(q.id, a); }}>↓</button>
                  </li>
                ))}
              </ol>
            )}
            {q.type === 'short' && <input className="input max-w-sm" inputMode={q.numeric ? 'decimal' : 'text'} value={ans[q.id] ?? ''} onChange={(e) => set(q.id, e.target.value)} placeholder={q.numeric ? 'son' : 'javob'} />}

            {d && (
              <div className={`mt-3 rounded-xl p-3 text-sm ${d.ok ? 'bg-emerald-50 dark:bg-emerald-900/30' : 'bg-rose-50 dark:bg-rose-900/30'}`}>
                {!d.ok && <div><b>To‘g‘ri javob:</b> {correctText(q, d.answer)}</div>}
                <div><b>Izoh:</b> {d.why}</div>
              </div>
            )}
          </div>
        );
      })}
      {err && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div>}
      {!result && (session
        ? <button className="btn-green w-full sm:w-auto" disabled={!complete || busy} onClick={submit}>{busy ? 'Tekshirilmoqda…' : complete ? 'Testni yakunlash' : 'Barcha savollarga javob bering'}</button>
        : <Link to="/kirish" className="btn-primary">Test ishlash uchun kiring</Link>)}
    </div>
  );
}
