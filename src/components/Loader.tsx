import { motion, AnimatePresence } from 'framer-motion';
import { Code2 } from 'lucide-react';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-dark-900 flex flex-col items-center justify-center"
    >
      {/* Outer ring */}
      <div className="relative w-28 h-28 mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-sky-500/20" />
        <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-sky-400 animate-spin" />
        <div
          className="absolute inset-3 rounded-full border border-cyan-500/30 animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/50">
            <Code2 size={26} className="text-white" />
          </div>
        </div>
      </div>

      {/* Name */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <h2 className="text-2xl font-black gradient-text mb-1 font-mono">ASL</h2>
        <p className="text-slate-500 text-sm">Aarol Stanley Lobo</p>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 w-48 h-1 bg-slate-800 rounded-full overflow-hidden"
      >
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-sky-600 to-cyan-400 rounded-full"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-slate-600 text-xs mt-4 font-mono"
      >
        Loading portfolio...
      </motion.p>
    </motion.div>
  );
}

export { AnimatePresence };
