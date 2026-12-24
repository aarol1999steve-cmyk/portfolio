import { useEffect, useRef } from 'react';
import { fit, makeQuad, type Quad } from '../lib/gl';
import { useFrames, wind } from '../lib/motion';

/* Crimson cloth: folds made of a few bent sine waves, lit from the upper left. */
const FRAGMENT = `
uniform float t, gust, ratio;
uniform vec2 at;
float folds(vec2 p){
  p.x += sin(p.y*1.7 + t*.35)*.28;
  float a = sin(p.x*3.1 + p.y*.9 + t*.5 + sin(p.y*2.3 - t*.4)*.8);
  float b = sin(p.x*6.7 - p.y*1.6 - t*.7 + a*1.1)*.42;
  return a + b;
}
void main(){
  vec2 p = vec2(uv.x*ratio, uv.y)*1.5;
  vec2 q = vec2(at.x*ratio, at.y)*1.5;
  float d = length(p-q);
  p += normalize(p-q+.0001) * exp(-d*d*5.) * (.10 + gust*.16);
  float e = .02;
  float h = folds(p);
  vec2 g = vec2(folds(p+vec2(e,0.))-h, folds(p+vec2(0.,e))-h)/e;
  float light = clamp(.5 - dot(g, vec2(.115,.09)), 0., 1.);
  vec3 c = mix(vec3(.36,.035,.025), vec3(.70,.095,.045), smoothstep(.05,.8,light));
  c += vec3(.09,.03,.015)*smoothstep(.78,1.,light);
  gl_FragColor = vec4(c,1.);
}`;

export default function Fabric() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const quad = useRef<Quad | null>(null);
  const s = useRef({ x: 0.7, y: 0.4, tx: 0.7, ty: 0.4, gust: 0 });

  useEffect(() => {
    const el = canvas.current!;
    quad.current = makeQuad(el, FRAGMENT);
    const lost = () => {
      quad.current = null;
      el.style.opacity = '0';
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      s.current.tx = (e.clientX - b.left) / b.width;
      s.current.ty = (e.clientY - b.top) / b.height;
    };
    el.addEventListener('webglcontextlost', lost);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      quad.current = null;
      el.removeEventListener('webglcontextlost', lost);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  useFrames(canvas, (now) => {
    const q = quad.current;
    if (!q) return;
    const v = s.current;
    v.x += (v.tx - v.x) * 0.07;
    v.y += (v.ty - v.y) * 0.07;
    v.gust += (wind.gust - v.gust) * 0.06;
    fit(canvas.current!, 1100);
    q.set('t', now % 3600);
    q.set('gust', v.gust);
    q.set('ratio', canvas.current!.width / canvas.current!.height);
    q.set('at', v.x, v.y);
    q.draw();
  });

  return <canvas ref={canvas} className="fabric" aria-hidden="true" />;
}
