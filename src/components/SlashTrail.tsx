import { useEffect, useRef } from 'react';
import { calm } from '../lib/motion';

const LIFE = 260;

/** A quick crimson cut that follows fast mouse movement. Mouse and trackpad only. */
export default function SlashTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (calm() || !window.matchMedia('(pointer: fine)').matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let points: { x: number; y: number; at: number }[] = [];
    let frame = 0;

    const size = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    const draw = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.at < LIFE);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (points.length > 2) {
        const left: [number, number][] = [];
        const right: [number, number][] = [];
        points.forEach((p, i) => {
          const q = points[Math.min(points.length - 1, i + 1)];
          const o = points[Math.max(0, i - 1)];
          const len = Math.hypot(q.x - o.x, q.y - o.y) || 1;
          const w = Math.sin((i / (points.length - 1)) * Math.PI) * 5 * (1 - (now - p.at) / LIFE);
          const nx = (-(q.y - o.y) / len) * w;
          const ny = ((q.x - o.x) / len) * w;
          left.push([p.x + nx, p.y + ny]);
          right.unshift([p.x - nx, p.y - ny]);
        });
        ctx.beginPath();
        [...left, ...right].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fillStyle = '#e23a22';
        ctx.fill();
      }
      frame = points.length ? requestAnimationFrame(draw) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.buttons) return;
      const last = points[points.length - 1];
      const d = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) : 0;
      if (last && d < 14) return;
      points.push({ x: e.clientX, y: e.clientY, at: performance.now() });
      if (!frame) frame = requestAnimationFrame(draw);
    };
    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} className="slash" aria-hidden="true" />;
}
