import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Smartphone, PenTool, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Background Depth Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Silicon Valley Grade Agency
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="heading-xl mb-6 max-w-5xl"
          >
            We Build Digital Products That <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Dominate</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed"
          >
            SahanLabs engineers scalable software, premium websites, and powerful brand identities that turn visionaries into market leaders.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link to="/contact">
              <Button size="lg" className="w-full sm:w-auto group">
                Scale Your Brand 
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Our Work
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="heading-md mb-4">World-Class Capabilities</h2>
            <p className="text-gray-400 max-w-2xl">End-to-end solutions combining fierce creativity with elite engineering standards.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              delay={0.1}
              icon={Code2}
              title="System Dev"
              description="Custom enterprise software, API integrations, and robust architectures built to scale infinitely."
            />
            <ServiceCard 
              delay={0.2}
              icon={Smartphone}
              title="App & Web Dev"
              description="High-performance web platforms and native mobile applications that deliver flawless user experiences."
            />
            <ServiceCard 
              delay={0.3}
              icon={PenTool}
              title="UI/UX & Branding"
              description="Pixel-perfect interfaces and cohesive brand identities designed to build trust and elevate perceived value."
            />
            <ServiceCard 
              delay={0.4}
              icon={TrendingUp}
              title="Paid Ads & Social"
              description="Data-driven marketing campaigns engineered to slash CPA and multiply your revenue aggressively."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10 glass rounded-3xl p-12 md:p-20 border border-white/10">
          <h2 className="heading-ld text-3xl md:text-5xl font-bold mb-6">Ready to Outperform Your Competitors?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Stop settling for average. Partner with SahanLabs to build an unstoppable digital presence today.
          </p>
          <Link to="/contact">
            <Button size="lg">Start Your Project Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
