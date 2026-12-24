import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { education } from '../data/content';
import { Heading } from './Bits';

export default function Education() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.75', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const drop = useTransform(scaleY, [0, 0.25], [-34, 0]);

  return (
    <section id="education" className="education band">
      <div className="wrap">
        <Heading>Education</Heading>
        <div className="years" ref={list}>
          <motion.div className="sword" style={{ y: drop }} aria-hidden="true">
            <svg viewBox="0 0 160 200">
              <circle cx="80" cy="18" r="15" fill="#b08f5e" />
              <circle cx="80" cy="18" r="6" fill="#c4200d" />
              <path d="M70 32h20l3 104H67z" fill="#3b2f2a" />
              <path d="M69 48l22 8M69 64l22 8M68 80l23 8M68 96l24 8M67 112l25 8" stroke="#b08f5e" strokeWidth="4" />
              <path d="M4 134c26 14 40 4 76 4s50 10 76-4c-4 26-24 38-46 38l-12 28H62l-12-28C28 172 8 160 4 134z" fill="#59626a" />
              <path d="M80 138c26 0 50 10 76-4c-4 26-24 38-46 38l-12 28H80z" fill="#3d444a" />
              <path d="M12 142c26 10 40 2 68 2s42 8 68-2" fill="none" stroke="#d3b483" strokeWidth="4" />
            </svg>
            <div className="steel-blade">
              <motion.i style={{ scaleY }} />
            </div>
          </motion.div>
          <ol>
            {education.map((e) => (
              <motion.li
                key={e.place}
                initial={{ x: 80, skewX: -6 }}
                whileInView={{ x: 0, skewX: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: 'spring', stiffness: 90, damping: 15 }}
              >
                <p className="when">{e.when}</p>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.place}</p>
                  {e.note && <p className="note">{e.note}</p>}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
