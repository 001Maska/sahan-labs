import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  { id: 1, title: 'Nova Fintech Platform', category: 'System Dev', color: 'from-blue-500/20' },
  { id: 2, title: 'Alura E-Commerce', category: 'Web & App', color: 'from-purple-500/20' },
  { id: 3, title: 'Vanguard Analytics', category: 'UI/UX Design', color: 'from-teal-500/20' },
  { id: 4, title: 'Pulse Healthcare', category: 'System Dev', color: 'from-rose-500/20' },
];

const Portfolio = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="heading-xl mb-6">Our Work</h1>
        <p className="text-xl text-gray-400 max-w-3xl mb-16">
          A showcase of systems, platforms, and experiences engineered for market dominance.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className={`w-full aspect-[4/3] rounded-2xl bg-surface border border-white/5 mb-6 overflow-hidden relative flex items-center justify-center`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${p.color} to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              <span className="text-gray-600 font-display font-medium relative z-10">Project Placeholder</span>
              
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <ExternalLink size={18} className="text-white" />
              </div>
            </div>
            <div className="px-2">
              <span className="text-primary text-sm font-medium tracking-wide uppercase mb-2 block">{p.category}</span>
              <h3 className="text-2xl font-display font-semibold transition-colors group-hover:text-primary">{p.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
