import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { callAccounts, studentEmail, supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';

export default function Login() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState<'student' | 'teacher'>(params.get('rol') === 'oqituvchi' ? 'teacher' : 'student');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [f, setF] = useState({ code: '', login: '', pin: '', email: '', password: '', name: '', school: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();
  const { refresh } = useAuth();
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const NET = 'Serverga ulanib bo‘lmadi. Internet yoqilganini tekshiring va faylni oddiy brauzerda (Chrome, Safari) oching — Telegram yoki boshqa ilova ichidagi ko‘rish oynasida kirish ishlamaydi.';
  const isNet = (err: any) => !!err && (err.status === 0 || /fetch|network|load failed|NetworkError/i.test(String(err.message ?? err)));
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(null);
    try {
      if (tab === 'student') {
        const { error } = await supabase.auth.signInWithPassword({ email: studentEmail(f.login, f.code), password: f.pin.trim() });
        if (error) throw new Error(isNet(error) ? NET : 'Sinf kodi, login yoki PIN noto‘g‘ri. O‘qituvchingizdan tekshirib oling.');
        await refresh(); nav('/kabinet');
      } else {
        if (mode === 'up') await callAccounts({ action: 'register_teacher', email: f.email, password: f.password, full_name: f.name, school: f.school });
        const { error } = await supabase.auth.signInWithPassword({ email: f.email.trim().toLowerCase(), password: f.password });
        if (error) throw new Error(isNet(error) ? NET : 'Email yoki parol noto‘g‘ri.');
        await refresh(); nav('/oqituvchi');
      }
    } catch (e: any) { setErr(isNet(e) ? NET : e.message); }
    setBusy(false);
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
      <div className="hidden flex-col justify-center md:flex">
        <h1 className="text-4xl font-extrabold">Xush kelibsiz! 🌍</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">O‘quvchilar sinf kodi, login va PIN bilan kiradi — bularni o‘qituvchi beradi. O‘qituvchilar email orqali ro‘yxatdan o‘tib, sinf yaratadi.</p>
        <ul className="mt-6 space-y-2 text-sm">
          <li>✅ Natijalar bulutda avtomatik saqlanadi</li>
          <li>✅ Keyingi safar oxirgi mavzudan davom etasiz</li>
          <li>✅ Javob kalitlari faqat o‘qituvchiga ko‘rinadi</li>
        </ul>
      </div>
      <div className="card p-6">
        <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {([['student', '🎒 O‘quvchi'], ['teacher', '👩‍🏫 O‘qituvchi']] as const).map(([k, l]) => (
            <button key={k} onClick={() => { setTab(k); setErr(null); }} className={`rounded-lg py-2 text-sm font-bold transition ${tab === k ? 'bg-white shadow dark:bg-slate-700' : 'text-slate-500'}`}>{l}</button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-3">
          {tab === 'student' ? (
            <>
              <div><label className="label">Sinf kodi</label><input className="input font-mono uppercase" required value={f.code} onChange={set('code')} placeholder="masalan, K7B4QX" /></div>
              <div><label className="label">Login</label><input className="input" required autoCapitalize="none" value={f.login} onChange={set('login')} placeholder="masalan, aziza45" /></div>
              <div><label className="label">PIN (6 raqam)</label><input className="input font-mono tracking-[.4em]" required inputMode="numeric" maxLength={6} value={f.pin} onChange={set('pin')} placeholder="••••••" /></div>
            </>
          ) : (
            <>
              {mode === 'up' && (
                <>
                  <div><label className="label">Ism-familiya</label><input className="input" required value={f.name} onChange={set('name')} /></div>
                  <div><label className="label">Maktab (ixtiyoriy)</label><input className="input" value={f.school} onChange={set('school')} /></div>
                </>
              )}
              <div><label className="label">Email</label><input className="input" type="email" required value={f.email} onChange={set('email')} /></div>
              <div><label className="label">Parol</label><input className="input" type="password" required minLength={6} value={f.password} onChange={set('password')} /></div>
            </>
          )}
          {err && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-900/30 dark:text-rose-200">{err}</div>}
          <button className="btn-primary w-full !py-3" disabled={busy}>{busy ? 'Kutilmoqda…' : tab === 'teacher' && mode === 'up' ? 'Ro‘yxatdan o‘tish' : 'Kirish'}</button>
          {tab === 'teacher' && (
            <p className="text-center text-sm">
              {mode === 'in' ? 'Akkauntingiz yo‘qmi? ' : 'Akkauntingiz bormi? '}
              <button type="button" className="font-semibold text-ocean-600" onClick={() => setMode(mode === 'in' ? 'up' : 'in')}>{mode === 'in' ? 'O‘qituvchi sifatida ro‘yxatdan o‘ting' : 'Kirish'}</button>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
