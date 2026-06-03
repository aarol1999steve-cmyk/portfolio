import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart } from 'lucide-react';

export default function Volunteer() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-subheading mb-3">Social responsibility</p>
          <h2 className="section-heading">Leadership & Volunteering</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-12 card-hover"
        >
          <div className="flex items-start gap-6">
            <Heart className="text-primary-500 w-12 h-12 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Youth Red Cross (YRC)</h3>
              <p className="text-primary-600 dark:text-primary-400 font-semibold mb-4">Nitte University</p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Active member contributing to community service activities, teamwork initiatives, and social welfare programs. Dedicated to making a positive impact through volunteer work and leadership roles.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
