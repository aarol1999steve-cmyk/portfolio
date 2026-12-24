import { useRef } from 'react';
import { useFrames, wind } from '../lib/motion';

const COUNT = 26;
const COLORS = ['#c4200d', '#e2553c', '#8d1409', '#b08f5e'];
const make = () =>
  Array.from({ length: COUNT }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    size: 2 + Math.random() * 6,
    speed: 0.02 + Math.random() * 0.05,
    turn: Math.random() * 6.3,
    color: COLORS[i % COLORS.length],
  }));

/** Scraps of cloth carried across the opening screen by the same wind. */
export default function Embers({ alive }: { alive?: () => boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const bits = useRef(make());
  const last = useRef(0);

  useFrames(
    ref,
    (t) => {
      const canvas = ref.current!;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const step = Math.min(0.05, t - last.current);
      last.current = t;
      ctx.clearRect(0, 0, w, h);
      for (const b of bits.current) {
        b.x += b.speed * step * (1 + wind.gust * 5);
        b.y += (Math.sin(t * 1.3 + b.turn) * 0.03 - 0.012) * step;
        b.turn += step * (0.8 + wind.gust * 3);
        if (b.x > 1.03) {
          b.x = -0.03;
          b.y = Math.random();
        }
        if (b.y < -0.03) b.y = 1.03;
        const flat = Math.abs(Math.cos(b.turn));
        ctx.save();
        ctx.translate(b.x * w, b.y * h);
        ctx.rotate(b.turn * 0.6);
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.moveTo(-b.size, 0);
        ctx.quadraticCurveTo(0, -b.size * flat, b.size, 0);
        ctx.quadraticCurveTo(0, b.size * flat * 0.5, -b.size, 0);
        ctx.fill();
        ctx.restore();
      }
    },
    alive,
  );
  return <canvas ref={ref} className="embers" aria-hidden="true" />;
}
