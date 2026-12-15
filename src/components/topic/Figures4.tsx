/* IV bob sxemalari va xaritalari (kitobdagi rasmlar mazmuni asosida qayta chizilgan) */
import WorldMap, { type Marker } from '../WorldMap';

const W = 960, H = 480;
const xy = (lon: number, lat: number) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H] as const;

/* 4.1 — Okeanlar xaritada */
export function Oceans41() {
  const m: Marker[] = [
    { lat: 0, lon: -140, label: '1', color: '#1d4ed8' }, { lat: 5, lon: -30, label: '2', color: '#1d4ed8' },
    { lat: -20, lon: 78, label: '3', color: '#1d4ed8' }, { lat: 82, lon: 20, label: '4', color: '#1d4ed8' },
    { lat: 36, lon: -6, label: 'A', color: '#dc2626' }, { lat: -58, lon: -65, label: 'B', color: '#dc2626' },
    { lat: 66, lon: -169, label: 'D', color: '#dc2626' }, { lat: -18, lon: 41, label: 'E', color: '#dc2626' },
  ];
  return (
    <div className="space-y-1">
      <WorldMap markers={m} showLines={false} gridStep={30} />
      <p className="text-xs text-slate-500">Ko‘k doiralar — okeanlar (1–4), qizil doiralar — bo‘g‘izlar (A, B, D, E). Xaritani kattalashtirib ko‘ring.</p>
    </div>
  );
}

/* 4.3 — Okean oqimlari (rangi bilan iliq/sovuq ko‘rsatilmaydi — buni o‘quvchi aniqlaydi) */
const CUR: { n: number; pts: [number, number][]; at: [number, number] }[] = [
  { n: 1, pts: [[-80, 25], [-75, 34], [-62, 40], [-40, 46]], at: [-72, 35] },
  { n: 2, pts: [[-62, 63], [-56, 55], [-51, 46]], at: [-56, 56] },
  { n: 3, pts: [[-14, 38], [-18, 28], [-23, 17]], at: [-18, 28] },
  { n: 4, pts: [[-132, 46], [-123, 35], [-116, 24]], at: [-125, 36] },
  { n: 5, pts: [[124, 20], [131, 29], [142, 36], [156, 40]], at: [133, 29] },
  { n: 6, pts: [[-77, -42], [-75, -26], [-82, -8]], at: [-78, -24] },
  { n: 7, pts: [[-35, -9], [-40, -22], [-50, -36]], at: [-40, -22] },
  { n: 8, pts: [[17, -34], [12, -22], [8, -10]], at: [12, -22] },
  { n: 9, pts: [[-170, -57], [-90, -58], [-10, -54], [60, -55], [170, -57]], at: [-30, -55] },
];
export function Currents43() {
  return (
    <div className="space-y-1">
      <WorldMap showLines={false} showGrid gridStep={30}>
        <defs><marker id="cur-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#0b1f3a" /></marker></defs>
        {CUR.map((c) => {
          const d = c.pts.map((p, i) => (i ? 'L' : 'M') + xy(p[0], p[1]).join(' ')).join(' ');
          const [x, y] = xy(c.at[0], c.at[1]);
          return (
            <g key={c.n}>
              <path d={d} fill="none" stroke="#0b1f3a" strokeWidth="2.5" markerEnd="url(#cur-arrow)" />
              <circle cx={x} cy={y} r="9" fill="#fff" stroke="#0b1f3a" strokeWidth="1.5" />
              <text x={x} y={y + 4} fontSize="11" fontWeight="800" textAnchor="middle" fill="#0b1f3a">{c.n}</text>
            </g>
          );
        })}
      </WorldMap>
      <p className="text-xs text-slate-500">Strelka — oqim yo‘nalishi. Oqim iliq yoki sovuqligini yo‘nalishiga qarab o‘zingiz aniqlang.</p>
    </div>
  );
}

/* 4.4 — Okeandan neft va gaz */
export function Oil44() {
  const m: Marker[] = [
    { lat: 27, lon: 51, label: 'A', color: '#ea580c' }, { lat: 25, lon: -91, label: 'B', color: '#ea580c' },
    { lat: 57, lon: 3, label: 'D', color: '#ea580c' }, { lat: 11, lon: -67, label: 'E', color: '#ea580c' },
  ];
  return <WorldMap markers={m} showLines={false} gridStep={30} />;
}

/* 4.2 — Kema yo‘li bo‘ylab okean tubi: o‘quvchi nuqtalarni o‘zi qo‘yadi */
export function Profile42({ value, onChange, disabled }: { value?: (number | null)[]; onChange: (v: (number | null)[]) => void; disabled?: boolean }) {
  const pts = value && value.length === 11 ? value : Array(11).fill(null);
  const L = 46, T = 12, PW = 520, PH = 270; // chizma maydoni
  const X = (i: number) => L + (i / 10) * PW, Y = (m: number) => T + (m / 9000) * PH;
  const click = (e: React.MouseEvent<SVGRectElement>) => {
    if (disabled) return;
    const svg = (e.target as SVGElement).ownerSVGElement!;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM()!.inverse());
    const i = Math.round(((p.x - L) / PW) * 10); if (i < 0 || i > 10) return;
    const m = Math.max(0, Math.min(9000, Math.round((((p.y - T) / PH) * 9000) / 50) * 50));
    const next = [...pts]; next[i] = m; onChange(next);
  };
  const filled = pts.map((m, i) => (m === null ? null : [X(i), Y(m)] as const)).filter(Boolean) as (readonly [number, number])[];
  return (
    <div className="space-y-2">
      <svg viewBox="0 0 590 320" className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white dark:border-slate-700" role="img" aria-label="Okean tubi profili grafigi">
        {Array.from({ length: 10 }, (_, k) => <g key={'h' + k}><line x1={L} x2={L + PW} y1={Y(k * 1000)} y2={Y(k * 1000)} stroke="#e2e8f0" /><text x={L - 4} y={Y(k * 1000) + 3} fontSize="9" textAnchor="end" fill="#475569">{k * 1000}</text></g>)}
        {Array.from({ length: 11 }, (_, k) => <g key={'v' + k}><line x1={X(k)} x2={X(k)} y1={T} y2={T + PH} stroke="#e2e8f0" /><text x={X(k)} y={T + PH + 12} fontSize="9" textAnchor="middle" fill="#475569">{k * 100}</text></g>)}
        <line x1={L} x2={L + PW} y1={T} y2={T} stroke="#2563eb" strokeWidth="2" />
        {filled.length > 1 && <path d={`M${filled[0][0]} ${T} ` + filled.map((p) => `L${p[0]} ${p[1]}`).join(' ') + ` L${filled[filled.length - 1][0]} ${T + PH} L${filled[0][0]} ${T + PH}Z`} fill="#a16207" opacity=".18" />}
        {filled.length > 1 && <polyline points={filled.map((p) => p.join(',')).join(' ')} fill="none" stroke="#a16207" strokeWidth="2.5" />}
        {filled.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="4.5" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />)}
        <rect x={L - 20} y={T - 6} width={PW + 40} height={PH + 12} fill="transparent" className={disabled ? '' : 'cursor-crosshair'} onClick={click} />
        <text x={L + PW / 2} y={T + PH + 28} fontSize="10" textAnchor="middle" fill="#0b1f3a" fontWeight="700">Kemadan masofa, km</text>
        <text x="10" y={T + PH / 2} fontSize="10" textAnchor="middle" fill="#0b1f3a" fontWeight="700" transform={`rotate(-90 10 ${T + PH / 2})`}>Chuqurlik, m</text>
      </svg>
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
        <span>Qo‘yilgan nuqtalar: {pts.filter((x) => x !== null).length} / 11. Nuqtani tuzatish uchun o‘sha ustunni qayta bosing.</span>
        {!disabled && <button type="button" className="rounded-lg border border-slate-300 px-2 py-1 font-semibold hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800" onClick={() => onChange(Array(11).fill(null))}>Tozalash</button>}
        {disabled && <span className="font-semibold">Nuqta qo‘yish uchun tizimga kiring.</span>}
      </div>
    </div>
  );
}

/* 4.5 — Exolot */
export function Echo45() {
  return (
    <div className="grid items-center gap-3 sm:grid-cols-[1.2fr_1fr]">
      <svg viewBox="0 0 320 200" className="w-full rounded-xl" role="img" aria-label="Exolot ishlash sxemasi">
        <rect width="320" height="200" fill="#1d4ed8" />
        <rect width="320" height="40" fill="#bfdbfe" />
        <path d="M0 175 Q80 160 160 172 T320 168 L320 200 L0 200Z" fill="#d6b48a" />
        <path d="M118 32 L202 32 L192 46 L128 46Z" fill="#0b1f3a" /><rect x="140" y="16" width="34" height="16" fill="#f8fafc" stroke="#0b1f3a" /><rect x="160" y="6" width="6" height="12" fill="#dc2626" />
        <line x1="150" y1="48" x2="150" y2="166" stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 5" />
        <line x1="170" y1="166" x2="170" y2="48" stroke="#fff" strokeWidth="2.5" strokeDasharray="6 5" />
        <path d="M145 155 L150 166 L155 155" fill="none" stroke="#fde047" strokeWidth="2.5" /><path d="M165 59 L170 48 L175 59" fill="none" stroke="#fff" strokeWidth="2.5" />
        <text x="140" y="110" fontSize="11" textAnchor="end" fill="#fde047" fontWeight="700">yuborildi</text>
        <text x="180" y="110" fontSize="11" fill="#fff" fontWeight="700">qaytdi</text>
        <text x="160" y="192" fontSize="11" textAnchor="middle" fill="#0b1f3a" fontWeight="700">okean tubi</text>
      </svg>
      <div className="rounded-2xl border-2 border-ocean-600 bg-white p-4 text-sm dark:bg-slate-900">
        <div className="mb-2 font-display font-extrabold text-ocean-700 dark:text-ocean-300">EXOLOT qanday ishlaydi?</div>
        <ol className="list-decimal space-y-0.5 pl-5"><li>Kemadan tovush yuboriladi.</li><li>U tubdan qaytib keladi.</li><li>Ketgan vaqt (t) o‘lchanadi.</li></ol>
        <p className="mt-2">Tovush suvda ≈ 1 500 m/s tezlikda yuradi. Tovush tubgacha borib qaytadi, shuning uchun:</p>
        <div className="mt-2 rounded-xl border-2 border-amber-400 bg-amber-50 py-2 text-center font-display text-lg font-extrabold text-amber-800">h = 1 500 × t ÷ 2</div>
      </div>
    </div>
  );
}
