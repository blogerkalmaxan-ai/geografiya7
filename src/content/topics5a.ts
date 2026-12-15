import type { Topic, Field } from './types';
import { XW5 } from './xw5';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });
const num = (id: string, unit?: string): Field => ({ id, type: 'number', unit });

const LAT = ['sh.k.', 'j.k.'];
const LON = ['sh.u.', 'g‘.u.'];
const CAPES = ['Ben Sekka', 'Igna', 'Almadi', 'Ras Xafun'];
const RELIEF = ['Atlas tog‘lari', 'Axaggar tog‘ligi', 'Kongo botig‘i', 'Efiopiya tog‘ligi', 'Sharqiy Afrika yassitog‘ligi', 'Kalaxari botig‘i', 'Drakon tog‘lari', 'Kilimanjaro vulqoni'];
const CLIM = ['ekvatorial', 'subekvatorial', 'tropik', 'subtropik'];
const WATERS = ['Nil', 'Kongo', 'Niger', 'Zambezi', 'Oranj', 'Viktoriya ko‘li', 'Tanganika ko‘li', 'Chad ko‘li'];
const BASINS = ['Atlantika okeani', 'Hind okeani', 'berk havza'];
const OBJ_T = ['orol', 'yarimorol', 'qo‘ltiq', 'dengiz', 'cho‘l', 'tog‘lar'];
const OBJ_N = ['Madagaskar', 'Somali', 'Gvineya qo‘ltig‘i', 'O‘rta dengiz', 'Qizil dengiz', 'Namib', 'Atlas', 'Drakon tog‘lari'];
const YN = ['Ha', 'Yo‘q'];

export const TOPICS5A: Topic[] = [
  /* ───────────── 5.1 ───────────── */
  {
    id: '5.1', chapter: 5, bookPage: 84,
    title: 'Geografik o‘rni va o‘rganilishi',
    textbook: 'Darslik: 49–51-betlar',
    badge: 'eng issiq materik',
    essence: 'Afrika — kattaligi bo‘yicha Yevrosiyodan keyingi ikkinchi materik: 29,2 mln km², orollari bilan 30,3 mln km². U dunyodagi eng issiq materik va barcha yarimsharlarda joylashgan yagona materikdir. Ekvator uni deyarli o‘rtasidan kesib o‘tadi.',
    concepts: [
      ['Afrika nomi', 'materik shimolida yashagan berberlarning afrigi qabilasi nomidan olingan.'],
      ['Maydoni', '29,2 mln km², orollari bilan 30,3 mln km²; eng katta oroli — Madagaskar.'],
      ['Geografik o‘rni', 'ekvator va Bosh meridian kesib o‘tadi; barcha 4 yarimsharda joylashgan.'],
      ['Chekka nuqtalar', 'Ben Sekka (shimol), Igna (janub), Almadi (g‘arb), Ras Xafun (sharq) burunlari.'],
      ['Cho‘zilishi', 'shimoldan janubga 8 000 km, g‘arbdan sharqqa 7 500 km.'],
      ['Suvaysh bo‘yni', 'Afrikani Yevrosiyo bilan tutashtiruvchi tor quruqlik.'],
      ['Gibraltar bo‘g‘izi', 'Afrikani Yevropadan ajratib turadigan tor va sayoz bo‘g‘iz.'],
      ['Ibn Battuta', 'marokashlik sayyoh; Shimoliy va Sharqiy Afrika, Nil havzasini o‘rgangan.'],
      ['D. Livingston', 'Zambezi daryosi, Viktoriya sharsharasi, Nyasa ko‘li va Kalaxarini o‘rgangan.'],
    ],
    ideaTitle: 'Asosiy g‘oya: Afrika — «eng»lar materigi',
    remember: 'N. I. Vavilov 1926–1927-yillarda Efiopiyadan 6 000 dan ortiq madaniy o‘simlik namunasini to‘plagan va bu mamlakat qattiq bug‘doyning vatani ekanini aniqlagan.',
    infoTitle: 'Afrikaning o‘rganilishi',
    tasks: [
      {
        id: '5.1-t1', n: 1, icon: '🧠', title: 'Geografik o‘rin tabiatni belgilaydi', badge: 'Sabab va oqibat', kind: 'open', maxScore: 4,
        instruction: 'Afrikaning geografik o‘rnidagi xususiyatlar uning tabiatiga qanday ta’sir qilganini yozing.',
        table: { columns: ['Geografik o‘rni xususiyati', 'Tabiatga ta’siri'], rows: [
          ['Katta qismi tropiklar orasida', area('e1')],
          ['Ekvator materikni o‘rtasidan kesib o‘tadi', area('e2')],
          ['Shimoliy qismi keng, janubi tor', area('e3')],
          ['Qirg‘oqlari kam parchalangan', area('e4')],
        ] },
      },
      {
        id: '5.1-t2', n: 2, icon: '🗺', title: 'Chekka nuqtalar va masofalar', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 22,
        instruction: 'Xaritadagi A, B, D, E chekka nuqtalarni aniqlang, atlasdan koordinatalarini yozing va masofani hisoblang. Daraja sonini kasr bilan yozish mumkin (masalan, 37,3).',
        figure: 'corners51',
        table: { columns: ['Harf', 'Burun', 'Kenglik, °', '', 'Uzunlik, °', ''], rows: ['A', 'B', 'D', 'E'].map((l) => [l, sel('c' + l, CAPES), num('la' + l, '°'), sel('ls' + l, LAT), num('lo' + l, '°'), sel('os' + l, LON)]) },
        extra: [
          { label: 'A–B masofa (1° meridian ≈ 111 km), km', field: num('ab', 'km') },
          { label: 'D–E masofa (bu kenglikda 1° ≈ 109,6 km), km', field: num('de', 'km') },
        ],
        note: 'Atlasga qarab natija biroz farq qilishi mumkin: koordinatada ±1,5°, masofada ±300 km farq to‘g‘ri hisoblanadi.',
      },
      {
        id: '5.1-t3', n: 3, icon: '💡', title: 'Livingston izidan', badge: 'Sayohat kundaligi', kind: 'open', maxScore: 4,
        instruction: 'Siz D. Livingston ekspeditsiyasi a’zosisiz. Zambezi bo‘ylab bir kunlik kundalik yozing: nimani ko‘rdingiz, qanday qiyinchilik bo‘ldi?',
        table: { columns: ['Kundalik', 'Mening yozuvim'], rows: [['Sana va joy', area('date')], ['Ko‘rganlarim', area('saw')], ['Qiyinchilik', area('hard')], ['Kashfiyotim', area('found')]] },
      },
    ],
    crossword: XW5['5.1'],
    rebus: [{ letter: 'AF' }, '+', { e: '🛺', post: 3 }, '+', { letter: 'A' }],
    research: { text: 'Toshkentdan Qohiraga samolyot ufqning qaysi tomoniga uchadi? Atlasda yo‘nalish va taxminiy masofani aniqlang.', link: { label: 'Britannica — Afrika haqida', url: 'https://www.britannica.com/place/Africa' } },
    reflection: ['Chekka nuqtalarni bilaman', 'Masofani hisoblayman', 'Sayyohlarni farqlayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrikaning orollari bilan birga maydoni qancha?', options: ['30,3 mln km²', '29,2 mln km²', '44,4 mln km²', '7,7 mln km²'] },
      { id: 'q2', type: 'single', q: 'Afrikaning janubiy chekka nuqtasi qaysi?', options: ['Igna burni', 'Ben Sekka burni', 'Almadi burni', 'Ras Xafun burni'] },
      { id: 'q3', type: 'single', q: 'Afrikani Yevrosiyo bilan nima tutashtiradi?', options: ['Suvaysh bo‘yni', 'Gibraltar bo‘g‘izi', 'Madagaskar oroli', 'Mozambik bo‘g‘izi'] },
      { id: 'q4', type: 'tf', q: 'Afrika barcha to‘rt yarimsharda joylashgan yagona materik.' },
      { id: 'q5', type: 'tf', q: 'Afrikaning eng katta oroli — Shri-Lanka.' },
      { id: 'q6', type: 'match', q: 'Sayyoh va u o‘rgangan hududni moslashtiring.', left: ['Ibn Battuta', 'D. Livingston', 'G. M. Stenli', 'N. Vavilov'], right: ['Shimoliy va Sharqiy Afrika, Nil havzasi', 'Zambezi, Viktoriya sharsharasi', 'Viktoriya ko‘li, Kongo daryosi', 'Efiopiya — bug‘doy vatani'] },
      { id: 'q7', type: 'order', q: 'Afrikani o‘rganish voqealarini vaqt bo‘yicha tartiblang.', items: ['Ibn Battuta sayohatlari (XIV asr)', 'B. Dias Yaxshi Umid burnigacha (1487)', 'Vasko da Gama Hindistonga (1498)', 'D. Livingston Zambezida (1841–1873)'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Afrika shimoldan janubga necha km ga cho‘zilgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.2 ───────────── */
  {
    id: '5.2', chapter: 5, bookPage: 88,
    title: 'Geologik tuzilishi, relyefi va foydali qazilmalari',
    textbook: 'Darslik: 52–54-betlar',
    badge: 'Kilimanjaro — 5 895 m',
    essence: 'Afrika zaminida qadimgi Gondvana materigining bir qismi — juda qadimgi platforma yotadi. Relyefiga ko‘ra materik «past» va «baland» Afrikaga bo‘linadi. Sharqda quruqlikdagi eng katta yer yorig‘i bor. Afrika foydali qazilmalarga boy, olmos qazib olishda dunyoda birinchi.',
    concepts: [
      ['Platforma', 'Yer po‘stining barqaror qismi; Afrika-Arabiston platformasi jinslari 2–3 mlrd yillik.'],
      ['Gondvana', 'qadimgi janubiy materik; Afrika uning bir bo‘lagi.'],
      ['Gorst', 'yer yoriqlari bo‘ylab ko‘tarilgan palaxsa (irg‘itma).'],
      ['Graben', 'yoriqlar bo‘ylab cho‘kkan palaxsa (uzilma); unda chuqur ko‘llar hosil bo‘ladi.'],
      ['Buyuk Afrika yer yorig‘i', 'Qizil dengizdan Zambezi quyi oqimigacha; plitalar uzoqlashmoqda.'],
      ['«Past» Afrika', '1 000 m gacha: Shimoliy va G‘arbiy Afrika, Sahroi Kabir, Kongo botig‘i.'],
      ['«Baland» Afrika', 'Sharqiy va Janubiy Afrika: Efiopiya tog‘ligi, yassitog‘liklar.'],
      ['Eng baland va eng past nuqta', 'Kilimanjaro vulqoni — 5 895 m; Assal ko‘li — −153 m.'],
      ['«Mis mintaqasi»', 'Zambiya va Kongo Demokratik Respublikasi chegarasidagi mis konlari.'],
    ],
    ideaTitle: 'Asosiy g‘oya: ikki xil Afrika',
    remember: 'Buyuk Afrika yer yorig‘i kengayishda davom etmoqda. Millionlab yillardan keyin Sharqiy Afrika materikdan ajralib, Madagaskar singari alohida orolga aylanishi mumkin.',
    infoTitle: 'Buyuk Afrika yer yorig‘i qanday hosil bo‘lgan?',
    tasks: [
      {
        id: '5.2-t1', n: 1, icon: '🧠', title: 'Past yoki baland Afrika?', badge: 'Saralash', kind: 'mixed', maxScore: 8,
        instruction: 'Relyef shakllarini «past» yoki «baland» Afrikaga ajrating.',
        table: { columns: ['№', 'Relyef shakli', 'Qaysi Afrika?'], rows: ['Sahroi Kabir', 'Kilimanjaro', 'Kongo botig‘i', 'Efiopiya tog‘ligi', 'Atlas tog‘lari', 'Tanganika grabeni', 'Kalaxari', 'Drakon tog‘lari'].map((x, i) => [String(i + 1), x, sel('r' + (i + 1), ['«Past» Afrika', '«Baland» Afrika'])]) },
        extra: [{ label: 'Afrikaning janubi va sharqida mis va olmos ko‘p. Nega?', field: area('why') }],
      },
      {
        id: '5.2-t2', n: 2, icon: '🗺', title: 'Afrika relyefi xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 13,
        instruction: 'Xaritadagi 1–8 raqamli relyef shakllarini aniqlang. Atlasdan eng baland nuqtasini yozing (botiq va yassitog‘liklar uchun balandlik so‘ralmaydi).',
        figure: 'relief52',
        table: { columns: ['№', 'Relyef shakli', 'Balandligi, m'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('n' + i, RELIEF), [1, 2, 4, 7, 8].includes(i) ? num('h' + i, 'm') : '—']) },
        note: 'Atlas nashriga qarab balandlik biroz farq qilishi mumkin: ±50 m farq to‘g‘ri hisoblanadi.',
      },
      {
        id: '5.2-t3', n: 3, icon: '💡', title: 'Afrika 10 million yildan keyin', badge: 'Kelajak xaritasi', kind: 'open', maxScore: 3,
        instruction: 'Agar Buyuk Afrika yer yorig‘i kengayishda davom etsa, materik qanday o‘zgaradi? Taxminingizni yozing va kichik sxema chizing.',
        figure: 'drawpad',
        table: { columns: ['Savol', 'Mening taxminim'], rows: [['Qaysi hudud ajralib chiqadi?', area('part')], ['Yoriq o‘rnida nima paydo bo‘ladi?', area('rift')], ['Bu jarayon odamlarga qanday ta’sir qiladi?', area('people')]] },
      },
    ],
    crossword: XW5['5.2'],
    rebus: [{ letter: 'AS' }, '+', { e: '🍯', pre: 1 }],
    research: { text: 'Afrikaning qaysi mamlakatlarida olmos qazib olinadi? Atlas yoki internetdan 3 ta mamlakatni toping.', link: { label: 'USGS — olmos statistikasi', url: 'https://www.usgs.gov/centers/national-minerals-information-center/diamond-industrial-statistics-and-information' } },
    reflection: ['Past va baland Afrikani farqlayman', 'Gorst va grabenni tushuntiraman', 'Qazilmalar joyini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrikaning eng baland nuqtasi qaysi?', options: ['Kilimanjaro — 5 895 m', 'Ras-Dashen — 4 620 m', 'Tubkal — 4 165 m', 'Drakon tog‘lari — 3 482 m'] },
      { id: 'q2', type: 'single', q: 'Yoriqlar bo‘ylab cho‘kkan palaxsa qanday ataladi?', options: ['graben', 'gorst', 'platforma', 'vulqon'] },
      { id: 'q3', type: 'multi', q: '«Baland» Afrikaga tegishli relyef shakllarini belgilang.', options: ['Efiopiya tog‘ligi', 'Kilimanjaro', 'Drakon tog‘lari', 'Kongo botig‘i', 'Sahroi Kabir'] },
      { id: 'q4', type: 'tf', q: 'Afrika qadimgi Gondvana materigining bir bo‘lagi.' },
      { id: 'q5', type: 'tf', q: 'Afrikaning eng past nuqtasi — Chad ko‘li.' },
      { id: 'q6', type: 'match', q: 'Tushuncha va tavsifni moslashtiring.', left: ['Gorst', 'Graben', 'Platforma', '«Mis mintaqasi»'], right: ['ko‘tarilgan palaxsa', 'cho‘kkan palaxsa, unda chuqur ko‘llar', 'Yer po‘stining barqaror qismi', 'Zambiya va KDR chegarasidagi konlar'] },
      { id: 'q7', type: 'single', q: 'Afrika qaysi foydali qazilmani qazib olishda dunyoda birinchi?', options: ['olmos', 'neft', 'ko‘mir', 'temir'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Assal ko‘li dengiz sathidan necha metr past? (faqat musbat son)' },
    ],
  },

  /* ───────────── 5.3 ───────────── */
  {
    id: '5.3', chapter: 5, bookPage: 92,
    title: 'Materik iqlimining xususiyatlari. Iqlim mintaqalari',
    textbook: 'Darslik: 55–57-betlar',
    badge: 'Sahroi Kabir: +40…+45 °C',
    essence: 'Afrika — sayyoramizdagi eng issiq materik. Iqlimiga geografik o‘rni, havo bosimi va havo massalari, relyef va okean oqimlari ta’sir qiladi. Ekvator materikni o‘rtasidan kesgani uchun ekvatorial mintaqadan boshqa iqlim mintaqalari ikki marta takrorlanadi.',
    concepts: [
      ['Eng issiq materik', 'katta qismida o‘rtacha harorat +20 °C dan yuqori, kunduzi ko‘pincha +40 °C dan oshadi.'],
      ['Zenit', 'tropiklar orasida Quyosh yiliga 2 marta har bir nuqtada qoq tepada bo‘ladi.'],
      ['Ekvatorial mintaqa', 'yil bo‘yi +26 °C, yog‘in ko‘p va bir tekis; bitta fasl — yoz.'],
      ['Subekvatorial mintaqa', 'ikki fasl: sernam yoz va quruq qish.'],
      ['Tropik mintaqa', 'Sahroi Kabir — eng issiq va quruq o‘lka; qum yuzasi +70…+80 °C gacha qiziydi.'],
      ['Subtropik mintaqa', 'yoz quruq va issiq (+27…+28 °C), qish iliq va sernam (+10…+12 °C).'],
      ['Samum', 'arabcha «issiq shamol»; qum bo‘roni keltiradi.'],
      ['Hamsin', 'issiq, quruq, kuchli janubiy va janubi-g‘arbiy shamol.'],
      ['Qirg‘oq cho‘llari', 'sovuq oqimlar yog‘inni kamaytiradi: Namib cho‘li — Benguela oqimi yonida.'],
    ],
    ideaTitle: 'Asosiy g‘oya: mintaqalar takrorlanadi',
    remember: 'Kamerun tog‘ining janubi-g‘arbiy yonbag‘rida yillik yog‘in 10 000 mm ga yetadi, Sahroi Kabirning ayrim joylarida esa yillar davomida yomg‘ir yog‘maydi.',
    infoTitle: 'Afrika iqlimiga ta’sir etuvchi omillar',
    tasks: [
      {
        id: '5.3-t1', n: 1, icon: '🧠', title: 'Nega okean bo‘yida cho‘l?', badge: 'Sabablar zanjiri', kind: 'mixed', maxScore: 1,
        instruction: 'Namib cho‘li okean bo‘yida joylashgan. Sabablar zanjirini to‘ldiring.',
        table: { columns: ['Qadam', 'Nima sodir bo‘ladi?'], rows: [
          ['1', 'Qirg‘oq yaqinidan sovuq Benguela oqimi o‘tadi →'], ['2', area('s2')], ['3', area('s3')], ['4', 'Natija: qirg‘oqda cho‘l, lekin tez-tez tuman va shudring.'],
        ] },
        extra: [{ label: 'Shimolda xuddi shunday sabab bilan qaysi cho‘l qirg‘oqqa chiqqan?', field: sel('north', ['Sahroi Kabir', 'Kalaxari', 'Namib']) }],
      },
      {
        id: '5.3-t2', n: 2, icon: '🗺', title: 'Qaysi iqlim mintaqasi?', badge: 'Diagramma tahlili', kind: 'mixed', maxScore: 4,
        instruction: 'Iqlim diagrammalarini tahlil qiling: har biri qaysi iqlim mintaqasiga tegishli? Javobingizni asoslang. Ustun — yog‘in (mm), chiziq — harorat (°C).',
        figure: 'climate53',
        table: { columns: ['Diagramma', 'Iqlim mintaqasi', 'Asos (harorat va yog‘in)'], rows: ['a', 'b', 'd', 'e'].map((l) => [l, sel('z' + l, CLIM), area('w' + l)]) },
      },
      {
        id: '5.3-t3', n: 3, icon: '💡', title: 'Sahroda «Quyosh tovushi»', badge: 'Muammoli vaziyat', kind: 'open', maxScore: 3,
        instruction: 'Sayyoh hikoyasi: «Tush payti, +43 °C. Birdan gumburlagan ovoz eshitildi. Yo‘lboshlovchi buni Quyosh tovushi dedi». Bu ovoz nima? Tushuntiring.',
        table: { columns: ['Savol', 'Javobim'], rows: [['Bu ovoz nima?', area('what')], ['Nega paydo bo‘ladi?', area('why')]] },
      },
    ],
    crossword: XW5['5.3'],
    rebus: [{ letter: 'SA' }, '+', { e: '🕯', note: 'nimadan yasaladi?' }],
    research: { text: 'Bugun Qohira va Keyptaun ob-havosini toping. Qaysi birida hozir yoz, qaysi birida qish? Nega?', link: { label: 'WMO — Jahon meteorologiya tashkiloti', url: 'https://worldweather.wmo.int/en/home.html' } },
    reflection: ['Iqlim omillarini sanayman', 'Diagrammadan mintaqani aniqlayman', 'Qirg‘oq cho‘llarini tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrikada qaysi iqlim mintaqasi faqat bir marta uchraydi?', options: ['ekvatorial', 'subekvatorial', 'tropik', 'subtropik'] },
      { id: 'q2', type: 'single', q: 'Namib cho‘li yonidan qaysi sovuq oqim o‘tadi?', options: ['Benguela', 'Kanar', 'Golfstrim', 'Mozambik'] },
      { id: 'q3', type: 'single', q: 'Arabcha «issiq shamol» ma’nosini bildiradigan shamol qaysi?', options: ['samum', 'hamsin', 'passat', 'musson'] },
      { id: 'q4', type: 'tf', q: 'Subekvatorial mintaqada ikki fasl bor: sernam yoz va quruq qish.' },
      { id: 'q5', type: 'tf', q: 'Kamerun tog‘ining yonbag‘rida yillik yog‘in 1 000 mm dan oshmaydi.' },
      { id: 'q6', type: 'match', q: 'Iqlim mintaqasi va uning belgisini moslashtiring.', left: ['Ekvatorial', 'Subekvatorial', 'Tropik', 'Subtropik'], right: ['yil bo‘yi issiq, yog‘in ko‘p va bir tekis', 'sernam yoz va quruq qish', 'eng issiq va quruq, cho‘llar', 'yozi quruq va issiq, qishi iliq va sernam'] },
      { id: 'q7', type: 'order', q: 'Ekvatordan shimolga qarab mintaqalarni tartiblang.', items: ['ekvatorial', 'subekvatorial', 'tropik', 'subtropik'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Tropiklar orasida Quyosh yiliga necha marta zenitda bo‘ladi? (faqat son)' },
    ],
  },

  /* ───────────── 5.4 ───────────── */
  {
    id: '5.4', chapter: 5, bookPage: 96,
    title: 'Afrika materigining ichki suvlari',
    textbook: 'Darslik: 58–60-betlar',
    badge: 'Viktoriya sharsharasi: 1 800 m × 120 m',
    essence: 'Afrikada yirik daryolar ko‘p, lekin ular relyef va iqlimga bog‘liq holda notekis taqsimlangan. Daryolar Atlantika okeani, Hind okeani va berk havzaga tegishli. Ko‘llarning ko‘pchiligi Sharqiy Afrikadagi yer yoriqlarida joylashgan, shuning uchun ular uzun va chuqur.',
    concepts: [
      ['Nil', '6 671 km; dunyodagi eng uzun daryolardan biri; O‘rta dengizga quyilib, delta hosil qiladi.'],
      ['Kongo (Zair)', '4 320 km; eng sersuv daryo; ekvatorni 2 marta kesib o‘tadi, delta hosil qilmaydi.'],
      ['Niger', '4 160 km; Gvineya qo‘ltig‘iga quyiladi; sug‘orishda katta ahamiyatga ega.'],
      ['Zambezi', '2 660 km; Hind okeaniga quyiladi; Viktoriya sharsharasi shu daryoda.'],
      ['Daryo havzasi', 'Afrikada uchta: Atlantika, Hind okeani va berk havza (Shari → Chad ko‘li).'],
      ['Tanganika', 'uzun (650 km) va chuqur ko‘l; chuqurligi bo‘yicha Baykaldan keyin 2-o‘rinda.'],
      ['Viktoriya ko‘li', 'maydoni bo‘yicha Afrikadagi eng katta ko‘l; sayoz — o‘rtacha 40 m.'],
      ['Chad ko‘li', 'sayoz (4–7 m); maydoni yog‘in va Shari daryosiga qarab o‘zgaradi.'],
      ['Nilometr', 'Nil suvini o‘lchovchi qurilma; birinchilardan bo‘lib Ahmad Farg‘oniy bunyod etgan.'],
    ],
    ideaTitle: 'Asosiy g‘oya: uchta havza',
    remember: 'Viktoriya sharsharasining kengligi 1 800 m, balandligi 120 m. Mahalliy xalq uni «Mozi-oa-tunya» — «gumburlovchi tutun» deb ataydi.',
    infoTitle: 'Afrikaning yirik daryolari va ko‘llari',
    tasks: [
      {
        id: '5.4-t1', n: 1, icon: '🧠', title: 'Nil va Kongo', badge: 'Taqqoslash', kind: 'mixed', maxScore: 8,
        instruction: 'Ikki daryoni taqqoslab jadvalni to‘ldiring.',
        table: { columns: ['Belgi', 'Nil', 'Kongo'], rows: [
          ['Uzunligi, km', num('lenN', 'km'), num('lenK', 'km')],
          ['Qaysi havzaga quyiladi?', sel('bN', ['O‘rta dengiz (Atlantika havzasi)', 'Atlantika okeani', 'Hind okeani', 'berk havza']), sel('bK', ['O‘rta dengiz (Atlantika havzasi)', 'Atlantika okeani', 'Hind okeani', 'berk havza'])],
          ['Delta hosil qiladimi?', sel('dN', YN), sel('dK', YN)],
          ['Suvi yil bo‘yi bir xilmi?', sel('sN', YN), sel('sK', YN)],
          ['Nega?', area('whyN'), area('whyK')],
        ] },
        extra: [{ label: 'Nega Nil cho‘ldan o‘tsa ham qurib qolmaydi?', field: area('nile') }],
      },
      {
        id: '5.4-t2', n: 2, icon: '🗺', title: 'Daryo va ko‘llar xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 16,
        instruction: 'Xaritadagi 1–8 raqamli daryo va ko‘llarni aniqlang va qaysi havzaga tegishli ekanini yozing.',
        figure: 'rivers54',
        table: { columns: ['№', 'Nomi', 'Havzasi'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('n' + i, WATERS), sel('b' + i, BASINS)]) },
      },
      {
        id: '5.4-t3', n: 3, icon: '💡', title: 'Chad ko‘li qurib qolyaptimi?', badge: 'Grafik va muammo', kind: 'mixed', maxScore: 2,
        instruction: 'Grafikni tahlil qiling va savollarga javob bering.',
        figure: 'chad54',
        table: { columns: ['Savol', 'Javob'], rows: [
          ['Ko‘l eng chuqur qachon bo‘lgan?', sel('deep', ['mil. av. 10 000-yil', 'mil. av. 6 000-yil', 'mil. av. 2 000-yil', 'milodiy 1 000-yil'])],
          ['Hozir chuqurligi qancha, m?', num('now', 'm')],
          ['Ko‘lni asrash uchun 2 ta taklif:', area('ideas')],
        ] },
      },
    ],
    crossword: XW5['5.4'],
    rebus: [{ e: '🪷', post: 4 }],
    research: { text: 'Ahmad Farg‘oniy Qohirada qurgan nilometr haqida ma’lumot toping. U qanday ishlagan va nima uchun kerak bo‘lgan?', link: { label: 'Britannica — al-Farg‘oniy', url: 'https://www.britannica.com/biography/al-Farghani' } },
    reflection: ['Yirik daryolarni ko‘rsataman', 'Uch havzani bilaman', 'Ko‘llar kelib chiqishini tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrikaning eng sersuv daryosi qaysi?', options: ['Kongo', 'Nil', 'Niger', 'Zambezi'] },
      { id: 'q2', type: 'single', q: 'Viktoriya sharsharasi qaysi daryoda?', options: ['Zambezi', 'Nil', 'Kongo', 'Oranj'] },
      { id: 'q3', type: 'single', q: 'Chad ko‘li qaysi havzaga tegishli?', options: ['berk havza', 'Atlantika okeani', 'Hind okeani', 'O‘rta dengiz'] },
      { id: 'q4', type: 'tf', q: 'Tanganika ko‘li chuqurligi bo‘yicha Baykaldan keyin 2-o‘rinda.' },
      { id: 'q5', type: 'tf', q: 'Kongo daryosi quyilishida katta delta hosil qiladi.' },
      { id: 'q6', type: 'match', q: 'Daryo va uning quyilish joyini moslashtiring.', left: ['Nil', 'Kongo', 'Niger', 'Zambezi'], right: ['O‘rta dengiz', 'Atlantika okeani', 'Gvineya qo‘ltig‘i', 'Hind okeani'] },
      { id: 'q7', type: 'order', q: 'Daryolarni uzunligi kamayib borishi tartibida joylang.', items: ['Nil (6 671 km)', 'Kongo (4 320 km)', 'Niger (4 160 km)', 'Zambezi (2 660 km)'] },
      { id: 'q8', type: 'short', q: 'Nil suvini o‘lchovchi qurilma qanday ataladi? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.5 ───────────── */
  {
    id: '5.5', chapter: 5, bookPage: 100,
    title: 'Amaliy mashg‘ulot',
    textbook: 'Darslik: 61-bet',
    badge: 'Amaliy mashg‘ulot: Afrika',
    essence: 'Bu amaliy mashg‘ulotda Afrikaning tabiiy geografik obyektlarini xaritadan aniqlaysiz, ikki shahar harorat grafigini taqqoslaysiz va yozuvsiz xarita bilan ishlaysiz.',
    concepts: [
      ['Geografik obyekt', 'tabiiy (daryo, ko‘l, tog‘, cho‘l, orol) yoki sun’iy (shahar, kanal) obyekt.'],
      ['Orol', 'har tomondan suv bilan o‘ralgan quruqlik (Madagaskar).'],
      ['Yarimorol', 'uch tomondan suv bilan o‘ralgan quruqlik (Somali).'],
      ['Qo‘ltiq', 'quruqlikka kirib turgan suv (Gvineya).'],
      ['Yozuvsiz xarita', 'faqat chegaralar berilgan, obyektlar o‘quvchi tomonidan tushiriladigan xarita.'],
      ['Harorat grafigi', 'oylik o‘rtacha haroratning yil davomida o‘zgarishi.'],
      ['Fasllar teskariligi', 'Shimoliy va Janubiy yarimsharda yoz va qish teskari oylarga to‘g‘ri keladi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: amaliy ish algoritmi',
    remember: 'Qohira va Vindxuk ikkalasi ham tropik cho‘l va chalacho‘llar zonasida joylashgan, lekin ularning eng issiq oylari yarim yilga farq qiladi.',
    infoTitle: 'Qohira va Vindxuk: oylik o‘rtacha harorat',
    tasks: [
      {
        id: '5.5-t1', n: 1, icon: '🧠', title: 'Qohira va Vindxuk', badge: 'Grafik tahlili', kind: 'mixed', maxScore: 3,
        instruction: 'Grafikdan foydalanib savollarga javob bering.',
        figure: 'temps55',
        table: { columns: ['Savol', 'Javob'], rows: [
          ['Qohirada eng issiq oylar qaysilar?', sel('hotC', ['dekabr–fevral', 'mart–may', 'iyul–avgust', 'oktabr–noyabr'])],
          ['Vindxukda eng issiq oylar qaysilar?', sel('hotW', ['noyabr–yanvar', 'mart–may', 'iyun–avgust', 'sentyabr–oktabr'])],
          ['Iyun–avgustda Vindxuk nega sovuq?', area('why')],
          ['Yillik harorat farqi qaysi shaharda katta?', sel('amp', ['Qohira', 'Vindxuk'])],
        ] },
      },
      {
        id: '5.5-t2', n: 2, icon: '🗺', title: 'Obyektni toping', badge: 'Xarita bilan ishlash', kind: 'mixed', maxScore: 16,
        instruction: 'Xaritadagi 1–8 raqamli obyektlarning turini va nomini yozing.',
        figure: 'objects55',
        table: { columns: ['№', 'Obyekt turi', 'Nomi'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('t' + i, OBJ_T), sel('n' + i, OBJ_N)]) },
        extra: [{ label: 'Bittasining geografik o‘rnini tavsiflang:', field: area('desc') }],
      },
      {
        id: '5.5-t3', n: 3, icon: '💡', title: 'Mening Afrika xaritam', badge: 'Yozuvsiz xarita', kind: 'open', maxScore: 10,
        instruction: 'Yozuvsiz xaritaga 5 ta daryo, 3 ta ko‘l, 3 ta tog‘ va 2 ta cho‘lni tushiring. Shartli belgilarni o‘zingiz o‘ylab toping. Pastdagi maydonda chizing yoki daftarda chizib, o‘qituvchiga ko‘rsating.',
        figure: 'drawpad',
        table: { columns: ['Shartli belgi', 'Ma’nosi', 'Qaysi obyektlar?'], rows: [
          [area('sR'), 'daryo', area('oR')], [area('sL'), 'ko‘l', area('oL')], [area('sM'), 'tog‘ / cho‘qqi', area('oM')], [area('sD'), 'cho‘l', area('oD')],
        ] },
      },
    ],
    crossword: XW5['5.5'],
    rebus: [{ e: '🐴', note: 'O = A' }, '+', { letter: 'LAS' }],
    research: { text: 'Afrikadan ekvatorga yaqin bitta va tropikka yaqin bitta poytaxtni tanlang. Ularning yanvar va iyul haroratini solishtiring.', link: { label: 'Shaharlar iqlimi ma’lumotlari (WMO)', url: 'https://worldweather.wmo.int/en/home.html' } },
    reflection: ['Obyekt turini aniqlayman', 'Grafikni o‘qiyman', 'Yozuvsiz xaritada ishlayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Uch tomondan suv bilan o‘ralgan quruqlik qanday ataladi?', options: ['yarimorol', 'orol', 'qo‘ltiq', 'bo‘g‘iz'] },
      { id: 'q2', type: 'single', q: 'Qaysi biri yarimorol?', options: ['Somali', 'Madagaskar', 'Gvineya', 'Namib'] },
      { id: 'q3', type: 'single', q: 'Vindxuk qaysi mamlakat poytaxti?', options: ['Namibiya', 'Misr', 'Kongo', 'Efiopiya'] },
      { id: 'q4', type: 'tf', q: 'Shimoliy va Janubiy yarimsharda yoz va qish teskari oylarga to‘g‘ri keladi.' },
      { id: 'q5', type: 'tf', q: 'Qohirada eng issiq oylar — dekabr va yanvar.' },
      { id: 'q6', type: 'match', q: 'Obyekt va uning turini moslashtiring.', left: ['Madagaskar', 'Somali', 'Gvineya', 'Namib'], right: ['orol', 'yarimorol', 'qo‘ltiq', 'cho‘l'] },
      { id: 'q7', type: 'order', q: 'Amaliy ish algoritmini tartiblang.', items: ['xaritani o‘qish', 'obyektni topish', 'diagrammani tahlil qilish', 'xulosa chiqarish'] },
      { id: 'q8', type: 'short', q: 'Qohira qaysi daryo bo‘yida joylashgan? (bir so‘z)' },
    ],
  },
];
