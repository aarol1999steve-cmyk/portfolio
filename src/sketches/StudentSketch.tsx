import { AnimatePresence, motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';

interface Student {
  roll: number;
  name: string;
  marks: number;
}

const START: Student[] = [
  { roll: 101, name: 'Asha Rao', marks: 82 },
  { roll: 102, name: 'Kiran Shetty', marks: 67 },
  { roll: 103, name: 'Meera Nayak', marks: 91 },
  { roll: 104, name: 'Rohan Pai', marks: 58 },
];
const quote = (s: string) => `'${s.replace(/'/g, "''")}'`;

export default function StudentSketch() {
  const id = useId();
  const [rows, setRows] = useState(START);
  const [find, setFind] = useState('');
  const [name, setName] = useState('');
  const [report, setReport] = useState(false);
  const [sql, setSql] = useState('SELECT * FROM students;');

  const shown = rows.filter((r) => r.name.toLowerCase().includes(find.trim().toLowerCase()));
  const average = rows.length ? rows.reduce((sum, r) => sum + r.marks, 0) / rows.length : 0;

  const search = (value: string) => {
    setFind(value);
    setSql(value.trim() ? `SELECT * FROM students WHERE name LIKE ${quote(`%${value.trim()}%`)};` : 'SELECT * FROM students;');
  };
  const add = (e: FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean || rows.length >= 6) return;
    const roll = Math.max(100, ...rows.map((r) => r.roll)) + 1;
    setRows([...rows, { roll, name: clean, marks: 75 }]);
    setName('');
    setFind('');
    setReport(false);
    setSql(`INSERT INTO students VALUES (${roll}, ${quote(clean)}, 75);`);
  };
  const mark = (roll: number, by: number) => {
    const row = rows.find((r) => r.roll === roll)!;
    const marks = Math.max(0, Math.min(100, row.marks + by));
    setRows(rows.map((r) => (r.roll === roll ? { ...r, marks } : r)));
    setSql(`UPDATE students SET marks = ${marks} WHERE roll = ${roll};`);
  };
  const remove = (roll: number) => {
    setRows(rows.filter((r) => r.roll !== roll));
    setSql(`DELETE FROM students WHERE roll = ${roll};`);
  };
  const showReport = (on: boolean) => {
    setReport(on);
    setSql(on ? 'SELECT COUNT(*), AVG(marks) FROM students;' : 'SELECT * FROM students;');
    setFind('');
  };

  return (
    <div className="sk win">
      <div className="win-bar">
        <span>Student records</span>
        <i />
        <i />
        <i />
      </div>
      <div className="win-tools">
        <label className="sr" htmlFor={id + 'find'}>
          Search by name
        </label>
        <input id={id + 'find'} type="search" value={find} placeholder="Search by name" onChange={(e) => search(e.target.value)} disabled={report} />
        <button type="button" aria-pressed={report} onClick={() => showReport(!report)}>
          {report ? 'Records' : 'Report'}
        </button>
      </div>

      <div className="win-body">
        {report ? (
          <div className="report">
            <p>
              <b>{rows.length}</b> {rows.length === 1 ? 'student' : 'students'}, average <b>{average.toFixed(1)}</b>
            </p>
            <ul>
              {rows.map((r, i) => (
                <li key={r.roll}>
                  <span>{r.name}</span>
                  <span className="bar">
                    <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: r.marks / 100 }} transition={{ delay: i * 0.07, type: 'spring', stiffness: 90, damping: 16 }} />
                  </span>
                  <b>{r.marks}</b>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ul className="recs">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((r) => (
                <motion.li
                  key={r.roll}
                  layout
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 90, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                >
                  <span className="roll">{r.roll}</span>
                  <span className="who">{r.name}</span>
                  <span className="step">
                    <button type="button" aria-label={`Lower marks for ${r.name}`} onClick={() => mark(r.roll, -5)}>
                      −
                    </button>
                    <b>{r.marks}</b>
                    <button type="button" aria-label={`Raise marks for ${r.name}`} onClick={() => mark(r.roll, 5)}>
                      +
                    </button>
                  </span>
                  <button type="button" className="bin" aria-label={`Delete ${r.name}`} onClick={() => remove(r.roll)}>
                    <Trash2 size={17} aria-hidden="true" />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
            {!shown.length && <li className="none">{rows.length ? 'No student by that name' : 'No records yet'}</li>}
          </ul>
        )}
      </div>

      <form className="win-tools" onSubmit={add}>
        <label className="sr" htmlFor={id + 'name'}>
          New student’s name
        </label>
        <input id={id + 'name'} value={name} maxLength={24} placeholder={rows.length >= 6 ? 'Delete one to add more' : 'New student’s name'} onChange={(e) => setName(e.target.value)} />
        <button disabled={!name.trim() || rows.length >= 6}>Add</button>
      </form>
      <p className="sql" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.code key={sql} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.12 }}>
            {sql}
          </motion.code>
        </AnimatePresence>
      </p>
    </div>
  );
}
