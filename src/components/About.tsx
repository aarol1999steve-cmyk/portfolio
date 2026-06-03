import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subheading mb-3">Know me better</p>
          <h2 className="section-heading">About Me</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-12"
        >
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            Motivated Bachelor of Computer Applications (BCA) student with a strong foundation in programming, databases, and computer systems. Technically proficient in Java, Python, SQL, HTML, and CSS. Committed to continuous learning and problem-solving, seeking opportunities to apply technical skills and contribute to innovative projects in a professional environment.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: 'Student Status', value: 'BCA 2nd Year' },
              { label: 'University', value: 'Nitte University' },
              { label: 'Location', value: 'Karnataka, India' },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="p-4 rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 border border-primary-200 dark:border-primary-800/30"
              >
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{item.label}</p>
                <p className="text-lg font-bold gradient-text">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
