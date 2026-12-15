import { Idea4, Info4 } from './Visuals4';
import { Fragment, type ReactNode } from 'react';

const Card = ({ i, t, s, c }: { i: string; t: string; s?: string; c?: string }) => (
  <div className="rounded-2xl border-2 bg-white p-3 text-center dark:bg-slate-800/60" style={{ borderColor: c ?? '#e2e8f0' }}>
    <div className="text-3xl">{i}</div><div className="font-display font-bold">{t}</div>{s && <div className="text-xs text-slate-600 dark:text-slate-400">{s}</div>}
  </div>
);

export function Idea3({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '3.1':
      return (
        <div>
          <div className="grid grid-cols-3 items-center gap-3">
            <Card i="🌬" t="Atmosfera" c="#93c5fd" /><div /><Card i="💧" t="Gidrosfera" c="#3b82f6" />
            <div /><div className="grid aspect-square place-items-center rounded-full bg-gradient-to-br from-ocean-500 to-leaf-500 p-2 text-center font-display text-sm font-extrabold text-white sm:text-lg">GEOGRAFIK QOBIQ</div><div />
            <Card i="🪨" t="Litosfera" c="#a16207" /><div /><Card i="🌿" t="Biosfera" c="#16a34a" />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <span className="rounded-xl bg-amber-100 px-3 py-1.5 text-amber-900">☀ Quyosh energiyasi (asosiy)</span>
            <span className="rounded-xl bg-rose-100 px-3 py-1.5 text-rose-900">▲ Yerning ichki energiyasi (kamroq)</span>
          </div>
        </div>
      );
    case '3.2':
      return (
        <div className="space-y-2">
          {[['🏭', 'ANTROPOGEN', '2 mln yil avvaldan hozirgacha', 'inson ta’siri', '#dc2626'], ['🦕', 'BIOGEN', '570 mln yil avval boshlangan', 'hayot rivojlangan', '#16a34a'], ['🌋', 'NOBIOGEN', '4,6 mlrd → 570 mln yil avval', 'qobiq shakllangan', '#78716c']].map(([i, t, d, s, c]) => (
            <div key={t} className="flex items-center gap-4 rounded-2xl border-l-8 bg-white p-3 dark:bg-slate-800/60" style={{ borderColor: c }}>
              <span className="text-3xl">{i}</span><div><div className="font-display font-extrabold" style={{ color: c }}>{t}</div><div className="text-sm">{d} · <b>{s}</b></div></div>
            </div>
          ))}
          <p className="text-center text-xs text-slate-500">pastdan yuqoriga — eskidan yangiga</p>
        </div>
      );
    case '3.3':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {[{ t: 'OKEAN po‘sti', layers: [['okean (suv)', '#3b82f6', 3], ['cho‘kindi', '#fcd34d', 2], ['bazalt', '#57534e', 4]], note: 'yupqaroq, granit qatlam yo‘q' },
            { t: 'MATERIK po‘sti', layers: [['cho‘kindi', '#fcd34d', 2], ['granit', '#f9a8d4', 4], ['bazalt', '#57534e', 4]], note: '35–40 km, tog‘larda 80 km gacha' }].map((col) => (
            <div key={col.t} className="text-center">
              <div className="mb-1 font-display font-extrabold">{col.t}</div>
              <div className="overflow-hidden rounded-xl border border-slate-300">
                {col.layers.map(([n, c, h]) => <div key={n as string} className="grid place-items-center text-xs font-bold text-white" style={{ background: c as string, height: (h as number) * 12 }}><span className="drop-shadow">{n}</span></div>)}
                <div className="border-t-2 border-dashed border-rose-600 bg-orange-800 py-2 text-xs font-bold text-white">Moxo chegarasi · yuqori mantiya</div>
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{col.note}</div>
            </div>
          ))}
        </div>
      );
    case '3.4':
      return (
        <div className="text-center">
          <div className="mx-auto mb-3 inline-block rounded-2xl bg-ink px-6 py-2 font-display font-extrabold text-white dark:bg-ocean-700">IQLIM</div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {[['🌐', 'Geografik kenglik'], ['🌬', 'Havo massalari'], ['⛰', 'Relyef'], ['🏞', 'Yer yuzasi holati'], ['🌊', 'Okean oqimlari']].map(([i, t]) => <Card key={t} i={i} t={t} />)}
          </div>
        </div>
      );
    case '3.5':
      return (
        <div className="text-center">
          <div className="mx-auto mb-3 inline-block rounded-2xl bg-leaf-600 px-6 py-2 font-display font-extrabold text-white">LANDSHAFT</div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
            {[['🌬', 'havo'], ['⛰', 'relyef'], ['🪨', 'tog‘ jinsi'], ['💧', 'suvlar'], ['🟫', 'tuproq'], ['🌿', 'o‘simlik'], ['🦊', 'hayvonot']].map(([i, t]) => <Card key={t} i={i} t={t} />)}
          </div>
          <p className="mt-3 text-sm">Bitta komponent o‘zgarsa — qolganlari ham o‘zgaradi.</p>
        </div>
      );
    case '3.6':
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          <Card i="🌊" t="Dengiz va okean sohili" s="eng arzon dengiz transporti, port-shaharlar" />
          <Card i="🌤" t="Qulay tabiiy sharoit" s="iqlim, suv, unumdor yerlar" />
          <Card i="🏙" t="Rivojlangan xo‘jalik" s="qadimdan aholi yashab kelgan joylar" />
        </div>
      );
    default:
      return <Idea4 topic={topic} />;
  }
}

export function Info3({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '3.1':
      return (
        <div className="grid gap-5 md:grid-cols-[1fr_1.2fr]">
          <div className="overflow-hidden rounded-2xl border border-slate-300 text-center text-sm font-semibold dark:border-slate-600">
            {[['Ozon qatlami — yuqori chegara', '#c4b5fd'], ['Troposfera (atmosferaning quyi qismi)', '#bfdbfe'], ['Biosfera — hayot qobig‘i', '#bbf7d0'], ['Gidrosfera — suv qobig‘i', '#93c5fd'], ['Litosferaning g‘ovak yuqori qismi', '#d6b98c']].map(([t, c]) => <div key={t} className="px-3 py-3 text-ink" style={{ background: c }}>{t}</div>)}
            <div className="bg-slate-100 py-1 text-xs dark:bg-slate-800">qalinligi 30–35 km</div>
          </div>
          <ol className="space-y-3">
            {[['Tarkibiy qismlar doimiy aloqada', 'litosfera, gidrosfera, atmosfera, biosfera bir-biriga ta’sir qiladi'], ['Modda va energiya almashinuvi', 'okean suvi 3 000 yilda, havodagi nam 10 kunda yangilanadi'], ['Hayot va kishilik jamiyati', 'faqat geografik qobiqda organik hayot mavjud']].map(([t, s], i) => (
              <li key={t} className="flex gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ocean-600 font-bold text-white">{i + 1}</span><div><b>{t}</b><div className="text-sm text-slate-600 dark:text-slate-400">{s}</div></div></li>
            ))}
          </ol>
        </div>
      );
    case '3.2':
      return (
        <div className="-mx-2 overflow-x-auto px-2">
          <div className="min-w-[640px]">
            <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500"><span>Eski</span><span>vaqt →</span><span>Hozir</span></div>
            <div className="grid grid-cols-5 text-center text-xs font-bold"><div className="col-span-2 rounded-t-lg bg-stone-300 py-1 text-stone-800">KRIPTOZOY eoni</div><div className="col-span-3 rounded-t-lg bg-emerald-200 py-1 text-emerald-900">FANEROZOY eoni</div></div>
            <div className="grid grid-cols-5 gap-1 pt-1">
              {[['ARXEY (Ar)', '🦠', 'bakteriyalar, suvo‘tlar'], ['PROTEROZOY (Pr)', '🌊', 'yashil suvo‘tlar'], ['PALEOZOY (Pz)', '🐟', 'baliqlar, o‘simliklar, toshko‘mir'], ['MEZOZOY (Mz)', '🦕', 'dinozavrlar'], ['KAYNOZOY (Kz)', '🐘', 'sutemizuvchilar, odam']].map(([e, i, s]) => (
                <div key={e} className="rounded-xl bg-white p-2 text-center shadow-sm dark:bg-slate-800"><div className="text-xs font-extrabold">{e}</div><div className="text-3xl">{i}</div><div className="text-xs">{s}</div></div>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-[2fr_2.6fr_0.4fr] gap-1 text-center text-[11px] font-bold">
              <div className="rounded-b-lg bg-stone-200 py-1 text-stone-700">NOBIOGEN bosqich (≈ 4 mlrd yil)</div>
              <div className="rounded-b-lg bg-emerald-100 py-1 text-emerald-800">BIOGEN bosqich (570 mln yil)</div>
              <div className="rounded-b-lg bg-rose-200 py-1 text-rose-800" title="antropogen (2 mln yil)">A</div>
            </div>
            <p className="mt-1 text-xs text-slate-500">A — antropogen (2 mln yil). Sxema masshtabsiz: ustunlar kengligi davomiylikka proporsional emas.</p>
          </div>
        </div>
      );
    case '3.3':
      return (
        <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {[['≈ 250–200 mln yil avval', 'Pangeya + Pantalassa', ['PANGEYA']], ['≈ 150–100 mln yil avval', 'Lavraziya va Gondvana; Tetis', ['Lavraziya', 'Gondvana']], ['Hozirgi davr', '6 ta materik, 4 ta okean', ['Sh. Am.', 'J. Am.', 'Yevrosiyo', 'Afrika', 'Avstr.', 'Antarktida']]].map(([t, s, parts], i) => (
            <Fragment key={t as string}>
              <div className="rounded-2xl bg-sky-100 p-3 text-center dark:bg-sky-900/40">
                <div className="text-xs font-bold text-sky-800 dark:text-sky-200">{t}</div>
                <div className="my-2 flex flex-wrap justify-center gap-1">{(parts as string[]).map((p) => <span key={p} className="rounded-lg bg-amber-300 px-2 py-1 text-xs font-bold text-amber-950">{p}</span>)}</div>
                <div className="text-xs">{s}</div>
              </div>
              {i < 2 && <div className="text-center text-2xl text-slate-400">➜</div>}
            </Fragment>
          ))}
        </div>
      );
    case '3.4':
      return (
        <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-slate-300 text-xs font-semibold dark:border-slate-600">
            {[['Arktika (asosiy)', '#bfdbfe', ''], ['Subarktika (oraliq)', '#dbeafe', ''], ['Mo‘tadil (asosiy)', '#86efac', ''], ['Subtropik (oraliq)', '#d9f99d', ''], ['Tropik (asosiy)', '#fde68a', ''], ['Subekvatorial (oraliq)', '#fdba74', ''], ['Ekvatorial (asosiy)', '#f87171', 'Ekvator'], ['Subekvatorial (oraliq)', '#fdba74', ''], ['Tropik (asosiy)', '#fde68a', ''], ['Subtropik (oraliq)', '#d9f99d', ''], ['Mo‘tadil (asosiy)', '#86efac', ''], ['Subantarktika (oraliq)', '#dbeafe', ''], ['Antarktika (asosiy)', '#bfdbfe', '']].map(([t, c, l], i) => (
              <div key={i} className="flex items-center justify-between px-3 py-1 text-ink" style={{ background: c }}><span>{t}</span>{l && <span className="text-[10px] text-slate-600">— {l}</span>}</div>
            ))}
          </div>
          <div className="grid content-center gap-3">
            <div className="rounded-2xl bg-ocean-50 p-4 dark:bg-ocean-900/30"><b>7 ta ASOSIY</b><p className="text-sm">yil bo‘yi bitta havo massasi hukmron</p></div>
            <div className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-900/20"><b>6 ta ORALIQ</b><p className="text-sm">havo massasi fasllarga qarab almashadi</p></div>
            <div className="text-center font-display text-2xl font-extrabold">7 + 6 = 13</div>
          </div>
        </div>
      );
    case '3.5':
      return (
        <div className="-mx-2 overflow-x-auto px-2">
          <div className="flex min-w-[640px] gap-1">
            {[['🌴', 'Ekvatorial o‘rmonlar'], ['🦒', 'Savannalar'], ['🐪', 'Cho‘llar'], ['🌾', 'Dashtlar'], ['🌳', 'Kengbargli va aralash o‘rmonlar'], ['🌲', 'Tayga'], ['🦌', 'Tundra'], ['🐻‍❄️', 'Arktika sahrolari']].map(([i, t], k) => (
              <div key={t} className="flex-1 rounded-xl p-2 text-center text-xs font-semibold text-ink" style={{ background: ['#bbf7d0', '#fef08a', '#fde68a', '#d9f99d', '#86efac', '#6ee7b7', '#cffafe', '#e0f2fe'][k] }}><div className="text-2xl">{i}</div>{t}</div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs font-bold text-slate-500"><span>Ekvator</span><span>issiqlik kamayadi, zonalar almashinadi →</span><span>Qutb</span></div>
        </div>
      );
    case '3.6': {
      const data: [string, number][] = [['1804', 1], ['1927', 2], ['1960', 3], ['1974', 4], ['1987', 5], ['1999', 6], ['2011', 7], ['2022', 8]];
      return (
        <div>
          <div className="flex h-56 items-end gap-2 border-b-2 border-l-2 border-slate-300 px-2 pt-2 dark:border-slate-600">
            {data.map(([y, v]) => (
              <div key={y} className="flex flex-1 flex-col items-center justify-end">
                <span className="text-xs font-bold">{v}</span>
                <div className="w-full rounded-t-md bg-gradient-to-t from-ocean-600 to-leaf-400" style={{ height: `${v * 22}px` }} />
              </div>
            ))}
          </div>
          <div className="flex gap-2 px-2 pt-1">{data.map(([y]) => <span key={y} className="flex-1 text-center text-xs">{y}</span>)}</div>
          <p className="mt-2 text-xs text-slate-500">mlrd kishi. 1804–2011 — darslik ma’lumoti; 2022 — BMT ma’lumoti.</p>
        </div>
      );
    }
    default:
      return <Info4 topic={topic} />;
  }
}
