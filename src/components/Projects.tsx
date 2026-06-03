import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Portfolio Website',
    category: 'Web Development',
    description:
      'Responsive personal portfolio website built using HTML, CSS, and JavaScript. Showcases skills, education, certifications, and projects with smooth animations and modern design.',
    image: 'https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    color: 'sky',
    year: '2024',
  },
  {
    title: 'Student Management System',
    category: 'Desktop Application',
    description:
      'A comprehensive student record management system built with Java and SQL. Features CRUD operations, search functionality, and report generation for academic institutions.',
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Java', 'SQL', 'JDBC', 'Swing'],
    color: 'cyan',
    year: '2024',
  },
  {
    title: 'E-commerce UI Design',
    category: 'Frontend Development',
    description:
      'A modern e-commerce frontend interface with product listings, cart functionality, and responsive layouts designed for an optimal shopping experience.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    color: 'amber',
    year: '2023',
  },
  {
    title: 'Library Management System',
    category: 'Database Project',
    description:
      'A database-driven library management system with Python and SQL backend. Handles book inventory, member records, issue/return tracking, and fine calculation.',
    image: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Python', 'MySQL', 'DBMS', 'CRUD'],
    color: 'emerald',
    year: '2023',
  },
  {
    title: 'Weather App',
    category: 'Web Application',
    description:
      'A weather forecast application that displays real-time weather data using API integration. Features location search, temperature units toggle, and visual weather indicators.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['JavaScript', 'API Integration', 'CSS3', 'Fetch API'],
    color: 'rose',
    year: '2024',
  },
  {
    title: 'Android To-Do App',
    category: 'Mobile Development',
    description:
      'A feature-rich Android to-do application with task categories, priority levels, due dates, and local storage. Built using Java and Android SQLite database.',
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Android', 'Java', 'SQLite', 'Material UI'],
    color: 'violet',
    year: '2024',
  },
];

const colorMap: Record<string, { border: string; text: string; bg: string; badge: string }> = {
  sky: { border: 'border-sky-500/25', text: 'text-sky-400', bg: 'bg-sky-500/10', badge: 'bg-sky-500/15 text-sky-300' },
  cyan: { border: 'border-cyan-500/25', text: 'text-cyan-400', bg: 'bg-cyan-500/10', badge: 'bg-cyan-500/15 text-cyan-300' },
  amber: { border: 'border-amber-500/25', text: 'text-amber-400', bg: 'bg-amber-500/10', badge: 'bg-amber-500/15 text-amber-300' },
  emerald: { border: 'border-emerald-500/25', text: 'text-emerald-400', bg: 'bg-emerald-500/10', badge: 'bg-emerald-500/15 text-emerald-300' },
  rose: { border: 'border-rose-500/25', text: 'text-rose-400', bg: 'bg-rose-500/10', badge: 'bg-rose-500/15 text-rose-300' },
  violet: { border: 'border-violet-500/25', text: 'text-violet-400', bg: 'bg-violet-500/10', badge: 'bg-violet-500/15 text-violet-300' },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-600/5 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sky-400 font-mono text-sm font-semibold tracking-widest uppercase mb-3 block">
            My work
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white section-heading">
            Projects
          </h2>
          <p className="text-slate-400 mt-6 max-w-xl mx-auto text-base">
            A selection of academic and personal projects showcasing my skills across different domains.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => {
            const c = colorMap[project.color];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className={`glass-card rounded-2xl overflow-hidden border ${c.border} group cursor-pointer transition-all duration-300 hover:shadow-2xl`}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${c.badge}`}>
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="text-xs font-mono text-slate-400 glass px-2 py-1 rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 glass rounded-full border border-white/5 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <button className={`flex items-center gap-1.5 text-xs font-semibold ${c.text} hover:opacity-75 transition-opacity`}>
                      <Globe size={13} />
                      Live Demo
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors">
                      <Github size={13} />
                      Source Code
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors ml-auto">
                      <ExternalLink size={13} />
                      Details
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
