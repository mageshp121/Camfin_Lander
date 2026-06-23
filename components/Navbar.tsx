'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { PHONE_NUMBER } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('hero-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* TODO: Replace with real logo image */}
          <div className="w-9 h-9 rounded-lg bg-blue-900 flex items-center justify-center">
            <span className="text-white font-bold text-sm">CF</span>
          </div>
          <div className="leading-tight">
            <div className="font-bold text-blue-900 text-sm sm:text-base">CAMFiN</div>
            <div className="text-gray-500 text-[10px] sm:text-xs hidden sm:block">Global Academy</div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="hidden sm:flex items-center gap-1.5 text-sm text-gray-700 hover:text-blue-900 transition-colors font-medium"
          >
            <Phone size={15} className="text-amber-500" />
            {PHONE_NUMBER}
          </a>
          <button
            onClick={scrollToForm}
            className="bg-amber-500 hover:bg-amber-400 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
          >
            Get Free Counseling
          </button>
        </div>
      </div>
    </motion.header>
  );
}
