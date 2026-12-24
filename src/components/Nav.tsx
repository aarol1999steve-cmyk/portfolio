import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { nav } from '../data/content';
import { calm } from '../lib/motion';

export default function Nav() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  useEffect(() => {
    const find = () => {
      const line = window.innerHeight * 0.4;
      let now = '';
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) now = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) now = nav[nav.length - 1][0];
      setActive(now);
    };
    find();
    window.addEventListener('scroll', find, { passive: true });
    window.addEventListener('resize', find);
    return () => {
      window.removeEventListener('scroll', find);
      window.removeEventListener('resize', find);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  return (
    <>
      <motion.i className="edge" style={{ scaleX }} aria-hidden="true" />
      <header className="nav">
        <a className="mark" href="#home" aria-label="Aarol Stanley Lobo, back to top" onClick={() => setOpen(false)}>
          AL
        </a>
        <nav className="links" aria-label="Sections">
          {nav.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined}>
              {active === id && <motion.i layoutId="here" className="here" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <button ref={toggle} className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span>{open ? 'Close' : 'Menu'}</span>
          <i className={open ? 'cross' : ''} aria-hidden="true" />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            aria-label="Menu"
            initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)' }}
            animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 115%, 0 130%)' }}
            exit={{ clipPath: 'polygon(0 0, 100% 0, 100% -15%, 0 0%)' }}
            transition={{ duration: calm() ? 0 : 0.5, ease: [0.76, 0, 0.18, 1] }}
          >
            {nav.map(([id, label], i) => (
              <motion.a
                key={id}
                href={'#' + id}
                onClick={() => setOpen(false)}
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.14 + i * 0.05, type: 'spring', stiffness: 200, damping: 22 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
