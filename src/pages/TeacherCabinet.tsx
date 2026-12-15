import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import { useAuth } from '../lib/auth';
import { callAccounts, effective, randomCode, supabase, type Profile, type Submission } from '../lib/supabase';
import { TOPICS, topicById } from '../content/topics';
import { PageHead, RequireLogin } from '../components/Layout';

type Cls = { id: string; name: string; school: string | null; code: string; created_at: string };
type Group = { id: string; class_id: string; name: string };
type Asg = { id: string; class_id: string; group_id: string | null; topic_id: string; kind: string; title: string; note: string | null; due_at: string | null; created_at: string };
type Attempt = { user_id: string; activity_id: string; score: number; max_score: number; wrong_items: string[]; created_at: string };
type Game = { user_id: string; game: string; topic_id: string; score: number; max_score: number };

const TABS = [['students', '👥 O‘quvchilar'], ['results', '📊 Natijalar'], ['review', '✅ Tekshirish'], ['errors', '🔎 Xatolar tahlili'], ['assign', '📌 Vazifalar'], ['groups', '🧩 Guruhlar'], ['reports', '📥 Hisobotlar']] as const;
type Tab = (typeof TABS)[number][0];

export function activityLabel(id: string) {
  const [tid, suf] = id.split('-');
  const t = topicById(tid);
  const task = t?.tasks.find((x) => x.id === id);
  return `${tid} · ${task ? `${task.n}-topshiriq (${task.title})` : suf === 'xw' ? 'Krossvord' : suf === 'rebus' ? 'Rebus' : suf === 'test' ? 'Test' : 'Taqqoslash jadvali'}`;
}
const OPEN_IDS = new Set(TOPICS.flatMap((t) => t.tasks.filter((x) => x.kind !== 'auto').map((x) => x.id)));

export default function TeacherCabinet() {
  const { profile, session, isStaff, loading } = useAuth();
  const [classes, setClasses] = useState<Cls[]>([]);
  const [cid, setCid] = useState<string>('');
  const [tab, setTab] = useState<Tab>('students');
  const [students, setStudents] = useState<Profile[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [subs, setSubs] = useState<Submission[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [asg, setAsg] = useState<Asg[]>([]);
  const [newCls, setNewCls] = useState({ name: '', school: '' });
  const [detail, setDetail] = useState<Profile | null>(null);

  const loadClasses = useCallback(async () => {
    if (!session) return;
    const q = supabase.from('classes').select('*').order('created_at');
    const { data } = profile?.role === 'admin' ? await q : await q.eq('teacher_id', session.user.id);
    setClasses(data ?? []);
    setCid((c) => c || data?.[0]?.id || '');
  }, [session, profile]);
  useEffect(() => { loadClasses(); }, [loadClasses]);

  const loadClass = useCallback(async () => {
    if (!cid) { setStudents([]); return; }
    const [{ data: st }, { data: gr }, { data: as }] = await Promise.all([
      supabase.from('profiles').select('*').eq('class_id', cid).eq('role', 'student').order('full_name'),
      supabase.from('groups').select('*').eq('class_id', cid).order('name'),
      supabase.from('assignments').select('*').eq('class_id', cid).order('created_at', { ascending: false }),
    ]);
    setStudents((st as Profile[]) ?? []); setGroups(gr ?? []); setAsg(as ?? []);
    const ids = (st ?? []).map((s) => s.id);
    if (ids.length) {
      const [{ data: su }, { data: at }, { data: ga }] = await Promise.all([
        supabase.from('submissions').select('*').in('user_id', ids),
        supabase.from('attempts').select('user_id,activity_id,score,max_score,wrong_items,created_at').in('user_id', ids),
        supabase.from('game_scores').select('user_id,game,topic_id,score,max_score').in('user_id', ids),
      ]);
      setSubs((su as Submission[]) ?? []); setAttempts(at ?? []); setGames(ga ?? []);
    } else { setSubs([]); setAttempts([]); setGames([]); }
  }, [cid]);
  useEffect(() => { loadClass(); }, [loadClass]);

  if (loading) return null;
  if (!session) return <div className="px-4 py-16"><RequireLogin what="O‘qituvchi kabineti" /></div>;
  if (!isStaff) return <Navigate to="/kabinet" replace />;

  const cls = classes.find((c) => c.id === cid);
  async function createClass(e: React.FormEvent) {
    e.preventDefault();
    if (!newCls.name.trim()) return;
    for (let i = 0; i < 4; i++) {
      const { data, error } = await supabase.from('classes').insert({ teacher_id: session!.user.id, name: newCls.name.trim(), school: newCls.school.trim() || profile?.school || null, code: randomCode() }).select().single();
      if (!error) { setNewCls({ name: '', school: '' }); await loadClasses(); setCid(data.id); return; }
    }
    alert('Sinf yaratib bo‘lmadi');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageHead title="O‘qituvchi kabineti" sub={`${profile?.full_name}${profile?.school ? ' · ' + profile.school : ''}`}>
        <Link to="/metodika" className="btn-ghost">📘 Metodik qo‘llanma va javoblar</Link>
      </PageHead>

      <div className="card mb-6 flex flex-wrap items-end gap-4 p-4">
        <div className="min-w-[220px]">
          <label className="label">Sinf</label>
          <select className="input" value={cid} onChange={(e) => setCid(e.target.value)}>
            {!classes.length && <option value="">— sinf yo‘q —</option>}
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}{c.school ? ` · ${c.school}` : ''}</option>)}
          </select>
        </div>
        {cls && <div><div className="label">Sinf kodi (o‘quvchilar kirishi uchun)</div><div className="rounded-xl bg-ocean-50 px-4 py-2 font-mono text-xl font-extrabold tracking-[.2em] text-ocean-700 dark:bg-ocean-900/40 dark:text-ocean-200">{cls.code}</div></div>}
        <form onSubmit={createClass} className="ml-auto flex flex-wrap items-end gap-2">
          <div><label className="label">Yangi sinf</label><input className="input" placeholder="masalan, 7-B" value={newCls.name} onChange={(e) => setNewCls({ ...newCls, name: e.target.value })} /></div>
          <div><label className="label">Maktab</label><input className="input" placeholder="ixtiyoriy" value={newCls.school} onChange={(e) => setNewCls({ ...newCls, school: e.target.value })} /></div>
          <button className="btn-primary">+ Sinf yaratish</button>
        </form>
      </div>

      {!cls ? (
        <div className="card p-10 text-center"><div className="text-5xl">🏫</div><h2 className="mt-3 text-xl font-bold">Birinchi sinfingizni yarating</h2><p className="mt-1 text-slate-600 dark:text-slate-400">Sinf yaratilgach, o‘quvchilarni qo‘shasiz va ularga login/PIN tarqatasiz.</p></div>
      ) : (
        <>
          <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
            {TABS.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition ${tab === k ? 'bg-ink text-white dark:bg-ocean-600' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300'}`}>{l}{k === 'review' ? ` (${subs.filter((s) => OPEN_IDS.has(s.activity_id) && s.teacher_score == null).length})` : ''}</button>)}
          </div>
          {tab === 'students' && <StudentsTab cls={cls} students={students} groups={groups} subs={subs} reload={loadClass} onOpen={setDetail} />}
          {tab === 'results' && <ResultsTab students={students} subs={subs} games={games} groups={groups} onOpen={setDetail} />}
          {tab === 'review' && <ReviewTab students={students} subs={subs} reload={loadClass} />}
          {tab === 'errors' && <ErrorsTab students={students} subs={subs} attempts={attempts} />}
          {tab === 'assign' && <AssignTab cls={cls} groups={groups} asg={asg} students={students} subs={subs} reload={loadClass} uid={session.user.id} />}
          {tab === 'groups' && <GroupsTab cls={cls} groups={groups} students={students} reload={loadClass} />}
          {tab === 'reports' && <ReportsTab cls={cls} students={students} subs={subs} games={games} groups={groups} />}
        </>
      )}
      {detail && <StudentDetail st={detail} subs={subs.filter((s) => s.user_id === detail.id)} attempts={attempts.filter((a) => a.user_id === detail.id)} games={games.filter((g) => g.user_id === detail.id)} onClose={() => setDetail(null)} reload={loadClass} />}
    </div>
  );
}

const pctOf = (ss: Submission[]) => { const m = ss.reduce((a, s) => a + Number(s.max_score), 0); return m ? Math.round((ss.reduce((a, s) => a + effective(s), 0) / m) * 100) : null; };
const gradedOnly = (ss: Submission[]) => ss.filter((s) => !(OPEN_IDS.has(s.activity_id) && s.teacher_score == null && s.best_score == null));

/* ───── O‘quvchilar ───── */
function StudentsTab({ cls, students, groups, subs, reload, onOpen }: { cls: Cls; students: Profile[]; groups: Group[]; subs: Submission[]; reload: () => void; onOpen: (p: Profile) => void }) {
  const [names, setNames] = useState('');
  const [gid, setGid] = useState('');
  const [busy, setBusy] = useState(false);
  const [creds, setCreds] = useState<{ full_name: string; login: string; pin: string }[]>([]);
  const [err, setErr] = useState<string | null>(null);
  async function add() {
    setBusy(true); setErr(null);
    try {
      const r = await callAccounts<{ created: typeof creds; failed: string[] }>({ action: 'create_students', class_id: cls.id, names: names.split('\n'), group_id: gid || null });
      setCreds(r.created); setNames(''); if (r.failed.length) setErr(`Yaratilmadi: ${r.failed.join(', ')}`); reload();
    } catch (e: any) { setErr(e.message); }
    setBusy(false);
  }
  async function reset(p: Profile) {
    if (!confirm(`${p.full_name} uchun yangi PIN yaratilsinmi?`)) return;
    try { const r = await callAccounts<{ login: string; pin: string }>({ action: 'reset_pin', student_id: p.id }); setCreds([{ full_name: p.full_name, login: r.login, pin: r.pin }]); } catch (e: any) { alert(e.message); }
  }
  async function del(p: Profile) {
    if (!confirm(`${p.full_name} akkaunti va barcha natijalari o‘chirilsinmi? Bu amalni qaytarib bo‘lmaydi.`)) return;
    try { await callAccounts({ action: 'delete_student', student_id: p.id }); reload(); } catch (e: any) { alert(e.message); }
  }
  async function setGroup(p: Profile, g: string) { await supabase.from('profiles').update({ group_id: g || null }).eq('id', p.id); reload(); }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 dark:bg-slate-800/60"><tr><th className="px-4 py-3">O‘quvchi</th><th>Login</th><th>Guruh</th><th>Faoliyat</th><th>O‘zlashtirish</th><th>Oxirgi mavzu</th><th /></tr></thead>
          <tbody>
            {students.map((s) => { const ss = subs.filter((x) => x.user_id === s.id); const p = pctOf(gradedOnly(ss)); return (
              <tr key={s.id} className="border-t border-slate-100 dark:border-slate-700/60">
                <td className="px-4 py-2.5"><button className="font-semibold hover:text-ocean-600" onClick={() => onOpen(s)}>{s.full_name}</button></td>
                <td className="font-mono">{s.login}</td>
                <td><select className="input !w-32 !py-1" value={s.group_id ?? ''} onChange={(e) => setGroup(s, e.target.value)}><option value="">—</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></td>
                <td>{ss.length}</td>
                <td>{p == null ? '—' : <span className={`chip ${p >= 85 ? 'bg-emerald-100 text-emerald-800' : p >= 55 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>{p}%</span>}</td>
                <td className="font-mono">{s.last_topic ?? '—'}</td>
                <td className="whitespace-nowrap pr-3 text-right"><button className="text-xs font-semibold text-ocean-600" onClick={() => reset(s)}>PIN</button> · <button className="text-xs font-semibold text-rose-600" onClick={() => del(s)}>O‘chirish</button></td>
              </tr>
            ); })}
            {!students.length && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">Hali o‘quvchi qo‘shilmagan. O‘ng tomondagi shakldan foydalaning.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="space-y-4">
        <div className="card space-y-3 p-5">
          <h3 className="font-bold">O‘quvchilarni qo‘shish</h3>
          <p className="text-xs text-slate-500">Har qatorga bitta ism-familiya. Har biriga login va 6 xonali PIN avtomatik yaratiladi.</p>
          <textarea className="input" rows={6} value={names} onChange={(e) => setNames(e.target.value)} placeholder={'Aliyeva Madina\nKarimov Jasur\n…'} />
          <select className="input" value={gid} onChange={(e) => setGid(e.target.value)}><option value="">Guruhsiz</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select>
          <button className="btn-primary w-full" disabled={busy || !names.trim()} onClick={add}>{busy ? 'Yaratilmoqda…' : 'Akkauntlarni yaratish'}</button>
          {err && <p className="text-sm text-rose-600">{err}</p>}
        </div>
        {creds.length > 0 && (
          <div className="card p-5" id="creds">
            <div className="mb-2 flex items-center justify-between"><h3 className="font-bold">🔑 Kirish ma’lumotlari</h3><button className="btn-ghost !py-1 no-print" onClick={() => printCreds(cls, creds)}>🖨 Chop etish</button></div>
            <p className="mb-2 text-xs text-amber-700 dark:text-amber-300">PIN faqat hozir ko‘rsatiladi — chop eting yoki ko‘chirib oling.</p>
            <table className="w-full text-sm"><tbody>{creds.map((c) => <tr key={c.login} className="border-t border-slate-100 dark:border-slate-700"><td className="py-1.5">{c.full_name}</td><td className="font-mono">{c.login}</td><td className="font-mono font-bold">{c.pin}</td></tr>)}</tbody></table>
            <p className="mt-2 text-xs">Sinf kodi: <b className="font-mono">{cls.code}</b></p>
          </div>
        )}
      </div>
    </div>
  );
}

function printCreds(cls: Cls, creds: { full_name: string; login: string; pin: string }[]) {
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(`<html><head><title>Kirish kartochkalari</title><style>body{font-family:Inter,Arial,sans-serif;margin:24px}.g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.c{border:2px dashed #94a3b8;border-radius:12px;padding:14px}.t{font-weight:800;font-size:13px;color:#1670d8}.n{font-size:17px;font-weight:700;margin:6px 0}.r{font-family:monospace;font-size:15px}</style></head><body><h2>GEOGRAFIYA 7 — ${cls.name} · kirish kartochkalari</h2><div class="g">${creds.map((c) => `<div class="c"><div class="t">GEOGRAFIYA 7 · Geoinfografika</div><div class="n">${c.full_name}</div><div class="r">Sinf kodi: <b>${cls.code}</b></div><div class="r">Login: <b>${c.login}</b></div><div class="r">PIN: <b>${c.pin}</b></div><div style="font-size:11px;color:#64748b;margin-top:6px">Saytga kiring → «Kirish» → «O‘quvchi»</div></div>`).join('')}</div><script>window.onload=()=>window.print()</script></body></html>`);
  w.document.close();
}

/* ───── Natijalar matritsasi ───── */
function ResultsTab({ students, subs, games, groups, onOpen }: { students: Profile[]; subs: Submission[]; games: Game[]; groups: Group[]; onOpen: (p: Profile) => void }) {
  const [g, setG] = useState('');
  const list = students.filter((s) => !g || s.group_id === g);
  const cell = (sid: string, tid: string) => pctOf(gradedOnly(subs.filter((x) => x.user_id === sid && x.topic_id === tid)));
  const color = (p: number | null) => (p == null ? 'bg-slate-50 text-slate-400 dark:bg-slate-800/40' : p >= 85 ? 'bg-emerald-100 text-emerald-800' : p >= 55 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800');
  return (
    <div className="card overflow-x-auto p-4">
      <div className="mb-3 flex items-center gap-3"><span className="text-sm font-semibold">Guruh:</span><select className="input !w-48" value={g} onChange={(e) => setG(e.target.value)}><option value="">Butun sinf</option>{groups.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
      <table className="w-full min-w-[720px] text-sm">
        <thead><tr className="text-xs text-slate-500"><th className="py-2 text-left">O‘quvchi</th>{TOPICS.map((t) => <th key={t.id} className="font-mono">{t.id}</th>)}<th>O‘yinlar</th><th>Jami</th></tr></thead>
        <tbody>
          {list.map((s) => { const tot = pctOf(gradedOnly(subs.filter((x) => x.user_id === s.id))); return (
            <tr key={s.id} className="border-t border-slate-100 dark:border-slate-700/60">
              <td className="py-2"><button className="font-semibold hover:text-ocean-600" onClick={() => onOpen(s)}>{s.full_name}</button></td>
              {TOPICS.map((t) => { const p = cell(s.id, t.id); return <td key={t.id} className="p-1 text-center"><span className={`block rounded-md px-1 py-1 text-xs font-bold ${color(p)}`}>{p == null ? '—' : `${p}%`}</span></td>; })}
              <td className="text-center">{games.filter((x) => x.user_id === s.id).length}</td>
              <td className="text-center"><span className={`rounded-md px-2 py-1 text-xs font-extrabold ${color(tot)}`}>{tot == null ? '—' : `${tot}%`}</span></td>
            </tr>
          ); })}
          <tr className="border-t-2 border-slate-300 font-bold dark:border-slate-600">
            <td className="py-2">Sinf o‘rtachasi</td>
            {TOPICS.map((t) => { const vals = list.map((s) => cell(s.id, t.id)).filter((x): x is number => x != null); const a = vals.length ? Math.round(vals.reduce((x, y) => x + y, 0) / vals.length) : null; return <td key={t.id} className="p-1 text-center"><span className={`block rounded-md px-1 py-1 text-xs ${color(a)}`}>{a == null ? '—' : `${a}%`}</span></td>; })}
            <td /><td />
          </tr>
        </tbody>
      </table>
      <p className="mt-3 text-xs text-slate-500">O‘zlashtirish = (o‘qituvchi bahosi yoki eng yaxshi avto ball) ÷ maksimal ball. Tekshirilmagan ijodiy ishlar hisobga olinmaydi.</p>
    </div>
  );
}

/* ───── Ijodiy ishlarni tekshirish ───── */
function GradeRow({ s, name, reload }: { s: Submission; name: string; reload: () => void }) {
  const [score, setScore] = useState<string>(s.teacher_score != null ? String(s.teacher_score) : '');
  const [comment, setComment] = useState(s.teacher_comment ?? '');
  const [saved, setSaved] = useState(false);
  const task = TOPICS.flatMap((t) => t.tasks).find((t) => t.id === s.activity_id);
  const labelOf = (fid: string) => {
    if (!task?.table) return fid;
    for (const row of task.table.rows) { const i = row.findIndex((c) => c && typeof c === 'object' && (c as any).id === fid); if (i >= 0) return `${typeof row[0] === 'string' ? row[0] : ''} — ${task.table.columns[i]}`; }
    const ex = task.extra?.find((e) => e.field.id === fid); return ex?.label ?? fid;
  };
  async function save() {
    const { error } = await supabase.rpc('grade_submission', { p_id: s.id, p_score: Number(score), p_comment: comment || null });
    if (error) alert(error.message); else { setSaved(true); reload(); }
  }
  return (
    <div className="card p-5">
      <div className="mb-2 flex flex-wrap items-center gap-2"><b>{name}</b><span className="text-sm text-slate-500">{activityLabel(s.activity_id)}</span><span className="ml-auto text-xs text-slate-500">{new Date(s.updated_at).toLocaleString('uz-UZ')}</span></div>
      <div className="grid gap-2 sm:grid-cols-2">
        {Object.entries(s.response ?? {}).filter(([, v]) => v !== '' && v != null).map(([k, v]) => k === 'drawing' ? (
          <img key={k} src={String(v)} alt="o‘quvchi chizmasi" className="rounded-xl border sm:col-span-2" />
        ) : (
          <div key={k} className={`rounded-lg p-2 text-sm ${s.result?.[k] === true ? 'bg-emerald-50 dark:bg-emerald-900/20' : s.result?.[k] === false ? 'bg-rose-50 dark:bg-rose-900/20' : 'bg-slate-50 dark:bg-slate-800/40'}`}><div className="text-xs text-slate-500">{labelOf(k)}</div>{String(v)}</div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-2">
        <div><label className="label">Ball (0–{s.max_score})</label><input className="input !w-24" type="number" min={0} max={s.max_score} value={score} onChange={(e) => setScore(e.target.value)} /></div>
        <div className="flex-1"><label className="label">Izoh o‘quvchiga</label><input className="input" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="masalan, sabablar to‘g‘ri, taklifni aniqlashtiring" /></div>
        <button className="btn-primary" disabled={score === ''} onClick={save}>Baholash</button>
        {saved && <span className="text-sm font-semibold text-emerald-600">✓</span>}
      </div>
    </div>
  );
}
function ReviewTab({ students, subs, reload }: { students: Profile[]; subs: Submission[]; reload: () => void }) {
  const [showAll, setShowAll] = useState(false);
  const name = (id: string) => students.find((s) => s.id === id)?.full_name ?? '';
  const list = subs.filter((s) => OPEN_IDS.has(s.activity_id) && (showAll || s.teacher_score == null)).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Baholanganlarni ham ko‘rsatish</label>
      {list.length ? list.map((s) => <GradeRow key={s.id} s={s} name={name(s.user_id)} reload={reload} />) : <div className="card p-8 text-center text-slate-500">Tekshirilishi kerak bo‘lgan ijodiy ish yo‘q 🎉</div>}
    </div>
  );
}

/* ───── Xatolar tahlili ───── */
function ErrorsTab({ students, subs, attempts }: { students: Profile[]; subs: Submission[]; attempts: Attempt[] }) {
  const rows = useMemo(() => {
    const by: Record<string, { n: number; sum: number; max: number; wrong: Record<string, number>; first: number[] }> = {};
    for (const s of subs) {
      if (s.best_score == null) continue;
      const r = (by[s.activity_id] ??= { n: 0, sum: 0, max: 0, wrong: {}, first: [] });
      r.n++; r.sum += Number(s.best_score); r.max += Number(s.max_score);
      Object.entries(s.result ?? {}).forEach(([k, ok]) => { if (!ok) r.wrong[k] = (r.wrong[k] ?? 0) + 1; });
    }
    for (const a of [...attempts].sort((x, y) => x.created_at.localeCompare(y.created_at))) {
      const r = by[a.activity_id]; if (!r) continue;
      if (!(r as any)[`seen_${a.user_id}`]) { (r as any)[`seen_${a.user_id}`] = true; r.first.push(a.max_score ? a.score / a.max_score : 0); }
    }
    return Object.entries(by).map(([id, r]) => ({ id, ...r, pct: r.max ? Math.round((r.sum / r.max) * 100) : 0, firstPct: r.first.length ? Math.round((r.first.reduce((a, b) => a + b, 0) / r.first.length) * 100) : null })).sort((a, b) => a.pct - b.pct);
  }, [subs, attempts]);
  const itemLabel = (aid: string, item: string) => {
    if (aid.endsWith('-xw')) return `${item.slice(1)}${item[0] === 'a' ? '→' : '↓'}`;
    if (aid.endsWith('-test')) return `${item.slice(1)}-savol`;
    return item;
  };
  return (
    <div className="card overflow-x-auto p-4">
      <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">Eng qiyin topshiriqlar yuqorida. «Ko‘p xato» — nechta o‘quvchining eng yaxshi urinishida ham shu katak xato qolgan. Birinchi urinish va hozirgi natija farqi — xato ustida ishlash samarasi.</p>
      <table className="w-full min-w-[640px] text-sm">
        <thead className="text-left text-xs uppercase text-slate-500"><tr><th className="py-2">Faoliyat</th><th>Bajardi</th><th>1-urinish</th><th>Hozir</th><th>Ko‘p xato qilingan kataklar</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-slate-100 dark:border-slate-700/60">
              <td className="py-2 font-semibold">{activityLabel(r.id)}</td>
              <td>{r.n}/{students.length}</td>
              <td>{r.firstPct == null ? '—' : `${r.firstPct}%`}</td>
              <td><span className={`chip ${r.pct >= 85 ? 'bg-emerald-100 text-emerald-800' : r.pct >= 55 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>{r.pct}%</span></td>
              <td className="text-xs">{Object.entries(r.wrong).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, n]) => <span key={k} className="mr-1 inline-block rounded bg-rose-50 px-1.5 py-0.5 font-mono dark:bg-rose-900/30">{itemLabel(r.id, k)} ×{n}</span>)}</td>
            </tr>
          ))}
          {!rows.length && <tr><td colSpan={5} className="py-8 text-center text-slate-500">Hali tahlil uchun natija yo‘q.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/* ───── Vazifalar ───── */
function AssignTab({ cls, groups, asg, students, subs, reload, uid }: { cls: Cls; groups: Group[]; asg: Asg[]; students: Profile[]; subs: Submission[]; reload: () => void; uid: string }) {
  const [f, setF] = useState({ topic_id: '1.1', kind: 'homework', group_id: '', due_at: '', title: '', note: '' });
  async function add(e: React.FormEvent) {
    e.preventDefault();
    const t = topicById(f.topic_id)!;
    const { error } = await supabase.from('assignments').insert({ class_id: cls.id, group_id: f.group_id || null, topic_id: f.topic_id, kind: f.kind, title: f.title || `${f.kind === 'test' ? 'Test' : f.kind === 'topic' ? 'Mavzuni o‘rganish' : 'Uyga vazifa'}: ${t.id} ${t.title}`, note: f.note || null, due_at: f.due_at ? new Date(f.due_at).toISOString() : null, created_by: uid });
    if (error) alert(error.message); else { setF({ ...f, title: '', note: '' }); reload(); }
  }
  const doneBy = (a: Asg, sid: string) => { const t = topicById(a.topic_id); const mine = subs.filter((s) => s.user_id === sid); if (a.kind === 'test') return mine.some((s) => s.activity_id === `${a.topic_id}-test`); return t ? t.tasks.every((x) => mine.some((s) => s.activity_id === x.id)) : false; };
  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={add} className="card space-y-3 p-5">
        <h3 className="font-bold">Yangi vazifa</h3>
        <div><label className="label">Mavzu</label><select className="input" value={f.topic_id} onChange={(e) => setF({ ...f, topic_id: e.target.value })}>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.id} {t.title}</option>)}</select></div>
        <div><label className="label">Turi</label><select className="input" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}><option value="homework">Uyga vazifa (3 ta topshiriq)</option><option value="test">Test</option><option value="topic">Mavzuni o‘rganish</option></select></div>
        <div><label className="label">Kimga</label><select className="input" value={f.group_id} onChange={(e) => setF({ ...f, group_id: e.target.value })}><option value="">Butun sinf</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></div>
        <div><label className="label">Topshirish muddati</label><input type="datetime-local" className="input" value={f.due_at} onChange={(e) => setF({ ...f, due_at: e.target.value })} /></div>
        <div><label className="label">Sarlavha (ixtiyoriy)</label><input className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></div>
        <div><label className="label">Izoh</label><input className="input" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="masalan, atlasdan foydalaning" /></div>
        <button className="btn-primary w-full">Vazifa berish</button>
      </form>
      <div className="space-y-3">
        {asg.map((a) => {
          const target = students.filter((s) => !a.group_id || s.group_id === a.group_id);
          const done = target.filter((s) => doneBy(a, s.id));
          const overdue = a.due_at && new Date(a.due_at) < new Date();
          return (
            <div key={a.id} className="card p-4">
              <div className="flex flex-wrap items-center gap-2">
                <b>{a.title}</b>
                <span className="chip bg-slate-100 dark:bg-slate-800">{groups.find((g) => g.id === a.group_id)?.name ?? 'Butun sinf'}</span>
                {a.due_at && <span className={`chip ${overdue ? 'bg-rose-100 text-rose-800' : 'bg-ocean-100 text-ocean-800'}`}>⏰ {new Date(a.due_at).toLocaleString('uz-UZ', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</span>}
                <button className="ml-auto text-xs font-semibold text-rose-600" onClick={async () => { if (confirm('Vazifa o‘chirilsinmi?')) { await supabase.from('assignments').delete().eq('id', a.id); reload(); } }}>O‘chirish</button>
              </div>
              <div className="mt-2 flex items-center gap-3"><div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-emerald-500" style={{ width: `${target.length ? (done.length / target.length) * 100 : 0}%` }} /></div><span className="text-sm font-semibold">{done.length}/{target.length}</span></div>
              {target.length > done.length && <p className="mt-1 text-xs text-slate-500">Bajarmaganlar: {target.filter((s) => !done.includes(s)).map((s) => s.full_name).join(', ')}</p>}
            </div>
          );
        })}
        {!asg.length && <div className="card p-8 text-center text-slate-500">Hali vazifa berilmagan.</div>}
      </div>
    </div>
  );
}

/* ───── Guruhlar ───── */
function GroupsTab({ cls, groups, students, reload }: { cls: Cls; groups: Group[]; students: Profile[]; reload: () => void }) {
  const [name, setName] = useState('');
  return (
    <div className="grid gap-6 md:grid-cols-[320px_1fr]">
      <form className="card space-y-3 p-5" onSubmit={async (e) => { e.preventDefault(); if (!name.trim()) return; await supabase.from('groups').insert({ class_id: cls.id, name: name.trim() }); setName(''); reload(); }}>
        <h3 className="font-bold">Yangi guruh</h3>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="masalan, 1-guruh yoki «Kartograflar»" />
        <button className="btn-primary w-full">Guruh yaratish</button>
        <p className="text-xs text-slate-500">O‘quvchini guruhga «O‘quvchilar» bo‘limidagi jadvaldan biriktiring.</p>
      </form>
      <div className="grid gap-3 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.id} className="card p-4">
            <div className="flex items-center justify-between"><b>{g.name}</b><button className="text-xs font-semibold text-rose-600" onClick={async () => { if (confirm('Guruh o‘chirilsinmi? O‘quvchilar sinfda qoladi.')) { await supabase.from('groups').delete().eq('id', g.id); reload(); } }}>O‘chirish</button></div>
            <ul className="mt-2 text-sm text-slate-600 dark:text-slate-400">{students.filter((s) => s.group_id === g.id).map((s) => <li key={s.id}>• {s.full_name}</li>)}</ul>
          </div>
        ))}
        {!groups.length && <div className="card p-8 text-center text-slate-500 sm:col-span-2">Guruhlar yo‘q.</div>}
      </div>
    </div>
  );
}

/* ───── Hisobotlar (Excel / PDF) ───── */
function ReportsTab({ cls, students, subs, games, groups }: { cls: Cls; students: Profile[]; subs: Submission[]; games: Game[]; groups: Group[] }) {
  const rows = students.map((s) => {
    const mine = subs.filter((x) => x.user_id === s.id);
    const r: Record<string, string | number> = { 'O‘quvchi': s.full_name, Login: s.login ?? '', Guruh: groups.find((g) => g.id === s.group_id)?.name ?? '' };
    TOPICS.forEach((t) => { const p = pctOf(gradedOnly(mine.filter((x) => x.topic_id === t.id))); r[`${t.id} (%)`] = p ?? ''; });
    r['Umumiy ball'] = Math.round(gradedOnly(mine).reduce((a, x) => a + effective(x), 0));
    r['O‘zlashtirish (%)'] = pctOf(gradedOnly(mine)) ?? '';
    r['O‘yinlar'] = games.filter((g) => g.user_id === s.id).length;
    return r;
  });
  function excel() {
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Natijalar');
    const detail = subs.map((s) => ({ 'O‘quvchi': students.find((x) => x.id === s.user_id)?.full_name, Faoliyat: activityLabel(s.activity_id), Ball: s.teacher_score ?? s.best_score ?? 'tekshirilmagan', Maks: s.max_score, Urinishlar: s.attempts, 'O‘qituvchi izohi': s.teacher_comment ?? '', Sana: new Date(s.updated_at).toLocaleString('uz-UZ') }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(detail), 'Batafsil');
    XLSX.writeFile(wb, `Geografiya7_${cls.name.replace(/[^\p{L}\p{N}]+/gu, '_')}_natijalar.xlsx`);
  }
  return (
    <div>
      <div className="no-print mb-4 flex flex-wrap gap-2">
        <button className="btn-green" onClick={excel} disabled={!students.length}>📗 Excel (.xlsx) yuklab olish</button>
        <button className="btn-primary" onClick={() => window.print()} disabled={!students.length}>📄 PDF sifatida saqlash / chop etish</button>
        <span className="self-center text-xs text-slate-500">PDF: chop etish oynasida «PDF sifatida saqlash»ni tanlang.</span>
      </div>
      <div className="card overflow-x-auto p-5">
        <h2 className="text-lg font-extrabold">GEOGRAFIYA 7 — sinf hisoboti</h2>
        <p className="text-sm text-slate-600">{cls.name}{cls.school ? ` · ${cls.school}` : ''} · {new Date().toLocaleDateString('uz-UZ')} · {students.length} o‘quvchi</p>
        <table className="mt-3 w-full min-w-[720px] border-collapse text-xs">
          <thead><tr>{Object.keys(rows[0] ?? { 'O‘quvchi': '' }).map((k) => <th key={k} className="border border-slate-300 bg-slate-100 px-2 py-1.5 text-left dark:border-slate-600 dark:bg-slate-800">{k}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{Object.values(r).map((v, j) => <td key={j} className="border border-slate-300 px-2 py-1 dark:border-slate-600">{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

/* ───── O‘quvchi kartasi ───── */
function StudentDetail({ st, subs, attempts, games, onClose, reload }: { st: Profile; subs: Submission[]; attempts: Attempt[]; games: Game[]; onClose: () => void; reload: () => void }) {
  const [refl, setRefl] = useState<{ topic_id: string; stars: number; checks: boolean[]; research: string | null }[]>([]);
  useEffect(() => { supabase.from('reflections').select('*').eq('user_id', st.id).then(({ data }) => setRefl((data as any) ?? [])); }, [st.id]);
  const p = pctOf(gradedOnly(subs));
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div className="h-full w-full max-w-2xl overflow-y-auto bg-slate-50 p-5 dark:bg-[#071428]" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center gap-3"><h2 className="text-xl font-extrabold">{st.full_name}</h2><span className="font-mono text-sm text-slate-500">{st.login}</span><button className="btn-ghost ml-auto" onClick={onClose}>✕</button></div>
        <div className="mb-4 grid grid-cols-3 gap-3">
          <div className="card p-3"><div className="text-2xl font-extrabold">{p ?? '—'}{p != null && '%'}</div><div className="text-xs text-slate-500">O‘zlashtirish</div></div>
          <div className="card p-3"><div className="text-2xl font-extrabold">{subs.length}</div><div className="text-xs text-slate-500">Faoliyat</div></div>
          <div className="card p-3"><div className="text-2xl font-extrabold">{attempts.length}</div><div className="text-xs text-slate-500">Urinishlar</div></div>
        </div>
        <h3 className="mb-2 font-bold">Faoliyat tarixi</h3>
        <div className="card mb-4 divide-y divide-slate-100 dark:divide-slate-700">
          {[...subs].sort((a, b) => a.activity_id.localeCompare(b.activity_id, undefined, { numeric: true })).map((s) => {
            const wrong = Object.entries(s.result ?? {}).filter(([, v]) => !v).map(([k]) => k);
            return (
              <details key={s.id} className="px-4 py-2.5">
                <summary className="flex cursor-pointer items-center gap-2 text-sm"><span className="flex-1 font-semibold">{activityLabel(s.activity_id)}</span><span className="text-xs text-slate-500">{s.attempts} urinish</span><span className="chip bg-slate-100 dark:bg-slate-800">{s.teacher_score ?? s.best_score ?? '⏳'}/{s.max_score}</span></summary>
                {wrong.length > 0 && <p className="mt-1 text-xs text-rose-600">Xato kataklar: {wrong.join(', ')}</p>}
                {OPEN_IDS.has(s.activity_id) && <div className="mt-2"><GradeRow s={s} name={st.full_name} reload={reload} /></div>}
              </details>
            );
          })}
          {!subs.length && <p className="p-4 text-sm text-slate-500">Hali faoliyat yo‘q.</p>}
        </div>
        <h3 className="mb-2 font-bold">Refleksiya va mustaqil izlanish</h3>
        <div className="card mb-4 space-y-2 p-4 text-sm">
          {refl.length ? refl.map((r) => <div key={r.topic_id}><b className="font-mono">{r.topic_id}</b> · {(r.checks ?? []).filter(Boolean).length}/3 ✔ · {'★'.repeat(r.stars ?? 0)}{r.research && <div className="mt-1 rounded bg-slate-50 p-2 dark:bg-slate-800/50">🔍 {r.research}</div>}</div>) : <p className="text-slate-500">Yo‘q</p>}
        </div>
        <h3 className="mb-2 font-bold">O‘yinlar</h3>
        <div className="card p-4 text-sm">{games.length ? games.map((g, i) => <span key={i} className="mr-2 inline-block">{g.topic_id}/{g.game}: <b>{g.score}/{g.max_score}</b></span>) : 'Yo‘q'}</div>
      </div>
    </div>
  );
}
