import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, type CSSProperties } from 'react';
import knight from '../assets/knight.webp';
import { person } from '../data/content';
import { calm, startWind } from '../lib/motion';
import { outside } from '../lib/outside';
import { Magnet } from './Bits';
import Cape from './Cape';
import Embers from './Embers';
import Hem from './Hem';

const awake = () => window.scrollY < window.innerHeight * 1.05;
const soft = { stiffness: 60, damping: 18 };

export default function Hero() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, soft);
  const y = useSpring(py, soft);
  const knightX = useTransform(x, (v) => v * -14);
  const knightY = useTransform(y, (v) => v * -7);

  const { scrollY } = useScroll();
  const away = useTransform(scrollY, [0, 900], [0, 1]);
  const scale = useTransform(away, [0, 1], [1, 1.14]);

  useEffect(() => {
    startWind();
    if (calm()) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [px, py]);

  let letter = 0;
  return (
    <section className="hero" aria-label="Introduction">
      <div className="stage">
        <motion.div className="scene behind" style={{ scale }}>
          <Cape alive={awake} />
        </motion.div>

        <motion.div className="scene front" style={{ scale }}>
          <motion.div className="layer" style={{ x: knightX, y: knightY }}>
            <motion.div
              className="layer"
              initial={{ y: '7%', scale: 1.05 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ delay: 0.55, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <img className="layer" src={knight} alt="Painting of a knight in black armour with a red cape and two great swords" />
              <i className="eye left" />
              <i className="eye right" />
              <span className="blade" style={{ '--shape': `url(${knight})` } as CSSProperties}>
                <i />
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
        <Embers alive={awake} />
      </div>

      <div className="hello">
        <Hem front="var(--ink)" back="var(--crimson)" />
        <motion.h1 aria-label={person.name.join(' ')}>
          {person.name.map((word) => (
            <span key={word} className="name-word" aria-hidden="true">
              {[...word].map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '110%', rotate: 14 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.8 + letter++ * 0.035, type: 'spring', stiffness: 150, damping: 15 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>
      <motion.div
        className="hello-row"
        initial="off"
        animate="on"
        transition={{ delayChildren: 1.05, staggerChildren: 0.1 }}
      >
        {[
          <p key="role" className="role">{person.role}</p>,
          <p key="intro">{person.intro}</p>,
          <div key="go" className="actions">
            <Magnet className="solid" href="#projects">
              See projects <ArrowDown size={18} aria-hidden="true" />
            </Magnet>
            <Magnet className="line" href={person.resume} {...outside}>
              Résumé <ArrowUpRight size={18} aria-hidden="true" />
            </Magnet>
          </div>,
        ].map((el) => (
          <motion.div key={el.key} variants={{ off: { y: 26, opacity: 0 }, on: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}>
            {el}
          </motion.div>
        ))}
      </motion.div>
      </div>
    </section>
  );
}
