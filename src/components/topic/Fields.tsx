import type { Field } from '../../content/types';

export type Vals = Record<string, any>;

export function FieldInput({ f, v, set, mark, disabled }: { f: Field; v: any; set: (id: string, val: any) => void; mark?: boolean; disabled?: boolean }) {
  const cls = mark === true ? 'ok' : mark === false ? 'bad' : '';
  if (f.type === 'select')
    return (
      <select aria-label={f.id} disabled={disabled} className={`input min-w-[120px] ${cls}`} value={v ?? ''} onChange={(e) => set(f.id, e.target.value)}>
        <option value="">— tanlang —</option>
        {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  if (f.type === 'tf')
    return (
      <div className={`inline-flex overflow-hidden rounded-xl border ${cls || 'border-slate-300 dark:border-slate-600'}`}>
        {[['true', '✔'], ['false', '✘']].map(([val, lab]) => (
          <button type="button" key={val} disabled={disabled} onClick={() => set(f.id, val)}
            className={`px-4 py-2 text-base font-bold transition ${v === val ? (val === 'true' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') : 'bg-white text-slate-500 hover:bg-slate-50 dark:bg-slate-900'}`}>{lab}</button>
        ))}
      </div>
    );
  if (f.type === 'number')
    return (
      <div className="flex items-center gap-1.5">
        <input aria-label={f.id} disabled={disabled} inputMode="decimal" className={`input w-24 ${cls}`} value={v ?? ''} onChange={(e) => set(f.id, e.target.value.replace(/[^\d.,\-−]/g, '').replace('−', '-'))} />
        {f.unit && <span className="text-xs text-slate-500">{f.unit}</span>}
      </div>
    );
  if (f.type === 'textarea')
    return <textarea aria-label={f.id} disabled={disabled} rows={2} className={`input min-w-[160px] ${cls}`} value={v ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.id, e.target.value)} />;
  return <input aria-label={f.id} disabled={disabled} className={`input min-w-[120px] ${cls}`} value={v ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.id, e.target.value)} />;
}

export function ScoreBadge({ score, max, pending }: { score?: number | null; max: number; pending?: boolean }) {
  if (pending) return <span className="chip bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">⏳ O‘qituvchi tekshiradi</span>;
  if (score == null) return null;
  const pct = max ? score / max : 0;
  const c = pct >= 0.85 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200' : pct >= 0.5 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200';
  return <span className={`chip ${c}`}>{score} / {max} ball</span>;
}
