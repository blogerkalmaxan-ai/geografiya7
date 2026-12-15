import { Idea5, Info5 } from './Visuals5';
import type { ReactNode } from 'react';
import { Echo45 } from './Figures4';

const Pill = ({ c, children }: { c: string; children: ReactNode }) => <span className="rounded-lg px-2 py-0.5 text-xs font-bold text-white" style={{ background: c }}>{children}</span>;

export function Idea4({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '4.1':
      return (
        <svg viewBox="0 0 420 220" className="mx-auto w-full max-w-lg rounded-xl" role="img" aria-label="Okeanning qismlari sxemasi">
          <rect width="420" height="220" fill="#60a5fa" />
          <path d="M0 0 H150 V70 Q120 110 150 150 V220 H0Z" fill="#a3e635" stroke="#3f6212" />
          <path d="M270 0 H420 V220 H300 V170 Q250 160 270 120 Q300 90 270 60Z" fill="#a3e635" stroke="#3f6212" />
          <path d="M150 95 Q190 92 205 110 Q190 128 150 125Z" fill="#a3e635" stroke="#3f6212" />
          <path d="M270 60 Q230 40 270 20" fill="#60a5fa" stroke="#3f6212" />
          <ellipse cx="215" cy="185" rx="22" ry="10" fill="#a3e635" stroke="#3f6212" />
          <rect x="255" y="150" width="20" height="40" fill="#60a5fa" />
          <g fontSize="12" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
            <text x="75" y="115">materik</text><text x="355" y="115">materik</text>
            <text x="210" y="40" fill="#fff">DENGIZ</text><text x="240" y="30" fontSize="10" fill="#fff" textAnchor="start">qo‘ltiq</text>
            <text x="178" y="88" fontSize="10">yarimorol</text><text x="215" y="208" fontSize="10" fill="#fff">orol</text>
            <text x="265" y="210" fontSize="10" fill="#fff">bo‘g‘iz</text><text x="210" y="150" fill="#fff">OKEAN</text>
          </g>
        </svg>
      );
    case '4.2':
      return (
        <div className="overflow-hidden rounded-2xl text-sm text-white">
          {[['SHELF', '0 – 200 m', 'terrigen yotqiziqlar', '#7dd3fc', '#0b1f3a'], ['BATIAL (materik yonbag‘ri)', '200 – 3 000 m', 'loyqa, qum', '#38bdf8', '#0b1f3a'], ['ABISSAL', '3 000 – 6 000 m', 'okean loyqasi; 5 000 m dan pastda qizil gil', '#1d4ed8', '#fff'], ['OKEAN BOTIQLARI', '6 000 m dan chuqur', 'eng chuqur — Mariana', '#172554', '#fff']].map(([t, d, s, bg, fg]) => (
            <div key={t} className="flex flex-wrap items-baseline justify-between gap-x-3 px-4 py-2.5" style={{ background: bg, color: fg }}>
              <span className="font-display font-extrabold">{t}</span><span className="font-bold">{d}</span><span className="w-full text-xs opacity-90">{s}</span>
            </div>
          ))}
          <p className="bg-slate-100 py-1 text-center text-xs text-slate-500 dark:bg-slate-800">Sxema masshtabsiz</p>
        </div>
      );
    case '4.3': {
      const d: [string, number, string][] = [['Fin qo‘ltig‘i', 2, '#7dd3fc'], ['Ekvator yaqini', 34.5, '#60a5fa'], ['Okean o‘rtacha', 35, '#2563eb'], ['Atlantika (tropik)', 37.9, '#d97706'], ['Qizil dengiz', 42, '#dc2626']];
      return (
        <div className="space-y-2">
          <div className="text-center text-xs font-bold text-slate-500">Sho‘rlik, ‰ (1 litrdagi tuz, g)</div>
          {d.map(([n, v, c]) => (
            <div key={n} className="grid grid-cols-[7.5rem_1fr] items-center gap-2 text-sm">
              <span className="text-right font-semibold">{n}</span>
              <div className="relative h-6 rounded-r-lg bg-slate-100 dark:bg-slate-800">
                <div className="h-6 rounded-r-lg" style={{ width: `${(v / 44) * 100}%`, background: c }} />
                <span className="absolute top-0.5 text-xs font-extrabold" style={{ left: `calc(${(v / 44) * 100}% + 4px)`, color: c }}>{String(v).replace('.', ',')}</span>
                <div className="absolute inset-y-[-4px] border-l-2 border-dashed border-ink/60 dark:border-white/60" style={{ left: `${(35 / 44) * 100}%` }} />
              </div>
            </div>
          ))}
          <div className="flex justify-between text-xs text-slate-500"><span>1 ‰ dan kam — chuchuk suv</span><span>chiziq — 35 ‰</span></div>
        </div>
      );
    }
    case '4.4':
      return (
        <div className="space-y-2">
          {[['🦠 🦐', 'PLANKTON', 'oqim bilan muallaq suzadi', 'fito- va zooplankton', '#0ea5e9'], ['🐟 🐬', 'NEKTON', 'erkin, faol suzadi', 'baliqlar, kitlar, kalmarlar', '#2563eb'], ['🦀 🪸', 'BENTOS', 'okean tubida yashaydi', 'qisqichbaqa, marjon, yulduz', '#a16207']].map(([i, t, d, e, c]) => (
            <div key={t} className="flex items-center gap-4 rounded-2xl border-l-8 bg-white p-3 dark:bg-slate-800/60" style={{ borderColor: c }}>
              <span className="text-3xl">{i}</span><div><div className="font-display font-extrabold" style={{ color: c }}>{t}</div><div className="text-sm"><b>{d}</b> · {e}</div></div>
            </div>
          ))}
          <p className="text-center text-xs text-slate-500">yuqoridan pastga — suv yuzasidan okean tubigacha</p>
        </div>
      );
    case '4.5':
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:grid-rows-2">
          {[['4.1 Qismlari', 'okean, dengiz, qo‘ltiq, bo‘g‘iz'], ['4.2 Tubi', 'shelf, abissal, tizma, botiq'], ['4.3 Suvi', 'sho‘rlik, harorat, oqimlar'], ['4.4 Boyliklari', 'biologik, ma’danli, neft']].map(([t, s], i) => (
            <div key={t} className={`rounded-2xl border-2 border-sky-300 bg-white p-3 text-center dark:bg-slate-800/60 ${['sm:col-start-1 sm:row-start-1', 'sm:col-start-3 sm:row-start-1', 'sm:col-start-1 sm:row-start-2', 'sm:col-start-3 sm:row-start-2'][i]}`}>
              <div className="font-display font-extrabold text-ocean-700 dark:text-ocean-300">{t}</div><div className="text-sm">{s}</div>
            </div>
          ))}
          <div className="col-span-2 grid place-items-center rounded-full bg-gradient-to-br from-ocean-500 to-sky-700 p-4 text-center font-display font-extrabold text-white sm:col-span-1 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:aspect-square">DUNYO<br />OKEANI</div>
        </div>
      );
    default:
      return <Idea5 topic={topic} />;
  }
}

export function Info4({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '4.1':
      return (
        <div>
          <div className="-mx-2 overflow-x-auto px-2">
            <div className="grid min-w-[640px] grid-cols-6 gap-2">
              {[['1650', 'B. Varenius', 'okeanni 5 qismga ajratdi'], ['1845', 'London geografiya jamiyati', '5 okeanni tasdiqladi'], ['1917', 'Y. M. Shokalskiy', '«Dunyo okeani» atamasi'], ['1953', '4 ta okean ajratildi', 'Tinch, Atlantika, Hind, Sh. Muz'], ['1960', 'Jak Pikar', 'Mariana cho‘kmasiga tushdi'], ['Bugun', 'Janubiy okean', 'beshinchi okean muhokamada']].map(([y, w, s]) => (
                <div key={y} className="rounded-xl bg-white p-2 text-center shadow-sm dark:bg-slate-800">
                  <div className="font-display text-lg font-extrabold text-ocean-700 dark:text-ocean-300">{y}</div><div className="text-xs font-bold">{w}</div><div className="text-xs text-slate-600 dark:text-slate-400">{s}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            {[['Shimoliy yarimshar', 61], ['Janubiy yarimshar', 81]].map(([n, v]) => (
              <div key={n} className="rounded-xl bg-ocean-50 p-3 dark:bg-ocean-900/30"><div className="font-display text-2xl font-extrabold text-ocean-700 dark:text-ocean-300">{v} %</div><div className="text-xs">{n} yuzasini suv egallaydi</div></div>
            ))}
          </div>
        </div>
      );
    case '4.2':
      return (
        <div>
          <svg viewBox="0 0 600 250" className="w-full rounded-xl" role="img" aria-label="Okean tubi relyefi kesmasi">
            <rect width="600" height="250" fill="#bae6fd" />
            <line x1="0" y1="30" x2="600" y2="30" stroke="#1d4ed8" strokeWidth="2" />
            <path d="M0 30 L0 250 L600 250 L600 30 L570 30 L560 5 L548 30 L540 220 L520 225 L500 200 L470 175 L430 150 L400 70 L370 150 L330 175 L230 175 L160 175 L110 60 L60 48 L0 45Z" fill="#a8835a" stroke="#5b4636" />
            <path d="M0 45 L60 48 L110 60 L112 66 L60 54 L0 51Z" fill="#78350f" />
            <rect x="160" y="168" width="70" height="7" fill="#f5deb3" />
            <path d="M330 175 L370 150 L374 160 L336 181Z" fill="#b91c1c" opacity=".7" />
            <line x1="400" y1="70" x2="400" y2="150" stroke="#dc2626" strokeDasharray="4 3" />
            <text x="406" y="112" fontSize="10" fill="#dc2626" fontWeight="700">rift</text>
            <g fontSize="10" fontWeight="700" fill="#0b1f3a">
              <text x="8" y="22">dengiz sathi</text>
              {[[30, 70, '1 Shelf (0–200 m)'], [100, 105, '2 Materik yonbag‘ri'], [160, 200, '3 Abissal tekislik'], [360, 55, '4 O‘rta okean tizmasi'], [440, 240, '5 Okean botig‘i (cho‘kma)'], [480, 18, '6 Vulqon oroli']].map(([x, y, t]) => <text key={t as string} x={x as number} y={y as number} stroke="#fff" strokeWidth="3" paintOrder="stroke">{t}</text>)}
            </g>
          </svg>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <Pill c="#78350f">terrigen yotqiziqlar (25 %)</Pill><span className="rounded-lg bg-[#f5deb3] px-2 py-0.5 text-xs font-bold text-ink">okean loyqasi</span><Pill c="#b91c1c">qizil tusli okean gili (36 %)</Pill>
            <span className="text-slate-500">Sxema masshtabsiz</span>
          </div>
        </div>
      );
    case '4.3':
      return (
        <div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[['OQIM', '🌀', 'shamol ta’sirida', ['yuza qatlam 1 500 m gacha', 'iliq va sovuq oqimlar', 'G‘arbiy shamollar: 30 ming km'], '#2563eb'],
              ['QALQISH', '🌕', 'Oy va Quyosh tortishi', ['sutkada 2 marta ko‘tarilib, 2 marta pasayadi', 'ochiq okeanda 1–2 m'], '#7c3aed'],
              ['TO‘LQIN', '🌬', 'shamol ta’sirida', ['odatda 4 m gacha, ba’zan 7,5 m', 'uzunligi 90–100 m', 'eng balandi 34 m (Tinch okean)'], '#0d9488'],
              ['SUNAMI', '🌋', 'zilzila va vulqon', ['tezligi 700–800 km/soat', 'ochiq okeanda 1 m dan past', 'qirg‘oqda 10–50 m gacha'], '#dc2626']].map(([t, i, s, l, c]) => (
              <div key={t as string} className="overflow-hidden rounded-2xl border-2 bg-white text-center dark:bg-slate-800/60" style={{ borderColor: c as string }}>
                <div className="py-1 font-display text-sm font-extrabold text-white" style={{ background: c as string }}>{t}</div>
                <div className="p-2"><div className="text-3xl">{i}</div><div className="text-xs font-bold" style={{ color: c as string }}>sababi: {s}</div>
                  <ul className="mt-1 space-y-0.5 text-xs">{(l as string[]).map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
            ))}
          </div>
          <p className="mt-2 rounded-xl bg-sky-50 p-2 text-center text-xs dark:bg-sky-900/30">Harorat: ekvator yaqinida +27…+28 °C, qutbiy o‘lkalarda −1…−2 °C; 1 000 m dan chuqurda +2…+3 °C. Okean suvi −2 °C da muzlaydi. Eng issiq suv — Fors qo‘ltig‘ida.</p>
        </div>
      );
    case '4.4':
      return (
        <div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[['BIOLOGIK', '🐟', 'baliq: treska, seld, skumbriya; suvo‘tlar, krill', '#16a34a'], ['KIMYOVIY', '🧂', 'osh tuzi, brom, magniy, yod (suvda erigan moddalar)', '#0d9488'], ['MA’DANLI', '⛏', 'oltingugurt, mis, uran, kumush, oltin (okean tubidan)', '#78716c'], ['YOQILG‘I-ENERGETIKA', '🛢', 'neft va gaz: Fors qo‘ltig‘i, Meksika qo‘ltig‘i, Shimoliy dengiz', '#ea580c']].map(([t, i, s, c]) => (
              <div key={t} className="overflow-hidden rounded-2xl border-2 bg-white text-center dark:bg-slate-800/60" style={{ borderColor: c }}>
                <div className="py-1 text-xs font-extrabold text-white" style={{ background: c }}>{t}</div><div className="p-2"><div className="text-3xl">{i}</div><div className="text-xs">{s}</div></div>
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[['2 %', 'biologik resurslardan foydalanilmoqda'], ['20 %', 'insoniyat iste’mol qiladigan oqsil'], ['60 %+', 'xalqaro yuk tashish — dengizda'], ['2 700+', 'dengiz port-shaharlari']].map(([v, s]) => (
              <div key={v} className="rounded-xl bg-ocean-50 p-3 text-center dark:bg-ocean-900/30"><div className="font-display text-2xl font-extrabold text-ocean-700 dark:text-ocean-300">{v}</div><div className="text-xs">{s}</div></div>
            ))}
          </div>
        </div>
      );
    case '4.5':
      return <Echo45 />;
    default:
      return <Info5 topic={topic} />;
  }
}
