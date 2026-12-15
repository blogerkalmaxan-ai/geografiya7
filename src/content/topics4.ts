import type { Topic, Field } from './types';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });
const num = (id: string, unit?: string): Field => ({ id, type: 'number', unit });

const PARTS = ['Dengiz', 'Qo‘ltiq', 'Bo‘g‘iz'];
const OCEANS = ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz'];
const STRAITS = ['Gibraltar', 'Dreyk', 'Bering', 'Mozambik', 'La-Mansh'];
const ZONES42 = ['shelf', 'materik yonbag‘ri (batial)', 'abissal', 'okean botig‘i (cho‘kma)'];
const SED42 = ['terrigen yotqiziqlar', 'loyqa va qum', 'okean loyqasi', 'qizil tusli okean gili'];
const KM = ['100 km', '200 km', '300 km', '400 km', '500 km', '600 km', '700 km', '800 km', '900 km', '1000 km'];
const CURRENTS = ['Golfstrim', 'Labrador', 'Kanar', 'Kaliforniya', 'Kurosio', 'Peru', 'Braziliya', 'Benguela', 'G‘arbiy shamollar'];
const WARM = ['iliq', 'sovuq'];
const LIFE = ['Plankton', 'Nekton', 'Bentos'];
const OIL = ['Fors qo‘ltig‘i', 'Meksika qo‘ltig‘i', 'Shimoliy dengiz', 'Venesuela qirg‘oqlari'];

export const TOPICS4: Topic[] = [
  /* ───────────── 4.1 ───────────── */
  {
    id: '4.1', chapter: 4, bookPage: 63,
    title: 'Dunyo okeani va uning qismlari',
    textbook: 'Darslik: 36–39-betlar',
    badge: 'Dunyo okeani — 361 mln km²',
    essence: 'Yer sharining uzluksiz suvli qobig‘i Dunyo okeani deb ataladi. U 361 mln km² maydonni egallaydi. 1953-yildan Dunyo okeani to‘rtta okeanga ajratiladi: Tinch, Atlantika, Hind va Shimoliy Muz okeanlari. Okeanlarning qismlari — dengiz, qo‘ltiq va bo‘g‘izlar.',
    concepts: [
      ['Dunyo okeani', 'Yer sharining uzluksiz suvli qobig‘i; atamani 1917-yilda Y. M. Shokalskiy fanga kiritgan.'],
      ['Okean', 'geografik o‘rni, geologik tuzilishi va tabiati bilan farq qiladigan Dunyo okeanining yirik qismi.'],
      ['Dengiz', 'okeanning quruqlik, orol yoki suvosti relyefi bilan ajralgan qismi: materiklar orasidagi, ichki va chekka dengizlar.'],
      ['Qo‘ltiq', 'okean, dengiz yoki ko‘lning quruqlik ichkarisiga kirib turgan qismi (Bengaliya, Meksika qo‘ltiqlari).'],
      ['Bo‘g‘iz', 'okean yoki dengizlarni bir-biri bilan qo‘shib turadigan kambar suv (Gibraltar, Dreyk, Mozambik).'],
      ['Okeanlar yarimshari', 'Yer yuzasining 90,5 % qismini suv qoplagan yarimshar.'],
      ['Materiklar yarimshari', 'quruqlikning asosiy qismi joylashgan yarimshar.'],
      ['Okean havzasi', 'daryo suvini qaysi okeanga quysa, o‘sha okean havzasiga tegishli bo‘ladi.'],
      ['Okeanografiya', 'okeanni o‘rganuvchi fan; unga «Chellenjer» ekspeditsiyasi natijalari asos solgan.'],
    ],
    ideaTitle: 'Asosiy g‘oya: okeanning qismlari',
    remember: 'Okeanlar yarimsharida Yer yuzasining 90,5 % qismini suv qoplagan. Bu yarimshar markazi Yangi Zelandiya yaqinida joylashgan.',
    infoTitle: 'Dunyo okeanining o‘rganilishi va bo‘linishi',
    tasks: [
      {
        id: '4.1-t1', n: 1, icon: '🧠', title: 'Dengiz, qo‘ltiq yoki bo‘g‘iz?', badge: 'Saralash', kind: 'mixed', maxScore: 10,
        instruction: 'Suv obyektlarini to‘g‘ri guruhga ajrating. Darslik va atlasdan foydalaning.',
        table: { columns: ['№', 'Suv obyekti', 'Guruhi'], rows: [
          ['1', 'Gibraltar', sel('w1', PARTS)], ['2', 'Meksika', sel('w2', PARTS)], ['3', 'Qora', sel('w3', PARTS)],
          ['4', 'Bengaliya', sel('w4', PARTS)], ['5', 'Dreyk', sel('w5', PARTS)], ['6', 'Sargasso', sel('w6', PARTS)],
          ['7', 'La-Mansh', sel('w7', PARTS)], ['8', 'Gudzon', sel('w8', PARTS)], ['9', 'O‘rta', sel('w9', PARTS)],
        ] },
        extra: [
          { label: 'Qaysi dengizning qirg‘og‘i yo‘q?', field: sel('noshore', ['Qora', 'Sargasso', 'O‘rta']) },
          { label: 'Nega?', field: area('why') },
        ],
      },
      {
        id: '4.1-t2', n: 2, icon: '🗺', title: 'Okeanlar xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 16,
        instruction: 'Xaritadagi 1–4 raqamli okeanlarni aniqlang, atlasdan maydoni va eng chuqur joyini yozing. A, B, D, E harflari bilan qaysi bo‘g‘izlar belgilangan?',
        figure: 'oceans41',
        table: { columns: ['Okean', 'Xaritada №', 'Maydoni, mln km²', 'Eng chuqur joyi, m'], rows: OCEANS.map((o, i) => [o, sel('n' + i, ['1', '2', '3', '4']), num('a' + i, 'mln km²'), num('d' + i, 'm')]) },
        extra: ['A', 'B', 'D', 'E'].map((l) => ({ label: l + ' — bo‘g‘iz', field: sel('s' + l, STRAITS) })),
        note: 'Atlas nashriga qarab raqamlar biroz farq qilishi mumkin — yaqin qiymat to‘g‘ri hisoblanadi.',
      },
      {
        id: '4.1-t3', n: 3, icon: '💡', title: 'Siz — ekspeditsiya rahbari', badge: 'Ekspeditsiya rejasi', kind: 'open', maxScore: 3,
        instruction: 'Siz okeanni o‘rganadigan kema ekspeditsiyasiga rahbarlik qilyapsiz. Rejani tuzing.',
        table: { columns: ['Savol', 'Mening rejam'], rows: [
          ['Qaysi okeanga boramiz? Nega?', area('where')],
          ['Kemaga qanday 3 asbob olamiz?', area('tools')],
          ['Nimani o‘rganamiz?', area('study')],
          ['Kema xavfsizligi uchun nima qilamiz?', area('safety')],
        ] },
      },
    ],
    crossword: { id: '4.1-xw',
      across: [
        { n: 2, clue: 'Quruqlikka kirib turgan suv', len: 6, row: 1, col: 4 },
        { n: 5, clue: 'Eng chuqur cho‘kma', len: 7, row: 3, col: 2 },
        { n: 9, clue: 'Dunyo okeanining yirik qismi', len: 5, row: 7, col: 6 },
        { n: 10, clue: '«Dunyo okeani» atamasi muallifi', len: 10, row: 10, col: 0 },
      ],
      down: [
        { n: 1, clue: 'Ikki suvni qo‘shadigan kambar suv', len: 5, row: 0, col: 5 },
        { n: 3, clue: 'Eng katta okean', len: 5, row: 1, col: 7 },
        { n: 4, clue: '1650-yilda okeanni 5 qismga ajratgan', len: 8, row: 3, col: 0 },
        { n: 6, clue: 'Golfstrim oqadigan okean', len: 9, row: 3, col: 3 },
        { n: 7, clue: 'Arabiston dengizi shu okeanda', len: 4, row: 5, col: 10 },
        { n: 8, clue: 'Okeanning quruqlik bilan ajralgan qismi', len: 6, row: 6, col: 8 },
      ] },
    rebus: [{ e: '✋' }, '+', { letter: 'TIQ' }],
    research: { text: 'Atlas yoki elektron xaritada shahringizdan eng yaqin okean qirg‘og‘igacha masofani o‘lchang. Qaysi okean va qaysi dengiz?', link: { label: 'NOAA Ocean Exploration — okean ekspeditsiyalari', url: 'https://oceanexplorer.noaa.gov/' } },
    reflection: ['To‘rt okeanni ko‘rsataman', 'Dengiz, qo‘ltiq, bo‘g‘izni farqlayman', 'Tadqiqotchilarni bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Dunyo okeani qancha maydonni egallaydi?', options: ['361 mln km²', '149 mln km²', '178,7 mln km²', '510 mln km²'] },
      { id: 'q2', type: 'single', q: '«Dunyo okeani» atamasini fanga kim kiritgan?', options: ['Y. M. Shokalskiy', 'B. Varenius', 'Jak Pikar', 'A. Vegener'] },
      { id: 'q3', type: 'multi', q: '1953-yildan ajratiladigan okeanlarni belgilang.', options: ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz', 'Janubiy'] },
      { id: 'q4', type: 'tf', q: 'Bo‘g‘iz — okean yoki dengizlarni bir-biri bilan qo‘shib turadigan kambar suv.' },
      { id: 'q5', type: 'tf', q: 'Suv Janubiy yarimsharda Shimoliy yarimshardagidan kamroq maydonni egallaydi.' },
      { id: 'q6', type: 'match', q: 'Atama va misolni moslashtiring.', left: ['Qo‘ltiq', 'Bo‘g‘iz', 'Dengiz', 'Eng chuqur cho‘kma'], right: ['Bengaliya', 'Gibraltar', 'Sargasso', 'Mariana'] },
      { id: 'q7', type: 'order', q: 'Voqealarni vaqt bo‘yicha tartiblang.', items: ['B. Varenius okeanni 5 qismga ajratdi', 'Y. M. Shokalskiy «Dunyo okeani» atamasini kiritdi', '4 ta okean ajratildi', 'Jak Pikar Mariana cho‘kmasiga tushdi'] },
      { id: 'q8', type: 'short', q: 'Okeanni o‘rganuvchi fan qanday ataladi? (bir so‘z)' },
    ],
  },

  /* ───────────── 4.2 ───────────── */
  {
    id: '4.2', chapter: 4, bookPage: 67,
    title: 'Dunyo okeani tubining geologik tuzilishi va relyefi',
    textbook: 'Darslik: 40–41-betlar',
    badge: 'shelf → yonbag‘ir → abissal → tizma → botiq',
    essence: 'Okean tubi yirik litosfera plitalaridan tashkil topgan; faqat Tinch okean tubi alohida plita. Tubda shelf, materik yonbag‘ri, abissal tekisliklar, uzunligi 60 ming km dan ortiq o‘rta okean tizmalari va 6 000 m dan chuqur botiqlar bor. Tub cho‘kindilar bilan qoplangan.',
    concepts: [
      ['Shelf (materik sayozligi)', 'materikning suv ostidagi tekis davomi; 200 m chuqurlikkacha.'],
      ['Materik yonbag‘ri (batial)', 'shelfdan pastdagi qiya qism; 3 000 m gacha.'],
      ['Abissal', '«tubsiz» degani; 3 000–6 000 m chuqurlikdagi okean tubi tekisliklari.'],
      ['Okean botig‘i (cho‘kma)', '6 000 m dan chuqur tor va uzun chuqurlik; eng chuqur — Mariana.'],
      ['O‘rta okean tizmasi', 'barcha okeanlarni kesib o‘tgan suvosti tog‘ tizimi; uzunligi 60 ming km dan ortiq.'],
      ['Terrigen yotqiziqlar', 'quruqlikdan keltirilgan cho‘kindilar; qirg‘oq yaqinida, okean tubining 25 % i.'],
      ['Okean loyqasi', 'nobud bo‘lgan dengiz organizmlari qoldiqlaridan hosil bo‘lgan cho‘kindi.'],
      ['Qizil tusli okean gili', '5 000 m dan chuqurda; okean tubining 36 % ini qoplaydi.'],
      ['Litosfera plitasi', 'okean tubi ham plitalardan iborat; Tinch okean plitasi mustaqil.'],
    ],
    ideaTitle: 'Asosiy g‘oya: chuqurlik mintaqalari',
    remember: 'O‘rta okean tizmalarining uzunligi 60 ming km dan oshadi — bu Yerdagi eng uzun tog‘ tizimi. U Yer ekvatoridan (40 ming km) ham uzunroq.',
    infoTitle: 'Okean tubi relyefi va cho‘kindilari (kesma)',
    tasks: [
      {
        id: '4.2-t1', n: 1, icon: '🧠', title: 'Qaysi mintaqa, qanday cho‘kindi?', badge: 'Chuqurlik detektivi', kind: 'mixed', maxScore: 8,
        instruction: 'Kema exoloti ko‘rsatgan chuqurlik bo‘yicha relyef mintaqasini va ehtimoliy cho‘kindini tanlang.',
        table: { columns: ['№', 'Chuqurlik', 'Relyef mintaqasi', 'Cho‘kindi'], rows: [
          ['1', '120 m', sel('z1', ZONES42), sel('c1', SED42)],
          ['2', '1 800 m', sel('z2', ZONES42), sel('c2', SED42)],
          ['3', '5 400 m', sel('z3', ZONES42), sel('c3', SED42)],
          ['4', '9 500 m', sel('z4', ZONES42), sel('c4', SED42)],
        ] },
        extra: [{ label: 'Terrigen yotqiziqlar nega qirg‘oq yaqinida to‘planadi?', field: area('why') }],
      },
      {
        id: '4.2-t2', n: 2, icon: '🗺', title: 'Kema yo‘li bo‘ylab okean tubi', badge: 'Profil chizish', kind: 'mixed', maxScore: 3,
        instruction: 'Kema qirg‘oqdan ochiq okeanga suzdi va har 100 km da chuqurlikni o‘lchadi. Jadvaldagi nuqtalarni grafikka tushiring: har bir ustunda kerakli chuqurlikni bosing. Nuqtalar o‘zi tutashadi. So‘ng relyef shakllarini aniqlang.',
        figure: 'profile42',
        table: { columns: ['km', '0', '100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'], rows: [
          ['m', '0', '150', '190', '2 600', '4 900', '5 300', '2 800', '5 100', '8 200', '5 600', '5 400'],
        ] },
        extra: [
          { label: 'Shelf qayergacha davom etadi?', field: sel('shelf', KM.slice(0, 5)) },
          { label: 'O‘rta okean tizmasi necha km da?', field: sel('ridge', KM) },
          { label: 'Okean botig‘i necha km da?', field: sel('trench', KM) },
        ],
      },
      {
        id: '4.2-t3', n: 3, icon: '💡', title: 'Suv yemirsa ham, tog‘lar bor!', badge: 'Muammoli savol', kind: 'open', maxScore: 3,
        instruction: 'Suv — eng kuchli yemiruvchi. Unda nega okean tubida baland tizmalar va vulqonlar bor? Tushuntiring.',
        table: { columns: ['Kuchlar', 'Okean tubiga ta’siri'], rows: [
          ['Ichki kuchlar', area('inner')], ['Tashqi kuchlar', area('outer')], ['Mening xulosam', area('concl')],
        ] },
      },
    ],
    crossword: { id: '4.2-xw',
      across: [
        { n: 2, clue: '3 000 m gacha bo‘lgan mintaqa', len: 6, row: 0, col: 3 },
        { n: 3, clue: 'Litosfera ...', len: 5, row: 2, col: 0 },
        { n: 4, clue: 'Organizmlar qoldig‘idan hosil bo‘lgan cho‘kindi', len: 5, row: 4, col: 0 },
        { n: 7, clue: 'Quruqlikdan kelgan yotqiziq', len: 8, row: 6, col: 0 },
        { n: 8, clue: 'Okeandagi ba’zi orollar kelib chiqishi', len: 6, row: 10, col: 2 },
      ],
      down: [
        { n: 1, clue: 'Qizil tusli okean ...', len: 3, row: 0, col: 1 },
        { n: 2, clue: '6 000 m dan chuqur relyef', len: 5, row: 0, col: 3 },
        { n: 5, clue: '«Tubsiz» mintaqa', len: 7, row: 4, col: 4 },
        { n: 6, clue: 'Materik sayozligi', len: 5, row: 4, col: 6 },
        { n: 7, clue: 'O‘rta okean ...', len: 5, row: 6, col: 0 },
      ] },
    rebus: [{ e: '🦵', post: 2 }, '+', { letter: 'MA' }],
    research: { text: 'Elektron xaritada Mariana cho‘kmasini va O‘rta Atlantika tizmasini toping. Ularning chuqurligini yozing.', link: { label: 'GEBCO — okean tubi xaritasi', url: 'https://www.gebco.net/' } },
    reflection: ['Chuqurlik mintaqalarini sanayman', 'Cho‘kindi turlarini bilaman', 'Tizma va botiqni farqlayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Shelf qaysi chuqurlikkacha davom etadi?', options: ['200 m gacha', '3 000 m gacha', '6 000 m gacha', '11 000 m gacha'] },
      { id: 'q2', type: 'single', q: 'Qaysi okean tubi alohida litosfera plitasidan iborat?', options: ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz'] },
      { id: 'q3', type: 'single', q: 'O‘rta okean tizmalarining uzunligi qancha?', options: ['60 ming km dan ortiq', '40 ming km', '6 ming km', '600 km'] },
      { id: 'q4', type: 'tf', q: 'Okean botiqlari 6 000 m dan chuqur tor va uzun chuqurliklardir.' },
      { id: 'q5', type: 'tf', q: 'Terrigen yotqiziqlar okean tubining 36 % ini qoplaydi.' },
      { id: 'q6', type: 'match', q: 'Cho‘kindi va uning tavsifini moslashtiring.', left: ['Terrigen yotqiziqlar', 'Okean loyqasi', 'Qizil tusli okean gili'], right: ['quruqlikdan keltirilgan, qirg‘oq yaqinida', 'nobud bo‘lgan dengiz organizmlari qoldiqlaridan', '5 000 m dan chuqurda'] },
      { id: 'q7', type: 'order', q: 'Okean tubi mintaqalarini qirg‘oqdan boshlab, chuqurlik ortib borishi tartibida joylang.', items: ['shelf', 'materik yonbag‘ri (batial)', 'abissal', 'okean botig‘i'] },
      { id: 'q8', type: 'short', q: '«Tubsiz» degan ma’noni bildiruvchi mintaqa nomini yozing. (bir so‘z)' },
    ],
  },

  /* ───────────── 4.3 ───────────── */
  {
    id: '4.3', chapter: 4, bookPage: 71,
    title: 'Okean suvining xususiyatlari',
    textbook: 'Darslik: 42–44-betlar',
    badge: 'o‘rtacha sho‘rlik — 35 ‰',
    essence: 'Okean suvining asosiy xususiyatlari — sho‘rligi va harorati. O‘rtacha sho‘rlik 35 ‰, ya’ni 1 litr suvda 35 g tuz bor. Harorat ekvatordan qutblarga va chuqurlik tomon pasayadi. Suv oqim, qalqish va to‘lqinlar ko‘rinishida harakatlanadi.',
    concepts: [
      ['Sho‘rlik', '1 litr suvda erigan moddalar miqdori; promille (‰) bilan o‘lchanadi.'],
      ['Chuchuk suv', '1 litrida 1 g dan kam tuz bor suv.'],
      ['O‘rtacha sho‘rlik', 'Dunyo okeanida 35 ‰; Fin qo‘ltig‘ida 2 ‰, Qizil dengizda 42 ‰.'],
      ['Okean harorati', 'yuzada o‘rtacha +17,5 °C; ekvatorda +27…+28 °C, qutbiy o‘lkalarda −1…−2 °C.'],
      ['Okean oqimi', 'katta hajmdagi suvning uzoq masofaga gorizontal harakati; shamol ta’sirida.'],
      ['Iliq va sovuq oqim', 'ekvatordan qutblarga — iliq, qutblardan ekvatorga — sovuq oqimlar.'],
      ['Qalqish', 'Oy va Quyosh tortishi ta’sirida suvning sutkada 2 marta ko‘tarilib, 2 marta pasayishi.'],
      ['To‘lqin', 'shamol ta’sirida hosil bo‘ladi; eng balandi 34 m qayd qilingan.'],
      ['Sunami', 'zilzila va vulqon ta’sirida hosil bo‘ladigan halokatli to‘lqin.'],
    ],
    ideaTitle: 'Asosiy g‘oya: sho‘rlik har joyda har xil',
    remember: 'Sunami ochiq okeanda soatiga 700–800 km tezlikda — samolyotdek tez yuradi, lekin balandligi 1 m dan oshmaydi. Qirg‘oqqa yaqinlashganda u 10–50 m ga ko‘tariladi.',
    infoTitle: 'Okean suvining harakatlari va harorati',
    tasks: [
      {
        id: '4.3-t1', n: 1, icon: '🧠', title: 'Okeandagi tuz', badge: 'Hisob-kitob', kind: 'mixed', maxScore: 4,
        instruction: 'O‘rtacha sho‘rlik 35 ‰ ekanini bilgan holda hisoblang. Kasr sonni vergul bilan yozish mumkin (masalan, 28,6).',
        table: { columns: ['№', 'Savol', 'Javob'], rows: [
          ['1', '10 l okean suvida necha g tuz bor?', num('s1', 'g')],
          ['2', '1 kg tuz uchun necha l suv kerak? (0,1 gacha yaxlitlang)', num('s2', 'l')],
          ['3', 'Qizil dengizning (42 ‰) 5 l suvida-chi?', num('s3', 'g')],
          ['4', 'Fin qo‘ltig‘ida (2 ‰) 35 g tuz uchun-chi?', num('s4', 'l')],
        ] },
        extra: [{ label: 'Qizil dengiz nega eng sho‘r? 2 ta sabab yozing.', field: area('why') }],
      },
      {
        id: '4.3-t2', n: 2, icon: '🗺', title: 'Okean oqimlari', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 20,
        instruction: 'Atlas yordamida xaritadagi 1–9 raqamli oqimlarning nomini va turini (iliq yoki sovuq) tanlang.',
        figure: 'currents43',
        table: { columns: ['№', 'Oqim nomi', 'Iliq / sovuq'], rows: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => [String(i), sel('n' + i, CURRENTS), sel('w' + i, WARM)]) },
        extra: [
          { label: 'Qonuniyat: ekvatordan qutbga oqadigan oqimlar —', field: sel('toPole', WARM) },
          { label: 'qutbdan ekvatorga oqadiganlari —', field: sel('toEq', WARM) },
        ],
      },
      {
        id: '4.3-t3', n: 3, icon: '💡', title: 'Dengiz to‘satdan chekindi!', badge: 'Xavfsizlik plakati', kind: 'open', maxScore: 3,
        instruction: 'Siz dengiz bo‘yida dam olyapsiz. Suv birdan qirg‘oqdan uzoqqa chekindi. Bu sunami belgisi bo‘lishi mumkin. Plakat uchun 3 ta qoida yozing.',
        table: { columns: ['№', 'Qoida'], rows: [['1', area('r1')], ['2', area('r2')], ['3', area('r3')]] },
      },
    ],
    crossword: { id: '4.3-xw',
      across: [
        { n: 1, clue: 'Shimoliy va Janubiy ... oqimlari', len: 6, row: 0, col: 3 },
        { n: 4, clue: '1 litr suvdagi tuz miqdori', len: 7, row: 2, col: 4 },
        { n: 5, clue: 'Atlantikadagi iliq oqim', len: 9, row: 4, col: 1 },
        { n: 8, clue: 'Suvning gorizontal harakati', len: 4, row: 6, col: 0 },
        { n: 9, clue: 'Oy tortishi tufayli suv ko‘tarilishi', len: 7, row: 7, col: 4 },
        { n: 10, clue: 'Ekvatordan keladigan oqim', len: 4, row: 9, col: 5 },
      ],
      down: [
        { n: 2, clue: 'Shamol hosil qiladi', len: 6, row: 0, col: 8 },
        { n: 3, clue: 'Sho‘rlik birligi (‰)', len: 8, row: 2, col: 2 },
        { n: 6, clue: 'Zilziladan hosil bo‘lgan to‘lqin', len: 6, row: 4, col: 5 },
        { n: 7, clue: 'Qutbdan keladigan oqim', len: 5, row: 5, col: 0 },
      ] },
    rebus: [{ e: '🛡', post: 2 }, '+', { letter: 'ISH' }],
    research: { text: '1 litr suvga 35 g (taxminan 2 osh qoshiq) tuz soling. Chuchuk va sho‘r suvni muzlatgichga qo‘ying. Qaysi biri tezroq muzladi?', link: { label: 'Okean oqimlari va shamollar jonli xaritasi', url: 'https://earth.nullschool.net/#current/ocean/surface/currents' } },
    reflection: ['Sho‘rlikni hisoblayman', 'Iliq va sovuq oqimni ajrataman', 'Sunamida nima qilishni bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Dunyo okeanining o‘rtacha sho‘rligi qancha?', options: ['35 ‰', '2 ‰', '42 ‰', '1 ‰'] },
      { id: 'q2', type: 'single', q: 'Qalqish nima ta’sirida ro‘y beradi?', options: ['Oy va Quyosh tortishi', 'shamol', 'zilzila', 'daryo oqimi'] },
      { id: 'q3', type: 'multi', q: 'Iliq oqimlarni belgilang.', options: ['Golfstrim', 'Kurosio', 'Braziliya', 'Labrador', 'Peru'] },
      { id: 'q4', type: 'tf', q: 'Okean suvi −2 °C da muzlaydi.' },
      { id: 'q5', type: 'tf', q: 'Sunami ochiq okeanda 10–50 m balandlikda bo‘ladi.' },
      { id: 'q6', type: 'match', q: 'Suv harakati va uning sababini moslashtiring.', left: ['Oqim', 'Qalqish', 'Sunami'], right: ['shamol ta’sirida', 'Oy va Quyosh tortishi', 'zilzila va vulqon'] },
      { id: 'q7', type: 'order', q: 'Suv havzalarini sho‘rligi ortib borishi tartibida joylang.', items: ['Fin qo‘ltig‘i (2 ‰)', 'Ekvator yaqini (34,5 ‰)', 'Atlantika, tropik (37,9 ‰)', 'Qizil dengiz (42 ‰)'] },
      { id: 'q8', type: 'short', numeric: true, q: '2 l okean suvida (35 ‰) necha g tuz bor? (faqat son)' },
    ],
  },

  /* ───────────── 4.4 ───────────── */
  {
    id: '4.4', chapter: 4, bookPage: 75,
    title: 'Okean boyliklari va ulardan foydalanish',
    textbook: 'Darslik: 45–47-betlar',
    badge: 'plankton ∙ nekton ∙ bentos ∙ neft va gaz',
    essence: 'Okeanda mikroskopik organizmlardan 150 tonnali ko‘k kitgacha turli jonzotlar yashaydi. Okean boyliklari biologik, kimyoviy, ma’danli va yoqilg‘i-energetika resurslaridan iborat. Okean eng arzon transport yo‘li, lekin u ifloslanishdan muhofaza qilinishi kerak.',
    concepts: [
      ['Plankton', 'suv oqimiga qarshilik ko‘rsata olmay muallaq suzadigan organizmlar: fito- va zooplankton.'],
      ['Nekton', 'suvda erkin, faol suzadigan organizmlar: baliqlar, kitlar, kalmarlar.'],
      ['Bentos', 'okean tubida, yotqiziqlar orasida yashaydigan organizmlar.'],
      ['Biologik resurslar', 'baliq, suvo‘tlar va boshqa jonzotlar; dunyodagi oqsilning 20 % i.'],
      ['Kimyoviy resurslar', 'suvda erigan osh tuzi, brom, magniy va boshqalar.'],
      ['Ma’danli resurslar', 'okean tubidan olinadigan oltingugurt, mis, uran, kumush, oltin.'],
      ['Yoqilg‘i-energetika resurslari', 'neft va gaz; eng ko‘p Fors qo‘ltig‘idan qazib olinadi.'],
      ['Dengiz transporti', 'xalqaro yuk tashishning 60 % dan ortig‘i; 2 700 dan ortiq port-shahar.'],
      ['Okean muhofazasi', 'milliy, mintaqaviy va xalqaro tadbirlar; UNESCO qoshidagi okeanografik komissiya.'],
    ],
    ideaTitle: 'Asosiy g‘oya: okean jonzotlari uch guruhda',
    remember: 'Ko‘k kit — Yerda yashagan eng katta hayvon: uning og‘irligi 150 tonnagacha yetadi. Lekin u asosan mayda qisqichbaqasimonlar — krill bilan oziqlanadi.',
    infoTitle: 'Dunyo okeanining boyliklari',
    tasks: [
      {
        id: '4.4-t1', n: 1, icon: '🧠', title: 'Plankton, nekton yoki bentos?', badge: 'Saralash', kind: 'auto', maxScore: 12,
        instruction: 'Okean jonzotlarini yashash tarziga qarab guruhlarga ajrating.',
        table: { columns: ['№', 'Jonzot', 'Guruhi'], rows: ['kit', 'akula', 'delfin', 'kalmar', 'tunets', 'meduza', 'krill', 'diatom suvo‘tlar', 'qisqichbaqa', 'marjon', 'dengiz yulduzi', 'ustritsa'].map((x, i) => [String(i + 1), x, sel('o' + (i + 1), LIFE)]) },
      },
      {
        id: '4.4-t2', n: 2, icon: '🗺', title: 'Okeandan neft va gaz', badge: 'Xarita bilan ishlash', kind: 'mixed', maxScore: 8,
        instruction: 'Xaritadagi harflar bilan dengiz tubidan neft va gaz qazib olinadigan hududlar belgilangan. Ularni aniqlang.',
        figure: 'oil44',
        table: { columns: ['Harf', 'Hudud', 'Okean'], rows: ['A', 'B', 'D', 'E'].map((l) => [l, sel('h' + l, OIL), sel('o' + l, OCEANS)]) },
        extra: [{ label: 'Neftni okeandan qazib olish quruqlikdagidan nega qimmat va xavfliroq?', field: area('why') }],
      },
      {
        id: '4.4-t3', n: 3, icon: '💡', title: 'Tanker halokati', badge: 'Harakat rejasi', kind: 'open', maxScore: 3,
        instruction: 'Qirg‘oq yaqinida tanker halokatga uchradi va neft to‘kildi. Atrof-muhitni qutqarish rejasini tuzing.',
        table: { columns: ['Qadam', 'Nima qilinadi?', 'Kim bajaradi?'], rows: [1, 2, 3].map((i) => [String(i), area('do' + i), area('who' + i)]) },
        extra: [{ label: 'Bunday halokatlarning oldini olish uchun mening taklifim:', field: area('idea') }],
      },
    ],
    crossword: { id: '4.4-xw',
      across: [
        { n: 2, clue: 'Asosiy biologik resurs', len: 5, row: 0, col: 5 },
        { n: 5, clue: 'Muallaq suzuvchi organizmlar', len: 8, row: 3, col: 0 },
        { n: 7, clue: 'Eng katta hayvon — ko‘k ...', len: 3, row: 5, col: 7 },
        { n: 8, clue: 'Kemalar to‘xtaydigan shahar', len: 4, row: 6, col: 1 },
      ],
      down: [
        { n: 1, clue: 'Kitning asosiy ozuqasi', len: 5, row: 0, col: 1 },
        { n: 2, clue: 'Okean tubidagi organizmlar', len: 6, row: 0, col: 5 },
        { n: 3, clue: 'Neft tashuvchi kema', len: 6, row: 1, col: 3 },
        { n: 4, clue: 'Fors qo‘ltig‘ida ko‘p qazib olinadi', len: 4, row: 2, col: 9 },
        { n: 6, clue: 'Faol suzuvchi organizmlar', len: 6, row: 3, col: 7 },
        { n: 9, clue: 'Okean suvidan olinadi', len: 3, row: 6, col: 4 },
      ] },
    rebus: [{ e: '💼', post: 3 }],
    research: { text: 'Uyingiz yoki do‘kondan okeandan olingan 3 ta mahsulot toping (tuz, baliq konservasi, dengiz karami va boshqalar). Ular qaysi mamlakatda tayyorlangan?', link: { label: 'FAO — dunyo baliqchiligi ma’lumotlari', url: 'https://www.fao.org/fishery/en' } },
    reflection: ['Plankton, nekton, bentosni ajrataman', '4 xil resursni sanayman', 'Muhofaza choralarini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Suv oqimiga qarshilik ko‘rsata olmay muallaq suzadigan organizmlar qanday ataladi?', options: ['plankton', 'nekton', 'bentos', 'krill'] },
      { id: 'q2', type: 'single', q: 'Okean neft va gazi eng ko‘p qayerdan qazib olinadi?', options: ['Fors qo‘ltig‘idan', 'Bengaliya qo‘ltig‘idan', 'Sargasso dengizidan', 'Qizil dengizdan'] },
      { id: 'q3', type: 'multi', q: 'Kimyoviy resurslarni belgilang (suvda erigan moddalar).', options: ['osh tuzi', 'brom', 'magniy', 'neft', 'treska'] },
      { id: 'q4', type: 'tf', q: 'Xalqaro yuk tashishning 60 % dan ortig‘i dengiz orqali amalga oshiriladi.' },
      { id: 'q5', type: 'tf', q: 'Okeanning biologik resurslaridan 20 % foydalanilmoqda.' },
      { id: 'q6', type: 'match', q: 'Resurs turi va misolini moslashtiring.', left: ['Biologik', 'Kimyoviy', 'Ma’danli', 'Yoqilg‘i-energetika'], right: ['baliq, suvo‘tlar, krill', 'osh tuzi, brom, magniy', 'oltingugurt, mis, oltin', 'neft va gaz'] },
      { id: 'q7', type: 'single', q: 'Ko‘k kit asosan nima bilan oziqlanadi?', options: ['krill', 'akula', 'marjon', 'tunets'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Ko‘k kitning og‘irligi necha tonnagacha yetadi? (faqat son)' },
    ],
  },

  /* ───────────── 4.5 ───────────── */
  {
    id: '4.5', chapter: 4, bookPage: 79,
    title: 'Umumlashtiruvchi dars',
    textbook: 'Darslik: 47–48-betlar',
    badge: 'IV bob — takrorlash',
    essence: 'Bu darsda IV bob bo‘yicha bilimlaringizni takrorlaysiz: Dunyo okeanining qismlari, okean tubi relyefi, okean suvining xususiyatlari va boyliklari. Topshiriqlar xarita, hisob-kitob va ijodiy fikrlashni birlashtiradi.',
    concepts: [
      ['Dunyo okeani', 'maydoni 361 mln km²; 4 okean: Tinch, Atlantika, Hind, Shimoliy Muz.'],
      ['Eng katta va eng chuqur', 'Tinch okean; Mariana cho‘kmasi.'],
      ['Okean qismlari', 'dengiz, qo‘ltiq, bo‘g‘iz.'],
      ['Tub relyefi', 'shelf (200 m gacha) → yonbag‘ir (3 000 m) → abissal (6 000 m) → botiq.'],
      ['O‘rtacha sho‘rlik', '35 ‰ — 1 litr suvda 35 g tuz.'],
      ['Oqimlar qonuniyati', 'ekvatordan qutbga — iliq, qutbdan ekvatorga — sovuq.'],
      ['Okean jonzotlari', 'plankton, nekton, bentos.'],
      ['Exolot', 'chuqurlikni tovush yordamida o‘lchaydigan asbob: h = 1 500 × t ÷ 2.'],
    ],
    ideaTitle: 'Asosiy g‘oya: bobning to‘rt yo‘nalishi',
    remember: 'BMT 2021–2030-yillarni «Barqaror rivojlanish uchun okeanshunoslik o‘n yilligi» deb e’lon qilgan. Uning maqsadi — okeanni o‘rganish va muhofaza qilish. (Manba: BMT, YUNESKO)',
    infoTitle: 'Exolot: okean chuqurligi qanday o‘lchanadi?',
    tasks: [
      {
        id: '4.5-t1', n: 1, icon: '🧠', title: 'Xatoni toping', badge: 'To‘g‘ri yoki noto‘g‘ri?', kind: 'mixed', maxScore: 6,
        instruction: 'Fikr to‘g‘ri bo‘lsa «T», noto‘g‘ri bo‘lsa «N» ni tanlang. Noto‘g‘ri fikrni to‘g‘rilang.',
        table: { columns: ['№', 'Fikr', 'T / N', 'To‘g‘ri varianti'], rows: [
          ['1', '1953-yildan Dunyo okeani 4 ta okeanga ajratiladi.', sel('f1', ['T', 'N']), area('c1')],
          ['2', 'Shelf 6 000 m chuqurlikkacha davom etadi.', sel('f2', ['T', 'N']), area('c2')],
          ['3', 'Okean suvining o‘rtacha sho‘rligi 35 ‰.', sel('f3', ['T', 'N']), area('c3')],
          ['4', 'Qutblardan ekvator tomon iliq oqimlar harakatlanadi.', sel('f4', ['T', 'N']), area('c4')],
          ['5', 'Sunami zilzila va vulqonlar ta’sirida hosil bo‘ladi.', sel('f5', ['T', 'N']), area('c5')],
          ['6', 'Nektonlar okean tubida yashaydi.', sel('f6', ['T', 'N']), area('c6')],
        ] },
      },
      {
        id: '4.5-t2', n: 2, icon: '🗺', title: 'Okean qanchalik chuqur?', badge: 'Exolot masalasi', kind: 'mixed', maxScore: 9,
        instruction: 'Kema exoloti A, B, D, E nuqtalarda tovush qaytib kelgan vaqtni qayd etdi. Chuqurlikni h = 1 500 × t ÷ 2 formulasi bilan hisoblang va relyef mintaqasini tanlang.',
        figure: 'echo45',
        table: { columns: ['Nuqta', 'Vaqt t, s', 'Chuqurlik h, m', 'Relyef mintaqasi'], rows: [
          ['A', '0,2', num('hA', 'm'), sel('zA', ZONES42)],
          ['B', '3', num('hB', 'm'), sel('zB', ZONES42)],
          ['D', '7', num('hD', 'm'), sel('zD', ZONES42)],
          ['E', '10', num('hE', 'm'), sel('zE', ZONES42)],
        ] },
        extra: [
          { label: 'Qizil tusli okean gili qaysi nuqtalarda bo‘lishi mumkin?', field: sel('clay', ['A va B', 'B va D', 'D va E', 'faqat A']) },
          { label: 'Nega?', field: area('why') },
        ],
      },
      {
        id: '4.5-t3', n: 3, icon: '💡', title: 'Okean pasporti', badge: 'Mini-loyiha', kind: 'open', maxScore: 7,
        instruction: 'Bitta okeanni tanlang va uning «pasporti»ni to‘ldiring. Darslik va atlasdan foydalaning.',
        table: { columns: ['Pasport', 'Ma’lumot'], rows: [
          ['Okean nomi', area('name')], ['Maydoni', area('area')], ['Eng chuqur joyi', area('deep')], ['2 ta dengizi', area('seas')],
          ['2 ta oqimi', area('currents')], ['2 ta boyligi', area('res')], ['Ekologik muammosi va yechimi', area('eco')],
        ] },
      },
    ],
    crossword: { id: '4.5-xw',
      across: [
        { n: 1, clue: 'Oqim bilan suzuvchi organizmlar', len: 8, row: 0, col: 1 },
        { n: 6, clue: '‰ bilan o‘lchanadi', len: 7, row: 4, col: 5 },
        { n: 7, clue: 'Okeanni ommaga tanitgan fransuz olimi', len: 5, row: 6, col: 1 },
        { n: 8, clue: 'Chuqurlikni o‘lchaydigan asbob', len: 6, row: 8, col: 0 },
      ],
      down: [
        { n: 1, clue: '1960-yilda Mariana cho‘kmasiga tushgan', len: 5, row: 0, col: 1 },
        { n: 2, clue: 'Tinch okeandagi iliq oqim', len: 7, row: 0, col: 5 },
        { n: 3, clue: 'Gibraltar ...', len: 5, row: 1, col: 10 },
        { n: 4, clue: '3 000–6 000 m mintaqasi', len: 7, row: 2, col: 3 },
        { n: 5, clue: 'Meksika ...', len: 6, row: 3, col: 7 },
      ] },
    rebus: [{ letter: 'O' }, '+', { e: '🚢', post: 2 }, '+', { letter: 'AN' }],
    research: { text: 'BMTning «Okean o‘n yilligi» sayti bilan tanishing. Okeanni muhofaza qilish uchun qanday 2 ta loyiha bor? O‘zingiz qanday hissa qo‘sha olasiz?', link: { label: 'BMT — Okeanshunoslik o‘n yilligi', url: 'https://oceandecade.org/' } },
    reflection: ['Bob tushunchalarini bilaman', 'Exolot masalasini yecha olaman', 'Okean pasportini tuzaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Eng katta va eng chuqur okean qaysi?', options: ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz'] },
      { id: 'q2', type: 'single', q: 'Exolot chuqurlikni nima yordamida o‘lchaydi?', options: ['tovush', 'yorug‘lik', 'arqon va yuk', 'sputnik surati'] },
      { id: 'q3', type: 'multi', q: 'Okeanning qismlarini belgilang.', options: ['dengiz', 'qo‘ltiq', 'bo‘g‘iz', 'shelf'] },
      { id: 'q4', type: 'tf', q: 'Ekvatordan qutbga oqadigan oqimlar iliq bo‘ladi.' },
      { id: 'q5', type: 'tf', q: 'Bentoslar suvda erkin, faol suzadi.' },
      { id: 'q6', type: 'match', q: 'Bob mavzusi va uning tushunchalarini moslashtiring.', left: ['4.1 Qismlari', '4.2 Tubi', '4.3 Suvi', '4.4 Boyliklari'], right: ['okean, dengiz, qo‘ltiq, bo‘g‘iz', 'shelf, abissal, tizma, botiq', 'sho‘rlik, harorat, oqimlar', 'biologik, ma’danli, neft'] },
      { id: 'q7', type: 'single', q: 'Exolot tovushi 4 s da qaytdi. Chuqurlik qancha? (h = 1 500 × t ÷ 2)', options: ['3 000 m', '6 000 m', '1 500 m', '375 m'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Tovush suvda taxminan necha m/s tezlikda yuradi? (faqat son)' },
    ],
  },
];
