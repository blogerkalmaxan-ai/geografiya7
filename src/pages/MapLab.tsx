import { useMemo, useState } from 'react';
import { geoContains } from 'd3-geo';
import WorldMap, { type Marker } from '../components/WorldMap';
import { BOOK_CITIES, continentOf, fmtLat, fmtLon, haversineKm, oceanOf, useLand } from '../components/geo';
import { PageHead } from '../components/Layout';
import { useAuth } from '../lib/auth';
import { saveGame } from '../lib/data';

const TABS = [
  ['coord', '🧭 Koordinatalar', '2.2'],
  ['find', '📍 Koordinata bo‘yicha top', '2.4'],
  ['cont', '🌍 Materiklar va okeanlar', '1.2'],
  ['dist', '📏 Masofa va masshtab', '2.3'],
] as const;

export default function MapLab() {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('coord');
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageHead title="Geografik xaritalar laboratoriyasi" sub="Interaktiv dunyo xaritasi: kattalashtiring (＋/－, g‘ildirakcha), suring, bosing — koordinata, yarimshar va masofani aniqlang." />
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {TABS.map(([k, l, t]) => (
          <button key={k} onClick={() => setTab(k)} className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition ${tab === k ? 'bg-ocean-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300'}`}>
            {l} <span className="ml-1 text-xs opacity-70">{t}-mavzu</span>
          </button>
        ))}
      </div>
      {tab === 'coord' && <CoordLab />}
      {tab === 'find' && <FindLab />}
      {tab === 'cont' && <ContLab />}
      {tab === 'dist' && <DistLab />}
    </div>
  );
}

function Side({ children }: { children: React.ReactNode }) { return <div className="card space-y-3 p-5 text-sm">{children}</div>; }

function CoordLab() {
  const land = useLand();
  const [pt, setPt] = useState<[number, number] | null>(null);
  const [step, setStep] = useState(30);
  const [lines, setLines] = useState(true);
  const [countries, setCountries] = useState(false);
  const [cities, setCities] = useState(true);
  const onLand = pt && land ? geoContains(land, [pt[1], pt[0]]) : false;
  const markers: Marker[] = [...(cities ? BOOK_CITIES.map((c) => ({ ...c, label: c.name })) : []), ...(pt ? [{ lat: pt[0], lon: pt[1], color: '#dc2626' }] : [])];
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <WorldMap onPick={(a, b) => setPt([a, b])} markers={markers} gridStep={step} showLines={lines} countries={countries} />
      <Side>
        <div className="font-bold">Qatlamlar</div>
        <label className="flex items-center justify-between">Daraja to‘ri qadami <select className="input !w-24" value={step} onChange={(e) => setStep(+e.target.value)}><option value={10}>10°</option><option value={15}>15°</option><option value={30}>30°</option></select></label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={lines} onChange={(e) => setLines(e.target.checked)} /> Ekvator (qizil) va Bosh meridian (ko‘k)</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={countries} onChange={(e) => setCountries(e.target.checked)} /> Davlat chegaralari</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={cities} onChange={(e) => setCities(e.target.checked)} /> Kitobdagi shaharlar</label>
        <hr className="border-slate-200 dark:border-slate-700" />
        {pt ? (
          <div className="space-y-1.5">
            <div className="font-bold">Tanlangan nuqta</div>
            <div className="rounded-xl bg-ocean-50 p-3 font-mono text-base font-bold dark:bg-ocean-900/30">{fmtLat(pt[0])}, {fmtLon(pt[1])}</div>
            <div>Kenglik: <b>{Math.abs(pt[0]).toFixed(1)}°</b> {pt[0] >= 0 ? 'shimoliy' : 'janubiy'} · Uzunlik: <b>{Math.abs(pt[1]).toFixed(1)}°</b> {pt[1] >= 0 ? 'sharqiy' : 'g‘arbiy'}</div>
            <div>Yarimsharlar: <b>{pt[0] >= 0 ? 'Shimoliy' : 'Janubiy'} + {pt[1] >= 0 ? 'Sharqiy' : 'G‘arbiy'}</b></div>
            <div>{onLand ? <>Quruqlik: <b>{continentOf(pt[0], pt[1])}</b> (taxminan)</> : <>Suv: <b>{oceanOf(pt[0], pt[1])}</b> (taxminan)</>}</div>
            <div>Toshkentgacha: <b>{Math.round(haversineKm([pt[1], pt[0]], [69, 41])).toLocaleString('ru-RU')} km</b> · uzunlik farqi: <b>{Math.round(pt[1] >= 0 ? Math.abs(69 - pt[1]) : 69 + Math.abs(pt[1]))}°</b></div>
          </div>
        ) : <p className="text-slate-500">Xaritaning istalgan joyini bosing — koordinatasini ko‘rasiz. Yozish tartibi: avval kenglik, so‘ng uzunlik.</p>}
      </Side>
    </div>
  );
}

function FindLab() {
  const [lat, setLat] = useState(41), [ns, setNs] = useState<'sh' | 'j'>('sh');
  const [lon, setLon] = useState(69), [ew, setEw] = useState<'sh' | 'g'>('sh');
  const target: [number, number] = [ns === 'sh' ? lat : -lat, ew === 'sh' ? lon : -lon];
  const land = useLand();
  const onLand = land ? geoContains(land, [target[1], target[0]]) : false;
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <WorldMap markers={[{ lat: target[0], lon: target[1], label: `${fmtLat(target[0])}, ${fmtLon(target[1])}`, color: '#dc2626' }]} gridStep={10} />
      <Side>
        <p>Koordinatani kiriting — nuqta xaritada belgilanadi. Atlas bilan solishtiring va obyekt nomini aniqlang (2.4-mavzu, 3-topshiriq).</p>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input className="input" type="number" min={0} max={90} value={lat} onChange={(e) => setLat(Math.max(0, Math.min(90, +e.target.value)))} aria-label="kenglik" />
          <select className="input" value={ns} onChange={(e) => setNs(e.target.value as 'sh' | 'j')}><option value="sh">sh.k.</option><option value="j">j.k.</option></select>
          <input className="input" type="number" min={0} max={180} value={lon} onChange={(e) => setLon(Math.max(0, Math.min(180, +e.target.value)))} aria-label="uzunlik" />
          <select className="input" value={ew} onChange={(e) => setEw(e.target.value as 'sh' | 'g')}><option value="sh">sh.u.</option><option value="g">g‘.u.</option></select>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">{onLand ? `Bu nuqta quruqlikda — ${continentOf(target[0], target[1])} (taxminan).` : `Bu nuqta suvda — ${oceanOf(target[0], target[1])} (taxminan).`}</div>
        <p className="text-xs text-slate-500">Maslahat: xaritani ＋ tugmasi bilan kattalashtirib, nuqta atrofini ko‘ring.</p>
      </Side>
    </div>
  );
}

const TARGETS = ['Yevrosiyo', 'Afrika', 'Shimoliy Amerika', 'Janubiy Amerika', 'Avstraliya', 'Antarktida', 'Tinch okeani', 'Atlantika okeani', 'Hind okeani', 'Shimoliy Muz okeani'];
function ContLab() {
  const land = useLand();
  const { session } = useAuth();
  const order = useMemo(() => [...TARGETS].sort(() => Math.random() - 0.5), []);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; got: string } | null>(null);
  const [marks, setMarks] = useState<Marker[]>([]);
  const [saved, setSaved] = useState(false);
  const done = i >= order.length;
  const pick = (la: number, lo: number) => {
    if (done || fb || !land) return;
    const got = geoContains(land, [lo, la]) ? continentOf(la, lo) : oceanOf(la, lo);
    const ok = got === order[i];
    setFb({ ok, got });
    setMarks((m) => [...m, { lat: la, lon: lo, color: ok ? '#10b981' : '#dc2626', label: ok ? order[i] : undefined }]);
    const s = score + (ok ? 10 : 0);
    setScore(s);
    setTimeout(async () => { setFb(null); if (i + 1 >= order.length) { setSaved(await saveGame(session?.user.id, '1.2', 'continents', s, order.length * 10)); } setI(i + 1); }, 1200);
  };
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <WorldMap onPick={pick} markers={marks} showGrid={false} showLines={false} />
      <Side>
        {done ? (
          <div className="text-center"><div className="text-4xl">🏆</div><div className="font-display text-2xl font-extrabold">{score}/{order.length * 10}</div><p>{saved ? 'Natija saqlandi ✅' : session ? '' : 'Saqlash uchun kiring'}</p><button className="btn-primary mt-3" onClick={() => { setI(0); setScore(0); setMarks([]); setSaved(false); }}>Qayta o‘ynash</button></div>
        ) : (
          <>
            <div className="text-xs font-semibold uppercase text-slate-500">{i + 1}/{order.length} · ⭐ {score}</div>
            <div className="text-lg">Xaritada toping: <b className="text-ocean-700 dark:text-ocean-300">{order[i]}</b></div>
            {fb && <div className={`rounded-xl p-3 font-semibold ${fb.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>{fb.ok ? '✅ To‘g‘ri!' : `❌ Bu — ${fb.got}`}</div>}
            <p className="text-xs text-slate-500">Materiklar va okeanlar chegaralari taxminiy belgilangan — markazroq joyni bosing.</p>
          </>
        )}
      </Side>
    </div>
  );
}

function DistLab() {
  const [pts, setPts] = useState<[number, number][]>([]);
  const [scale, setScale] = useState(22000000);
  const km = pts.length === 2 ? haversineKm([pts[0][1], pts[0][0]], [pts[1][1], pts[1][0]]) : null;
  const M = scale / 100000; // 1 cm dagi km
  const fmt = (n: number) => n.toLocaleString('ru-RU', { maximumFractionDigits: 1 });
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <WorldMap onPick={(a, b) => setPts((p) => (p.length >= 2 ? [[a, b]] : [...p, [a, b]]))} markers={pts.map((p, i) => ({ lat: p[0], lon: p[1], label: i ? 'B' : 'A', color: '#7c3aed' }))} lines={pts.length === 2 ? [[[pts[0][1], pts[0][0]], [pts[1][1], pts[1][0]]]] : []} />
      <Side>
        <p>Xaritada ikki nuqtani bosing (A va B). Ular orasidagi haqiqiy masofa va tanlangan masshtabdagi xarita masofasi hisoblanadi.</p>
        <label className="block"><span className="label">Sonli masshtab</span>
          <select className="input" value={scale} onChange={(e) => setScale(+e.target.value)}>
            {[1000000, 4000000, 10000000, 22000000, 50000000].map((s) => <option key={s} value={s}>1 : {fmt(s)}</option>)}
          </select>
        </label>
        <div className="rounded-xl bg-ocean-50 p-3 dark:bg-ocean-900/30">Nomli masshtab: <b>1 cm da {fmt(M)} km</b><div className="text-xs text-slate-500">(5 ta nol olib tashlandi)</div></div>
        {km != null ? (
          <div className="space-y-1">
            <div>Joydagi masofa: <b>J ≈ {fmt(Math.round(km))} km</b></div>
            <div>Xaritadagi masofa: <b>X = J : M = {fmt(Math.round(km))} : {fmt(M)} ≈ {fmt(km / M)} cm</b></div>
          </div>
        ) : <p className="text-slate-500">Nuqtalar: {pts.length}/2</p>}
        <button className="btn-ghost w-full" onClick={() => setPts([])}>Tozalash</button>
      </Side>
    </div>
  );
}
