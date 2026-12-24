import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { projects, type Project } from '../data/projects';
import { Heading, Title } from './Bits';

/** Each panel sticks, then the next one slides over it. Tall panels scroll to their end first. */
function Panel({ project, last }: { project: Project; last: boolean }) {
  const panel = useRef<HTMLElement>(null);
  const start = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const measure = () => setTop(Math.min(0, window.innerHeight - panel.current!.offsetHeight));
    const watch = new ResizeObserver(measure);
    watch.observe(panel.current!);
    window.addEventListener('resize', measure);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: end, offset: ['start end', 'start start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.9]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, last ? 0 : 0.6]);
  const { Sketch } = project;

  /** Tabbing to something that another panel covers brings it back into view. */
  const reveal = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const el = e.target as HTMLElement;
    const box = el.getBoundingClientRect();
    const seen = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    if (seen && (el.contains(seen) || seen.contains(el))) return;
    const own = panel.current!.getBoundingClientRect();
    const need = box.bottom - own.top + 60 - window.innerHeight;
    const most = Math.max(0, own.height - window.innerHeight);
    const from = start.current!.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: from + Math.min(most, Math.max(0, need)), behavior: 'instant' });
  };

  return (
    <>
      <div ref={start} />
      <article
        ref={panel}
        className="panel-pin"
        style={{ top }}
        aria-labelledby={'title-' + project.id}
        onKeyUp={reveal}
      >
        <motion.div className={'panel ' + project.tone} style={{ scale }}>
          <div className="panel-in">
            <div className="panel-text">
              <p className="kind">{project.kind}</p>
              <h3 id={'title-' + project.id}>
                <Title>{project.title}</Title>
              </h3>
              <p className="sum">{project.summary}</p>
              <ul className="stack" aria-label="Built with">
                {project.stack.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ y: 22, rotate: -7 }}
                    whileInView={{ y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 + i * 0.05, type: 'spring', stiffness: 240, damping: 13 }}
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
              <a className="btn solid" href={'#' + project.id}>
                Read the case study <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <motion.figure
              initial={{ y: 70, rotate: 3 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            >
              <Sketch />
              <figcaption>{project.sketchNote}</figcaption>
            </motion.figure>
          </div>
          <motion.i className="shade" style={{ opacity: shade }} aria-hidden="true" />
        </motion.div>
      </article>
      <div ref={end} />
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="band">
        <div className="wrap split">
          <Heading>Projects</Heading>
          <p>Each one has a case study, and a small interactive sketch that shows the idea at work.</p>
        </div>
      </div>
      <div className="panels">
        {projects.map((p, i) => (
          <Panel key={p.id} project={p} last={i === projects.length - 1} />
        ))}
      </div>
    </section>
  );
}
