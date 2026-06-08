import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 pt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left content */}
          <div>
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">Welcome to my portfolio</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-black mb-6">
              <span className="block">Hi, I'm</span>
              <span className="gradient-text">Aarol Stanley Lobo</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-xl text-slate-700 dark:text-slate-300 mb-3 font-semibold">
              Bachelor of Computer Applications (BCA) Student
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Passionate about programming, problem-solving, and building innovative digital solutions. Based in Karnataka, India.
            </motion.p>

            <motion.p variants={itemVariants} className="text-base text-slate-600 dark:text-slate-400 mb-8 leading-relaxed italic">
              "Passionate about programming, problem-solving, and building innovative digital solutions."
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a
               href="/Resume.pdf"
               download
              className="btn btn-primary px-8 py-3 gap-2 inline-flex items-center"
              >
               <Download size={18} />
                Download Resume
              </a>
              <button className="btn btn-outline px-8 py-3 gap-2">
                Contact Me
                <ArrowRight size={18} />
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12 flex gap-6">
              {[
                { label: 'University', value: 'Nitte University' },
                { label: 'Location', value: 'Karnataka, India' },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{item.label}</p>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right image */}
          <motion.div
            variants={itemVariants}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-3xl opacity-20 blur-3xl" />
              <img
                src="https://images.pexels.com/photos/3862631/pexels-photo-3862631.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Student"
                className="relative w-full h-full rounded-3xl object-cover shadow-2xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
