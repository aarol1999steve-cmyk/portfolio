import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const educationData = [
  {
    institution: 'Nitte University',
    degree: 'Bachelor of Computer Applications (BCA)',
    status: 'Currently pursuing – 2nd Year',
    icon: '🎓',
  },
  {
    institution: 'Christ King PU College',
    degree: 'Completed PU Education',
    status: 'Year: 2022 – 2024',
    icon: '📚',
  },
  {
    institution: 'Karnataka Secondary Education Examination Board',
    degree: 'Secondary School Certificate',
    status: 'Score: 87.3%',
    icon: '✓',
  },
];

export default function Education() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subheading mb-3">My academic journey</p>
          <h2 className="section-heading">Education</h2>
        </motion.div>

        <div className="space-y-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-card rounded-2xl p-6 md:p-8 card-hover flex gap-6"
            >
              <div className="w-14 h-14 min-w-max rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center text-2xl">
                {edu.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{edu.degree}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-semibold mb-2">{edu.institution}</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{edu.status}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
