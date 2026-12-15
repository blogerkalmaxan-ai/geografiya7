import type { Topic, Field } from './types';
import img11 from '../assets/t1-1.webp';
import img12 from '../assets/t1-2.webp';
import { TOPICS3 } from './topics3';
import { TOPICS4 } from './topics4';
import { TOPICS5A } from './topics5a';
import { TOPICS5B } from './topics5b';
import { TOPICS5C } from './topics5c';
import { TOPICS5D } from './topics5d';
import { TOPICS5E } from './topics5e';
import { TOPICS5F } from './topics5f';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const txt = (id: string, placeholder = ''): Field => ({ id, type: 'text', placeholder });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });
const num = (id: string, unit?: string): Field => ({ id, type: 'number', unit });
const tf = (id: string): Field => ({ id, type: 'tf' });

const BRANCHES = ['Iqlimshunoslik', 'Gidrologiya', 'Geomorfologiya', 'Biogeografiya', 'Tuproqlar geografiyasi', 'Aholi geografiyasi', 'Shaharlar geografiyasi', 'Sanoat geografiyasi'];
const TRAVELLERS = ['Xristofor Kolumb', 'Muhammad Xorazmiy', 'Fernan Magellan', 'Abu Rayhon Beruniy', 'Nosir Xisrav', 'Lazarev va Bellinsgauzen', 'Vasko da Gama', 'Ptolemey'];
const EVENTS = ['K — Avstraliya kashfi', 'L — Vasko da Gama Hindistonda', 'M — Magellan ekspeditsiyasi', 'N — Antarktida kashfi', 'P — Kolumb Atlantikada', 'R — Toshkent globusi'];
const COLORS = ['ko‘k', 'yashil', 'sariq', 'jigarrang'];
const RELIEF = ['dengiz (suv)', 'pasttekislik', 'qir', 'tog‘'];
const LAT = ['0°', '30° sh.k.', '60° sh.k.', '30° j.k.', '60° j.k.'];
const LON = ['0°', '30° sh.u.', '60° sh.u.', '90° sh.u.', '120° sh.u.', '150° sh.u.', '30° g‘.u.', '60° g‘.u.', '90° g‘.u.', '120° g‘.u.', '150° g‘.u.'];
const CITIES = ['Toshkent', 'London', 'Kanberra', 'Rio-de-Janeyro', 'Nyu-York'];
const NS = ['Shimoliy', 'Janubiy', 'Ekvator ustida'];
const EW = ['Sharqiy', 'G‘arbiy'];

const BASE: Topic[] = [
  /* ───────────────────────────── 1.1 ───────────────────────────── */
  {
    id: '1.1', chapter: 1, bookPage: 13,
    title: 'Geografiya fani haqida tushuncha',
    textbook: 'Darslik: 6–7-betlar',
    image: img11,
    essence: 'Geografiya — Yer yuzining tabiati, aholisi va xo‘jaligini, inson tabiatdan qanday foydalanishi va uni qanday muhofaza qilishini o‘rganadigan fan. Unga miloddan avvalgi III asrda yunon olimi Eratosfen «Geografika» kitobi bilan asos solgan.',
    concepts: [
      ['Geografiya', 'yunoncha «ge» — Yer, «grafo» — yozaman: «Yerni tasvirlab yozaman».'],
      ['Geograf', 'geografiya bilan shug‘ullanadigan olim yoki mutaxassis.'],
      ['Geografik qobiq', 'geografiyaning o‘rganish obyekti — Yer sayyorasining o‘ziga xos qobig‘i.'],
      ['Tabiiy geografiya', 'tabiat holati, uning o‘zgarishi va tabiat hodisalarining sabablarini o‘rganadi.'],
      ['Ijtimoiy-iqtisodiy geografiya', 'aholi, shaharlar va sanoatni o‘rganadigan tarmoqlar guruhi.'],
      ['Tabiat boyliklari', 'havo, suv, oziq-ovqat, foydali qazilmalar — inson tabiatdan oladigan hamma narsa.'],
      ['Tabiatni muhofaza qilish', 'tabiat «kambag‘allashmasligi», ifloslanmasligi uchun ko‘riladigan choralar.'],
      ['Materiklar va okeanlar tabiiy geografiyasi', '7-sinfda o‘rganiladigan tabiiy geografiya bo‘limi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: tabiat — inson — muhofaza',
    remember: '«Geografika» kitobi yozilganiga qariyb 2 300 yil bo‘ldi. Fanning nomi o‘shandan beri deyarli o‘zgarmagan, lekin geograflar endi Yerni kosmosdan ham kuzatadi.',
    infoTitle: 'Geografiya fanining tarmoqlari',
    tasks: [
      {
        id: '1.1-t1', n: 1, icon: '🧠', title: 'Bu savolga qaysi tarmoq javob beradi?', badge: 'Geografik detektiv', kind: 'auto', maxScore: 10,
        instruction: 'Tarmoq nomini tanlang va guruhini belgilang: T — tabiiy, I — ijtimoiy-iqtisodiy.',
        table: {
          columns: ['№', 'Tergov qilinadigan savol', 'Tarmoq', 'T / I'],
          rows: [
            ['1', 'Nega cho‘lda yog‘in kam, tog‘larda ko‘p?', sel('r1', BRANCHES), sel('g1', ['T', 'I'])],
            ['2', 'Amudaryo suvi yil davomida qanday o‘zgaradi?', sel('r2', BRANCHES), sel('g2', ['T', 'I'])],
            ['3', 'Tog‘ va tekisliklar qanday hosil bo‘lgan?', sel('r3', BRANCHES), sel('g3', ['T', 'I'])],
            ['4', 'Nega ba’zi yerlarni sho‘r bosmoqda?', sel('r4', BRANCHES), sel('g4', ['T', 'I'])],
            ['5', 'Yangi zavodni qayerga qurgan ma’qul?', sel('r5', BRANCHES), sel('g5', ['T', 'I'])],
          ],
        },
      },
      {
        id: '1.1-t2', n: 2, icon: '🗺', title: 'Tabiat boyliklari zanjiri', badge: 'Sabab va oqibat', kind: 'open', maxScore: 3,
        instruction: 'Jadvalni to‘ldiring. Birinchi qator — namuna.',
        table: {
          columns: ['Boylik', 'Inson nima oladi?', 'Noto‘g‘ri foydalanish oqibati', 'Geografik yechim'],
          rows: [
            ['💧 Suv', 'ichimlik, sug‘orish', 'daryolar sayozlanadi', 'tejamkor sug‘orish'],
            ['🟫 Tuproq', area('soil1'), area('soil2'), area('soil3')],
            ['🌬 Havo', area('air1'), area('air2'), area('air3')],
            ['🌳 O‘rmon', area('forest1'), area('forest2'), area('forest3')],
          ],
        },
      },
      {
        id: '1.1-t3', n: 3, icon: '💡', title: 'Yosh geograflar kengashi', badge: 'Muammoli vaziyat', kind: 'open', maxScore: 3,
        instruction: 'Ariq yildan yilga sayozlashmoqda, dala chetida sho‘r paydo bo‘ldi. Mahalla kengashi uchun taklif tayyorlang.',
        table: {
          columns: ['Loyiha kartasi', 'Mening javobim'],
          rows: [
            ['2 ta mumkin bo‘lgan sabab', area('cause')],
            ['Qaysi mutaxassislar kerak?', area('experts')],
            ['Birinchi amaliy taklifim', area('proposal')],
          ],
        },
      },
    ],
    crossword: {
      id: '1.1-xw',
      across: [
        { n: 4, clue: 'Suvlarni o‘rganuvchi tarmoq', len: 11, row: 1, col: 0 },
        { n: 5, clue: 'Tabiiy geografiya o‘rganadi', len: 6, row: 3, col: 3 },
        { n: 7, clue: '«Ge» so‘zining ma’nosi', len: 3, row: 7, col: 2 },
        { n: 8, clue: '... geografiyasi (odamlar)', len: 5, row: 7, col: 6 },
      ],
      down: [
        { n: 1, clue: 'Geografiya asoschisi', len: 9, row: 0, col: 3 },
        { n: 2, clue: 'Geografik ... — o‘rganish obyekti', len: 5, row: 0, col: 6 },
        { n: 3, clue: 'Zavodlar: ... geografiyasi', len: 6, row: 0, col: 10 },
        { n: 4, clue: 'Geografiya mutaxassisi', len: 7, row: 1, col: 0 },
        { n: 6, clue: 'Sho‘r bosadigan boylik', len: 6, row: 3, col: 8 },
      ],
    },
    rebus: [{ e: '🍉', post: 3, note: 'R = B' }, '+', { letter: 'I' }, '+', { e: '🐎', note: 'O = A' }],
    research: { text: 'Uyingiz yonidagi bitta tabiiy obyektni (ariq, bog‘, tepalik) kuzating: uning 3 ta belgisini va 1 ta muammosini yozing.', link: { label: 'Google Earth — Yerni 3D ko‘rinishda kuzating', url: 'https://earth.google.com/' } },
    reflection: ['Ma’nosini tushuntiraman', 'Tarmoqlarni ajrataman', 'Misol keltiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Geografiya faniga kim asos solgan?', options: ['Eratosfen', 'Ptolemey', 'Beruniy', 'Magellan'] },
      { id: 'q2', type: 'single', q: '«Geografiya» so‘zidagi «ge» qismi nimani bildiradi?', options: ['Yer', 'Suv', 'Yozaman', 'Xarita'] },
      { id: 'q3', type: 'multi', q: 'Tabiiy geografiya tarmoqlarini belgilang (bir nechta javob).', options: ['Iqlimshunoslik', 'Gidrologiya', 'Aholi geografiyasi', 'Geomorfologiya', 'Sanoat geografiyasi'] },
      { id: 'q4', type: 'tf', q: 'Ijtimoiy-iqtisodiy geografiya aholi, shaharlar va sanoatni o‘rganadi.' },
      { id: 'q5', type: 'tf', q: '«Geografika» kitobi XIX asrda yozilgan.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Geograf', 'Tabiat boyliklari', 'Tabiatni muhofaza qilish', 'Tabiiy geografiya'], right: ['geografiya bilan shug‘ullanadigan olim yoki mutaxassis', 'havo, suv, oziq-ovqat, foydali qazilmalar', 'tabiat ifloslanmasligi uchun ko‘riladigan choralar', 'tabiat holati va hodisalarining sabablarini o‘rganadi'] },
      { id: 'q7', type: 'order', q: '«Asosiy g‘oya» zanjirini to‘g‘ri tartibga keltiring.', items: ['Tabiat beradi', 'Inson foydalanadi', 'Oqibat', 'Geografiya — oqilona yechim'] },
      { id: 'q8', type: 'short', q: '7-sinfda o‘rganiladigan bo‘lim: «Materiklar va ... tabiiy geografiyasi». Tushirib qoldirilgan so‘zni yozing.' },
    ],
  },

  /* ───────────────────────────── 1.2 ───────────────────────────── */
  {
    id: '1.2', chapter: 1, bookPage: 17,
    title: 'Geografik kashfiyotlar va hozirgi zamon geografiyasi',
    textbook: 'Darslik: 8–10-betlar',
    image: img12,
    essence: 'Savdo, harbiy yurishlar va uzoq sayohatlar Yer haqidagi bilimlarni ko‘paytirdi. Olimlar xaritalar tuzdi, dengizchilar yangi materiklarni kashf etdi. Bugun Yerning barcha joylari xaritaga tushirilgan, geograflar esa sun’iy yo‘ldosh suratlari va geografik axborot tizimlari bilan ishlaydi.',
    concepts: [
      ['Geografik kashfiyot', 'yangi yerlar, dengiz va okeanlarni topish hamda tasvirlash.'],
      ['Materik', 'har tomondan okean suvlari bilan o‘ralgan yirik quruqlik.'],
      ['Qit’a', 'dunyo qismi: Yevrosiyo materigida ikki qit’a — Yevropa va Osiyo bor.'],
      ['Ekspeditsiya', 'aniq maqsad bilan uyushtirilgan ilmiy sayohat.'],
      ['Globus', 'Yerning kichraytirilgan modeli; Beruniy Shimoliy yarimshar globusini yasagan.'],
      ['Sun’iy yo‘ldosh', 'Yer atrofida aylanib, kosmik suratlar oladigan qurilma.'],
      ['Geografik axborot tizimlari (GAT)', 'raqamli xarita va ma’lumotlar bilan ishlaydigan kompyuter tizimlari.'],
      ['«O‘zbek Magellani»', 'ekvatorni ikki marta kesib o‘tgan geograf Hamidulla Hasanovning laqabi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: tasavvurdan isbotgacha',
    remember: 'Toshkent globusi 1984-yilda Hamidulla Hasanov rahbarligida yasalgan: balandligi 2,5 m, diametri 2 m, og‘irligi 490 kg. U O‘zMU Geografiya va tabiiy resurslar fakultetida saqlanadi.',
    infoTitle: 'Kashfiyotlar vaqt chizig‘i',
    tasks: [
      {
        id: '1.2-t1', n: 1, icon: '🧠', title: 'Sayyohni toping', badge: '«Men kimman?» kartochkalari', kind: 'auto', maxScore: 6,
        instruction: 'Har bir gap kimga tegishli? Ismini tanlang.',
        table: {
          columns: ['', 'Kim gapiryapti?', 'Ismi'],
          rows: [
            ['A', 'G‘arbga suzib Hindistonga yo‘l izladim, ammo yangi qit’aga yetdim.', sel('A', TRAVELLERS)],
            ['B', '«Surat ul-Arz» kitobini yozib, O‘rta Osiyo xaritasini tuzdim.', sel('B', TRAVELLERS)],
            ['C', 'Ekspeditsiyam dunyoni aylanib, Yer sharsimonligini isbotladi.', sel('C', TRAVELLERS)],
            ['D', 'Shimoliy yarimshar globusini yasadim.', sel('D', TRAVELLERS)],
            ['E', 'Yetti yillik sayohatda 15 ming km dan ortiq yo‘l bosdim.', sel('E', TRAVELLERS)],
            ['F', '1820-yilda muzlar qoplagan eng janubiy materikni kashf etdik.', sel('F', TRAVELLERS)],
          ],
        },
      },
      {
        id: '1.2-t2', n: 2, icon: '🗺', title: 'Voqealarni tartibga soling', badge: 'Vaqt chizig‘i', kind: 'auto', maxScore: 7,
        instruction: 'Voqea harfini to‘g‘ri yil qatoriga qo‘ying. K — Avstraliya kashfi; L — Vasko da Gama Hindistonda; M — Magellan ekspeditsiyasi; N — Antarktida kashfi; P — Kolumb Atlantikada; R — Toshkent globusi.',
        table: {
          columns: ['Yil', 'Voqea harfi'],
          rows: [
            ['1492', sel('y1492', EVENTS)],
            ['1498', sel('y1498', EVENTS)],
            ['1519–1522', sel('y1519', EVENTS)],
            ['1605', sel('y1605', EVENTS)],
            ['1820', sel('y1820', EVENTS)],
            ['1984', sel('y1984', EVENTS)],
          ],
        },
        extra: [{ label: 'Kolumb va Vasko da Gama sayohatlari orasida necha yil o‘tgan?', field: num('gap', 'yil') }],
      },
      {
        id: '1.2-t3', n: 3, icon: '💡', title: 'Ekspeditsiya kundaligi', badge: 'Kreativ yozuv', kind: 'open', maxScore: 3,
        instruction: 'Siz 1519-yilda Magellan kemasidagi yosh dengizchisiz. Kundalikni to‘ldiring.',
        table: {
          columns: ['Kundalik', 'Mening yozuvim'],
          rows: [
            ['Okeanda ko‘rganim', area('saw')],
            ['Safar nimani isbotladi?', area('proved')],
            ['Bugun buni qanday o‘rganardim?', area('today')],
          ],
        },
      },
    ],
    crossword: {
      id: '1.2-xw',
      across: [
        { n: 6, clue: 'Dunyoni aylanib chiqqan', len: 8, row: 4, col: 4 },
        { n: 8, clue: '«Surat ul-Arz» muallifi', len: 8, row: 7, col: 0 },
        { n: 9, clue: '1820-yil, Antarktida', len: 7, row: 9, col: 2 },
      ],
      down: [
        { n: 1, clue: '1492-yil, Atlantika', len: 6, row: 0, col: 4 },
        { n: 2, clue: 'II asr xaritasi muallifi', len: 8, row: 0, col: 7 },
        { n: 3, clue: 'Globus yasagan alloma', len: 7, row: 0, col: 11 },
        { n: 4, clue: '1605-yil, Avstraliya', len: 7, row: 2, col: 1 },
        { n: 5, clue: 'Yer modeli', len: 6, row: 3, col: 9 },
        { n: 7, clue: 'Vasko da ..., 1498-yil', len: 4, row: 6, col: 3 },
      ],
    },
    rebus: [{ e: '🍒', post: 1, strike: 'I' }, '+', { e: '🚌', pre: 4 }],
    research: { text: 'Katta avloddan 30–50 yil oldin mahallangiz qanday bo‘lganini so‘rang va 2 ta o‘zgarishni yozing.', link: { label: 'NASA Earth Observatory — Yerning kosmik suratlari', url: 'https://earthobservatory.nasa.gov/' } },
    reflection: ['Kashfiyotchilarni bilaman', 'Vaqt tartibini bilaman', 'Zamonaviy usullarni bilaman'],
    test: [
      { id: 'q1', type: 'single', q: '1492-yilda Atlantika orqali Amerikaga yetgan sayyoh kim?', options: ['Kolumb', 'Magellan', 'Vasko da Gama', 'Yanszon'] },
      { id: 'q2', type: 'single', q: '«Surat ul-Arz» asarining muallifi kim?', options: ['Xorazmiy', 'Beruniy', 'Nosir Xisrav', 'Ptolemey'] },
      { id: 'q3', type: 'multi', q: 'Hozirgi zamon geografiyasi usullarini belgilang (bir nechta javob).', options: ['Kosmik suratlar', 'GAT', 'GPS', '«Yerni hayvonlar ko‘taradi» degan tasavvur'] },
      { id: 'q4', type: 'tf', q: 'Antarktida 1820-yilda kashf etilgan.' },
      { id: 'q5', type: 'tf', q: 'Toshkent globusining diametri 5 m.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Qit’a', 'Ekspeditsiya', 'Globus', 'GAT'], right: ['dunyo qismi', 'aniq maqsad bilan uyushtirilgan ilmiy sayohat', 'Yerning kichraytirilgan modeli', 'raqamli xarita va ma’lumotlar bilan ishlaydigan kompyuter tizimlari'] },
      { id: 'q7', type: 'order', q: 'Olim va sayyohlarni vaqt bo‘yicha tartiblang (eng qadimgisidan).', items: ['Eratosfen', 'Ptolemey', 'Xorazmiy', 'Kolumb', 'Magellan'] },
      { id: 'q8', type: 'short', q: '«O‘zbek Magellani» laqabli geografning familiyasini yozing.' },
    ],
  },

  /* ───────────────────────────── 2.1 ───────────────────────────── */
  {
    id: '2.1', chapter: 2, bookPage: 22,
    title: 'Geografik xaritalar',
    textbook: 'Darslik: 11–13-betlar',
    essence: 'Globus Yer shaklini aniq, lekin juda kichik ko‘rsatadi. Geografik xaritada esa Yer yuzasi tekislikda kichraytirilib, shartli belgilar bilan tasvirlanadi. Qabariq yuzani tekislikka tushirganda maydon va yo‘nalish xatoliklari paydo bo‘ladi.',
    concepts: [
      ['Globus', 'Yer modeli: Shimoliy qutb yuqorida, aylanish o‘qi og‘gan holda.'],
      ['Geografik xarita', 'Yer yuzasining tekislikdagi kichraytirilgan, shartli belgili tasviri.'],
      ['Umumgeografik (tabiiy) xarita', 'relyef, daryo, ko‘l, shahar va oqimlarni umumiy ko‘rsatadi.'],
      ['Mavzuli xarita', 'bitta mavzuga oid narsa va hodisalarni ko‘rsatadi: iqlim, tuproq...'],
      ['Siyosiy-ma’muriy xarita', 'davlatlar, viloyat va tumanlar, transport yo‘llari.'],
      ['Raqamli xarita', 'ma’lumotlari doimo yangilanib turadigan xarita.'],
      ['Yozuvsiz xarita', 'faqat konturlar beriladi; amaliy ishlar uchun.'],
      ['Balandliklar shkalasi', 'har bir rang qaysi balandlikni bildirishini ko‘rsatadi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: rang = balandlik',
    remember: 'Ko‘p dunyo xaritalarida Grenlandiya Avstraliya bilan deyarli teng ko‘rinadi. Aslida Avstraliya (7,69 mln km²) Grenlandiyadan (2,17 mln km²) qariyb 3,5 marta katta. Bu — maydon xatoligi. (Manba: CIA World Factbook)',
    infoTitle: 'Geografik xaritalar turlari',
    tasks: [
      {
        id: '2.1-t1', n: 1, icon: '🧠', title: 'Xarita haqidagi 5 ta da’vo', badge: 'To‘g‘ri yoki noto‘g‘ri?', kind: 'mixed', maxScore: 5,
        instruction: '✔ yoki ✘ qo‘ying. Noto‘g‘ri da’voni to‘g‘rilab yozing.',
        table: {
          columns: ['№', 'Da’vo', '✔ / ✘', 'To‘g‘ri varianti'],
          rows: [
            ['1', 'Globusda Janubiy qutb doim yuqorida ko‘rsatiladi.', tf('c1'), txt('fix1')],
            ['2', 'Qutbga yaqin orollar xaritada kattaroq ko‘rinadi.', tf('c2'), txt('fix2')],
            ['3', 'Yozuvsiz xaritada barcha shahar nomlari yozilgan.', tf('c3'), txt('fix3')],
            ['4', 'Dengiz oqimlari xaritada nuqtalar bilan ko‘rsatiladi.', tf('c4'), txt('fix4')],
            ['5', 'Raqamli xarita ma’lumotlari doimo yangilanib turadi.', tf('c5'), txt('fix5')],
          ],
        },
      },
      {
        id: '2.1-t2', n: 2, icon: '🗺', title: 'Relyef profilini o‘qing', badge: 'Profil bilan ishlash', kind: 'auto', maxScore: 15,
        instruction: 'Nuqtalar balandligini o‘qing, xaritadagi rangini va relyef shaklini yozing.',
        figure: 'profile21',
        note: 'Profil masshtabsiz; balandlikni chap shkaladan o‘qing.',
        table: {
          columns: ['', 'Balandlik (m)', 'Rang', 'Relyef'],
          rows: ['A', 'B', 'C', 'D', 'E'].map((p) => [p, num('h' + p, 'm'), sel('c' + p, COLORS), sel('r' + p, RELIEF)]),
        },
      },
      {
        id: '2.1-t3', n: 3, icon: '💡', title: 'Mening mahallam xaritasi', badge: 'Shartli belgilar ixtirochisi', kind: 'open', maxScore: 3,
        instruction: '5 ta obyekt uchun o‘z shartli belgingizni o‘ylab toping va sxematik xarita chizing.',
        figure: 'drawpad',
        table: {
          columns: ['Belgi', 'Obyekt'],
          rows: [1, 2, 3, 4, 5].map((i) => [txt('sym' + i, 'belgi'), txt('obj' + i, 'obyekt')]),
        },
      },
    ],
    crossword: {
      id: '2.1-xw',
      across: [
        { n: 1, clue: '...-ma’muriy xarita', len: 7, row: 0, col: 2 },
        { n: 3, clue: 'Yangilanib turadigan xarita', len: 7, row: 2, col: 2 },
        { n: 4, clue: 'Tog‘ va tekislik xaritasi', len: 6, row: 4, col: 0 },
        { n: 6, clue: '0–200 m rangi', len: 6, row: 6, col: 1 },
        { n: 8, clue: 'Bir mavzuga oid xarita', len: 7, row: 9, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Oqim yo‘nalishi belgisi', len: 7, row: 0, col: 2 },
        { n: 2, clue: 'Yog‘in va harorat xaritasi', len: 5, row: 0, col: 7 },
        { n: 5, clue: 'Yer modeli', len: 6, row: 5, col: 6 },
        { n: 7, clue: '200–500 m rangi', len: 5, row: 6, col: 8 },
      ],
    },
    rebus: [{ letter: 'X' }, '+', { e: '🐝' }, '+', { e: '🚕', post: 3 }],
    research: { text: 'Raqamli xaritada uyingizni «xarita» va «sun’iy yo‘ldosh» rejimida ko‘ring va 2 ta farqni yozing.', link: { label: 'OpenStreetMap — erkin raqamli xarita', url: 'https://www.openstreetmap.org/' } },
    reflection: ['Globus va xaritani farqlayman', 'Xarita turlarini bilaman', 'Shkaladan foydalanaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Faqat konturlar beriladigan, amaliy ishlar uchun xarita qaysi?', options: ['Yozuvsiz xarita', 'Raqamli xarita', 'Siyosiy-ma’muriy xarita', 'Mavzuli xarita'] },
      { id: 'q2', type: 'image', figure: 'scale', q: 'Balandliklar shkalasiga qarang. Sariq rang qaysi balandlikni bildiradi?', options: ['0–200 m', '200–500 m', '500 m dan baland', 'suv, chuqurlik'] },
      { id: 'q3', type: 'multi', q: 'Tabiiy geografik xaritalar turiga kiradiganlarni belgilang.', options: ['relyef', 'tuproqlar', 'davlatlar', 'iqlim'] },
      { id: 'q4', type: 'tf', q: 'Avstraliya Grenlandiyadan qariyb 3,5 marta katta.' },
      { id: 'q5', type: 'tf', q: 'Globusda Janubiy qutb yuqorida ko‘rsatiladi.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Mavzuli xarita', 'Siyosiy-ma’muriy xarita', 'Raqamli xarita', 'Balandliklar shkalasi'], right: ['bitta mavzuga oid narsa va hodisalarni ko‘rsatadi', 'davlatlar, viloyat va tumanlar, transport yo‘llari', 'ma’lumotlari doimo yangilanib turadi', 'har bir rang qaysi balandlikni bildirishini ko‘rsatadi'] },
      { id: 'q7', type: 'order', q: 'Ranglarni eng past joydan eng balandga qarab tartiblang.', items: ['ko‘k', 'yashil', 'sariq', 'jigarrang'] },
      { id: 'q8', type: 'short', q: 'Yer yuzasining tekislikdagi kichraytirilgan, shartli belgili tasviri — geografik ... (bir so‘z).' },
    ],
  },

  /* ───────────────────────────── 2.2 ───────────────────────────── */
  {
    id: '2.2', chapter: 2, bookPage: 26,
    title: 'Geografik koordinatalar',
    textbook: 'Darslik: 14–15-betlar',
    badge: '41° sh.k. · 69° sh.u.',
    essence: 'Xarita va globusdagi meridian va parallellar kesishib, daraja (gradus) to‘rini hosil qiladi. Har qanday nuqtaning geografik kengligi va geografik uzunligi uning geografik koordinatasi deyiladi. Masalan, Toshkent — 41° sh.k. va 69° sh.u.',
    concepts: [
      ['Daraja (gradus) to‘ri', 'meridian va parallellar kesishishidan hosil bo‘lgan katakchalar.'],
      ['Parallel', 'ekvatorga parallel chiziq; geografik kenglikni bildiradi.'],
      ['Meridian', 'qutbdan qutbga o‘tgan chiziq; geografik uzunlikni bildiradi.'],
      ['Geografik kenglik', 'ekvatordan nuqtagacha: 0° dan 90° gacha, shimoliy yoki janubiy.'],
      ['Geografik uzunlik', 'Bosh meridiandan nuqtagacha: 0° dan 180° gacha, sharqiy yoki g‘arbiy.'],
      ['Bosh meridian', 'London yaqinidagi Grinvich rasadxonasidan o‘tgan 0° li meridian.'],
      ['Geografik koordinata', 'nuqtaning kengligi va uzunligi birgalikda.'],
      ['GPS navigator', 'sun’iy yo‘ldoshlar yordamida koordinatani aniqlovchi asbob.'],
    ],
    ideaTitle: 'Taqqoslash jadvali (bo‘sh kataklarni to‘ldiring)',
    remember: 'Toshkent va Nyu-York deyarli bir xil parallelda — 41° sh.k. atrofida joylashgan. Lekin ular orasida uzunlik farqi 143° ga teng: biri sharqiy, ikkinchisi g‘arbiy yarimsharda.',
    infoTitle: 'Daraja to‘ri: kenglik va uzunlik',
    tasks: [
      {
        id: '2.2-t1', n: 1, icon: '🧠', title: 'Shahar va koordinata juftligi', badge: 'Mantiqiy bog‘lanish', kind: 'auto', maxScore: 8,
        instruction: 'Har bir shaharga mos koordinata harfini tanlang, so‘ng savollarga javob bering. A) 23° j.k., 43° g‘.u.  B) 41° sh.k., 74° g‘.u.  C) 51° sh.k., 0°  D) 41° sh.k., 69° sh.u.  E) 35° j.k., 149° sh.u.',
        table: {
          columns: ['Shahar', 'Harf'],
          rows: CITIES.map((c, i) => [c, sel('city' + i, ['A', 'B', 'C', 'D', 'E'])]),
        },
        extra: [
          { label: '1) Ekvatordan eng uzoq:', field: sel('far', CITIES) },
          { label: '2) Janubiy + g‘arbiy:', field: sel('sw', CITIES) },
          { label: '3) Bosh meridian ustida:', field: sel('pm', CITIES) },
        ],
      },
      {
        id: '2.2-t2', n: 2, icon: '🗺', title: 'Daraja to‘ridan koordinata o‘qish', badge: 'Xaritadagi sirni top', kind: 'auto', maxScore: 10,
        instruction: 'Chiziqlar har 30° da. A–E nuqtalar koordinatasini yozing.',
        figure: 'grid22',
        note: 'Ekvator — qizil, Bosh meridian — ko‘k.',
        table: {
          columns: ['', 'Kenglik', 'Uzunlik'],
          rows: ['A', 'B', 'C', 'D', 'E'].map((p) => [p, sel('lat' + p, LAT), sel('lon' + p, LON)]),
        },
      },
      {
        id: '2.2-t3', n: 3, icon: '💡', title: 'Signal qayerdan keldi?', badge: 'Muammoli vaziyat', kind: 'open', maxScore: 3,
        instruction: 'Siz qutqaruv xizmati navbatchisisiz. Har bir signal bo‘yicha xulosa yozing.',
        table: {
          columns: ['Signal', 'Xulosa'],
          rows: [
            ['1. «Biz 0° kenglik va 0° uzunlikdamiz!»', area('s1')],
            ['2. «Men 41° sh.k. dagi shahardaman» (boshqa ma’lumot yo‘q)', area('s2')],
            ['3. Telefon: 41° sh.k., 69° sh.u.', area('s3')],
          ],
        },
      },
    ],
    crossword: {
      id: '2.2-xw',
      across: [
        { n: 3, clue: 'Kenglikni bildiruvchi chiziq', len: 8, row: 1, col: 0 },
        { n: 6, clue: 'Qutbdan qutbga chiziq', len: 8, row: 5, col: 3 },
        { n: 8, clue: '90° kenglikdagi nuqta', len: 4, row: 9, col: 2 },
        { n: 9, clue: '... to‘ri', len: 6, row: 11, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Sun’iy yo‘ldosh navigatori', len: 3, row: 0, col: 0 },
        { n: 2, clue: 'Ekvatordan masofa (°)', len: 7, row: 0, col: 6 },
        { n: 4, clue: 'Bosh meridiandan masofa (°)', len: 7, row: 2, col: 10 },
        { n: 5, clue: 'Bosh meridian rasadxonasi', len: 8, row: 3, col: 8 },
        { n: 7, clue: '0° kenglik chizig‘i', len: 7, row: 5, col: 4 },
      ],
    },
    rebus: [{ e: '🌳', post: 2 }, '+', { e: '🐥', pre: 2 }],
    research: { text: 'Raqamli xaritada maktabingizni toping va uning koordinatasini yozing. U Toshkentdan qaysi tomonda?', link: { label: 'GPS.gov — GPS qanday ishlaydi', url: 'https://www.gps.gov/' } },
    reflection: ['Kenglik/uzunlikni farqlayman', 'Koordinata o‘qiyman', 'Nuqtani topaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Toshkentning geografik koordinatasi qaysi?', options: ['41° sh.k., 69° sh.u.', '41° j.k., 69° sh.u.', '69° sh.k., 41° sh.u.', '41° sh.k., 69° g‘.u.'] },
      { id: 'q2', type: 'single', q: 'Geografik uzunlik qanday oraliqda bo‘ladi?', options: ['0° dan 90° gacha', '0° dan 180° gacha', '0° dan 360° gacha', '90° dan 180° gacha'] },
      { id: 'q3', type: 'map', figure: 'gridpoint', q: 'Daraja to‘ridagi nuqtaning koordinatasini aniqlang (chiziqlar har 30° da).', options: ['30° sh.k., 60° g‘.u.', '30° j.k., 60° g‘.u.', '60° sh.k., 30° g‘.u.', '30° sh.k., 60° sh.u.'] },
      { id: 'q4', type: 'tf', q: 'Bosh meridian London yaqinidagi Grinvich rasadxonasidan o‘tadi.' },
      { id: 'q5', type: 'tf', q: 'Parallellar geografik uzunlikni bildiradi.' },
      { id: 'q6', type: 'multi', q: 'Geografik kenglik qaysi yo‘nalishlarda bo‘ladi?', options: ['shimoliy', 'janubiy', 'sharqiy', 'g‘arbiy'] },
      { id: 'q7', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Parallel', 'Meridian', 'Daraja to‘ri', 'GPS navigator'], right: ['ekvatorga parallel chiziq', 'qutbdan qutbga o‘tgan chiziq', 'meridian va parallellar kesishishidan hosil bo‘lgan katakchalar', 'sun’iy yo‘ldoshlar yordamida koordinatani aniqlovchi asbob'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Ekvatorning geografik kengligi necha gradus? (faqat son)' },
    ],
  },

  /* ───────────────────────────── 2.3 ───────────────────────────── */
  {
    id: '2.3', chapter: 2, bookPage: 30,
    title: 'Masshtab',
    textbook: 'Darslik: 16–17-betlar',
    badge: '1 : 200 000',
    essence: 'Masshtab — chizma, joy plani, xarita yoki globusdagi uzunlikning joydagi haqiqiy masofaga nisbati. U masofa necha marta kichraytirilganini ko‘rsatadi. Masshtab uch xil bo‘ladi: sonli, nomli va chiziqli.',
    concepts: [
      ['Masshtab', 'xaritadagi uzunlikning joydagi haqiqiy masofaga nisbati.'],
      ['Sonli masshtab', 'kasr son ko‘rinishida: 1:10 000.'],
      ['Nomli masshtab', 'so‘z bilan: «1 cm da 100 m».'],
      ['Chiziqli masshtab', 'teng qismlarga bo‘lingan to‘g‘ri chiziq; eng qulayi.'],
      ['Sirkul', 'xaritadagi masofani olib, chiziqli masshtabga qo‘yiladigan asbob.'],
      ['Joy plani', 'kichik hududning yirik masshtabdagi tasviri.'],
      ['Azimut', 'shimol yo‘nalishidan soat mili bo‘yicha o‘lchanadigan burchak.'],
    ],
    ideaTitle: 'Asosiy g‘oya: bitta formula',
    remember: 'Diametri 2 m bo‘lgan Toshkent globusining masshtabi taxminan 1:6 400 000. Yer diametri qariyb 12 742 km, demak globus Yerdan 6 mln martadan ham ko‘proq kichraytirilgan. (Manba: NASA Earth Fact Sheet)',
    infoTitle: 'Masshtab turlari va aylantirish qoidasi',
    tasks: [
      {
        id: '2.3-t1', n: 1, icon: '🧠', title: 'Masshtabni aylantiring', badge: 'Kim adashdi?', kind: 'mixed', maxScore: 11,
        instruction: 'Bo‘sh kataklarni to‘ldiring va Azizning fikrini tekshiring.',
        table: {
          columns: ['Sonli', '1 cm da … m', '1 cm da … km'],
          rows: [
            ['1:50 000', num('m1', 'm'), num('k1', 'km')],
            ['1:200 000', num('m2', 'm'), num('k2', 'km')],
            ['1:4 000 000', num('m3', 'm'), num('k3', 'km')],
            [sel('s4', ['1:150 000', '1:1 500 000', '1:15 000 000']), num('m4', 'm'), '15 km'],
            [sel('s5', ['1:2 500', '1:25 000', '1:250 000']), '250 m', num('k5', 'km')],
          ],
        },
        extra: [
          { label: 'Aziz: «1:1 000 000 — bu 1 cm da 1 km». Aziz haqmi?', field: sel('aziz', ['Ha, haq', 'Yo‘q, adashdi']) },
          { label: 'Isbotlang:', field: area('proof') },
        ],
      },
      {
        id: '2.3-t2', n: 2, icon: '🗺', title: 'Orolcha bo‘ylab sayohat', badge: 'Geografik marshrut', kind: 'auto', maxScore: 7,
        instruction: 'Ekrandagi chizg‘ich bilan nuqtalar orasini o‘lchab (xarita santimetrida), chiziqli masshtab orqali masofani toping.',
        figure: 'island23',
        table: {
          columns: ['Marshrut', 'cm', 'km'],
          rows: [
            ['A → B', num('cmAB', 'cm'), num('kmAB', 'km')],
            ['B → C', num('cmBC', 'cm'), num('kmBC', 'km')],
            ['A → C', num('cmAC', 'cm'), num('kmAC', 'km')],
          ],
        },
        extra: [{ label: '4 km/soat tezlikda A→B→C yo‘li necha soat?', field: num('hours', 'soat') }],
      },
      {
        id: '2.3-t3', n: 3, icon: '💡', title: 'Buloqqa sayohat', badge: 'Geografik tadqiqotchi', kind: 'auto', maxScore: 3,
        instruction: 'Xarita masshtabi 1:25 000. Lager va buloq orasi xaritada 6 cm. Turistlar soatiga 3 km yuradi. Borib-qaytish necha soat?',
        extra: [
          { label: 'Lager va buloq orasidagi haqiqiy masofa:', field: num('dist', 'km') },
          { label: 'Borib-qaytish yo‘li:', field: num('round', 'km') },
          { label: 'Borib-qaytish vaqti:', field: num('time', 'soat') },
        ],
      },
    ],
    crossword: {
      id: '2.3-xw',
      across: [
        { n: 1, clue: 'Shimoldan o‘lchanadigan burchak', len: 6, row: 0, col: 2 },
        { n: 4, clue: 'Kichraytirish darajasi', len: 8, row: 2, col: 0 },
        { n: 6, clue: 'Sonli masshtab — ... son', len: 4, row: 5, col: 3 },
        { n: 8, clue: 'Kichik hudud tasviri: joy ...', len: 4, row: 7, col: 2 },
        { n: 9, clue: '«1 cm da 100 m» ko‘rinishi', len: 5, row: 9, col: 1 },
      ],
      down: [
        { n: 2, clue: '1:100 da 1 cm = 1 ...', len: 4, row: 0, col: 5 },
        { n: 3, clue: 'Yerning tekis tasviri', len: 6, row: 1, col: 1 },
        { n: 5, clue: 'Masofa oluvchi asbob', len: 6, row: 2, col: 3 },
        { n: 7, clue: '1:10 000 ko‘rinishi', len: 5, row: 5, col: 5 },
      ],
    },
    rebus: [{ e: '⌚', post: 2 }, '+', { letter: 'N' }, '+', { e: '🍋', post: 3 }],
    research: { text: 'Raqamli xaritani 3 marta yaqinlashtiring: masshtab chizig‘i har safar nechani ko‘rsatadi?', link: { label: 'OpenStreetMap — masshtab chizig‘ini kuzating', url: 'https://www.openstreetmap.org/' } },
    reflection: ['3 turini ajrataman', 'Masshtabni aylantiraman', 'Masofani hisoblayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Masshtabning eng qulay turi qaysi?', options: ['Chiziqli', 'Sonli', 'Nomli', 'Hammasi bir xil'] },
      { id: 'q2', type: 'single', q: '1:22 000 000 masshtabda 1 cm da necha km?', options: ['22 km', '220 km', '2 200 km', '220 000 km'] },
      { id: 'q3', type: 'multi', q: 'Masshtab turlarini belgilang.', options: ['sonli', 'nomli', 'chiziqli', 'burchakli'] },
      { id: 'q4', type: 'tf', q: 'Sonli masshtabni «1 cm da … m» ko‘rinishiga o‘tkazish uchun oxirgi 2 ta nol olib tashlanadi.' },
      { id: 'q5', type: 'tf', q: 'Azimut janub yo‘nalishidan o‘lchanadi.' },
      { id: 'q6', type: 'match', q: 'Atama va ta’rifni moslashtiring.', left: ['Sonli masshtab', 'Nomli masshtab', 'Sirkul', 'Joy plani'], right: ['kasr son ko‘rinishida: 1:10 000', 'so‘z bilan: «1 cm da 100 m»', 'xaritadagi masofani olib, chiziqli masshtabga qo‘yiladigan asbob', 'kichik hududning yirik masshtabdagi tasviri'] },
      { id: 'q7', type: 'single', q: 'J = X × M formulasida X nimani bildiradi?', options: ['xaritadagi masofa (cm)', 'joydagi masofa', '1 cm dagi qiymat', 'azimut'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Xaritada 3 cm, 1 cm da 220 km. Joydagi masofa necha km? (faqat son)' },
    ],
  },

  /* ───────────────────────────── 2.4 ───────────────────────────── */
  {
    id: '2.4', chapter: 2, bookPage: 34,
    title: 'Amaliy mashg‘ulot',
    textbook: 'Darslik: 18-bet',
    badge: 'Daraja to‘ri bilan ishlash',
    essence: 'Bu amaliy mashg‘ulotda uchta ko‘nikmani mashq qilamiz: nuqta qaysi yarimsharda ekanini aniqlash, daraja to‘ridan koordinatani o‘qish va berilgan koordinata bo‘yicha xaritadan geografik obyektni topish. Ishlash uchun «Yarimsharlar tabiiy xaritasi» (o‘quv atlasi) kerak bo‘ladi.',
    concepts: [
      ['Shimoliy yarimshar', 'ekvatordan shimoldagi qism (shimoliy kengliklar).'],
      ['Janubiy yarimshar', 'ekvatordan janubdagi qism (janubiy kengliklar).'],
      ['Sharqiy yarimshar', 'Bosh meridiandan sharqda, 180° gacha (sharqiy uzunliklar).'],
      ['G‘arbiy yarimshar', 'Bosh meridiandan g‘arbda, 180° gacha (g‘arbiy uzunliklar).'],
      ['Yozish tartibi', 'avval kenglik, so‘ng uzunlik: 41° sh.k., 69° sh.u.'],
      ['Uzunlik farqi', 'bir yarimsharda — ayiriladi, turli yarimsharda — qo‘shiladi.'],
    ],
    ideaTitle: 'Qoida: chiziq raqamlari qayoqqa ortadi?',
    remember: 'Uzunlik farqini hisoblash qoidasi: Toshkent (69° sh.u.) va Parij (2° sh.u.) bir yarimsharda — 69 − 2 = 67°. Toshkent va Nyu-York (74° g‘.u.) turli yarimsharda — 69 + 74 = 143°.',
    infoTitle: 'To‘rt yarimshar: nuqta qayerda?',
    tasks: [
      {
        id: '2.4-t1', n: 1, icon: '🧠', title: 'Qaysi yarimsharda?', badge: 'Geografik saralash', kind: 'auto', maxScore: 11,
        instruction: 'Har bir shahar qaysi yarimsharlarda? Diqqat: bitta shahar «tuzoq»!',
        table: {
          columns: ['Shahar', 'Koordinata', 'Sh / J', 'Sh / G‘'],
          rows: [
            ['Pekin', '40° sh.k., 116° sh.u.', sel('ns1', NS), sel('ew1', EW)],
            ['Sidney', '34° j.k., 151° sh.u.', sel('ns2', NS), sel('ew2', EW)],
            ['Buenos-Ayres', '35° j.k., 58° g‘.u.', sel('ns3', NS), sel('ew3', EW)],
            ['Kito', '0°, 78° g‘.u.', sel('ns4', NS), sel('ew4', EW)],
            ['Nyu-York', '41° sh.k., 74° g‘.u.', sel('ns5', NS), sel('ew5', EW)],
          ],
        },
        extra: [{ label: '«Tuzoq» shahar qaysi?', field: sel('trap', ['Pekin', 'Sidney', 'Buenos-Ayres', 'Kito', 'Nyu-York']) }],
      },
      {
        id: '2.4-t2', n: 2, icon: '🗺', title: 'To‘r bo‘lagidan koordinata', badge: 'Xaritadagi sirni top', kind: 'auto', maxScore: 4,
        instruction: 'Raqamlar qayoqqa ortishiga qarab yarimsharni aniqlang va P, Q koordinatasini yozing.',
        figure: 'fragments24',
        note: 'Maslahat: mavzu boshidagi «Qoida» sxemasiga qarang.',
        table: {
          columns: ['', 'Kenglik', 'Uzunlik'],
          rows: [
            ['P', sel('latP', ['10° sh.k.', '20° sh.k.', '30° sh.k.', '10° j.k.', '20° j.k.', '30° j.k.']), sel('lonP', ['50° sh.u.', '60° sh.u.', '70° sh.u.', '50° g‘.u.', '60° g‘.u.', '70° g‘.u.'])],
            ['Q', sel('latQ', ['30° sh.k.', '40° sh.k.', '50° sh.k.', '30° j.k.', '40° j.k.', '50° j.k.']), sel('lonQ', ['100° sh.u.', '110° sh.u.', '120° sh.u.', '100° g‘.u.', '110° g‘.u.', '120° g‘.u.'])],
          ],
        },
      },
      {
        id: '2.4-t3', n: 3, icon: '💡', title: 'Koordinatalar bo‘yicha sayohat', badge: 'Viktorina-marshrut', kind: 'auto', maxScore: 5,
        instruction: 'Atlasdan (yoki Xaritalar laboratoriyasidan) foydalanib obyektlarni toping va farqlarni hisoblang.',
        table: {
          columns: ['Koordinata', 'Obyekt'],
          rows: [
            ['20° sh.k., 155° g‘.u.', txt('o1', 'obyekt nomi')],
            ['55° j.k., 70° g‘.u.', txt('o2', 'obyekt nomi')],
            ['65° sh.k., 18° g‘.u.', txt('o3', 'obyekt nomi')],
          ],
        },
        extra: [
          { label: 'a) 1- va 2-obyekt kenglik farqi:', field: num('latdiff', '°') },
          { label: 'b) Toshkent (69° sh.u.) va 3-obyekt uzunlik farqi:', field: num('londiff', '°') },
        ],
      },
    ],
    crossword: {
      id: '2.4-xw',
      across: [
        { n: 6, clue: 'Kenglik + uzunlik', len: 10, row: 4, col: 0 },
        { n: 7, clue: 'Ekvatordagi poytaxt', len: 4, row: 6, col: 6 },
        { n: 9, clue: 'Xaritalar kitobi', len: 5, row: 9, col: 3 },
      ],
      down: [
        { n: 1, clue: 'Xaritadagi joy', len: 5, row: 0, col: 9 },
        { n: 2, clue: '40° sh.k., 116° sh.u.', len: 5, row: 1, col: 5 },
        { n: 3, clue: 'Ekvator Yerni 2 ... ga bo‘ladi', len: 9, row: 2, col: 3 },
        { n: 4, clue: '30° sh.k., 31° sh.u.', len: 6, row: 3, col: 1 },
        { n: 5, clue: '49° sh.k., 2° sh.u.', len: 5, row: 3, col: 7 },
        { n: 8, clue: 'Suv o‘ragan quruqlik', len: 4, row: 6, col: 9 },
      ],
    },
    rebus: [{ letter: '½' }, '+', { e: '🎈' }],
    research: { text: 'Atlasdan 2 ta orol koordinatasini toping va sinfdoshingizga topishmoq qilib bering.', link: { label: 'Google Earth — koordinatani qidiruvga yozing', url: 'https://earth.google.com/' } },
    reflection: ['Yarimsharni aniqlayman', 'To‘rdan koordinata o‘qiyman', 'Farqni hisoblayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Geografik koordinata qanday tartibda yoziladi?', options: ['avval kenglik, so‘ng uzunlik', 'avval uzunlik, so‘ng kenglik', 'faqat kenglik', 'tartib ahamiyatsiz'] },
      { id: 'q2', type: 'single', q: 'Toshkent (69° sh.u.) va Parij (2° sh.u.) orasidagi uzunlik farqi qancha?', options: ['67°', '71°', '138°', '2°'] },
      { id: 'q3', type: 'single', q: 'Toshkent (69° sh.u.) va Nyu-York (74° g‘.u.) orasidagi uzunlik farqi qancha?', options: ['5°', '143°', '69°', '74°'] },
      { id: 'q4', type: 'tf', q: 'Kanberra (35° j.k., 149° sh.u.) Janubiy va Sharqiy yarimsharlarda joylashgan.' },
      { id: 'q5', type: 'tf', q: 'Parallel raqamlari yuqoriga qarab ortsa — bu janubiy kenglik.' },
      { id: 'q6', type: 'multi', q: 'Rio-de-Janeyro (23° j.k., 43° g‘.u.) qaysi yarimsharlarda joylashgan?', options: ['Janubiy', 'G‘arbiy', 'Shimoliy', 'Sharqiy'] },
      { id: 'q7', type: 'match', q: 'Yarimshar va ta’rifni moslashtiring.', left: ['Shimoliy yarimshar', 'Janubiy yarimshar', 'Sharqiy yarimshar', 'G‘arbiy yarimshar'], right: ['ekvatordan shimoldagi qism', 'ekvatordan janubdagi qism', 'Bosh meridiandan sharqda, 180° gacha', 'Bosh meridiandan g‘arbda, 180° gacha'] },
      { id: 'q8', type: 'map', figure: 'quadrants', q: 'Nyu-York (41° sh.k., 74° g‘.u.) xaritadagi qaysi chorakda joylashgan?', options: ['SHIMOLIY + G‘ARBIY', 'SHIMOLIY + SHARQIY', 'JANUBIY + G‘ARBIY', 'JANUBIY + SHARQIY'] },
    ],
  },
];

export const TOPICS: Topic[] = [...BASE, ...TOPICS3, ...TOPICS4, ...TOPICS5A, ...TOPICS5B, ...TOPICS5C, ...TOPICS5D, ...TOPICS5E, ...TOPICS5F];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
export const AVAILABLE = new Set(TOPICS.map((t) => t.id));
