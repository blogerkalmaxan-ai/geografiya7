import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';
import { TOPICS } from '../content/topics';
import type { Topic } from '../content/types';
import { PageHead, RequireLogin } from '../components/Layout';
import { RebusPicture } from '../components/topic/Rebus';

type Key = { activity_id: string; items: Record<string, any>; solution: string | null };

function XwSolution({ t, key_ }: { t: Topic; key_?: Key }) {
  if (!key_) return null;
  const words = [...t.crossword.across.map((w) => ({ ...w, d: 'a' })), ...t.crossword.down.map((w) => ({ ...w, d: 'd' }))];
  const g: Record<string, string> = {};
  const nums: Record<string, number> = {};
  words.forEach((w) => {
    const ans: string = key_.items[`${w.d}${w.n}`]?.a?.[0] ?? '';
    const letters = ans.match(/[OG]‘|./g) ?? [];
    letters.forEach((ch, i) => { g[`${w.row + (w.d === 'd' ? i : 0)},${w.col + (w.d === 'a' ? i : 0)}`] = ch; });
    nums[`${w.row},${w.col}`] = w.n;
  });
  const R = Math.max(...Object.keys(g).map((k) => +k.split(',')[0])) + 1, C = Math.max(...Object.keys(g).map((k) => +k.split(',')[1])) + 1;
  return (
    <div className="inline-grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${C}, 1.6rem)` }}>
      {Array.from({ length: R * C }, (_, i) => { const k = `${Math.floor(i / C)},${i % C}`; return g[k] ? <div key={k} className="relative grid h-[1.6rem] place-items-center rounded border border-slate-400 bg-white text-xs font-bold text-ink">{nums[k] && <span className="absolute left-0.5 top-0 text-[7px] text-rose-600">{nums[k]}</span>}{g[k]}</div> : <div key={k} />; })}
    </div>
  );
}

export default function Methodology() {
  const { session, isStaff, loading } = useAuth();
  const [keys, setKeys] = useState<Record<string, Key>>({});
  const [tid, setTid] = useState('1.1');
  useEffect(() => { if (isStaff) supabase.from('answer_keys').select('*').then(({ data }) => { const m: Record<string, Key> = {}; data?.forEach((k) => (m[k.activity_id] = k)); setKeys(m); }); }, [isStaff]);
  if (loading) return null;
  if (!session) return <div className="px-4 py-16"><RequireLogin what="Metodik qo‘llanma" /></div>;
  if (!isStaff) return <Navigate to="/kabinet" replace />;
  const t = TOPICS.find((x) => x.id === tid)!;
  const test = keys[`${tid}-test`];
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHead title="O‘qituvchi uchun metodik qo‘llanma" sub="Kitob oxiridagi «Javoblar va metodik ilova» asosida. Bu bo‘lim faqat o‘qituvchi va administratorga ko‘rinadi." />
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="card p-5 text-sm"><h3 className="mb-2 font-bold">🧭 Darsni tashkil etish</h3><p>Har bir mavzu bir xil yo‘l bilan o‘rganiladi: <b>tushun → tahlil qil → qo‘lla → yarat → baho ber</b>. Avval mavzu sahifasi o‘qiladi, so‘ng topshiriqlar ketma-ket bajariladi; krossvord va rebus oxirida — takrorlash uchun.</p></div>
        <div className="card p-5 text-sm"><h3 className="mb-2 font-bold">📏 Baholash mezonlari</h3><p>Ijodiy topshiriqlarda namunaviy javob va baholash mezoni berilgan: <b>mantiqan asoslangan boshqa javoblar ham qabul qilinadi.</b> Ijodiy ishlarni «Tekshirish» bo‘limida 0–3 ball bilan baholang.</p></div>
        <div className="card p-5 text-sm"><h3 className="mb-2 font-bold">🔁 Xatolar tahlili</h3><p>Refleksiya jadvalidagi «hali yo‘q» belgilarini keyingi darsning takrorlash qismida hisobga oling. Sinf bo‘yicha eng ko‘p xato qilingan kataklar — <Link to="/oqituvchi" className="font-semibold text-ocean-600">kabinetdagi «Xatolar tahlili»</Link>da.</p></div>
      </div>
      <p className="mb-4 rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800/50">Ish daftari yangi mavzuni mustahkamlashda, uyga vazifada va takrorlash darslarida foydalanish uchun mo‘ljallangan. Topshiriqlarni bajarishda darslik, atlas va yozuvsiz xaritadan foydalanish tavsiya etiladi.</p>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">{TOPICS.map((x) => <button key={x.id} onClick={() => setTid(x.id)} className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold ${tid === x.id ? 'bg-ink text-white dark:bg-ocean-600' : 'bg-white dark:bg-slate-800'}`}>{x.id}</button>)}</div>
      <h2 className="mb-4 text-xl font-extrabold">{t.id}. {t.title}</h2>
      <div className="space-y-4">
        {t.id === '2.2' && keys['2.2-idea'] && <div className="card p-5"><h3 className="font-bold">Taqqoslash jadvali</h3><p className="mt-1 text-sm">{keys['2.2-idea'].solution}</p></div>}
        {t.tasks.map((task) => (
          <div key={task.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2"><h3 className="font-bold">{task.n}-topshiriq. {task.title}</h3><span className="chip bg-slate-100 dark:bg-slate-800">{task.kind === 'open' ? 'ijodiy — o‘qituvchi baholaydi' : task.kind === 'mixed' ? 'avto + yozma izoh' : 'avtomatik tekshiriladi'}</span><span className="chip bg-ocean-100 text-ocean-800">{task.maxScore} ball</span></div>
            <p className="mt-2 text-sm leading-relaxed">{keys[task.id]?.solution ?? 'Yuklanmoqda…'}</p>
          </div>
        ))}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-5"><h3 className="mb-3 font-bold">🧩 Krossvord yechimi</h3><XwSolution t={t} key_={keys[t.crossword.id]} /><p className="mt-3 text-sm">{keys[t.crossword.id]?.solution}</p></div>
          <div className="card p-5"><h3 className="mb-3 font-bold">🎯 Rebus yechimi</h3><RebusPicture parts={t.rebus} /><p className="mt-3 text-sm">{keys[`${t.id}-rebus`]?.solution}</p></div>
        </div>
        <div className="card p-5">
          <h3 className="mb-3 font-bold">📝 Test kaliti</h3>
          <ol className="space-y-2 text-sm">
            {t.test.map((q, i) => { const k = test?.items[q.id]; let a = ''; if (k) { if (q.type === 'tf') a = k.a[0] === 'true' ? 'To‘g‘ri' : 'Noto‘g‘ri'; else if ('options' in q && k.t === 'idx') a = q.options[k.a]; else if (q.type === 'multi') a = (k.a as number[]).map((x) => q.options[x]).join(', '); else if (q.type === 'order') a = q.items.join(' → '); else if (q.type === 'match') a = q.left.map((l, j) => `${l} — ${q.right[j]}`).join('; '); else a = String(Array.isArray(k.a) ? k.a[0] : k.a); }
              return <li key={q.id}><b>{i + 1}. {q.q}</b><div className="text-emerald-700 dark:text-emerald-300">✔ {a}</div>{k?.why && <div className="text-xs text-slate-500">{k.why}</div>}</li>; })}
          </ol>
        </div>
      </div>
    </div>
  );
}
