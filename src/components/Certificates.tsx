import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { PointerEvent } from 'react';
import { certificates } from '../data/content';
import { outside } from '../lib/outside';
import { Heading } from './Bits';

const tilt = (e: PointerEvent<HTMLAnchorElement>) => {
  if (e.pointerType === 'touch') return;
  const b = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width;
  const y = (e.clientY - b.top) / b.height;
  const s = e.currentTarget.style;
  s.setProperty('--ry', `${(x - 0.5) * 18}deg`);
  s.setProperty('--rx', `${(0.5 - y) * 14}deg`);
  s.setProperty('--gx', `${x * 100}%`);
  s.setProperty('--gy', `${y * 100}%`);
};
const level = (e: PointerEvent<HTMLAnchorElement>) => {
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
};

export default function Certificates() {
  return (
    <section id="certificates" className="certificates band">
      <div className="wrap">
        <Heading>Certificates</Heading>
        <ul className="certs">
          {certificates.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ y: 90, rotate: (i - 1) * 9, x: (1 - i) * 60 }}
              whileInView={{ y: 0, rotate: 0, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 80, damping: 14 }}
            >
              <a href={c.href} {...outside} onPointerMove={tilt} onPointerLeave={level}>
                <span className="card">
                  <img src={c.image} alt={`${c.title} certificate from ${c.issuer}`} loading="lazy" />
                </span>
                <h3>
                  {c.title} <ArrowUpRight size={20} aria-hidden="true" />
                </h3>
              </a>
              <p className="issuer">{c.issuer}</p>
              <p>{c.when}</p>
              <p className="note">{c.about}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
