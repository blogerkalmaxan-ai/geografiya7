import { useEffect, useRef } from 'react';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { useLand } from './geo';

/** Interaktiv 3D globus: o‘zi aylanadi, sichqoncha/barmoq bilan buriladi. */
export default function Globe({ size = 420 }: { size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const land = useLand();
  const rot = useRef<[number, number]>([-69, -25]);
  const drag = useRef<{ x: number; y: number; r: [number, number] } | null>(null);

  useEffect(() => {
    const c = ref.current!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = size * dpr; c.height = size * dpr;
    const ctx = c.getContext('2d')!;
    ctx.scale(dpr, dpr);
    const proj = geoOrthographic().scale(size / 2 - 8).translate([size / 2, size / 2]).clipAngle(90);
    const path = geoPath(proj, ctx);
    const grat = geoGraticule10();
    let raf = 0; let last = performance.now();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (t: number) => {
      const dt = t - last; last = t;
      if (!drag.current && !reduce) rot.current = [rot.current[0] + dt * 0.012, rot.current[1]];
      proj.rotate([rot.current[0], rot.current[1], 0]);
      ctx.clearRect(0, 0, size, size);
      // okean
      const g = ctx.createRadialGradient(size * 0.38, size * 0.32, size * 0.05, size / 2, size / 2, size / 2);
      g.addColorStop(0, '#5aaefc'); g.addColorStop(0.7, '#1670d8'); g.addColorStop(1, '#0b2a55');
      ctx.beginPath(); path({ type: 'Sphere' }); ctx.fillStyle = g; ctx.fill();
      // to‘r
      ctx.beginPath(); path(grat); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 0.7; ctx.stroke();
      // ekvator
      ctx.beginPath(); path({ type: 'LineString', coordinates: Array.from({ length: 73 }, (_, i) => [-180 + i * 5, 0]) }); ctx.strokeStyle = 'rgba(248,113,113,.85)'; ctx.lineWidth = 1.4; ctx.stroke();
      // quruqlik
      if (land) { ctx.beginPath(); path(land); ctx.fillStyle = '#34d399'; ctx.fill(); ctx.strokeStyle = 'rgba(6,95,70,.6)'; ctx.lineWidth = 0.6; ctx.stroke(); }
      // Toshkent
      const p = proj([69, 41]);
      const vis = (() => { const r = proj.rotate(); const lon = (69 + r[0]) * Math.PI / 180, lat = 41 * Math.PI / 180, phi = -r[1] * Math.PI / 180; return Math.cos(lat) * Math.cos(lon) * Math.cos(phi) + Math.sin(lat) * Math.sin(phi) > 0; })();
      if (p && vis) {
        ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, Math.PI * 2); ctx.fillStyle = '#facc15'; ctx.fill(); ctx.strokeStyle = '#0b1f3a'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.font = '600 12px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText('Toshkent', p[0] + 8, p[1] - 6);
      }
      // yorug‘lik
      const sh = ctx.createRadialGradient(size * 0.35, size * 0.3, 0, size / 2, size / 2, size / 2);
      sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.25)');
      ctx.beginPath(); path({ type: 'Sphere' }); ctx.fillStyle = sh; ctx.fill();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [land, size]);

  const down = (e: React.PointerEvent) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, r: [...rot.current] as [number, number] }; };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const k = 0.35;
    rot.current = [drag.current.r[0] + (e.clientX - drag.current.x) * k, Math.max(-70, Math.min(70, drag.current.r[1] - (e.clientY - drag.current.y) * k))];
  };
  const up = () => { drag.current = null; };

  return (
    <canvas ref={ref} style={{ width: size, height: size, maxWidth: '100%', touchAction: 'none' }} className="cursor-grab drop-shadow-2xl active:cursor-grabbing"
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-label="Aylanuvchi Yer globusi" role="img" />
  );
}
