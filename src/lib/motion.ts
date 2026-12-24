import { useEffect, useRef, type RefObject } from 'react';

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `draw` every frame while `ref` is on screen. Draws once, then stops, if reduced motion is on. */
export function useFrames(ref: RefObject<Element>, draw: (seconds: number) => void, alive?: () => boolean) {
  const latest = useRef(draw);
  latest.current = draw;
  const isAlive = useRef(alive);
  isAlive.current = alive;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;

    const loop = (now: number) => {
      frame = 0;
      const over = document.querySelector('dialog[open]');
      const covered = over && !over.contains(el);
      if (!covered && (!isAlive.current || isAlive.current())) latest.current(now / 1000);
      if (visible && !quiet.matches && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(loop);
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watch.observe(el);
    const size = new ResizeObserver(wake);
    size.observe(el);
    quiet.addEventListener('change', wake);
    document.addEventListener('visibilitychange', wake);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      size.disconnect();
      quiet.removeEventListener('change', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [ref]);
}

/** Shared wind. Pointer speed and scrolling add gusts, which die down on their own. */
let gust = 0;
let since = 0;
export const wind = {
  get gust() {
    return gust * Math.pow(0.35, (performance.now() - since) / 1000);
  },
  add(amount: number) {
    gust = Math.min(1.6, wind.gust + amount);
    since = performance.now();
  },
};

let started = false;
export function startWind() {
  if (started) return;
  started = true;
  let x = 0;
  let y = 0;
  let scroll = window.scrollY;
  window.addEventListener(
    'pointermove',
    (e) => {
      const d = Math.hypot(e.clientX - x, e.clientY - y);
      x = e.clientX;
      y = e.clientY;
      if (d < 300) wind.add(d * 0.0011);
    },
    { passive: true },
  );
  window.addEventListener(
    'scroll',
    () => {
      wind.add(Math.min(120, Math.abs(window.scrollY - scroll)) * 0.0016);
      scroll = window.scrollY;
    },
    { passive: true },
  );
}
