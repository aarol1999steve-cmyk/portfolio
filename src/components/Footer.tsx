import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Aarol Stanley Lobo</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              BCA Student | Programming Enthusiast | Digital Solutions Builder
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['Home', 'About', 'Skills', 'Education', 'Contact'].map((link) => (
                <li key={link}>
                  <button className="hover:text-white transition-colors">{link}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-500 flex items-center justify-center transition-colors">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-500 flex items-center justify-center transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:aarolstevelobo@gmail.com" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-500 flex items-center justify-center transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm"
        >
          <p>Aarol Stanley Lobo © 2026</p>
          <p className="mt-2 text-slate-500">Built with passion for technology and continuous learning.</p>
        </motion.div>
      </div>
    </footer>
  );
}
