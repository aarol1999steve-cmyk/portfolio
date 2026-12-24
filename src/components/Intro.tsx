import { motion } from 'framer-motion';
import { useState } from 'react';
import { calm } from '../lib/motion';

const ease = [0.76, 0, 0.18, 1] as const;

/** One cut across a black screen, then the two halves fall away. */
export default function Intro() {
  const [done, setDone] = useState(() => calm() || window.location.hash.length > 1);
  if (done) return null;
  return (
    <div className="intro" aria-hidden="true">
      <motion.i
        className="intro-half top"
        initial={{ x: 0, y: 0 }}
        animate={{ x: '-9%', y: '-105%' }}
        transition={{ duration: 0.85, delay: 0.5, ease }}
      />
      <motion.i
        className="intro-half bottom"
        initial={{ x: 0, y: 0 }}
        animate={{ x: '9%', y: '105%' }}
        transition={{ duration: 0.85, delay: 0.5, ease }}
        onAnimationComplete={() => setDone(true)}
      />
      <motion.svg
        className="intro-cut"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: [1, 1, 0] }}
        transition={{ clipPath: { duration: 0.38, delay: 0.12, ease: 'easeIn' }, opacity: { duration: 0.7, delay: 0.12, times: [0, 0.65, 1] } }}
      >
        <path d="M-2 69.4 L102 30.6" />
      </motion.svg>
    </div>
  );
}
