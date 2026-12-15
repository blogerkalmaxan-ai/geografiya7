import type { Topic, Field } from './types';
import { XW5 } from './xw5';

const sel = (id: string, options: string[]): Field => ({ id, type: 'select', options });
const area = (id: string, placeholder = ''): Field => ({ id, type: 'textarea', placeholder });

const YN = ['Ha', 'Yo‘q'];
const AU_PTS = ['Keyp-York burni', 'Janubi-sharqiy burun', 'Stip-Point burni', 'Bayron burni', 'Kossyushko cho‘qqisi', 'Eyr Nord ko‘li', 'Makdonnell tog‘lari', 'Gibson cho‘li', 'Darling daryosi'];
const AU_ZONES = ['subekvatorial', 'tropik', 'subtropik', 'mo‘tadil'];
const AU_PARKS = ['Kakadu', 'Buyuk To‘siq rifi', 'Uluru–Kata-Tyuta', 'Kossyushko', 'Tasmaniya yovvoyi tabiati'];
const PAC = ['Bering dengizi', 'Oxota dengizi', 'Yapon dengizi', 'Mariana cho‘kmasi', 'Gavayi orollari', 'Kaliforniya qo‘ltig‘i', 'Peru oqimi', 'Panama kanali'];
const ISL = ['Yangi Gvineya', 'Yangi Zelandiya', 'Gavayi', 'Pasxa oroli', 'Fiji', 'Yangi Kaledoniya', 'Taiti', 'Marshall orollari'];
const PARTS = ['Melaneziya', 'Mikroneziya', 'Polineziya', 'alohida ko‘riladi'];
const ORIGIN = ['Materik oroli', 'Vulqon oroli', 'Marjon oroli'];

export const TOPICS5C: Topic[] = [
  /* ───────────── 5.12 ───────────── */
  {
    id: '5.12', chapter: 5, bookPage: 128,
    title: 'Geografik o‘rni, o‘rganilishi, geologik tuzilishi, foydali qazilmalari va relyefi',
    textbook: 'Darslik: 77–79-betlar',
    badge: 'Uluru — qoldiq tog‘ (348 m)',
    essence: 'Avstraliya — eng kichik, eng quruq va butunlay Janubiy yarimsharda joylashgan materik. Uni yevropaliklar boshqa aholi yashaydigan materiklardan keyin kashf etgan. Materik zaminida qadimgi platforma yotadi; 95 % hududi tekislik va yassitog‘lik.',
    concepts: [
      ['Avstraliya nomi', 'lotincha «australis» — janubiy.'],
      ['Geografik o‘rni', 'shimol, g‘arb, janubdan Hind okeani, sharqdan Tinch okean; o‘rtasidan Janubiy tropik o‘tadi.'],
      ['Materik-orol', 'kichikligi uchun Avstraliyani shunday ham atashadi; Tasmaniya bilan birga bitta davlat.'],
      ['V. Yanszon', '1606-yilda Keyp-York yarimoroliga qadam qo‘ygan birinchi yevropalik.'],
      ['A. Tasman', '1642-yilda Tasmaniya orolini kashf etgan.'],
      ['J. Kuk', '1770-yilda materikning sharqiy qirg‘oqlarini o‘rgangan.'],
      ['Platforma', 'Hind-Avstraliya plitasining bir bo‘lagi; vulqon va kuchli zilzila yo‘q.'],
      ['Katta Suvayirg‘ich tizmasi', 'sharqdagi tog‘lar; eng baland nuqtasi — Kossyushko (2 228 m).'],
      ['Eyr Nord ko‘li', 'materikning eng past nuqtasi — dengiz sathidan 16 m past.'],
    ],
    ideaTitle: 'Asosiy g‘oya: «eng»lar materigi',
    remember: 'Avstraliya boksit, temir rudasi, nikel va uran zaxiralari bo‘yicha dunyoda yetakchi o‘rinlarda turadi.',
    infoTitle: 'Avstraliya relyefining uch qismi',
    tasks: [
      {
        id: '5.12-t1', n: 1, icon: '🧠', title: 'Avstraliya va Afrika relyefi', badge: 'Taqqoslash', kind: 'mixed', maxScore: 10,
        instruction: 'Ikki materik relyefini taqqoslang.',
        table: { columns: ['Belgi', 'Afrika', 'Avstraliya'], rows: [
          ['Zaminida nima yotadi?', sel('bA', ['qadimgi platforma', 'yosh burmali tog‘lar']), sel('bU', ['qadimgi platforma', 'yosh burmali tog‘lar'])],
          ['Eng baland nuqtasi', sel('hA', ['Kilimanjaro — 5 895 m', 'Kossyushko — 2 228 m', 'Ras-Dashen — 4 620 m']), sel('hU', ['Kilimanjaro — 5 895 m', 'Kossyushko — 2 228 m', 'Zil — 1 510 m'])],
          ['Eng past nuqtasi', sel('lA', ['Assal ko‘li — −153 m', 'Eyr Nord ko‘li — −16 m', 'Chad ko‘li']), sel('lU', ['Assal ko‘li — −153 m', 'Eyr Nord ko‘li — −16 m', 'Chad ko‘li'])],
          ['Vulqonlar bormi?', sel('vA', YN), sel('vU', YN)],
          ['Yer yoriqlari', sel('rA', ['Buyuk yer yorig‘i bor', 'katta yoriqlar yo‘q']), sel('rU', ['Buyuk yer yorig‘i bor', 'katta yoriqlar yo‘q'])],
        ] },
        extra: [{ label: 'O‘xshashlikning sababi:', field: area('why') }],
      },
      {
        id: '5.12-t2', n: 2, icon: '🗺', title: 'Chekka nuqtalar va relyef', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 9,
        instruction: 'A, B, D, E — chekka nuqtalar, 1–5 — relyef va suv obyektlari. Ularni aniqlang.',
        figure: 'australia512',
        table: { columns: ['Belgi', 'Nomi'], rows: ['A', 'B', 'D', 'E', '1', '2', '3', '4', '5'].map((l) => [l, sel('p' + l, AU_PTS)]) },
      },
      {
        id: '5.12-t3', n: 3, icon: '💡', title: 'Avstraliyaga sayohat', badge: 'Sayohat rejasi', kind: 'open', maxScore: 3,
        instruction: 'Avstraliyaga sayohat qilmoqchisiz. Qaysi 3 ta joyga borasiz va u yerda nimani ko‘rasiz? Fasllar teskariligini unutmang.',
        table: { columns: ['Joy', 'Nima ko‘raman?', 'Qaysi oyda boraman? Nega?'], rows: [1, 2, 3].map((i) => [area('p' + i), area('s' + i), area('m' + i)]) },
      },
    ],
    crossword: XW5['5.12'],
    rebus: [{ e: '🥊' }, '+', { e: '🐕', note: 'o‘zbekchasi?' }],
    research: { text: 'Avstraliyadan qaysi foydali qazilmalar eksport qilinadi? 3 tasini va eng katta xaridor mamlakatlarni toping.', link: { label: 'Geoscience Australia', url: 'https://www.ga.gov.au/' } },
    reflection: ['Avstraliya o‘rnini tavsiflayman', 'Relyefning uch qismini bilaman', 'Afrika bilan taqqoslayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Avstraliyaning maydoni qancha?', options: ['7,7 mln km²', '30,3 mln km²', '17,8 mln km²', '14 mln km²'] },
      { id: 'q2', type: 'single', q: 'Avstraliyaning eng baland nuqtasi qaysi?', options: ['Kossyushko — 2 228 m', 'Zil — 1 510 m', 'Uluru — 348 m', 'Kilimanjaro — 5 895 m'] },
      { id: 'q3', type: 'single', q: 'Tasmaniya orolini kim kashf etgan?', options: ['A. Tasman', 'J. Kuk', 'V. Yanszon', 'F. Magellan'] },
      { id: 'q4', type: 'tf', q: 'Avstraliya butunlay Janubiy yarimsharda joylashgan.' },
      { id: 'q5', type: 'tf', q: 'Avstraliyada faol vulqonlar va kuchli zilzilalar ko‘p.' },
      { id: 'q6', type: 'match', q: 'Tadqiqotchi va uning ishini moslashtiring.', left: ['V. Yanszon', 'A. Tasman', 'J. Kuk'], right: ['1606 — Keyp-York yarimoroli', '1642 — Tasmaniya oroli', '1770 — sharqiy qirg‘oqlar'] },
      { id: 'q7', type: 'order', q: 'Relyef qismlarini g‘arbdan sharqqa tartiblang.', items: ['G‘arbiy yassitog‘lik', 'Markaziy pasttekislik', 'Katta Suvayirg‘ich tizmasi'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Eyr Nord ko‘li dengiz sathidan necha metr past? (faqat musbat son)' },
    ],
  },

  /* ───────────── 5.13 ───────────── */
  {
    id: '5.13', chapter: 5, bookPage: 132,
    title: 'Iqlimi, ichki suvlari va tabiat zonalari',
    textbook: 'Darslik: 80–82-betlar',
    badge: '60 % hudud — berk havza: oqmas, sho‘r ko‘llar',
    essence: 'Avstraliyaning katta qismi tropik quruq iqlimda. Materikda to‘rtta iqlim mintaqasi bor. Sersuv katta daryolar yo‘q: hududning 60 % i berk havza. Organik dunyosi juda o‘ziga xos — xaltali hayvonlar va evkalipt vatani.',
    concepts: [
      ['Iqlim omillari', 'geografik o‘rni, havo massalari, okean oqimlari, relyef.'],
      ['Subekvatorial mintaqa', '20° j.k. gacha; yozda (dekabr–fevral) yog‘in ko‘p, qishda quruq.'],
      ['Tropik mintaqa', 'ichki qismi quruq (100–500 mm); sharqiy qirg‘oq nam (2 000 mm gacha).'],
      ['Subtropik mintaqa', 'janubda; g‘arbda O‘rta dengiz tipi, markazda kontinental, sharqda nam.'],
      ['Krik', 'faqat yomg‘irdan keyin oqadigan, qurib qoladigan daryo.'],
      ['Murrey va Darling', 'eng katta daryo tizimi; Katta Suvayirg‘ich tizmasidan boshlanadi.'],
      ['Skreb', 'cho‘llardagi evkalipt va akatsiyadan iborat o‘tib bo‘lmas butazor.'],
      ['Endemik', 'faqat bir hududda uchraydigan tur: kenguru, koala, o‘rdakburun.'],
      ['Tuxum qo‘yuvchi sutemizuvchilar', 'o‘rdakburun va yexidna — faqat Avstraliyada.'],
    ],
    ideaTitle: 'Asosiy g‘oya: suvsiz materik',
    remember: 'Eyr ko‘li ko‘p yillar quruq turadi va faqat kuchli yomg‘irlardan keyin suvga to‘ladi. Uning atrofi «Avstraliyaning o‘lik yuragi» deb ataladi.',
    infoTitle: 'Avstraliyaning noyob hayvonlari',
    tasks: [
      {
        id: '5.13-t1', n: 1, icon: '🧠', title: 'Nega Avstraliya Janubiy Afrikadan quruqroq?', badge: 'Sabablar', kind: 'open', maxScore: 3,
        instruction: 'Ikki hudud bir xil iqlim mintaqalarida, lekin Avstraliyada yog‘in kam. 3 ta sabab yozing.',
        table: { columns: ['№', 'Sabab'], rows: [['1', area('r1')], ['2', area('r2')], ['3', area('r3')]] },
      },
      {
        id: '5.13-t2', n: 2, icon: '🗺', title: 'To‘rt shahar iqlimi', badge: 'Diagramma va xarita', kind: 'auto', maxScore: 8,
        instruction: 'Iqlim diagrammalarini xaritadagi 1–4 shaharlarga moslang va iqlim mintaqasini yozing.',
        figure: 'climate513',
        table: { columns: ['Diagramma', 'Shahar (№)', 'Iqlim mintaqasi'], rows: ['a', 'b', 'd', 'e'].map((l) => [l, sel('c' + l, ['1', '2', '3', '4']), sel('z' + l, AU_ZONES)]) },
      },
      {
        id: '5.13-t3', n: 3, icon: '💡', title: 'Kenguruning bir kuni', badge: 'Ijodiy topshiriq', kind: 'open', maxScore: 6,
        instruction: 'Kenguru nomidan hikoya yozing: u qaysi zonada yashaydi, nima yeydi, issiq va qurg‘oqchilikka qanday moslashgan?',
        table: { columns: ['Savol', 'Hikoyam'], rows: [['Qaysi zonada yashayman?', area('zone')], ['Nima yeyman?', area('food')], ['Issiq va qurg‘oqchilikka qanday moslashganman?', area('adapt')]] },
      },
    ],
    crossword: XW5['5.13'],
    rebus: [{ letter: 'E' }, '+', { e: '🕯', post: 1, note: 'nimadan yasaladi?' }],
    research: { text: 'Avstraliyaning 5 ta endemik hayvonini toping va qaysi tabiat zonasida yashashini yozing.', link: { label: 'Avstraliya muzeyi — hayvonlar', url: 'https://australian.museum/learn/animals/' } },
    reflection: ['Iqlim mintaqalarini bilaman', 'Kriklarni tushuntiraman', 'Endemik hayvonlarni sanayman'],
    test: [
      { id: 'q1', type: 'single', q: 'Avstraliya hududining qancha qismi berk havza?', options: ['60 %', '33 %', '7 %', '95 %'] },
      { id: 'q2', type: 'single', q: 'Faqat yomg‘irdan keyin oqadigan daryo qanday ataladi?', options: ['krik', 'skreb', 'vadi', 'delta'] },
      { id: 'q3', type: 'multi', q: 'Tuxum qo‘yuvchi sutemizuvchilarni belgilang.', options: ['o‘rdakburun', 'yexidna', 'kenguru', 'koala'] },
      { id: 'q4', type: 'tf', q: 'Murrey va Darling — Avstraliyaning eng katta daryo tizimi.' },
      { id: 'q5', type: 'tf', q: 'Avstraliyada beshta iqlim mintaqasi bor.' },
      { id: 'q6', type: 'match', q: 'Hayvon va uning xususiyatini moslashtiring.', left: ['kenguru', 'koala', 'emu', 'xaltali iblis'], right: ['bolasini xaltada o‘stiradi', 'evkalipt barglari bilan oziqlanadi', 'uchmaydigan katta qush', 'Tasmaniyada yashaydi'] },
      { id: 'q7', type: 'single', q: 'Cho‘llardagi evkalipt va akatsiyadan iborat o‘tib bo‘lmas butazor qanday ataladi?', options: ['skreb', 'savanna', 'selva', 'makvis'] },
      { id: 'q8', type: 'short', q: 'Faqat bir hududda uchraydigan tur qanday ataladi? (bir so‘z)' },
    ],
  },

  /* ───────────── 5.14 ───────────── */
  {
    id: '5.14', chapter: 5, bookPage: 136,
    title: 'Materik aholisi va uning tabiatga ta’siri',
    textbook: 'Darslik: 83–85-betlar',
    badge: 'Aholining ko‘pi janubi-sharqiy qirg‘oqda',
    essence: 'Avstraliya aholisi tub aholi — aborigenlar va keyin ko‘chib kelganlardan iborat. Aholi juda notekis joylashgan: asosiy qismi qulay janubi-sharqiy, sharqiy va janubi-g‘arbiy qirg‘oqlarda yashaydi. Yevropaliklar kelgach, tabiat tez o‘zgardi; endi uni asrash uchun milliy bog‘lar tashkil etilgan.',
    concepts: [
      ['Aborigenlar', 'Avstraliyaning tub aholisi; materikka kamida 50 ming yil oldin kelgan.'],
      ['Kelgindi aholi', 'asosan Yevropadan, ko‘proq Britaniyadan ko‘chib kelganlar avlodlari; davlat tili — ingliz tili.'],
      ['Aholi joylashuvi', 'asosiy qismi janubi-sharqiy qirg‘oqda; aholining deyarli yarmi Sidney va Melburnda.'],
      ['Antropogen landshaft', 'inson o‘zgartirgan landshaft: bug‘doyzor, uzumzor, yaylov, shahar.'],
      ['Quyonlar muammosi', '1859-yilda keltirilgan quyonlar tez ko‘payib, yaylovlarga katta zarar yetkazdi.'],
      ['Xaltali bo‘ri (tilatsin)', 'inson ta’sirida butunlay yo‘qolgan; so‘nggisi 1936-yilda nobud bo‘lgan.'],
      ['Milliy bog‘', 'Kakadu, Kossyushko, Lichfild — noyob tabiat muhofazada.'],
      ['Buyuk To‘siq rifi', 'dunyodagi eng katta marjon rifi tizimi; YUNESKO merosi.'],
      ['Tabiiy geografik o‘lkalar', 'Shimoliy, Shimoli-sharqiy, Janubi-sharqiy, Markaziy tekislik, G‘arbiy, Janubi-g‘arbiy Avstraliya va Tasmaniya.'],
    ],
    ideaTitle: 'Asosiy g‘oya: aholi qirg‘oqqa intiladi',
    remember: 'Buyuk To‘siq rifi 2 300 km dan ortiq cho‘zilgan — uni hatto kosmosdan ham ko‘rish mumkin. (Manba: YUNESKO)',
    infoTitle: 'Inson va Avstraliya tabiati',
    tasks: [
      {
        id: '5.14-t1', n: 1, icon: '🧠', title: 'Quyonlar hikoyasi', badge: 'Sabab va oqibat', kind: 'open', maxScore: 4,
        instruction: '1859-yilda Avstraliyaga 24 ta quyon keltirildi. Sabablar zanjirini davom ettiring.',
        table: { columns: ['Qadam', 'Nima bo‘ldi?'], rows: [['1', 'Quyonlarning tabiiy dushmani deyarli yo‘q edi →'], ['2', area('s2')], ['3', area('s3')], ['4', area('s4')]] },
        extra: [{ label: 'Xulosa: yangi tur keltirishdan oldin nimani o‘ylash kerak?', field: area('concl') }],
      },
      {
        id: '5.14-t2', n: 2, icon: '🗺', title: 'Avstraliyaning muhofaza etiladigan hududlari', badge: 'Xarita bilan ishlash', kind: 'mixed', maxScore: 5,
        instruction: 'Xaritadagi A–F harflari bilan belgilangan joylarni aniqlang va nimani muhofaza qilishini yozing.',
        figure: 'parks514',
        table: { columns: ['Harf', 'Nomi', 'Nimani asraydi?'], rows: ['A', 'B', 'D', 'E', 'F'].map((l) => [l, sel('n' + l, AU_PARKS), area('w' + l)]) },
      },
      {
        id: '5.14-t3', n: 3, icon: '💡', title: 'Qirg‘oqdami yoki cho‘lda?', badge: 'Munozara', kind: 'open', maxScore: 3,
        instruction: 'Avstraliyada yangi shahar qurish kerak. Uni qayerga qurishni taklif qilasiz? Afzallik va kamchiliklarni yozing.',
        table: { columns: ['', 'Qirg‘oqda', 'Cho‘lda (ichki qismda)'], rows: [['Afzalligi', area('a1'), area('a2')], ['Kamchiligi', area('d1'), area('d2')]] },
        extra: [{ label: 'Mening tanlovim:', field: area('choice') }],
      },
    ],
    crossword: XW5['5.14'],
    rebus: [{ e: '☀', post: 2 }, '+', { letter: 'N' }],
    research: { text: 'Buyuk To‘siq rifi marjonlari nega oqarmoqda? Sabablari va uni asrash choralarini toping.', link: { label: 'YUNESKO — Buyuk To‘siq rifi', url: 'https://whc.unesco.org/en/list/154/' } },
    reflection: ['Aholi joylashuvini tushuntiraman', 'Inson ta’sirini misollar bilan aytaman', 'Muhofaza hududlarini ko‘rsataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Avstraliyaning tub aholisi kimlar?', options: ['aborigenlar', 'papuaslar', 'maorilar', 'berberlar'] },
      { id: 'q2', type: 'single', q: 'Avstraliyada qaysi hayvon keltirilib, yaylovlarga katta zarar yetkazgan?', options: ['quyon', 'kenguru', 'koala', 'emu'] },
      { id: 'q3', type: 'multi', q: 'Aholi qirg‘oqda yashashining sabablarini belgilang.', options: ['yog‘in yetarli, iqlim mo‘tadil', 'chuchuk suv bor', 'portlar va dengiz yo‘llari', 'qirg‘oqda faol vulqonlar ko‘p'] },
      { id: 'q4', type: 'tf', q: 'Aholining deyarli yarmi Sidney va Melburnda yashaydi.' },
      { id: 'q5', type: 'tf', q: 'Xaltali bo‘ri (tilatsin) bugun Tasmaniyada ko‘p uchraydi.' },
      { id: 'q6', type: 'match', q: 'Tushuncha va tavsifni moslashtiring.', left: ['Aborigenlar', 'Antropogen landshaft', 'Buyuk To‘siq rifi', 'Tilatsin'], right: ['tub aholi', 'inson o‘zgartirgan landshaft', 'eng katta marjon rifi tizimi', 'yo‘qolgan xaltali bo‘ri'] },
      { id: 'q7', type: 'single', q: 'Avstraliya davlat tili qaysi?', options: ['ingliz tili', 'fransuz tili', 'ispan tili', 'aborigen tili'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Quyonlar Avstraliyaga qaysi yilda keltirilgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.15 ───────────── */
  {
    id: '5.15', chapter: 5, bookPage: 140,
    title: 'Umumlashtiruvchi dars',
    textbook: 'Darslik: 86–88-betlar',
    badge: 'Afrika ⇄ Avstraliya: taqqoslash',
    essence: 'Bu darsda Avstraliya materigi bo‘yicha bilimlaringizni takrorlaysiz va uni Afrika bilan taqqoslaysiz: geografik o‘rin, relyef, iqlim, ichki suvlar, organik dunyo va inson ta’siri.',
    concepts: [
      ['Avstraliya', '7,7 mln km²; eng kichik va eng quruq materik.'],
      ['Relyef', 'G‘arbiy yassitog‘lik, Markaziy pasttekislik, Katta Suvayirg‘ich tizmasi.'],
      ['Iqlim', 'to‘rt mintaqa; katta qismi tropik quruq.'],
      ['Ichki suvlar', '60 % berk havza; kriklar; Murrey–Darling.'],
      ['Organik dunyo', 'xaltalilar, tuxum qo‘yuvchi sutemizuvchilar, evkalipt.'],
      ['Inson ta’siri', 'quyonlar, yo‘qolgan turlar; milliy bog‘lar.'],
      ['Gondvana', 'Afrika va Avstraliya — bitta qadimgi materikning bo‘laklari.'],
    ],
    ideaTitle: 'Asosiy g‘oya: o‘xshash va farqli',
    remember: 'Avstraliya Afrikadan qariyb to‘rt marta kichik, lekin uning yagona davlati — Avstraliya Ittifoqi maydoni bo‘yicha dunyoda oltinchi o‘rinda.',
    infoTitle: 'Afrika va Avstraliya raqamlarda',
    tasks: [
      {
        id: '5.15-t1', n: 1, icon: '🧠', title: 'Atama va tavsif', badge: 'Moslashtirish', kind: 'auto', maxScore: 5,
        instruction: 'Atamani tavsif bilan moslang.',
        table: { columns: ['№', 'Tavsif', 'Atama'], rows: ['cho‘l zonasidagi doimiy yashil chakalakzorlar', 'faqat yomg‘irdan keyin oqadigan daryolar', 'materikning tub aholisi', 'tuxum qo‘yadigan sutemizuvchi', 'materikning eng past joyi'].map((x, i) => [String(i + 1), x, sel('m' + (i + 1), ['A) krik', 'B) aborigen', 'D) skreb', 'E) Eyr Nord', 'F) o‘rdakburun'])]) },
      },
      {
        id: '5.15-t2', n: 2, icon: '🗺', title: 'Afrika va Avstraliya', badge: 'Taqqoslash jadvali', kind: 'open', maxScore: 6,
        instruction: 'Ikki materikni rejaga ko‘ra taqqoslang. Infografika va atlasdan foydalaning.',
        table: { columns: ['Reja', 'Afrika', 'Avstraliya'], rows: ['Yarimsharlardagi o‘rni', 'Eng baland nuqta', 'Iqlim mintaqalari soni', 'Eng uzun daryo', 'Xos hayvon', 'Ekologik muammo'].map((r, i) => [r, area('a' + i), area('u' + i)]) },
      },
      {
        id: '5.15-t3', n: 3, icon: '💡', title: 'Gondvana qayta tug‘ilsa', badge: 'Mini-loyiha', kind: 'open', maxScore: 3,
        instruction: 'Tasavvur qiling: materiklar yana birlashsa, Afrika va Avstraliya qayerda tutashadi? Qanday hayvonlar uchrashadi? Qisqa hikoya yozing.',
        table: { columns: ['Savol', 'Hikoyam'], rows: [['Qayerda tutashadi?', area('where')], ['Qanday hayvon va o‘simliklar uchrashadi?', area('meet')], ['Qisqa hikoya', area('story')]] },
      },
    ],
    crossword: XW5['5.15'],
    rebus: [{ letter: 'EV' }, '+', { e: '🔑', post: 1 }, '+', { letter: 'PT' }],
    research: { text: 'Gondvana materigi haqida ma’lumot toping. Uning bo‘laklari bo‘lgan barcha materiklarni sanang.', link: { label: 'Britannica — Gondvana', url: 'https://www.britannica.com/place/Gondwana' } },
    reflection: ['Avstraliyani tavsiflayman', 'Afrika bilan taqqoslayman', 'Atamalarni bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Afrika Avstraliyadan taxminan necha marta katta?', options: ['qariyb 4 marta', '2 marta', '10 marta', 'teng'] },
      { id: 'q2', type: 'single', q: 'Afrika va Avstraliya qaysi qadimgi materikning bo‘laklari?', options: ['Gondvana', 'Lavraziya', 'Pangeya-2', 'Atlantida'] },
      { id: 'q3', type: 'multi', q: 'Faqat Avstraliyaga xos belgilarni belgilang.', options: ['xaltalilar', 'evkalipt', 'kriklar', 'vulqonlar', 'Sahroi Kabir'] },
      { id: 'q4', type: 'tf', q: 'Ikkala materik zaminida ham qadimgi platforma yotadi.' },
      { id: 'q5', type: 'tf', q: 'Avstraliyada ham, Afrikada ham faol vulqonlar bor.' },
      { id: 'q6', type: 'match', q: 'Ko‘rsatkich va qiymatni moslashtiring.', left: ['Afrika maydoni', 'Avstraliya maydoni', 'Afrika eng baland nuqtasi', 'Avstraliya eng baland nuqtasi'], right: ['30,3 mln km²', '7,7 mln km²', '5 895 m', '2 228 m'] },
      { id: 'q7', type: 'single', q: 'Avstraliya Ittifoqi maydoni bo‘yicha dunyoda nechanchi o‘rinda?', options: ['oltinchi', 'birinchi', 'uchinchi', 'o‘ninchi'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Avstraliyada nechta iqlim mintaqasi bor? (faqat son)' },
    ],
  },

  /* ───────────── 5.16 ───────────── */
  {
    id: '5.16', chapter: 5, bookPage: 144,
    title: 'Tinch okean',
    textbook: 'Darslik: 89–91-betlar',
    badge: 'Tinch okean — eng katta, eng chuqur, eng issiq',
    essence: 'Tinch (Ulug‘) okean sayyoramiz yuzasining 1/3 qismini va Dunyo okeanining deyarli yarmini egallaydi. U eng katta, eng chuqur va eng issiq okean. Okean atrofida «olovli halqa» — vulqon va zilzilalar mintaqasi joylashgan.',
    concepts: [
      ['Maydoni', '178,7 mln km²; g‘arbdan sharqqa 17 ming km dan ortiq cho‘zilgan.'],
      ['Tinch okean nomi', '1513-yilda V. Balboa uni «Janubiy dengiz» degan; F. Magellan sayohatida tinch ob-havo tufayli «Tinch» deb atagan.'],
      ['«Olovli halqa»', 'okean chekkasidagi faol vulqonlar va kuchli zilzilalar mintaqasi.'],
      ['Mariana cho‘kmasi', 'Dunyo okeanining eng chuqur joyi; chuqurligi 11 km ga yaqin.'],
      ['Cho‘kmalar', 'chuqurligi 10 km dan oshadigan cho‘kmalar faqat Tinch okeanda.'],
      ['Tayfun', 'okeanning g‘arbidagi kuchli tropik bo‘ron (xitoycha «katta shamol»).'],
      ['Anchous', 'Peru qirg‘og‘ida ko‘p ovlanadigan mayda baliq; sovuq Peru oqimi bilan bog‘liq.'],
      ['Tridakna', 'eng yirik dengiz mollyuskasi.'],
      ['Ekologik muammo', 'XVIII asrda dengiz sigiri qirilib ketgan; kitlar kamaygan, suv ifloslanmoqda.'],
    ],
    ideaTitle: 'Asosiy g‘oya: «eng»lar okeani',
    remember: 'Tinch okean barcha quruqliklarni birga qo‘shganda ham ulardan kattaroq. Dunyo bo‘yicha ovlanadigan baliqning yarmi shu okeanga to‘g‘ri keladi.',
    infoTitle: 'Dunyo okeanining eng chuqur cho‘kmalari',
    tasks: [
      {
        id: '5.16-t1', n: 1, icon: '🧠', title: '«Olovli halqa» qayerdan?', badge: 'Sabab va oqibat', kind: 'open', maxScore: 3,
        instruction: 'Nega Tinch okean atrofida vulqon va zilzila ko‘p? Sabablar zanjirini to‘ldiring.',
        table: { columns: ['Qadam', 'Nima sodir bo‘ladi?'], rows: [['1', 'Tinch okean plitasi juda serharakat — yiliga 10 cm gacha siljiydi →'], ['2', area('s2')], ['3', area('s3')]] },
        extra: [{ label: '«Olovli halqa»da joylashgan 3 ta mamlakatni yozing:', field: area('countries') }],
      },
      {
        id: '5.16-t2', n: 2, icon: '🗺', title: 'Tinch okean xaritada', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 8,
        instruction: 'Xaritadagi 1–8 raqamli obyektlarni aniqlang.',
        figure: 'pacific516',
        table: { columns: ['№', 'Obyekt'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('n' + i, PAC)]) },
      },
      {
        id: '5.16-t3', n: 3, icon: '💡', title: 'Magellan nega «Tinch» degan?', badge: 'Taqqoslash muammosi', kind: 'open', maxScore: 3,
        instruction: 'Tinch okeanda tayfunlar, sunami va bo‘ronlar ko‘p. Unda Magellan nega uni «Tinch» deb atagan? O‘z fikringizni yozing.',
        table: { columns: ['Savol', 'Fikrim'], rows: [['Magellan qayerdan va qachon o‘tgan?', area('route')], ['Nega okean unga tinch tuyulgan?', area('why')]] },
      },
    ],
    crossword: XW5['5.16'],
    rebus: [{ e: '🔥' }, '+', { letter: 'LI' }],
    research: { text: 'Mariana cho‘kmasi tubiga kimlar va qachon tushgan? 1960-yilgi va keyingi sho‘ng‘ishlarni toping.', link: { label: 'NOAA Ocean Exploration', url: 'https://oceanexplorer.noaa.gov/' } },
    reflection: ['Tinch okean xususiyatlarini bilaman', '«Olovli halqa»ni tushuntiraman', 'Obyektlarni xaritada ko‘rsataman'],
    test: [
      { id: 'q1', type: 'single', q: 'Tinch okeanning maydoni qancha?', options: ['178,7 mln km²', '91,7 mln km²', '76,2 mln km²', '361 mln km²'] },
      { id: 'q2', type: 'single', q: 'Okeanni birinchi ko‘rgan yevropalik va uni «Janubiy dengiz» deb atagan kim?', options: ['V. Balboa', 'F. Magellan', 'J. Kuk', 'A. Tasman'] },
      { id: 'q3', type: 'multi', q: 'Chuqurligi 10 km dan oshadigan cho‘kmalarni belgilang.', options: ['Mariana', 'Tonga', 'Kermadek', 'Puerto-Riko', 'Zond'] },
      { id: 'q4', type: 'tf', q: '«Olovli halqa» — Tinch okean chekkasidagi vulqon va zilzilalar mintaqasi.' },
      { id: 'q5', type: 'tf', q: 'Tinch okean eng sovuq okean.' },
      { id: 'q6', type: 'match', q: 'Atama va tavsifni moslashtiring.', left: ['Tayfun', 'Anchous', 'Tridakna', 'Mariana'], right: ['kuchli tropik bo‘ron', 'Peru qirg‘og‘idagi mayda baliq', 'eng yirik dengiz mollyuskasi', 'eng chuqur cho‘kma'] },
      { id: 'q7', type: 'order', q: 'Cho‘kmalarni chuqurligi kamayib borishi tartibida joylang.', items: ['Mariana (11 022 m)', 'Tonga (10 882 m)', 'Kermadek (10 047 m)', 'Kuril-Kamchatka (9 783 m)'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Balboa okeanni qaysi yilda ko‘rgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.17 ───────────── */
  {
    id: '5.17', chapter: 5, bookPage: 148,
    title: 'Okeaniya',
    textbook: 'Darslik: 92–94-betlar',
    badge: 'Okeaniya — 7 000 dan ortiq orol',
    essence: 'Tinch okeanning markaziy va janubi-g‘arbiy qismidagi orol va arxipelaglar Okeaniya deb ataladi. Unga umumiy maydoni 1,3 mln km² bo‘lgan 7 mingdan ortiq orol kiradi. Okeaniya Melaneziya, Mikroneziya va Polineziyaga bo‘linadi.',
    concepts: [
      ['Okeaniya', 'Tinch okeandagi 7 000 dan ortiq orol; quruqlik egallagan maydonning atigi 2 % i.'],
      ['Arxipelag', 'bir-biriga yaqin joylashgan orollar to‘dasi.'],
      ['Materik orollari', 'materikdan ajralgan orollar: Yangi Gvineya, Yangi Zelandiya.'],
      ['Vulqon orollari', 'suvosti vulqonlari otilishidan hosil bo‘lgan: Gavayi, Pasxa oroli.'],
      ['Marjon oroli, atoll', 'marjon poliplaridan hosil bo‘lgan halqasimon orol; ichida lagun bo‘ladi.'],
      ['N. Mikluxo-Maklay', 'Yangi Gvineyada papuaslar bilan yillar davomida yashab, ularning hayotini o‘rgangan.'],
      ['T. Xeyerdal', 'norvegiyalik sayyoh; «Kon-Tiki» salida Amerikadan Polineziyaga suzgan (1947).'],
      ['Endemik o‘simliklar', 'kokos va sago palmalari, non daraxti, kauri tilog‘ochi (Yangi Zelandiya).'],
      ['Kivi', 'Yangi Zelandiyaning uchmaydigan endemik qushi.'],
    ],
    ideaTitle: 'Asosiy g‘oya: Okeaniyaning uch qismi',
    remember: 'Gavayi orollaridagi tog‘larning shamolga qaragan yonbag‘rida yiliga 12 000 mm dan ortiq yog‘in yog‘adi — bu Yerdagi eng sernam joylardan biri.',
    infoTitle: 'Marjon oroli (atoll) qanday hosil bo‘ladi?',
    tasks: [
      {
        id: '5.17-t1', n: 1, icon: '🧠', title: 'Orol qanday hosil bo‘lgan?', badge: 'Saralash', kind: 'auto', maxScore: 8,
        instruction: 'Orollarni kelib chiqishiga ko‘ra guruhlarga ajrating.',
        table: { columns: ['№', 'Orol', 'Kelib chiqishi'], rows: ['Yangi Gvineya', 'Gavayi', 'Pasxa', 'Yangi Zelandiya', 'Tuamotu', 'Marshall', 'Tasmaniya', 'Maldiv'].map((x, i) => [String(i + 1), x, sel('o' + (i + 1), ORIGIN)]) },
      },
      {
        id: '5.17-t2', n: 2, icon: '🗺', title: 'Okeaniya orollari', badge: 'Xarita bilan ishlash', kind: 'auto', maxScore: 16,
        instruction: 'Xaritadagi 1–8 raqamli orollarni aniqlang va Okeaniyaning qaysi qismiga tegishli ekanini yozing.',
        figure: 'oceania517',
        table: { columns: ['№', 'Orol', 'Qismi'], rows: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [String(i), sel('n' + i, ISL), sel('p' + i, PARTS)]) },
        note: 'Yangi Zelandiya Polineziyaga yaqin, lekin ko‘pincha alohida ko‘riladi.',
      },
      {
        id: '5.17-t3', n: 3, icon: '💡', title: 'Dekabrda jazirama issiq?', badge: 'Muammoli savol', kind: 'mixed', maxScore: 1,
        instruction: 'Turist yozadi: «22-dekabrda Yangi Zelandiyada jazirama issiqdan qochishga joy topa olmadik». Bu to‘g‘rimi? Tushuntiring.',
        table: { columns: ['Savol', 'Javob'], rows: [
          ['Bu to‘g‘ri bo‘lishi mumkinmi?', sel('ok', ['Ha, to‘g‘ri bo‘lishi mumkin', 'Yo‘q, bunday bo‘lishi mumkin emas'])],
          ['Tushuntirish', area('why')],
        ] },
      },
    ],
    crossword: XW5['5.17'],
    rebus: [{ letter: 'LA' }, '+', { e: '☀', note: 'K = G' }],
    research: { text: 'T. Xeyerdal 1947-yilda «Kon-Tiki» salida qayerdan qayerga suzgan? Sayohat necha kun davom etgan?', link: { label: 'Kon-Tiki muzeyi', url: 'https://www.kon-tiki.no/' } },
    reflection: ['Okeaniya qismlarini bilaman', 'Orol turlarini farqlayman', 'Atoll hosil bo‘lishini tushuntiraman'],
    test: [
      { id: 'q1', type: 'single', q: 'Okeaniyaga nechta orol kiradi?', options: ['7 000 dan ortiq', '700 ga yaqin', '70 ta', '70 000 dan ortiq'] },
      { id: 'q2', type: 'single', q: '«Qora orollar» deb Okeaniyaning qaysi qismi ataladi?', options: ['Melaneziya', 'Mikroneziya', 'Polineziya', 'Avstraliya'] },
      { id: 'q3', type: 'multi', q: 'Vulqon orollarini belgilang.', options: ['Gavayi', 'Pasxa oroli', 'Yangi Gvineya', 'Marshall'] },
      { id: 'q4', type: 'tf', q: 'Atoll ichida lagun bo‘ladi.' },
      { id: 'q5', type: 'tf', q: 'Kivi — Avstraliyaning uchadigan qushi.' },
      { id: 'q6', type: 'match', q: 'Okeaniya qismi va ma’nosini moslashtiring.', left: ['Melaneziya', 'Mikroneziya', 'Polineziya'], right: ['«qora orollar»', '«kichik orollar»', '«ko‘p orollar»'] },
      { id: 'q7', type: 'order', q: 'Atoll hosil bo‘lish bosqichlarini tartiblang.', items: ['vulqon oroli atrofida marjon rifi o‘sadi', 'orol asta cho‘kadi, rif yuqoriga o‘sadi', 'orol suv ostida qoladi — halqasimon atoll va lagun'] },
      { id: 'q8', type: 'short', numeric: true, q: 'Xeyerdal «Kon-Tiki» salida qaysi yilda suzgan? (faqat son)' },
    ],
  },

  /* ───────────── 5.18 ───────────── */
  {
    id: '5.18', chapter: 5, bookPage: 152,
    title: 'Amaliy mashg‘ulot',
    textbook: 'Darslik: 95-bet',
    badge: 'Amaliy mashg‘ulot: Tinch okean va Okeaniya',
    essence: 'Bu amaliy mashg‘ulotda Tinch okean haqidagi bilimlarni tekshirasiz, uch okeanni taqqoslaysiz va Okeaniya orollari bilan ishlaysiz.',
    concepts: [
      ['Tinch okean', '178,7 mln km²; Mariana cho‘kmasi; «olovli halqa».'],
      ['Atlantika okeani', '91,7 mln km²; Puerto-Riko cho‘kmasi; eng baland qalqish.'],
      ['Hind okeani', '76,2 mln km²; Zond cho‘kmasi; musson oqimlari.'],
      ['Orol turlari', 'materik, vulqon, marjon (biogen) orollari.'],
      ['Taqqoslash', 'bir xil belgilar asosida o‘xshash va farqli jihatlarni topish.'],
    ],
    ideaTitle: 'Asosiy g‘oya: amaliy ish algoritmi',
    remember: 'Eng baland qalqish Tinch okeanda emas, Atlantikadagi Fandi qo‘ltig‘ida kuzatiladi — 18 m gacha.',
    infoTitle: 'Uch okean raqamlarda',
    tasks: [
      {
        id: '5.18-t1', n: 1, icon: '🧠', title: 'Tinch okean haqida to‘g‘ri fikrlar', badge: 'Ha yoki yo‘q?', kind: 'mixed', maxScore: 4,
        instruction: 'Fikr to‘g‘ri bo‘lsa «Ha», noto‘g‘ri bo‘lsa «Yo‘q» ni tanlang va to‘g‘rilang.',
        table: { columns: ['№', 'Fikr', 'Ha / Yo‘q', 'To‘g‘ri varianti'], rows: [
          ['1', 'Dunyodagi eng issiq okean — Tinch okean.', sel('f1', YN), area('c1')],
          ['2', 'Eng baland suv qalqishi Tinch okeanda kuzatiladi.', sel('f2', YN), area('c2')],
          ['3', 'Chuqurligi 10 000 m dan ortiq cho‘kmalar faqat Tinch okeanda.', sel('f3', YN), area('c3')],
          ['4', 'Tinch okean dengiz transportida birinchi o‘rinda.', sel('f4', YN), area('c4')],
        ] },
      },
      {
        id: '5.18-t2', n: 2, icon: '🗺', title: '«Kon-Tiki» yo‘li', badge: 'Xarita va marshrut', kind: 'mixed', maxScore: 2,
        instruction: 'Xaritada Xeyerdalning «Kon-Tiki» sali yo‘li ko‘rsatilgan. A va B nuqtalarni aniqlang va savollarga javob bering.',
        figure: 'kontiki518',
        table: { columns: ['Savol', 'Javob'], rows: [
          ['A — qaysi mamlakat qirg‘og‘i?', sel('a', ['Peru', 'Chili', 'Ekvador', 'Meksika'])],
          ['B — qaysi orollar?', sel('b', ['Tuamotu orollari', 'Gavayi orollari', 'Fiji orollari', 'Pasxa oroli'])],
          ['Salni qaysi oqim va shamol olib borgan?', area('flow')],
          ['Xeyerdal nimani isbotlamoqchi bo‘lgan?', area('prove')],
        ] },
      },
      {
        id: '5.18-t3', n: 3, icon: '💡', title: 'Uch okean pasporti', badge: 'Klaster', kind: 'open', maxScore: 4,
        instruction: 'Uch okeanni rejaga ko‘ra taqqoslang.',
        table: { columns: ['Reja', 'Tinch', 'Atlantika', 'Hind'], rows: ['Eng chuqur joyi', 'Ikkita iliq oqimi', 'O‘ziga xos jihati', 'Ekologik muammosi'].map((r, i) => [r, area('t' + i), area('a' + i), area('h' + i)]) },
      },
    ],
    crossword: XW5['5.18'],
    rebus: [{ e: '🐴', note: 'O = A' }, '+', { letter: 'OLL' }],
    research: { text: 'Elektron xaritada Tinch okean tubini ko‘ring: «olovli halqa»dagi cho‘kmalar qayerda joylashgan? 3 tasini yozing.', link: { label: 'GEBCO — okean tubi xaritasi', url: 'https://www.gebco.net/' } },
    reflection: ['Uch okeanni taqqoslayman', 'Marshrutni xaritada o‘qiyman', 'Orol turlarini bilaman'],
    test: [
      { id: 'q1', type: 'single', q: 'Eng baland qalqish qayerda kuzatiladi?', options: ['Fandi qo‘ltig‘ida (Atlantika)', 'Mariana cho‘kmasida', 'Bengaliya qo‘ltig‘ida', 'Peru qirg‘og‘ida'] },
      { id: 'q2', type: 'single', q: 'Dengiz transportida qaysi okean birinchi o‘rinda?', options: ['Atlantika', 'Tinch', 'Hind', 'Shimoliy Muz'] },
      { id: 'q3', type: 'multi', q: 'Orol turlarini kelib chiqishiga ko‘ra belgilang.', options: ['materik orollari', 'vulqon orollari', 'marjon (biogen) orollari', 'cho‘l orollari'] },
      { id: 'q4', type: 'tf', q: 'Tinch okean — eng katta va eng chuqur okean.' },
      { id: 'q5', type: 'tf', q: 'Hind okeanining eng chuqur joyi — Puerto-Riko cho‘kmasi.' },
      { id: 'q6', type: 'match', q: 'Okean va uning eng chuqur joyini moslashtiring.', left: ['Tinch', 'Atlantika', 'Hind'], right: ['Mariana — 11 022 m', 'Puerto-Riko — 8 742 m', 'Zond — 7 729 m'] },
      { id: 'q7', type: 'order', q: 'Okeanlarni maydoni kamayib borishi tartibida joylang.', items: ['Tinch (178,7 mln km²)', 'Atlantika (91,7 mln km²)', 'Hind (76,2 mln km²)'] },
      { id: 'q8', type: 'short', q: '«Kon-Tiki» sali qaysi mamlakat qirg‘og‘idan yo‘lga chiqqan? (bir so‘z)' },
    ],
  },
];
