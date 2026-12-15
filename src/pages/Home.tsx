import { Link } from 'react-router-dom';
import Globe from '../components/Globe';
import { CHAPTERS, TOC } from '../content/chapters';
import { AVAILABLE, TOPICS } from '../content/topics';
import { useAuth } from '../lib/auth';

export default function Home() {
  const { profile, isStaff } = useAuth();
  const cont = profile?.last_topic && AVAILABLE.has(profile.last_topic) ? profile.last_topic : '1.1';
  const tiles = [
    { to: `/mavzu/${cont}`, icon: '🚀', t: 'O‘rganishni boshlash', s: profile?.last_topic ? `Davom etish: ${cont}` : 'I bobdan boshlang' },
    { to: '/daftar', icon: '📒', t: 'Mening ish daftarim', s: 'Topshiriqlar va natijalar' },
    { to: '/oyinlar', icon: '🎮', t: 'Geografik o‘yinlar', s: `${TOPICS.length} mavzu · ${TOPICS.length * 3} ta o‘yin` },
    { to: '/xaritalar', icon: '🗺', t: 'Xaritalar laboratoriyasi', s: 'Koordinata, masshtab, materiklar' },
    { to: '/testlar', icon: '📝', t: 'Bilimlarimni tekshirish', s: '8 xil turdagi savollar' },
    { to: isStaff ? '/oqituvchi' : '/kirish?rol=oqituvchi', icon: '👩‍🏫', t: 'O‘qituvchi kabineti', s: 'Sinf, vazifa, hisobot' },
  ];
  const tasks = TOPICS.reduce((n, t) => n + t.tasks.length, 0);
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b2a55] via-ocean-700 to-[#0d6b6b] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
          <div>
            <span className="chip bg-white/15 text-white">📍 41° sh.k. · 69° sh.u. · 7-sinf</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">GEOGRAFIYA 7<span className="block text-2xl font-bold text-emerald-300 sm:text-3xl">Geoinfografika<span className="mt-1 block text-lg font-semibold tracking-normal text-emerald-100/90 sm:text-xl">Interaktiv ish platformasi</span></span></h1>
            <p className="mt-3 font-display text-lg font-bold tracking-wide text-sky-200">Xarita • Tadqiqot • Mantiq • Kashfiyot</p>
            <p className="mt-4 max-w-xl text-white/85">«Geografiya — 7-sinf uchun interaktiv ish daftari» asosidagi raqamli platforma: mavzularni o‘rganing, topshiriqlarni bajaring, krossvord va rebuslarni yeching, xaritalar bilan ishlang — natijalaringiz avtomatik saqlanadi.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={`/mavzu/${cont}`} className="btn bg-emerald-400 px-6 py-3.5 text-base text-[#06301f] shadow-lg hover:bg-emerald-300">🌍 Geografiyani kashf etishni boshlang!</Link>
              {!profile && <Link to="/kirish" className="btn border border-white/40 bg-white/10 px-5 py-3.5 text-base text-white hover:bg-white/20">Kirish</Link>}
            </div>
          </div>
          <div className="flex justify-center"><div className="animate-floaty"><Globe size={400} /></div></div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {tiles.map((t) => (
            <Link key={t.t} to={t.to} className="card group p-4 transition hover:-translate-y-1 hover:border-ocean-300">
              <div className="text-3xl transition group-hover:scale-110">{t.icon}</div>
              <div className="mt-2 font-bold leading-tight">{t.t}</div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.s}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-extrabold sm:text-3xl">Kitob boblari</h2><p className="text-slate-600 dark:text-slate-400">Mavzular darslikdagi tartibda — asl raqamlash saqlangan.</p></div>
          <Link to="/mavzular" className="btn-ghost">To‘liq mundarija →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {CHAPTERS.map((c) => {
            const all = TOC.filter((t) => t.chapter === c.n);
            const av = all.filter((t) => AVAILABLE.has(t.id)).length;
            return (
              <Link key={c.n} to={`/mavzular#bob-${c.n}`} className="card overflow-hidden transition hover:-translate-y-1">
                <div className="h-2" style={{ background: c.color }} />
                <div className="p-4">
                  <div className="font-display text-3xl font-extrabold" style={{ color: c.color }}>{c.roman}</div>
                  <div className="font-bold">{c.title}</div>
                  <p className="mt-1 line-clamp-3 text-xs text-slate-600 dark:text-slate-400">{c.summary}</p>
                  <div className="mt-3 text-xs font-semibold">{all.length} mavzu · {av === all.length ? <span className="text-emerald-600">to‘liq ochiq</span> : av ? `${av} tasi ochiq` : <span className="text-slate-400">keyingi bosqichda</span>}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-[#0a1a31]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Har bir mavzu — bir xil yo‘l</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">tushun → tahlil qil → qo‘lla → yarat → baho ber</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[['🔑', 'Tushunchalar'], ['🧭', 'G‘oya sxemasi'], ['📊', 'Infografika'], ['🧠', 'Mantiqiy topshiriq'], ['🗺', 'Xarita va jadval'], ['💡', 'Muammoli vaziyat'], ['🧩', 'Krossvord'], ['🎯', 'Rebus'], ['🔍', 'Mustaqil izlanish'], ['🎮', 'O‘yinlar'], ['📝', 'Test'], ['✍', 'Refleksiya']].map(([i, t]) => (
                <div key={t} className="rounded-xl bg-slate-50 p-3 text-center text-sm font-semibold dark:bg-slate-800/50"><div className="text-2xl">{i}</div>{t}</div>
              ))}
            </div>
          </div>
          <div className="grid content-center gap-4 sm:grid-cols-2">
            {[[`${TOC.length}`, 'mavzu kitob mundarijasida'], [`${TOPICS.length}`, 'mavzu hozir to‘liq raqamli'], [`${tasks}`, 'interaktiv topshiriq'], [`${TOPICS.length * 3}`, 'mavzuga oid elektron o‘yin']].map(([n, t]) => (
              <div key={t} className="card p-5"><div className="font-display text-4xl font-extrabold text-ocean-600 dark:text-ocean-300">{n}</div><div className="text-sm text-slate-600 dark:text-slate-400">{t}</div></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
