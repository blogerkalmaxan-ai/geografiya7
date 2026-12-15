import type { Topic, Field } from './types';
import { XW5 } from './xw5';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });
const num = (id: string, unit?: string): Field => ({ id, type: 'number', unit });

const NA_PTS = ['Myorchison burni', 'Maryato burni', 'Uels shahzodasi burni', 'Sent-Charlz burni', 'Denali', 'Ajal vodiysi', 'Katta Kanyon', 'Appalachi tog‘lari (Mitchell)', 'Buyuk tekisliklar', 'Grenlandiya oroli'];
const MTN_W = ['Kordilyera', 'And'];
const TOP = ['Denali (≈ 6 190 m)', 'Akonkagua (6 961 m)'];
const PLAIN = ['Buyuk va Markaziy tekisliklar, Missisipi pasttekisligi', 'Amazoniya, Orinoko, La-Plata pasttekisliklari'];
const EAST = ['Appalachi tog‘lari', 'Braziliya va Gviana yassitog‘liklari'];
const NA_ZONES = ['Arktika', 'subarktika', 'mo‘tadil kontinental', 'mo‘tadil dengiz', 'subtropik', 'tropik'];
const TRANSECT = ['Tinch okean bo‘yi o‘rmonlari', 'Kordilyera balandlik mintaqalari', 'cho‘l va chalacho‘l', 'preriya', 'o‘rmon-dasht', 'keng bargli o‘rmonlar', 'Appalachi tog‘lari'];
const YN = ['Ha', 'Yo‘q'];
const PARKS = ['Yelloustoun', 'Katta Kanyon', 'Yosemit', 'Vud-Buffalo', 'Mamont g‘ori', 'Denali'];
const SEAS = ['Barens dengizi', 'Kara dengizi', 'Laptevlar dengizi', 'Sharqiy Sibir dengizi', 'Chukotka dengizi', 'Bofort dengizi', 'Grenlandiya dengizi'];
const SHORE = ['Yevrosiyo', 'Shimoliy Amerika', 'Yevrosiyo va Shimoliy Amerika orasida', 'Grenlandiya va Skandinaviya orasida'];

export const TOPICS5E: Topic[] = [
  /* ───────────── 5.26 ───────────── */
  {
    id: '5.26', chapter: 5, bookPage: 184,
    title: 'Geografik o‘rni, o‘rganilishi, geologik tuzilishi, foydali qazilmalari, relyefi',
    textbook: 'Darslik: 120–123-betlar',
    badge: 'Katta Kanyon — chuqurligi 1,8 km gacha',
    essence: 'Shimoliy Amerika — kattaligi bo‘yicha uchinchi materik (24,2 mln km²). U shimolda qutbiy kengliklargacha kirib borgan, qirg‘oqlari juda parchalangan. Relyefida g‘arbda yosh Kordilyera tog‘lari, markazda keng tekisliklar, sharqda qadimgi Appalachi tog‘lari bor.',
    concepts: [
      ['Geografik o‘rni', 'Shimoliy va G‘arbiy yarimsharda; uch okean yuvadi; Panama bo‘yni orqali Janubiy Amerika bilan tutashgan.'],
      ['Bering bo‘g‘izi', 'Shimoliy Amerikani Yevrosiyodan ajratib turadi.'],
      ['Normanlar', 'X asr oxirida Grenlandiya va materikning shimoli-sharqiga kelgan birinchi yevropaliklar.'],
      ['Kashfiyotchilar', 'J. Kabot (Nyufaundlend, Labrador), G. Gudzon, A. Makenzi, V. Bering va A. Chirikov (Alyaska).'],
      ['Lavraziya', 'Shimoliy Amerika va Yevrosiyo tarkibida bo‘lgan qadimgi shimoliy quruqlik.'],
      ['Kordilyera', 'g‘arbdagi yosh tog‘ tizimi; eng baland nuqtasi — Denali (≈ 6 190 m).'],
      ['Appalachi', 'sharqdagi qadimgi, yemirilgan tog‘lar; Mitchell — 2 037 m.'],
      ['Ajal vodiysi', 'materikning eng past nuqtasi — −86 m; eng issiq va quruq joy.'],
      ['Katta Kanyon', 'Kolorado daryosi o‘yib hosil qilgan ulkan dara; uzunligi 446 km.'],
    ],
    ideaTitle: 'Asosiy g‘oya: rekordlar materigi',
    remember: 'Alyaska 1867-yilda AQSHga sotilgan. U yerdagi Denali cho‘qqisi 2015-yilgacha Mak-Kinli deb atalgan.',
    infoTitle: 'Shimoliy Amerika relyefi',
    tasks: [
      {
        id: '5.26-t1', n: 1, icon: '🧠', title: 'Ikki Amerika relyefi', badge: 'Taqqoslash', kind: 'mixed', maxScore: 8,
        instruction: 'Shimoliy va Janubiy Amerika relyefini taqqoslang.',
        table: { columns: ['Belgi', 'Shimoliy Amerika', 'Janubiy Amerika'], rows: [
          ['G‘arbdagi tog‘lar', sel('wN', MTN_W), sel('wS', MTN_W)],
          ['Eng baland nuqta', sel('hN', TOP), sel('hS', TOP)],
          ['Markazdagi tekisliklar', sel('pN', PLAIN), sel('pS', PLAIN)],
          ['Sharqdagi tog‘lik', sel('eN', EAST), sel('eS', EAST)],
        ] },
        extra: [{ label: 'O‘xshashlik sababi:', field: area('why') }],
      },
      {
        id: '5.26-t2', n: 2, icon: '🗺', title: 'Chekka nuqtalar va relyef', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 10,
        instruction: 'A, B, D, E — chekka nuqtalar, 1–6 — relyef obyektlari. Ularni aniqlang.',
        figure: 'namerica526',
        table: { columns: ['Belgi', 'Nomi'], rows: ['A', 'B', 'D', 'E', '1', '2', '3', '4', '5', '6'].map((l) => [l, sel('p' + l, NA_PTS)]) },
      },
      {
        id: '5.26-t3', n: 3, icon: '💡', title: 'Katta Kanyon qanday paydo bo‘lgan?', badge: 'Muammoli savol', kind: 'open', maxScore: 3,
        instruction: 'Katta Kanyon devorlarida qatlam-qatlam jinslar ko‘rinadi. U qanday hosil bo‘lganini va qatlamlar nimani «gapirib berishi»ni tushuntiring.',
        table: { columns: ['Savol', 'Javobim'], rows: [['Kanyon qanday hosil bo‘lgan?', area('how')], ['Qatlamlar nimani «gapirib beradi»?', area('layers')]] },
      },
    ],
    crossword: XW5['5.26'],
    rebus: [{ letter: 'KAN' }, '+', { e: '🌰', post: 3 }],
    research: { text: 'Mamont g‘ori qayerda joylashgan va uning o‘rganilgan uzunligi qancha? U qanday jinslarda hosil bo‘lgan?', link: { label: 'AQSH milliy bog‘lari xizmati — Mamont g‘ori', url: 'https://www.nps.gov/maca/' } },
    reflection: ['Materik o‘rnini tavsiflayman', 'Relyefning uch qismini bilaman', 'Ikki Amerikani taqqoslayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Shimoliy Amerikaning maydoni qancha?', options: ['24,2 mln km²', '17,8 mln km²', '30,3 mln km²', '14 mln km²'] },
      { id: 'q2', type: 'single', q: 'Shimoliy Amerikaning eng baland nuqtasi qaysi?', options: ['Denali (≈ 6 190 m)', 'Mitchell (2 037 m)', 'Akonkagua (6 961 m)', 'Kilimanjaro (5 895 m)'] },
      { id: 'q3', type: 'single', q: 'Shimoliy Amerikani Yevrosiyodan qaysi bo‘g‘iz ajratib turadi?', options: ['Bering bo‘g‘izi', 'Magellan bo‘g‘izi', 'Gibraltar bo‘g‘izi', 'Drake bo‘g‘izi'] },
      { id: 'q4', type: 'tf', q: 'Ajal vodiysi — materikning eng past nuqtasi (−86 m).' },
      { id: 'q5', type: 'tf', q: 'Appalachi — g‘arbdagi yosh tog‘ tizimi.' },
      { id: 'q6', type: 'match', q: 'Atama va tavsifni moslashtiring.', left: ['Lavraziya', 'Kordilyera', 'Katta Kanyon', 'Normanlar'], right: ['qadimgi shimoliy quruqlik', 'g‘arbdagi yosh tog‘ tizimi', 'Kolorado o‘ygan dara', 'X asrda kelgan birinchi yevropaliklar'] },
      { id: 'q7', type: 'order', q: 'Relyefni g‘arbdan sharqqa tartiblang.', items: ['Kordilyera', 'Buyuk tekisliklar', 'Missisipi pasttekisligi', 'Appalachi tog‘lari'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Alyaska AQSHga qaysi yilda sotilgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.27 ───────────── */
  {
    id: '5.27', chapter: 5, bookPage: 188,
    title: 'Shimoliy Amerika iqlimi va ichki suvlari',
    textbook: 'Darslik: 124–128-betlar',
    badge: 'Niagara sharsharasi — Buyuk ko‘llar orasida',
    essence: 'Shimoliy Amerika shimoldan janubga katta masofaga cho‘zilgani uchun ekvatorialdan boshqa barcha iqlim mintaqalarida joylashgan. Kordilyera g‘arbdan keladigan nam havoni to‘sadi, shimoldan esa sovuq Arktika havosi to‘siqsiz Meksika qo‘ltig‘igacha kirib keladi. Materikda sersuv daryolar va ko‘llar ko‘p.',
    concepts: [
      ['Iqlim omillari', 'geografik o‘rni, relyef, havo massalari, okean shamollari va oqimlari.'],
      ['Arktika mintaqasi', 'shimoliy sohillar va orollar; yil bo‘yi sovuq, yozda +5 °C gacha.'],
      ['Mo‘tadil mintaqa', '60° va 40° sh.k. orasida; g‘arbda dengiz, ichkarida kontinental iqlim.'],
      ['Dovul va tornado', 'tekislikda Arktika va tropik havo to‘qnashuvidan hosil bo‘ladigan kuchli shamollar.'],
      ['Missisipi', 'hindular tilida «katta daryo»; Meksika qo‘ltig‘iga quyiladi, deltasi o‘sib boradi.'],
      ['Missuri', '«loyqa daryo» — Missisipining eng katta irmog‘i.'],
      ['Estuariy', 'daryoning suv bosgan keng quyi qismi (Avliyo Lavrentiy daryosi).'],
      ['Buyuk ko‘llar', 'Yuqori, Michigan, Guron, Eri, Ontario; chuchuk suvning ulkan zaxirasi.'],
      ['Niagara sharsharasi', 'Eri va Ontario ko‘llari orasida; ohaktoshni yemirib, asta orqaga chekinmoqda.'],
    ],
    ideaTitle: 'Asosiy g‘oya: havo massalari to‘siqsiz',
    remember: 'Buyuk ko‘llarda Yer yuzidagi ko‘l va daryolardagi chuchuk suvning beshdan bir qismiga yaqini to‘plangan.',
    infoTitle: 'Shimoliy Amerikaning yirik daryolari',
    tasks: [
      {
        id: '5.27-t1', n: 1, icon: '🧠', title: 'Nega tekisliklarda tornado ko‘p?', badge: 'Sabab va oqibat', kind: 'open', maxScore: 3,
        instruction: 'Shimoliy Amerika tekisliklarida tornado va dovullar tez-tez bo‘ladi. Sabablar zanjirini to‘ldiring.',
        table: { columns: ['Qadam', 'Nima sodir bo‘ladi?'], rows: [['1', 'Materikda kenglik bo‘ylab cho‘zilgan tog‘lar yo‘q →'], ['2', area('s2')], ['3', area('s3')]] },
        extra: [{ label: 'O‘zbekistonda nega bunday kuchli tornadolar kam?', field: area('uz') }],
      },
      {
        id: '5.27-t2', n: 2, icon: '🗺', title: 'To‘rt shahar iqlimi', badge: 'Diagramma va xarita', kind: 'auto', maxScore: 8,
        instruction: 'Iqlim diagrammalarini xaritadagi shaharlarga moslang va iqlim mintaqasini yozing.',
        figure: 'climate527',
        table: { columns: ['Diagramma', 'Shahar (№)', 'Iqlim mintaqasi'], rows: ['a', 'b', 'd', 'e'].map((l) => [l, sel('c' + l, ['1', '2', '3', '4']), sel('z' + l, NA_ZONES)]) },
      },
      {
        id: '5.27-t3', n: 3, icon: '💡', title: 'Niagara qayerga «ketyapti»?', badge: 'Bashorat', kind: 'open', maxScore: 3,
        instruction: 'Niagara sharsharasi ohaktoshni yemirib, Eri ko‘li tomon asta chekinmoqda. Minglab yillardan keyin nima bo‘lishi mumkin? Taxminingizni yozing.',
        table: { columns: ['', 'Mening taxminim'], rows: [['Sharshara bilan nima bo‘ladi?', area('fall')], ['Eri ko‘li bilan nima bo‘ladi?', area('lake')], ['Inson nima qila oladi?', area('people')]] },
      },
    ],
    crossword: XW5['5.27'],
    rebus: [{ e: '📦' }, '+', { letter: 'ON' }],
    research: { text: 'Buyuk ko‘llarning har birining maydoni va chuqurligini toping. Eng chuqur ko‘l qaysi?', link: { label: 'AQSH atrof-muhit agentligi — Buyuk ko‘llar', url: 'https://www.epa.gov/greatlakes' } },
    reflection: ['Iqlim omillarini bilaman', 'Diagrammani shaharga moslayman', 'Yirik daryo va ko‘llarni aytaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Shimoliy Amerika qaysi iqlim mintaqasida joylashmagan?', options: ['ekvatorial', 'tropik', 'mo‘tadil', 'Arktika'] },
      { id: 'q2', type: 'single', q: '«Katta daryo» ma’nosini bildiruvchi daryo qaysi?', options: ['Missisipi', 'Missuri', 'Kolorado', 'Yukon'] },
      { id: 'q3', type: 'multi', q: 'Buyuk ko‘llarni belgilang.', options: ['Yuqori', 'Michigan', 'Eri', 'Ontario', 'Titikaka'] },
      { id: 'q4', type: 'tf', q: 'Niagara sharsharasi Eri va Ontario ko‘llari orasida joylashgan.' },
      { id: 'q5', type: 'tf', q: 'Kordilyera shimoldan keladigan Arktika havosini to‘sib qoladi.' },
      { id: 'q6', type: 'match', q: 'Atama va tavsifni moslashtiring.', left: ['Missuri', 'Estuariy', 'Tornado', 'Buyuk ko‘llar'], right: ['«loyqa daryo»', 'daryoning suv bosgan keng quyi qismi', 'havo massalari to‘qnashuvidan hosil bo‘ladigan uyurma', 'chuchuk suvning ulkan zaxirasi'] },
      { id: 'q7', type: 'order', q: 'Daryolarni uzunligi kamayib borishi tartibida joylang.', items: ['Missisipi (Missuri bilan)', 'Makenzi', 'Yukon', 'Avliyo Lavrentiy', 'Kolorado'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Missisipi (Missuri bilan) uzunligi necha km? (faqat son)' },
    ],
  },

  /* ───────────── 5.28 ───────────── */
  {
    id: '5.28', chapter: 5, bookPage: 192,
    title: 'Shimoliy Amerikaning tabiat zonalari va balandlik mintaqalari',
    textbook: 'Darslik: 129–131-betlar',
    badge: 'Tayga va preriyalar',
    essence: 'Shimoliy Amerikada tabiat zonalari shimolda kenglik bo‘ylab, markaz va janubda esa deyarli meridian bo‘ylab — g‘arbdan sharqqa almashinadi. Bunga Kordilyera tog‘lari va iqlim sabab bo‘lgan. Tog‘larda balandlik mintaqalari bor.',
    concepts: [
      ['Arktika cho‘llari', 'Grenlandiya va Kanada-Arktika arxipelagi; oq ayiq, morj, qo‘yho‘kiz.'],
      ['Tundra', 'ko‘p yillik muzloq, mox va lishayniklar; karibu, oq tulki (pesets).'],
      ['Tayga', 'igna bargli o‘rmonlar: qora va oq qarag‘ay, balzam pixtasi; los, Kanada silovsini.'],
      ['Sekvoyya', 'Tinch okean bo‘yidagi bahaybat daraxt; balandligi 100 m dan oshadi.'],
      ['Aralash va keng bargli o‘rmonlar', 'eman, buk, zarang, magnoliya, Amerika yong‘og‘i.'],
      ['Preriya', 'Shimoliy Amerika dashtlari; qora tuproq, bizon o‘ti; bizon, koyot.'],
      ['Cho‘llar', 'kaktus (4–9 m), yukka, shuvoq; qalqondor, sudralib yuruvchilar.'],
      ['Meridional almashinuv', 'markazda zonalar g‘arbdan sharqqa — yog‘in o‘zgarishi bo‘ylab almashadi.'],
      ['Balandlik mintaqalari', 'Kordilyera va Appalachida; tog‘ qo‘yi, grizli, puma.'],
    ],
    ideaTitle: 'Asosiy g‘oya: zonalar va hayvonlar',
    remember: 'Kaliforniyadagi ba’zi sekvoyyalarning yoshi 3 000 yildan oshadi — ular Yerdagi eng qari tirik organizmlardan.',
    infoTitle: '40° sh.k. bo‘ylab tabiat zonalari',
    tasks: [
      {
        id: '5.28-t1', n: 1, icon: '🧠', title: 'Nega zonalar meridian bo‘ylab almashadi?', badge: 'Sabablar', kind: 'open', maxScore: 3,
        instruction: 'Afrikada zonalar kenglik bo‘ylab (shimoldan janubga) almashadi, Shimoliy Amerika markazida esa g‘arbdan sharqqa. Sababini tushuntiring.',
        table: { columns: ['№', 'Sabab'], rows: [['1', area('r1')], ['2', area('r2')]] },
        extra: [{ label: 'Shimoliy Amerikaning qaysi qismida zonalar kenglik bo‘ylab almashadi?', field: area('lat') }],
      },
      {
        id: '5.28-t2', n: 2, icon: '🗺', title: '40° sh.k. bo‘ylab sayohat', badge: 'Sxemani to‘ldirish', kind: 'mixed', maxScore: 7,
        instruction: 'Sxemadagi 1–7 raqamli zonalarni g‘arbdan sharqqa tomon aniqlang va har biriga bitta xos o‘simlik yoki hayvon yozing.',
        figure: 'transect528',
        table: { columns: ['№', 'Zona', 'Xos jonzot'], rows: [1, 2, 3, 4, 5, 6, 7].map((i) => [String(i), sel('z' + i, TRANSECT), area('c' + i)]) },
      },
      {
        id: '5.28-t3', n: 3, icon: '💡', title: 'Bizonning hikoyasi', badge: 'Ijodiy topshiriq', kind: 'open', maxScore: 5,
        instruction: 'Bir paytlar preriyalarda millionlab bizonlar yashagan. Bizon nomidan uning yashash joyi va boshiga tushgan voqealar haqida hikoya yozing.',
        table: { columns: ['Savol', 'Hikoyam'], rows: [['Qayerda yashayman?', area('zone')], ['Nima yeyman?', area('food')], ['Boshimga nima tushdi?', area('story')], ['Hozir qayerda yashayman?', area('now')]] },
      },
    ],
    crossword: XW5['5.28'],
    rebus: [{ letter: 'BIZ' }, '+', { e: '🔟', note: 'O‘ = O' }],
    research: { text: 'Dunyodagi eng baland va eng katta sekvoyyalarning nomi, balandligi va yoshini toping.', link: { label: 'AQSH milliy bog‘lari — Sekvoyya', url: 'https://www.nps.gov/seki/' } },
    reflection: ['Zonalarni sanayman', 'Meridional almashinuvni tushuntiraman', 'Xos jonzotlarni bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Shimoliy Amerika dashtlari qanday ataladi?', options: ['preriya', 'pampa', 'savanna', 'selva'] },
      { id: 'q2', type: 'single', q: 'Balandligi 100 m dan oshadigan bahaybat daraxt qaysi?', options: ['sekvoyya', 'zarang', 'magnoliya', 'yukka'] },
      { id: 'q3', type: 'multi', q: 'Tayga jonzotlarini belgilang.', options: ['los', 'Kanada silovsini', 'qora qarag‘ay', 'bizon', 'qalqondor'] },
      { id: 'q4', type: 'tf', q: 'Shimoliy Amerika markazida zonalar g‘arbdan sharqqa almashadi.' },
      { id: 'q5', type: 'tf', q: 'Tundrada keng bargli o‘rmonlar o‘sadi.' },
      { id: 'q6', type: 'match', q: 'Zona va unga xos jonzotni moslashtiring.', left: ['Arktika cho‘llari', 'Tundra', 'Preriya', 'Cho‘l'], right: ['oq ayiq', 'karibu', 'bizon', 'kaktus'] },
      { id: 'q7', type: 'order', q: 'Zonalarni shimoldan janubga tartiblang.', items: ['Arktika cho‘llari', 'tundra', 'tayga', 'aralash va keng bargli o‘rmonlar'] },
      { id: 'q8', type: 'short', q: 'Kanada bayrog‘idagi barg qaysi daraxtniki? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.29 ───────────── */
  {
    id: '5.29', chapter: 5, bookPage: 196,
    title: 'Amaliy mashg‘ulot',
    textbook: 'Darslik: 132–133-betlar',
    badge: 'Amaliy mashg‘ulot: Shimoliy Amerika',
    essence: 'Bu amaliy mashg‘ulotda Shimoliy Amerika bo‘ylab xayoliy parvoz qilasiz, xarita va globusdagi farqlarni aniqlaysiz va ikki Amerikani taqqoslaysiz.',
    concepts: [
      ['Xarita buzilishi', 'sharsimon Yer yuzasini tekislikda tasvirlashda maydon yoki shakl buziladi.'],
      ['Merkator proyeksiyasi', 'qutbga tomon maydonlarni kattalashtirib ko‘rsatadi.'],
      ['Grenlandiya', 'haqiqiy maydoni 2,2 mln km² — Afrikadan 14 marta kichik.'],
      ['Globus', 'Yerning eng aniq kichraytirilgan modeli: shakl va maydon buzilmaydi.'],
      ['Chekka nuqtalar', 'Myorchison (shimol) va Maryato (janub) burunlari.'],
    ],
    ideaTitle: 'Asosiy g‘oya: amaliy ish algoritmi',
    remember: 'Ko‘p xaritalarda Grenlandiya Afrika bilan deyarli teng ko‘rinadi, aslida Afrika undan 14 marta katta.',
    infoTitle: 'Ko‘pgina xaritalarda Grenlandiya Afrikaga teng ko‘rinadi. Aslida-chi?',
    tasks: [
      {
        id: '5.29-t1', n: 1, icon: '🧠', title: 'Xarita va globus', badge: 'To‘g‘ri javobni tanlash', kind: 'mixed', maxScore: 4,
        instruction: 'Qaysi fikrlar to‘g‘ri? Belgilang va asoslang.',
        table: { columns: ['Harf', 'Fikr', 'To‘g‘rimi?', 'Asos'], rows: [
          ['A', 'Materikning maydoni va shakli globus va xaritada bir xil tasvirlanadi.', sel('fA', YN), area('wA')],
          ['B', 'Xaritada materikning janubiy qismlarida xatolik ko‘p.', sel('fB', YN), area('wB')],
          ['D', 'Xatoliklar qutbga tomon ortadi: Grenlandiya xaritada ancha katta ko‘rinadi.', sel('fD', YN), area('wD')],
          ['E', 'Globusda materikning haqiqiy shakli va o‘lchami aniqroq.', sel('fE', YN), area('wE')],
        ] },
      },
      {
        id: '5.29-t2', n: 2, icon: '🗺', title: 'Shimoldan janubga parvoz', badge: 'Xayoliy parvoz', kind: 'mixed', maxScore: 1,
        instruction: 'A va B chekka nuqtalar orasida samolyotda uchyapsiz. Qaysi obyektlar ustidan uchasiz? Masofani hisoblang.',
        figure: 'flight529',
        extra: [
          { label: 'Ustidan uchadigan obyektlar (kamida 5 ta):', field: area('objects') },
          { label: 'Masofa: (72 − 7) × 111 ≈ … km', field: num('dist', 'km') },
        ],
        note: 'Atlasga qarab natija biroz farq qilishi mumkin: masofada ±300 km farq to‘g‘ri hisoblanadi.',
      },
      {
        id: '5.29-t3', n: 3, icon: '💡', title: 'Ikki Amerika', badge: 'Taqqoslash jadvali', kind: 'open', maxScore: 5,
        instruction: 'Shimoliy va Janubiy Amerikani rejaga ko‘ra taqqoslang.',
        table: { columns: ['Reja', 'Shimoliy Amerika', 'Janubiy Amerika'], rows: [
          ['Maydoni', area('aN'), area('aS')],
          ['Iqlim mintaqalari', area('cN'), area('cS')],
          ['Eng uzun daryosi', area('rN'), area('rS')],
          ['Eng katta ko‘li', area('lN'), area('lS')],
          ['Xos hayvon', area('fN'), area('fS')],
        ] },
      },
    ],
    crossword: XW5['5.29'],
    rebus: [{ letter: 'GLO' }, '+', { e: '🚌', pre: 4 }],
    research: { text: '«The True Size» saytida Grenlandiyani ekvatorga «suring». U qanday kichrayadi? Natijani yozing.', link: { label: 'The True Size — haqiqiy o‘lchamlar', url: 'https://www.thetruesize.com/' } },
    reflection: ['Xarita buzilishini tushuntiraman', 'Parvoz yo‘lidagi obyektlarni aytaman', 'Ikki Amerikani taqqoslayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Shimoliy Amerikaning shimoliy chekka nuqtasi qaysi?', options: ['Myorchison burni', 'Maryato burni', 'Uels shahzodasi burni', 'Sent-Charlz burni'] },
      { id: 'q2', type: 'single', q: 'Grenlandiyaning haqiqiy maydoni qancha?', options: ['2,2 mln km²', '7,7 mln km²', '17,8 mln km²', '30,3 mln km²'] },
      { id: 'q3', type: 'single', q: 'Qutbga tomon maydonlarni kattalashtirib ko‘rsatadigan proyeksiya muallifi kim?', options: ['Merkator', 'Magellan', 'Kolumb', 'Gumbolt'] },
      { id: 'q4', type: 'tf', q: 'Globusda materikning shakli va maydoni buzilmaydi.' },
      { id: 'q5', type: 'tf', q: 'Merkator xaritasida xatolik qutbdan ekvatorga tomon ortadi.' },
      { id: 'q6', type: 'match', q: 'Chekka nuqta va uning o‘rnini moslashtiring.', left: ['Myorchison', 'Maryato', 'Uels shahzodasi', 'Sent-Charlz'], right: ['shimol', 'janub', 'g‘arb', 'sharq'] },
      { id: 'q7', type: 'order', q: 'Maydoni kamayib borishi tartibida joylang.', items: ['Afrika', 'Janubiy Amerika', 'Avstraliya', 'Grenlandiya'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Afrika Grenlandiyadan necha marta katta? (faqat son)' },
    ],
  },

  /* ───────────── 5.30 ───────────── */
  {
    id: '5.30', chapter: 5, bookPage: 199,
    title: 'Tabiiy geografik o‘lkalari va aholisining tabiatga ta’siri',
    textbook: 'Darslik: 134–137-betlar',
    badge: 'Yelloustoun — dunyodagi birinchi milliy bog‘',
    essence: 'Shimoliy Amerika to‘rtta yirik tabiiy geografik o‘lkaga bo‘linadi: Arktika orollari, Sharq, Kordilyera va Markaziy Amerika. Aholi materikka turli davrlarda kelgan; u asosan janub va sharqda zich joylashgan. Tabiatni asrash uchun ko‘plab milliy bog‘lar tashkil etilgan.',
    concepts: [
      ['Arktika orollari', 'Grenlandiya va Kanada-Arktika arxipelagi; tabiati juda qattiq.'],
      ['Sharq', 'tekisliklar o‘lkasi: zonalar yaqqol aks etadi; Lavrentiy qirlari, Appalachi.'],
      ['Kordilyera', 'Alyaska, Kanada va AQSH Kordilyerasi, Katta Havza, Kolorado platosi.'],
      ['Markaziy Amerika', 'Yukatan yarimoroli, Markaziy Amerika bo‘yni, Kuba, Gaiti, Yamayka; tropik iqlim.'],
      ['Tub aholi', 'hindular, eskimoslar (inuitlar) va aleutlar; Yevrosiyodan Bering bo‘g‘izi orqali kelgan.'],
      ['Tillar', 'ingliz (AQSH, Kanada), fransuz (Kvebek), ispan (Meksika va Markaziy Amerika).'],
      ['Aholi joylashuvi', 'janub va sharqda zich; tundra, tayga va quruq tog‘larda siyrak.'],
      ['Yelloustoun', '1872-yilda tashkil etilgan dunyodagi birinchi milliy bog‘; geyzerlar.'],
      ['Antropogen landshaft', 'haydalgan preriyalar, shaharlar, suv omborlari.'],
    ],
    ideaTitle: 'Asosiy g‘oya: to‘rtta o‘lka',
    remember: 'Yelloustoun milliy bog‘ida dunyodagi geyzerlarning yarmidan ko‘pi joylashgan.',
    infoTitle: 'Inson va Shimoliy Amerika tabiati',
    tasks: [
      {
        id: '5.30-t1', n: 1, icon: '🧠', title: 'Nega Alyaskada zilzila ko‘p?', badge: 'Sabab va oqibat', kind: 'open', maxScore: 3,
        instruction: 'Alyaska yarimoroli va Aleut orollarida kuchli zilzilalar bo‘lib, vulqonlar otilib turadi. Sababini tushuntiring.',
        table: { columns: ['', 'Javobim'], rows: [['Sababi', area('why')]] },
        extra: [{ label: 'Yana qaysi materiklarda shunday mintaqalar bor?', field: area('other') }],
      },
      {
        id: '5.30-t2', n: 2, icon: '🗺', title: 'Milliy bog‘lar xaritada', badge: 'Xarita bilan ishlash', kind: 'mixed', maxScore: 6,
        instruction: 'Xaritadagi harflar bilan belgilangan milliy bog‘larni aniqlang va nimasi bilan mashhurligini yozing.',
        figure: 'parks530',
        table: { columns: ['Harf', 'Nomi', 'Nimasi bilan mashhur?'], rows: ['A', 'B', 'D', 'E', 'F', 'G'].map((l) => [l, sel('n' + l, PARKS), area('w' + l)]) },
      },
      {
        id: '5.30-t3', n: 3, icon: '💡', title: 'Aholi qayerda yashaydi?', badge: 'Munozara', kind: 'open', maxScore: 4,
        instruction: 'Shimoliy Amerikaning qaysi qismida aholi zich, qayerida siyrak? 2 tadan sabab yozing.',
        table: { columns: ['', 'Hudud', 'Sabablari'], rows: [['Zich', area('dPlace'), area('dWhy')], ['Siyrak', area('sPlace'), area('sWhy')]] },
        extra: [{ label: 'Mening xulosam:', field: area('concl') }],
      },
    ],
    crossword: XW5['5.30'],
    rebus: [{ letter: 'GEY' }, '+', { e: '🌍', note: 'Y = Z' }],
    research: { text: 'Yelloustoundagi «Old Faithful» geyzeri qancha vaqtda bir otiladi? Geyzerlar qanday hosil bo‘ladi?', link: { label: 'AQSH milliy bog‘lari — Yelloustoun', url: 'https://www.nps.gov/yell/' } },
    reflection: ['To‘rt o‘lkani bilaman', 'Aholi joylashuvini tushuntiraman', 'Milliy bog‘larni ko‘rsataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Dunyodagi birinchi milliy bog‘ qaysi?', options: ['Yelloustoun', 'Yosemit', 'Katta Kanyon', 'Denali'] },
      { id: 'q2', type: 'single', q: 'Tub aholi Shimoliy Amerikaga qayerdan kelgan?', options: ['Yevrosiyodan Bering bo‘g‘izi orqali', 'Afrikadan Atlantika orqali', 'Avstraliyadan Tinch okean orqali', 'Janubiy Amerikadan'] },
      { id: 'q3', type: 'multi', q: 'Markaziy Amerika o‘lkasiga kiradigan hududlarni belgilang.', options: ['Yukatan yarimoroli', 'Kuba', 'Yamayka', 'Grenlandiya'] },
      { id: 'q4', type: 'tf', q: 'Kvebekda aholi fransuz tilida so‘zlashadi.' },
      { id: 'q5', type: 'tf', q: 'Aholi asosan tundra va taygada zich joylashgan.' },
      { id: 'q6', type: 'match', q: 'Milliy bog‘ va uning o‘ziga xosligini moslashtiring.', left: ['Yelloustoun', 'Yosemit', 'Mamont g‘ori', 'Vud-Buffalo'], right: ['geyzerlar', 'granit qoyalar va sharsharalar', 'dunyodagi eng uzun g‘or', 'eng katta milliy bog‘, o‘rmon bizonlari'] },
      { id: 'q7', type: 'single', q: 'Meksikada qaysi til davlat tili?', options: ['ispan', 'ingliz', 'fransuz', 'portugal'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Yelloustoun milliy bog‘i qaysi yilda tashkil etilgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.31 ───────────── */
  {
    id: '5.31', chapter: 5, bookPage: 203,
    title: 'Shimoliy Muz okeani',
    textbook: 'Darslik: 138–140-betlar',
    badge: 'Shimoliy Muz okeani — eng kichik va eng sovuq',
    essence: 'Shimoliy Muz okeani — eng kichik, eng sayoz va eng sovuq okean. U Shimoliy qutb atrofida, Yevrosiyo va Shimoliy Amerika orasida joylashgan. Uning katta qismi muz bilan qoplangan, shelfi juda keng, tubida neft va gaz zaxiralari bor.',
    concepts: [
      ['Geografik o‘rni', 'Arktikaning markazida; Bering bo‘g‘izi orqali Tinch okean bilan, Atlantika bilan keng tutashgan.'],
      ['O‘rganilishi', 'Pifey «Qayrilgan dengiz» degan; F. Nansen, N. Nordenshyold, R. Amundsen ekspeditsiyalari.'],
      ['Shelf', 'okean maydonining katta qismi; kengligi 1 300–1 500 km gacha.'],
      ['Lomonosov tizmasi', 'okean tubini ikkiga ajratuvchi suvosti tizmasi.'],
      ['Botiqlar', 'Nansen, Amundsen, Makarov, Kanada botiqlari; eng chuqur joyi 5 527 m.'],
      ['Toroslar', 'qalashib ketgan muzlar uyumi.'],
      ['Sho‘rligi', 'yuzada ≈ 32 ‰; daryolar ko‘p chuchuk suv keltirgani uchun past.'],
      ['Atlantika iliq oqimi', 'Norvegiya oqimi tufayli Murmansk porti qishda muzlamaydi.'],
      ['Muzyorar', 'muzni yorib yuradigan kema; atom muzyorarlari kema qatnovi mavsumini uzaytiradi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: «eng»lar okeani',
    remember: 'Shimoliy qutbda qutbiy tun ham, qutbiy kun ham yarim yilga yaqin davom etadi: Quyosh yiliga faqat bir marta chiqadi va bir marta botadi.',
    infoTitle: 'Okean tubi relyefi',
    tasks: [
      {
        id: '5.31-t1', n: 1, icon: '🧠', title: 'Iqlim isisa…', badge: 'Sabab va oqibat', kind: 'open', maxScore: 4,
        instruction: 'Global iqlim isishi Shimoliy Muz okeani tabiatini qanday o‘zgartiradi? Ijobiy va salbiy oqibatlarini yozing.',
        table: { columns: ['Ijobiy (inson xo‘jaligi uchun)', 'Salbiy (tabiat uchun)'], rows: [[area('p1'), area('m1')], [area('p2'), area('m2')]] },
      },
      {
        id: '5.31-t2', n: 2, icon: '🗺', title: 'Shimoliy Muz okeani dengizlari', badge: 'Qutbiy xarita', kind: 'auto', maxScore: 15,
        instruction: 'Qutbiy xaritadagi 1–7 raqamli dengizlarni aniqlang. 8 bilan nima belgilangan?',
        figure: 'polar531',
        table: { columns: ['№', 'Dengiz', 'Qaysi materik qirg‘og‘ida?'], rows: [1, 2, 3, 4, 5, 6, 7].map((i) => [String(i), sel('s' + i, SEAS), sel('m' + i, SHORE)]) },
        extra: [{ label: '8 — bu:', field: sel('n8', ['Shimoliy qutb', 'Lomonosov tizmasi', 'Bering bo‘g‘izi', 'Grenlandiya oroli']) }],
      },
      {
        id: '5.31-t3', n: 3, icon: '💡', title: 'Muzlamaydigan port', badge: 'Muammoli savol', kind: 'open', maxScore: 3,
        instruction: 'Murmansk Shimoliy qutbiy doiradan shimolda joylashgan, lekin uning porti qishda muzlamaydi. Nega? Tushuntiring.',
        table: { columns: ['', 'Tushuntirishim'], rows: [['Murmansk qaysi dengiz qirg‘og‘ida?', area('sea')], ['Nega port muzlamaydi?', area('why')]] },
      },
    ],
    crossword: XW5['5.31'],
    rebus: [{ e: '🧊' }, '+', { letter: 'YORAR' }],
    research: { text: 'Yozda Arktika dengiz muzi maydoni 1980-yillarda va hozir qancha bo‘lganini toping. Xulosa chiqaring.', link: { label: 'NSIDC — Arktika muzi yangiliklari', url: 'https://nsidc.org/arcticseaicenews/' } },
    reflection: ['Okean xususiyatlarini bilaman', 'Dengizlarni xaritada ko‘rsataman', 'Iqlim isishi oqibatlarini tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Eng kichik va eng sovuq okean qaysi?', options: ['Shimoliy Muz okeani', 'Hind okeani', 'Atlantika okeani', 'Tinch okean'] },
      { id: 'q2', type: 'single', q: 'Okean tubini ikkiga ajratuvchi suvosti tizmasi qaysi?', options: ['Lomonosov tizmasi', 'Mendeleyev tizmasi', 'Gakkel tizmasi', 'O‘rta Atlantika tizmasi'] },
      { id: 'q3', type: 'multi', q: 'Shimoliy Muz okeanining «eng»larini belgilang.', options: ['eng kichik', 'eng sayoz', 'eng sovuq', 'eng sho‘r'] },
      { id: 'q4', type: 'tf', q: 'Murmansk porti iliq Norvegiya oqimi tufayli qishda muzlamaydi.' },
      { id: 'q5', type: 'tf', q: 'Shimoliy Muz okeanining shelfi juda tor.' },
      { id: 'q6', type: 'match', q: 'Atama va tavsifni moslashtiring.', left: ['Toroslar', 'Shelf', 'Muzyorar', 'Pifey'], right: ['qalashib ketgan muzlar uyumi', 'okeanning keng sayoz qismi', 'muzni yorib yuradigan kema', '«Qayrilgan dengiz» degan'] },
      { id: 'q7', type: 'order', q: 'Dengizlarni g‘arbdan sharqqa (Yevrosiyo qirg‘og‘i bo‘ylab) tartiblang.', items: ['Barens', 'Kara', 'Laptevlar', 'Sharqiy Sibir', 'Chukotka'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Okeanning eng chuqur joyi necha metr? (faqat son)' },
    ],
  },

  /* ───────────── 5.32 ───────────── */
  {
    id: '5.32', chapter: 5, bookPage: 207,
    title: 'Umumlashtiruvchi dars',
    textbook: 'Darslik: 141–142-betlar',
    badge: 'Takrorlash',
    essence: 'Bu darsda Shimoliy Amerika va Shimoliy Muz okeani bo‘yicha bilimlaringizni takrorlaysiz: geografik o‘rin, relyef, iqlim, ichki suvlar, tabiat zonalari, o‘lkalar va okean tabiati.',
    concepts: [
      ['Shimoliy Amerika', '24,2 mln km²; uchinchi materik; qirg‘oqlari juda parchalangan.'],
      ['Relyef', 'Kordilyera (Denali), tekisliklar, Appalachi; Ajal vodiysi −86 m.'],
      ['Iqlim', 'ekvatorialdan boshqa barcha mintaqalar; tornado va dovullar.'],
      ['Ichki suvlar', 'Missisipi–Missuri, Buyuk ko‘llar, Niagara.'],
      ['Tabiat zonalari', 'shimolda kenglik bo‘ylab, markazda g‘arbdan sharqqa almashadi.'],
      ['Shimoliy Muz okeani', 'eng kichik, sayoz, sovuq; keng shelf; Lomonosov tizmasi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: bob qismi xaritasi',
    remember: 'Shimoliy Amerika va Yevrosiyo yiliga taxminan 2–3 cm ga bir-biridan uzoqlashmoqda.',
    infoTitle: 'Iqlim diagrammasi',
    tasks: [
      {
        id: '5.32-t1', n: 1, icon: '🧠', title: 'To‘g‘ri fikrni toping', badge: 'Ha yoki yo‘q?', kind: 'mixed', maxScore: 4,
        instruction: 'Fikr to‘g‘ri bo‘lsa «Ha», noto‘g‘ri bo‘lsa «Yo‘q» tanlang va asoslang.',
        table: { columns: ['№', 'Fikr', 'Ha/Yo‘q', 'Asos'], rows: [
          ['1', 'Shimoliy Amerika qirg‘oqlarini to‘rtta okean yuvib turadi.', sel('f1', YN), area('w1')],
          ['2', 'Materikning sharqida zilzila va vulqonlar ko‘p.', sel('f2', YN), area('w2')],
          ['3', 'Tekisliklarda asosan cho‘kindi jinslar uchraydi.', sel('f3', YN), area('w3')],
          ['4', 'Shimoliy Amerika qutbga tomon uzoq cho‘zilgan.', sel('f4', YN), area('w4')],
        ] },
      },
      {
        id: '5.32-t2', n: 2, icon: '🗺', title: 'Buyuk ko‘llar yaqinidagi shahar', badge: 'Diagramma tahlili', kind: 'auto', maxScore: 5,
        instruction: 'Iqlim diagrammasini tahlil qiling.',
        figure: 'climate532',
        table: { columns: ['Savol', 'Javob'], rows: [
          ['Eng sovuq oy harorati', num('cold', '°C')],
          ['Eng issiq oy harorati', num('warm', '°C')],
          ['Yillik harorat farqi', num('diff', '°C')],
          ['Iqlim mintaqasi', sel('zone', ['Arktika', 'subarktika', 'mo‘tadil', 'subtropik', 'tropik'])],
          ['Yillik yog‘in (diagrammadan)', num('rain', 'mm')],
        ] },
        note: 'Diagrammadan o‘qilgan qiymatda ±1 °C (farqda ±2 °C), yog‘inda ±10 mm farq to‘g‘ri hisoblanadi.',
      },
      {
        id: '5.32-t3', n: 3, icon: '💡', title: 'Sinfdoshlarim uchun 4 ta savol', badge: 'Viktorina tuzish', kind: 'open', maxScore: 10,
        instruction: 'Shimoliy Amerika va Shimoliy Muz okeani bo‘yicha 4 ta qiziqarli savol tuzing va javobini yozing.',
        table: { columns: ['№', 'Savol', 'Javob'], rows: [1, 2, 3, 4].map((i) => [String(i), area('q' + i), area('a' + i)]) },
      },
    ],
    crossword: XW5['5.32'],
    rebus: [{ e: '🌙' }, '+', { letter: 'DRA' }],
    research: { text: 'Shimoliy dengiz yo‘li qayerdan qayerga o‘tadi? U Suvaysh kanali orqali o‘tadigan yo‘ldan qancha qisqa?', link: { label: 'Britannica — Shimoliy dengiz yo‘li', url: 'https://www.britannica.com/place/Northern-Sea-Route' } },
    reflection: ['Bob qismini takrorladim', 'Diagrammani tahlil qilaman', 'Savol tuza olaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Shimoliy Amerikaning eng katta oroli qaysi?', options: ['Grenlandiya', 'Kuba', 'Nyufaundlend', 'Gaiti'] },
      { id: 'q2', type: 'single', q: 'Shimoliy Amerika qirg‘oqlarini nechta okean yuvadi?', options: ['3 ta', '2 ta', '4 ta', '1 ta'] },
      { id: 'q3', type: 'multi', q: 'Shimoliy Amerikaga tegishli obyektlarni belgilang.', options: ['Denali', 'Missisipi', 'Niagara', 'Akonkagua'] },
      { id: 'q4', type: 'tf', q: 'Zilzila va vulqonlar asosan materikning g‘arbida, Kordilyerada bo‘ladi.' },
      { id: 'q5', type: 'tf', q: 'Shimoliy Amerika ekvatorial mintaqada ham joylashgan.' },
      { id: 'q6', type: 'match', q: 'Obyekt va tavsifni moslashtiring.', left: ['Denali', 'Ajal vodiysi', 'Lomonosov tizmasi', 'Niagara'], right: ['eng baland cho‘qqi', 'eng past nuqta (−86 m)', 'suvosti tizmasi', 'mashhur sharshara'] },
      { id: 'q7', type: 'order', q: 'Okeanlarni maydoni kamayib borishi tartibida joylang.', items: ['Tinch', 'Atlantika', 'Hind', 'Shimoliy Muz'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Diagrammadagi shaharda yillik harorat farqi necha °C? (faqat son)' },
    ],
  },
];
