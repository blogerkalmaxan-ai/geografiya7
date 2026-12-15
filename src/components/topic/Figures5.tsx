/* V bob (Afrika, Atlantika, Hind okeani) sxemalari: kitobdagi chizmalar qiymatlari asosida qayta chizilgan */
import { useMemo } from 'react';
import { geoAzimuthalEquidistant, geoGraticule, geoPath } from 'd3-geo';
import WorldMap, { type Marker } from '../WorldMap';
import { useLand } from '../geo';

const MONTHS = ['Y', 'F', 'M', 'A', 'M', 'I', 'I', 'A', 'S', 'O', 'N', 'D'];

/* Iqlim diagrammasi: ustun — yog‘in (0–400 mm), chiziq — harorat (0–40 °C) */
export function ClimateDiagram({ label, t, p, total }: { label: string; t: number[]; p: number[]; total: number }) {
  const L = 26, T = 8, W = 180, H = 100, cw = W / 12;
  const yT = (v: number) => T + H - (Math.max(0, v) / 40) * H, yP = (v: number) => T + H - (v / 400) * H;
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 220 135" className="w-full" role="img" aria-label={`Iqlim diagrammasi ${label}`}>
        {[0, 20, 40].map((v) => <g key={v}><line x1={L} x2={L + W} y1={yT(v)} y2={yT(v)} stroke="#e2e8f0" /><text x={L - 4} y={yT(v) + 3} fontSize="8" textAnchor="end" fill="#dc2626">{v}</text></g>)}
        {p.map((v, i) => v > 0 && <rect key={i} x={L + i * cw + 2} y={yP(v)} width={cw - 4} height={T + H - yP(v)} fill="#60a5fa" />)}
        <polyline points={t.map((v, i) => `${L + i * cw + cw / 2},${yT(v)}`).join(' ')} fill="none" stroke="#dc2626" strokeWidth="2" />
        {t.map((v, i) => <circle key={i} cx={L + i * cw + cw / 2} cy={yT(v)} r="1.8" fill="#dc2626" />)}
        {MONTHS.map((m, i) => <text key={i} x={L + i * cw + cw / 2} y={T + H + 10} fontSize="7.5" textAnchor="middle" fill="#475569">{m}</text>)}
        <line x1={L} x2={L + W} y1={T + H} y2={T + H} stroke="#475569" />
      </svg>
      <figcaption className="text-center text-sm"><b className="font-display text-base">{label}</b> · yillik yog‘in: <b>{total.toLocaleString('ru-RU')} mm</b></figcaption>
    </figure>
  );
}
const Legend = () => <p className="mt-1 text-xs text-slate-500"><span className="font-bold text-red-600">chiziq</span> — harorat, °C (0–40) · <span className="font-bold text-blue-600">ustun</span> — yog‘in, mm (0–400)</p>;

export function Climate53() {
  const D = [
    { label: 'a', t: [26.4, 26.4, 26.4, 26.4, 26.4, 25.3, 24.4, 24.4, 25.3, 25.3, 25.3, 25.3], p: [95, 115, 170, 185, 165, 115, 120, 165, 180, 220, 190, 120], total: 1840 },
    { label: 'b', t: [16.4, 18.4, 22.4, 27.5, 31.5, 33.3, 34.4, 33.3, 31.5, 28.4, 22.4, 17.3], p: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], total: 2 },
    { label: 'd', t: [22.4, 25.3, 28.4, 31.5, 30.4, 28.4, 26.4, 25.3, 26.4, 27.5, 25.3, 23.3], p: [0, 0, 0, 10, 60, 110, 200, 270, 120, 15, 0, 0], total: 787 },
    { label: 'e', t: [12.4, 13.5, 14.4, 16.4, 19.5, 23.3, 26.4, 26.4, 24.4, 20.4, 16.4, 13.5], p: [90, 80, 70, 60, 40, 10, 0, 5, 30, 75, 95, 110], total: 667 },
  ];
  return <div><div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{D.map((d) => <ClimateDiagram key={d.label} {...d} />)}</div><Legend /></div>;
}

export function Climate511() {
  const D = [
    { label: 'a', t: [21.2, 21.2, 20.3, 18.3, 16.3, 14.3, 13.4, 14.3, 15.4, 17.2, 19.4, 20.3], p: [15, 15, 20, 45, 80, 95, 90, 75, 45, 30, 15, 15], total: 540 },
    { label: 'b', t: [26.3, 26.3, 27.4, 27.4, 26.3, 24.3, 23.2, 24.3, 26.3, 26.3, 26.3, 26.3], p: [140, 150, 200, 220, 140, 10, 5, 5, 40, 120, 220, 150], total: 1400 },
  ];
  return <div><div className="grid max-w-xl grid-cols-2 gap-2">{D.map((d) => <ClimateDiagram key={d.label} {...d} />)}</div><Legend /></div>;
}

/* 5.5 — Qohira va Vindxuk harorat grafigi */
export function Temps55() {
  const C = [14.1, 15.1, 18.2, 21.2, 25.1, 27.2, 28.2, 28.2, 26.1, 24.1, 19.2, 15.1];
  const V = [24.1, 23.1, 22.2, 20.2, 17.1, 14.1, 14.1, 17.1, 20.2, 23.1, 24.1, 25.1];
  const MN = ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'];
  const L = 34, T = 10, W = 480, H = 180, x = (i: number) => L + 20 + i * ((W - 40) / 11), y = (v: number) => T + H - ((v - 10) / 20) * H;
  const line = (d: number[], c: string) => <g><polyline points={d.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={c} strokeWidth="2.5" />{d.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={c} />)}</g>;
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 530 220" className="w-full" role="img" aria-label="Qohira va Vindxuk oylik o‘rtacha harorati">
        {[10, 15, 20, 25, 30].map((v) => <g key={v}><line x1={L} x2={L + W} y1={y(v)} y2={y(v)} stroke="#e2e8f0" /><text x={L - 5} y={y(v) + 3} fontSize="10" textAnchor="end" fill="#475569">{v}</text></g>)}
        {MN.map((m, i) => <text key={m} x={x(i)} y={T + H + 14} fontSize="9.5" textAnchor="middle" fill="#475569">{m}</text>)}
        {line(C, '#dc2626')}{line(V, '#2563eb')}
      </svg>
      <figcaption className="flex flex-wrap justify-center gap-4 text-sm"><span><b className="text-red-600">●</b> Qohira, 30° sh.k.</span><span><b className="text-blue-600">●</b> Vindxuk, 22° j.k.</span><span className="text-slate-500">harorat, °C</span></figcaption>
    </figure>
  );
}

/* 5.4 — Chad ko‘li chuqurligi (soddalashtirilgan) */
export function Chad54() {
  const D: [number, number][] = [[-10000, 55], [-8000, 45], [-6000, 50], [-4000, 30], [-2000, 18], [0, 8], [1000, 4], [2000, 4]];
  const L = 40, T = 10, W = 440, H = 150, x = (yr: number) => L + ((yr + 10000) / 12000) * W, y = (m: number) => T + H - (m / 60) * H;
  const pts = D.map(([a, b]) => `${x(a)},${y(b)}`).join(' ');
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 500 200" className="w-full max-w-xl" role="img" aria-label="Chad ko‘li chuqurligining o‘zgarishi">
        {[0, 20, 40, 60].map((v) => <g key={v}><line x1={L} x2={L + W} y1={y(v)} y2={y(v)} stroke="#e2e8f0" /><text x={L - 5} y={y(v) + 3} fontSize="10" textAnchor="end" fill="#475569">{v}</text></g>)}
        <polygon points={`${x(-10000)},${y(0)} ${pts} ${x(2000)},${y(0)}`} fill="#bfdbfe" />
        <polyline points={pts} fill="none" stroke="#2563eb" strokeWidth="2.5" />
        {[[-10000, 'mil. av. 10 000'], [-6000, '6 000'], [-2000, '2 000'], [1000, 'milodiy 1 000']].map(([a, l]) => <text key={a} x={x(a as number)} y={T + H + 14} fontSize="9.5" textAnchor="middle" fill="#475569">{l}</text>)}
        <text x="12" y={T + H / 2} fontSize="9" fill="#475569" transform={`rotate(-90 12 ${T + H / 2})`} textAnchor="middle">chuqurlik, m</text>
      </svg>
      <figcaption className="text-center text-xs text-slate-500">Chad ko‘li chuqurligining o‘zgarishi (soddalashtirilgan)</figcaption>
    </figure>
  );
}

/* 5.6 — tabiat zonalari sxemasi (ekvatordan ikki tomonga) */
export function Zones56() {
  const Z = [['5', '#a3a3a3'], ['4', '#fde68a'], ['3', '#bef264'], ['2', '#4ade80'], ['1', '#15803d'], ['2', '#4ade80'], ['3', '#bef264'], ['4', '#fde68a'], ['5', '#a3a3a3']];
  return (
    <div className="mx-auto max-w-md">
      <svg viewBox="0 0 300 270" className="w-full" role="img" aria-label="Afrika tabiat zonalari sxemasi">
        <defs><clipPath id="afr"><path d="M60 20 L200 15 L230 30 L245 75 L280 100 L255 130 L232 165 L222 200 L182 245 L157 258 L142 245 L128 200 L118 160 L102 142 L70 136 L36 120 L20 85 L35 45Z" /></clipPath></defs>
        <g clipPath="url(#afr)">{Z.map(([, c], i) => <rect key={i} x="0" y={i * 30} width="300" height="30" fill={c} />)}</g>
        <path d="M60 20 L200 15 L230 30 L245 75 L280 100 L255 130 L232 165 L222 200 L182 245 L157 258 L142 245 L128 200 L118 160 L102 142 L70 136 L36 120 L20 85 L35 45Z" fill="none" stroke="#0b1f3a" strokeWidth="2" />
        <line x1="0" x2="300" y1="135" y2="135" stroke="#dc2626" strokeDasharray="5 4" /><text x="292" y="131" fontSize="10" textAnchor="end" fill="#dc2626" fontWeight="700">0° ekvator</text>
        {Z.map(([n], i) => { const xs = [130, 140, 150, 160, 175, 180, 175, 170, 160]; return <g key={i}><circle cx={xs[i]} cy={i * 30 + 15} r="10" fill="#fff" stroke="#0b1f3a" /><text x={xs[i]} y={i * 30 + 19} fontSize="11" fontWeight="800" textAnchor="middle">{n}</text></g>; })}
      </svg>
      <p className="text-center text-xs text-slate-500">Sxema soddalashtirilgan: zonalar kenglik bo‘ylab joylashgan</p>
    </div>
  );
}

/* Xaritalar */
const AFRICA = { x: 330, y: 125, k: 2.3 };
const mk = (l: string, lat: number, lon: number, color = '#dc2626'): Marker => ({ label: l, lat, lon, color });
const MapBox = ({ m, initial, note, rotate = 0 }: { m: Marker[]; initial?: { x: number; y: number; k: number }; note?: string; rotate?: number }) => (
  <div className="space-y-1"><WorldMap markers={m} showLines={false} gridStep={15} initial={initial} rotate={rotate} /><p className="text-xs text-slate-500">{note ?? 'Xaritani surib va kattalashtirib ko‘ring. ⟲ — asl holat.'}</p></div>
);

export const Corners51 = () => <MapBox initial={AFRICA} m={[mk('A', 37.3, 9.8), mk('B', -34.8, 20), mk('D', 14.7, -17.5), mk('E', 10.4, 51.4)]} note="Daraja to‘ri 15° oraliqda. Xaritani kattalashtirib, koordinatalarni aniqlang; sichqonchani olib borsangiz, nuqta koordinatasi ko‘rinadi." />;
export const Relief52 = () => <MapBox initial={AFRICA} m={[mk('1', 31.1, -7.9, '#a16207'), mk('2', 23.3, 5.5, '#a16207'), mk('3', -1, 20, '#15803d'), mk('4', 11.5, 38.5, '#a16207'), mk('5', 1, 33, '#a16207'), mk('6', -23, 22, '#15803d'), mk('7', -29.5, 29.3, '#a16207'), mk('8', -3.1, 37.4, '#dc2626')]} />;
export const Rivers54 = () => <MapBox initial={AFRICA} m={[mk('1', 24, 32.8, '#2563eb'), mk('2', -1, 18, '#2563eb'), mk('3', 16, -1, '#2563eb'), mk('4', -16, 30, '#2563eb'), mk('5', -28.5, 18, '#2563eb'), mk('6', -1, 33, '#0891b2'), mk('7', -6, 29.6, '#0891b2'), mk('8', 13, 14.5, '#0891b2')]} note="Ko‘k doiralar — daryolar (1–5), havorang — ko‘llar (6–8)." />;
export const Objects55 = () => <MapBox initial={AFRICA} m={[mk('1', -19, 46.5), mk('2', 2, 3), mk('3', 35, 18), mk('4', 20, 38.5), mk('5', -24, 15), mk('6', 8, 47), mk('7', 31.5, -6), mk('8', -29.5, 29.3)]} />;
export const Parks57 = () => <MapBox initial={AFRICA} m={[mk('A', -2.3, 34.8, '#15803d'), mk('B', -3.2, 35.6, '#15803d'), mk('D', -18.8, 16, '#15803d'), mk('E', -24, 31.5, '#15803d'), mk('F', -0.9, 29.5, '#15803d')]} note="A va B bir-biriga juda yaqin — xaritani kattalashtiring." />;
export const Atlantic58 = () => <MapBox initial={{ x: 200, y: 60, k: 1.6 }} m={[mk('1', 25, -90), mk('2', 15, -75), mk('3', 28, -58), mk('4', 35, 18), mk('5', 65, -18), mk('6', 2, 3), mk('7', 19.7, -66), mk('8', -51.7, -59.5)]} />;
export const Indian59 = () => <MapBox initial={{ x: 440, y: 120, k: 2 }} m={[mk('1', 20, 38.5), mk('2', 27, 51), mk('3', 15, 63), mk('4', 15, 88), mk('5', -19, 46.5), mk('6', 7.8, 80.7), mk('7', -10.5, 110), mk('8', -18, 41)]} />;
export const TwoOcean510 = () => <MapBox initial={{ x: 240, y: 80, k: 1.6 }} m={[mk('A', 28, -58), mk('B', 2, 3), mk('D', 15, 63), mk('E', 38, -68), mk('F', 15, 88), mk('G', 30.5, 32.3), mk('H', -34.8, 20)]} />;

/* ───── Avstraliya va Tinch okean ───── */
const AUS = { x: 680, y: 220, k: 3.2 };
export const Australia512 = () => <MapBox initial={AUS} m={[mk('A', -10.7, 142.5), mk('B', -39.1, 146.4), mk('D', -26.15, 113.15), mk('E', -28.64, 153.64), mk('1', -36.46, 148.26, '#a16207'), mk('2', -28.4, 137.3, '#2563eb'), mk('3', -23.7, 133.5, '#a16207'), mk('4', -24.5, 123.5, '#ca8a04'), mk('5', -31, 144, '#2563eb')]} note="Qizil harflar — chekka nuqtalar, raqamlar — relyef va suv obyektlari." />;
export function Climate513() {
  const D = [
    { label: 'a', t: [29.3, 28.4, 28.4, 28.4, 27.5, 25.3, 25.3, 26.4, 28.4, 29.3, 29.3, 29.3], p: [400, 370, 320, 100, 20, 0, 0, 5, 15, 70, 140, 250], total: 1710 },
    { label: 'b', t: [29.3, 28.4, 25.3, 20.4, 15.5, 12.4, 12.4, 14.4, 18.4, 23.3, 26.4, 28.4], p: [40, 45, 35, 15, 15, 15, 10, 10, 10, 20, 30, 40], total: 285 },
    { label: 'd', t: [24.4, 24.4, 22.4, 19.5, 16.4, 14.4, 13.5, 13.5, 15.5, 17.3, 20.4, 22.4], p: [15, 10, 20, 40, 120, 180, 170, 135, 80, 55, 20, 10], total: 855 },
    { label: 'e', t: [17.3, 17.3, 15.5, 13.5, 10.4, 8.4, 8.4, 9.5, 11.3, 12.4, 14.4, 16.4], p: [45, 40, 45, 50, 45, 55, 55, 50, 50, 60, 55, 55], total: 605 },
  ];
  return (
    <div className="space-y-2">
      <MapBox initial={AUS} m={[mk('1', -12.46, 130.84, '#7c3aed'), mk('2', -23.7, 133.88, '#7c3aed'), mk('3', -31.95, 115.86, '#7c3aed'), mk('4', -42.88, 147.33, '#7c3aed')]} note="1–4 — shaharlar. Shahar nomini kitob yoki atlasdan aniqlang." />
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{D.map((d) => <ClimateDiagram key={d.label} {...d} />)}</div><Legend />
    </div>
  );
}
export const Parks514 = () => <MapBox initial={AUS} m={[mk('A', -12.8, 132.4, '#15803d'), mk('B', -18, 147.5, '#15803d'), mk('D', -25.3, 131, '#15803d'), mk('E', -36.4, 148.3, '#15803d'), mk('F', -42.5, 146, '#15803d')]} />;
export const Pacific516 = () => <MapBox m={[mk('1', 58, -178), mk('2', 55, 150), mk('3', 40, 135), mk('4', 11.35, 142.2), mk('5', 20.5, -157), mk('6', 27, -111), mk('7', -15, -78), mk('8', 9.1, -79.7)]} note="Tinch okean xaritaning ikki chetida: chap va o‘ng tomoni bir okean. Kattalashtirib ko‘ring." />;
export const Oceania517 = () => <MapBox m={[mk('1', -5, 141), mk('2', -41, 174), mk('3', 20.5, -157), mk('4', -27.1, -109.4), mk('5', -17.8, 178), mk('6', -21.3, 165.5), mk('7', -17.6, -149.4), mk('8', 7.1, 171.2)]} note="Okeaniya xaritaning o‘ng va chap chetida joylashgan. Kattalashtirib ko‘ring." />;
export const KonTiki518 = () => (
  <div className="space-y-1"><WorldMap markers={[mk('A', -12.05, -77.15), mk('B', -16, -142)]} lines={[[[-77.15, -12.05], [-95, -11], [-115, -13], [-142, -16]]]} showLines={false} gridStep={15} initial={{ x: 28, y: 197, k: 3 }} /><p className="text-xs text-slate-500">Punktir chiziq — «Kon-Tiki» sali yo‘li (1947).</p></div>
);

/* ───── Antarktida va Janubiy Amerika ───── */
export function Polar519() {
  const land = useLand();
  const proj = useMemo(() => geoAzimuthalEquidistant().rotate([0, 90]).scale(390).translate([250, 250]).clipAngle(35), []);
  const path = useMemo(() => geoPath(proj), [proj]);
  const P: [string, number, number][] = [['1', -90, 0], ['2', -78.46, 106.84], ['3', -77.53, 167.15], ['4', -66, -64], ['5', -75, -175], ['6', -73, -45], ['7', -66.55, 93]];
  return (
    <figure className="mx-auto max-w-md">
      <svg viewBox="0 0 500 500" className="w-full rounded-full bg-sky-200 dark:bg-sky-900" role="img" aria-label="Antarktida qutbiy xaritasi">
        <path d={path(geoGraticule().step([30, 10])()) ?? ''} fill="none" stroke="#fff" strokeOpacity=".6" />
        {land && <path d={path(land as never) ?? ''} fill="#f8fafc" stroke="#64748b" />}
        {P.map(([n, lat, lon]) => { const xy = proj([lon, lat]); if (!xy) return null; return <g key={n}><circle cx={xy[0]} cy={xy[1]} r="11" fill="#dc2626" stroke="#fff" strokeWidth="2" /><text x={xy[0]} y={xy[1] + 4} fontSize="12" fontWeight="800" textAnchor="middle" fill="#fff">{n}</text></g>; })}
        <text x="250" y="22" fontSize="11" textAnchor="middle" fill="#0b1f3a" fontWeight="700">0°</text><text x="250" y="492" fontSize="11" textAnchor="middle" fill="#0b1f3a" fontWeight="700">180°</text>
        <text x="10" y="254" fontSize="11" fill="#0b1f3a" fontWeight="700">90° g‘.u.</text><text x="490" y="254" fontSize="11" textAnchor="end" fill="#0b1f3a" fontWeight="700">90° sh.u.</text>
      </svg>
      <figcaption className="mt-1 text-center text-xs text-slate-500">Qutbiy xarita: markazda — Janubiy qutb, chiziqlar har 10° kenglikda</figcaption>
    </figure>
  );
}
export function Stations520() {
  const A = [-1.9, -6.8, -10.8, -14.8, -15.9, -15.9, -16.8, -16.8, -16.8, -13.8, -6.8, -1.9];
  const B = [-31.8, -43.9, -57.9, -64.9, -65.9, -64.9, -66.8, -67.8, -65.9, -56.8, -42.8, -31.8];
  const MN = ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'];
  const L = 40, T = 10, W = 470, H = 190, x = (i: number) => L + 20 + i * ((W - 40) / 11), y = (v: number) => T + (-v / 70) * H;
  const line = (d: number[], c: string) => <g><polyline points={d.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={c} strokeWidth="2.5" />{d.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={c} />)}</g>;
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 530 230" className="w-full" role="img" aria-label="Ikki stansiya harorati">
        {[0, -20, -40, -60, -70].map((v) => <g key={v}><line x1={L} x2={L + W} y1={y(v)} y2={y(v)} stroke="#e2e8f0" /><text x={L - 5} y={y(v) + 3} fontSize="10" textAnchor="end" fill="#475569">{v}</text></g>)}
        {MN.map((m, i) => <text key={m} x={x(i)} y={T + H + 14} fontSize="9.5" textAnchor="middle" fill="#475569">{m}</text>)}
        {line(A, '#2563eb')}{line(B, '#1e3a8a')}
      </svg>
      <figcaption className="flex flex-wrap justify-center gap-4 text-sm"><span><b className="text-blue-600">●</b> A stansiya</span><span><b className="text-blue-900 dark:text-blue-300">●</b> B stansiya</span><span className="text-slate-500">o‘rtacha oylik harorat, °C</span></figcaption>
    </figure>
  );
}
const SAM = { x: 125, y: 197, k: 2.4 };
export const SAmerica521 = () => <MapBox initial={SAM} m={[mk('A', 12.46, -71.67), mk('B', -53.9, -71.3), mk('D', -4.68, -81.33), mk('E', -7.15, -34.79), mk('1', -32.65, -70.01, '#a16207'), mk('2', -15.8, -69.4, '#2563eb'), mk('3', 5.97, -62.54, '#2563eb'), mk('4', -24, -69.5, '#ca8a04'), mk('5', -15, -47, '#a16207'), mk('6', -4, -62, '#15803d')]} note="Qizil harflar — chekka nuqtalar, raqamlar — relyef va suv obyektlari." />;
export function Climate522() {
  const D = [
    { label: 'a', t: [26.4, 26.4, 26.4, 26.4, 26.4, 26.4, 27.5, 28.4, 28.4, 28.4, 27.5, 27.5], p: [260, 290, 310, 290, 230, 100, 70, 45, 65, 110, 150, 220], total: 2140 },
    { label: 'b', t: [23.3, 24.4, 23.3, 21.3, 19.5, 17.3, 16.4, 16.4, 16.4, 17.3, 19.5, 21.3], p: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], total: 10 },
    { label: 'd', t: [24.4, 23.3, 21.3, 17.3, 14.4, 11.3, 10.4, 12.4, 14.4, 17.3, 20.4, 23.3], p: [120, 120, 140, 110, 90, 60, 60, 65, 75, 115, 110, 100], total: 1165 },
    { label: 'e', t: [11.3, 11.3, 9.5, 7.5, 4.4, 2.4, 2.4, 3.3, 5.3, 7.5, 9.5, 10.4], p: [35, 30, 45, 45, 45, 35, 35, 35, 30, 25, 30, 35], total: 425 },
  ];
  return (
    <div className="space-y-2">
      <MapBox initial={SAM} m={[mk('1', -3.1, -60, '#7c3aed'), mk('2', -12.05, -77.04, '#7c3aed'), mk('3', -34.6, -58.4, '#7c3aed'), mk('4', -53.16, -70.9, '#7c3aed')]} note="1–4 — shaharlar. Shahar nomini kitob yoki atlasdan aniqlang." />
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{D.map((d) => <ClimateDiagram key={d.label} {...d} />)}</div><Legend />
    </div>
  );
}
export const Corners523 = () => <MapBox initial={SAM} m={[mk('A', 12.46, -71.67), mk('B', -53.9, -71.3), mk('D', -4.68, -81.33), mk('E', -7.15, -34.79)]} note="Daraja to‘ri 15° oraliqda. Sichqonchani nuqtaga olib borsangiz, koordinatasi ko‘rinadi." />;
export const Parks525 = () => <MapBox initial={SAM} m={[mk('A', -0.6, -90.5, '#15803d'), mk('B', -1.9, -61.8, '#15803d'), mk('D', -12, -71.5, '#15803d'), mk('E', 5.5, -62, '#15803d'), mk('F', -17.5, -57, '#15803d'), mk('G', -25.7, -54.4, '#15803d')]} />;
export function Andes524() {
  const B: [number, number, string][] = [[200, 260, '#15803d'], [150, 200, '#4ade80'], [110, 150, '#bef264'], [75, 110, '#fde68a'], [40, 75, '#f8fafc']];
  return (
    <div className="mx-auto max-w-md">
      <svg viewBox="0 0 400 270" className="w-full" role="img" aria-label="And tog‘larida balandlik mintaqalari sxemasi">
        <defs><clipPath id="and"><path d="M20 260 L200 40 L380 260Z" /></clipPath></defs>
        <rect width="400" height="270" fill="#e0f2fe" />
        <g clipPath="url(#and)">{B.map(([t, b, c], i) => <rect key={i} x="0" y={t} width="400" height={b - t} fill={c} />)}</g>
        <path d="M20 260 L200 40 L380 260Z" fill="none" stroke="#0b1f3a" strokeWidth="2" />
        {B.map(([t, b], i) => <g key={i}><circle cx={200} cy={(t + b) / 2 + (i === 4 ? 12 : 0)} r="11" fill="#fff" stroke="#0b1f3a" /><text x={200} y={(t + b) / 2 + 4 + (i === 4 ? 12 : 0)} fontSize="12" fontWeight="800" textAnchor="middle">{i + 1}</text></g>)}
        <text x="10" y="266" fontSize="10" fill="#475569">0 m</text>
      </svg>
      <p className="text-center text-xs text-slate-500">Ekvatorga yaqin And tog‘lari (sxematik). 1 — eng pastki mintaqa.</p>
    </div>
  );
}

/* ───── Shimoliy Amerika va Shimoliy Muz okeani ───── */
export function ClimateDiagram2({ label, t, p, total }: { label: string; t: number[]; p: number[]; total: number }) {
  const L = 26, T = 8, W = 180, H = 100, cw = W / 12;
  const yT = (v: number) => T + H / 2 - (v / 60) * H, yP = (v: number) => T + H - (v / 300) * H;
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 220 135" className="w-full" role="img" aria-label={`Iqlim diagrammasi ${label}`}>
        {[20, 0, -20].map((v) => <g key={v}><line x1={L} x2={L + W} y1={yT(v)} y2={yT(v)} stroke={v === 0 ? '#94a3b8' : '#e2e8f0'} /><text x={L - 4} y={yT(v) + 3} fontSize="8" textAnchor="end" fill="#dc2626">{v}</text></g>)}
        {p.map((v, i) => v > 0 && <rect key={i} x={L + i * cw + 2} y={yP(v)} width={cw - 4} height={T + H - yP(v)} fill="#60a5fa" />)}
        <polyline points={t.map((v, i) => `${L + i * cw + cw / 2},${yT(v)}`).join(' ')} fill="none" stroke="#dc2626" strokeWidth="2" />
        {t.map((v, i) => <circle key={i} cx={L + i * cw + cw / 2} cy={yT(v)} r="1.8" fill="#dc2626" />)}
        {MONTHS.map((m, i) => <text key={i} x={L + i * cw + cw / 2} y={T + H + 10} fontSize="7.5" textAnchor="middle" fill="#475569">{m}</text>)}
        <line x1={L} x2={L + W} y1={T + H} y2={T + H} stroke="#475569" />
      </svg>
      <figcaption className="text-center text-sm"><b className="font-display text-base">{label}</b> · yillik yog‘in: <b>{total.toLocaleString('ru-RU')} mm</b></figcaption>
    </figure>
  );
}
const Legend2 = () => <p className="mt-1 text-xs text-slate-500"><span className="font-bold text-red-600">chiziq</span> — harorat, °C (−30…+30) · <span className="font-bold text-blue-600">ustun</span> — yog‘in, mm (0–300)</p>;
const NAM = { x: 10, y: 20, k: 2.25 };
export const NAmerica526 = () => <MapBox initial={NAM} m={[mk('A', 71.97, -94.5), mk('B', 7.2, -80.88), mk('D', 65.6, -168.08), mk('E', 52.22, -55.62), mk('1', 63.07, -151, '#a16207'), mk('2', 36.5, -117, '#a16207'), mk('3', 36.1, -112.1, '#a16207'), mk('4', 35.76, -82.27, '#a16207'), mk('5', 41, -102, '#15803d'), mk('6', 72, -40, '#2563eb')]} note="Qizil harflar — chekka nuqtalar, raqamlar — relyef obyektlari." />;
export function Climate527() {
  const D = [
    { label: 'a', t: [-24.9, -27, -26.1, -18, -6, 2.1, 5.1, 3.9, -0.9, -9, -18, -23.1], p: [5, 5, 5, 5, 5, 10, 25, 25, 15, 10, 5, 5], total: 109 },
    { label: 'b', t: [-15.9, -12.9, -6, 3.9, 12, 17.1, 20.1, 18.9, 12.9, 5.1, -5.1, -12.9], p: [20, 15, 25, 30, 60, 90, 80, 75, 50, 35, 25, 20], total: 525 },
    { label: 'd', t: [3.9, 5.1, 6.9, 9, 12.9, 15, 18, 18, 15, 9.9, 6, 3.9], p: [170, 120, 110, 85, 65, 55, 35, 40, 50, 120, 190, 180], total: 1220 },
    { label: 'e', t: [20.1, 21, 21.9, 24, 26.1, 27.9, 29, 29, 27.9, 26.1, 23.1, 21], p: [50, 55, 65, 80, 150, 240, 150, 220, 240, 180, 85, 55], total: 1570 },
  ];
  return (
    <div className="space-y-2">
      <MapBox initial={NAM} m={[mk('1', 71.29, -156.79, '#7c3aed'), mk('2', 49.9, -97.14, '#7c3aed'), mk('3', 49.28, -123.12, '#7c3aed'), mk('4', 25.76, -80.19, '#7c3aed')]} note="1–4 — shaharlar. Shahar nomini kitob yoki atlasdan aniqlang." />
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{D.map((d) => <ClimateDiagram2 key={d.label} {...d} />)}</div><Legend2 />
    </div>
  );
}
export function Climate532() {
  return (
    <div className="mx-auto max-w-xs">
      <ClimateDiagram2 label="Buyuk ko‘llar yaqinidagi shahar" t={[-6.9, -6, -0.9, 6, 12, 18, 21.9, 21, 15.9, 9, 3, -3.9]} p={[60, 55, 65, 75, 80, 85, 95, 90, 85, 70, 70, 65]} total={895} /><Legend2 />
    </div>
  );
}
export function Transect528() {
  const C = ['#166534', '#a8a29e', '#fde68a', '#bef264', '#86efac', '#4ade80', '#78716c'];
  const X = [40, 110, 190, 280, 370, 430, 500, 560];
  return (
    <div>
      <svg viewBox="0 0 600 190" className="w-full rounded-xl" role="img" aria-label="40° sh.k. bo‘ylab zonalar sxemasi">
        <rect width="600" height="190" fill="#e0f2fe" /><rect x="0" y="120" width="40" height="70" fill="#3b82f6" /><rect x="560" y="120" width="40" height="70" fill="#3b82f6" />
        <path d="M40 120 L80 110 L110 40 L140 70 L165 35 L190 95 L280 100 L370 108 L430 110 L470 80 L500 70 L530 100 L560 120 L560 190 L40 190Z" fill="#c08457" stroke="#5b4636" />
        {C.map((c, i) => <rect key={i} x={X[i]} y="126" width={X[i + 1] - X[i]} height="22" fill={c} stroke="#fff" />)}
        {C.map((_, i) => <g key={'n' + i}><circle cx={(X[i] + X[i + 1]) / 2} cy="137" r="10" fill="#fff" stroke="#0b1f3a" /><text x={(X[i] + X[i + 1]) / 2} y="141" fontSize="11" fontWeight="800" textAnchor="middle">{i + 1}</text></g>)}
        <g fontSize="10" fontWeight="700" fill="#0b1f3a"><text x="20" y="178" textAnchor="middle" fill="#fff">Tinch</text><text x="580" y="178" textAnchor="middle" fill="#fff">Atl.</text></g>
        <text x="300" y="18" fontSize="10.5" textAnchor="middle" fill="#0b1f3a" fontWeight="700">yog‘in: g‘arbda ko‘p → Kordilyera ortida juda kam → sharqqa tomon yana ortadi</text>
      </svg>
      <p className="mt-1 text-xs text-slate-500">40° sh.k. bo‘ylab g‘arbdan sharqqa (sxematik)</p>
    </div>
  );
}
export const Flight529 = () => (
  <div className="space-y-1"><WorldMap markers={[mk('A', 71.97, -94.5), mk('B', 7.2, -80.88)]} lines={[[[-94.5, 71.97], [-90, 50], [-86, 30], [-80.88, 7.2]]]} showLines={false} gridStep={15} initial={NAM} /><p className="text-xs text-slate-500">Punktir chiziq — A (Myorchison burni) dan B (Maryato burni) gacha xayoliy parvoz yo‘li.</p></div>
);
export const Parks530 = () => <MapBox initial={NAM} m={[mk('A', 44.6, -110.5, '#15803d'), mk('B', 36.1, -112.1, '#15803d'), mk('D', 37.85, -119.55, '#15803d'), mk('E', 59.4, -113, '#15803d'), mk('F', 37.19, -86.1, '#15803d'), mk('G', 63.33, -150.5, '#15803d')]} />;
export function Polar531() {
  const land = useLand();
  const proj = useMemo(() => geoAzimuthalEquidistant().rotate([0, -90]).scale(560).translate([250, 250]).clipAngle(28), []);
  const path = useMemo(() => geoPath(proj), [proj]);
  const P: [string, number, number][] = [['1', 74, 40], ['2', 76, 70], ['3', 76, 125], ['4', 73.5, 160], ['5', 69.5, -171], ['6', 72, -140], ['7', 75, -5], ['8', 90, 0]];
  return (
    <figure className="mx-auto max-w-md">
      <svg viewBox="0 0 500 500" className="w-full rounded-full bg-sky-200 dark:bg-sky-900" role="img" aria-label="Shimoliy Muz okeani qutbiy xaritasi">
        <path d={path(geoGraticule().step([30, 10])()) ?? ''} fill="none" stroke="#fff" strokeOpacity=".6" />
        {land && <path d={path(land as never) ?? ''} fill="#d9f99d" stroke="#64748b" />}
        {P.map(([n, lat, lon]) => { const xy = proj([lon, lat]); if (!xy) return null; return <g key={n}><circle cx={xy[0]} cy={xy[1]} r="11" fill={n === '8' ? '#7c3aed' : '#2563eb'} stroke="#fff" strokeWidth="2" /><text x={xy[0]} y={xy[1] + 4} fontSize="12" fontWeight="800" textAnchor="middle" fill="#fff">{n}</text></g>; })}
      </svg>
      <figcaption className="mt-1 text-center text-xs text-slate-500">Qutbiy xarita: markazda — Shimoliy qutb, chiziqlar har 10° kenglikda</figcaption>
    </figure>
  );
}

/* ───── Yevrosiyo ───── */
const EUR = { x: 190, y: 15, k: 1.55 };
const ER = -90;
export const Eurasia533 = () => <MapBox rotate={ER} initial={EUR} m={[mk('A', 77.72, 104.3), mk('B', 1.27, 103.5), mk('D', 38.78, -9.5), mk('E', 66.08, -169.67), mk('1', 60, 59.5, '#a16207'), mk('2', 47.5, 54.5, '#2563eb'), mk('3', 46, 44, '#a16207'), mk('4', 41.1, 29, '#2563eb')]} note="Qizil harflar — chekka nuqtalar, raqamlar — qit’alar chegarasidagi obyektlar." />;
export const Polo533 = () => (
  <div className="space-y-1"><WorldMap rotate={ER} markers={[mk('V', 45.44, 12.33, '#7c3aed'), mk('S', 39.65, 66.96, '#7c3aed'), mk('X', 39.9, 116.4, '#7c3aed')]} lines={[[[12.33, 45.44], [29, 41], [44, 38], [58, 37], [66.96, 39.65], [75.9, 39.5], [88, 40.5], [100, 40], [116.4, 39.9]]]} showLines={false} gridStep={15} initial={{ x: 250, y: 60, k: 2.6 }} /><p className="text-xs text-slate-500">Punktir chiziq — Marko Poloning yo‘li (sxematik): V — Venetsiya, S — Samarqand yaqini, X — Xonbaliq (Pekin).</p></div>
);
export const Relief534 = () => <MapBox rotate={ER} initial={EUR} m={[mk('1', 28, 85, '#a16207'), mk('2', 33, 88, '#a16207'), mk('3', 38.5, 73, '#a16207'), mk('4', 42, 80, '#a16207'), mk('5', 60, 59.5, '#a16207'), mk('6', 46.5, 10, '#a16207'), mk('7', 42.5, 44, '#a16207'), mk('8', 55, 38, '#15803d'), mk('9', 60, 75, '#15803d'), mk('10', 17, 77, '#15803d'), mk('11', 23, 45, '#15803d'), mk('12', 56.06, 160.64, '#dc2626')]} note="Raqamlarni xaritadan toping. Kattalashtirib ko‘ring." />;
export function Ampl535() {
  const D: [string, number, number][] = [['London', 5, 18], ['Berlin', 1, 19], ['Moskva', -6, 19], ['Novosibirsk', -17, 19], ['Yakutsk', -39, 20]];
  const L = 40, W = 470, T = 10, H = 170, y = (v: number) => T + ((25 - v) / 70) * H, bw = 28;
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 530 210" className="w-full" role="img" aria-label="G‘arbdan sharqqa yanvar va iyul harorati">
        {[20, 0, -20, -40].map((v) => <g key={v}><line x1={L} x2={L + W} y1={y(v)} y2={y(v)} stroke={v === 0 ? '#64748b' : '#e2e8f0'} /><text x={L - 5} y={y(v) + 3} fontSize="10" textAnchor="end" fill="#475569">{v}</text></g>)}
        {D.map(([n, j, u], i) => { const cx = L + 50 + i * 92; return (
          <g key={n}>
            <rect x={cx - bw - 2} y={Math.min(y(0), y(j))} width={bw} height={Math.abs(y(j) - y(0))} fill="#3b82f6" />
            <rect x={cx + 2} y={y(u)} width={bw} height={y(0) - y(u)} fill="#ef4444" />
            <text x={cx - bw / 2 - 2} y={j < 0 ? y(j) + 12 : y(j) - 3} fontSize="10" fontWeight="700" textAnchor="middle" fill="#1d4ed8">{j > 0 ? '+' + j : j === 0 ? '0' : '−' + -j}</text>
            <text x={cx + bw / 2 + 2} y={y(u) - 3} fontSize="10" fontWeight="700" textAnchor="middle" fill="#b91c1c">+{u}</text>
            <text x={cx} y={205} fontSize="10.5" textAnchor="middle" fill="#0b1f3a">{n}</text>
          </g>); })}
      </svg>
      <figcaption className="flex justify-center gap-4 text-xs"><span><b className="text-blue-600">■</b> yanvar</span><span><b className="text-red-500">■</b> iyul</span><span className="text-slate-500">g‘arbdan sharqqa, °C</span></figcaption>
    </figure>
  );
}
export function Climate536() {
  const D = [
    { label: 'a', t: [8, 9.1, 10.9, 14, 18, 22, 24.9, 24.9, 22, 16.9, 12, 9.1], p: [80, 75, 65, 60, 35, 15, 15, 25, 70, 110, 110, 90], total: 750 },
    { label: 'b', t: [14, 16.9, 22, 27.1, 32, 35.1, 36, 36, 32.9, 27.1, 20.9, 16], p: [15, 10, 25, 25, 5, 0, 0, 0, 0, 0, 5, 15], total: 103 },
    { label: 'd', t: [27.1, 27.1, 28, 28, 28, 28, 28, 28, 28, 28, 27.1, 27.1], p: [240, 160, 180, 180, 170, 160, 160, 175, 170, 190, 255, 290], total: 2330 },
    { label: 'e', t: [4, 6, 10, 15.1, 20.9, 24.9, 28.9, 28, 24, 19.1, 13.1, 7.1], p: [70, 60, 90, 95, 110, 175, 140, 215, 110, 60, 55, 45], total: 1225 },
  ];
  return (
    <div className="space-y-2">
      <MapBox rotate={ER} initial={EUR} m={[mk('1', 41.9, 12.5, '#7c3aed'), mk('2', 24.7, 46.7, '#7c3aed'), mk('3', 1.35, 103.8, '#7c3aed'), mk('4', 31.2, 121.5, '#7c3aed')]} note="1–4 — shaharlar. Shahar nomini atlasdan aniqlang." />
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{D.map((d) => <ClimateDiagram3 key={d.label} {...d} />)}</div>
      <p className="mt-1 text-xs text-slate-500"><span className="font-bold text-red-600">chiziq</span> — harorat, °C (0…+40) · <span className="font-bold text-blue-600">ustun</span> — yog‘in, mm (0–300)</p>
    </div>
  );
}
function ClimateDiagram3({ label, t, p, total }: { label: string; t: number[]; p: number[]; total: number }) {
  const L = 26, T = 8, W = 180, H = 100, cw = W / 12;
  const yT = (v: number) => T + H - (v / 40) * H, yP = (v: number) => T + H - (v / 300) * H;
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900">
      <svg viewBox="0 0 220 135" className="w-full" role="img" aria-label={`Iqlim diagrammasi ${label}`}>
        {[0, 20, 40].map((v) => <g key={v}><line x1={L} x2={L + W} y1={yT(v)} y2={yT(v)} stroke="#e2e8f0" /><text x={L - 4} y={yT(v) + 3} fontSize="8" textAnchor="end" fill="#dc2626">{v}</text></g>)}
        {p.map((v, i) => v > 0 && <rect key={i} x={L + i * cw + 2} y={yP(v)} width={cw - 4} height={T + H - yP(v)} fill="#60a5fa" />)}
        <polyline points={t.map((v, i) => `${L + i * cw + cw / 2},${yT(v)}`).join(' ')} fill="none" stroke="#dc2626" strokeWidth="2" />
        {t.map((v, i) => <circle key={i} cx={L + i * cw + cw / 2} cy={yT(v)} r="1.8" fill="#dc2626" />)}
        {MONTHS.map((m, i) => <text key={i} x={L + i * cw + cw / 2} y={T + H + 10} fontSize="7.5" textAnchor="middle" fill="#475569">{m}</text>)}
        <line x1={L} x2={L + W} y1={T + H} y2={T + H} stroke="#475569" />
      </svg>
      <figcaption className="text-center text-sm"><b className="font-display text-base">{label}</b> · yillik yog‘in: <b>{total.toLocaleString('ru-RU')} mm</b></figcaption>
    </figure>
  );
}
export const Waters537 = () => <MapBox rotate={ER} initial={EUR} m={[mk('1', 53, 49), mk('2', 63, 66.5), mk('3', 66, 86.5), mk('4', 66, 124), mk('5', 50, 135), mk('6', 36, 107), mk('7', 30.5, 114), mk('8', 25.5, 85), mk('9', 42, 51, '#2563eb'), mk('10', 53.5, 108, '#2563eb'), mk('11', 46.5, 74.5, '#2563eb'), mk('12', 45, 60, '#2563eb')]} note="Qizil raqamlar — daryolar, ko‘k raqamlar — ko‘llar." />;
export const Flight538 = () => (
  <div className="space-y-1"><WorldMap rotate={ER} markers={[mk('A', 77.72, 104.3), mk('B', 1.27, 103.5)]} lines={[[[104.3, 77.72], [104, 60], [104, 40], [104, 20], [103.5, 1.27]]]} showLines={false} gridStep={15} initial={EUR} /><p className="text-xs text-slate-500">Punktir chiziq — A (Chelyuskin burni) dan B (Piay burni) gacha xayoliy parvoz yo‘li.</p></div>
);
export const Relief538 = () => <MapBox rotate={ER} initial={EUR} m={[mk('1', 28, 85, '#a16207'), mk('2', 40, -4, '#a16207'), mk('3', 46.5, 10, '#a16207'), mk('4', 42, 80, '#a16207'), mk('5', 65, 100, '#15803d'), mk('6', 55, 38, '#15803d'), mk('7', 17, 77, '#15803d'), mk('8', 32, 55, '#a16207')]} note="Daraja to‘ri 15° oraliqda: ekvator, Bosh meridian va qutbga yaqinlikni to‘rdan aniqlang." />;
export function Zones539() {
  const C = ['#e0f2fe', '#a7f3d0', '#6ee7b7', '#15803d', '#4ade80', '#bef264', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b'];
  return (
    <div>
      <div className="flex overflow-hidden rounded-xl border border-slate-300 text-center">
        {C.map((c, i) => <div key={i} className="flex flex-1 items-center justify-center py-4" style={{ background: c }}><span className="grid h-7 w-7 place-items-center rounded-full bg-white text-sm font-extrabold text-slate-900 shadow">{i + 1}</span></div>)}
      </div>
      <div className="mt-1 flex justify-between text-xs text-slate-500"><span>Shimoliy Muz okeani</span><span>Kopetdog‘ etagi</span></div>
      <p className="mt-1 text-center text-xs text-slate-500">Shimoldan janubga zonalar (60° sh.u. bo‘ylab, sxematik): issiqlik ortadi → namlik avval ortadi, so‘ng kamayadi</p>
    </div>
  );
}
export const Reserves540 = () => <MapBox rotate={ER} initial={EUR} m={[mk('A', 55.2, 60.2, '#15803d'), mk('B', 52.7, 23.8, '#15803d'), mk('D', 46, 48.5, '#15803d'), mk('E', 41.5, 70, '#15803d'), mk('F', 42.4, 77.3, '#15803d'), mk('G', 54.5, 110, '#15803d'), mk('H', 4.6, 102.4, '#15803d')]} />;
export const Regions541 = () => <MapBox rotate={ER} initial={EUR} m={[mk('1', 63, 15, '#7c3aed'), mk('2', 50, 12, '#7c3aed'), mk('3', 41, 14, '#7c3aed'), mk('4', 55, 38, '#7c3aed'), mk('5', 61, 75, '#7c3aed'), mk('6', 65, 110, '#7c3aed'), mk('7', 55, 140, '#7c3aed'), mk('8', 23, 45, '#7c3aed'), mk('9', 39, 42, '#7c3aed'), mk('10', 42, 63, '#7c3aed'), mk('11', 40, 90, '#7c3aed'), mk('12', 33, 115, '#7c3aed'), mk('13', 22, 80, '#7c3aed'), mk('14', 10, 105, '#7c3aed')]} note="Raqamlar — tabiiy geografik o‘lkalar (Asosiy g‘oya bo‘limidagi ro‘yxat bo‘yicha)." />;
export const World542 = () => <MapBox m={[mk('1', 50, 90, '#7c3aed'), mk('2', -25, 134, '#7c3aed'), mk('3', 5, 20), mk('4', 45, -100), mk('5', -12, -58), mk('6', 25, -40, '#2563eb'), mk('7', -20, 75, '#2563eb'), mk('8', 5, -150, '#2563eb'), mk('9', 82, 0, '#2563eb')]} note="1 — Yevrosiyo, 2 — Avstraliya. Qolgan raqamlarni aniqlang." />;
export const Aus543 = () => (
  <div className="space-y-1"><WorldMap markers={[mk('A', -23.4, 121), mk('B', -23.4, 140), mk('D', -23.4, 150.4)]} lines={[[[114, -23.44], [152, -23.44]]]} showLines={false} gridStep={15} initial={{ x: 680, y: 220, k: 3.2 }} /><p className="text-xs text-slate-500">Punktir chiziq — Janubiy tropik bo‘ylab turistlar yo‘li.</p></div>
);
