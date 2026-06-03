import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const languages = [
  { name: 'English', level: 'Fluent', color: 'from-blue-500 to-cyan-500' },
  { name: 'Kannada', level: 'Native', color: 'from-orange-500 to-red-500' },
  { name: 'Hindi', level: 'Proficient', color: 'from-orange-400 to-yellow-500' },
  { name: 'Japanese', level: 'Beginner', color: 'from-red-500 to-pink-500' },
];

export default function Languages() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subheading mb-3">Communication skills</p>
          <h2 className="section-heading">Languages</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {languages.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center card-hover"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${lang.color} flex items-center justify-center text-white text-2xl font-bold`}>
                {lang.name.charAt(0)}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{lang.name}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold">{lang.level}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
