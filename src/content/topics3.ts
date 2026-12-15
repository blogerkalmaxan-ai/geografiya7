import type { Topic, Field } from './types';
import img31 from '../assets/t3-1.webp';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });
const num = (id: string, unit?: string): Field => ({ id, type: 'number', unit });

const SPHERE_PAIRS = ['gidrosfera va atmosfera', 'biosfera va litosfera', 'gidrosfera va litosfera', 'atmosfera va biosfera', 'litosfera va atmosfera'];
const CYCLE = ['bug‘lanish', 'bulut hosil bo‘lishi', 'yog‘in', 'daryo oqimi'];
const CYCLE_SPH = ['gidrosferadan atmosferaga', 'atmosferada', 'atmosferadan litosfera va gidrosferaga', 'gidrosfera (litosfera ustida) okeanga qaytadi'];
const ERAS = ['arxey', 'proterozoy', 'paleozoy', 'mezozoy', 'kaynozoy'];
const STAGES = ['nobiogen', 'biogen', 'antropogen'];
const RELIEF33 = ['cho‘kma (botiq)', 'pasttekislik', 'qir', 'past tog‘', 'o‘rtacha tog‘', 'o‘rtacha baland tog‘', 'baland tog‘'];
const ZONES = ['Ekvatorial', 'Subekvatorial', 'Tropik', 'Subtropik', 'Mo‘tadil', 'Subarktika', 'Arktika', 'Antarktika'];
const IMPACT = ['tuproqni sho‘r bosadi', 'o‘rmon maydoni qisqaradi', 'havo, suv va tuproq ifloslanadi', 'yangi yer maydonlari egallanadi'];

export const TOPICS3: Topic[] = [
  /* ───────────── 3.1 ───────────── */
  {
    id: '3.1', chapter: 3, bookPage: 38, image: img31,
    title: 'Geografik qobiqning chegaralari, xususiyatlari',
    textbook: 'Darslik: 19–20-betlar',
    essence: 'Geografik qobiq — atmosferaning quyi qismi (troposfera), litosferaning g‘ovak yuqori qismi, gidrosfera va biosfera o‘zaro ta’sirlashib, bir-biriga kirishib turadigan qobiq. Uning yuqori chegarasi ozon qatlamidan o‘tadi, qalinligi 30–35 km atrofida.',
    concepts: [
      ['Geografik qobiq', 'troposfera, litosferaning yuqori qismi, gidrosfera va biosfera tutashgan qobiq.'],
      ['Ozon qatlami', 'geografik qobiqning yuqori chegarasi; tiriklikni Quyoshning ultrabinafsha nurlaridan himoya qiladi.'],
      ['Troposfera', 'atmosferaning quyi qismi; geografik qobiqqa kiradi.'],
      ['Litosfera', 'Yerning qattiq tosh qobig‘i; geografik qobiqqa uning g‘ovak yuqori qismi kiradi.'],
      ['Gidrosfera', 'suv qobig‘i: okean va quruqlik suvlari; geografik qobiqqa to‘liq kiradi.'],
      ['Biosfera', 'hayot qobig‘i: o‘simliklar va hayvonlar; geografik qobiqqa to‘liq kiradi.'],
      ['Modda va energiya almashinuvi', 'qobiqlar o‘rtasida doimo bo‘lib turadigan jarayon.'],
      ['Vertikal va gorizontal tuzilish', 'qismlarning balandlik bo‘ylab, tabiat komplekslarining kenglik va uzunlik bo‘ylab joylashuvi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: to‘rt qobiq tutashgan joy',
    remember: 'Okean suvi taxminan 3 000 yilda bir marta, atmosferadagi nam esa atigi 10 kunda to‘liq yangilanadi. Bu — modda almashinuvining yaqqol misoli.',
    infoTitle: 'Geografik qobiqning tuzilishi va xususiyatlari',
    tasks: [
      {
        id: '3.1-t1', n: 1, icon: '🧠', title: 'Qaysi qobiqlar ishtirok etyapti?', badge: 'Geografik detektiv', kind: 'auto', maxScore: 4,
        instruction: 'Har bir hodisada qaysi qobiqlar o‘zaro ta’sirlashayotganini tanlang.',
        table: { columns: ['№', 'Hodisa', 'Qaysi qobiqlar?'], rows: [
          ['1', 'Okean ustida bulut hosil bo‘ldi.', sel('h1', SPHERE_PAIRS)],
          ['2', 'Daraxt ildizi toshni yemirdi.', sel('h2', SPHERE_PAIRS)],
          ['3', 'Daryo qumni dengizga olib bordi.', sel('h3', SPHERE_PAIRS)],
          ['4', 'Ozon qatlami ultrabinafsha nurlarni to‘sdi.', sel('h4', SPHERE_PAIRS)],
        ] },
      },
      {
        id: '3.1-t2', n: 2, icon: '🗺', title: 'Suvning aylanma harakati', badge: 'Sxema bilan ishlash', kind: 'auto', maxScore: 8,
        instruction: 'Sxemadagi 1–4 raqamlar o‘rniga jarayon nomini va u qaysi qobiqlar orasida bo‘layotganini tanlang.',
        figure: 'watercycle31',
        table: { columns: ['№', 'Jarayon', 'Qobiqlar'], rows: [1, 2, 3, 4].map((i) => [String(i), sel('p' + i, CYCLE), sel('s' + i, CYCLE_SPH)]) },
      },
      {
        id: '3.1-t3', n: 3, icon: '💡', title: 'Ozon qatlami yupqalashsa…', badge: 'Muammoli vaziyat', kind: 'open', maxScore: 3,
        instruction: 'Tasavvur qiling: ozon qatlami yupqalashdi. Bu boshqa qobiqlarga qanday ta’sir qiladi?',
        table: { columns: ['Kim yoki nima', 'Qanday o‘zgarish bo‘lishi mumkin?'], rows: [
          ['O‘simlik va hayvonlar', area('plants')],
          ['Inson sog‘lig‘i va taklifim', area('people')],
        ] },
      },
    ],
    crossword: { id: '3.1-xw',
      across: [
        { n: 3, clue: 'Yuqori chegara — ... qatlami', len: 4, row: 1, col: 7 },
        { n: 7, clue: 'Atmosferaning quyi qismi', len: 10, row: 4, col: 0 },
        { n: 8, clue: 'Quyosh ...si asosiy manba', len: 8, row: 7, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Suv qobig‘i', len: 10, row: 0, col: 2 },
        { n: 2, clue: '... va energiya almashinuvi', len: 5, row: 0, col: 9 },
        { n: 4, clue: 'Qattiq tosh qobiq', len: 9, row: 2, col: 0 },
        { n: 5, clue: 'Hayot qobig‘i', len: 8, row: 2, col: 4 },
        { n: 6, clue: 'Balandlik bo‘ylab tuzilish', len: 8, row: 3, col: 7 },
      ] },
    rebus: [{ letter: 'O' }, '+', { e: '☂', post: 3 }],
    research: { text: 'Uyingiz atrofida to‘rt qobiq ta’sirlashayotganiga 3 ta misol yozing.', link: { label: 'NASA Earth Observatory — Yerning kosmik suratlari', url: 'https://earthobservatory.nasa.gov/' } },
    reflection: ['Tarkibini bilaman', 'Chegarasini aytaman', 'Xossalarini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Geografik qobiqning yuqori chegarasi qayerdan o‘tadi?', options: ['ozon qatlamidan', 'Moxo chegarasidan', 'mantiyadan', 'okean tubidan'] },
      { id: 'q2', type: 'single', q: 'Geografik qobiqning qalinligi qancha?', options: ['30–35 km atrofida', '3–5 km', '100 km dan ortiq', '1 000 km'] },
      { id: 'q3', type: 'multi', q: 'Geografik qobiqqa TO‘LIQ kiradigan qobiqlarni belgilang.', options: ['gidrosfera', 'biosfera', 'butun litosfera', 'butun atmosfera'] },
      { id: 'q4', type: 'tf', q: 'Organik hayot faqat geografik qobiqda mavjud.' },
      { id: 'q5', type: 'tf', q: 'Atmosferadagi nam 3 000 yilda bir marta yangilanadi.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Ozon qatlami', 'Troposfera', 'Gidrosfera', 'Biosfera'], right: ['tiriklikni ultrabinafsha nurlardan himoya qiladi', 'atmosferaning quyi qismi', 'suv qobig‘i: okean va quruqlik suvlari', 'hayot qobig‘i: o‘simliklar va hayvonlar'] },
      { id: 'q7', type: 'single', q: 'Geografik qobiqdagi jarayonlarning asosiy energiya manbai nima?', options: ['Quyosh energiyasi', 'Yerning ichki energiyasi', 'shamol', 'Oy'] },
      { id: 'q8', type: 'short', q: 'Yerning qattiq tosh qobig‘i qanday ataladi? (bir so‘z)' },
    ],
  },

  /* ───────────── 3.2 ───────────── */
  {
    id: '3.2', chapter: 3, bookPage: 42,
    title: 'Geografik qobiqning rivojlanish bosqichlari',
    textbook: 'Darslik: 21–23-betlar',
    badge: '4,6 mlrd yil → hozirgi kun',
    essence: 'Geografik qobiq uch bosqichda rivojlangan: nobiogen (4,6 mlrd yildan 570 mln yil avvalgacha), biogen (570 mln yil avval boshlangan) va antropogen (inson paydo bo‘lgan 2 mln yil avvaldan hozirgacha). Yer tarixining hisobi geoxronologik jadvalda aks ettiriladi.',
    concepts: [
      ['Nobiogen bosqich', 'arxey va proterozoy eralari; qobiq qismlari shakllangan, hayot sezilarli ta’sir ko‘rsatmagan.'],
      ['Biogen bosqich', 'paleozoy, mezozoy va kaynozoy eralari; tirik organizmlar taraqqiy etgan, biosfera shakllangan.'],
      ['Antropogen bosqich', 'inson paydo bo‘lgandan hozirgacha; xo‘jalik faoliyati tabiatga sezilarli ta’sir qilmoqda.'],
      ['Geoxronologiya', '«ge» — yer, «xronos» — vaqt, «logos» — fan: Yer yoshi hisobi.'],
      ['Eon', 'eng yirik vaqt bo‘lagi: kriptozoy va fanerozoy.'],
      ['Era', 'eon qismi: arxey, proterozoy, paleozoy, mezozoy, kaynozoy.'],
      ['Davr', 'era qismi, masalan, toshko‘mir, yura, bo‘r davrlari.'],
      ['Orolbo‘yi muammosi', 'antropogen bosqichdagi ekologik muammoga misol.'],
    ],
    ideaTitle: 'Asosiy g‘oya: uch bosqich',
    remember: 'Tirik organizmlar 3,8–3,5 mlrd yil avval paydo bo‘lgan. Lekin ular juda oddiy bo‘lgani uchun geografik qobiqqa deyarli ta’sir qilmagan — shu sababli birinchi bosqich «nobiogen» deyiladi.',
    infoTitle: 'Geoxronologik jadval: eralar va hayotning rivojlanishi',
    tasks: [
      {
        id: '3.2-t1', n: 1, icon: '🧠', title: 'Qaysi era, qaysi bosqich?', badge: 'Vaqt detektivi', kind: 'auto', maxScore: 10,
        instruction: 'Geoxronologik jadvaldan foydalanib, eraning nomini va bosqichni tanlang.',
        table: { columns: ['№', 'Hodisa', 'Era', 'Bosqich'], rows: [
          ['1', 'Oddiy bakteriyalar va suvo‘tlar paydo bo‘ldi.', sel('e1', ERAS), sel('b1', STAGES)],
          ['2', 'Bahaybat dinozavrlar paydo bo‘ldi.', sel('e2', ERAS), sel('b2', STAGES)],
          ['3', 'Toshko‘mir hosil bo‘ldi, keksa tog‘lar paydo bo‘ldi.', sel('e3', ERAS), sel('b3', STAGES)],
          ['4', 'Yosh tog‘lar va tabiat zonalari shakllandi.', sel('e4', ERAS), sel('b4', STAGES)],
          ['5', 'Orol dengizi qurib bormoqda.', sel('e5', ERAS), sel('b5', STAGES)],
        ] },
      },
      {
        id: '3.2-t2', n: 2, icon: '🗺', title: 'Yer tarixi bir sutkada', badge: 'Matematik model', kind: 'mixed', maxScore: 2,
        instruction: 'Yer tarixini (4,6 mlrd yil) 24 soat deb oling. Formula: soat = 24 − (necha yil oldin ÷ 4 600 mln × 24).',
        figure: 'clock32',
        table: { columns: ['Voqea', 'Necha yil oldin', 'Soat'], rows: [
          ['Yer paydo bo‘ldi', '4 600 mln', '00:00'],
          ['Biogen bosqich boshlandi', '570 mln', sel('tBio', ['18:00 atrofida', '21:00 atrofida', '23:00 atrofida', '23:59 dan keyin'])],
          ['Inson paydo bo‘ldi', '2 mln', sel('tMan', ['18:00 atrofida', '21:00 atrofida', '23:00 atrofida', '23:59 dan keyin'])],
        ] },
        extra: [{ label: 'Xulosa: inson Yer tarixining qancha qismida yashamoqda?', field: area('concl') }],
      },
      {
        id: '3.2-t3', n: 3, icon: '💡', title: 'Muzey ekskursovodi', badge: 'Kreativ loyiha', kind: 'open', maxScore: 3,
        instruction: 'Siz tabiat muzeyining ekskursovodisiz. Har bir zalga bitta eksponat tanlang va bir jumla izoh yozing.',
        table: { columns: ['Zal', 'Eksponat', 'Mening izohim'], rows: [
          ['Nobiogen', area('ex1'), area('c1')], ['Biogen', area('ex2'), area('c2')], ['Antropogen', area('ex3'), area('c3')],
        ] },
      },
    ],
    crossword: { id: '3.2-xw',
      across: [
        { n: 3, clue: 'Eng qadimgi era', len: 5, row: 1, col: 1 },
        { n: 4, clue: 'Eonning qismi', len: 3, row: 1, col: 7 },
        { n: 7, clue: 'Inson ta’siri bosqichi', len: 10, row: 3, col: 0 },
        { n: 8, clue: 'Eng yirik vaqt bo‘lagi', len: 3, row: 5, col: 0 },
        { n: 9, clue: 'Hayot rivojlangan bosqich', len: 6, row: 8, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Dinozavrlar erasi', len: 7, row: 0, col: 4 },
        { n: 2, clue: 'Yosh tog‘lar erasi', len: 8, row: 0, col: 9 },
        { n: 5, clue: 'Toshko‘mir hosil bo‘lgan era', len: 8, row: 2, col: 0 },
        { n: 6, clue: 'Birinchi bosqich', len: 8, row: 2, col: 6 },
      ] },
    rebus: [{ e: '🌍', pre: 1 }, '+', { letter: 'A' }],
    research: { text: 'Yashash joyingiz relyefi (tog‘, tekislik) qaysi erada shakllangan bo‘lishi mumkin? Kattalardan yoki kitoblardan aniqlang.', link: { label: 'Google Earth Timelapse — Yer yuzi qanday o‘zgaryapti', url: 'https://earthengine.google.com/timelapse/' } },
    reflection: ['3 bosqichni bilaman', 'Eralarni tartiblayman', 'Inson ta’sirini tushuntiraman'],
    test: [
      { id: 'q1', type: 'order', q: 'Eralarni eng qadimgisidan boshlab tartiblang.', items: ['Arxey', 'Proterozoy', 'Paleozoy', 'Mezozoy', 'Kaynozoy'] },
      { id: 'q2', type: 'single', q: 'Biogen bosqich qachon boshlangan?', options: ['570 mln yil avval', '4,6 mlrd yil avval', '2 mln yil avval', '10 ming yil avval'] },
      { id: 'q3', type: 'single', q: 'Bahaybat dinozavrlar qaysi erada yashagan?', options: ['mezozoy', 'arxey', 'kaynozoy', 'proterozoy'] },
      { id: 'q4', type: 'tf', q: 'Antropogen bosqich inson paydo bo‘lgan 2 mln yil avvaldan hozirgacha davom etmoqda.' },
      { id: 'q5', type: 'tf', q: 'Nobiogen bosqichda tirik organizmlar geografik qobiqqa kuchli ta’sir ko‘rsatgan.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Eon', 'Era', 'Davr', 'Geoxronologiya'], right: ['eng yirik vaqt bo‘lagi', 'eon qismi', 'era qismi, masalan, yura davri', 'Yer yoshi hisobi'] },
      { id: 'q7', type: 'multi', q: 'Biogen bosqichga kiradigan eralarni belgilang.', options: ['paleozoy', 'mezozoy', 'kaynozoy', 'arxey'] },
      { id: 'q8', type: 'short', q: 'Antropogen bosqichdagi ekologik muammoga misol: «... muammosi». Tushirib qoldirilgan so‘zni yozing.' },
    ],
  },

  /* ───────────── 3.3 ───────────── */
  {
    id: '3.3', chapter: 3, bookPage: 46,
    title: 'Litosfera va uning harakatlari',
    textbook: 'Darslik: 24–27-betlar',
    essence: 'Litosfera — Yerning qattiq tosh qobig‘i: unga yer po‘sti va mantiyaning yuqori qismi kiradi. Litosfera 13 ta asosiy plitadan iborat; ular yumshoq astenosfera ustida siljiydi. Plitalar to‘qnashgan joylarda yosh tog‘lar, vulqonlar va zilzilalar hosil bo‘ladi.',
    concepts: [
      ['Litosfera', '«litos» — tosh: yer po‘sti va mantiyaning yuqori qismi.'],
      ['Materik yer po‘sti', 'cho‘kindi, granit va bazalt qatlamlari; tekisliklarda 35–40 km, Himolayda 80 km gacha.'],
      ['Okean yer po‘sti', 'okeanlar tagidagi yupqaroq po‘st; unda granit qatlam yo‘q.'],
      ['Moxo chegarasi', 'yer po‘sti va mantiya chegarasi; 1909-yilda A. Moxorovichich aniqlagan.'],
      ['Platforma', 'qadimgi, barqaror, tekislangan qism; relyefda tekislikka to‘g‘ri keladi.'],
      ['Geosinklinal', 'serharakat hudud: zilzila, vulqon, tog‘ burmalanishi.'],
      ['Mobilizm', '1912-yil, A. Vegener: materiklar siljiydi; Pangeya parchalangan.'],
      ['Astenosfera', '«astenos» — kuchsiz: plitalar siljiydigan yumshoq qatlam.'],
    ],
    ideaTitle: 'Asosiy g‘oya: yer po‘stining ikki turi',
    remember: 'Abu Rayhon Beruniy A. Vegenerdan qariyb 9 asr avval yozgan: qit’alar suvda suzib yurgan daraxt barglari singari sekin yaqinlashib yoki uzoqlashib turadi.',
    infoTitle: 'Materiklarning siljishi (A. Vegener g‘oyasi)',
    tasks: [
      {
        id: '3.3-t1', n: 1, icon: '🧠', title: 'Platforma yoki geosinklinal?', badge: 'Saralash', kind: 'auto', maxScore: 5,
        instruction: 'Har bir belgi qaysi hududga xos? P — platforma, G — geosinklinal.',
        table: { columns: ['№', 'Belgi', 'P / G'], rows: [
          ['1', 'Kuchli zilzilalar bo‘lib turadi.', sel('g1', ['P', 'G'])],
          ['2', 'Relyefda keng tekislikka to‘g‘ri keladi.', sel('g2', ['P', 'G'])],
          ['3', 'Harakatdagi vulqonlar bor.', sel('g3', ['P', 'G'])],
          ['4', 'Yer po‘stining qadimgi, barqaror qismi.', sel('g4', ['P', 'G'])],
          ['5', 'Tog‘ burmalanishlari ro‘y beradi.', sel('g5', ['P', 'G'])],
        ] },
      },
      {
        id: '3.3-t2', n: 2, icon: '🗺', title: 'Relyef shakli qanday?', badge: 'Shkala bilan ishlash', kind: 'auto', maxScore: 6,
        instruction: 'Shkaladan foydalanib, har bir joy relyefining nomini tanlang.',
        figure: 'scale33',
        table: { columns: ['Joy', 'Balandlik', 'Relyef shakli'], rows: [
          ['O‘lik dengiz sohili', '−405 m', sel('r1', RELIEF33)],
          ['Tekislik', '150 m', sel('r2', RELIEF33)],
          ['Tepaliklar', '350 m', sel('r3', RELIEF33)],
          ['Tog‘ etagi', '1 500 m', sel('r4', RELIEF33)],
          ['Tog‘ tizmasi', '2 500 m', sel('r5', RELIEF33)],
          ['Jomolungma', '8 848 m', sel('r6', RELIEF33)],
        ] },
      },
      {
        id: '3.3-t3', n: 3, icon: '💡', title: '100 mln yildan keyingi Yer', badge: 'Bashorat', kind: 'open', maxScore: 3,
        instruction: 'Plitalar hozirgi yo‘nalishda harakatlansa, 100 mln yildan keyin dunyo xaritasi qanday bo‘lishi mumkin? 2 ta mumkin bo‘lgan o‘zgarishni yozing va taxminiy xarita chizing.',
        figure: 'drawpad',
        table: { columns: ['', 'Mumkin bo‘lgan o‘zgarish'], rows: [['1', area('ch1')], ['2', area('ch2')]] },
      },
    ],
    crossword: { id: '3.3-xw',
      across: [
        { n: 2, clue: 'Plitalar chegarasida otiladi', len: 6, row: 1, col: 2 },
        { n: 6, clue: 'Litosferaning yirik bo‘lagi', len: 5, row: 5, col: 0 },
        { n: 7, clue: 'Yer po‘sti ostidagi qobiq', len: 7, row: 7, col: 0 },
        { n: 8, clue: 'Barqaror qadimgi qism', len: 9, row: 9, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Pangeyaning janubiy qismi', len: 8, row: 0, col: 6 },
        { n: 3, clue: 'Pangeyaning shimoliy qismi', len: 9, row: 1, col: 4 },
        { n: 4, clue: 'Mobilizm muallifi', len: 7, row: 3, col: 8 },
        { n: 5, clue: 'Yagona qadimgi materik', len: 7, row: 3, col: 10 },
        { n: 7, clue: 'Po‘st va mantiya chegarasi', len: 4, row: 7, col: 0 },
      ] },
    rebus: [{ e: '🥟' }, '+', { letter: 'YA' }],
    research: { text: 'Onlayn xaritada so‘nggi haftadagi zilzilalar qayerda bo‘lganini ko‘ring. Ular plitalar chegarasiga to‘g‘ri keladimi?', link: { label: 'USGS — real vaqtdagi zilzilalar xaritasi', url: 'https://earthquake.usgs.gov/earthquakes/map/' } },
    reflection: ['Yer po‘sti turlarini bilaman', 'Plitalar harakatini tushuntiraman', 'Tog‘ turlarini ajrataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Mobilizm g‘oyasining muallifi kim?', options: ['A. Vegener', 'A. Moxorovichich', 'Eratosfen', 'Magellan'] },
      { id: 'q2', type: 'single', q: 'Moxo chegarasi nimalarni ajratadi?', options: ['yer po‘sti va mantiyani', 'atmosfera va gidrosferani', 'plitalarni', 'materik va okeanni'] },
      { id: 'q3', type: 'single', q: 'Litosfera nechta asosiy plitadan iborat?', options: ['13', '6', '4', '30'] },
      { id: 'q4', type: 'tf', q: 'Okean yer po‘stida granit qatlam yo‘q.' },
      { id: 'q5', type: 'tf', q: 'Platforma — zilzila va vulqonlar ko‘p bo‘ladigan serharakat hudud.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Litosfera', 'Astenosfera', 'Platforma', 'Geosinklinal'], right: ['yer po‘sti va mantiyaning yuqori qismi', 'plitalar siljiydigan yumshoq qatlam', 'qadimgi, barqaror, tekislangan qism', 'serharakat hudud: zilzila, vulqon, tog‘ burmalanishi'] },
      { id: 'q7', type: 'order', q: 'Materiklarning siljish bosqichlarini tartiblang.', items: ['Pangeya va Pantalassa', 'Lavraziya, Gondvana va Tetis', '6 ta materik, 4 ta okean'] },
      { id: 'q8', type: 'short', q: 'Yagona qadimgi materikning nomini yozing.' },
    ],
  },

  /* ───────────── 3.4 ───────────── */
  {
    id: '3.4', chapter: 3, bookPage: 50,
    title: 'Yerning iqlim mintaqalari',
    textbook: 'Darslik: 28–30-betlar',
    badge: '7 asosiy + 6 oraliq',
    essence: 'Iqlim — ob-havoning biror joyga xos ko‘p yillik rejimi. Unga geografik kenglik, havo massalari, relyef, yer yuzasining holati va okean oqimlari ta’sir qiladi. Yer yuzida 7 ta asosiy va 6 ta oraliq iqlim mintaqasi bor.',
    concepts: [
      ['Iqlim', 'ob-havoning biror joyga xos ko‘p yillik rejimi.'],
      ['Iqlim hosil qiluvchi omillar', 'geografik kenglik, havo massalari, relyef, yer yuzasining holati, okean oqimlari.'],
      ['Havo massasi', 'troposferaning bir xil xususiyatga ega katta hajmdagi havosi.'],
      ['Ekvatorial havo', 'issiq va nam.'],
      ['Tropik havo', 'issiq va quruq.'],
      ['Mo‘tadil havo', 'iliq va nam.'],
      ['Qutbiy havo', 'Arktika va Antarktika havosi: sovuq va quruq.'],
      ['Asosiy va oraliq mintaqa', 'asosiyda yil bo‘yi bitta havo massasi, oraliqda («sub» — yoni) fasllarga qarab almashadi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: iqlimni nima yaratadi?',
    remember: 'Ekvatordan har ikki qutb tomon havoning o‘rtacha yillik harorati +25…+26 °C dan −10 °C gacha pasayib boradi.',
    infoTitle: 'Yerning iqlim mintaqalari: 7 asosiy + 6 oraliq',
    tasks: [
      {
        id: '3.4-t1', n: 1, icon: '🧠', title: 'Qaysi iqlim mintaqasi?', badge: 'Tavsifdan topish', kind: 'auto', maxScore: 5,
        instruction: 'Tavsifga qarab iqlim mintaqasini tanlang.',
        table: { columns: ['№', 'Tavsif', 'Iqlim mintaqasi'], rows: [
          ['1', 'Yil bo‘yi issiq va seryomg‘ir, harorat +24…+26 °C.', sel('z1', ZONES)],
          ['2', 'Yozi issiq va quruq, qishi iliq va quruq, yog‘in kam.', sel('z2', ZONES)],
          ['3', 'To‘rtta fasl aniq namoyon bo‘ladi.', sel('z3', ZONES)],
          ['4', 'Yil bo‘yi sovuq, yer qor va muz bilan qoplangan.', sel('z4', ZONES)],
          ['5', 'Yozda ekvatorial, qishda tropik havo hukmron.', sel('z5', ZONES)],
        ] },
      },
      {
        id: '3.4-t2', n: 2, icon: '🗺', title: 'Mintaqalarni nomlang', badge: 'Xaritadagi sirni top', kind: 'auto', maxScore: 14,
        instruction: 'Sxemada Shimoliy yarimshar qutbdan ekvatorgacha ko‘rsatilgan. 1–7 mintaqani nomlang va turini belgilang.',
        figure: 'zones34',
        table: { columns: ['№', 'Iqlim mintaqasi', 'Asosiy / oraliq'], rows: [1, 2, 3, 4, 5, 6, 7].map((i) => [String(i), sel('n' + i, ZONES), sel('k' + i, ['asosiy', 'oraliq'])]) },
      },
      {
        id: '3.4-t3', n: 3, icon: '💡', title: 'Uch mintaqaga sayohat', badge: 'Sayohat rejasi', kind: 'open', maxScore: 3,
        instruction: 'Siz uch xil iqlim mintaqasiga sayohatga chiqasiz. Har biri uchun nima olasiz va u yerda uylar qanday quriladi?',
        table: { columns: ['Mintaqa', 'Kiyim va jihozlar', 'Uylar qanday?'], rows: [
          ['Ekvatorial', area('w1'), area('h1')], ['Mo‘tadil', area('w2'), area('h2')], ['Qutbiy', area('w3'), area('h3')],
        ] },
      },
    ],
    crossword: { id: '3.4-xw',
      across: [
        { n: 1, clue: 'Havo ...si', len: 5, row: 0, col: 5 },
        { n: 4, clue: 'Issiq va quruq havo', len: 6, row: 2, col: 4 },
        { n: 7, clue: 'Ko‘p yillik ob-havo rejimi', len: 5, row: 4, col: 3 },
        { n: 9, clue: 'Yil bo‘yi issiq va nam mintaqa', len: 10, row: 9, col: 0 },
      ],
      down: [
        { n: 2, clue: 'Shimoliy qutbiy mintaqa', len: 7, row: 0, col: 9 },
        { n: 3, clue: 'Tropik va mo‘tadil orasidagi', len: 9, row: 1, col: 1 },
        { n: 5, clue: 'Iqlim omillaridan biri', len: 6, row: 2, col: 5 },
        { n: 6, clue: 'Iqlim ...si', len: 7, row: 3, col: 3 },
        { n: 8, clue: 'To‘rt fasl aniq mintaqa', len: 7, row: 4, col: 7 },
      ] },
    rebus: [{ e: '📦', note: 'I = B' }],
    research: { text: 'Bir hafta davomida harorat, yog‘in va shamolni kuzatib yozing. Yashash joyingiz qaysi iqlim mintaqasida?', link: { label: 'Butunjahon meteorologiya tashkiloti (WMO)', url: 'https://wmo.int/' } },
    reflection: ['Iqlim omillarini bilaman', 'Havo massalarini farqlayman', '13 mintaqani sanayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Yer yuzida nechta asosiy iqlim mintaqasi bor?', options: ['7', '6', '13', '4'] },
      { id: 'q2', type: 'single', q: 'Oraliq iqlim mintaqasida havo massalari qanday bo‘ladi?', options: ['fasllarga qarab almashadi', 'yil bo‘yi bitta havo massasi', 'havo massasi bo‘lmaydi', 'faqat qutbiy havo'] },
      { id: 'q3', type: 'multi', q: 'Iqlim hosil qiluvchi omillarni belgilang.', options: ['geografik kenglik', 'okean oqimlari', 'relyef', 'aholi soni'] },
      { id: 'q4', type: 'tf', q: 'Tropik havo issiq va quruq bo‘ladi.' },
      { id: 'q5', type: 'tf', q: 'Ekvatordan qutblarga tomon o‘rtacha yillik harorat ko‘tariladi.' },
      { id: 'q6', type: 'match', q: 'Havo massasini tavsifi bilan moslashtiring.', left: ['Ekvatorial havo', 'Tropik havo', 'Mo‘tadil havo', 'Qutbiy havo'], right: ['issiq va nam', 'issiq va quruq', 'iliq va nam', 'sovuq va quruq'] },
      { id: 'q7', type: 'order', q: 'Shimoliy yarimsharda ekvatordan qutbga tomon mintaqalarni tartiblang.', items: ['Ekvatorial', 'Subekvatorial', 'Tropik', 'Subtropik', 'Mo‘tadil', 'Subarktika', 'Arktika'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Yer yuzida jami nechta iqlim mintaqasi bor? (faqat son)' },
    ],
  },

  /* ───────────── 3.5 ───────────── */
  {
    id: '3.5', chapter: 3, bookPage: 54,
    title: 'Landshaftlar',
    textbook: 'Darslik: 31–33-betlar',
    essence: 'Landshaft — bitta relyef turi, bir xil iqlim va tabiat komponentlaridan iborat, ularning o‘zaro aloqadorligi natijasida vujudga kelgan geotizim. Tabiat zonalari ekvatordan qutblarga tomon (kenglik zonalligi) va tog‘larda etakdan cho‘qqiga tomon (balandlik mintaqalari) almashinadi.',
    concepts: [
      ['Tabiat komponentlari', 'havo, relyef, tog‘ jinslari, suvlar, tuproq, o‘simlik va hayvonot olami.'],
      ['Landshaft', 'nemischa: «land» — yer, «shaft» — o‘zaro aloqadorlik.'],
      ['Tabiiy landshaft', 'inson foydalanmaydigan hudud: Antarktida, baland tog‘lar, qalin o‘rmonlar.'],
      ['Tabiiy-antropogen landshaft', 'oraliq tur: yaylovlar, lalmikor yerlar.'],
      ['Antropogen landshaft', 'inson faoliyati o‘zgartirgan landshaft («antropos» — odam).'],
      ['Tabiat zonasi', 'harorati, namligi, tuprog‘i, o‘simlik va hayvonlari bir xil yirik geotizim.'],
      ['Kenglik zonalligi', 'zonalarning ekvatordan qutblarga tomon almashinishi.'],
      ['Balandlik mintaqalari', 'tog‘da harorat har 100 m da 0,6 °C ga pasayadi, zonalar «belbog‘» kabi almashinadi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: komponentlar bir-biriga bog‘liq',
    remember: 'Tog‘da har 100 m ko‘tarilganda harorat 0,6 °C ga pasayadi. Demak 2 000 m balandlikda etakdagidan taxminan 12 °C sovuqroq bo‘ladi.',
    infoTitle: 'Kenglik zonalligi: ekvatordan qutbga',
    tasks: [
      {
        id: '3.5-t1', n: 1, icon: '🧠', title: 'Landshaft turini aniqlang', badge: 'Saralash', kind: 'auto', maxScore: 6,
        instruction: 'T — tabiiy, TA — tabiiy-antropogen, A — antropogen landshaft.',
        table: { columns: ['№', 'Joy', 'T / TA / A'], rows: [
          ['1', 'Antarktida muzliklari', sel('l1', ['T', 'TA', 'A'])],
          ['2', 'Tog‘ yonbag‘ridagi yaylov', sel('l2', ['T', 'TA', 'A'])],
          ['3', 'Shahar mahallasi', sel('l3', ['T', 'TA', 'A'])],
          ['4', 'Lalmikor bug‘doyzor', sel('l4', ['T', 'TA', 'A'])],
          ['5', 'Qalin tayga o‘rmoni', sel('l5', ['T', 'TA', 'A'])],
          ['6', 'Suv ombori', sel('l6', ['T', 'TA', 'A'])],
        ] },
      },
      {
        id: '3.5-t2', n: 2, icon: '🗺', title: 'Tog‘ga chiqqanda harorat', badge: 'Hisoblash', kind: 'auto', maxScore: 5,
        instruction: 'Tog‘ etagida (0 m) harorat +24 °C. Har 100 m da 0,6 °C pasayishini hisobga olib jadvalni to‘ldiring.',
        figure: 'mountain35',
        table: { columns: ['Balandlik', 'Harorat (°C)'], rows: [
          ['0 m', '+24 °C'], ['1 000 m', num('t1000', '°C')], ['2 000 m', num('t2000', '°C')], ['3 000 m', num('t3000', '°C')], ['4 000 m', num('t4000', '°C')],
        ] },
        extra: [{ label: 'Qor chegarasi taxminan qaysi balandlikda?', field: sel('snow', ['1 000 m', '2 000 m', '3 000 m', '4 000 m']) }],
      },
      {
        id: '3.5-t3', n: 3, icon: '💡', title: 'Ariq qurib qolsa…', badge: 'Sabab-oqibat zanjiri', kind: 'open', maxScore: 3,
        instruction: 'Bir komponent — suv o‘zgardi. Boshqa komponentlar qanday o‘zgaradi?',
        table: { columns: ['Komponent', 'Qanday o‘zgaradi?'], rows: [['Tuproq', area('soil')], ['O‘simliklar', area('plants')], ['Hayvonlar', area('animals')]] },
      },
    ],
    crossword: { id: '3.5-xw',
      across: [
        { n: 2, clue: 'Tarkibiy qism', len: 9, row: 1, col: 2 },
        { n: 5, clue: 'Geotizimning nomi', len: 9, row: 3, col: 0 },
        { n: 6, clue: 'Ignabargli o‘rmonlar zonasi', len: 5, row: 5, col: 0 },
        { n: 8, clue: 'O‘tli keng tekislik zonasi', len: 5, row: 8, col: 0 },
        { n: 9, clue: 'Tabiiy-antropogen landshaft', len: 6, row: 10, col: 0 },
      ],
      down: [
        { n: 1, clue: 'Komponentlar tizimi', len: 8, row: 0, col: 8 },
        { n: 3, clue: 'Tayga va Arktika orasidagi zona', len: 6, row: 1, col: 10 },
        { n: 4, clue: 'Ekvatorial o‘rmonlar yonidagi zona', len: 7, row: 2, col: 1 },
        { n: 7, clue: 'Tropik qurg‘oq zona', len: 4, row: 7, col: 3 },
      ] },
    rebus: [{ e: '🍵', note: 'O = O‘, Y = L' }],
    research: { text: 'Mahallangizning qaysi qismi tabiiy, qaysi qismi inson o‘zgartirgan? Kichik sxema chizing.', link: { label: 'Google Earth — mahallangizni yuqoridan ko‘ring', url: 'https://earth.google.com/' } },
    reflection: ['Komponentlarni sanayman', 'Landshaft turlarini ajrataman', 'Zonallikni tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: '«Landshaft» so‘zi qaysi tildan olingan?', options: ['nemischa', 'yunoncha', 'lotincha', 'arabcha'] },
      { id: 'q2', type: 'single', q: 'Tog‘da har 100 m ko‘tarilganda harorat qanchaga pasayadi?', options: ['0,6 °C', '6 °C', '1 °C', '0,1 °C'] },
      { id: 'q3', type: 'multi', q: 'Tabiat komponentlarini belgilang.', options: ['tuproq', 'suvlar', 'o‘simlik olami', 'shahar ko‘chalari'] },
      { id: 'q4', type: 'tf', q: 'Lalmikor yerlar — tabiiy-antropogen landshaftga misol.' },
      { id: 'q5', type: 'tf', q: 'Antarktida muzliklari — antropogen landshaft.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Tabiiy landshaft', 'Antropogen landshaft', 'Tabiat zonasi', 'Kenglik zonalligi'], right: ['inson foydalanmaydigan hudud', 'inson faoliyati o‘zgartirgan landshaft', 'harorati, namligi, tuprog‘i bir xil yirik geotizim', 'zonalarning ekvatordan qutblarga tomon almashinishi'] },
      { id: 'q7', type: 'order', q: 'Tabiat zonalarini ekvatordan qutbga tomon tartiblang.', items: ['Ekvatorial o‘rmonlar', 'Savannalar', 'Cho‘llar', 'Tayga', 'Tundra'] },
      { id: 'q8', type: 'short', numeric: true, q: '2 000 m balandlikda harorat etakdagidan taxminan necha gradus past bo‘ladi? (faqat son)' },
    ],
  },

  /* ───────────── 3.6 ───────────── */
  {
    id: '3.6', chapter: 3, bookPage: 58,
    title: 'Yer yuzi aholisi va uning tabiatga ta’siri',
    textbook: 'Darslik: 34–35-betlar',
    essence: 'Insoniyatning qadimgi vatani Afrika va Janubi-g‘arbiy Osiyo deb hisoblanadi. Aholi soni tez o‘smoqda va Yer yuzida notekis joylashgan: ko‘pchilik dengiz va okean sohillari yaqinida yashaydi. Inson xo‘jalik bilan shug‘ullanib, tabiatni o‘zgartiradi.',
    concepts: [
      ['Demografik portlash', 'XX asrning 60-yillarida aholining juda tez sur’atda o‘sishi.'],
      ['Irqlar', 'dunyo aholisi asosan to‘rt katta irqqa mansub: yevropeoid, mongoloid, negroid, avstraloid.'],
      ['Irqiy belgilar', 'teri, soch rangi va shakli, ko‘z shakli kabi belgilar; tabiiy sharoit ta’sirida vujudga kelgan.'],
      ['Notekis joylashuv', 'aholi qulay tabiat, dengiz transporti va rivojlangan xo‘jalik bor joylarda zich.'],
      ['Sho‘rlanish', 'qurg‘oqchil o‘lkalarda ortiqcha sug‘orish oqibati.'],
      ['O‘rmonlarning kesilishi', 'daraxtlar ko‘plab kesilib, o‘rmon maydoni qisqarmoqda.'],
      ['Ifloslanish', 'gazsimon moddalar atmosferaga, qattiq va suyuq moddalar tuproq va suvga tushadi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: odamlar qayerda zich yashaydi?',
    remember: 'BMT ma’lumotiga ko‘ra, 2022-yil 15-noyabrda Yer aholisi 8 mlrd kishiga yetdi. 1804-yilda esa atigi 1 mlrd kishi bo‘lgan. (Manba: BMT, 2022)',
    infoTitle: 'Yer yuzi aholisining o‘sishi (mlrd kishi)',
    tasks: [
      {
        id: '3.6-t1', n: 1, icon: '🧠', title: 'Inson faoliyati → tabiatga ta’siri', badge: 'Sabab va oqibat', kind: 'auto', maxScore: 4,
        instruction: 'Har bir faoliyatning tabiatga ta’sirini tanlang.',
        table: { columns: ['№', 'Inson faoliyati', 'Tabiatga ta’siri'], rows: [
          ['1', 'Qurg‘oqchil joyda ortiqcha sug‘orish', sel('i1', IMPACT)],
          ['2', 'Daraxtlarni ko‘plab kesish', sel('i2', IMPACT)],
          ['3', 'Sanoat korxonalarining tutuni', sel('i3', IMPACT)],
          ['4', 'Shaharlarning kengayishi', sel('i4', IMPACT)],
        ] },
      },
      {
        id: '3.6-t2', n: 2, icon: '🗺', title: 'Aholi qanchalik tez ko‘paydi?', badge: 'Jadval bilan ishlash', kind: 'auto', maxScore: 6,
        instruction: 'Darslik jadvalidagi bo‘sh kataklarni to‘ldiring: aholi 1 mlrd ga ko‘payishi uchun necha yil ketgan?',
        table: { columns: ['Yil', 'Aholi, mlrd', 'Ketgan vaqt'], rows: [
          ['1804', '1', '—'], ['1927', '2', num('y1927', 'yil')], ['1960', '3', '33 yil'], ['1974', '4', num('y1974', 'yil')],
          ['1987', '5', '13 yil'], ['1999', '6', num('y1999', 'yil')], ['2011', '7', '12 yil'],
        ] },
        extra: [
          { label: 'Ketgan vaqt qanday o‘zgarmoqda?', field: sel('trend', ['qisqarmoqda', 'uzaymoqda', 'o‘zgarmayapti']) },
          { label: '2011 dan 2022 gacha necha mlrd qo‘shildi?', field: num('added', 'mlrd') },
          { label: '1804 dan 2022 gacha necha marta ko‘paydi?', field: num('times', 'marta') },
        ],
      },
      {
        id: '3.6-t3', n: 3, icon: '💡', title: '«Yashil mahalla» loyihasi', badge: 'Ekologik loyiha', kind: 'open', maxScore: 3,
        instruction: 'Mahallangizdagi bitta ekologik muammoni tanlang va loyiha rejasini tuzing.',
        table: { columns: ['Loyiha', 'Mening javobim'], rows: [['Muammo', area('problem')], ['Yechim', area('solution')], ['Kim bajaradi?', area('who')]] },
      },
    ],
    crossword: { id: '3.6-xw',
      across: [
        { n: 2, clue: 'Aholi zich yashaydigan joy', len: 5, row: 0, col: 5 },
        { n: 5, clue: '... portlash', len: 10, row: 3, col: 0 },
        { n: 7, clue: 'Kesilib qisqarmoqda', len: 5, row: 6, col: 1 },
        { n: 8, clue: 'Kengayib borayotgan aholi manzili', len: 6, row: 9, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Havo ifloslanish manbai', len: 5, row: 0, col: 3 },
        { n: 2, clue: 'Ortiqcha sug‘orish oqibati', len: 10, row: 0, col: 5 },
        { n: 3, clue: 'Insoniyatning qadimgi vatani', len: 6, row: 2, col: 7 },
        { n: 4, clue: '... muammolar', len: 8, row: 2, col: 9 },
        { n: 6, clue: 'Yevropeoid, mongoloid...', len: 3, row: 5, col: 2 },
      ] },
    rebus: [{ letter: 'A' }, '+', { e: '🌾', pre: 1 }],
    research: { text: 'So‘nggi 10 yilda mahallangizda qanday yangi bino va yo‘llar paydo bo‘ldi? Ular tabiatga qanday ta’sir qildi?', link: { label: 'BMT — dunyo aholisi ma’lumotlari', url: 'https://population.un.org/wpp/' } },
    reflection: ['Aholi o‘sishini tushuntiraman', 'Joylashuv sababini bilaman', 'Ekologik yechim taklif qilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Insoniyatning qadimgi vatani qayer deb hisoblanadi?', options: ['Afrika va Janubi-g‘arbiy Osiyo', 'Avstraliya', 'Janubiy Amerika', 'Antarktida'] },
      { id: 'q2', type: 'single', q: '2022-yilda Yer aholisi qanchaga yetdi?', options: ['8 mlrd', '6 mlrd', '10 mlrd', '4 mlrd'] },
      { id: 'q3', type: 'multi', q: 'Dunyodagi katta irqlarni belgilang.', options: ['yevropeoid', 'mongoloid', 'avstraloid', 'osiyoid'] },
      { id: 'q4', type: 'tf', q: 'Aholining ko‘pchiligi dengiz va okean sohillari yaqinida yashaydi.' },
      { id: 'q5', type: 'tf', q: 'Demografik portlash XIX asr boshida ro‘y bergan.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Demografik portlash', 'Sho‘rlanish', 'Irqiy belgilar', 'Ifloslanish'], right: ['aholining juda tez sur’atda o‘sishi', 'qurg‘oqchil o‘lkalarda ortiqcha sug‘orish oqibati', 'teri, soch rangi va shakli, ko‘z shakli', 'zararli moddalar havo, suv va tuproqqa tushishi'] },
      { id: 'q7', type: 'single', q: 'Yer aholisi qaysi yilda 1 mlrd kishiga yetgan?', options: ['1804', '1927', '1960', '1999'] },
      { id: 'q8', type: 'short', numeric: true, q: '1804-yildan 2022-yilgacha aholi necha marta ko‘paydi? (faqat son)' },
    ],
  },
];
