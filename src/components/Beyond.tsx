import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { languages, volunteering } from '../data/content';
import { Heading } from './Bits';

const PULSE = 'M0 60H210l16-14 16 14h30l14-46 22 86 18-54 10 14H560l16-14 16 14h30l14-46 22 86 18-54 10 14H930l16-14 16 14h30l14-46 22 86 18-54 10 14H1200';

export default function Beyond() {
  const line = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 0.95', 'end 0.45'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(0% 88% 0% 0%)', 'inset(0% 0% 0% 0%)']);

  return (
    <section className="beyond band" aria-label="Languages and volunteering">
      <div className="wrap">
        <Heading>Languages</Heading>
        <ul className="tongues">
          {languages.map((l, i) => (
            <motion.li
              key={l.name}
              initial={{ y: 60, rotate: i % 2 ? 6 : -6 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 130, damping: 12 }}
            >
              <span lang={l.lang} aria-hidden="true">
                {l.script}
              </span>
              <h3>{l.name}</h3>
              <p>{l.level}</p>
            </motion.li>
          ))}
        </ul>

        <div className="volunteer" ref={line}>
          <Heading>Volunteering</Heading>
          <div>
            <h3>
              {volunteering.title}, {volunteering.place}
            </h3>
            <p>{volunteering.text}</p>
          </div>
        </div>
      </div>
      <motion.svg className="pulse" viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true" style={{ clipPath }}>
        <path d={PULSE} />
      </motion.svg>
    </section>
  );
}
