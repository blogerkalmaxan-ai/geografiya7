import { useState } from 'react';
import { useAuth, useTheme } from '../lib/auth';
import { supabase } from '../lib/supabase';
import { PageHead, RequireLogin } from '../components/Layout';

export default function Profile() {
  const { profile, session, refresh, isStaff } = useAuth();
  const { dark, toggle } = useTheme();
  const [name, setName] = useState(profile?.full_name ?? '');
  const [school, setSchool] = useState(profile?.school ?? '');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  if (!session || !profile) return <div className="px-4 py-16"><RequireLogin what="Profil" /></div>;
  async function save() {
    const { error } = await supabase.from('profiles').update({ full_name: name.trim(), school: school.trim() || null }).eq('id', profile!.id);
    setMsg(error ? error.message : 'Saqlandi ✓'); refresh();
  }
  async function changePw() {
    const { error } = await supabase.auth.updateUser({ password: pw });
    setMsg(error ? error.message : 'Parol yangilandi ✓'); setPw('');
  }
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PageHead title="Profil va sozlamalar" sub={isStaff ? 'O‘qituvchi akkaunti' : `O‘quvchi · login: ${profile.login}`} />
      <div className="space-y-5">
        <div className="card space-y-3 p-5">
          <h2 className="font-bold">Shaxsiy ma’lumotlar</h2>
          <div><label className="label">Ism-familiya</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
          {isStaff && <div><label className="label">Maktab</label><input className="input" value={school} onChange={(e) => setSchool(e.target.value)} /></div>}
          {isStaff && <div><label className="label">Email</label><input className="input" disabled value={session.user.email ?? ''} /></div>}
          <button className="btn-primary" onClick={save} disabled={name.trim().length < 3}>Saqlash</button>
        </div>
        <div className="card flex items-center justify-between p-5">
          <div><h2 className="font-bold">Ko‘rinish</h2><p className="text-sm text-slate-500">Qorong‘i yoki yorug‘ rejim</p></div>
          <button className="btn-ghost" onClick={toggle}>{dark ? '☀️ Yorug‘ rejim' : '🌙 Qorong‘i rejim'}</button>
        </div>
        {isStaff ? (
          <div className="card space-y-3 p-5">
            <h2 className="font-bold">Parolni o‘zgartirish</h2>
            <input className="input" type="password" minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="yangi parol (kamida 6 belgi)" />
            <button className="btn-primary" disabled={pw.length < 6} onClick={changePw}>Yangilash</button>
          </div>
        ) : (
          <div className="card p-5 text-sm"><h2 className="font-bold">PIN-kod</h2><p className="mt-1 text-slate-600 dark:text-slate-400">PIN-kodni unutsangiz, o‘qituvchingiz yangisini beradi.</p></div>
        )}
        {msg && <p className="font-semibold text-emerald-600">{msg}</p>}
      </div>
    </div>
  );
}
