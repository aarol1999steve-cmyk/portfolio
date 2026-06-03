import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'Linux Fundamentals',
    skills: ['Terminal navigation', 'File permissions', 'Linux basics'],
    icon: '🐧',
  },
  {
    title: 'Android Application Development',
    skills: ['Mobile UI/UX', 'Application lifecycle', 'Android fundamentals'],
    icon: '📱',
  },
  {
    title: 'Business Corporate Etiquette',
    skills: ['Professional communication', 'Workplace standards', 'Corporate behavior'],
    icon: '💼',
  },
];

export default function Certifications() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subheading mb-3">Professional credentials</p>
          <h2 className="section-heading">Certifications</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-8 card-hover"
            >
              <div className="text-5xl mb-4">{cert.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Award size={20} className="text-primary-500" />
                {cert.title}
              </h3>
              <ul className="space-y-2">
                {cert.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
