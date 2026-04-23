import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-white/5 pt-20 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 14 14" fill="none" className="w-4 h-4">
                  <path d="M7 1L13 4V10L7 13L1 10V4L7 1Z" fill="#0B0B0F"/>
                </svg>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">SahanLabs</span>
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              We engineer scalable, premium digital products for ambitious brands. From robust software systems to stunning digital experiences.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors text-sm">Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-primary transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="flex flex-col gap-4">
              <li className="text-gray-400 text-sm cursor-pointer hover:text-primary transition-colors">System Development</li>
              <li className="text-gray-400 text-sm cursor-pointer hover:text-primary transition-colors">Web & App Dev</li>
              <li className="text-gray-400 text-sm cursor-pointer hover:text-primary transition-colors">UI/UX Design</li>
              <li className="text-gray-400 text-sm cursor-pointer hover:text-primary transition-colors">Performance Marketing</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} SahanLabs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
