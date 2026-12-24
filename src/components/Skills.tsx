import { motion, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/content';
import { findProject, projects } from '../data/projects';
import { calm, wind } from '../lib/motion';
import { Heading } from './Bits';

function Ribbon() {
  const tools = [...new Set(projects.flatMap((p) => p.stack))];
  const at = useMotionValue(0);
  const x = useTransform(at, (v) => `${-(v % 50)}%`);
  const skewX = useMotionValue(0);
  const box = useRef<HTMLDivElement>(null);
  useAnimationFrame((_, delta) => {
    if (calm() || !box.current) return;
    const b = box.current.getBoundingClientRect();
    if (b.bottom < 0 || b.top > window.innerHeight) return;
    at.set(at.get() + Math.min(delta, 50) * (0.0011 + wind.gust * 0.006));
    skewX.set(skewX.get() + (-wind.gust * 9 - skewX.get()) * 0.12);
  });
  return (
    <div className="ribbon" ref={box}>
      <p className="sr">Tools used across the projects: {tools.join(', ')}.</p>
      <motion.div style={{ x, skewX }} aria-hidden="true">
        {[0, 1].map((n) => (
          <span key={n}>
            {[...tools, ...tools].map((t, i) => (
              <b key={i}>{t}</b>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills band">
      <div className="wrap">
        <Heading>Skills</Heading>
        <ul className="skill-list">
          {skills.map((s, i) => (
            <motion.li
              key={s.name}
              initial={{ x: i % 2 ? 70 : -70 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 90, damping: 17 }}
            >
              <h3>{s.name}</h3>
              <p>{s.kind}</p>
              <div>
                {s.projects.map((id) => {
                  const p = findProject(id);
                  return p ? (
                    <a key={id} href={'#' + id}>
                      {p.title}
                    </a>
                  ) : null;
                })}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
      <Ribbon />
    </section>
  );
}
