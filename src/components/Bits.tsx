import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type AnchorHTMLAttributes, type PointerEvent, type ReactNode } from 'react';

/** Section heading whose words swing up into place. */
export function Heading({ children, id }: { children: string; id?: string }) {
  return (
    <motion.h2 id={id} initial="off" whileInView="on" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.09 }}>
      {children.split(' ').map((word, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span className="mask">
            <motion.span
              className="swing"
              variants={{ off: { y: '92%', rotate: 9 }, on: { y: 0, rotate: 0, transition: { type: 'spring', stiffness: 130, damping: 16 } } }}
            >
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.h2>
  );
}

/** Text that only wraps at spaces, so "To-Do" is never split at the hyphen. */
export function Title({ children }: { children: string }) {
  return (
    <>
      {children.split(' ').map((word, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span className="keep">{word}</span>
        </span>
      ))}
    </>
  );
}

function Word({ children, at, span }: { children: string; at: MotionValue<number>; span: [number, number] }) {
  const opacity = useTransform(at, span, [0.45, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** A paragraph that lights up word by word as you scroll through it. */
export function LitText({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] });
  const words = children.split(' ');
  return (
    <p ref={ref} className="lit">
      {words.map((w, i) => (
        <Word key={i} at={scrollYProgress} span={[i / words.length, Math.min(1, (i + 3) / words.length)]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

/** A link that leans towards the pointer. */
export function Magnet({ children, className = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === 'touch') return;
    const b = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - b.left - b.width / 2) * 0.22);
    y.set((e.clientY - b.top - b.height / 2) * 0.3);
  };
  const rest0 = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span className="magnet" style={{ x, y }} onPointerMove={move} onPointerLeave={rest0}>
      <a className={'btn ' + className} {...rest}>
        {children}
      </a>
    </motion.span>
  );
}
