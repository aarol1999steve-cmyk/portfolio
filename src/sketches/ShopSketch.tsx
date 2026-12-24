import { AnimatePresence, motion } from 'framer-motion';
import { Monitor, ShoppingBag, Smartphone } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import { calm } from '../lib/motion';

const ITEMS: { id: string; name: string; price: number; bg: string; art: ReactNode }[] = [
  {
    id: 'mug',
    name: 'Mug',
    price: 349,
    bg: '#dfe7ea',
    art: (
      <>
        <path d="M70 46h16a14 14 0 0 1 0 30H68" fill="none" stroke="#1f4256" strokeWidth="8" />
        <path d="M24 34h50v50a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10z" fill="#2c5873" />
        <path d="M58 34h16v50a10 10 0 0 1-10 10h-8c4-16 4-40 2-60z" fill="#1f4256" />
        <ellipse cx="49" cy="34" rx="25" ry="6" fill="#4a2a18" stroke="#3e7391" strokeWidth="3" />
      </>
    ),
  },
  {
    id: 'lamp',
    name: 'Desk lamp',
    price: 1299,
    bg: '#f1e6d3',
    art: (
      <>
        <path d="M22 96h40" stroke="#1d191b" strokeWidth="8" strokeLinecap="round" />
        <path d="M42 94L30 60L58 32" fill="none" stroke="#1d191b" strokeWidth="6" strokeLinejoin="round" />
        <path d="M58 56l34 14-6 22z" fill="#f7d58b" opacity=".75" />
        <path d="M48 26l22-10c18 8 24 26 22 48z" fill="#c4200d" />
        <path d="M70 16c18 8 24 26 22 48l-12-11c0-16-4-28-10-37z" fill="#8d1409" />
      </>
    ),
  },
  {
    id: 'bag',
    name: 'Backpack',
    price: 1899,
    bg: '#f3d9d3',
    art: (
      <>
        <path d="M42 24c0-16 26-16 26 0" fill="none" stroke="#1d191b" strokeWidth="6" />
        <path d="M22 50c0-34 66-34 66 0v40a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill="#b08f5e" />
        <path d="M68 27c14 4 20 12 20 23v40a8 8 0 0 1-8 8H68c6-20 6-50 0-71z" fill="#8f7146" />
        <path d="M32 62h46v24a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6z" fill="#cdb084" />
        <path d="M32 68h46M55 68v9" stroke="#6d5a3b" strokeWidth="4" />
      </>
    ),
  },
  {
    id: 'clock',
    name: 'Wall clock',
    price: 799,
    bg: '#dfe3d8',
    art: (
      <>
        <circle cx="55" cy="58" r="40" fill="#1d191b" />
        <circle cx="55" cy="58" r="32" fill="#fff" />
        <path d="M55 26a32 32 0 0 1 0 64a44 44 0 0 0 0-64z" fill="#e4e4e4" />
        <path d="M55 58V38M55 58l15 9" stroke="#1d191b" strokeWidth="5" strokeLinecap="round" />
        <circle cx="55" cy="58" r="4" fill="#c4200d" />
      </>
    ),
  },
];
const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 110 110" aria-hidden="true">
    {children}
  </svg>
);

export default function ShopSketch() {
  const [cart, setCart] = useState<Record<string, number>>({ mug: 1 });
  const [wide, setWide] = useState(true);
  const [flying, setFlying] = useState<{ key: number; id: string; x: number; y: number; tx: number; ty: number }[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const bag = useRef<HTMLSpanElement>(null);
  const next = useRef(0);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = ITEMS.reduce((sum, i) => sum + i.price * (cart[i.id] || 0), 0);

  const change = (id: string, by: number) =>
    setCart((c) => {
      const n = Math.max(0, Math.min(9, (c[id] || 0) + by));
      const { [id]: _gone, ...rest } = c;
      void _gone;
      return n ? { ...c, [id]: n } : rest;
    });
  const add = (id: string, from: HTMLElement) => {
    change(id, 1);
    if (calm()) return;
    const b = box.current!.getBoundingClientRect();
    const a = from.getBoundingClientRect();
    const t = bag.current!.getBoundingClientRect();
    setFlying((f) => [...f, { key: next.current++, id, x: a.left - b.left + a.width / 2, y: a.top - b.top - 50, tx: t.left - b.left + t.width / 2, ty: t.top - b.top + t.height / 2 }]);
  };

  return (
    <div className="sk shop" ref={box}>
      <div className="shop-top">
        <div className="units" role="group" aria-label="Screen size">
          <button type="button" aria-pressed={wide} onClick={() => setWide(true)}>
            <Monitor size={17} aria-hidden="true" /> Wide
          </button>
          <button type="button" aria-pressed={!wide} onClick={() => setWide(false)}>
            <Smartphone size={17} aria-hidden="true" /> Narrow
          </button>
        </div>
        <span className="bag" ref={bag}>
          <ShoppingBag size={24} aria-hidden="true" />
          <motion.b key={count} initial={{ scale: 1.7 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 13, delay: 0.1 }}>
            {count}
            <span className="sr"> in the cart</span>
          </motion.b>
        </span>
      </div>

      <motion.div layout className={'shop-page ' + (wide ? 'wide' : 'narrow')} transition={{ type: 'spring', stiffness: 170, damping: 24 }}>
        <ul className="goods">
          {ITEMS.map((i) => (
            <motion.li key={i.id} layout transition={{ type: 'spring', stiffness: 170, damping: 24 }}>
              <button type="button" onClick={(e) => add(i.id, e.currentTarget)} aria-label={`Add ${i.name}, ${rupees(i.price)}`}>
                <span className="art" style={{ background: i.bg }}>
                  <Art>{i.art}</Art>
                </span>
                <span className="good-name">{i.name}</span>
                <span>{rupees(i.price)}</span>
              </button>
            </motion.li>
          ))}
        </ul>
        <motion.div layout className="cart" transition={{ type: 'spring', stiffness: 170, damping: 24 }}>
          <b>Cart</b>
          <ul>
            <AnimatePresence initial={false}>
              {ITEMS.filter((i) => cart[i.id]).map((i) => (
                <motion.li key={i.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
                  <span>{i.name}</span>
                  <span className="step">
                    <button type="button" aria-label={`One less ${i.name}`} onClick={() => change(i.id, -1)}>
                      −
                    </button>
                    <b>{cart[i.id]}</b>
                    <button type="button" aria-label={`One more ${i.name}`} onClick={() => change(i.id, 1)}>
                      +
                    </button>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
            {!count && <li className="none">Nothing here yet</li>}
          </ul>
          <p>
            Total <b>{rupees(total)}</b>
          </p>
        </motion.div>
      </motion.div>

      {flying.map((f) => (
        <motion.span
          key={f.key}
          className="fly"
          initial={{ x: f.x, y: f.y, scale: 1, rotate: 0 }}
          animate={{ x: f.tx, y: [f.y, Math.min(f.y, f.ty) - 30, f.ty], scale: 0.22, rotate: 40 }}
          transition={{ duration: 0.55, ease: 'easeIn' }}
          onAnimationComplete={() => setFlying((all) => all.filter((x) => x.key !== f.key))}
        >
          <Art>{ITEMS.find((i) => i.id === f.id)!.art}</Art>
        </motion.span>
      ))}
    </div>
  );
}
