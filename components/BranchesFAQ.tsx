'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import Accordion from '@/components/ui/Accordion';
import { FAQ_ITEMS, BRANCHES_INFO } from '@/lib/constants';

export default function BranchesFAQ() {
  const [activeBranch, setActiveBranch] = useState(0);
  const branch = BRANCHES_INFO[activeBranch];

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Branches */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="text-center mb-8">
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
              Our Locations
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
              Branches Across Kerala
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              Find a CAMFiN Global Academy branch near you.
            </p>
          </div>

          {/* Two-column layout: selector left, map right */}
          <div className="grid lg:grid-cols-5 gap-6 items-stretch">
            {/* Left: branch list */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              {BRANCHES_INFO.map((b, i) => (
                <button
                  key={b.name}
                  onClick={() => setActiveBranch(i)}
                  className={`w-full text-left flex items-center gap-4 px-5 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 border-2 ${
                    activeBranch === i
                      ? 'bg-blue-900 text-white border-blue-900 shadow-lg'
                      : 'bg-blue-50 text-blue-900 border-transparent hover:border-blue-200 hover:bg-blue-100'
                  }`}
                >
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${activeBranch === i ? 'bg-white/15' : 'bg-blue-100'}`}>
                    <MapPin size={16} className={activeBranch === i ? 'text-amber-400' : 'text-blue-700'} />
                  </span>
                  <div>
                    <div className="font-bold">{b.name} Branch</div>
                    <div className={`text-xs mt-0.5 font-normal ${activeBranch === i ? 'text-blue-200' : 'text-gray-500'}`}>
                      {b.address}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Right: active branch card */}
            <motion.div
              key={activeBranch}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="h-full bg-linear-to-br from-blue-900 to-blue-800 rounded-2xl p-6 text-white shadow-xl flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{branch.name} Branch</h3>
                    <div className="flex items-center gap-1.5 text-blue-200 text-sm mt-1">
                      <MapPin size={13} />
                      {branch.address}
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-amber-400" />
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="flex-1 min-h-40 bg-blue-700/40 rounded-xl flex items-center justify-center text-blue-300 text-sm border border-blue-700/50">
                  {/* TODO: Replace with real Google Maps iframe */}
                  Map of {branch.name}
                </div>

                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 text-sm w-full"
                >
                  <Navigation size={15} />
                  Get Directions
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center mb-10"
          >
            <span className="inline-block bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
              Common Questions
            </h2>
            <p className="text-gray-500 mt-3">
              Everything you need to know before enrolling.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Accordion items={FAQ_ITEMS} />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
