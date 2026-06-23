'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function StickyMobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-gray-100 shadow-2xl px-4 py-3"
        >
          <div className="flex gap-3">
            <button
              onClick={() => scrollTo('hero-form')}
              className="flex-1 bg-amber-500 active:bg-amber-600 text-white font-bold text-sm py-3 rounded-xl shadow-md transition-colors"
            >
              Get Free Consultation
            </button>
            <button
              onClick={() => scrollTo('courses')}
              className="flex-1 flex items-center justify-center gap-1 bg-white border-2 border-blue-900 text-blue-900 font-bold text-sm py-3 rounded-xl transition-colors active:bg-blue-50"
            >
              Get Course Details
              <ChevronRight size={15} className="text-amber-500" />
            </button>
          </div>
          <div className="h-safe-area-inset-bottom" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
