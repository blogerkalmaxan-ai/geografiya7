import type { ReactNode } from 'react';
import { HeightScale } from './Figures';
import { Idea3, Info3 } from './Visuals3';

const Chain = ({ items }: { items: [string, string, string][] }) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
    {items.map(([ic, t, s], i) => (
      <div key={i} className="relative rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-slate-700 dark:bg-slate-800/50">
        <div className="text-3xl">{ic}</div>
        <div className="mt-1 font-display font-bold">{t}</div>
        <div className="text-sm text-slate-600 dark:text-slate-400">{s}</div>
        {i < items.length - 1 && <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-xl text-slate-400 sm:block">➜</span>}
      </div>
    ))}
  </div>
);

export function Idea({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '1.1':
      return <Chain items={[['🌍', 'Tabiat', 'beradi: havo, suv, qazilma'], ['🏗', 'Inson', 'foydalanadi: uy, zavod, ekin'], ['⚠', 'Oqibat', 'sho‘r, ifloslanish'], ['🛡', 'Geografiya', 'oqilona yechim ♻']]} />;
    case '1.2':
      return <Chain items={[['🐘', 'Qadimgi tasavvur', 'Yerni hayvonlar ko‘taradi'], ['📏', 'Eratosfen', 'Yer kattaligini hisobladi'], ['⛵', 'Magellan', 'sharsimonlikni isbotladi'], ['🛰', 'Bugun', 'kosmik surat va GAT']]} />;
    case '2.1':
      return (
        <div>
          <HeightScale />
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {[['#b45309', 'jigarrang — 500 m dan baland'], ['#facc15', 'sariq — qir, 200–500 m'], ['#4ade80', 'yashil — pasttekislik, 0–200 m'], ['#60a5fa', 'ko‘k — suv, chuqurlik']].map(([c, t]) => (
              <div key={c} className="flex items-center gap-2 text-sm"><span className="h-4 w-4 rounded" style={{ background: c }} />{t}</div>
            ))}
          </div>
          <p className="mt-3 text-center font-display text-lg font-bold">Rang = yer yuzasining balandligi</p>
        </div>
      );
    case '2.3':
      return (
        <div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[['J', 'joydagi masofa'], ['X', 'xaritada (cm)'], ['M', '1 cm dagi qiymat']].map(([l, t]) => (
              <div key={l} className="rounded-2xl bg-ocean-50 p-4 dark:bg-ocean-900/30"><div className="font-display text-4xl font-extrabold text-ocean-700 dark:text-ocean-300">{l}</div><div className="text-sm">{t}</div></div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-3 font-mono text-lg font-bold">
            <span className="rounded-xl bg-white px-3 py-1.5 shadow-sm dark:bg-slate-800">J = X × M</span>
            <span className="rounded-xl bg-white px-3 py-1.5 shadow-sm dark:bg-slate-800">X = J : M</span>
            <span className="rounded-xl bg-white px-3 py-1.5 shadow-sm dark:bg-slate-800">M = J : X</span>
          </div>
          <p className="mt-3 text-center text-sm">Misol: 3 cm × 220 km = 660 km</p>
        </div>
      );
    case '2.4':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/40">
            <div className="text-right font-mono font-bold leading-8">30°<br />20°<br />10°</div>
            <div><div className="text-2xl">⬆</div><p className="text-sm">raqam yuqoriga ortadi → <b>SHIMOLIY</b> kenglik</p></div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/40">
            <div className="font-mono font-bold">100° 110° 120° ➜</div>
            <p className="mt-2 text-sm">raqam o‘ngga ortadi → <b>SHARQIY</b> uzunlik</p>
          </div>
          <p className="text-center text-sm font-semibold sm:col-span-2">Teskari bo‘lsa: janubiy / g‘arbiy</p>
        </div>
      );
    default:
      return <Idea3 topic={topic} />;
  }
}

export function Infographic({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '1.1':
      return (
        <div className="text-center">
          <div className="mx-auto inline-block rounded-2xl bg-ink px-6 py-2 font-display font-extrabold text-white dark:bg-ocean-700">GEOGRAFIYA</div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[{ t: 'TABIIY GEOGRAFIYA', c: '#059669', items: [['🌦', 'Iqlimshunoslik'], ['💧', 'Gidrologiya'], ['⛰', 'Geomorfologiya'], ['🌿', 'Biogeografiya'], ['🟫', 'Tuproqlar geografiyasi']] },
              { t: 'IJTIMOIY-IQTISODIY', c: '#d97706', items: [['👥', 'Aholi geografiyasi'], ['🏙', 'Shaharlar geografiyasi'], ['🏭', 'Sanoat geografiyasi']] }].map((g) => (
              <div key={g.t} className="rounded-2xl border-2 p-4" style={{ borderColor: g.c }}>
                <div className="mb-3 font-display font-extrabold" style={{ color: g.c }}>{g.t}</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {g.items.map(([i, n]) => <div key={n} className="w-28 rounded-xl bg-slate-50 p-2 text-sm dark:bg-slate-800/60"><div className="text-2xl">{i}</div>{n}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case '1.2':
      return (
        <div className="-mx-2 overflow-x-auto px-2 pb-2">
          <ol className="relative flex min-w-max gap-3 border-t-4 border-ocean-500 pt-5">
            {([['🗺', 'mil. avv. III asr', 'Eratosfen', '«Geografika», Yer o‘lchami'], ['🗺', 'II asr', 'Ptolemey', 'mukammalroq xarita'], ['📖', 'IX asr', 'Xorazmiy', '«Surat ul-Arz»'], ['🌐', 'XI asr', 'Beruniy', 'Shimoliy yarimshar globusi'], ['🧭', 'XI asr', 'Nosir Xisrav', '15 000+ km sayohat'], ['⛵', '1492', 'Kolumb', 'Amerikaga yetdi'], ['⛵', '1498', 'Vasko da Gama', 'Afrikani aylanib Hindistonga'], ['⛵', '1519–1522', 'Magellan', 'dunyo aylanib chiqildi'], ['⛵', '1605', 'Yanszon', 'Avstraliya kashf etildi'], ['⛵', '1820', 'Bellinsgauzen, Lazarev', 'Antarktida kashf etildi'], ['🌐', '1984', 'H. Hasanov', 'Toshkent globusi'], ['🛰', 'XXI asr', 'Zamonaviy', 'sun’iy yo‘ldosh, GAT']] as const).map(([i, y, n, d]) => (
              <li key={y + n} className="relative w-36 rounded-xl bg-white p-3 text-center shadow-sm dark:bg-slate-800">
                <span className="absolute -top-[30px] left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-ocean-500 dark:border-slate-900" />
                <div className="text-2xl">{i}</div>
                <div className="text-xs font-bold text-ocean-700 dark:text-ocean-300">{y}</div>
                <div className="font-semibold">{n}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">{d}</div>
              </li>
            ))}
          </ol>
        </div>
      );
    case '2.1':
      return (
        <div className="grid gap-3 md:grid-cols-3">
          {[{ t: 'Tabiiy geografik', c: '#059669', items: ['⛰ relyef', '⛏ foydali qazilmalar', '🟫 tuproqlar', '🌿 o‘simliklar', '🦌 hayvonot dunyosi', '🌦 iqlim', '🗺 tabiat zonalari'] },
            { t: 'Siyosiy-ma’muriy', c: '#2563eb', items: ['🏳 davlatlar', '🏛 viloyat, tuman', '🏙 shaharlar', '🛣 transport yo‘llari'] },
            { t: 'Ijtimoiy-iqtisodiy', c: '#d97706', items: ['🏭 sanoat korxonalari', '🌾 qishloq xo‘jaligi', '🚆 transport yo‘llari'] }].map((g) => (
            <div key={g.t} className="rounded-2xl border-t-4 bg-white p-4 shadow-sm dark:bg-slate-800/60" style={{ borderColor: g.c }}>
              <div className="mb-2 font-display font-extrabold" style={{ color: g.c }}>{g.t}</div>
              <ul className="space-y-1 text-sm">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      );
    case '2.2':
      return (
        <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
          <svg viewBox="0 0 240 240" className="mx-auto w-60">
            <circle cx="120" cy="120" r="100" fill="#dbeefe" stroke="#1670d8" strokeWidth="2" />
            {[-60, -30, 30, 60].map((l) => { const y = 120 - Math.sin((l * Math.PI) / 180) * 100, w = Math.cos((l * Math.PI) / 180) * 100; return <ellipse key={l} cx="120" cy={y} rx={w} ry={w * 0.12} fill="none" stroke="#94a3b8" />; })}
            {[30, 60].map((k) => <ellipse key={k} cx="120" cy="120" rx={Math.sin((k * Math.PI) / 180) * 100} ry="100" fill="none" stroke="#94a3b8" />)}
            <ellipse cx="120" cy="120" rx="100" ry="12" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <line x1="120" y1="20" x2="120" y2="220" stroke="#2563eb" strokeWidth="2.5" />
            <text x="120" y="14" fontSize="10" textAnchor="middle" fill="currentColor">Shimoliy qutb · 90° sh.k.</text>
            <text x="120" y="236" fontSize="10" textAnchor="middle" fill="currentColor">Janubiy qutb · 90° j.k.</text>
            <text x="226" y="117" fontSize="10" textAnchor="end" fill="#dc2626">Ekvator 0°</text>
          </svg>
          <div className="grid gap-3">
            <div className="rounded-2xl bg-rose-50 p-4 dark:bg-rose-900/20"><b>↕ GEOGRAFIK KENGLIK</b><p className="mt-1 text-sm">Ekvatordan shimol yoki janubga hisoblanadi: 0° dan 90° gacha. Parallellar bildiradi. <br />sh.k. — shimoliy, j.k. — janubiy</p></div>
            <div className="rounded-2xl bg-blue-50 p-4 dark:bg-blue-900/20"><b>↔ GEOGRAFIK UZUNLIK</b><p className="mt-1 text-sm">Bosh meridiandan sharq yoki g‘arbga hisoblanadi: 0° dan 180° gacha. Meridianlar bildiradi. <br />sh.u. — sharqiy, g‘.u. — g‘arbiy</p></div>
          </div>
        </div>
      );
    case '2.3':
      return (
        <div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-4 text-center shadow-sm dark:bg-slate-800/60"><div className="font-bold">🔢 SONLI</div><div className="mt-2 font-mono text-lg">1 : 10 000 000</div></div>
            <div className="rounded-2xl bg-white p-4 text-center shadow-sm dark:bg-slate-800/60"><div className="font-bold">🔤 NOMLI</div><div className="mt-2 text-lg">1 cm da 100 km</div></div>
            <div className="rounded-2xl bg-white p-4 text-center shadow-sm dark:bg-slate-800/60"><div className="font-bold">📏 CHIZIQLI</div>
              <svg viewBox="0 0 160 30" className="mx-auto mt-2 w-40">{[0, 1, 2].map((i) => <rect key={i} x={10 + i * 45} y="12" width="45" height="6" fill={i % 2 ? 'none' : 'currentColor'} stroke="currentColor" />)}{[0, 100, 200, 300].map((k, i) => <text key={k} x={10 + i * 45} y="9" fontSize="8" textAnchor="middle" fill="currentColor">{k}</text>)}<text x="150" y="28" fontSize="8" fill="currentColor">km</text></svg>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-ocean-50 p-4 text-center dark:bg-ocean-900/30">
            <div className="text-sm font-semibold">Aylantirish qoidasi (darslik misoli):</div>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 font-mono font-bold">
              <span>1 : 22 000 000</span><span className="text-ocean-600">÷ 100 ➜</span><span>1 cm da 220 000 m</span><span className="text-ocean-600">÷ 1000 ➜</span><span>1 cm da 220 km</span>
            </div>
            <p className="mt-2 text-sm">Qisqa yo‘l: «m» uchun oxirgi 2 ta nolni, «km» uchun 5 ta nolni olib tashlang.</p>
          </div>
        </div>
      );
    case '2.4':
      return (
        <div className="relative mx-auto grid max-w-xl grid-cols-2 overflow-hidden rounded-2xl border border-slate-300 dark:border-slate-600">
          {[['SHIMOLIY + G‘ARBIY', 'Nyu-York', '41° sh.k., 74° g‘.u.'], ['SHIMOLIY + SHARQIY', 'Toshkent', '41° sh.k., 69° sh.u.'], ['JANUBIY + G‘ARBIY', 'Rio-de-Janeyro', '23° j.k., 43° g‘.u.'], ['JANUBIY + SHARQIY', 'Kanberra', '35° j.k., 149° sh.u.']].map(([q, c, k], i) => (
            <div key={q} className={`p-4 text-center ${i < 2 ? 'border-b-2 border-rose-500' : ''} ${i % 2 === 0 ? 'border-r-2 border-blue-600' : ''} ${['bg-sky-50', 'bg-emerald-50', 'bg-amber-50', 'bg-violet-50'][i]} dark:bg-slate-800/50`}>
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">{q}</div>
              <div className="mt-1 text-lg">📍 <b>{c}</b></div>
              <div className="text-sm">{k}</div>
            </div>
          ))}
          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-rose-600">ekvator</span>
          <span className="absolute bottom-1 left-1/2 ml-1 text-[10px] font-bold text-blue-600">Bosh meridian (0°)</span>
        </div>
      );
    default:
      return <Info3 topic={topic} />;
  }
}
