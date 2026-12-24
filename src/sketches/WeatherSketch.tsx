import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { Search } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';

type Sky = 'rain' | 'cloud' | 'sun' | 'night';
interface Place {
  name: string;
  c: number;
  sky: Sky;
  text: string;
  humid: number;
  wind: number;
}
const PLACES: Place[] = [
  { name: 'Mangaluru', c: 27, sky: 'rain', text: 'Heavy rain', humid: 91, wind: 18 },
  { name: 'Bengaluru', c: 23, sky: 'cloud', text: 'Cloudy', humid: 68, wind: 12 },
  { name: 'Delhi', c: 34, sky: 'sun', text: 'Clear and hot', humid: 32, wind: 9 },
  { name: 'Tokyo', c: 14, sky: 'night', text: 'Clear night', humid: 55, wind: 7 },
];
const toF = (c: number) => (c * 9) / 5 + 32;

function Degrees({ value }: { value: number }) {
  const n = useMotionValue(value);
  const shown = useTransform(n, (v) => `${Math.round(v)}°`);
  useEffect(() => {
    const run = animate(n, value, { duration: 0.6, ease: 'easeOut' });
    return run.stop;
  }, [n, value]);
  return <motion.span aria-hidden="true">{shown}</motion.span>;
}

function Scene({ sky }: { sky: Sky }) {
  return (
    <motion.svg
      className={'sky ' + sky}
      viewBox="0 0 400 210"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      {sky === 'sun' && (
        <g transform="translate(290 78)">
          <g className="rays">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M-7 -58L0 -88L7 -58z" fill="#f7b733" transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle r="46" fill="#f59a1c" />
          <path d="M0 -46a46 46 0 0 1 0 92a62 62 0 0 0 0-92z" fill="#e07f10" />
        </g>
      )}
      {sky === 'night' && (
        <>
          {[40, 95, 150, 205, 250, 355, 380].map((x, i) => (
            <circle key={x} className="star" cx={x} cy={24 + ((i * 37) % 90)} r={1.6 + (i % 3) * 0.7} fill="#fff" style={{ animationDelay: `${i * -0.5}s` }} />
          ))}
          <path d="M318 40a44 44 0 1 0 26 66a38 38 0 0 1-26-66z" fill="#f4ecd2" />
        </>
      )}
      {(sky === 'cloud' || sky === 'rain') && (
        <>
          <g className="drift slow">
            <path d="M210 104c-22 0-30-28-8-36c2-28 44-32 52-8c22-10 42 10 32 28c16 2 14 16 0 16z" fill={sky === 'rain' ? '#5f7685' : '#dce5ea'} />
          </g>
          <g className="drift">
            <path d="M238 132c-28 0-36-34-10-42c2-34 54-40 64-10c28-12 52 14 38 34c22 2 18 18 0 18z" fill={sky === 'rain' ? '#8199a6' : '#ffffff'} />
          </g>
        </>
      )}
      {sky === 'rain' &&
        Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`translate(${214 + ((i * 47) % 124)})`}>
            <path className="drop" d="M0 0l-6 20" stroke="#d5e6ef" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${-(i * 0.17) % 1}s` }} />
          </g>
        ))}
    </motion.svg>
  );
}

export default function WeatherSketch() {
  const id = useId();
  const [text, setText] = useState('');
  const [place, setPlace] = useState(PLACES[0]);
  const [state, setState] = useState<'ready' | 'loading' | 'missing'>('ready');
  const [asked, setAsked] = useState('');
  const [f, setF] = useState(false);
  const wait = useRef(0);
  useEffect(() => () => window.clearTimeout(wait.current), []);

  const look = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setAsked(clean);
    setState('loading');
    window.clearTimeout(wait.current);
    wait.current = window.setTimeout(() => {
      const hit = PLACES.find((p) => p.name.toLowerCase() === clean.toLowerCase());
      if (hit) setPlace(hit);
      setState(hit ? 'ready' : 'missing');
    }, 750);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    look(text);
  };
  const shown = Math.round(f ? toF(place.c) : place.c);

  return (
    <div className={'sk wx ' + place.sky}>
      <AnimatePresence initial={false}>
        <Scene key={place.sky} sky={place.sky} />
      </AnimatePresence>
      <form onSubmit={submit}>
        <label className="sr" htmlFor={id}>
          Search for a place
        </label>
        <input id={id} value={text} maxLength={24} placeholder="Search for a place" onChange={(e) => setText(e.target.value)} />
        <button aria-label="Search" disabled={!text.trim()}>
          <Search size={18} aria-hidden="true" />
        </button>
      </form>

      <div className="wx-now" aria-live="polite">
        {state === 'missing' ? (
          <motion.div initial={{ x: 0 }} animate={{ x: [0, -9, 8, -5, 0] }} transition={{ duration: 0.4 }}>
            <p className="wx-place">Can’t find “{asked}”</p>
            <p>Check the spelling, or pick a place below.</p>
          </motion.div>
        ) : (
          <div className={state === 'loading' ? 'busy' : ''}>
            <p className="wx-place">{state === 'loading' ? `Looking up ${asked}…` : place.name}</p>
            <p className="deg">
              <Degrees value={shown} />
              <span className="sr">
                {shown} degrees {f ? 'Fahrenheit' : 'Celsius'}
              </span>
            </p>
            <p>
              {place.text}. Humidity {place.humid}%, wind {place.wind} km/h
            </p>
          </div>
        )}
      </div>

      <div className="wx-foot">
        <div className="wx-places">
          {PLACES.map((p) => (
            <button key={p.name} type="button" aria-pressed={p === place && state === 'ready'} onClick={() => look(p.name)}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="units" role="group" aria-label="Temperature unit">
          <button type="button" aria-pressed={!f} onClick={() => setF(false)}>
            °C
          </button>
          <button type="button" aria-pressed={f} onClick={() => setF(true)}>
            °F
          </button>
        </div>
      </div>
    </div>
  );
}
