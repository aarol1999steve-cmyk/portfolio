import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
} from 'lucide-react';

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaJava,
  FaReact,
} from 'react-icons/fa';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Side */}
          <div>
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 shadow-md mb-6"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold">
                Welcome to my Portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-black leading-tight mb-6"
            >
              Hi, I'm
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Aarol Stanley Lobo
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-4"
            >
              Bachelor of Computer Applications (BCA) Student
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8"
            >
              Passionate about Full Stack Development, Software Engineering,
              Problem Solving, and creating modern digital experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a
                href="/Resume.pdf"
                download
                className="btn btn-primary px-8 py-3 inline-flex items-center gap-2"
              >
                <Download size={18} />
                Download Resume
              </a>

              <a
                href="#contact"
                className="btn btn-outline px-8 py-3 inline-flex items-center gap-2"
              >
                Contact Me
                <ArrowRight size={18} />
              </a>
            </motion.div>

            {/* Tech Stack */}
            <motion.div variants={itemVariants}>
              <p className="font-semibold mb-4 text-slate-700 dark:text-slate-300">
                Tech Stack
              </p>

              <div className="flex gap-5 text-4xl">
                <FaHtml5 />
                <FaCss3Alt />
                <FaJs />
                <FaReact />
                <FaJava />
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex gap-10"
            >
              <div>
                <p className="text-sm text-slate-500">University</p>
                <p className="font-semibold">Nitte University</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="font-semibold">Karnataka, India</p>
              </div>
            </motion.div>
          </div>

          {/* Right Side Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl"></div>

              <img
                src="/peakpx.jpg"
                alt="Aarol Stanley Lobo"
                className="relative w-80 h-80 object-cover rounded-full border-4 border-white shadow-2xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}