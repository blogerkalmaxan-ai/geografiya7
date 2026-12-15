import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { RebusPart } from '../../content/types';
import type { Submission } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { checkActivity } from '../../lib/data';

export function RebusPicture({ parts, big = false }: { parts: RebusPart[]; big?: boolean }) {
  const sz = big ? 'text-6xl' : 'text-5xl';
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50/70 px-4 py-6 dark:border-amber-700 dark:bg-amber-900/20">
      {parts.map((p, i) => {
        if (p === '+') return <span key={i} className="text-3xl font-bold text-amber-600">+</span>;
        if ('letter' in p) return <span key={i} className="grid h-16 min-w-16 place-items-center rounded-2xl border-2 border-ink bg-white px-3 font-display text-4xl font-extrabold text-ink">{p.letter}</span>;
        return (
          <span key={i} className="relative inline-flex flex-col items-center">
            <span className="flex items-start">
              {p.pre ? <span className="mr-0.5 font-serif text-4xl font-bold leading-none text-ink dark:text-white">{','.repeat(p.pre)}</span> : null}
              <span className={sz}>{p.e}</span>
              {p.post ? <span className="ml-0.5 font-serif text-4xl font-bold leading-none text-ink dark:text-white">{','.repeat(p.post)}</span> : null}
            </span>
            {p.note && <span className="mt-1 text-sm font-bold text-rose-600">{p.note}</span>}
            {p.strike && <span className="mt-0.5 font-display text-lg font-extrabold text-ink line-through decoration-rose-600 decoration-[3px] dark:text-white">{p.strike}</span>}
          </span>
        );
      })}
    </div>
  );
}

export default function Rebus({ id, parts, sub, onSaved }: { id: string; parts: RebusPart[]; sub?: Submission; onSaved: () => void }) {
  const { session } = useAuth();
  const [ans, setAns] = useState<string>(sub?.response?.ans ?? '');
  const [ok, setOk] = useState<boolean | undefined>(sub?.result?.ans);
  const [busy, setBusy] = useState(false);
  async function check() {
    setBusy(true);
    try { const r = await checkActivity(id, { ans }); setOk(r.items.ans); onSaved(); } catch { /* ignore */ }
    setBusy(false);
  }
  return (
    <div className="space-y-4">
      <RebusPicture parts={parts} />
      <details className="text-sm text-slate-600 dark:text-slate-400">
        <summary className="cursor-pointer font-semibold">Rebus qoidalari</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Rasmdan <b>keyingi</b> vergullar — so‘zning oxiridan shuncha harf olib tashlanadi.</li>
          <li>Rasmdan <b>oldingi</b> vergullar — so‘zning boshidan shuncha harf olib tashlanadi.</li>
          <li><b>R = B</b> — so‘zdagi R harfi B ga almashtiriladi; ustidan chizilgan harf — olib tashlanadi.</li>
        </ul>
      </details>
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-semibold">Javob:</span>
        <input className={`input max-w-xs uppercase ${ok === true ? 'ok' : ok === false ? 'bad' : ''}`} value={ans} disabled={!session} onChange={(e) => { setAns(e.target.value); setOk(undefined); }} placeholder="so‘zni yozing" />
        {session ? <button className="btn-primary" disabled={!ans.trim() || busy} onClick={check}>Tekshirish</button> : <Link to="/kirish" className="btn-primary">Kiring</Link>}
        {ok === true && <span className="font-bold text-emerald-600">✅ To‘g‘ri!</span>}
        {ok === false && <span className="font-bold text-rose-600">❌ Yana urinib ko‘ring</span>}
      </div>
    </div>
  );
}
