import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Task, Field } from '../../content/types';
import type { Submission } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { checkActivity, submitOpen } from '../../lib/data';
import { FieldInput, ScoreBadge, type Vals } from './Fields';
import { Figure } from './Figures';

const isField = (c: unknown): c is Field => !!c && typeof c === 'object' && 'id' in (c as object);

export default function TaskView({ task, sub, onSaved, color }: { task: Task; sub?: Submission; onSaved: () => void; color: string }) {
  const { session } = useAuth();
  const [vals, setVals] = useState<Vals>(sub?.response ?? {});
  const [marks, setMarks] = useState<Record<string, boolean>>(sub?.result ?? {});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { if (sub) { setVals(sub.response ?? {}); setMarks(sub.result ?? {}); } }, [sub]);

  const set = (id: string, v: any) => { setVals((p) => ({ ...p, [id]: v })); setMarks((m) => { const n = { ...m }; delete n[id]; return n; }); };

  const allFields: Field[] = [
    ...(task.table?.rows.flat().filter(isField) ?? []),
    ...(task.extra?.map((e) => e.field) ?? []),
  ];
  const filled = allFields.filter((f) => vals[f.id] !== undefined && String(vals[f.id]).trim() !== '').length;

  async function submit() {
    setBusy(true); setErr(null); setMsg(null);
    try {
      if (task.kind === 'open') {
        await submitOpen(task.id, vals);
        setMsg('Javobingiz saqlandi. O‘qituvchi tekshirib, baho qo‘yadi.');
      } else {
        const r = await checkActivity(task.id, vals);
        setMarks(r.items);
        const wrong = Object.values(r.items).filter((x) => !x).length;
        setMsg(wrong === 0 ? `Barakalla! Hammasi to‘g‘ri — ${r.score}/${r.max} ball.` : `${r.score}/${r.max} ball. Qizil kataklarni qayta ko‘rib chiqing va yana tekshiring.`);
      }
      onSaved();
    } catch (e: any) { setErr(e.message); }
    setBusy(false);
  }

  const pending = task.kind === 'open' && sub && sub.teacher_score == null;
  const shownScore = sub ? (sub.teacher_score ?? sub.best_score) : null;

  return (
    <section className="card overflow-hidden" id={task.id}>
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-700/60">
        <span className="grid h-9 w-9 place-items-center rounded-full font-display text-lg font-extrabold text-white" style={{ background: color }}>{task.n}</span>
        <h3 className="text-lg font-bold">{task.icon} {task.title}</h3>
        <span className="chip border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-200">{task.badge}</span>
        <div className="ml-auto"><ScoreBadge score={pending ? null : shownScore} max={task.maxScore} pending={!!pending} /></div>
      </div>
      <div className="space-y-4 p-5">
        <p className="text-[15px]">{task.instruction}</p>
        {task.figure && <Figure id={task.figure} vals={vals} set={set} disabled={!session} />}
        {task.note && <p className="text-xs italic text-slate-500">{task.note}</p>}
        {task.table && (
          <div className="space-y-3 sm:hidden">
            {task.table.rows.map((row, ri) => (
              <div key={ri} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                {row.map((cell, ci) => (
                  ci === 0 && !isField(cell)
                    ? <div key={ci} className="mb-2 font-bold">{task.table!.columns[0] === '№' ? `№ ${cell}` : cell}</div>
                    : (
                      <div key={ci} className="mb-2 last:mb-0">
                        <div className="text-xs font-semibold text-slate-500">{task.table!.columns[ci]}</div>
                        {isField(cell) ? <FieldInput f={cell} v={vals[cell.id]} set={set} mark={marks[cell.id]} disabled={!session} /> : <div className="text-sm">{cell}</div>}
                      </div>
                    )
                ))}
              </div>
            ))}
          </div>
        )}
        {task.table && (
          <div className="-mx-5 hidden overflow-x-auto px-5 sm:block">
            <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-xl border border-slate-200 text-sm dark:border-slate-700">
              <thead>
                <tr>{task.table.columns.map((c, i) => <th key={i} className="px-3 py-2.5 text-left font-semibold text-white" style={{ background: '#0b1f3a' }}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {task.table.rows.map((row, ri) => (
                  <tr key={ri} className="odd:bg-slate-50/60 dark:odd:bg-slate-800/30">
                    {row.map((cell, ci) => (
                      <td key={ci} className="border-t border-slate-200 px-3 py-2 align-middle dark:border-slate-700">
                        {isField(cell) ? <FieldInput f={cell} v={vals[cell.id]} set={set} mark={marks[cell.id]} disabled={!session} /> : <span className={ci === 0 ? 'font-semibold' : ''}>{cell}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {task.extra && (
          <div className="grid gap-3">
            {task.extra.map((e) => (
              <label key={e.field.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/40">
                <span className="text-sm font-semibold">{e.label}</span>
                <FieldInput f={e.field} v={vals[e.field.id]} set={set} mark={marks[e.field.id]} disabled={!session} />
              </label>
            ))}
          </div>
        )}
        {task.kind === 'mixed' && <p className="text-xs text-slate-500">✔/✘ va tanlovlar avtomatik tekshiriladi; yozma izohlaringizni o‘qituvchi ko‘radi.</p>}
        {sub?.teacher_comment && <div className="rounded-xl border border-ocean-200 bg-ocean-50 p-3 text-sm dark:border-ocean-800 dark:bg-ocean-900/30">👩‍🏫 <b>O‘qituvchi izohi:</b> {sub.teacher_comment}</div>}
        {msg && <div className="animate-pop rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">{msg}</div>}
        {err && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-900/30 dark:text-rose-200">{err}</div>}
        <div className="flex flex-wrap items-center gap-3">
          {session ? (
            <button className="btn-primary" disabled={busy || filled === 0} onClick={submit}>
              {busy ? 'Tekshirilmoqda…' : task.kind === 'open' ? 'Saqlash va topshirish' : sub ? 'Qayta tekshirish' : 'Tekshirish'}
            </button>
          ) : (
            <Link to="/kirish" className="btn-primary">Bajarish uchun kiring</Link>
          )}
          <span className="text-xs text-slate-500">{filled}/{allFields.length} katak to‘ldirildi{sub ? ` · urinishlar: ${sub.attempts}` : ''}</span>
        </div>
      </div>
    </section>
  );
}
