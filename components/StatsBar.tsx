'use client';

import { motion } from 'framer-motion';
import StatCounter from '@/components/ui/StatCounter';
import { STATS } from '@/lib/constants';

export default function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl overflow-hidden bg-[#1E3A8A]"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`py-10 px-6 flex flex-col items-center text-center
              ${i % 2 === 0 ? '' : 'bg-white/5'}
              border-b border-blue-800 last:border-b-0
              lg:border-b-0 lg:border-r lg:last:border-r-0 lg:border-blue-800`}
          >
            <StatCounter
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              valueClassName="text-white"
              labelClassName="text-blue-200"
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
