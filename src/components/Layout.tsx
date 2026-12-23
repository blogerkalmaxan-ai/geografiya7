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
      <footer className="no-print mt-16 border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p className="font-semibold">GEOGRAFIYA 7 — Geoinfografika: interaktiv ish platformasi · Xarita • Tadqiqot • Mantiq • Kashfiyot</p>
        <p className="mt-1">«Geografiya — 7-sinf uchun interaktiv ish daftari» asosida · M. M. Avezov, K. A. Abduhaliqov · Toshkent, 2026</p>
        <p className="mt-4 border-t border-slate-200 pt-4 font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300">
          Platforma asoschisi: Abduhaliqov Kalmaxan
        </p>
        <p className="mt-1 text-xs text-slate-400">Versiya {__APP_VERSION__}{__APP_BUILT__ ? ` · ${__APP_BUILT__}` : ''}</p>
      </footer>
    </div>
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
