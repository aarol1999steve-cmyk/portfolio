import { motion, useScroll, useTransform } from 'framer-motion';
import { person } from '../data/content';
import { LitText } from './Bits';
import Hem from './Hem';

export default function About() {
  // The cloth edge stays below the screen until scrolling starts, so it never covers the buttons.
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 140], [110, 0]);

  return (
    <section id="about" className="about band" aria-label="About">
      <motion.div className="hem-lift" style={{ y }}>
        <Hem front="var(--crimson)" back="var(--deep)" />
      </motion.div>
      <div className="wrap">
        <LitText>{person.about}</LitText>
        <dl className="facts">
          {person.facts.map(([label, value], i) => (
            <motion.div
              key={label}
              initial={{ y: 46, rotate: 2.5 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 120, damping: 15 }}
            >
              <dt>{label}</dt>
              <dd>{value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
