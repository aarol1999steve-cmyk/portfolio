import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { useId, useState } from 'react';

const BOOKS = [
  { id: 1, name: 'Databases', color: '#7d1008', tall: 92 },
  { id: 2, name: 'Java', color: '#2c5873', tall: 78 },
  { id: 3, name: 'Networks', color: '#1d191b', tall: 86 },
  { id: 4, name: 'Python', color: '#c4200d', tall: 96 },
  { id: 5, name: 'Statistics', color: '#5b6b4a', tall: 82 },
  { id: 6, name: 'Algorithms', color: '#6d4c2a', tall: 90 },
];
const FREE = 14;
const RATE = 2;
const spring = { type: 'spring', stiffness: 210, damping: 24 } as const;

export default function LibrarySketch() {
  const id = useId();
  const [out, setOut] = useState<number[]>([4]);
  const [days, setDays] = useState(17);
  const late = Math.max(0, days - FREE);
  const total = late * RATE * out.length;

  return (
    <LayoutGroup id={id}>
      <div className="sk lib">
        <p className="sk-label">On the shelf. Pick a book to issue it.</p>
        <div className="shelf">
          {BOOKS.map((b) => (
            <div key={b.id} className="space">
              {!out.includes(b.id) && (
                <motion.button
                  type="button"
                  layoutId={'book' + b.id}
                  className="spine"
                  style={{ background: b.color, height: b.tall + '%' }}
                  whileHover={{ y: -12 }}
                  transition={spring}
                  onClick={() => setOut([...out, b.id])}
                  disabled={out.length >= 3}
                  aria-label={`Issue ${b.name}`}
                >
                  <span>{b.name}</span>
                </motion.button>
              )}
            </div>
          ))}
        </div>

        <div className="days">
          <label htmlFor={id + 'days'}>
            Days since issue <b>{days}</b>
          </label>
          <input id={id + 'days'} type="range" min={0} max={30} value={days} style={{ '--at': days / 30 } as React.CSSProperties} onChange={(e) => setDays(+e.target.value)} />
        </div>

        <ul className="loans">
          <AnimatePresence initial={false} mode="popLayout">
            {out.map((n) => {
              const b = BOOKS.find((x) => x.id === n)!;
              return (
                <motion.li key={n} layout exit={{ opacity: 0 }} transition={spring}>
                  <motion.i layoutId={'book' + n} style={{ background: b.color }} transition={spring} />
                  <span>
                    <b>{b.name}</b>
                    {late ? `${late} ${late === 1 ? 'day' : 'days'} late, ₹${late * RATE}` : days === FREE ? 'Due today' : `Due in ${FREE - days} ${FREE - days === 1 ? 'day' : 'days'}`}
                  </span>
                  <button type="button" onClick={() => setOut(out.filter((x) => x !== n))} aria-label={`Return ${b.name}`}>
                    Return
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
          {!out.length && <li className="none">Every book is back</li>}
        </ul>

        <p className="fine" aria-live="polite">
          <span>
            Fine {late > 0 && out.length > 0 && `${late} × ₹${RATE} × ${out.length} ${out.length === 1 ? 'book' : 'books'}`}
          </span>
          <motion.b key={total} initial={{ scale: 1.35 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
            ₹{total}
          </motion.b>
        </p>
      </div>
    </LayoutGroup>
  );
}
