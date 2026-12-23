import { useEffect, useState } from 'react';

// Yangi versiya chiqqanda foydalanuvchiga xabar beradi (har 5 daqiqada va oynaga qaytganda tekshiradi)
export default function UpdateBanner() {
  const [fresh, setFresh] = useState(false);
  useEffect(() => {
    if (!location.protocol.startsWith('http')) return;
    const check = async () => {
      try {
        const r = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!r.ok) return;
        const j = await r.json();
        if (j.version && j.version !== __APP_VERSION__) setFresh(true);
      } catch { /* tarmoq yo‘q — o‘tkazib yuboramiz */ }
    };
    const id = setInterval(check, 5 * 60 * 1000);
    const onVis = () => { if (document.visibilityState === 'visible') check(); };
    document.addEventListener('visibilitychange', onVis);
    check();
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  if (!fresh) return null;
  return (
    <div className="no-print fixed inset-x-0 bottom-4 z-50 mx-auto flex w-[92%] max-w-md items-center justify-between gap-3 rounded-xl bg-ocean-600 px-4 py-3 text-sm text-white shadow-lg">
      <span>Platformaning yangi versiyasi chiqdi.</span>
      <button className="rounded-lg bg-white px-3 py-1 font-semibold text-ocean-700" onClick={() => location.reload()}>Yangilash</button>
    </div>
  );
}
