import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projects, type Project } from '../data/projects';
import { calm } from '../lib/motion';
import { outside } from '../lib/outside';
import { Title } from './Bits';

const ease = [0.76, 0, 0.18, 1] as const;
const rise = {
  initial: { y: 40 },
  whileInView: { y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: 'spring', stiffness: 110, damping: 18 },
} as const;

export default function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [leaving, setLeaving] = useState(false);

  // A layout effect closes the window while it is still on the page, so focus goes back to the link that opened it.
  useLayoutEffect(() => {
    const el = dialog.current!;
    if (!el.open) el.showModal();
    return () => el.close();
  }, []);

  // Moving to the next or previous project keeps the window open.
  useEffect(() => {
    dialog.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
  }, [project.id]);

  const i = projects.indexOf(project);
  const before = projects[(i - 1 + projects.length) % projects.length];
  const after = projects[(i + 1) % projects.length];
  const { Sketch } = project;

  return (
    <dialog
      ref={dialog}
      className="case"
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault();
        setLeaving(true);
      }}
    >
      <motion.div
        className="case-sheet"
        initial={{ clipPath: 'polygon(0% 62%, 100% 38%, 100% 38%, 0% 62%)' }}
        animate={{ clipPath: leaving ? 'polygon(0% 62%, 100% 38%, 100% 38%, 0% 62%)' : 'polygon(0% -30%, 100% -30%, 100% 130%, 0% 130%)' }}
        transition={{ duration: calm() ? 0 : leaving ? 0.4 : 0.65, ease }}
        onAnimationComplete={() => leaving && onClose()}
      >
        <button className="close" onClick={() => setLeaving(true)}>
          <X size={20} aria-hidden="true" /> Close
        </button>
        <div className="case-scroll" key={project.id}>
          <header className={'case-head ' + project.tone}>
            <div className="case-in">
              <div>
                <p className="kind">{project.kind}</p>
                <motion.h2 id="case-title" tabIndex={-1} initial={{ x: -60 }} animate={{ x: 0 }} transition={{ delay: 0.25, type: 'spring', stiffness: 120, damping: 16 }}>
                  <Title>{project.title}</Title>
                </motion.h2>
                <p className="sum">{project.summary}</p>
                <ul className="stack" aria-label="Built with">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {(project.source || project.live) && (
                  <div className="actions">
                    {project.live && (
                      <a className="btn solid" href={project.live} {...outside}>
                        Open it <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    )}
                    {project.source && (
                      <a className="btn solid" href={project.source} {...outside}>
                        Source on GitHub <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
              <figure>
                <Sketch />
                <figcaption>{project.sketchNote}</figcaption>
              </figure>
            </div>
          </header>

          <div className="case-in case-body">
            <motion.section {...rise} className="need">
              <h3>The need</h3>
              <p>{project.need}</p>
            </motion.section>

            <section>
              <h3>What it does</h3>
              <ul className="does">
                {project.features.map(([name, text], n) => (
                  <motion.li key={name} {...rise} transition={{ ...rise.transition, delay: n * 0.07 }}>
                    <b>{name}</b>
                    <span>{text}</span>
                  </motion.li>
                ))}
              </ul>
            </section>

            <section>
              <h3>How it fits together</h3>
              <ol className="flow">
                {project.flow.map(([name, text], n) => (
                  <motion.li key={name} {...rise} transition={{ ...rise.transition, delay: n * 0.12 }}>
                    <b>{name}</b>
                    <span>{text}</span>
                    {n < project.flow.length - 1 && <i aria-hidden="true" />}
                  </motion.li>
                ))}
              </ol>
            </section>

            {project.timeline && (
              <section>
                <h3>How it started</h3>
                <ol className="dates">
                  {project.timeline.map(([when, what]) => (
                    <li key={when}>
                      <b>{when}</b>
                      <span>{what}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <motion.section {...rise} className="point">
              <h3>{project.point.title}</h3>
              <p>{project.point.text}</p>
              {project.related && (
                <a className="more" href={project.related.href}>
                  {project.related.label}
                </a>
              )}
            </motion.section>
          </div>

          <nav className="case-next" aria-label="More projects">
            <a href={'#' + before.id}>
              <ArrowLeft aria-hidden="true" />
              <span>
                <small>Previous</small> {before.title}
              </span>
            </a>
            <a href={'#' + after.id}>
              <span>
                <small>Next</small> {after.title}
              </span>
              <ArrowRight aria-hidden="true" />
            </a>
          </nav>
        </div>
      </motion.div>
    </dialog>
  );
}
