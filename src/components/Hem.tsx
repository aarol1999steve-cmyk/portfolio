import { useRef } from 'react';
import { useFrames, wind } from '../lib/motion';

/** A loose cloth edge between two sections. Sits on top of the section it belongs to. */
export default function Hem({ front, back }: { front: string; back: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const a = useRef<SVGPathElement>(null);
  const b = useRef<SVGPathElement>(null);

  useFrames(svg, (t) => {
    const edge = (lift: number, speed: number, shift: number) => {
      let d = 'M0 101';
      for (let x = 0; x <= 1200; x += 40) {
        const k = x / 1200;
        const y =
          58 - lift +
          Math.sin(k * 7 + t * speed + shift) * (13 + wind.gust * 9) +
          Math.sin(k * 15 - t * speed * 1.4 + shift) * (6 + wind.gust * 5);
        d += `L${x} ${y.toFixed(1)}`;
      }
      return d + 'L1200 101Z';
    };
    b.current?.setAttribute('d', edge(16, 0.7, 2));
    a.current?.setAttribute('d', edge(0, 1, 0));
  });

  return (
    <svg ref={svg} className="hem" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
      <path ref={b} fill={back} d="M0 101V45H1200V101Z" />
      <path ref={a} fill={front} d="M0 101V60H1200V101Z" />
    </svg>
  );
}
