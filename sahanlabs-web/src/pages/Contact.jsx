import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="heading-xl mb-6">Let's build something extraordinary.</h1>
          <p className="text-xl text-gray-400 mb-12 max-w-md">
            Ready to outperform your competition? Reach out today and let's discuss how SahanLabs can scale your vision.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-primary shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 font-medium mb-1">Email Us</h4>
                <p className="text-lg font-medium">hello@sahanlabs.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-primary shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 font-medium mb-1">Call Us</h4>
                <p className="text-lg font-medium">+1 (234) 567-890</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-primary shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 font-medium mb-1">Headquarters</h4>
                <p className="text-lg font-medium">Silicon Valley, CA<br/>Global Remote Operations</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface rounded-3xl p-8 md:p-10 border border-white/5"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">First Name</label>
                <input type="text" className="bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">Last Name</label>
                <input type="text" className="bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-400">Email Address</label>
              <input type="email" className="bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@company.com" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-400">How can we help?</label>
              <textarea rows={4} className="bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
            </div>

            <Button type="submit" className="mt-2 w-full">Submit Inquiry</Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
