import { lazy, Suspense, useEffect } from 'react';
import { Link, MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './lib/auth';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import { GamesPage, ResearchPage, TestsPage, TopicsPage, WorkbookPage } from './pages/Lists';

const TopicPage = lazy(() => import('./pages/TopicPage'));
const MapLab = lazy(() => import('./pages/MapLab'));
const StudentCabinet = lazy(() => import('./pages/StudentCabinet'));
const TeacherCabinet = lazy(() => import('./pages/TeacherCabinet'));
const Methodology = lazy(() => import('./pages/Methodology'));
const Profile = lazy(() => import('./pages/Profile'));
const Glossary = lazy(() => import('./pages/Glossary'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      let n = 0;
      const tryScroll = () => { const el = document.getElementById(decodeURIComponent(hash.slice(1))); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); else if (n++ < 20) setTimeout(tryScroll, 100); };
      tryScroll();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/* Xavfsiz marshrutlash: sahifa manzili (location) umuman yo‘q bo‘lgan joylarda ham ishlaydi —
   telefondagi fayl ko‘rgichlar, sandbox oynalar, file:// va oddiy sayt. Imkon bo‘lsa holat #/yo‘l ko‘rinishida manzilga yoziladi. */
function readHash(): string {
  try { const h = window.location.hash; return h.startsWith('#/') ? h.slice(1) : '/'; } catch { return '/'; }
}
function HashSync() {
  const loc = useLocation();
  const nav = useNavigate();
  useEffect(() => {
    try {
      const want = '#' + loc.pathname + (loc.hash || '');
      if (window.location.hash !== want) window.history.replaceState(null, '', want);
    } catch { /* manzilni o‘zgartirib bo‘lmaydi — xotirada davom etamiz */ }
  }, [loc]);
  useEffect(() => {
    const on = () => { const h = readHash(); if (h !== loc.pathname + (loc.hash || '')) nav(h); };
    try { window.addEventListener('hashchange', on); } catch { /* ignore */ }
    return () => { try { window.removeEventListener('hashchange', on); } catch { /* ignore */ } };
  }, [loc, nav]);
  return null;
}

function NotFound() {
  return <div className="px-4 py-20 text-center"><div className="text-5xl">🧭</div><h1 className="mt-3 text-2xl font-extrabold">Sahifa topilmadi</h1><Link to="/" className="btn-primary mt-5">Bosh sahifaga</Link></div>;
}

export default function App() {
  return (
    <AuthProvider>
      <MemoryRouter initialEntries={[readHash()]}>
        <HashSync />
        <ScrollManager />
        <Layout>
          <Suspense fallback={<div className="grid place-items-center py-24 text-4xl">🌍</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/kirish" element={<Login />} />
              <Route path="/mavzular" element={<TopicsPage />} />
              <Route path="/mavzu/:id" element={<TopicPage />} />
              <Route path="/oyinlar" element={<GamesPage />} />
              <Route path="/xaritalar" element={<MapLab />} />
              <Route path="/testlar" element={<TestsPage />} />
              <Route path="/izlanish" element={<ResearchPage />} />
              <Route path="/daftar" element={<WorkbookPage />} />
              <Route path="/kabinet" element={<StudentCabinet />} />
              <Route path="/oqituvchi" element={<TeacherCabinet />} />
              <Route path="/metodika" element={<Methodology />} />
              <Route path="/profil" element={<Profile />} />
              <Route path="/lugat" element={<Glossary />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </MemoryRouter>
    </AuthProvider>
  );
}
