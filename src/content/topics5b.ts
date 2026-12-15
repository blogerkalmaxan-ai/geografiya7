import type { Topic, Field } from './types';
import { XW5 } from './xw5';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });

const ZONES4 = ['Ekvatorial o‘rmon', 'Savanna', 'Cho‘l', 'Subtropik o‘rmon'];
const ZONES5 = ['doimiy nam ekvatorial o‘rmonlar', 'mavsumiy nam o‘rmonlar', 'savanna va siyrak o‘rmonlar', 'chalacho‘l va cho‘llar', 'qattiq bargli doimiy yashil o‘rmon va butazorlar'];
const REGIONS = ['Shimoliy', 'Markaziy', 'Sharqiy', 'Janubiy'];
const PARKS = ['Serengeti', 'Ngorongoro', 'Etosha', 'Kryuger', 'Virunga'];
const ATL_N = ['Meksika qo‘ltig‘i', 'Karib dengizi', 'Sargasso dengizi', 'O‘rta dengiz', 'Islandiya', 'Gvineya qo‘ltig‘i', 'Puerto-Riko cho‘kmasi', 'Folklend orollari'];
const ATL_T = ['qo‘ltiq', 'dengiz', 'qirg‘oqsiz dengiz', 'ichki dengiz', 'vulqon oroli', 'okean botig‘i', 'orollar'];
const IND_N = ['Qizil dengiz', 'Fors qo‘ltig‘i', 'Arabiston dengizi', 'Bengaliya qo‘ltig‘i', 'Madagaskar oroli', 'Shri-Lanka oroli', 'Zond (Yava) cho‘kmasi', 'Mozambik bo‘g‘izi'];
const TWO_N = ['Sargasso dengizi', 'Gvineya qo‘ltig‘i', 'Arabiston dengizi', 'Golfstrim', 'Bengaliya qo‘ltig‘i', 'Suvaysh kanali', 'Igna burni'];
const TWO_O = ['Atlantika', 'Hind', 'ikki okean orasida'];
const TN = ['T', 'N'];
const CLIM = ['ekvatorial', 'subekvatorial', 'tropik', 'subtropik'];

export const TOPICS5B: Topic[] = [
  /* ───────────── 5.6 ───────────── */
  {
    id: '5.6', chapter: 5, bookPage: 105,
    title: 'Materikning tabiat zonalari',
    textbook: 'Darslik: 62–65-betlar',
    badge: 'savannalar — hududning 40 %',
    essence: 'Afrikada doimiy nam ekvatorial o‘rmonlar zonasi bir marta, qolgan zonalar — mavsumiy nam o‘rmonlar, savannalar, chalacho‘l va cho‘llar, qattiq bargli doimiy yashil o‘rmonlar — ikki martadan takrorlanadi. Tog‘larda balandlik mintaqalari bor.',
    concepts: [
      ['Ekvatorial o‘rmonlar (gileya)', 'doimiy yashil, ko‘p yarusli, juda qalin; 25 000 tur o‘simlik.'],
      ['Ferralit tuproq', 'qizil-sariq tuproq; lotincha «ferrum» — temir.'],
      ['Mavsumiy nam o‘rmonlar', 'qishda 1–2 oy yog‘in kam bo‘ladi.'],
      ['Savanna', 'o‘tloqlar, yakka daraxtlar (baobab, akatsiya); Afrikaning 40 % ga yaqini.'],
      ['Baobab', 'savannaning bahaybat daraxti; tanasida suv to‘playdi.'],
      ['Tropik cho‘l', 'yog‘in juda kam; Sahroi Kabir — Yerdagi eng katta cho‘l.'],
      ['Gamada', 'toshloq cho‘l — mahalliy nomi.'],
      ['Velvichiya', 'Namib cho‘lining g‘aroyib o‘simligi; barglari 3 m gacha.'],
      ['Qattiq bargli o‘rmonlar', 'subtropikda: zaytun, probka emani, atlas kedri, makvis.'],
    ],
    ideaTitle: 'Asosiy g‘oya: zonalar ikki marta takrorlanadi',
    remember: 'Namib cho‘lidagi velvichiya ikki dona bargini butun umri davomida o‘stiradi. Ba’zi velvichiyalar ming yildan ortiq yashaydi.',
    infoTitle: 'Ekvatorial o‘rmon va savanna hayoti',
    tasks: [
      {
        id: '5.6-t1', n: 1, icon: '🧠', title: 'Kim qayerda yashaydi?', badge: 'Moslashtirish', kind: 'auto', maxScore: 12,
        instruction: 'O‘simlik va hayvonlarni tabiat zonasiga moslang.',
        table: { columns: ['№', 'O‘simlik yoki hayvon', 'Tabiat zonasi'], rows: ['gorilla', 'okapi', 'seyba', 'jirafa', 'baobab', 'zebra', 'velvichiya', 'tuya', 'xurmo', 'zaytun', 'atlas kedri', 'akatsiya'].map((x, i) => [String(i + 1), x, sel('o' + (i + 1), ZONES4)]) },
      },
      {
        id: '5.6-t2', n: 2, icon: '🗺', title: 'Tabiat zonalari sxemada', badge: 'Sxematik xarita', kind: 'mixed', maxScore: 11,
        instruction: 'Sxemada 1–5 raqamli tabiat zonalarini aniqlang va har biri Afrikada necha marta uchrashini yozing.',
        figure: 'zones56',
        table: { columns: ['№', 'Tabiat zonasi', 'Necha marta?'], rows: [1, 2, 3, 4, 5].map((i) => [String(i), sel('z' + i, ZONES5), sel('k' + i, ['1', '2'])]) },
        extra: [
          { label: 'Qaysi zona faqat bir marta uchraydi?', field: sel('once', ZONES5) },
          { label: 'Sharqiy Afrikada ekvatorda nega o‘rmon emas, savanna?', field: area('east') },
        ],
      },
      {
        id: '5.6-t3', n: 3, icon: '💡', title: 'Ikki materik shimoli', badge: 'Taqqoslash muammosi', kind: 'open', maxScore: 3,
        instruction: 'Afrikaning shimolida Sahroi Kabir, Janubiy Amerikaning shimolida esa nam o‘rmonlar bor. Nega? 3 ta sabab yozing.',
        table: { columns: ['№', 'Sabab'], rows: [['1', area('r1')], ['2', area('r2')], ['3', area('r3')]] },
      },
    ],
    crossword: XW5['5.6'],
    rebus: [{ letter: 'SA' }, '+', { e: '🛁' }],
    research: { text: 'Afrikadagi milliy bog‘ning jonli kamerasi orqali qaysi hayvonlarni ko‘rdingiz? Ular qaysi zonada yashaydi?', link: { label: 'Explore.org — Afrika jonli kameralari', url: 'https://explore.org/livecams/african-wildlife' } },
    reflection: ['Zonalarni ketma-ket sanayman', 'O‘simlik va hayvonlarni zonaga moslayman', 'Takrorlanish sababini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrikada qaysi tabiat zonasi faqat bir marta uchraydi?', options: ['doimiy nam ekvatorial o‘rmonlar', 'savanna', 'chalacho‘l va cho‘llar', 'mavsumiy nam o‘rmonlar'] },
      { id: 'q2', type: 'single', q: 'Afrika hududining 40 % ga yaqinini qaysi zona egallaydi?', options: ['savanna', 'cho‘l', 'ekvatorial o‘rmon', 'subtropik o‘rmon'] },
      { id: 'q3', type: 'multi', q: 'Savanna jonzotlarini belgilang.', options: ['jirafa', 'zebra', 'baobab', 'gorilla', 'velvichiya'] },
      { id: 'q4', type: 'tf', q: 'Ferralit tuproq nomi lotincha «ferrum» — temir so‘zidan olingan.' },
      { id: 'q5', type: 'tf', q: 'Velvichiya — Sahroi Kabirning vohalarida o‘sadigan palma.' },
      { id: 'q6', type: 'match', q: 'Tabiat zonasi va unga xos jonzotni moslashtiring.', left: ['Ekvatorial o‘rmon', 'Savanna', 'Cho‘l', 'Subtropik o‘rmon'], right: ['okapi', 'baobab', 'tuya', 'zaytun'] },
      { id: 'q7', type: 'order', q: 'Zonalarni ekvatordan subtropiklarga qarab tartiblang.', items: ['doimiy nam ekvatorial o‘rmonlar', 'mavsumiy nam o‘rmonlar', 'savanna va siyrak o‘rmonlar', 'chalacho‘l va cho‘llar', 'qattiq bargli doimiy yashil o‘rmonlar'] },
      { id: 'q8', type: 'short', q: 'Toshloq cho‘lning mahalliy nomi nima? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.7 ───────────── */
  {
    id: '5.7', chapter: 5, bookPage: 109,
    title: 'Tabiiy geografik o‘lkalari. Materik tabiatiga insonning ta’siri',
    textbook: 'Darslik: 66–68-betlar',
    badge: 'Afrikani asraylik!',
    essence: 'Afrika to‘rtta tabiiy geografik o‘lkaga bo‘linadi: Shimoliy, Markaziy, Sharqiy va Janubiy Afrika. Inson faoliyati tufayli o‘rmonlar kesilmoqda, cho‘llar kengaymoqda, noyob hayvonlar kamaymoqda. Tabiatni asrash uchun milliy bog‘lar va qo‘riqxonalar tashkil etilgan.',
    concepts: [
      ['Tabiiy geografik o‘lka', 'tabiati o‘xshash bo‘lgan yirik hudud.'],
      ['Shimoliy Afrika', 'Atlas tog‘lari, Sahroi Kabir va savannali Sudan (Saxel).'],
      ['Markaziy Afrika', 'Gvineya qo‘ltig‘i sohillari va Kongo havzasi; ekvatorial o‘rmonlar.'],
      ['Sharqiy Afrika', '«Afrikaning tomi»: Efiopiya tog‘ligi, yer yorig‘i, Kilimanjaro.'],
      ['Janubiy Afrika', '«kichik Afrika»: Kongo–Zambezi suvayirg‘ichidan janubdagi hudud.'],
      ['Cho‘llanish', 'yarim asrda Sahroi Kabir maydoni 650 ming km² ga kengaygan.'],
      ['Milliy bog‘', 'tabiat muhofaza qilinadigan va sayyohlarga ochiq hudud.'],
      ['Qo‘riqxona', 'tabiat to‘liq muhofaza qilinadigan hudud.'],
      ['Serengeti', 'Tanzaniyadagi mashhur milliy bog‘; savanna hayvonlarining ommaviy ko‘chishi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: to‘rtta o‘lka',
    remember: 'Afrikada cho‘llanishga qarshi «Buyuk yashil devor» loyihasi amalga oshirilmoqda: Saxel bo‘ylab Atlantika okeanidan Qizil dengizgacha daraxtlar ekilmoqda. (Manba: BMT cho‘llanishga qarshi kurash konvensiyasi)',
    infoTitle: 'Inson va Afrika tabiati',
    tasks: [
      {
        id: '5.7-t1', n: 1, icon: '🧠', title: 'To‘rt o‘lka', badge: 'Taqqoslash jadvali', kind: 'open', maxScore: 4,
        instruction: 'Matndan foydalanib, o‘lkalarni taqqoslang.',
        table: { columns: ['O‘lka', 'Relyefi', 'Tabiat zonasi', 'Xos jonzot'], rows: REGIONS.map((r, i) => [r, area('r' + i), area('z' + i), area('a' + i)]) },
      },
      {
        id: '5.7-t2', n: 2, icon: '🗺', title: 'Milliy bog‘lar xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 10,
        instruction: 'Xaritadagi A, B, D, E, F harflari bilan milliy bog‘lar belgilangan. Ularni aniqlang va qaysi o‘lkada joylashganini yozing.',
        figure: 'parks57',
        table: { columns: ['Harf', 'Milliy bog‘', 'O‘lka'], rows: ['A', 'B', 'D', 'E', 'F'].map((l) => [l, sel('p' + l, PARKS), sel('r' + l, REGIONS)]) },
      },
      {
        id: '5.7-t3', n: 3, icon: '💡', title: 'Yangi milliy bog‘ loyihasi', badge: 'Loyiha', kind: 'open', maxScore: 5,
        instruction: 'Afrikada yangi milliy bog‘ tashkil etishni taklif qiling. Loyihangizni tuzing.',
        table: { columns: ['Loyiha bandi', 'Mening taklifim'], rows: [['Bog‘ nomi va joyi', area('name')], ['Qaysi tabiat zonasi?', area('zone')], ['Qaysi jonzotlarni asraydi?', area('animals')], ['Qanday tahdid bor?', area('threat')], ['Mahalliy aholi uchun foydasi', area('benefit')]] },
      },
    ],
    crossword: XW5['5.7'],
    rebus: [{ letter: 'E' }, '+', { e: '🪨' }, '+', { letter: 'A' }],
    research: { text: '«Buyuk yashil devor» loyihasi haqida ma’lumot toping: qaysi mamlakatlar qatnashadi, qancha daraxt ekilgan?', link: { label: 'BMT — «Buyuk yashil devor» tashabbusi', url: 'https://www.unccd.int/our-work/ggwi' } },
    reflection: ['To‘rt o‘lkani tavsiflayman', 'Milliy bog‘larni ko‘rsataman', 'Tabiatni asrash yo‘llarini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: '«Afrikaning tomi» deb qaysi o‘lka ataladi?', options: ['Sharqiy Afrika', 'Shimoliy Afrika', 'Markaziy Afrika', 'Janubiy Afrika'] },
      { id: 'q2', type: 'single', q: 'Serengeti milliy bog‘i qaysi mamlakatda?', options: ['Tanzaniya', 'Namibiya', 'JAR', 'Misr'] },
      { id: 'q3', type: 'multi', q: 'Afrika tabiatini asrash choralarini belgilang.', options: ['milliy bog‘lar va qo‘riqxonalar', '«Buyuk yashil devor»', 'brakonerlikka qarshi qonunlar', 'o‘rmonlarni ekinzorga aylantirish'] },
      { id: 'q4', type: 'tf', q: 'Qo‘riqxonada tabiat to‘liq muhofaza qilinadi.' },
      { id: 'q5', type: 'tf', q: 'Yarim asrda Sahroi Kabir maydoni qisqargan.' },
      { id: 'q6', type: 'match', q: 'O‘lka va uning tarkibini moslashtiring.', left: ['Shimoliy', 'Markaziy', 'Sharqiy', 'Janubiy'], right: ['Atlas tog‘lari, Sahroi Kabir, Saxel', 'Gvineya qo‘ltig‘i, Kongo havzasi', 'Efiopiya tog‘ligi, yer yorig‘i, Kilimanjaro', 'Kalaxari, Namib, Drakon tog‘lari'] },
      { id: 'q7', type: 'single', q: '«Kichik Afrika» deb qaysi o‘lka ataladi?', options: ['Janubiy Afrika', 'Shimoliy Afrika', 'Markaziy Afrika', 'Sharqiy Afrika'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Afrikada nechta milliy bog‘ va qo‘riqxona bor? (faqat son)' },
    ],
  },

  /* ───────────── 5.8 ───────────── */
  {
    id: '5.8', chapter: 5, bookPage: 113,
    title: 'Atlantika okeani',
    textbook: 'Darslik: 68–70-betlar',
    badge: 'Atlantika — Buyuk geografik kashfiyotlar okeani',
    essence: 'Atlantika — kattaligi bo‘yicha ikkinchi okean, maydoni 91 mln km² dan ortiq. U barcha yarimsharlarda va beshta materik orasida joylashgan. Buyuk geografik kashfiyotlar shu okeandan boshlangan. Okean o‘rtasidan O‘rta Atlantika tizmasi o‘tadi; okean hozir ham kengaymoqda.',
    concepts: [
      ['Atlantika nomi', 'yunon afsonasidagi osmon gumbazini yelkasida ko‘tarib turgan pahlavon — Atlant nomidan.'],
      ['Geografik o‘rni', 'beshta materik orasida; barcha yarimsharlarda; shimoli qirg‘oqlari juda parchalangan.'],
      ['Yosh okean', 'Gondvana va Lavraziya parchalanishidan hosil bo‘lgan; plitalar hanuz uzoqlashmoqda.'],
      ['O‘rta Atlantika tizmasi', 'okeanning qoq o‘rtasida; yoriqlar va vulqonlar bor; Islandiya — tizmaning suvdan chiqqan qismi.'],
      ['Puerto-Riko cho‘kmasi', 'okeanning eng chuqur joyi — 8 742 m.'],
      ['Sargasso dengizi', 'qirg‘og‘i yo‘q dengiz; oqimlar halqasi ichida joylashgan.'],
      ['Golfstrim', 'qudratli iliq oqim; Shimoliy Amerika va Yevropa iqlimini yumshatadi.'],
      ['O‘rta dengiz', 'Atlantikaning eng sho‘r (37–39 ‰) va eng ifloslangan dengizlaridan biri.'],
      ['Tadqiqotlar', '«Chellenjer» (ingliz), «Vityaz» (rus) ekspeditsiyalari, Jak Iv Kusto.'],
    ],
    ideaTitle: 'Asosiy g‘oya: Atlantika — tarix okeani',
    remember: 'Atlantika okeani har yili bir necha santimetrga kengayadi — taxminan tirnog‘imiz o‘sadigan tezlikda. Shu sababli Yevropa va Amerika sekin-asta bir-biridan uzoqlashmoqda.',
    infoTitle: 'O‘rta Atlantika tizmasi qanday hosil bo‘lgan?',
    tasks: [
      {
        id: '5.8-t1', n: 1, icon: '🧠', title: 'Golfstrim nimani o‘zgartiradi?', badge: 'Sabab va oqibat', kind: 'open', maxScore: 4,
        instruction: 'Golfstrim oqimining ta’sirini sabab–oqibat ko‘rinishida yozing.',
        table: { columns: ['Golfstrim nima qiladi?', 'Oqibati'], rows: [['Iliq suvni shimolga olib boradi', area('c1')], ['Yevropa qirg‘og‘ini isitadi', area('c2')], ['Sovuq Labrador oqimi bilan uchrashadi', area('c3')]] },
        extra: [{ label: 'Norvegiya portlari qishda nega muzlamaydi?', field: area('norway') }],
      },
      {
        id: '5.8-t2', n: 2, icon: '🗺', title: 'Atlantika okeani xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 16,
        instruction: 'Xaritadagi 1–8 raqamli obyektlarni aniqlang va turini yozing.',
        figure: 'atlantic58',
        table: { columns: ['№', 'Obyekt nomi', 'Turi'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('n' + i, ATL_N), sel('t' + i, ATL_T)]) },
      },
      {
        id: '5.8-t3', n: 3, icon: '💡', title: 'O‘rta dengizni tozalaymiz', badge: 'Ekologik loyiha', kind: 'open', maxScore: 3,
        instruction: 'O‘rta dengiz — eng ifloslangan dengizlardan biri. Uni tozalash uchun 3 ta xalqaro chora taklif qiling.',
        table: { columns: ['Chora', 'Kim bajaradi?', 'Kutilgan natija'], rows: [1, 2, 3].map((i) => [area('m' + i), area('w' + i), area('r' + i)]) },
      },
    ],
    crossword: XW5['5.8'],
    rebus: [{ e: '🐤', post: 4 }],
    research: { text: '1912-yilda Titanik Atlantikada aysbergga urilgan. Aysberg qaysi oqim bilan janubga kelgan? Halokat joyining koordinatalarini toping.', link: { label: 'NOAA Ocean Exploration', url: 'https://oceanexplorer.noaa.gov/' } },
    reflection: ['Atlantika xususiyatlarini bilaman', 'Golfstrim ta’sirini tushuntiraman', 'Obyektlarni xaritada ko‘rsataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Atlantika okeanining eng chuqur joyi qaysi?', options: ['Puerto-Riko cho‘kmasi — 8 742 m', 'Mariana cho‘kmasi — 11 022 m', 'Zond cho‘kmasi — 7 729 m', 'Fandi qo‘ltig‘i — 18 m'] },
      { id: 'q2', type: 'single', q: 'O‘rta Atlantika tizmasining suvdan chiqqan qismi qaysi orol?', options: ['Islandiya', 'Madagaskar', 'Shri-Lanka', 'Folklend'] },
      { id: 'q3', type: 'multi', q: 'Atlantikaning o‘ziga xos jihatlarini belgilang.', options: ['qirg‘oqsiz dengizi bor', 'eng baland qalqish — Fandi qo‘ltig‘ida', 'dengiz transportida birinchi o‘rinda', 'musson oqimlari'] },
      { id: 'q4', type: 'tf', q: 'Atlantika okeani hozir ham kengaymoqda.' },
      { id: 'q5', type: 'tf', q: 'Golfstrim — sovuq oqim.' },
      { id: 'q6', type: 'match', q: 'Obyekt va uning tavsifini moslashtiring.', left: ['Sargasso dengizi', 'Golfstrim', 'O‘rta dengiz', 'Puerto-Riko cho‘kmasi'], right: ['qirg‘og‘i yo‘q dengiz', 'qudratli iliq oqim', 'eng sho‘r va ifloslangan dengizlardan biri', 'okeanning eng chuqur joyi'] },
      { id: 'q7', type: 'single', q: 'Atlantika nomi kimning nomidan olingan?', options: ['afsonaviy pahlavon Atlant', 'Atlas tog‘lari', 'Kolumb kemasi', 'Atlanta shahri'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Fandi qo‘ltig‘ida qalqish necha metrgacha yetadi? (faqat son)' },
    ],
  },

  /* ───────────── 5.9 ───────────── */
  {
    id: '5.9', chapter: 5, bookPage: 117,
    title: 'Hind okeani',
    textbook: 'Darslik: 71–73-betlar',
    badge: 'Hind okeani — eng issiq va eng sho‘r',
    essence: 'Hind okeani — kattaligi bo‘yicha uchinchi okean (76 mln km²); katta qismi Janubiy yarimsharda. Shimolda Yevrosiyo bilan chegaralangani uchun bu yerda musson shamollari esadi va oqimlar fasl sayin yo‘nalishini o‘zgartiradi. Okean neft-gaz va tashiladigan neft hajmi bo‘yicha birinchi o‘rinda.',
    concepts: [
      ['«Hind» nomi', 'sanskritcha «daryo» ma’nosini bildiradi.'],
      ['Geografik o‘rni', 'shimolda Yevrosiyo, g‘arbda Afrika, sharqda Avstraliya va Zond orollari, janubda Antarktida.'],
      ['Zond (Yava) cho‘kmasi', 'okeanning eng chuqur joyi — 7 729 m; o‘rtacha chuqurlik 3 700 m.'],
      ['Musson oqimlari', 'yozda va qishda shamol almashinishi bilan yo‘nalishini o‘zgartiradigan oqimlar.'],
      ['Qizil dengiz', 'Dunyo okeanidagi eng sho‘r dengiz — 42 ‰.'],
      ['Fors qo‘ltig‘i', 'eng issiq qo‘ltiq; neft-gaz konlari eng ko‘p joy.'],
      ['Bengaliya qo‘ltig‘i', 'Gang va Braxmaputra quyiladi; sho‘rligi eng past (30–34 ‰); eng katta suvosti deltasi.'],
      ['Marjon orollari', 'iliq suvda marjon poliplaridan hosil bo‘lgan orollar (Maldiv orollari).'],
      ['Tadqiqotlar', 'Vasko da Gama (1497–1499), J. Kuk; 1960-yillarda Xalqaro Hind okeani ekspeditsiyasi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: musson okeani',
    remember: 'Finikiyaliklar miloddan avvalgi VI asrda Hind okeani orqali Afrikani janubdan aylanib o‘tib, uch yildan keyin Gibraltar orqali qaytib kelganlar.',
    infoTitle: 'Hind okeanining o‘ziga xos jihatlari',
    tasks: [
      {
        id: '5.9-t1', n: 1, icon: '🧠', title: 'Nega Qizil dengiz sho‘r, Bengaliya qo‘ltig‘i esa chuchukroq?', badge: 'Sabablar', kind: 'mixed', maxScore: 8,
        instruction: 'Ikki suv havzasini taqqoslang va sababini yozing.',
        table: { columns: ['Belgi', 'Qizil dengiz', 'Bengaliya qo‘ltig‘i'], rows: [
          ['Sho‘rligi, ‰', sel('sR', ['42', '35', '30–34']), sel('sB', ['42', '35', '30–34'])],
          ['Yog‘in', sel('pR', ['juda kam', 'ko‘p (musson yomg‘irlari)']), sel('pB', ['juda kam', 'ko‘p (musson yomg‘irlari)'])],
          ['Quyiladigan daryolar', sel('rR', ['daryo quyilmaydi', 'Gang va Braxmaputra']), sel('rB', ['daryo quyilmaydi', 'Gang va Braxmaputra'])],
          ['Bug‘lanish', sel('eR', ['juda kuchli', 'yog‘indan kam']), sel('eB', ['juda kuchli', 'yog‘indan kam'])],
        ] },
        extra: [{ label: 'Xulosa: sho‘rlik nimalarga bog‘liq?', field: area('concl') }],
      },
      {
        id: '5.9-t2', n: 2, icon: '🗺', title: 'Hind okeani xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 8,
        instruction: 'Xaritadagi 1–8 raqamli obyektlarni aniqlang.',
        figure: 'indian59',
        table: { columns: ['№', 'Obyekt'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('n' + i, IND_N)]) },
      },
      {
        id: '5.9-t3', n: 3, icon: '💡', title: 'Vasko da Gama kemasida', badge: 'Tarixiy rol', kind: 'open', maxScore: 3,
        instruction: 'Siz 1498-yilda Vasko da Gama bilan Afrikadan Hindistonga suzyapsiz. Mahalliy dengizchi sizga musson haqida sir aytdi. Bu sir nima va u qanday yordam beradi?',
        table: { columns: ['Savol', 'Javobim'], rows: [['Dengizchi qanday sir aytdi?', area('secret')], ['U safarga qanday yordam beradi?', area('help')]] },
      },
    ],
    crossword: XW5['5.9'],
    rebus: [{ letter: 'MUS' }, '+', { e: '🔢' }],
    research: { text: 'Maldiv orollari dengiz sathidan atigi 1–2 m baland. Dunyo okeani sathi ko‘tarilsa, nima bo‘ladi? Ma’lumot toping.', link: { label: 'IPCC — okean va muzliklar hisoboti', url: 'https://www.ipcc.ch/srocc/' } },
    reflection: ['Hind okeani xususiyatlarini bilaman', 'Musson oqimini tushuntiraman', 'Obyektlarni xaritada ko‘rsataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Hind okeanining eng chuqur joyi qaysi?', options: ['Zond (Yava) cho‘kmasi — 7 729 m', 'Puerto-Riko cho‘kmasi — 8 742 m', 'Mariana cho‘kmasi — 11 022 m', 'Gang deltasi'] },
      { id: 'q2', type: 'single', q: 'Dunyo okeanidagi eng sho‘r dengiz qaysi?', options: ['Qizil dengiz', 'O‘rta dengiz', 'Arabiston dengizi', 'Sargasso dengizi'] },
      { id: 'q3', type: 'multi', q: 'Hind okeanining o‘ziga xos jihatlarini belgilang.', options: ['musson oqimlari', 'eng issiq qo‘ltiq — Fors qo‘ltig‘i', 'neft-gaz tashishda 1-o‘rin', 'qirg‘oqsiz dengizi bor'] },
      { id: 'q4', type: 'tf', q: 'Hind okeanining asosiy qismi Janubiy yarimsharda.' },
      { id: 'q5', type: 'tf', q: 'Bengaliya qo‘ltig‘ining sho‘rligi Qizil dengiznikidan yuqori.' },
      { id: 'q6', type: 'match', q: 'Obyekt va tavsifini moslashtiring.', left: ['Qizil dengiz', 'Fors qo‘ltig‘i', 'Bengaliya qo‘ltig‘i', 'Maldiv orollari'], right: ['eng sho‘r — 42 ‰', 'eng issiq, neft-gaz konlari', 'Gang va Braxmaputra quyiladi', 'marjon orollari'] },
      { id: 'q7', type: 'single', q: '«Hind» so‘zi sanskritcha nimani bildiradi?', options: ['daryo', 'tog‘', 'dengiz', 'issiq'] },
      { id: 'q8', type: 'short', q: 'Fasl sayin yo‘nalishini o‘zgartiradigan shamol nomi? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.10 ───────────── */
  {
    id: '5.10', chapter: 5, bookPage: 121,
    title: 'Amaliy mashg‘ulot',
    textbook: 'Darslik: 74-bet',
    badge: 'Amaliy mashg‘ulot: ikki okean',
    essence: 'Bu amaliy mashg‘ulotda Atlantika va Hind okeanlarini taqqoslaysiz, obyektlarni okeanlarga ajratasiz va ikki okean orqali o‘tadigan dengiz yo‘lini tahlil qilasiz.',
    concepts: [
      ['Atlantika okeani', '91 mln km²; Puerto-Riko cho‘kmasi 8 742 m; ko‘p qismi Shimoliy yarimsharda.'],
      ['Hind okeani', '76 mln km²; Zond cho‘kmasi 7 729 m; asosiy qismi Janubiy yarimsharda.'],
      ['Suvaysh kanali', 'O‘rta dengizni Qizil dengiz bilan tutashtiradi; Atlantika va Hind okeanlari orasidagi qisqa yo‘l.'],
      ['Igna burni', 'Afrikaning janubiy nuqtasi; Atlantika va Hind okeanlarining shartli chegarasi.'],
      ['Taqqoslash', 'bir xil belgilar bo‘yicha o‘xshashlik va farqlarni aniqlash.'],
    ],
    ideaTitle: 'Asosiy g‘oya: amaliy ish algoritmi',
    remember: '1869-yilda ochilgan Suvaysh kanali tufayli Yevropadan Hindistonga dengiz yo‘li Afrikani aylanib o‘tishga qaraganda taxminan 7–9 ming km ga qisqardi.',
    infoTitle: 'Atlantika va Hind okeani raqamlarda',
    tasks: [
      {
        id: '5.10-t1', n: 1, icon: '🧠', title: 'Qaysi okeanga tegishli?', badge: 'Saralash', kind: 'auto', maxScore: 8,
        instruction: 'Ma’lumotlarni Atlantika yoki Hind okeaniga ajrating.',
        table: { columns: ['№', 'Ma’lumot', 'Okean'], rows: ['qirg‘oqsiz dengizi bor', 'musson oqimlari', 'eng sho‘r dengizi — Qizil dengiz', 'Golfstrim', 'Puerto-Riko cho‘kmasi', 'asosiy qismi Janubiy yarimsharda', 'Islandiya', 'Fors qo‘ltig‘i neft konlari'].map((x, i) => [String(i + 1), x, sel('o' + (i + 1), ['Atlantika okeani', 'Hind okeani'])]) },
      },
      {
        id: '5.10-t2', n: 2, icon: '🗺', title: 'Ikki okean bir xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 14,
        instruction: 'Xaritadagi harflar bilan belgilangan obyektlarni aniqlang va qaysi okeanga tegishli ekanini yozing.',
        figure: 'twoocean510',
        table: { columns: ['Harf', 'Obyekt', 'Okean'], rows: ['A', 'B', 'D', 'E', 'F', 'G', 'H'].map((l) => [l, sel('n' + l, TWO_N), sel('o' + l, TWO_O)]) },
      },
      {
        id: '5.10-t3', n: 3, icon: '💡', title: 'Yuk kemasining kapitani', badge: 'Marshrut tanlash', kind: 'open', maxScore: 5,
        instruction: 'Siz Rotterdamdan Mumbayga yuk olib borasiz. Ikki yo‘lni taqqoslang va tanlovingizni asoslang.',
        table: { columns: ['Belgi', 'Suvaysh kanali orqali', 'Afrikani aylanib (Igna burni)'], rows: [
          ['Qaysi suvlardan o‘tadi?', area('w1'), area('w2')], ['Taxminiy uzunligi', area('l1'), area('l2')], ['Afzalligi', area('a1'), area('a2')], ['Kamchiligi', area('d1'), area('d2')],
        ] },
        extra: [{ label: 'Mening tanlovim va sababi:', field: area('choice') }],
      },
    ],
    crossword: XW5['5.10'],
    rebus: [{ e: '🪡' }],
    research: { text: 'Suvaysh kanali qachon ochilgan, uzunligi qancha? Unda bir kunda nechta kema o‘tadi?', link: { label: 'Suvaysh kanali ma’muriyati', url: 'https://www.suezcanal.gov.eg/English/About/SuezCanal/Pages/CanalCharacteristics.aspx' } },
    reflection: ['Ikki okeanni taqqoslayman', 'Obyektni okeanga ajrataman', 'Dengiz yo‘lini tanlay olaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Suvaysh kanali qaysi dengizlarni tutashtiradi?', options: ['O‘rta va Qizil dengizlarni', 'Qora va O‘rta dengizlarni', 'Qizil va Arabiston dengizlarini', 'Karib va Sargasso dengizlarini'] },
      { id: 'q2', type: 'single', q: 'Atlantika va Hind okeanlarining shartli chegarasi qaysi burun?', options: ['Igna burni', 'Ben Sekka burni', 'Almadi burni', 'Ras Xafun burni'] },
      { id: 'q3', type: 'multi', q: 'Hind okeaniga tegishli ma’lumotlarni belgilang.', options: ['musson oqimlari', 'Qizil dengiz', 'Fors qo‘ltig‘i', 'Golfstrim', 'Islandiya'] },
      { id: 'q4', type: 'tf', q: 'Atlantika okeani Hind okeanidan katta.' },
      { id: 'q5', type: 'tf', q: 'Suvaysh kanali 1969-yilda ochilgan.' },
      { id: 'q6', type: 'match', q: 'Belgi va okeanni moslashtiring.', left: ['Maydoni 91 mln km²', 'Maydoni 76 mln km²', 'Puerto-Riko cho‘kmasi', 'Zond cho‘kmasi'], right: ['Atlantika', 'Hind', 'Atlantikaning eng chuqur joyi', 'Hindning eng chuqur joyi'] },
      { id: 'q7', type: 'single', q: 'Suvaysh kanali Yevropadan Hindistonga yo‘lni taxminan qanchaga qisqartirdi?', options: ['7–9 ming km', '700–900 km', '20 ming km', '70 km'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Suvaysh kanali qaysi yilda ochilgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.11 ───────────── */
  {
    id: '5.11', chapter: 5, bookPage: 125,
    title: 'Umumlashtiruvchi dars',
    textbook: 'Darslik: 75–76-betlar',
    badge: 'Takrorlash: Afrika, Atlantika va Hind okeani',
    essence: 'Bu darsda Afrika materigi, Atlantika va Hind okeanlari bo‘yicha bilimlaringizni takrorlaysiz: geografik o‘rin, relyef, iqlim, ichki suvlar, tabiat zonalari va okeanlarning o‘ziga xosligi.',
    concepts: [
      ['Afrika', '30,3 mln km²; eng issiq materik; Kilimanjaro 5 895 m; Assal ko‘li −153 m.'],
      ['Buyuk Afrika yer yorig‘i', 'quruqlikdagi eng katta yoriq; chuqur ko‘llar — Tanganika, Nyasa.'],
      ['Afrika daryolari', 'Nil, Kongo, Niger, Zambezi; uchta havza.'],
      ['Tabiat zonalari', 'ekvatorial o‘rmondan boshqa zonalar ikki marta takrorlanadi.'],
      ['Atlantika okeani', 'yosh, kengayib borayotgan okean; Golfstrim; Sargasso dengizi.'],
      ['Hind okeani', 'musson oqimlari; Qizil dengiz — eng sho‘r; Fors qo‘ltig‘i — neft.'],
      ['Muhofaza', 'milliy bog‘lar (Serengeti, Etosha), cho‘llanishga qarshi kurash.'],
    ],
    ideaTitle: 'Asosiy g‘oya: V bobning birinchi qismi',
    remember: 'Afrika Yer yuzidagi quruqlikning taxminan beshdan bir qismini egallaydi.',
    infoTitle: 'Iqlim diagrammalari: ikki Afrika shahri',
    tasks: [
      {
        id: '5.11-t1', n: 1, icon: '🧠', title: 'Xatoni toping', badge: 'To‘g‘ri yoki noto‘g‘ri?', kind: 'mixed', maxScore: 6,
        instruction: 'Fikr to‘g‘ri bo‘lsa «T», noto‘g‘ri bo‘lsa «N» ni tanlang va to‘g‘rilang.',
        table: { columns: ['№', 'Fikr', 'T / N', 'To‘g‘ri varianti'], rows: [
          ['1', 'Afrika — barcha yarimsharlarda joylashgan yagona materik.', sel('f1', TN), area('c1')],
          ['2', 'Kongo daryosi delta hosil qiladi.', sel('f2', TN), area('c2')],
          ['3', 'Afrikada vulqonlar yo‘q.', sel('f3', TN), area('c3')],
          ['4', 'Sargasso dengizining qirg‘og‘i yo‘q.', sel('f4', TN), area('c4')],
          ['5', 'Hind okeanining asosiy qismi Shimoliy yarimsharda.', sel('f5', TN), area('c5')],
          ['6', 'Savanna Afrikada ikki marta takrorlanadi.', sel('f6', TN), area('c6')],
        ] },
      },
      {
        id: '5.11-t2', n: 2, icon: '🗺', title: 'Keyptaun yoki Kinshasa?', badge: 'Diagramma tahlili', kind: 'auto', maxScore: 8,
        instruction: 'Iqlim diagrammalarini tahlil qiling. Ikki shahar: biri Afrika janubida, ikkinchisi ekvator yaqinida.',
        figure: 'climate511',
        table: { columns: ['Savol', 'a', 'b'], rows: [
          ['Qaysi shahar?', sel('cA', ['Keyptaun', 'Kinshasa']), sel('cB', ['Keyptaun', 'Kinshasa'])],
          ['Iqlim mintaqasi', sel('zA', CLIM), sel('zB', CLIM)],
          ['Eng ko‘p yog‘in qaysi oylarda?', sel('mA', ['may–avgust', 'oktabr–may', 'iyun–avgust', 'yil bo‘yi bir tekis']), sel('mB', ['may–avgust', 'oktabr–may', 'iyun–avgust', 'yil bo‘yi bir tekis'])],
          ['Bu oylar qaysi fasl (shu yarimsharda)?', sel('sA', ['qish', 'yoz']), sel('sB', ['qish', 'yoz'])],
        ] },
      },
      {
        id: '5.11-t3', n: 3, icon: '💡', title: 'Sinfdoshlarim uchun savollar', badge: 'Viktorina tuzish', kind: 'open', maxScore: 10,
        instruction: 'Afrika va okeanlar bo‘yicha 4 ta qiziqarli savol tuzing va javobini yozing. Sinfdoshingiz bilan almashing.',
        table: { columns: ['№', 'Savol', 'Javob'], rows: [1, 2, 3, 4].map((i) => [String(i), area('q' + i), area('a' + i)]) },
      },
    ],
    crossword: XW5['5.11'],
    rebus: [{ e: '🪙' }, '+', { letter: 'NIKA' }],
    research: { text: 'Afrika tabiati haqidagi hujjatli film yoki ko‘rsatuvdan parcha ko‘ring. 3 ta yangi bilganingizni yozing.', link: { label: 'Britannica — Afrika', url: 'https://www.britannica.com/place/Africa' } },
    reflection: ['Bob tushunchalarini bilaman', 'Iqlim diagrammasini o‘qiyman', 'Savol tuza olaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrikaning eng uzun daryosi qaysi?', options: ['Nil', 'Kongo', 'Niger', 'Zambezi'] },
      { id: 'q2', type: 'single', q: 'Quruqlikdagi eng katta yer yorig‘i qayerda?', options: ['Sharqiy Afrikada', 'Shimoliy Afrikada', 'Madagaskarda', 'Atlas tog‘larida'] },
      { id: 'q3', type: 'multi', q: 'Atlantika okeaniga tegishlilarini belgilang.', options: ['Golfstrim', 'Sargasso dengizi', 'Puerto-Riko cho‘kmasi', 'Fors qo‘ltig‘i', 'musson oqimlari'] },
      { id: 'q4', type: 'tf', q: 'Afrikada ekvatorial o‘rmondan boshqa tabiat zonalari ikki marta takrorlanadi.' },
      { id: 'q5', type: 'tf', q: 'Kongo daryosi delta hosil qiladi.' },
      { id: 'q6', type: 'match', q: 'Obyekt va uning «eng»ini moslashtiring.', left: ['Kilimanjaro', 'Assal ko‘li', 'Qizil dengiz', 'Tanganika'], right: ['Afrikaning eng baland nuqtasi', 'Afrikaning eng past nuqtasi', 'eng sho‘r dengiz', 'Afrikaning eng chuqur ko‘li'] },
      { id: 'q7', type: 'single', q: 'Afrika Yer yuzidagi quruqlikning qancha qismini egallaydi?', options: ['taxminan beshdan bir', 'taxminan yarmi', 'taxminan o‘ndan bir', 'taxminan uchdan ikki'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Kilimanjaro balandligi necha metr? (faqat son)' },
    ],
  },
];
