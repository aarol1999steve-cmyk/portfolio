import { useEffect, useRef, type MutableRefObject } from 'react';
import cape from '../assets/cape.jpg';
import motionMap from '../assets/motion.png';
import { fit, loadTexture, makeQuad, type Quad } from '../lib/gl';
import { useFrames, wind } from '../lib/motion';

/* The motion map holds how far each part may move: red for cloth, green for the loose brush strokes. */
const FRAGMENT = `
uniform sampler2D art, map;
uniform float t, gust;
void main(){
  vec3 m = texture2D(map, uv).rgb;
  vec2 d = (uv - vec2(.513,.47)) * vec2(1.7778,1.);
  float r = length(d);
  vec2 along = d / max(r,.001);
  vec2 across = vec2(-along.y, along.x);
  float slow = r*8.5 - t*2.1 + along.y*2.2;
  float fast = r*17. - t*3.7 + uv.x*6.;
  float amp = m.r * (.011 + gust*.017);
  vec2 off = across*(sin(slow)*amp + sin(fast)*amp*.32) + along*cos(slow*.7)*amp*.35;
  off += vec2(sin(t*.55+uv.y*9.), cos(t*.4+uv.x*7.)) * .0022 * m.g;
  vec3 c = texture2D(art, uv - off/vec2(1.7778,1.)).rgb;
  float cloth = smoothstep(.12,.4,c.r-c.g) * m.r;
  c *= 1. + cloth * cos(slow) * (.07 + gust*.06);
  c = mix(c, vec3(1.), smoothstep(.95,.985,min(c.r,min(c.g,c.b))));
  gl_FragColor = vec4(c,1.);
}`;

interface Props {
  /** Fixed wind strength, 0 to 1. Without it the shared wind is used. */
  strength?: MutableRefObject<number>;
  alive?: () => boolean;
}

export default function Cape({ strength, alive }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const quad = useRef<Quad | null>(null);
  const clock = useRef({ last: 0, t: 0, gust: 0 });
  const latest = useRef<(now: number) => void>(() => undefined);

  useEffect(() => {
    const el = canvas.current!;
    const q = makeQuad(el, FRAGMENT);
    if (!q) return;
    let gone = false;
    const lost = (e: Event) => {
      e.preventDefault();
      quad.current = null;
      el.style.opacity = '0';
    };
    el.addEventListener('webglcontextlost', lost);
    Promise.all([loadTexture(q, 0, 'art', cape), loadTexture(q, 1, 'map', motionMap)])
      .then(() => {
        if (gone) return;
        quad.current = q;
        latest.current(performance.now() / 1000);
        el.style.opacity = '1';
      })
      .catch(() => undefined);
    return () => {
      gone = true;
      quad.current = null;
      el.removeEventListener('webglcontextlost', lost);
    };
  }, []);

  function paint(now: number) {
    const q = quad.current;
    if (!q) return;
    const c = clock.current;
    const step = Math.min(0.05, Math.max(0, now - c.last));
    c.last = now;
    const target = strength ? strength.current * 1.8 : wind.gust;
    c.gust += (target - c.gust) * Math.min(1, step * 3);
    c.t += step * (0.75 + c.gust * 1.5);
    fit(canvas.current!, 1920);
    q.set('t', c.t);
    q.set('gust', c.gust);
    q.draw();
  }

  latest.current = paint;
  useFrames(canvas, paint, alive);

  return (
    <>
      <img className="layer" src={cape} alt="" />
      <canvas ref={canvas} className="layer cape" aria-hidden="true" />
    </>
  );
}
