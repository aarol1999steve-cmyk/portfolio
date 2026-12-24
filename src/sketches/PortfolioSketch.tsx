import { motion } from 'framer-motion';
import { useId, useRef, useState } from 'react';
import knight from '../assets/knight.webp';
import motionMap from '../assets/motion.png';
import Cape from '../components/Cape';

const NAMES = ['Calm', 'Breeze', 'Wind', 'Gale', 'Storm'];

export default function PortfolioSketch() {
  const id = useId();
  const [value, setValue] = useState(35);
  const [map, setMap] = useState(false);
  const strength = useRef(0.35);

  return (
    <div className="sk paint">
      <div className="paint-frame">
        <div className="paint-scene">
          <Cape strength={strength} />
          <motion.img className="layer" src={motionMap} alt="" initial={false} animate={{ opacity: map ? 1 : 0 }} />
          <motion.img className="layer" src={knight} alt="The knight from the opening screen" initial={false} animate={{ opacity: map ? 0.25 : 1 }} />
        </div>
      </div>
      <div className="paint-tools">
        <label htmlFor={id}>
          Wind <b>{NAMES[Math.min(4, Math.floor(value / 20.01))]}</b>
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={value}
          style={{ '--at': value / 100 } as React.CSSProperties}
          onChange={(e) => {
            setValue(+e.target.value);
            strength.current = +e.target.value / 100;
          }}
        />
        <button type="button" aria-pressed={map} onClick={() => setMap(!map)}>
          {map ? 'Show the painting' : 'Show the motion map'}
        </button>
      </div>
    </div>
  );
}
