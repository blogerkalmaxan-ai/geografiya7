/* III bob sxemalari (kitobdagi rasmlar mazmuni asosida qayta chizilgan) */

export function WaterCycle31() {
  const P = ({ x, y, n }: { x: number; y: number; n: number }) => (
    <g><circle cx={x} cy={y} r="13" fill="#dc2626" stroke="#fff" strokeWidth="2" /><text x={x} y={y + 5} fontSize="14" fontWeight="800" fill="#fff" textAnchor="middle">{n}</text></g>
  );
  return (
    <svg viewBox="0 0 420 230" className="mx-auto w-full max-w-md rounded-xl" role="img" aria-label="Suvning aylanma harakati sxemasi">
      <rect width="420" height="230" fill="#e0f2fe" />
      <circle cx="380" cy="34" r="20" fill="#fbbf24" />
      <path d="M0 150 L70 80 L120 130 L170 70 L240 150 L240 230 L0 230Z" fill="#86efac" stroke="#15803d" />
      <rect x="0" y="175" width="240" height="55" fill="#a16207" opacity=".55" />
      <rect x="240" y="150" width="180" height="80" fill="#2563eb" />
      <path d="M150 140 C170 160 200 170 240 165" stroke="#2563eb" strokeWidth="5" fill="none" />
      <g fill="#fff" stroke="#94a3b8"><ellipse cx="200" cy="45" rx="42" ry="16" /><ellipse cx="230" cy="40" rx="30" ry="14" /></g>
      {[150, 165, 180].map((x) => <line key={x} x1={x} y1="68" x2={x - 6} y2="90" stroke="#2563eb" strokeWidth="2" />)}
      <path d="M320 140 C320 100 290 70 255 55" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" fill="none" markerEnd="url(#a)" />
      <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#64748b" /></marker></defs>
      <P x={330} y={115} n={1} /><P x={215} y={20} n={2} /><P x={140} y={95} n={3} /><P x={200} y={170} n={4} />
    </svg>
  );
}

export function Clock32() {
  // yashil sektor: biogen (≈21:00 dan 24:00 gacha), qizil nuqta: inson (≈23:59)
  const cx = 110, cy = 110, r = 90;
  const pt = (h: number, rr = r) => { const a = (h / 24) * 2 * Math.PI - Math.PI / 2; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
  const [sx, sy] = pt(21), [ex, ey] = pt(24);
  return (
    <svg viewBox="0 0 220 230" className="mx-auto w-56" role="img" aria-label="24 soatlik Yer tarixi soati">
      <circle cx={cx} cy={cy} r={r} fill="#fff" stroke="#0b1f3a" strokeWidth="3" />
      <path d={`M${cx} ${cy} L${sx} ${sy} A${r} ${r} 0 0 1 ${ex} ${ey} Z`} fill="#86efac" opacity=".8" />
      {[0, 6, 12, 18].map((h) => { const [x, y] = pt(h, r - 16); const [x1, y1] = pt(h, r - 4); const [x2, y2] = pt(h, r); return <g key={h}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0b1f3a" strokeWidth="3" /><text x={x} y={y + 4} fontSize="12" fontWeight="700" textAnchor="middle" fill="#0b1f3a">{String(h).padStart(2, '0')}</text></g>; })}
      {Array.from({ length: 24 }, (_, h) => { const [x1, y1] = pt(h, r - 6); const [x2, y2] = pt(h, r); return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748b" />; })}
      {(() => { const [x, y] = pt(23.99, r - 4); return <circle cx={x} cy={y} r="5" fill="#dc2626" />; })()}
      <circle cx={cx} cy={cy} r="4" fill="#0b1f3a" />
      <text x="110" y="222" fontSize="10" textAnchor="middle" fill="currentColor"><tspan fill="#16a34a">yashil — biogen</tspan> · <tspan fill="#dc2626">qizil nuqta — inson</tspan></text>
    </svg>
  );
}

export const RELIEF_SCALE = [
  { name: 'baland tog‘', range: '3 000 m dan yuqori', c: '#7c2d12' },
  { name: 'o‘rtacha baland tog‘', range: '2 000–3 000 m', c: '#9a3412' },
  { name: 'o‘rtacha tog‘', range: '1 000–2 000 m', c: '#c2410c' },
  { name: 'past tog‘', range: '500–1 000 m', c: '#d97706' },
  { name: 'qir', range: '200–500 m', c: '#facc15' },
  { name: 'pasttekislik', range: '0–200 m', c: '#4ade80' },
  { name: 'cho‘kma, botiq', range: 'dengiz sathidan past', c: '#15803d' },
];
export function Scale33() {
  return (
    <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-slate-300 text-sm dark:border-slate-600">
      <div className="bg-slate-100 px-3 py-1.5 text-center text-xs font-bold dark:bg-slate-800">Balandlik shkalasi (sxema)</div>
      {RELIEF_SCALE.map((b) => (
        <div key={b.name} className="flex items-center gap-2 border-t border-slate-200 px-3 py-1.5 dark:border-slate-700">
          <span className="h-5 w-8 shrink-0 rounded" style={{ background: b.c }} />
          <span className="flex-1 font-semibold">{b.name}</span>
          <span className="text-xs text-slate-500">{b.range}</span>
        </div>
      ))}
      <div className="border-t-2 border-blue-600 px-3 py-1 text-right text-xs font-bold text-blue-700">0 m — dengiz sathi</div>
    </div>
  );
}

export function Zones34() {
  const colors = ['#bfdbfe', '#93c5fd', '#86efac', '#fde68a', '#fdba74', '#fb923c', '#ef4444'];
  return (
    <div className="mx-auto w-44 text-center text-xs">
      <div className="mb-1 font-semibold">Shimoliy qutb</div>
      {colors.map((c, i) => (
        <div key={i} className="flex h-8 items-center justify-center border-b border-white" style={{ background: c }}>
          <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-white font-bold text-ink">{i + 1}</span>
        </div>
      ))}
      <div className="mt-1 border-t-2 border-red-600 pt-0.5 font-semibold text-red-600">Ekvator</div>
    </div>
  );
}

export function Mountain35() {
  return (
    <svg viewBox="0 0 260 220" className="mx-auto w-64" role="img" aria-label="Tog‘ va balandlik mintaqalari">
      <rect width="260" height="220" rx="12" fill="#eff6ff" />
      <path d="M30 200 L140 20 L250 200Z" fill="#cbd5e1" />
      <path d="M54 160 L226 160 L250 200 L30 200Z" fill="#ca8a04" />
      <path d="M78 120 L202 120 L226 160 L54 160Z" fill="#4ade80" />
      <path d="M103 80 L177 80 L202 120 L78 120Z" fill="#166534" />
      <path d="M127 40 L153 40 L177 80 L103 80Z" fill="#a7f3d0" />
      <path d="M127 40 L140 20 L153 40Z" fill="#fff" />
      {[['0 m', 200], ['1 000 m', 160], ['2 000 m', 120], ['3 000 m', 80], ['4 000 m', 40]].map(([t, y]) => (
        <g key={t as string}><line x1="4" x2="256" y1={y as number} y2={y as number} stroke="#475569" strokeDasharray="3 4" /><text x="6" y={(y as number) - 3} fontSize="10" fontWeight="700" fill="#0b1f3a">{t}</text></g>
      ))}
      <text x="170" y="34" fontSize="22" fontWeight="800" fill="#dc2626">?</text>
    </svg>
  );
}
