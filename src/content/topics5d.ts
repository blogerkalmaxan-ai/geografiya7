import type { Topic, Field } from './types';
import { XW5 } from './xw5';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });
const num = (id: string, unit?: string): Field => ({ id, type: 'number', unit });

const ANT = ['Janubiy qutb', 'Vostok stansiyasi', 'Erebus vulqoni', 'Antarktida yarimoroli', 'Ross dengizi', 'Ueddell dengizi', 'Mirniy stansiyasi'];
const SA_PTS = ['Galinas burni', 'Froward burni', 'Parinyas burni', 'Kabu-Branku burni', 'Akonkagua', 'Titikaka ko‘li', 'Anxel sharsharasi', 'Atakama cho‘li', 'Braziliya yassitog‘ligi', 'Amazoniya pasttekisligi'];
const SA_ZONES = ['ekvatorial', 'subekvatorial', 'tropik', 'subtropik', 'mo‘tadil'];
const CAPES = ['Galinas', 'Froward', 'Parinyas', 'Kabu-Branku'];
const LAT = ['sh.k.', 'j.k.'];
const LON = ['sh.u.', 'g‘.u.'];
const ALT = ['nam ekvatorial o‘rmonlar (selva)', 'tog‘ nam o‘rmonlari', 'pakana o‘rmon va ekinzorlar', 'paramos', 'abadiy qor va muzliklar'];
const ALT_H = ['0–1 000 m', '1 000–2 000 m', '2 000–3 500 m', '3 500–4 500 m', '4 500 m dan yuqori'];
const SA_PARKS = ['Galapagos', 'Jau', 'Manu', 'Kanayma', 'Pantanal', 'Iguasu'];
const YN = ['Ha', 'Yo‘q'];

export const TOPICS5D: Topic[] = [
  /* ───────────── 5.19 ───────────── */
  {
    id: '5.19', chapter: 5, bookPage: 156,
    title: 'Geografik o‘rni, o‘rganilishi, geologik tuzilishi, foydali qazilmalari, relyefi',
    textbook: 'Darslik: 96–99-betlar',
    badge: 'Antarktida — eng sovuq, eng baland materik',
    essence: 'Antarktida — Janubiy qutb atrofidagi, deyarli butunlay muz bilan qoplangan materik. U eng sovuq, o‘rtacha balandligi bo‘yicha eng baland, doimiy aholisi yo‘q va hech bir davlatga tegishli bo‘lmagan materik. Uni 1820-yilda F. Bellinsgauzen va M. Lazarev kashf etgan.',
    concepts: [
      ['Antarktida nomi', '«anti» — qarama-qarshi: Arktikaga qarama-qarshi tomondagi materik.'],
      ['Antarktika', 'Antarktida, yaqin orollar va okeanlarning janubiy qismlaridan iborat qutbiy o‘lka.'],
      ['Kashf etilishi', '1820-yil — F. Bellinsgauzen va M. Lazarev, «Vostok» va «Mirniy» kemalari.'],
      ['Janubiy qutb', '1911-yil 14-dekabrda R. Amundsen, 1912-yil yanvarda R. Skott yetib borgan.'],
      ['Antarktida to‘g‘risidagi shartnoma', '1959-yil: materikdan faqat tinchlik va ilmiy maqsadlarda foydalaniladi.'],
      ['Muz qalqoni', 'yuzaning 99 % i; o‘rtacha qalinligi ≈ 2 km; muz ostidagi yerning ko‘p qismi dengiz sathidan past.'],
      ['Transantarktida tog‘lari', 'materikni Sharqiy va G‘arbiy Antarktidaga ajratadi.'],
      ['Nunatak', 'muz ichidan chiqib turgan tog‘ cho‘qqisi.'],
      ['Erebus', 'faol vulqon (3 794 m).'],
    ],
    ideaTitle: 'Asosiy g‘oya: yagona va o‘ziga xos materik',
    remember: 'Antarktidada toshko‘mir, temir, mis, oltin va boshqa qazilmalar topilgan, lekin shartnomaga ko‘ra ular qazib olinmaydi. Toshko‘mir qatlamlari bu yerda qachonlardir iliq iqlim va o‘rmonlar bo‘lganidan dalolat beradi.',
    infoTitle: 'Antarktida muz qalqoni',
    tasks: [
      {
        id: '5.19-t1', n: 1, icon: '🧠', title: 'Agar muz erisa…', badge: 'Sabab va oqibat', kind: 'open', maxScore: 4,
        instruction: 'Antarktida muzi erisa, nima bo‘ladi? Oqibatlarni yozing.',
        table: { columns: ['Soha', 'Oqibati'], rows: [['Dunyo okeani sathi', area('sea')], ['Qirg‘oqdagi shaharlar va orollar', area('cities')], ['Antarktida relyefi', area('relief')]] },
        extra: [{ label: 'Buning oldini olish uchun inson nima qila oladi?', field: area('prevent') }],
      },
      {
        id: '5.19-t2', n: 2, icon: '🗺', title: 'Antarktida xaritada', badge: 'Qutbiy xarita', kind: 'auto', maxScore: 7,
        instruction: 'Qutbiy xaritadagi 1–7 raqamli obyektlarni aniqlang.',
        figure: 'polar519',
        table: { columns: ['№', 'Obyekt'], rows: [1, 2, 3, 4, 5, 6, 7].map((i) => [String(i), sel('n' + i, ANT)]) },
      },
      {
        id: '5.19-t3', n: 3, icon: '💡', title: 'Antarktidada bir yil', badge: 'Mulohaza', kind: 'open', maxScore: 3,
        instruction: 'Sizga Antarktida stansiyasida bir yil ishlash taklif qilindi. Rozi bo‘lasizmi? Ijobiy va salbiy jihatlarini yozing.',
        table: { columns: ['Ijobiy', 'Salbiy'], rows: [[area('p1'), area('m1')], [area('p2'), area('m2')]] },
        extra: [{ label: 'Mening qarorim:', field: area('decision') }],
      },
    ],
    crossword: XW5['5.19'],
    rebus: [{ e: '🧊' }, '+', { letter: 'LIK' }],
    research: { text: 'Antarktidada qaysi mamlakatlarning ilmiy stansiyalari bor? 5 tasini va ularda nima o‘rganilishini yozing.', link: { label: 'Antarktida shartnomasi kotibiyati', url: 'https://www.ats.aq/' } },
    reflection: ['Antarktida o‘rnini tavsiflayman', 'Kashfiyotchilarni bilaman', 'Muz qalqonini tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Antarktidani kim va qachon kashf etgan?', options: ['F. Bellinsgauzen va M. Lazarev, 1820', 'R. Amundsen, 1911', 'J. Kuk, 1770', 'R. Skott, 1912'] },
      { id: 'q2', type: 'single', q: 'Janubiy qutbga birinchi bo‘lib kim yetib borgan?', options: ['R. Amundsen', 'R. Skott', 'M. Lazarev', 'F. Magellan'] },
      { id: 'q3', type: 'single', q: 'Antarktida yuzasining qancha qismi muz bilan qoplangan?', options: ['99 %', '50 %', '75 %', '30 %'] },
      { id: 'q4', type: 'tf', q: 'Antarktida hech bir davlatga tegishli emas.' },
      { id: 'q5', type: 'tf', q: 'Antarktidada foydali qazilmalar keng qazib olinmoqda.' },
      { id: 'q6', type: 'match', q: 'Atama va tavsifni moslashtiring.', left: ['Nunatak', 'Erebus', 'Transantarktida tog‘lari', 'Antarktika'], right: ['muz ichidan chiqib turgan cho‘qqi', 'faol vulqon (3 794 m)', 'materikni Sharqiy va G‘arbiy qismga ajratadi', 'materik, orollar va okeanlarning janubiy qismi'] },
      { id: 'q7', type: 'order', q: 'Voqealarni vaqt bo‘yicha tartiblang.', items: ['Antarktida kashf etildi (1820)', 'Amundsen qutbga yetdi (1911)', 'Skott qutbga yetdi (1912)', 'Antarktida shartnomasi (1959)'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Antarktida to‘g‘risidagi shartnoma qaysi yilda imzolangan? (faqat son)' },
    ],
  },

  /* ───────────── 5.20 ───────────── */
  {
    id: '5.20', chapter: 5, bookPage: 160,
    title: 'Iqlimi va organik dunyosi',
    textbook: 'Darslik: 100–102-betlar',
    badge: 'hayot okean bilan bog‘liq',
    essence: 'Antarktida — Yerdagi eng sovuq materik: «Vostok» stansiyasida −89,2 °C qayd etilgan. Materik ichkarisida yozda ham −30 °C dan iliq bo‘lmaydi. Quruqlikda o‘simlik va hayvon juda kam, lekin atrofdagi suvlar hayotga boy: krill, baliqlar, pingvinlar, tyulenlar va kitlar.',
    concepts: [
      ['Sovuqlik qutbi', '«Vostok» stansiyasi: −89,2 °C (1983-yil 21-iyul).'],
      ['Stok shamollari', 'materik markazidan okeanga esadigan kuchli sovuq shamollar.'],
      ['Antarktida vohalari', 'muzdan xoli, Quyosh qoyalarni isitgan joylar.'],
      ['Yog‘in', 'markazda yiliga 30–50 mm — bu cho‘ldagidan ham kam; sohilda 600–700 mm.'],
      ['Antarktida sahrosi', 'o‘simlik va hayvon deyarli yo‘q ichki hudud.'],
      ['O‘simliklar', 'moxlar, lishayniklar, mayda zamburug‘lar, suvo‘tlar.'],
      ['Pingvinlar', 'uchmaydigan, lekin yaxshi suzadigan qushlar; imperator va adeli pingvinlari.'],
      ['Krill', 'mayda qisqichbaqasimon; kit, tyulen, pingvinlarning asosiy ozuqasi.'],
      ['Ozon tuynugi', 'Antarktida ustida ozon qatlamining yupqalashgan joyi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: nega eng sovuq?',
    remember: 'Antarktidaning ichki qismida yog‘in Sahroi Kabirdagidan ham kam. Shuning uchun Antarktida — Yerdagi eng katta cho‘l, faqat u sovuq cho‘l.',
    infoTitle: 'Antarktida suvlaridagi oziq zanjiri',
    tasks: [
      {
        id: '5.20-t1', n: 1, icon: '🧠', title: 'Quyosh ko‘p, lekin sovuq', badge: 'Paradoks', kind: 'open', maxScore: 3,
        instruction: 'Yozda Antarktidaga ekvatordagidan ko‘proq Quyosh issiqligi keladi. Lekin baribir juda sovuq. Nega? 3 ta sabab yozing.',
        table: { columns: ['№', 'Sabab'], rows: [['1', area('r1')], ['2', area('r2')], ['3', area('r3')]] },
      },
      {
        id: '5.20-t2', n: 2, icon: '🗺', title: 'Ikki stansiya', badge: 'Grafik tahlili', kind: 'mixed', maxScore: 3,
        instruction: 'Grafikda ikki stansiyaning harorati berilgan: biri qirg‘oqda, biri materik markazida. Tahlil qiling.',
        figure: 'stations520',
        table: { columns: ['Savol', 'Javob'], rows: [
          ['Qaysi stansiya qirg‘oqda?', sel('coast', ['A stansiya', 'B stansiya'])],
          ['Nega?', area('why')],
          ['Eng sovuq oylar qaysilar?', sel('cold', ['dekabr–fevral', 'mart–may', 'iyun–avgust', 'sentyabr–noyabr'])],
          ['Nega iyun–avgust eng sovuq?', area('whyCold')],
          ['B stansiyada yillik farq necha gradus?', num('diff', '°C')],
        ] },
      },
      {
        id: '5.20-t3', n: 3, icon: '💡', title: 'Pingvinlarni asraylik!', badge: 'Ekologik plakat', kind: 'open', maxScore: 4,
        instruction: 'Antarktida tabiatini himoya qilish uchun plakat shiori va 3 ta qoida yozing.',
        table: { columns: ['', 'Mening plakatim'], rows: [['Shior', area('slogan')], ['1-qoida', area('r1')], ['2-qoida', area('r2')], ['3-qoida', area('r3')]] },
      },
    ],
    crossword: XW5['5.20'],
    rebus: [{ e: '🥣', note: 'O = A' }, '+', { letter: 'TKA' }],
    research: { text: 'Antarktida ustidagi ozon tuynugi hozir kichrayyaptimi yoki kattalashyaptimi? Monreal protokoli nima?', link: { label: 'NASA Ozone Watch', url: 'https://ozonewatch.gsfc.nasa.gov/' } },
    reflection: ['Sovuqlik sabablarini bilaman', 'Grafikni tahlil qilaman', 'Oziq zanjirini tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Yerdagi eng past harorat qayerda qayd etilgan?', options: ['«Vostok» stansiyasida', '«Mirniy» stansiyasida', 'Janubiy qutbda', 'Erebus vulqonida'] },
      { id: 'q2', type: 'single', q: 'Kit, tyulen va pingvinlarning asosiy ozuqasi nima?', options: ['krill', 'lishaynik', 'mox', 'kasatka'] },
      { id: 'q3', type: 'multi', q: 'Antarktidaning eng sovuqligi sabablarini belgilang.', options: ['qutbiy kenglikda joylashgan', 'oppoq qor issiqlikni qaytaradi', 'o‘rtacha balandligi ≈ 2 000 m', 'atrofida iliq oqimlar bor'] },
      { id: 'q4', type: 'tf', q: 'Antarktida ichki qismida yog‘in Sahroi Kabirdagidan ham kam.' },
      { id: 'q5', type: 'tf', q: 'Pingvinlar uchadigan qushlar.' },
      { id: 'q6', type: 'match', q: 'Atama va tavsifni moslashtiring.', left: ['Stok shamollari', 'Antarktida vohalari', 'Ozon tuynugi', 'Antarktida sahrosi'], right: ['markazdan okeanga esadigan sovuq shamollar', 'muzdan xoli joylar', 'ozon qatlamining yupqalashgan joyi', 'o‘simlik va hayvon deyarli yo‘q ichki hudud'] },
      { id: 'q7', type: 'order', q: 'Oziq zanjirini tartiblang.', items: ['fitoplankton', 'krill', 'baliq', 'pingvin', 'tyulen'] },
      { id: 'q8', type: 'short', numeric: true, q: '«Vostok» stansiyasida qayd etilgan eng past harorat? (minussiz son, masalan 89,2)' },
    ],
  },

  /* ───────────── 5.21 ───────────── */
  {
    id: '5.21', chapter: 5, bookPage: 164,
    title: 'Geografik o‘rni, o‘rganilishi, geologik tuzilishi, foydali qazilmalari, relyefi',
    textbook: 'Darslik: 103–106-betlar',
    badge: 'And tog‘lari va Amazoniya',
    essence: 'Janubiy Amerika — tabiat mo‘jizalari materigi: eng sernam, eng sersuv daryoli, eng uzun tog‘ tizmali. Materik butunlay G‘arbiy yarimsharda, maydoni 17,8 mln km². Relyefi ikki qismdan iborat: g‘arbda yosh And tog‘lari, sharqda qadimgi platformadagi tekislik va yassitog‘liklar.',
    concepts: [
      ['Geografik o‘rni', 'butunlay G‘arbiy yarimsharda; ekvator shimolidan o‘tadi; janubga torayib boradigan uchburchak shaklida.'],
      ['Panama kanali', 'Janubiy Amerikani Shimoliy Amerikadan ajratadi; Atlantika va Tinch okeanni tutashtiradi.'],
      ['X. Kolumb', '1492-yil 12-oktabrda San-Salvador orolini kashf etgan.'],
      ['Amerigo Vespuchchi', 'bu yerlar Hindiston emas, Yangi Dunyo ekanini birinchi bo‘lib aytgan; materik uning nomi bilan atalgan.'],
      ['Abu Rayhon Beruniy', '«Hindiston» asarida okean ortida katta quruqlik bo‘lishi mumkinligini yozgan.'],
      ['A. Gumbolt', 'materik tabiatini chuqur o‘rgangan; ekspeditsiyasi «Amerikaning ikkinchi kashfi» deyilgan.'],
      ['And tog‘lari', 'quruqlikdagi eng uzun tog‘ tizmasi (≈ 9 000 km); Akonkagua — 6 961 m.'],
      ['Platforma', 'sharqda: Gviana va Braziliya yassitog‘liklari, Amazoniya, Orinoko, La-Plata pasttekisliklari.'],
      ['Foydali qazilmalar', 'yassitog‘liklarda temir, marganes; Andda mis, qalay, kumush, molibden.'],
    ],
    ideaTitle: 'Asosiy g‘oya: tabiat mo‘jizalari materigi',
    remember: 'Amerika — dunyo xaritasidagi «eng xato» nom: materikni Kolumb kashf etgan bo‘lsa-da, u Amerigo Vespuchchi sharafiga nomlangan.',
    infoTitle: 'Janubiy Amerika relyefi',
    tasks: [
      {
        id: '5.21-t1', n: 1, icon: '🧠', title: 'Ikki xil relyef', badge: 'Taqqoslash', kind: 'mixed', maxScore: 8,
        instruction: 'Janubiy Amerika g‘arbi va sharqini taqqoslang.',
        table: { columns: ['Belgi', 'G‘arb (And)', 'Sharq'], rows: [
          ['Yoshi', sel('aW', ['yosh (Alp burmalanishi)', 'qadimgi platforma']), sel('aE', ['yosh (Alp burmalanishi)', 'qadimgi platforma'])],
          ['Relyef shakllari', sel('rW', ['baland tizmalar va tog‘liklar', 'yassitog‘lik va pasttekisliklar']), sel('rE', ['baland tizmalar va tog‘liklar', 'yassitog‘lik va pasttekisliklar'])],
          ['Zilzila va vulqon', sel('zW', ['faol vulqonlar, kuchli zilzilalar', 'zilzila kam, vulqon yo‘q']), sel('zE', ['faol vulqonlar, kuchli zilzilalar', 'zilzila kam, vulqon yo‘q'])],
          ['Foydali qazilmalar', sel('mW', ['mis, qalay, kumush', 'temir, marganes, oltin']), sel('mE', ['mis, qalay, kumush', 'temir, marganes, oltin'])],
        ] },
        extra: [{ label: 'Afrika bilan bir kenglikda bo‘lsa ham, nega tabiati boshqacha?', field: area('why') }],
      },
      {
        id: '5.21-t2', n: 2, icon: '🗺', title: 'Chekka nuqtalar va obyektlar', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 10,
        instruction: 'A, B, D, E — chekka nuqtalar, 1–6 — relyef va suv obyektlari. Ularni aniqlang.',
        figure: 'samerica521',
        table: { columns: ['Belgi', 'Nomi'], rows: ['A', 'B', 'D', 'E', '1', '2', '3', '4', '5', '6'].map((l) => [l, sel('p' + l, SA_PTS)]) },
      },
      {
        id: '5.21-t3', n: 3, icon: '💡', title: 'Kolumb kundaligi', badge: 'Tarixiy rol', kind: 'open', maxScore: 3,
        instruction: 'Siz Kolumbning birinchi sayohati ishtirokchisisiz (1492). Okeanni kesib o‘tishda qaysi oqim va shamollar yordam bergan? Kundalik yozing.',
        table: { columns: ['Kundalik', 'Mening yozuvim'], rows: [['Qayerdan yo‘lga chiqdik?', area('from')], ['Qaysi oqim va shamollar yordam berdi?', area('flow')], ['Qachon va qayerda quruqlik ko‘rindi?', area('land')]] },
      },
    ],
    crossword: XW5['5.21'],
    rebus: [{ letter: 'ATA' }, '+', { e: '🌈', post: 3 }],
    research: { text: 'Abu Rayhon Beruniy Kolumbdan 450 yil oldin okean ortida quruqlik borligini qanday taxmin qilgan? Ma’lumot toping.', link: { label: 'Britannica — al-Beruniy', url: 'https://www.britannica.com/biography/al-Biruni' } },
    reflection: ['Materik o‘rnini tavsiflayman', 'Ikki xil relyefni farqlayman', 'Tadqiqotchilarni bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Janubiy Amerikaning maydoni qancha?', options: ['17,8 mln km²', '30,3 mln km²', '7,7 mln km²', '24,2 mln km²'] },
      { id: 'q2', type: 'single', q: 'Janubiy Amerikaning eng baland nuqtasi qaysi?', options: ['Akonkagua — 6 961 m', 'Kilimanjaro — 5 895 m', 'Titikaka — 3 812 m', 'Anxel — 979 m'] },
      { id: 'q3', type: 'single', q: 'Materik kimning nomi bilan atalgan?', options: ['Amerigo Vespuchchi', 'Xristofor Kolumb', 'Aleksandr Gumbolt', 'Fernan Magellan'] },
      { id: 'q4', type: 'tf', q: 'Janubiy Amerika butunlay G‘arbiy yarimsharda joylashgan.' },
      { id: 'q5', type: 'tf', q: 'Janubiy Amerikaning sharqida yosh, zilzilali tog‘lar joylashgan.' },
      { id: 'q6', type: 'match', q: 'Shaxs va xizmatini moslashtiring.', left: ['X. Kolumb', 'A. Vespuchchi', 'Abu Rayhon Beruniy', 'A. Gumbolt'], right: ['1492-yilda San-Salvador orolini kashf etgan', 'Yangi Dunyo ekanini birinchi aytgan', 'okean ortida quruqlik borligini taxmin qilgan', '«Amerikaning ikkinchi kashfi»'] },
      { id: 'q7', type: 'order', q: 'Relyefni g‘arbdan sharqqa tartiblang.', items: ['And tog‘lari', 'Amazoniya pasttekisligi', 'Braziliya yassitog‘ligi'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Anxel sharsharasining balandligi necha metr? (faqat son)' },
    ],
  },

  /* ───────────── 5.22 ───────────── */
  {
    id: '5.22', chapter: 5, bookPage: 168,
    title: 'Iqlimi va ichki suvlari',
    textbook: 'Darslik: 107–110-betlar',
    badge: 'Iguasu sharsharasi — kengligi 2,7 km',
    essence: 'Janubiy Amerika — eng sernam materik. U ekvatorial, ikkita subekvatorial, tropik, subtropik va mo‘tadil mintaqalarda joylashgan; tog‘larda balandlik mintaqalari bor. Amazonka — sayyoramizdagi eng sersuv daryo.',
    concepts: [
      ['Ekvatorial mintaqa', 'yil bo‘yi +24…+25 °C, yog‘in 3 500 mm dan ko‘p; qalin selva o‘rmonlari.'],
      ['Subekvatorial mintaqa', 'yozi sernam, qishi quruq.'],
      ['Tropik mintaqa', 'sharqi passatlar tufayli sernam; Tinch okean bo‘yida Atakama cho‘li.'],
      ['Atakama', 'dunyodagi eng quruq cho‘llardan biri; sovuq Peru oqimi yonida, namlik manbai — tuman va shudring.'],
      ['Mo‘tadil mintaqa', 'g‘arbda dengiz iqlimi (2 000–3 000 mm), sharqda quruq Patagoniya.'],
      ['Amazonka', 'eng sersuv daryo; 500 dan ortiq irmoq; quyilish joyida kengligi 300 km dan ortiq.'],
      ['Teskari oqish', 'okean qalqishi tufayli Amazonka suvi yuqoriga qarab oqadi (pororoka to‘lqini).'],
      ['Anxel sharsharasi', 'dunyodagi eng baland sharshara — 979 m (Gviana yassitog‘ligi).'],
      ['Titikaka', 'dunyodagi eng baland kemalar qatnaydigan katta ko‘l (3 812 m).'],
    ],
    ideaTitle: 'Asosiy g‘oya: daryolar materigi',
    remember: 'Amazonka okeanga shunchalik ko‘p suv quyadiki, okeanda qirg‘oqdan yuzlab kilometr uzoqlikda ham suv chuchukroq bo‘ladi.',
    infoTitle: 'Janubiy Amerika iqlimiga ta’sir etuvchi omillar',
    tasks: [
      {
        id: '5.22-t1', n: 1, icon: '🧠', title: 'Agar And sharqda bo‘lsa…', badge: 'Tasavvur qiling', kind: 'open', maxScore: 3,
        instruction: 'And tog‘lari materikning g‘arbida emas, sharqida joylashganda edi, iqlim va tabiat qanday o‘zgarardi?',
        table: { columns: ['Soha', 'O‘zgarish'], rows: [['Yog‘in', area('rain')], ['Amazoniya o‘rmonlari', area('forest')], ['Daryolar', area('rivers')]] },
      },
      {
        id: '5.22-t2', n: 2, icon: '🗺', title: 'To‘rt shahar iqlimi', badge: 'Diagramma va xarita', kind: 'auto', maxScore: 8,
        instruction: 'Iqlim diagrammalarini xaritadagi shaharlarga moslang va iqlim mintaqasini yozing.',
        figure: 'climate522',
        table: { columns: ['Diagramma', 'Shahar (№)', 'Iqlim mintaqasi'], rows: ['a', 'b', 'd', 'e'].map((l) => [l, sel('c' + l, ['1', '2', '3', '4']), sel('z' + l, SA_ZONES)]) },
      },
      {
        id: '5.22-t3', n: 3, icon: '💡', title: 'Amazonka bo‘ylab', badge: 'Sayohat rejasi', kind: 'open', maxScore: 3,
        instruction: 'Amazonka bo‘ylab qayiqda sayohat qilmoqchisiz. Nimani olasiz va qanday xavflardan ehtiyot bo‘lasiz?',
        table: { columns: ['Olib boraman', 'Ehtiyot bo‘laman', 'Ko‘rmoqchiman'], rows: [[area('take'), area('care'), area('see')]] },
      },
    ],
    crossword: XW5['5.22'],
    rebus: [{ e: '🪂', post: 5 }, '+', { letter: 'NA' }],
    research: { text: 'Amazonkadagi pororoka to‘lqini nima? U qachon bo‘ladi va qancha uzoqqa boradi?', link: { label: 'Britannica — Amazonka', url: 'https://www.britannica.com/place/Amazon-River' } },
    reflection: ['Iqlim mintaqalarini bilaman', 'Diagrammadan shaharni aniqlayman', 'Amazonkani tavsiflayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Sayyoramizdagi eng sersuv daryo qaysi?', options: ['Amazonka', 'Parana', 'Orinoko', 'Nil'] },
      { id: 'q2', type: 'single', q: 'Dunyodagi eng baland sharshara qaysi?', options: ['Anxel — 979 m', 'Iguasu', 'Viktoriya', 'Niagara'] },
      { id: 'q3', type: 'multi', q: 'Janubiy Amerika juda sernamligining sabablarini belgilang.', options: ['katta qismi ekvator va tropiklar orasida', 'Atlantikadan nam passatlar esadi', 'sharqda baland tog‘ yo‘q', 'Tinch okean bo‘yida sovuq Peru oqimi bor'] },
      { id: 'q4', type: 'tf', q: 'Atakama cho‘li sovuq Peru oqimi yonida joylashgan.' },
      { id: 'q5', type: 'tf', q: 'Titikaka — dengiz sathidan past joylashgan ko‘l.' },
      { id: 'q6', type: 'match', q: 'Obyekt va tavsifni moslashtiring.', left: ['Amazonka', 'Anxel', 'Titikaka', 'Iguasu'], right: ['eng sersuv daryo', 'eng baland sharshara', 'eng baland kemalar qatnaydigan ko‘l', 'kengligi 2,7 km sharshara'] },
      { id: 'q7', type: 'order', q: 'Daryolarni uzunligi kamayib borishi tartibida joylang.', items: ['Amazonka (6 992 km)', 'Parana (4 380 km)', 'San-Fransisku (2 830 km)', 'Orinoko (2 740 km)'] },
      { id: 'q8', type: 'short', q: 'Amazonkadagi teskari oqish to‘lqini nomi? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.23 ───────────── */
  {
    id: '5.23', chapter: 5, bookPage: 172,
    title: 'Amaliy mashg‘ulot',
    textbook: 'Darslik: 111-bet',
    badge: 'Amaliy mashg‘ulot: Janubiy Amerika',
    essence: 'Bu amaliy mashg‘ulotda Janubiy Amerika chekka nuqtalarining koordinatalarini aniqlaysiz, masofani hisoblaysiz va materikni Afrika bilan taqqoslaysiz.',
    concepts: [
      ['Galinas burni', 'shimoliy chekka nuqta (≈ 12,5° sh.k.).'],
      ['Froward burni', 'materik qismidagi janubiy chekka nuqta (≈ 54° j.k.).'],
      ['Parinyas burni', 'g‘arbiy chekka nuqta (≈ 81° g‘.u.).'],
      ['Kabu-Branku burni', 'sharqiy chekka nuqta (≈ 35° g‘.u.).'],
      ['1° meridian', 'taxminan 111 km.'],
    ],
    ideaTitle: 'Asosiy g‘oya: amaliy ish algoritmi',
    remember: 'Janubiy Amerika shimoldan janubga taxminan 7 000 km, g‘arbdan sharqqa 5 000 km ga cho‘zilgan.',
    infoTitle: 'Afrika va Janubiy Amerika raqamlarda',
    tasks: [
      {
        id: '5.23-t1', n: 1, icon: '🧠', title: 'Kim nimani kashf etdi?', badge: 'Jadval', kind: 'auto', maxScore: 10,
        instruction: 'Sayyohlar va ularning xizmatlarini moslang.',
        table: { columns: ['Sayyoh', 'Yili', 'Xizmati'], rows: ['X. Kolumb', 'A. Vespuchchi', 'F. Magellan', 'A. Gumbolt', 'N. Vavilov'].map((s, i) => [s, sel('y' + i, ['1492', '1499–1504', '1520', '1799–1804', 'XX asr']), sel('s' + i, ['Amerikani kashf etgan', 'Yangi Dunyo ekanini isbotlagan', 'materikni janubdan aylanib o‘tgan', 'tabiatini ilmiy o‘rgangan', 'madaniy o‘simliklar vatanini aniqlagan'])]) },
      },
      {
        id: '5.23-t2', n: 2, icon: '🗺', title: 'Chekka nuqtalar va masofa', badge: 'Koordinatalar', kind: 'auto', maxScore: 22,
        instruction: 'Xaritadan chekka nuqtalar koordinatalarini aniqlang va masofani hisoblang. Daraja sonini kasr bilan yozish mumkin (masalan, 12,5).',
        figure: 'corners523',
        table: { columns: ['Harf', 'Burun', 'Kenglik, °', '', 'Uzunlik, °', ''], rows: ['A', 'B', 'D', 'E'].map((l) => [l, sel('c' + l, CAPES), num('la' + l, '°'), sel('ls' + l, LAT), num('lo' + l, '°'), sel('os' + l, LON)]) },
        extra: [
          { label: 'A–B masofa (1° ≈ 111 km), km', field: num('ab', 'km') },
          { label: 'A nuqta qaysi qutbga yaqinroq?', field: sel('pole', ['Shimoliy qutbga', 'Janubiy qutbga']) },
        ],
        note: 'Atlasga qarab natija biroz farq qilishi mumkin: koordinatada ±1,5°, masofada ±300 km farq to‘g‘ri hisoblanadi.',
      },
      {
        id: '5.23-t3', n: 3, icon: '💡', title: 'Afrika va Janubiy Amerika', badge: 'Venn diagrammasi', kind: 'open', maxScore: 3,
        instruction: 'Ikki materikning o‘xshash va farqli jihatlarini yozing (kamida 3 tadan).',
        table: { columns: ['Faqat Afrika', 'Ikkalasi ham', 'Faqat Janubiy Amerika'], rows: [[area('af'), area('both'), area('sa')]] },
      },
    ],
    crossword: XW5['5.23'],
    rebus: [{ e: '🏞', note: 'O‘ = O' }, '+', { letter: 'UMB' }],
    research: { text: 'Kartoshka, makkajo‘xori, pomidor va kakao Amerikadan kelgan. Ular O‘zbekistonga qachon va qanday kirib kelgan?', link: { label: 'FAO — oziq-ovqat va qishloq xo‘jaligi', url: 'https://www.fao.org/' } },
    reflection: ['Koordinatani aniqlayman', 'Masofani hisoblayman', 'Ikki materikni taqqoslayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Janubiy Amerikaning shimoliy chekka nuqtasi qaysi?', options: ['Galinas burni', 'Froward burni', 'Parinyas burni', 'Kabu-Branku burni'] },
      { id: 'q2', type: 'single', q: 'Materikni janubdan aylanib o‘tgan sayyoh kim?', options: ['F. Magellan', 'X. Kolumb', 'A. Vespuchchi', 'A. Gumbolt'] },
      { id: 'q3', type: 'single', q: 'Janubiy Amerika shimoldan janubga taxminan qancha cho‘zilgan?', options: ['7 000 km', '5 000 km', '8 000 km', '3 000 km'] },
      { id: 'q4', type: 'tf', q: '1° meridian taxminan 111 km ga teng.' },
      { id: 'q5', type: 'tf', q: 'Janubiy Amerikaning eng uzun daryosi Afrikanikidan qisqa.' },
      { id: 'q6', type: 'match', q: 'Burun va uning o‘rnini moslashtiring.', left: ['Galinas', 'Froward', 'Parinyas', 'Kabu-Branku'], right: ['shimoliy', 'janubiy', 'g‘arbiy', 'sharqiy'] },
      { id: 'q7', type: 'order', q: 'Sayyohlarni vaqt bo‘yicha tartiblang.', items: ['X. Kolumb', 'A. Vespuchchi', 'F. Magellan', 'A. Gumbolt', 'N. Vavilov'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Akonkagua necha metr? (faqat son)' },
    ],
  },

  /* ───────────── 5.24 ───────────── */
  {
    id: '5.24', chapter: 5, bookPage: 176,
    title: 'Janubiy Amerika tabiat zonalari va balandlik mintaqalari',
    textbook: 'Darslik: 112–115-betlar',
    badge: 'Selva — Amazoniya o‘rmonlari',
    essence: 'Janubiy Amerika tekisliklarida ekvatorial o‘rmonlar (selva), savannalar, dashtlar (pampa) va chalacho‘llar (Patagoniya) zonalari, And tog‘larida esa balandlik mintaqalari bor. Selva Afrika o‘rmonlaridan kattaroq, sernamroq va turlarga boyroq.',
    concepts: [
      ['Selva', 'portugalcha «o‘rmon»; Amazoniyaning ekvatorial o‘rmonlari.'],
      ['Selva o‘simliklari', '80 m gacha seyba, palmalar, kakao, kauchuk beruvchi geveya, orxideyalar.'],
      ['Selva hayvonlari', 'dumi bilan osiluvchi maymunlar, yalqov, tapir, kapibara, anakonda, yaguar.'],
      ['Savannalar', 'llanos (Orinoko) va kampos (Braziliya yassitog‘ligi): chumolixo‘r, pekar.'],
      ['Pampa', 'hindular tilida «daraxtsiz yer»; hosildor dashtlar: pampa bug‘usi, nandu tuyaqushi.'],
      ['Patagoniya', 'janubdagi mo‘tadil chalacho‘llar: nutriya, zirhli hayvonlar.'],
      ['Balandlik mintaqalari', 'tog‘ ekvatorga qanchalik yaqin va baland bo‘lsa, mintaqalar shuncha ko‘p.'],
      ['And hayvonlari', 'lama, shinshilla, ko‘zoynakli ayiq, kondor.'],
      ['Paramos', 'ekvatorga yaqin And tog‘laridagi baland tog‘ o‘tloqlari.'],
    ],
    ideaTitle: 'Asosiy g‘oya: tekislik zonalari',
    remember: 'Kapibara — dunyodagi eng katta kemiruvchi: og‘irligi 50 kg gacha yetadi va suvda juda yaxshi suzadi.',
    infoTitle: 'And tog‘larida balandlik mintaqalari',
    tasks: [
      {
        id: '5.24-t1', n: 1, icon: '🧠', title: 'Selva va Afrika o‘rmoni', badge: 'Taqqoslash', kind: 'mixed', maxScore: 4,
        instruction: 'Ikki ekvatorial o‘rmonni taqqoslang.',
        table: { columns: ['Belgi', 'Selva (Janubiy Amerika)', 'Afrika ekvatorial o‘rmoni'], rows: [
          ['Maydoni', sel('aS', ['kattaroq', 'kichikroq']), sel('aA', ['kattaroq', 'kichikroq'])],
          ['Namligi', sel('wS', ['sernamroq', 'kamroq nam']), sel('wA', ['sernamroq', 'kamroq nam'])],
          ['Xos hayvon', area('anS'), area('anA')],
          ['Xos o‘simlik', area('plS'), area('plA')],
        ] },
      },
      {
        id: '5.24-t2', n: 2, icon: '🗺', title: 'Balandlik mintaqalari', badge: 'Sxemani to‘ldirish', kind: 'mixed', maxScore: 10,
        instruction: 'Ekvatorga yaqin And tog‘lari sxemasida 1–5 mintaqalarning nomini va taxminiy balandligini yozing (pastdan yuqoriga).',
        figure: 'andes524',
        table: { columns: ['№', 'Mintaqa', 'Balandligi'], rows: [1, 2, 3, 4, 5].map((i) => [String(i), sel('z' + i, ALT), sel('h' + i, ALT_H)]) },
        extra: [{ label: 'Nega Patagoniya Andida mintaqalar kamroq?', field: area('why') }],
      },
      {
        id: '5.24-t3', n: 3, icon: '💡', title: 'Yalqovning bir kuni', badge: 'Ijodiy topshiriq', kind: 'open', maxScore: 5,
        instruction: 'Selvada daraxtda yashaydigan yalqov nomidan qisqa hikoya yozing: u nima yeydi, qanday moslashgan?',
        table: { columns: ['Savol', 'Hikoyam'], rows: [['Qayerda yashayman?', area('zone')], ['Nima yeyman?', area('food')], ['Qanday moslashganman?', area('adapt')]] },
      },
    ],
    crossword: XW5['5.24'],
    rebus: [{ e: '🤳', note: 'FI = VA' }],
    research: { text: 'Amazoniya o‘rmonlarida bir kunda qancha maydon kesilayotgani haqida ma’lumot toping. Bu qanday xavf tug‘diradi?', link: { label: 'Global Forest Watch — o‘rmonlar monitoringi', url: 'https://www.globalforestwatch.org/' } },
    reflection: ['Tekislik zonalarini bilaman', 'Balandlik mintaqalarini sanayman', 'Selva hayvonlarini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Amazoniyaning ekvatorial o‘rmonlari qanday ataladi?', options: ['selva', 'pampa', 'llanos', 'kampos'] },
      { id: 'q2', type: 'single', q: '«Daraxtsiz yer» ma’nosini bildiradigan dasht nomi?', options: ['pampa', 'selva', 'paramos', 'Patagoniya'] },
      { id: 'q3', type: 'multi', q: 'Selva hayvonlarini belgilang.', options: ['yalqov', 'tapir', 'anakonda', 'nandu', 'lama'] },
      { id: 'q4', type: 'tf', q: 'Kapibara — dunyodagi eng katta kemiruvchi.' },
      { id: 'q5', type: 'tf', q: 'Ekvatordan uzoqlashgan sari balandlik mintaqalari ko‘payadi.' },
      { id: 'q6', type: 'match', q: 'Zona va unga xos hayvonni moslashtiring.', left: ['Selva', 'Savanna (llanos)', 'Pampa', 'Patagoniya'], right: ['yaguar', 'chumolixo‘r', 'nandu', 'nutriya'] },
      { id: 'q7', type: 'order', q: 'Balandlik mintaqalarini pastdan yuqoriga tartiblang.', items: ['selva', 'tog‘ nam o‘rmonlari', 'pakana o‘rmon va ekinzorlar', 'paramos', 'abadiy qor va muzliklar'] },
      { id: 'q8', type: 'short', q: 'Kauchuk beruvchi daraxt nomi? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.25 ───────────── */
  {
    id: '5.25', chapter: 5, bookPage: 180,
    title: 'Tabiiy geografik o‘lkalari. Aholisi va uning tabiatga ta’siri',
    textbook: 'Darslik: 116–119-betlar',
    badge: 'Tog‘li G‘arb va tekislikli Sharq',
    essence: 'Janubiy Amerika ikki yirik o‘lkaga bo‘linadi: tog‘li G‘arb (And) va tekislikli Sharq. Bu yerga birinchi odamlar Osiyodan Shimoliy Amerika orqali kelgan; Andda qadimgi inklar davlati bo‘lgan. Yevropaliklar kelgach, tabiat kuchli o‘zgardi; hozir milliy bog‘lar va qo‘riqxonalar tashkil etilgan.',
    concepts: [
      ['Tog‘li G‘arb', 'And tog‘lari: Shimoliy, Markaziy va Janubiy And.'],
      ['Tekislikli Sharq', 'Orinoko tekisligi, Amazoniya, Gviana va Braziliya yassitog‘liklari, pampa, Patagoniya.'],
      ['Amazoniya', 'eng katta botqoqlashgan pasttekislik; yil bo‘yi +24…+27 °C, 1 500–3 000 mm yog‘in.'],
      ['Tub aholi', 'hindular — bundan 20 ming yilcha oldin Osiyodan Shimoliy Amerika orqali kelgan.'],
      ['Inklar', 'Andda qadimgi davlat; yo‘llar, sug‘orish kanallari, ibodatxonalar qurgan.'],
      ['Madaniy ekinlar', 'kartoshka, makkajo‘xori, yeryong‘oq — hindular birinchi bo‘lib ekkan.'],
      ['Tillar', 'ko‘pchilik ispan tilida, braziliyaliklar portugal tilida so‘zlashadi.'],
      ['Galapagos', 'noyob orollar: ulkan toshbaqalar, dengiz iguanalari; Ch. Darvin bu yerda tadqiqot o‘tkazgan.'],
      ['Milliy bog‘lar', '200 ga yaqin; Jau, Manu, Kanayma, Pantanal, Galapagos.'],
    ],
    ideaTitle: 'Asosiy g‘oya: ikki yirik o‘lka',
    remember: '«Galapagos» ispan tilida «toshbaqa» degani. Charlz Darvin 1835-yilda bu orollarda kuzatishlar olib borgan va ular evolyutsiya nazariyasiga asos bo‘lgan.',
    infoTitle: 'Inson va Janubiy Amerika tabiati',
    tasks: [
      {
        id: '5.25-t1', n: 1, icon: '🧠', title: 'Aholi qayerda yashaydi?', badge: 'Sabablar', kind: 'mixed', maxScore: 4,
        instruction: 'Janubiy Amerika aholisi notekis joylashgan. Sabablarini yozing.',
        table: { columns: ['Hudud', 'Aholi zichmi?', 'Sababi'], rows: [['Okean sohillari', sel('d1', YN), area('r1')], ['Markaziy And yassitog‘liklari', sel('d2', YN), area('r2')], ['Amazoniya o‘rmonlari', sel('d3', YN), area('r3')], ['Patagoniya', sel('d4', YN), area('r4')]] },
      },
      {
        id: '5.25-t2', n: 2, icon: '🗺', title: 'Muhofaza qilinadigan hududlar', badge: 'Xarita bilan ishlash', kind: 'mixed', maxScore: 6,
        instruction: 'Xaritadagi harflar bilan belgilangan joylarni aniqlang va nimani muhofaza qilishini yozing.',
        figure: 'parks525',
        table: { columns: ['Harf', 'Nomi', 'Nimani asraydi?'], rows: ['A', 'B', 'D', 'E', 'F', 'G'].map((l) => [l, sel('n' + l, SA_PARKS), area('w' + l)]) },
      },
      {
        id: '5.25-t3', n: 3, icon: '💡', title: 'Amazoniya kimniki?', badge: 'Munozara', kind: 'open', maxScore: 4,
        instruction: 'Amazoniya o‘rmonlari butun sayyora uchun muhim. Ularni kesish to‘g‘rimi? «Dehqon», «olim» va «hukumat» nomidan bittadan fikr yozing.',
        table: { columns: ['Kim?', 'Fikri'], rows: [['Dehqon', area('farmer')], ['Olim', area('scientist')], ['Hukumat', area('gov')]] },
        extra: [{ label: 'Mening xulosam:', field: area('concl') }],
      },
    ],
    crossword: XW5['5.25'],
    rebus: [{ e: '🪺' }, '+', { letter: 'KLAR' }],
    research: { text: 'Inklarning Machu-Pikchu shahri qayerda, qancha balandlikda joylashgan? U nega YUNESKO merosi?', link: { label: 'YUNESKO — Machu-Pikchu', url: 'https://whc.unesco.org/en/list/274/' } },
    reflection: ['Ikki o‘lkani tavsiflayman', 'Aholi joylashuvini tushuntiraman', 'Muhofaza hududlarini ko‘rsataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Janubiy Amerikaning tub aholisi kimlar?', options: ['hindular', 'aborigenlar', 'papuaslar', 'berberlar'] },
      { id: 'q2', type: 'single', q: 'Braziliyaliklar qaysi tilda so‘zlashadi?', options: ['portugal', 'ispan', 'ingliz', 'fransuz'] },
      { id: 'q3', type: 'multi', q: 'Hindular birinchi bo‘lib ekkan madaniy ekinlarni belgilang.', options: ['kartoshka', 'makkajo‘xori', 'yeryong‘oq', 'bug‘doy'] },
      { id: 'q4', type: 'tf', q: 'Ch. Darvin Galapagos orollarida tadqiqot o‘tkazgan.' },
      { id: 'q5', type: 'tf', q: 'Amazoniya o‘rmonlarida aholi juda zich yashaydi.' },
      { id: 'q6', type: 'match', q: 'Muhofaza hududi va uning o‘ziga xosligini moslashtiring.', left: ['Galapagos', 'Pantanal', 'Kanayma', 'Iguasu'], right: ['ulkan toshbaqalar, iguanalar', 'dunyodagi eng katta botqoq', 'Anxel sharsharasi', 'sharshara va subtropik o‘rmon'] },
      { id: 'q7', type: 'single', q: 'Andda qadimgi davlat qurgan xalq kim?', options: ['inklar', 'maorilar', 'vikinglar', 'finikiyaliklar'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Darvin Galapagosda qaysi yilda kuzatish olib borgan? (faqat son)' },
    ],
  },
];
