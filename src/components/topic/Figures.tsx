import { useEffect, useRef, useState } from 'react';
import { Clock32, Mountain35, Scale33, WaterCycle31, Zones34 } from './Figures3';
import { Currents43, Echo45, Oceans41, Oil44, Profile42 } from './Figures4';
import { Atlantic58, Chad54, Climate511, Climate53, Corners51, Indian59, Objects55, Parks57, Relief52, Rivers54, Temps55, TwoOcean510, Zones56, Australia512, Climate513, Parks514, Pacific516, Oceania517, KonTiki518, Polar519, Stations520, SAmerica521, Climate522, Corners523, Andes524, Parks525, NAmerica526, Climate527, Transect528, Flight529, Parks530, Polar531, Climate532, Eurasia533, Polo533, Relief534, Ampl535, Climate536, Waters537, Flight538, Relief538, Zones539, Reserves540, Regions541, World542, Aus543 } from './Figures5';

type P = { id: string; vals?: Record<string, any>; set?: (id: string, v: any) => void; disabled?: boolean };

export function Figure({ id, vals = {}, set = () => {}, disabled }: P) {
  if (id === 'profile21') return <Profile21 />;
  if (id === 'grid22') return <WorldGrid points={[['A', 60, 30], ['B', -30, 120], ['C', 0, -90], ['D', 30, -60], ['E', -60, -150]]} />;
  if (id === 'gridpoint') return <WorldGrid points={[['?', 30, -60]]} small />;
  if (id === 'quadrants') return <WorldGrid points={[['Nyu-York', 41, -74]]} small labels={false} />;
  if (id === 'island23') return <Island23 />;
  if (id === 'fragments24') return <Fragments24 />;
  if (id === 'drawpad') return <DrawPad value={vals.drawing} onChange={(d) => set('drawing', d)} disabled={disabled} />;
  if (id === 'scale') return <HeightScale />;
  if (id === 'watercycle31') return <WaterCycle31 />;
  if (id === 'clock32') return <Clock32 />;
  if (id === 'scale33') return <Scale33 />;
  if (id === 'zones34') return <Zones34 />;
  if (id === 'mountain35') return <Mountain35 />;
  if (id === 'oceans41') return <Oceans41 />;
  if (id === 'profile42') return <Profile42 value={vals.profile} onChange={(v) => set('profile', v)} disabled={disabled} />;
  if (id === 'currents43') return <Currents43 />;
  if (id === 'oil44') return <Oil44 />;
  if (id === 'echo45') return <Echo45 />;
  const F5: Record<string, typeof Corners51> = { corners51: Corners51, relief52: Relief52, climate53: Climate53, rivers54: Rivers54, chad54: Chad54, temps55: Temps55, objects55: Objects55, zones56: Zones56, parks57: Parks57, atlantic58: Atlantic58, indian59: Indian59, twoocean510: TwoOcean510, climate511: Climate511, australia512: Australia512, climate513: Climate513, parks514: Parks514, pacific516: Pacific516, oceania517: Oceania517, kontiki518: KonTiki518, polar519: Polar519, stations520: Stations520, samerica521: SAmerica521, climate522: Climate522, corners523: Corners523, andes524: Andes524, parks525: Parks525, namerica526: NAmerica526, climate527: Climate527, transect528: Transect528, flight529: Flight529, parks530: Parks530, polar531: Polar531, climate532: Climate532, eurasia533: Eurasia533, polo533: Polo533, relief534: Relief534, ampl535: Ampl535, climate536: Climate536, waters537: Waters537, flight538: Flight538, relief538: Relief538, zones539: Zones539, reserves540: Reserves540, regions541: Regions541, world542: World542, aus543: Aus543 };
  if (F5[id]) { const C = F5[id]; return <C />; }
  return null;
}

/* Balandliklar shkalasi (2.1) */
export const BANDS = [
  { from: -300, to: 0, color: '#60a5fa', name: 'ko‘k — suv, chuqurlik' },
  { from: 0, to: 200, color: '#4ade80', name: 'yashil — pasttekislik, 0–200 m' },
  { from: 200, to: 500, color: '#facc15', name: 'sariq — qir, 200–500 m' },
  { from: 500, to: 2000, color: '#b45309', name: 'jigarrang — 500 m dan baland' },
];
export function HeightScale() {
  return (
    <div className="mx-auto max-w-md">
      <div className="flex h-10 overflow-hidden rounded-xl border border-slate-300">
        {BANDS.map((b) => <div key={b.color} className="flex-1" style={{ background: b.color }} />)}
      </div>
      <div className="mt-1 flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300"><span>−300</span><span>0</span><span>200</span><span>500</span><span>2000 m</span></div>
    </div>
  );
}

/* Relyef profili (2.1-topshiriq 2) — balandliklar kitob javoblaridagi qiymatlarga mos */
function Profile21() {
  const W = 560, H = 270, L = 56, B = 240, T = 36;
  const ticks = [-200, -100, 0, 100, 200, 300, 400, 500, 1000, 1500];
  const y = (h: number) => {
    // pastki qism (−200…500) — 70%, yuqori qism (500…1500) — 30%: kitobdagi kabi notekis shkala
    const lower = (B - T) * 0.7;
    if (h <= 500) return B - ((h + 200) / 700) * lower;
    return B - lower - ((h - 500) / 1000) * ((B - T) * 0.3);
  };
  const pts: [string, number, number][] = [['A', 110, -150], ['B', 210, 100], ['C', 310, 350], ['D', 400, 1500], ['E', 490, 150]];
  const curve: [number, number][] = [[L, -180], [90, -170], [110, -150], [150, -40], [180, 60], [210, 100], [260, 220], [310, 350], [350, 500], [380, 1100], [400, 1500], [420, 1100], [450, 380], [490, 150], [530, 120], [W - 10, 110]];
  const d = curve.map(([x, h], i) => `${i ? 'L' : 'M'}${x},${y(h)}`).join(' ');
  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-2xl" role="img" aria-label="Relyef profili">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - 10} y1={y(t)} y2={y(t)} stroke="#cbd5e1" strokeDasharray="3 4" />
            <text x={L - 6} y={y(t) + 4} fontSize="11" textAnchor="end" fill="currentColor" opacity=".75">{t === 0 ? '0' : t < 0 ? `−${-t}` : t}</text>
          </g>
        ))}
        <text x={14} y={T + 4} fontSize="11" fill="currentColor">m</text>
        <path d={`${d} L${W - 10},${B} L${L},${B} Z`} fill="#e2e8f0" opacity=".5" />
        <path d={d} fill="none" stroke="#0b1f3a" strokeWidth="2.5" className="dark:stroke-white" style={{ stroke: 'currentColor' }} />
        {pts.map(([n, x, h]) => (
          <g key={n}>
            <circle cx={x} cy={y(h)} r="5" fill="#ef4444" />
            <rect x={x - 10} y={y(h) - 28} width="20" height="18" rx="4" fill="#dc2626" />
            <text x={x} y={y(h) - 15} fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">{n}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Daraja to‘ri (2.2) */
export function WorldGrid({ points, small, labels = true, onPick, marker }: { points: [string, number, number][]; small?: boolean; labels?: boolean; onPick?: (lat: number, lon: number) => void; marker?: [number, number] | null }) {
  const W = 600, H = 320, px = (lon: number) => 40 + ((lon + 180) / 360) * (W - 60), py = (lat: number) => 20 + ((90 - lat) / 180) * (H - 50);
  const lons = [-180, -120, -60, 0, 60, 120, 180], lats = [90, 60, 30, 0, -30, -60, -90];
  const lonLab = (l: number) => (l === 0 ? '0°' : Math.abs(l) === 180 ? '180°' : `${Math.abs(l)}°${l < 0 ? 'g‘' : 'sh'}`);
  const latLab = (l: number) => (l === 0 ? '0°' : `${Math.abs(l)}°${l < 0 ? 'j' : 'sh'}`);
  const click = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onPick) return;
    const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W, yv = ((e.clientY - r.top) / r.height) * H;
    const lon = ((x - 40) / (W - 60)) * 360 - 180, lat = 90 - ((yv - 20) / (H - 50)) * 180;
    if (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) onPick(lat, lon);
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`mx-auto w-full ${small ? 'max-w-md' : 'max-w-2xl'} ${onPick ? 'cursor-crosshair' : ''}`} onClick={click} role="img" aria-label="Daraja to‘ri">
      <rect x={px(-180)} y={py(90)} width={px(180) - px(-180)} height={py(-90) - py(90)} fill="#eff8ff" stroke="#94a3b8" className="dark:fill-slate-900" />
      {lons.map((l) => <g key={l}><line x1={px(l)} x2={px(l)} y1={py(90)} y2={py(-90)} stroke={l === 0 ? '#2563eb' : '#94a3b8'} strokeWidth={l === 0 ? 2.5 : 1} />{labels && <text x={px(l)} y={H - 10} fontSize="11" textAnchor="middle" fill="currentColor">{lonLab(l)}</text>}</g>)}
      {lats.map((l) => <g key={l}><line x1={px(-180)} x2={px(180)} y1={py(l)} y2={py(l)} stroke={l === 0 ? '#dc2626' : '#94a3b8'} strokeWidth={l === 0 ? 2.5 : 1} />{labels && <text x={34} y={py(l) + 4} fontSize="11" textAnchor="end" fill="currentColor">{latLab(l)}</text>}</g>)}
      {!labels && <><text x={px(0) + 4} y={py(90) + 14} fontSize="11" fill="#2563eb">Bosh meridian</text><text x={px(-180) + 4} y={py(0) - 4} fontSize="11" fill="#dc2626">ekvator</text><text x={px(-90)} y={py(45)} fontSize="12" fill="#64748b" textAnchor="middle">I</text><text x={px(90)} y={py(45)} fontSize="12" fill="#64748b" textAnchor="middle">II</text><text x={px(-90)} y={py(-45)} fontSize="12" fill="#64748b" textAnchor="middle">III</text><text x={px(90)} y={py(-45)} fontSize="12" fill="#64748b" textAnchor="middle">IV</text></>}
      {points.map(([n, lat, lon]) => (
        <g key={n}>
          <circle cx={px(lon)} cy={py(lat)} r="6" fill="#f59e0b" stroke="#0b1f3a" strokeWidth="1.5" />
          <text x={px(lon) + 9} y={py(lat) - 7} fontSize="13" fontWeight="800" fill="currentColor">{n}</text>
        </g>
      ))}
      {marker && <g><circle cx={px(marker[1])} cy={py(marker[0])} r="7" fill="none" stroke="#10b981" strokeWidth="3" /><circle cx={px(marker[1])} cy={py(marker[0])} r="2.5" fill="#10b981" /></g>}
    </svg>
  );
}

/* Orolcha (2.3): 1 cm = 40 birlik; A→B 4 cm, B→C 3 cm, A→C 5 cm; chiziqli masshtab 1 cm da 2 km */
const CM = 40;
function Island23() {
  const A: [number, number] = [90, 230], B: [number, number] = [90 + 4 * CM, 230], C: [number, number] = [90 + 4 * CM, 230 - 3 * CM];
  const [p, setP] = useState<[number, number][]>([]);
  const ref = useRef<SVGSVGElement>(null);
  const click = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const pt: [number, number] = [((e.clientX - r.left) / r.width) * 420, ((e.clientY - r.top) / r.height) * 300];
    // nuqtalarga yaqin bo‘lsa — yopishtirish
    const snap = [A, B, C].find((q) => Math.hypot(q[0] - pt[0], q[1] - pt[1]) < 14);
    setP((old) => (old.length >= 2 ? [snap ?? pt] : [...old, snap ?? pt]));
  };
  const len = p.length === 2 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / CM : null;
  return (
    <div>
      <svg ref={ref} viewBox="0 0 420 300" className="mx-auto w-full max-w-lg cursor-crosshair rounded-xl bg-sky-100 dark:bg-sky-950" onClick={click} role="img" aria-label="Orolcha xaritasi">
        <path d="M60 260 C 30 200, 50 120, 110 90 C 170 50, 250 40, 300 80 C 340 110, 330 170, 300 210 C 280 250, 240 270, 180 272 C 130 275, 80 280, 60 260Z" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
        {[[A, 'A'], [B, 'B'], [C, 'C']].map(([q, n]: any) => (
          <g key={n}><circle cx={q[0]} cy={q[1]} r="6" fill="#dc2626" /><text x={q[0] - 16} y={q[1] - 8} fontSize="15" fontWeight="800" fill="#0b1f3a">{n}</text></g>
        ))}
        <g transform="translate(380,40)"><path d="M0 -22 L7 0 L0 -5 L-7 0Z" fill="#0b1f3a" /><text x="0" y="14" fontSize="12" textAnchor="middle" fontWeight="700" fill="#0b1f3a">Sh</text></g>
        <g transform="translate(250,285)">
          {[0, 1, 2].map((i) => <rect key={i} x={i * CM} y={-8} width={CM} height={6} fill={i % 2 ? '#fff' : '#0b1f3a'} stroke="#0b1f3a" />)}
          {[0, 2, 4, 6].map((k, i) => <text key={k} x={i * CM} y={-12} fontSize="10" textAnchor="middle" fill="#0b1f3a">{k}</text>)}
          <text x={3 * CM + 6} y={-2} fontSize="10" fill="#0b1f3a">km</text>
        </g>
        {p.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="4" fill="#2563eb" />)}
        {p.length === 2 && <line x1={p[0][0]} y1={p[0][1]} x2={p[1][0]} y2={p[1][1]} stroke="#2563eb" strokeWidth="3" strokeDasharray="6 4" />}
      </svg>
      <p className="mt-2 text-center text-sm">
        📏 <b>Chizg‘ich:</b> xaritada ikki nuqtani bosing (A, B, C ga yaqin bosilsa — o‘sha nuqtaga yopishadi).{' '}
        {len != null ? <b className="text-ocean-700 dark:text-ocean-300">Uzunlik: {len.toFixed(1)} cm (xarita santimetri)</b> : <span className="text-slate-500">Chiziqli masshtabdagi bitta bo‘lak = 1 cm.</span>}
      </p>
    </div>
  );
}

/* To‘r bo‘laklari (2.4) */
function Fragments24() {
  const Frag = ({ lats, lons, label, pt }: { lats: number[]; lons: number[]; label: string; pt: [number, number] }) => (
    <figure className="text-center">
      <svg viewBox="0 0 220 200" className="w-56">
        {[0, 1, 2].map((i) => <line key={'h' + i} x1="40" x2="200" y1={30 + i * 60} y2={30 + i * 60} stroke="#64748b" />)}
        {[0, 1, 2].map((i) => <line key={'v' + i} x1={50 + i * 70} x2={50 + i * 70} y1="20" y2="160" stroke="#64748b" />)}
        {lats.map((l, i) => <text key={l} x="34" y={34 + i * 60} fontSize="12" textAnchor="end" fill="currentColor">{l}°</text>)}
        {lons.map((l, i) => <text key={l} x={50 + i * 70} y="182" fontSize="12" textAnchor="middle" fill="currentColor">{l}°</text>)}
        <circle cx={50 + pt[1] * 70} cy={30 + pt[0] * 60} r="7" fill="#f59e0b" stroke="#0b1f3a" strokeWidth="1.5" />
        <text x={60 + pt[1] * 70} y={22 + pt[0] * 60} fontSize="14" fontWeight="800" fill="currentColor">{label}</text>
      </svg>
      <figcaption className="text-sm font-semibold">{label === 'P' ? '1-bo‘lak' : '2-bo‘lak'}</figcaption>
    </figure>
  );
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <Frag lats={[30, 20, 10]} lons={[50, 60, 70]} label="P" pt={[1, 2]} />
      <Frag lats={[30, 40, 50]} lons={[120, 110, 100]} label="Q" pt={[1, 1]} />
    </div>
  );
}

/* Chizish maydoni (2.1-topshiriq 3) */
function DrawPad({ value, onChange, disabled }: { value?: string; onChange: (d: string) => void; disabled?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [color, setColor] = useState('#0b1f3a');
  const [size, setSize] = useState(3);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')!;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = '#e2e8f0';
    for (let x = 0; x < c.width; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, c.height); ctx.stroke(); }
    for (let y = 0; y < c.height; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
    if (value) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0); img.src = value; }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pos = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 600, ((e.clientY - r.top) / r.height) * 360]; };
  const down = (e: React.PointerEvent) => { if (disabled) return; drawing.current = true; const ctx = ref.current!.getContext('2d')!; const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); (e.target as Element).setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent) => { if (!drawing.current) return; const ctx = ref.current!.getContext('2d')!; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.strokeStyle = color; ctx.lineWidth = color === '#ffffff' ? 18 : size; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const up = () => { if (!drawing.current) return; drawing.current = false; onChange(ref.current!.toDataURL('image/jpeg', 0.6)); };
  const clear = () => { const c = ref.current!, ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); onChange(''); };
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">Xarita maydoni ↑ Sh</span>
        {['#0b1f3a', '#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#ffffff'].map((c) => (
          <button key={c} type="button" onClick={() => setColor(c)} aria-label={c === '#ffffff' ? 'O‘chirg‘ich' : 'rang'} className={`h-7 w-7 rounded-full border-2 ${color === c ? 'ring-2 ring-ocean-500' : ''}`} style={{ background: c }}>{c === '#ffffff' ? '⌫' : ''}</button>
        ))}
        <input type="range" min={2} max={10} value={size} onChange={(e) => setSize(+e.target.value)} aria-label="Qalam qalinligi" />
        <button type="button" className="btn-ghost !py-1" onClick={clear} disabled={disabled}>Tozalash</button>
      </div>
      <canvas ref={ref} width={600} height={360} className="w-full max-w-2xl touch-none rounded-xl border border-dashed border-slate-400" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} />
    </div>
  );
}
