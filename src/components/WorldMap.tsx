import { useMemo, useRef, useState, type ReactNode } from 'react';
import { geoEquirectangular, geoPath, geoGraticule } from 'd3-geo';
import { useCountries, useLand } from './geo';

export type Marker = { lat: number; lon: number; label?: string; color?: string };

const W = 960, H = 480;

/** Interaktiv dunyo xaritasi: kattalashtirish, surish, bosib koordinata olish */
export default function WorldMap({ onPick, markers = [], lines = [], showGrid = true, gridStep = 30, showLines = true, countries = false, children, height, initial, rotate = 0 }: {
  rotate?: number; // markaziy meridianni siljitish (masalan, Yevrosiyo uchun −30)
  initial?: { x: number; y: number; k: number };
  onPick?: (lat: number, lon: number) => void;
  markers?: Marker[];
  lines?: [number, number][][]; // [lon,lat] ketma-ketligi
  showGrid?: boolean;
  gridStep?: number;
  showLines?: boolean;
  countries?: boolean;
  children?: ReactNode;
  height?: number;
}) {
  const land = useLand();
  const cs = useCountries();
  const proj = useMemo(() => geoEquirectangular().rotate([rotate, 0]).scale(W / (2 * Math.PI)).translate([W / 2, H / 2]), [rotate]);
  const path = useMemo(() => geoPath(proj), [proj]);
  const grat = useMemo(() => geoGraticule().step([gridStep, gridStep])(), [gridStep]);
  const [view, setView] = useState(initial ?? { x: 0, y: 0, k: 1 });
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);
  const [hover, setHover] = useState<[number, number] | null>(null);

  const toMap = (cx: number, cy: number) => {
    const r = svg.current!.getBoundingClientRect();
    const sx = ((cx - r.left) / r.width) * W, sy = ((cy - r.top) / r.height) * H;
    return [view.x + sx / view.k, view.y + sy / view.k] as [number, number];
  };
  const zoom = (f: number, cx = W / 2, cy = H / 2) => setView((v) => {
    const k = Math.max(1, Math.min(12, v.k * f));
    const mx = v.x + cx / v.k, my = v.y + cy / v.k;
    let x = mx - cx / k, y = my - cy / k;
    x = Math.max(0, Math.min(W - W / k, x)); y = Math.max(0, Math.min(H - H / k, y));
    return { x, y, k };
  });

  const onWheel = (e: React.WheelEvent) => {
    const r = svg.current!.getBoundingClientRect();
    zoom(e.deltaY < 0 ? 1.25 : 0.8, ((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H);
  };
  const down = (e: React.PointerEvent) => { drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false }; };
  const move = (e: React.PointerEvent) => {
    const [mx, my] = toMap(e.clientX, e.clientY);
    const ll = proj.invert!([mx, my]);
    if (ll) setHover([ll[1], ll[0]]);
    const d = drag.current;
    if (!d) return;
    const r = svg.current!.getBoundingClientRect();
    const dx = ((e.clientX - d.x) / r.width) * W / view.k, dy = ((e.clientY - d.y) / r.height) * H / view.k;
    if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 5) d.moved = true;
    if (d.moved && view.k > 1) setView((v) => ({ ...v, x: Math.max(0, Math.min(W - W / v.k, d.vx - dx)), y: Math.max(0, Math.min(H - H / v.k, d.vy - dy)) }));
  };
  const up = (e: React.PointerEvent) => {
    const d = drag.current; drag.current = null;
    if (d && !d.moved && onPick) {
      const [mx, my] = toMap(e.clientX, e.clientY);
      const ll = proj.invert!([mx, my]);
      if (ll && Math.abs(ll[1]) <= 90) onPick(ll[1], ll[0]);
    }
  };

  const p = (lat: number, lon: number) => proj([lon, lat])!;
  const sw = 1 / view.k;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-sky-200 dark:border-slate-700 dark:bg-sky-950" style={height ? { height } : undefined}>
      <svg ref={svg} viewBox={`${view.x} ${view.y} ${W / view.k} ${H / view.k}`} className={`block h-full w-full touch-none select-none ${onPick ? 'cursor-crosshair' : 'cursor-grab'}`}
        onWheel={onWheel} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={() => { drag.current = null; setHover(null); }} role="img" aria-label="Dunyo xaritasi">
        <rect x="0" y="0" width={W} height={H} fill="#bae6fd" className="dark:fill-[#0c3352]" />
        {countries && cs ? cs.features.map((f, i) => <path key={i} d={path(f) ?? ''} fill="#86efac" stroke="#15803d" strokeWidth={0.4 * sw} />)
          : land && <path d={path(land) ?? ''} fill="#86efac" stroke="#15803d" strokeWidth={0.6 * sw} />}
        {showGrid && <path d={path(grat) ?? ''} fill="none" stroke="#0b1f3a" strokeOpacity={0.22} strokeWidth={0.7 * sw} />}
        {showLines && <>
          <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#dc2626" strokeWidth={2 * sw} />
          <line x1={W / 2} x2={W / 2} y1={0} y2={H} stroke="#2563eb" strokeWidth={2 * sw} />
        </>}
        {lines.map((l, i) => <path key={i} d={path({ type: 'LineString', coordinates: l }) ?? ''} fill="none" stroke="#7c3aed" strokeWidth={2.5 * sw} strokeDasharray={`${6 * sw} ${4 * sw}`} />)}
        {markers.map((m, i) => { const [x, y] = p(m.lat, m.lon); return (
          <g key={i}>
            <circle cx={x} cy={y} r={6 * sw} fill={m.color ?? '#f59e0b'} stroke="#0b1f3a" strokeWidth={1.5 * sw} />
            {m.label && <text x={x + 8 * sw} y={y - 6 * sw} fontSize={13 * sw} fontWeight={700} fill="#0b1f3a" stroke="#fff" strokeWidth={3 * sw} paintOrder="stroke">{m.label}</text>}
          </g>
        ); })}
        {children}
      </svg>
      <div className="absolute right-2 top-2 flex flex-col gap-1">
        <button className="grid h-9 w-9 place-items-center rounded-lg bg-white text-lg font-bold shadow dark:bg-slate-800" onClick={() => zoom(1.5)} aria-label="Kattalashtirish">＋</button>
        <button className="grid h-9 w-9 place-items-center rounded-lg bg-white text-lg font-bold shadow dark:bg-slate-800" onClick={() => zoom(1 / 1.5)} aria-label="Kichraytirish">－</button>
        <button className="grid h-9 w-9 place-items-center rounded-lg bg-white text-xs font-bold shadow dark:bg-slate-800" onClick={() => setView(initial ?? { x: 0, y: 0, k: 1 })} aria-label="Asl holat">⟲</button>
      </div>
      {hover && (
        <div className="pointer-events-none absolute bottom-2 left-2 rounded-lg bg-white/90 px-2 py-1 font-mono text-xs font-semibold shadow dark:bg-slate-900/90">
          {Math.round(Math.abs(hover[0]))}° {hover[0] >= 0 ? 'sh.k.' : 'j.k.'}, {Math.round(Math.abs(hover[1]))}° {hover[1] >= 0 ? 'sh.u.' : 'g‘.u.'}
        </div>
      )}
    </div>
  );
}
