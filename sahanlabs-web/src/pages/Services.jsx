import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import { Monitor, Layers, PenTool, Megaphone } from 'lucide-react';

const Services = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mb-20"
      >
        <h1 className="heading-xl mb-6">Capabilities engineered for performance.</h1>
        <p className="text-xl text-gray-400">
          We don't just build websites. We engineer precise digital systems designed to capture attention and convert it into revenue.
        </p>
      </motion.div>

      <div className="space-y-32">
        {/* Web Dev */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Monitor size={32} />
            </div>
            <h2 className="heading-md mb-4">Web & App Development</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              We leverage modern frameworks like React, Next.js, and sophisticated back-ends to build platforms that load instantly, secure your data, and operate flawlessly under high traffic conditions.
            </p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> React & Next.js Ecosystems</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Native iOS & Android Apps</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Highly Scalable Databases</li>
            </ul>
          </div>
          <div className="bg-surface rounded-2xl aspect-square border border-white/5 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            <span className="text-gray-600 font-display text-2xl font-semibold">Dev Visual Placeholder</span>
          </div>
        </section>

        {/* UI/UX */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 bg-surface rounded-2xl aspect-square border border-white/5 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent" />
            <span className="text-gray-600 font-display text-2xl font-semibold">Design Visual Placeholder</span>
          </div>
          <div className="order-1 md:order-2">
             <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6">
              <Layers size={32} />
            </div>
            <h2 className="heading-md mb-4">UI/UX & Branding</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Design is how it works. We construct premium, frictionless user experiences paired with bold visual identities. Your brand will look like a multi-million dollar Silicon Valley tech juggernaut from day one.
            </p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> User Journey Mapping</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Premium Visual Identity</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Component-Based Design Systems</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
