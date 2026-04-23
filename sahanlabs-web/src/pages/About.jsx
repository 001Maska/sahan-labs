import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="heading-xl mb-6">Built by visionaries, for visionaries.</h1>
        <p className="text-xl text-gray-400 max-w-3xl leading-relaxed mb-20">
          SahanLabs was founded with a singular mission: to bring elite, Silicon Valley-grade digital engineering and design to ambitious companies across the globe. We don't settle for average, and neither should you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
        <div className="bg-surface rounded-2xl p-10 border border-white/5">
          <h3 className="text-2xl font-display font-semibold mb-4">Our Mission</h3>
          <p className="text-gray-400 leading-relaxed">
            To empower forward-thinking brands with robust, scalable technology and stunning brand identities that give them an unfair advantage against their competitors.
          </p>
        </div>
        <div className="bg-surface rounded-2xl p-10 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] pointer-events-none" />
          <h3 className="text-2xl font-display font-semibold mb-4">Our Vision</h3>
          <p className="text-gray-400 leading-relaxed">
            To become the premier tech agency recognized globally for transforming complex ideas into flawless, high-converting digital realities.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
