import UpdateBanner from './UpdateBanner';
import { useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth, useTheme } from '../lib/auth';

const NAV = [
  { to: '/mavzular', label: 'Mavzular' },
  { to: '/oyinlar', label: 'O‘yinlar' },
  { to: '/xaritalar', label: 'Xaritalar lab' },
  { to: '/testlar', label: 'Testlar' },
  { to: '/izlanish', label: 'Izlanish' },
  { to: '/lugat', label: 'Lug‘at' },
];

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-ocean-500 to-leaf-500 text-lg shadow-md">🌍</span>
      <span className="leading-tight">
        <span className="block font-display text-[15px] font-extrabold tracking-tight">GEOGRAFIYA 7</span>
        {!small && <span className="block text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500 dark:text-slate-400">Geoinfografika</span>}
        {!small && <span className="block text-[9.5px] font-medium tracking-[.04em] text-slate-500 dark:text-slate-400">Interaktiv ish platformasi</span>}
      </span>
    </Link>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { profile, signOut, isStaff } = useAuth();
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const cabinet = isStaff ? '/oqituvchi' : '/kabinet';

  const links = [...NAV, ...(profile ? [{ to: cabinet, label: isStaff ? 'O‘qituvchi kabineti' : 'Kabinetim' }] : [])];

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-[#071428]/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
          <Logo />
          <nav className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-ocean-50 text-ocean-700 dark:bg-ocean-900/50 dark:text-ocean-200' : 'text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggle} aria-label="Rejimni almashtirish" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-lg dark:border-slate-700">{dark ? '☀️' : '🌙'}</button>
            {profile ? (
              <div className="hidden items-center gap-2 sm:flex">
                <Link to="/profil" className="flex items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-1.5 text-sm font-semibold dark:border-slate-700">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-ocean-100 text-xs font-bold text-ocean-700 dark:bg-ocean-900 dark:text-ocean-200">{profile.full_name.split(' ').map((p) => p[0]).slice(0, 2).join('')}</span>
                  <span className="max-w-[140px] truncate">{profile.full_name}</span>
                </Link>
                <button className="btn-ghost !px-3" onClick={async () => { await signOut(); nav('/'); }}>Chiqish</button>
              </div>
            ) : (
              <Link to="/kirish" className="btn-primary hidden sm:inline-flex">Kirish</Link>
            )}
            <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 lg:hidden dark:border-slate-700" onClick={() => setOpen(!open)} aria-label="Menyu">☰</button>
          </div>
        </div>
        {open && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-[#071428]">
            <div className="grid gap-1">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">{l.label}</NavLink>
              ))}
              {profile ? (
                <>
                  <NavLink to="/profil" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">Profil va sozlamalar</NavLink>
                  <button className="rounded-lg px-3 py-2.5 text-left font-semibold text-rose-600" onClick={async () => { setOpen(false); await signOut(); nav('/'); }}>Chiqish</button>
                </>
              ) : (
                <Link to="/kirish" onClick={() => setOpen(false)} className="btn-primary mt-2">Kirish</Link>
              )}
            </div>
          </div>
        )}
      </header>
      <main>{children}</main>
      <UpdateBanner />
      <Footer />
    </div>
  );
}

function FootLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className="flex items-center gap-2 text-slate-200 transition hover:text-white">
        <span className="h-1 w-1 rounded-full bg-ocean-400" />
        {children}
      </Link>
    </li>
  );
}

function FootCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-ocean-400">
        <span className="h-px w-5 bg-ocean-400/50" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function Footer() {
  const { profile } = useAuth();
  return (
    <footer className="no-print mt-16 bg-[#0a1f44] text-sm text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-8">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-ocean-500 to-leaf-500 text-2xl shadow-md">🌍</span>
            <div>
              <p className="font-display text-lg font-extrabold text-white">GEOGRAFIYA 7 · Geoinfografika</p>
              <p className="mt-1 italic text-ocean-400">Interaktiv ish platformasi — 7-sinf geografiya ish daftarining raqamli ko‘rinishi.</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-slate-400">Xarita • Tadqiqot • Mantiq • Kashfiyot</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-3">
          <FootCol title="Navigatsiya">
            <ul className="space-y-3">
              <FootLink to="/">Bosh sahifa</FootLink>
              <FootLink to="/mavzular">Mavzular</FootLink>
              <FootLink to="/daftar">Ish daftari</FootLink>
              <FootLink to="/testlar">Testlar</FootLink>
            </ul>
          </FootCol>
          <FootCol title="O‘rganish">
            <ul className="space-y-3">
              <FootLink to="/oyinlar">O‘yinlar</FootLink>
              <FootLink to="/xaritalar">Xaritalar lab</FootLink>
              <FootLink to="/izlanish">Izlanish</FootLink>
              <FootLink to="/lugat">Lug‘at</FootLink>
              <FootLink to={profile ? '/profil' : '/kirish'}>{profile ? 'Profil' : 'Kirish'}</FootLink>
            </ul>
          </FootCol>
          <FootCol title="Kitob haqida">
            <p className="font-semibold text-white">«Geografiya — 7-sinf uchun interaktiv ish daftari»</p>
            <p className="mt-2">Mualliflar: M. M. Avezov, K. A. Abduhaliqov</p>
            <p className="mt-1">Toshkent, 2026</p>
          </FootCol>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-white/10 py-6 text-xs text-slate-400">
          <p>© 2026 GEOGRAFIYA 7 — Geoinfografika. Barcha huquqlar himoyalangan.</p>
          <div className="text-left sm:text-right">
            <p><span className="font-bold text-slate-200">GEOGRAFIYA 7</span> · Interaktiv ish platformasi</p>
            <p className="mt-1">Platforma asoschisi: Abduhaliqov Kalmaxan</p>
            <p className="mt-1 text-slate-500">Versiya {__APP_VERSION__}{__APP_BUILT__ ? ` · ${__APP_BUILT__}` : ''}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-slate-600 dark:text-slate-400">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

export function RequireLogin({ what = 'Bu bo‘lim' }: { what?: string }) {
  return (
    <div className="card mx-auto max-w-lg p-8 text-center">
      <div className="text-4xl">🔐</div>
      <h2 className="mt-3 text-xl font-bold">{what} uchun tizimga kiring</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Natijalaringiz saqlanishi va o‘qituvchingiz ko‘rishi uchun o‘z akkauntingiz bilan kiring.</p>
      <Link to="/kirish" className="btn-primary mt-5">Kirish</Link>
    </div>
  );
}
