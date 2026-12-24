import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';

type Level = 'High' | 'Medium' | 'Low';
interface Task {
  id: number;
  text: string;
  area: 'College' | 'Home';
  level: Level;
  due: string;
  done: boolean;
}
const RANK: Record<Level, number> = { High: 0, Medium: 1, Low: 2 };
const START: Task[] = [
  { id: 1, text: 'Submit SQL record', area: 'College', level: 'High', due: 'Today', done: false },
  { id: 2, text: 'Revise Java notes', area: 'College', level: 'Medium', due: 'Friday', done: false },
  { id: 3, text: 'Buy groceries', area: 'Home', level: 'Low', due: 'Saturday', done: false },
  { id: 4, text: 'Charge the laptop', area: 'Home', level: 'Medium', due: 'Today', done: true },
];

export default function TodoSketch() {
  const id = useId();
  const [tasks, setTasks] = useState(START);
  const [area, setArea] = useState<'All' | Task['area']>('All');
  const [text, setText] = useState('');
  const [level, setLevel] = useState<Level>('High');

  const shown = tasks
    .filter((t) => area === 'All' || t.area === area)
    .sort((a, b) => +a.done - +b.done || RANK[a.level] - RANK[b.level] || b.id - a.id);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    const next = { id: Math.max(...tasks.map((t) => t.id)) + 1, text: clean, area: area === 'All' ? 'College' : area, level, due: 'Today', done: false } as Task;
    // The sketch keeps the list short: the oldest finished task makes room.
    const old = tasks.length >= 5 ? (tasks.find((t) => t.done) ?? tasks[0]).id : 0;
    setTasks([...tasks.filter((t) => t.id !== old), next]);
    setText('');
  };

  return (
    <div className="sk handset">
      <div className="handset-top">
        <b>Tasks</b>
        <span>{tasks.filter((t) => !t.done).length} to do</span>
      </div>
      <div className="tabs" role="group" aria-label="Category">
        {(['All', 'College', 'Home'] as const).map((a) => (
          <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}>
            {area === a && <motion.i layoutId={id + 'tab'} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{a}</span>
          </button>
        ))}
      </div>
      <ul className="tasks">
        {shown.map((t) => (
          <motion.li key={t.id} layout initial={{ scale: 0.8, y: -20 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }}>
            <button
              type="button"
              role="checkbox"
              aria-checked={t.done}
              onClick={() => setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
            >
              <span className="tick">{t.done && <motion.i initial={{ scale: 0, rotate: -60 }} animate={{ scale: 1, rotate: 0 }}><Check size={16} strokeWidth={3} aria-hidden="true" /></motion.i>}</span>
              <span className="task">
                <span className="task-name">
                  {t.text}
                  <motion.i initial={false} animate={{ scaleX: t.done ? 1 : 0 }} transition={{ duration: 0.25 }} />
                </span>
                <small>
                  {t.area}, {t.due}
                </small>
              </span>
              <em className={t.level}>{t.level}</em>
            </button>
          </motion.li>
        ))}
      </ul>
      <form onSubmit={add}>
        <label className="sr" htmlFor={id + 'new'}>
          New task
        </label>
        <input id={id + 'new'} value={text} maxLength={32} placeholder="New task" onChange={(e) => setText(e.target.value)} />
        <label className="sr" htmlFor={id + 'lvl'}>
          Priority
        </label>
        <select id={id + 'lvl'} value={level} onChange={(e) => setLevel(e.target.value as Level)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button aria-label="Add task" disabled={!text.trim()}>
          <Plus size={20} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
