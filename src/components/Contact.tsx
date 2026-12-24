import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useRef, useState } from 'react';
import knight from '../assets/knight.webp';
import { nav, person } from '../data/content';
import { outside } from '../lib/outside';
import { Heading, Magnet } from './Bits';
import Fabric from './Fabric';
import Hem from './Hem';

export default function Contact() {
  const [copied, setCopied] = useState<'no' | 'yes' | 'failed'>('no');
  const box = useRef<HTMLElement>(null);
  const mail = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['34%', '0%']);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied('yes');
    } catch {
      // Copying is blocked here, so select the address ready for the visitor to copy.
      if (mail.current) window.getSelection()?.selectAllChildren(mail.current);
      setCopied('failed');
    }
    window.setTimeout(() => setCopied('no'), 2400);
  };

  return (
    <section id="contact" className="contact" ref={box}>
      <Hem front="#7a0f08" back="var(--crimson)" />
      <Fabric />
      <div className="contact-knight" aria-hidden="true">
        <motion.img src={knight} alt="" style={{ y }} loading="lazy" />
      </div>
      <div className="band">
        <div className="wrap">
          <Heading>Get in touch</Heading>
          <div className="mail">
            <a ref={mail} href={'mailto:' + person.email}>
              <span>aarolstevelobo</span>
              <wbr />
              <span>@gmail.com</span>
            </a>
            <button className="btn paper" onClick={copy}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  {copied === 'yes' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                  {copied === 'yes' ? 'Copied' : copied === 'failed' ? 'Selected, now copy' : 'Copy email'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
          <p className="phone">
            <a href={'tel:' + person.phone.replace(/\s/g, '')}>{person.phone}</a>
          </p>
          <div className="actions">
            <Magnet className="paper" href={person.linkedin} {...outside}>
              LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
            </Magnet>
            <Magnet className="paper" href={person.github} {...outside}>
              GitHub <ArrowUpRight size={18} aria-hidden="true" />
            </Magnet>
            <Magnet className="paper" href={person.resume} {...outside}>
              Résumé <ArrowUpRight size={18} aria-hidden="true" />
            </Magnet>
          </div>
        </div>
      </div>
      <footer className="band foot">
        <div className="wrap">
          <p>Aarol Stanley Lobo, Karnataka, India</p>
          <nav aria-label="Footer">
            {nav.slice(0, -1).map(([id, label]) => (
              <a key={id} href={'#' + id}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </section>
  );
}
