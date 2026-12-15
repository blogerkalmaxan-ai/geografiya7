import type { ReactNode } from 'react';
import { Climate511, Temps55 } from './Figures5';

/* Umumiy bloklar */
const Cards = ({ items, cols = 'sm:grid-cols-3' }: { items: [string, string, string][]; cols?: string }) => (
  <div className={`grid grid-cols-1 gap-2 ${cols}`}>
    {items.map(([i, t, s]) => (
      <div key={t} className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-white p-3 dark:border-violet-900/50 dark:bg-slate-800/60">
        <span className="text-2xl">{i}</span><div><div className="font-display font-extrabold text-violet-700 dark:text-violet-300">{t}</div><div className="text-sm">{s}</div></div>
      </div>
    ))}
  </div>
);
const Timeline = ({ items }: { items: [string, string, string][] }) => (
  <div className="-mx-2 overflow-x-auto px-2">
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(96px, 1fr))` }}>
      {items.map(([y, w, s]) => (
        <div key={y + w} className="rounded-xl bg-white p-2 text-center shadow-sm dark:bg-slate-800">
          <div className="font-display text-base font-extrabold text-violet-700 dark:text-violet-300">{y}</div><div className="text-xs font-bold">{w}</div><div className="text-xs text-slate-600 dark:text-slate-400">{s}</div>
        </div>
      ))}
    </div>
  </div>
);
const Bars = ({ items, unit, max }: { items: [string, number, string, string?][]; unit: string; max: number }) => (
  <div className="space-y-2">
    {items.map(([n, v, c, sub]) => (
      <div key={n} className="grid grid-cols-[6.5rem_1fr] items-center gap-2 text-sm">
        <span className="text-right font-semibold">{n}</span>
        <div className="relative h-7 rounded-r-lg bg-slate-100 dark:bg-slate-800">
          <div className="h-7 rounded-r-lg" style={{ width: `${Math.max(2, (v / max) * 100)}%`, background: c }} />
          <span className="absolute left-2 top-1 text-xs font-extrabold text-white mix-blend-normal" style={{ textShadow: '0 1px 2px #0008' }}>{v.toLocaleString('ru-RU')} {unit}{sub ? ` — ${sub}` : ''}</span>
        </div>
      </div>
    ))}
  </div>
);
const Steps = ({ items }: { items: [string, string][] }) => (
  <ol className="grid gap-2 sm:grid-cols-4">
    {items.map(([t, s], i) => (
      <li key={t} className="rounded-2xl border-2 border-violet-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-1 grid h-7 w-7 place-items-center rounded-full bg-violet-600 font-bold text-white">{i + 1}</div><div className="font-display font-extrabold">{t}</div><div className="text-xs text-slate-600 dark:text-slate-300">{s}</div></li>
    ))}
  </ol>
);
const Belts = ({ items }: { items: [string, string][] }) => (
  <div className="overflow-hidden rounded-2xl text-center text-sm font-bold">
    {items.map(([t, c], i) => <div key={i} className="py-1.5" style={{ background: c, color: ['#15803d', '#1d4ed8', '#172554'].includes(c) ? '#fff' : '#0b1f3a' }}>{t}</div>)}
  </div>
);

export function Idea5({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '5.1':
      return <Cards items={[['🌡', 'eng issiq materik', ''], ['🏜', 'eng katta tropik cho‘l', 'Sahroi Kabir'], ['🌊', 'Sharqiy yarimsharning eng uzun daryosi', 'Nil'], ['⛰', 'quruqlikdagi eng katta yer yorig‘i', ''], ['💎', 'olmos qazib olishda 1-o‘rin', ''], ['🌍', 'barcha yarimsharlarda joylashgan yagona materik', '']]} />;
    case '5.2':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-lime-100 p-4 text-center dark:bg-lime-900/30"><div className="font-display text-2xl font-extrabold text-lime-800 dark:text-lime-300">PAST Afrika</div><div className="font-bold">1 000 m gacha</div><div className="text-sm">Shimoliy va G‘arbiy Afrika, Sahroi Kabir, Kongo botig‘i</div></div>
          <div className="rounded-2xl bg-amber-200 p-4 text-center dark:bg-amber-900/40"><div className="font-display text-2xl font-extrabold text-amber-900 dark:text-amber-200">BALAND Afrika</div><div className="font-bold">1 000 m dan yuqori</div><div className="text-sm">Sharqiy va Janubiy Afrika: Efiopiya tog‘ligi, yassitog‘liklar</div></div>
          <p className="text-center text-sm font-semibold sm:col-span-2">Chegara: Angola — Efiopiya</p>
        </div>
      );
    case '5.3':
      return <Belts items={[['subtropik', '#fde68a'], ['tropik', '#fca5a5'], ['subekvatorial', '#bef264'], ['EKVATORIAL — 0°', '#15803d'], ['subekvatorial', '#bef264'], ['tropik', '#fca5a5'], ['subtropik', '#fde68a']]} />;
    case '5.4':
      return <Cards items={[['🌊', 'ATLANTIKA okeani havzasi', 'Nil (O‘rta dengiz), Kongo, Niger, Senegal, Oranj'], ['🌅', 'HIND okeani havzasi', 'Zambezi, Limpopo, Rufiji, Jubba'], ['🏜', 'BERK havza (ichki oqim)', 'Shari → Chad ko‘li; cho‘llardagi quruq vodiylar']]} />;
    case '5.5':
      return <Steps items={[['Xaritani o‘qing', 'shartli belgilar, masshtab, daraja to‘ri'], ['Obyektni toping', 'turi: daryo, ko‘l, tog‘, cho‘l…'], ['Diagrammani tahlil qiling', 'harorat chizig‘i va yog‘in ustunlari'], ['Xulosa chiqaring', '«Nega aynan shu yerda?»']]} />;
    case '5.6':
      return <Belts items={[['Qattiq bargli doimiy yashil o‘rmonlar', '#a3a3a3'], ['Chalacho‘l va cho‘llar', '#fde68a'], ['Savanna va siyrak o‘rmonlar', '#bef264'], ['Mavsumiy nam o‘rmonlar', '#4ade80'], ['Doimiy nam ekvatorial o‘rmonlar (1 marta)', '#15803d'], ['Mavsumiy nam o‘rmonlar', '#4ade80'], ['Savanna va siyrak o‘rmonlar', '#bef264'], ['Chalacho‘l va cho‘llar', '#fde68a'], ['Qattiq bargli doimiy yashil o‘rmonlar', '#a3a3a3']]} />;
    case '5.7':
      return <Cards cols="sm:grid-cols-2" items={[['🏜', 'SHIMOLIY', 'Atlas tog‘lari, Sahroi Kabir, savannali Sudan (Saxel)'], ['🌳', 'MARKAZIY', 'Gvineya qo‘ltig‘i, Kongo havzasi; ekvatorial o‘rmonlar'], ['🏔', 'SHARQIY', '«Afrikaning tomi»: Efiopiya tog‘ligi, yer yorig‘i, Kilimanjaro'], ['🦓', 'JANUBIY', '«kichik Afrika»: Kalaxari, Namib, Drakon tog‘lari, Madagaskar']]} />;
    case '5.8':
      return <Cards items={[['🌍', 'barcha yarimsharlarda', 'joylashgan'], ['⛵', 'Buyuk geografik kashfiyotlar', 'shu okeandan boshlangan'], ['🌀', 'qirg‘oqsiz dengizi bor', 'Sargasso'], ['⛰', 'eng uzun suvosti tizmasi', 'meridian bo‘ylab cho‘zilgan'], ['🌊', 'eng baland qalqish', 'Fandi qo‘ltig‘i (18 m gacha)'], ['🚢', 'dengiz transportida', 'birinchi o‘rinda']]} />;
    case '5.9':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {[['YOZ (iyun–avgust)', 'dengizdan quruqlikka — nam musson', '🌊 → 🏞', 'bg-sky-100 dark:bg-sky-900/30'], ['QISH (dekabr–fevral)', 'quruqlikdan dengizga — quruq musson', '🏞 → 🌊', 'bg-amber-100 dark:bg-amber-900/30']].map(([t, s, a, c]) => (
            <div key={t} className={`rounded-2xl p-4 text-center ${c}`}><div className="font-display font-extrabold">{t}</div><div className="my-2 text-3xl">{a}</div><div className="text-sm font-semibold">{s}</div></div>
          ))}
          <p className="text-center text-sm sm:col-span-2">Musson oqimi fasl sayin teskari yo‘nalishga o‘zgaradi.</p>
        </div>
      );
    case '5.10':
      return <Steps items={[['Atlasni oching', 'okean xaritasini toping'], ['Obyektni toping', 'va turini aniqlang'], ['Belgilarni taqqoslang', 'maydon, chuqurlik, sho‘rlik'], ['Xulosa', 'nega okeanlar farq qiladi?']]} />;
    case '5.11':
      return <Cards cols="sm:grid-cols-2" items={[['🌍', 'AFRIKA', 'relyef, iqlim, suvlar, zonalar'], ['🌊', 'ATLANTIKA', 'tizma, oqimlar, Sargasso'], ['🌅', 'HIND OKEANI', 'musson, Fors qo‘ltig‘i, neft'], ['🧑‍🤝‍🧑', 'INSON', 'muhofaza, milliy bog‘lar']]} />;
    case '5.12':
      return <Cards items={[['📏', 'eng kichik materik', '7,7 mln km²'], ['🏜', 'eng quruq materik', ''], ['🌏', 'butunlay Janubiy yarimsharda', ''], ['🌋', 'vulqon va hozirgi muzliklar yo‘q', ''], ['🌳', 'evkalipt va xaltali hayvonlar vatani', ''], ['🏳', 'bitta materik — bitta davlat', '']]} />;
    case '5.13':
      return (
        <div>
          <div className="flex h-10 overflow-hidden rounded-xl text-sm font-bold text-white">
            <div className="grid place-items-center bg-amber-600" style={{ width: '60%' }}>Berk havza — 60 %</div>
            <div className="grid place-items-center bg-teal-600" style={{ width: '33%' }}>Hind — 33 %</div>
            <div className="grid place-items-center bg-blue-700" style={{ width: '7%' }}>7 %</div>
          </div>
          <p className="mt-2 text-sm">Avstraliya daryo havzalari: <b>berk havza 60 %</b>, <b>Hind okeani 33 %</b>, <b>Tinch okean 7 %</b>. Krik — faqat yomg‘irdan keyin oqadigan daryo.</p>
        </div>
      );
    case '5.14':
      return <Cards items={[['🌧', 'yog‘in yetarli', 'iqlim mo‘tadil'], ['💧', 'chuchuk suv bor', 'Murrey–Darling'], ['⚓', 'portlar', 'va dengiz yo‘llari'], ['🌾', 'dehqonchilikka qulay yerlar', ''], ['🏜', 'ichkarisi — quruq cho‘l', 'aholi kam']]} />;
    case '5.15':
      return (
        <div className="grid gap-2 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-amber-100 p-3 dark:bg-amber-900/30"><div className="font-display font-extrabold">AFRIKA</div>vulqon bor · katta daryolar · Sahroi Kabir · ekvatorial o‘rmon</div>
          <div className="rounded-2xl bg-violet-100 p-3 text-center dark:bg-violet-900/30"><div className="font-display font-extrabold">IKKALASIDA</div>Gondvana · platforma · tropik cho‘llar · savanna</div>
          <div className="rounded-2xl bg-sky-100 p-3 text-right dark:bg-sky-900/30"><div className="font-display font-extrabold">AVSTRALIYA</div>xaltalilar · evkalipt · kriklar · vulqon yo‘q · eng quruq</div>
        </div>
      );
    case '5.16':
      return <Cards items={[['📏', 'eng katta', 'Yer yuzasining 1/3 qismi'], ['🕳', 'eng chuqur', 'Mariana cho‘kmasi'], ['🌡', 'eng issiq', 'ekvator yaqinida eng keng'], ['🌋', '«olovli halqa»', 'vulqon va zilzilalar'], ['🏝', 'orollari eng ko‘p', ''], ['🐟', 'dunyo baliq ovining yarmi', '']]} />;
    case '5.17':
      return <Cards items={[['🏔', 'MELANEZIYA — «qora orollar»', 'Yangi Gvineya, Solomon, Fiji, Yangi Kaledoniya; asosan materik orollari'], ['🪸', 'MIKRONEZIYA — «kichik orollar»', 'Mariana, Karolina, Marshall, Gilbert; asosan marjon orollari'], ['🌋', 'POLINEZIYA — «ko‘p orollar»', 'Gavayi, Samoa, Taiti, Tuamotu, Pasxa oroli; vulqon va marjon orollari']]} />;
    case '5.18':
      return <Steps items={[['Atlasdan toping', 'okean va orollarni'], ['Orol turini aniqlang', 'kelib chiqishiga ko‘ra'], ['Uch okeanni taqqoslang', 'bir xil belgilar bo‘yicha'], ['Xulosa yozing', '']]} />;
    case '5.19':
      return <Cards items={[['🥶', 'eng sovuq', '−89,2 °C (Vostok stansiyasi)'], ['⛰', 'o‘rtacha balandligi eng katta', '≈ 2 000 m'], ['🧊', 'yuzasining 99 % i muz', ''], ['💧', 'chuchuk suvning katta qismi', 'muzda'], ['🌬', 'eng kuchli shamollar', ''], ['🕊', 'hech bir davlatga tegishli emas', 'fan va tinchlik materigi']]} />;
    case '5.20':
      return <Cards cols="sm:grid-cols-2" items={[['🌐', 'qutbiy kenglikda', 'Quyosh past, qishda qutbiy tun'], ['🪞', 'oppoq qor', 'Quyosh issiqligining 90 % ini qaytaradi'], ['⛰', 'o‘rtacha balandligi ≈ 2 000 m', 'yuqorida havo sovuq'], ['🌀', 'sovuq havo og‘ir', 'yuqori bosim, quruq havo']]} />;
    case '5.21':
      return <Cards items={[['🌧', 'eng sernam materik', ''], ['🌊', 'eng sersuv daryo', 'Amazonka'], ['⛰', 'eng uzun tog‘ tizmasi', 'And (≈ 9 000 km)'], ['💦', 'eng baland sharshara', 'Anxel (979 m)'], ['🏔', 'eng baland tog‘ ko‘li', 'Titikaka (3 812 m)'], ['🌳', '«sayyora o‘pkasi»', 'Amazoniya o‘rmonlari']]} />;
    case '5.22':
      return <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Eng uzun daryolar, km</div><Bars max={6992} unit="km" items={[['Amazonka', 6992, '#1d4ed8', 'Ukayali bilan'], ['Parana', 4380, '#2563eb'], ['San-Fransisku', 2830, '#0891b2'], ['Orinoko', 2740, '#0d9488']]} /></div>;
    case '5.23':
      return <Steps items={[['Koordinatalarni aniqlang', 'chekka nuqtalar'], ['Gradusni km ga aylantiring', '1° ≈ 111 km'], ['Sayyohlar xizmatini yozing', 'jadvalga'], ['Afrika bilan taqqoslang', 'xulosa chiqaring']]} />;
    case '5.24':
      return <Cards cols="sm:grid-cols-2" items={[['🌳', 'selva — ekvatorial o‘rmonlar', 'anakonda, yaguar, yalqov'], ['🌾', 'savannalar (llanos, kampos)', 'chumolixo‘r, pekar'], ['🌱', 'pampa — dashtlar', 'pampa bug‘usi, nandu'], ['🏜', 'Patagoniya — chalacho‘llar', 'nutriya, zirhli hayvonlar']]} />;
    case '5.25':
      return <Cards cols="sm:grid-cols-2" items={[['🏔', 'TOG‘LI G‘ARB', 'And tog‘lari: Shimoliy, Markaziy, Janubiy And; zilzila, vulqon, balandlik mintaqalari'], ['🌳', 'TEKISLIKLI SHARQ', 'Orinoko tekisligi, Amazoniya, Gviana va Braziliya yassitog‘liklari, pampa, Patagoniya']]} />;
    case '5.26':
      return <Cards items={[['🏝', 'eng katta orol', 'Grenlandiya (2,2 mln km²)'], ['🧊', 'eng katta arxipelag', 'Kanada-Arktika'], ['🏜', 'eng mashhur dara', 'Katta Kanyon'], ['🕳', 'eng uzun g‘or', 'Mamont g‘ori'], ['🌊', 'eng baland qalqish', 'Fandi qo‘ltig‘i (18 m)'], ['🏞', 'birinchi milliy bog‘', 'Yelloustoun (1872)']]} />;
    case '5.27':
      return <Cards cols="sm:grid-cols-2" items={[['🥶', 'Arktika havosi (sovuq)', 'shimoldan to‘siqsiz kiradi'], ['🌧', 'Tinch okean nam havosi', 'Kordilyerada to‘xtaydi'], ['🌴', 'tropik havo (issiq, nam)', 'Meksika qo‘ltig‘idan keladi'], ['🌪', 'dovul va tornado', 'havo massalari tekislikda to‘qnashadi']]} />;
    case '5.28':
      return <Cards items={[['🧊', 'Arktika cho‘llari', 'oq ayiq, morj, qo‘yho‘kiz'], ['🦌', 'tundra', 'karibu, oq tulki, mox va lishayniklar'], ['🌲', 'tayga', 'qora qarag‘ay, los, Kanada silovsini, bobr'], ['🍁', 'aralash va keng bargli o‘rmon', 'zarang, eman, magnoliya'], ['🦬', 'preriya (dasht)', 'bizon, chalov, bizon o‘ti'], ['🌵', 'cho‘l', 'kaktus, yukka, qalqondor']]} />;
    case '5.29':
      return <Steps items={[['Xarita va globusni solishtiring', ''], ['Chekka nuqtalarni tutashtiring', ''], ['Yo‘ldagi obyektlarni yozing', ''], ['Ikki Amerikani taqqoslang', '']]} />;
    case '5.30':
      return <Cards cols="sm:grid-cols-2" items={[['🧊', 'Arktika orollari', 'Grenlandiya, Kanada-Arktika arxipelagi'], ['🌾', 'Sharq', 'Lavrentiy qirlari, Markaziy va Buyuk tekisliklar, Appalachi'], ['⛰', 'Kordilyera', 'Alyaska, Kanada va AQSH Kordilyerasi, Katta Havza'], ['🌴', 'Markaziy Amerika', 'Yukatan, bo‘yin, Kuba, Gaiti, Yamayka']]} />;
    case '5.31':
      return <Cards items={[['📏', 'eng kichik okean', '≈ 15 mln km²'], ['📉', 'eng sayoz', 'o‘rtacha chuqurligi ≈ 1 200 m'], ['🥶', 'eng sovuq', 'yuzasi −1…−2 °C'], ['🏔', 'shelf eng keng', 'maydonining katta qismi'], ['🌙', 'qutbiy tun va kun', 'yarim yildan'], ['🧂', 'eng chuchuk', 'daryolar ko‘p suv quyadi']]} />;
    case '5.32':
      return <Cards cols="sm:grid-cols-2" items={[['⛰', 'RELYEF', 'Kordilyera, Appalachi'], ['🌡', 'IQLIM', 'ekvatorialdan boshqa hamma mintaqa'], ['🌊', 'SUVLAR', 'Missisipi, Buyuk ko‘llar, Niagara'], ['🧊', 'SH. MUZ OKEANI', 'shelf, Lomonosov, muzlar']]} />;
    case '5.33':
      return <Cards items={[['📐', 'eng katta materik', '54,6 mln km² (quruqlikning 1/3 qismi)'], ['🏔', 'eng baland cho‘qqi — Jomolungma', '14 ta «sakkiz minglik»ning hammasi'], ['🥶', 'Shimoliy yarimshar «sovuqlik qutbi»', 'Oymyakon'], ['🏜', 'eng katta yarimorol', 'Arabiston'], ['💧', 'eng katta ko‘l — Kaspiy', 'eng chuqur ko‘l — Baykal'], ['🌐', 'Shimoliy yarimsharning barcha iqlim mintaqalari', '']]} />;
    case '5.34':
      return <Cards items={[['🧱', 'Qadimgi platformalar', 'Sharqiy Yevropa, Sibir, Hindiston, Xitoy-Koreya → tekislik, yassitog‘lik; ⛏ temir rudasi, olmos; ustida — neft, gaz, ko‘mir'], ['🪨', 'Yosh plitalar', 'G‘arbiy Sibir, Turon, Hind-Gang → pasttekislik; ⛏ neft, gaz (cho‘kindi jinslar)'], ['🌋', 'Burmali mintaqalar', 'Alp-Himolay, Tinch okean halqasi → yosh baland tog‘lar, vulqon, zilzila; ⛏ rangli metallar, oltin']]} />;
    case '5.35':
      return <Cards items={[['🌐', 'geografik kenglik', 'shimoldan janubga juda uzun'], ['🌊', 'okeanlar', 'g‘arbda Atlantika havosi, sharqda musson'], ['⛰', 'relyef', 'Alp, Kavkaz, Himolay sovuq havoni to‘sadi'], ['🧭', 'materik kattaligi', 'ichkariga nam yetib bormaydi'], ['🌀', 'qishki Osiyo antisikloni', 'quruq, ochiq, sovuq'], ['🌡', 'Golfstrim', 'G‘arbiy Yevropaga iliqlik']]} />;
    case '5.36':
      return <Belts items={[['Arktika — yil bo‘yi sovuq; qishi −40 °C', '#e0f2fe'], ['Subarktika — yozi qisqa, salqin; qishi uzoq', '#bae6fd'], ['Mo‘tadil — g‘arbda dengiz, ichkarida kontinental, sharqda musson', '#86efac'], ['Subtropik — O‘rta dengiz, kontinental, musson tiplari', '#fde68a'], ['Tropik — yil bo‘yi issiq va quruq', '#fbbf24'], ['Subekvatorial — yozgi musson yomg‘irlari', '#4ade80'], ['Ekvatorial — yil bo‘yi issiq va nam', '#15803d']]} />;
    case '5.37':
      return <Cards items={[['🧊', 'Shimoliy Muz okeani', 'Ob, Yenisey, Lena, Pechora'], ['🌊', 'Tinch okean', 'Amur, Xuanxe, Yanszi, Mekong'], ['🐘', 'Hind okeani', 'Hind, Gang, Braxmaputra, Dajla, Frot'], ['⛵', 'Atlantika', 'Dunay, Reyn, Dnepr, Elba'], ['🏜', 'berk havza', 'Volga, Amudaryo, Sirdaryo, Ili, Tarim']]} />;
    case '5.38':
      return <Steps items={[['Globusda eng qisqa yo‘lni toping', ''], ['Shamol yo‘nalishini hisobga oling', ''], ['Chekka nuqtalarni tutashtiring', ''], ['Yo‘ldagi obyekt va zonalarni yozing', '']]} />;
    case '5.39':
      return <Cards items={[['🧊', 'Arktika sahrolari', 'mox, lishaynik; oq ayiq, morj'], ['🦌', 'tundra', 'pakana qayin, mox; shimol bug‘usi, lemming'], ['🌲', 'tayga', 'qarag‘ay, kedr, tilog‘och; qo‘ng‘ir ayiq, silovsin'], ['🌾', 'dasht', 'betaga, shuvoq; sayg‘oq, sug‘ur'], ['🐫', 'cho‘l', 'saksovul, yantoq; jayron, tuya'], ['🐼', 'musson o‘rmoni', 'kameliya; panda, gibbon']]} />;
    case '5.40':
      return <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Aholi soni, 2020-yil (mln kishi)</div><Bars max={4626} unit="mln" items={[['Osiyo', 4626, '#dc2626'], ['Afrika', 1340, '#d97706'], ['Yevropa', 747, '#2563eb'], ['Shimoliy Amerika', 592, '#16a34a'], ['Avstraliya va Okeaniya', 43, '#7c3aed']]} /></div>;
    case '5.41':
      return (
        <div className="grid grid-cols-2 gap-1 text-sm sm:grid-cols-3">
          {['Shimoliy Yevropa', 'O‘rta Yevropa', 'Janubiy Yevropa', 'Sharqiy Yevropa', 'G‘arbiy Sibir', 'Sharqiy Sibir', 'Uzoq Sharq', 'Janubi-g‘arbiy Osiyo', 'Old Osiyo', 'O‘rta Osiyo', 'Markaziy Osiyo', 'Sharqiy Osiyo', 'Janubiy Osiyo', 'Janubi-sharqiy Osiyo'].map((n, i) => <div key={n} className="rounded-lg bg-white px-2 py-1 shadow-sm dark:bg-slate-800"><b className="mr-1 text-violet-600">{i + 1}</b>{n}</div>)}
        </div>
      );
    case '5.42':
      return <Steps items={[['Rasm yoki vaziyatni ko‘rib chiqing', ''], ['Tabiiy yoki antropogen ekanini aniqlang', ''], ['Ijobiy va salbiy ta’sirni yozing', ''], ['Xaritada materik va okeanlarni toping', '']]} />;
    case '5.43':
      return <Cards cols="sm:grid-cols-2" items={[['⛰', 'RELYEF', 'Himolay, Tibet, tekisliklar'], ['🌡', 'IQLIM', '8 ta mintaqa, sovuqlik qutbi'], ['💧', 'SUVLAR', 'Kaspiy, Baykal, Yanszi'], ['🌲', 'ZONALAR', 'Arktika sahrosidan ekvatorgacha']]} />;
    default:
      return null;
  }
}

export function Info5({ topic }: { topic: string }): ReactNode {
  switch (topic) {
    case '5.1':
      return <Timeline items={[['XIV asr', 'Ibn Battuta', 'Shimoliy va Sharqiy Afrika, Nil havzasi'], ['1487', 'B. Dias', 'Yaxshi Umid burnigacha'], ['1498', 'Vasko da Gama', 'Afrikani aylanib Hindistonga'], ['1841–1873', 'D. Livingston', 'Zambezi, Viktoriya sharsharasi'], ['1874–1877', 'G. M. Stenli', 'Viktoriya ko‘li, Kongo daryosi'], ['1876–1886', 'V. Yunker', 'Markaziy va Sharqiy Afrika'], ['1926–1927', 'N. Vavilov', 'Efiopiya — bug‘doy vatani']]} />;
    case '5.2':
      return (
        <div>
          <svg viewBox="0 0 520 170" className="w-full rounded-xl" role="img" aria-label="Gorst va graben sxemasi">
            <rect width="520" height="170" fill="#e0f2fe" />
            <path d="M0 60 L170 60 L190 110 L330 110 L350 60 L520 60 L520 170 L0 170Z" fill="#c08457" stroke="#5b4636" />
            <path d="M190 110 L330 110 L325 95 Q260 85 195 95Z" fill="#3b82f6" />
            <line x1="170" y1="60" x2="200" y2="170" stroke="#dc2626" strokeWidth="2" strokeDasharray="5 4" /><line x1="350" y1="60" x2="320" y2="170" stroke="#dc2626" strokeWidth="2" strokeDasharray="5 4" />
            <g fontSize="12" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
              <text x="85" y="50">GORST</text><text x="85" y="140" fontSize="10" fill="#fff">ko‘tarilgan palaxsa</text><text x="435" y="50">GORST</text>
              <text x="260" y="140" fill="#fff">GRABEN</text><text x="260" y="104" fontSize="10" fill="#fff">ko‘l (Tanganika)</text>
              <text x="85" y="160" fontSize="10" fill="#fff">← plita uzoqlashadi</text><text x="435" y="160" fontSize="10" fill="#fff">plita uzoqlashadi →</text>
            </g>
            <text x="430" y="30" fontSize="22">🌋</text>
          </svg>
          <p className="mt-2 text-sm">Yoriq Qizil dengizdan Efiopiya orqali Zambezi quyi oqimigacha cho‘zilgan; tez-tez zilzila va vulqonlar bo‘ladi.</p>
        </div>
      );
    case '5.3':
      return <Cards cols="sm:grid-cols-2" items={[['🌐', 'Geografik o‘rni', 'katta qismi tropiklar orasida; Quyosh yiliga 2 marta zenitda'], ['🌀', 'Havo bosimi va massalari', 'ekvatorda past bosim — yog‘in ko‘p; tropiklarda yuqori bosim — cho‘llar'], ['⛰', 'Relyef', 'tog‘larning shamolga qaragan yonbag‘rida yog‘in ko‘p (Kamerun — 10 000 mm gacha)'], ['🌊', 'Okean oqimlari', 'sovuq Kanar va Benguela oqimlari qirg‘oqda cho‘l hosil qiladi']]} />;
    case '5.4':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Eng uzun daryolar, km</div><Bars max={6671} unit="km" items={[['Nil', 6671, '#2563eb', 'O‘rta dengiz'], ['Kongo', 4320, '#0891b2', 'Atlantika'], ['Niger', 4160, '#0d9488', 'Gvineya qo‘ltig‘i'], ['Zambezi', 2660, '#7c3aed', 'Hind okeani']]} /></div>
          <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Ko‘llar chuqurligi, m</div><Bars max={1470} unit="m" items={[['Tanganika', 1470, '#1d4ed8', 'yer yorig‘ida'], ['Nyasa', 706, '#2563eb', 'yer yorig‘ida'], ['Viktoriya', 40, '#38bdf8', 'o‘rtacha; eng katta'], ['Chad', 7, '#7dd3fc', '4–7 m; berk havza']]} /></div>
        </div>
      );
    case '5.5':
      return <Temps55 />;
    case '5.6':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="overflow-hidden rounded-2xl text-sm"><div className="bg-emerald-800 px-3 py-1 font-bold text-white">Ekvatorial o‘rmon yaruslari</div>
            {[['35–50 m: seyba, palmalar', '#166534'], ['o‘rta yarus: moyli palma', '#15803d'], ['quyi yarus: paporotnik, lianalar', '#22c55e'], ['o‘tlar va butalar', '#86efac'], ['qizil-sariq ferralit tuproq', '#c2410c']].map(([t, c]) => <div key={t} className="px-3 py-1.5 font-semibold" style={{ background: c, color: c === '#86efac' ? '#0b1f3a' : '#fff' }}>{t}</div>)}
          </div>
          <div className="rounded-2xl bg-lime-50 p-3 dark:bg-lime-900/20"><div className="mb-2 font-bold">Savanna hayvonlari</div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">{[['🦒', 'jirafa'], ['🦓', 'zebra'], ['🐘', 'fil'], ['🦁', 'sher'], ['🦏', 'karkidon'], ['🐊', 'Nil timsohi'], ['🦛', 'begemot'], ['🦩', 'marabu, tuyaqush']].map(([e, n]) => <div key={n}><div className="text-2xl">{e}</div>{n}</div>)}</div>
            <p className="mt-2 text-center text-xs font-semibold">40 turdan ortiq antilopa</p>
          </div>
        </div>
      );
    case '5.7':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-rose-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-rose-600">Muammolar</div>
            <ul className="space-y-1 text-sm">{['🪓 o‘rmonlar kesilib, ekinzorlarga aylanmoqda', '🏜 cho‘llanish: 50 yilda Sahroi Kabir 650 ming km² kengaydi', '🎯 ov: fil, karkidon, gorilla kamaymoqda', '⛏ konlar atrof-muhitga zarar yetkazmoqda'].map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-2xl border-2 border-emerald-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-emerald-600">Yechimlar</div>
            <ul className="space-y-1 text-sm">{['🏞 392 ta milliy bog‘ va qo‘riqxona', '🌳 «Buyuk yashil devor» — Saxel bo‘ylab o‘rmon', '🚫 brakonerlikka qarshi qonunlar', '📚 ekologik ta’lim va ekoturizm'].map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      );
    case '5.8':
      return (
        <div>
          <svg viewBox="0 0 520 170" className="w-full rounded-xl" role="img" aria-label="O‘rta Atlantika tizmasi sxemasi">
            <rect width="520" height="170" fill="#bae6fd" /><line x1="0" y1="30" x2="520" y2="30" stroke="#1d4ed8" strokeWidth="2" />
            <path d="M0 30 L40 30 L60 120 L200 130 L250 70 L260 20 L270 70 L320 130 L460 120 L480 30 L520 30 L520 170 L0 170Z" fill="#a8835a" stroke="#5b4636" />
            <path d="M252 62 L260 160 L268 62" fill="#dc2626" opacity=".5" />
            <g fontSize="11" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
              <text x="40" y="20">Amerika</text><text x="480" y="20">Afrika / Yevropa</text><text x="260" y="14">Islandiya</text>
              <text x="130" y="150" fill="#fff">abissal tekislik</text><text x="390" y="150" fill="#fff">abissal tekislik</text>
              <text x="160" y="100">← plita</text><text x="360" y="100">plita →</text><text x="260" y="165" fill="#fff" fontSize="10">rift va vulqonlar</text>
            </g>
          </svg>
          <p className="mt-2 text-sm">Tizmada magma chiqib, yangi okean tubi hosil bo‘ladi: okean yiliga bir necha santimetrga kengayadi.</p>
        </div>
      );
    case '5.9':
      return <Cards cols="sm:grid-cols-2" items={[['🌡', 'eng issiq qo‘ltiq', 'Fors qo‘ltig‘i'], ['🧂', 'eng sho‘r dengiz', 'Qizil dengiz (42 ‰)'], ['🛢', 'neft-gaz qazib olish va tashishda', '1-o‘rin'], ['🏝', 'vulqon va marjon orollari', ''], ['🌀', 'musson oqimlari', 'yo‘nalishini o‘zgartiradi'], ['🦪', 'marvarid va dur yig‘ishda', 'yetakchi'], ['🗻', 'eng qalin cho‘kindi', 'Gang suvosti deltasi'], ['🌏', 'asosiy qismi', 'Janubiy yarimsharda']]} />;
    case '5.10':
      return (
        <div className="space-y-3">
          {[['Maydoni, mln km²', 91.7, 76.2, 100], ['Eng chuqur joyi, m', 8742, 7729, 9000], ['Eng sho‘r dengizi, ‰', 39, 42, 45]].map(([t, a, h, m]) => (
            <div key={t as string}><div className="mb-1 text-xs font-bold text-slate-500">{t}</div><Bars max={m as number} unit="" items={[['Atlantika', a as number, '#2563eb'], ['Hind', h as number, '#0d9488']]} /></div>
          ))}
          <p className="text-xs text-slate-500">Atlantikada eng sho‘r — O‘rta dengiz (37–39 ‰), Hind okeanida — Qizil dengiz (42 ‰)</p>
        </div>
      );
    case '5.11':
      return <div><Climate511 /><p className="mt-1 text-sm">Ikki shahar: biri Afrika janubida, ikkinchisi ekvator yaqinida. Diagrammalarga qarab qaysi biri qaysi ekanini aniqlang.</p></div>;
    case '5.12':
      return (
        <div>
          <svg viewBox="0 0 540 170" className="w-full rounded-xl" role="img" aria-label="Avstraliya relyefi kesmasi">
            <rect width="540" height="170" fill="#e0f2fe" /><rect y="110" width="40" height="60" fill="#3b82f6" /><rect x="500" y="110" width="40" height="60" fill="#3b82f6" />
            <path d="M40 110 L60 80 L120 75 L150 60 L175 72 L210 80 L240 100 L300 118 L330 122 L360 112 L400 95 L440 50 L460 30 L480 60 L500 110 L500 170 L40 170Z" fill="#c08457" stroke="#5b4636" />
            <g fontSize="10.5" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
              <text x="130" y="20">G‘ARBIY YASSITOG‘LIK</text><text x="150" y="50" fontSize="9">Makdonnell (Zil — 1 510 m)</text>
              <text x="300" y="20">MARKAZIY PASTTEKISLIK</text><text x="320" y="145" fontSize="9" fill="#fff">Eyr Nord ko‘li −16 m</text>
              <text x="450" y="20">KATTA SUVAYIRG‘ICH</text><text x="455" y="25" fontSize="9" dy="10">Kossyushko — 2 228 m</text>
              <text x="20" y="160" fontSize="8" fill="#fff">Hind ok.</text><text x="520" y="160" fontSize="8" fill="#fff">Tinch ok.</text>
            </g>
          </svg>
          <p className="mt-1 text-xs text-slate-500">G‘arbdan sharqqa kesma (sxematik)</p>
        </div>
      );
    case '5.13':
      return <Cards cols="sm:grid-cols-2" items={[['🦘', 'kenguru', 'bolasini xaltada o‘stiradi'], ['🐨', 'koala', 'evkalipt barglari bilan oziqlanadi'], ['🦆', 'o‘rdakburun', 'tuxum qo‘yadigan sutemizuvchi'], ['🦔', 'yexidna', 'tuxum qo‘yadigan sutemizuvchi'], ['🐻', 'vombat', 'xaltali «kemiruvchi»'], ['😈', 'xaltali iblis', 'Tasmaniyada'], ['🐦', 'emu', 'uchmaydigan katta qush'], ['🦜', 'lirodum va to‘tilar', 'rang-barang qushlar']]} />;
    case '5.14':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-rose-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-rose-600">Inson ta’siri</div>
            <ul className="space-y-1 text-sm">{['🐇 1859-yilda keltirilgan quyonlar yaylovlarni yeb bitirdi', '🐺 xaltali bo‘ri butunlay qirilib ketdi (1936)', '🌾 o‘rmon va butazorlar o‘rnida bug‘doyzor, uzumzor', '🏭 konlar va shaharlar — antropogen landshaft'].map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-2xl border-2 border-emerald-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-emerald-600">Muhofaza</div>
            <ul className="space-y-1 text-sm">{['🏞 milliy bog‘lar: Kakadu, Kossyushko, Lichfild', '🪸 Buyuk To‘siq rifi — YUNESKO merosi', '🚧 «Dingo devori» — 5 600 km dan uzun to‘siq', '🦘 noyob turlarni qayta ko‘paytirish'].map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      );
    case '5.15':
      return (
        <div className="space-y-3">
          {[['Maydoni, mln km²', 30.3, 7.7, 32], ['Eng baland nuqtasi, m', 5895, 2228, 6000], ['Eng past nuqtasi (sathdan past), m', 153, 16, 160]].map(([t, a, u, m]) => (
            <div key={t as string}><div className="mb-1 text-xs font-bold text-slate-500">{t}</div><Bars max={m as number} unit="" items={[['Afrika', a as number, '#d97706'], ['Avstraliya', u as number, '#0284c7']]} /></div>
          ))}
        </div>
      );
    case '5.16':
      return <Bars max={11022} unit="m" items={[['Mariana', 11022, '#172554'], ['Tonga', 10882, '#1e3a8a'], ['Kermadek', 10047, '#1d4ed8'], ['Kuril-Kamchatka', 9783, '#2563eb'], ['Puerto-Riko', 8742, '#60a5fa', 'Atlantika']]} />;
    case '5.17':
      return (
        <div className="grid gap-2 sm:grid-cols-3">
          {[['1', 'Vulqon oroli atrofida marjon rifi o‘sadi', 'M10 70 L60 30 L110 70Z'], ['2', 'Orol asta cho‘kadi, rif esa yuqoriga o‘sadi', 'M30 70 L60 50 L90 70Z'], ['3', 'Orol suv ostida qoladi — halqasimon atoll va lagun', '']].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl bg-white p-2 text-center text-sm dark:bg-slate-800/60">
              <svg viewBox="0 0 120 80" className="mx-auto h-20"><rect y="45" width="120" height="35" fill="#60a5fa" />{d && <path d={d} fill="#a16207" />}<rect x="8" y={n === '3' ? 40 : 55} width="14" height={n === '3' ? 12 : 8} fill="#f472b6" /><rect x="98" y={n === '3' ? 40 : 55} width="14" height={n === '3' ? 12 : 8} fill="#f472b6" />{n === '3' && <rect x="22" y="47" width="76" height="6" fill="#7dd3fc" />}</svg>
              <b>{n}.</b> {t}
            </div>
          ))}
          <p className="text-xs text-slate-500 sm:col-span-3">pushti — marjon rifi, jigarrang — vulqon</p>
        </div>
      );
    case '5.18':
      return (
        <div className="space-y-3">
          <div><div className="mb-1 text-xs font-bold text-slate-500">Maydoni, mln km²</div><Bars max={180} unit="" items={[['Tinch', 178.7, '#1d4ed8'], ['Atlantika', 91.7, '#2563eb'], ['Hind', 76.2, '#0d9488']]} /></div>
          <div><div className="mb-1 text-xs font-bold text-slate-500">Eng chuqur joyi, m</div><Bars max={11022} unit="" items={[['Tinch', 11022, '#1d4ed8'], ['Atlantika', 8742, '#2563eb'], ['Hind', 7729, '#0d9488']]} /></div>
        </div>
      );
    case '5.19':
      return (
        <div>
          <svg viewBox="0 0 540 170" className="w-full rounded-xl" role="img" aria-label="Antarktida muz qalqoni kesmasi">
            <rect width="540" height="170" fill="#e0f2fe" /><rect y="110" width="540" height="60" fill="#3b82f6" />
            <path d="M30 110 Q270 -10 510 110Z" fill="#f8fafc" stroke="#94a3b8" />
            <path d="M30 110 L80 135 L150 125 L220 145 L300 130 L380 150 L450 128 L510 110 L510 170 L30 170Z" fill="#a16207" />
            <path d="M330 70 L345 40 L360 70Z" fill="#78716c" />
            <path d="M515 112 L535 112 L530 128 L518 126Z" fill="#f8fafc" stroke="#94a3b8" />
            <line x1="0" y1="110" x2="540" y2="110" stroke="#1d4ed8" strokeDasharray="5 4" />
            <g fontSize="10.5" fontWeight="700" fill="#0b1f3a" textAnchor="middle">
              <text x="200" y="40">muz gumbazi</text><text x="345" y="32">nunatak</text><text x="536" y="104" textAnchor="end">aysberg</text>
              <text x="270" y="92">muz qalinligi o‘rtacha ≈ 2 km, 4 km dan ham ortiq</text>
              <text x="270" y="162" fill="#fff">muz ostidagi yer yuzasining katta qismi dengiz sathidan past</text>
              <text x="60" y="105" fill="#1d4ed8" textAnchor="start">dengiz sathi</text>
            </g>
          </svg>
          <p className="mt-1 text-xs text-slate-500">Sxematik kesma</p>
        </div>
      );
    case '5.20':
      return (
        <div>
          <div className="flex flex-wrap items-center justify-center gap-1 text-center text-xs font-semibold">
            {[['🦠', 'fitoplankton'], ['🦐', 'krill'], ['🐟', 'baliq'], ['🐧', 'pingvin'], ['🦭', 'tyulen'], ['🐋', 'kasatka']].map(([e, n], i) => <span key={n} className="flex items-center gap-1">{i > 0 && <span className="text-lg text-slate-400">→</span>}<span className="rounded-xl bg-white px-2 py-1 shadow-sm dark:bg-slate-800"><span className="block text-2xl">{e}</span>{n}</span></span>)}
          </div>
          <p className="mt-2 text-center text-sm">Ko‘k kit esa to‘g‘ridan-to‘g‘ri krill bilan oziqlanadi. Krill kamaysa, butun zanjir buziladi.</p>
        </div>
      );
    case '5.21':
      return (
        <div>
          <svg viewBox="0 0 540 170" className="w-full rounded-xl" role="img" aria-label="Janubiy Amerika relyefi kesmasi">
            <rect width="540" height="170" fill="#e0f2fe" /><rect y="135" width="30" height="35" fill="#3b82f6" /><rect x="510" y="135" width="30" height="35" fill="#3b82f6" />
            <path d="M30 135 L60 110 L80 20 L100 60 L120 50 L140 120 L200 128 L330 130 L370 110 L420 95 L470 100 L510 135 L510 170 L30 170Z" fill="#c08457" stroke="#5b4636" />
            <ellipse cx="111" cy="52" rx="8" ry="3" fill="#3b82f6" />
            <g fontSize="10" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
              <text x="80" y="14">Akonkagua 6 961 m</text><text x="140" y="45">Titikaka 3 812 m</text><text x="95" y="100">AND TOG‘LARI</text><text x="50" y="128" fontSize="8">Atakama</text>
              <text x="265" y="120">AMAZONIYA PASTTEKISLIGI</text><text x="440" y="88">BRAZILIYA YASSITOG‘LIGI</text>
              <text x="15" y="162" fontSize="8" fill="#fff">Tinch</text><text x="525" y="162" fontSize="8" fill="#fff">Atl.</text>
            </g>
          </svg>
          <p className="mt-1 text-xs text-slate-500">← yosh, zilzilali tog‘lar | qadimgi platforma → (sxematik)</p>
        </div>
      );
    case '5.22':
      return <Cards cols="sm:grid-cols-2" items={[['🌐', 'katta qismi ekvator va tropiklar orasida', ''], ['🌬', 'Atlantikadan nam passatlar esadi', ''], ['⛰', 'sharqda baland tog‘ yo‘q', 'nam havo ichkariga kiradi'], ['🏔', 'And tog‘lari namni to‘xtatib', 'yog‘in beradi'], ['🧊', 'Tinch okean bo‘yida sovuq Peru oqimi', 'Atakama cho‘li'], ['🌊', 'Amazonka', 'sayyoramizning eng sersuv daryosi']]} />;
    case '5.23':
      return (
        <div className="space-y-3">
          {[['Maydoni, mln km²', 30.3, 17.8, 32], ['Eng baland nuqtasi, m', 5895, 6961, 7000], ['Eng uzun daryosi, km', 6671, 6992, 7000]].map(([t, a, u, m]) => (
            <div key={t as string}><div className="mb-1 text-xs font-bold text-slate-500">{t}</div><Bars max={m as number} unit="" items={[['Afrika', a as number, '#d97706'], ['Janubiy Amerika', u as number, '#16a34a']]} /></div>
          ))}
        </div>
      );
    case '5.24':
      return <Belts items={[['4 500 m dan yuqori — abadiy qor va muzliklar', '#f8fafc'], ['3 500–4 500 m — tog‘ o‘tloqlari — paramos', '#fde68a'], ['2 000–3 500 m — pakana o‘rmon, ekinzorlar', '#bef264'], ['1 000–2 000 m — tog‘ nam o‘rmonlari (kofe, kakao)', '#4ade80'], ['0–1 000 m — nam ekvatorial o‘rmonlar (selva)', '#15803d']]} />;
    case '5.25':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-rose-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-rose-600">Inson ta’siri</div>
            <ul className="space-y-1 text-sm">{['🪓 Amazoniya o‘rmonlari kesilmoqda — «sayyora o‘pkasi» xavf ostida', '🐄 o‘rmon o‘rnida yaylov va soya plantatsiyalari', '⛏ oltin va boshqa konlar daryolarni ifloslantirmoqda', '🔥 o‘rmon yong‘inlari'].map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-2xl border-2 border-emerald-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-emerald-600">Muhofaza</div>
            <ul className="space-y-1 text-sm">{['🏞 200 ga yaqin milliy bog‘ va qo‘riqxona', '🐢 Galapagos — evolyutsiya «muzeyi»', '🌳 Jau milliy bog‘i — YUNESKO merosi', '🤝 Amazoniyani asrash bo‘yicha xalqaro hamkorlik'].map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      );
    case '5.26':
      return (
        <div>
          <svg viewBox="0 0 540 170" className="w-full rounded-xl" role="img" aria-label="Shimoliy Amerika relyefi kesmasi">
            <rect width="540" height="170" fill="#e0f2fe" /><rect y="130" width="30" height="40" fill="#3b82f6" /><rect x="510" y="130" width="30" height="40" fill="#3b82f6" />
            <path d="M30 130 L55 60 L75 100 L95 30 L120 90 L140 150 L160 95 L190 105 L260 112 L330 120 L380 125 L420 95 L445 70 L470 100 L510 130 L510 170 L30 170Z" fill="#c08457" stroke="#5b4636" />
            <g fontSize="10" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
              <text x="95" y="22">KORDILYERA</text><text x="150" y="165" fontSize="8.5" fill="#fff">Ajal vodiysi −86 m</text><text x="250" y="100">BUYUK TEKISLIKLAR</text><text x="360" y="112">Missisipi</text><text x="445" y="58">APPALACHI</text><text x="445" y="46" fontSize="8.5">Mitchell 2 037 m</text>
            </g>
          </svg>
          <p className="mt-1 text-xs text-slate-500">Tinch okean ← yosh, zilzilali tog‘lar | platforma, qadimgi tog‘lar → Atlantika (sxematik)</p>
        </div>
      );
    case '5.27':
      return <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Yirik daryolar, km</div><Bars max={6000} unit="km" items={[['Missisipi', 6000, '#1d4ed8', 'Missuri bilan'], ['Makenzi', 4240, '#2563eb'], ['Yukon', 3190, '#0891b2'], ['Avliyo Lavrentiy', 3060, '#0d9488'], ['Kolorado', 2330, '#ca8a04']]} /></div>;
    case '5.28':
      return (
        <div>
          <div className="flex overflow-hidden rounded-xl text-center text-[11px] font-semibold leading-tight">
            {[['Tinch okean bo‘yi o‘rmonlari (sekvoyya)', '#166534', '#fff'], ['Kordilyera: balandlik mintaqalari', '#a8a29e', '#0b1f3a'], ['cho‘l va chalacho‘l (Katta Havza)', '#fde68a', '#0b1f3a'], ['preriya — dasht', '#bef264', '#0b1f3a'], ['o‘rmon-dasht', '#86efac', '#0b1f3a'], ['keng bargli o‘rmonlar', '#4ade80', '#0b1f3a'], ['Appalachi', '#78716c', '#fff']].map(([t, b, c]) => <div key={t} className="flex-1 p-2" style={{ background: b, color: c }}>{t}</div>)}
          </div>
          <p className="mt-2 text-center text-sm">yog‘in: g‘arbda ko‘p → Kordilyera ortida juda kam → sharqqa tomon yana ortadi</p>
        </div>
      );
    case '5.29':
      return <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Haqiqiy maydon, mln km²</div><Bars max={30.3} unit="mln km²" items={[['Afrika', 30.3, '#d97706'], ['Janubiy Amerika', 17.8, '#16a34a'], ['Avstraliya', 7.7, '#dc2626'], ['Grenlandiya', 2.2, '#2563eb']]} /></div>;
    case '5.30':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-rose-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-rose-600">Inson ta’siri</div>
            <ul className="space-y-1 text-sm">{['🦬 XIX asrda bizonlar deyarli qirib tashlangan', '🌪 preriyalar haydalib, 1930-yillarda chang bo‘ronlari bo‘lgan', '🏭 Buyuk ko‘llar sanoat chiqindilaridan ifloslangan', '🛢 neft qazish Alyaska tabiatiga xavf solmoqda'].map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="rounded-2xl border-2 border-emerald-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-2 font-display font-extrabold text-emerald-600">Muhofaza</div>
            <ul className="space-y-1 text-sm">{['🏞 1872 — Yelloustoun, dunyodagi birinchi milliy bog‘', '🌲 Sekvoyya, Yosemit, Katta Kanyon bog‘lari', '🦬 bizonlar Vud-Buffalo va Yelloustounda tiklandi', '🤝 AQSH va Kanadaning Buyuk ko‘llarni tozalash kelishuvi'].map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      );
    case '5.31':
      return (
        <div>
          <svg viewBox="0 0 540 170" className="w-full rounded-xl" role="img" aria-label="Shimoliy Muz okeani tubi kesmasi">
            <rect width="540" height="170" fill="#bfdbfe" /><rect width="540" height="22" fill="#f8fafc" opacity=".8" />
            <path d="M0 40 L110 48 L130 120 L170 150 L200 110 L225 140 L260 60 L295 140 L330 150 L360 95 L390 140 L420 150 L440 60 L540 50 L540 170 L0 170Z" fill="#a16207" />
            <g fontSize="9.5" fontWeight="800" fill="#0b1f3a" textAnchor="middle">
              <text x="55" y="36">keng shelf</text><text x="490" y="44">shelf</text><text x="260" y="52">Lomonosov tizmasi</text><text x="260" y="14">Shimoliy qutb</text>
              <text x="200" y="102" fontSize="8.5">Gakkel</text><text x="360" y="88" fontSize="8.5">Mendeleyev</text>
              <text x="160" y="162" fill="#fff" fontSize="8.5">Nansen botig‘i</text><text x="305" y="162" fill="#fff" fontSize="8.5">Makarov botig‘i</text><text x="410" y="162" fill="#fff" fontSize="8.5">Kanada botig‘i</text>
              <text x="40" y="70" fontSize="8.5">Yevrosiyo</text><text x="500" y="70" fontSize="8.5">Sh. Amerika</text>
            </g>
          </svg>
          <p className="mt-1 text-xs text-slate-500">Okean tubi: Yevrosiyodan qutb orqali Amerikaga (sxematik)</p>
        </div>
      );
    case '5.32':
      return <p className="text-sm">Diagramma Buyuk ko‘llar yaqinidagi shaharga tegishli: qishi sovuq va qorli, yozi iliq, yog‘in yil bo‘yi bir tekis tushadi. Diagrammaning o‘zi 2-topshiriqda berilgan.</p>;
    case '5.33':
      return <Timeline items={[['IX asr', 'Al-Xorazmiy', '«Kitob surat ul-arz» — dunyo xaritalari'], ['XI asr', 'Abu Rayhon Beruniy', '«Hindiston»; Ma’mun akademiyasi'], ['XIII asr', 'Marko Polo', 'Italiyadan Xitoygacha; Xitoyda 17 yil'], ['XVI asr', 'Zahiriddin Bobur', '«Boburnoma» — o‘lkalar tavsifi'], ['XIX asr', 'P. Semyonov-Tyanshanskiy', 'Tyanshan balandlik mintaqalari'], ['XIX asr', 'N. Prjevalskiy', 'Markaziy Osiyo, yovvoyi ot']]} />;
    case '5.34':
      return <div><div className="mb-2 text-center text-xs font-bold text-slate-500">Yevrosiyoning eng baland va eng past nuqtalari, m</div><Bars max={8849} unit="m" items={[['Jomolungma', 8849, '#7c3aed'], ['Chogori', 8611, '#6d28d9'], ['Elbrus', 5642, '#2563eb'], ['Monblan', 4806, '#0891b2'], ['Klyuchi Sopkasi', 4750, '#dc2626']]} /><p className="mt-2 text-center text-sm">O‘lik dengiz — <b>−430 m</b> (quruqlikning eng past joyi)</p></div>;
    case '5.35':
      return <div><div className="mb-2 text-center text-xs font-bold text-slate-500">O‘rtacha yillik yog‘in, mm</div><Bars max={11800} unit="mm" items={[['Cherrapunji (Hindiston)', 11800, '#1d4ed8'], ['London', 600, '#2563eb'], ['Toshkent', 470, '#0891b2'], ['Ar-Riyod', 100, '#d97706']]} /></div>;
    case '5.36':
      return <p className="text-sm">To‘rtta shahar iqlim diagrammasi va ularning xaritasi 1-topshiriqda berilgan: diagrammalarni shaharlarga moslang.</p>;
    case '5.37':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-sky-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-1 font-display font-extrabold text-sky-700">Kaspiy — maydoni eng katta</div><ul className="space-y-1 text-sm"><li>≈ 371 ming km²</li><li>sho‘r, oqmas ko‘l</li><li>sathi okeandan −28 m past</li></ul></div>
          <div className="rounded-2xl border-2 border-indigo-300 bg-white p-3 dark:bg-slate-800/60"><div className="mb-1 font-display font-extrabold text-indigo-700">Baykal — eng chuqur</div><ul className="space-y-1 text-sm"><li>1 642 m</li><li>tektonik ko‘l</li><li>chuchuk suv zaxirasi ≈ 20 %</li></ul></div>
        </div>
      );
    case '5.38':
      return (
        <div>
          <svg viewBox="0 0 540 190" className="w-full rounded-xl" role="img" aria-label="Havo yo‘llari sxemasi">
            <rect width="540" height="190" fill="#e0f2fe" />
            <path d="M0 120 Q60 60 150 80 L160 190 L0 190Z" fill="#86efac" /><path d="M390 70 Q470 40 540 60 L540 190 L380 190Z" fill="#86efac" />
            <path d="M140 95 Q270 -10 400 85" fill="none" stroke="#7c3aed" strokeWidth="3" strokeDasharray="7 5" /><text x="270" y="30" fontSize="13" fontWeight="800" textAnchor="middle" fill="#7c3aed">A</text>
            <path d="M140 110 Q270 150 400 100" fill="none" stroke="#dc2626" strokeWidth="3" strokeDasharray="7 5" /><text x="270" y="150" fontSize="13" fontWeight="800" textAnchor="middle" fill="#dc2626">B</text>
            <g fontSize="11" fontWeight="700" fill="#0b1f3a"><text x="60" y="160">Shimoliy Amerika</text><text x="430" y="160">Yevrosiyo</text><text x="270" y="120" textAnchor="middle" fill="#1d4ed8">Atlantika okeani</text></g>
            <text x="270" y="182" fontSize="10" textAnchor="middle" fill="#0b1f3a">g‘arbiy shamollar va yuqori qatlamdagi «reaktiv oqim» → sharqqa</text>
          </svg>
          <p className="mt-1 text-xs text-slate-500">Shimoliy Amerika — Yevrosiyo havo yo‘llari (sxema)</p>
        </div>
      );
    case '5.39':
      return (
        <div>
          <div className="flex overflow-hidden rounded-xl text-center text-[10.5px] font-semibold leading-tight">
            {[['Arktika sahrosi', '#e0f2fe'], ['tundra', '#a7f3d0'], ['o‘rmon-tundra', '#6ee7b7'], ['tayga', '#15803d'], ['aralash o‘rmon', '#4ade80'], ['o‘rmon-dasht', '#bef264'], ['dasht', '#fde68a'], ['chalacho‘l', '#fcd34d'], ['cho‘l', '#fbbf24'], ['subtropik cho‘l', '#f59e0b']].map(([t, b]) => <div key={t} className="flex-1 px-0.5 py-2" style={{ background: b, color: t === 'tayga' ? '#fff' : '#0b1f3a' }}>{t}</div>)}
          </div>
          <div className="mt-1 flex justify-between text-xs text-slate-500"><span>Shimoliy Muz okeani</span><span>Kopetdog‘ etagi</span></div>
          <p className="mt-1 text-center text-sm">issiqlik ortadi → namlik avval ortadi, so‘ng kamayadi</p>
        </div>
      );
    case '5.40':
      return <Cards cols="sm:grid-cols-2" items={[['🇪🇺', 'german guruhi', 'nemislar, inglizlar, shvedlar'], ['🏛', 'roman guruhi', 'italyanlar, fransuzlar, ispanlar'], ['🌾', 'slavyan guruhi', 'ruslar, ukrainlar, polyaklar'], ['🐎', 'turkiy tillar', 'o‘zbeklar, qozoqlar, turklar, tatarlar'], ['🏮', 'xitoy-tibet tillari', 'xitoylar'], ['🪷', 'hind-oriy tillari', 'hindlar, bengallar']]} />;
    case '5.41':
      return <Cards cols="sm:grid-cols-2" items={[['🏜', 'Turon pasttekisligi', 'Qoraqum, Qizilqum'], ['⛰', 'Tyanshan, Pomir-Oloy', 'muz va qor «ombori»'], ['☀', 'kontinental iqlim', 'yozi issiq, qishi sovuq'], ['💧', 'Amudaryo, Sirdaryo', 'berk havza'], ['🌵', 'saksovul, yantoq', 'jayron, echkemar'], ['📘', 'I. Mushketov', '«o‘ziga xos noyob tabiatli materik»']]} />;
    case '5.42':
      return <Cards items={[['🌾', 'a) bug‘doy dalasi', ''], ['🏞', 'b) Baykal sohilidagi tayga', ''], ['💧', 'd) Chorvoq suv ombori', ''], ['🏙', 'e) Toshkent shahri', ''], ['🏜', 'f) Qizilqum barxanlari', ''], ['⛏', 'g) Olmaliq karyeri', '']]} />;
    case '5.43':
      return <Cards items={[['📐', 'eng katta materik', '54,6 mln km² (quruqlikning 1/3 qismi)'], ['🏔', 'eng baland cho‘qqi — Jomolungma', '14 ta «sakkiz minglik»ning hammasi'], ['🥶', 'Shimoliy yarimshar «sovuqlik qutbi»', 'Oymyakon'], ['🏜', 'eng katta yarimorol', 'Arabiston'], ['💧', 'eng katta ko‘l — Kaspiy', 'eng chuqur ko‘l — Baykal'], ['🌐', 'Shimoliy yarimsharning barcha iqlim mintaqalari', '']]} />;
    default:
      return null;
  }
}
