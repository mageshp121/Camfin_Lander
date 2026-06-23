'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Star, Award, BookOpen } from 'lucide-react';
import {
  FACULTY_ACCOUNTING,
  FACULTY_LOGISTICS,
  TRAINER_DIFFERENTIATORS,
  FACULTY_CARDS,
  FACULTY_TRUST_STATS,
} from '@/lib/constants';

const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const categoryColors = [
  'from-blue-500 to-blue-700',
  'from-amber-400 to-amber-600',
  'from-teal-500 to-teal-700',
  'from-indigo-500 to-indigo-700',
];

export default function FacultySection() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
            Expert Faculty
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
            Learn from Professionals Who Have{' '}
            <span className="text-amber-500">Real Industry Experience</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Our trainers are not just educators — they are practitioners from Accounting, Finance,
            Taxation, Logistics, Supply Chain, and Corporate Operations.
          </p>
        </motion.div>

        {/* Faculty category groups */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {/* Corporate Accounting */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <BookOpen size={20} className="text-blue-700" />
              </div>
              <h3 className="font-bold text-blue-900 text-lg">Corporate Accounting Experts</h3>
            </div>
            <div className="space-y-2.5">
              {FACULTY_ACCOUNTING.map((item) => (
                <div key={item} className="flex items-center gap-2 text-gray-700 text-sm">
                  <CheckCircle2 size={16} className="text-blue-500 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Logistics & Supply Chain */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <Award size={20} className="text-amber-600" />
              </div>
              <h3 className="font-bold text-blue-900 text-lg">Logistics & Supply Chain Experts</h3>
            </div>
            <div className="space-y-2.5">
              {FACULTY_LOGISTICS.map((item) => (
                <div key={item} className="flex items-center gap-2 text-gray-700 text-sm">
                  <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Trainer differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10"
        >
          <h3 className="text-xl font-bold text-blue-900 mb-6">
            What Makes Our Trainers Different?
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {TRAINER_DIFFERENTIATORS.map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-2 bg-white border border-blue-100 rounded-full px-4 py-2 text-sm font-medium text-blue-900 shadow-sm"
              >
                <Star size={14} className="text-amber-500 fill-amber-500" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Faculty profile cards */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12"
        >
          {FACULTY_CARDS.map((faculty, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              {/* Photo placeholder */}
              <div className={`h-36 bg-gradient-to-br ${categoryColors[i % categoryColors.length]} flex items-center justify-center`}>
                {/* TODO: Replace with real faculty photo */}
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {faculty.name.charAt(0)}
                  </span>
                </div>
              </div>

              <div className="p-4">
                {/* TODO: Replace with real faculty name and designation */}
                <h4 className="font-bold text-blue-900 text-sm">{faculty.name}</h4>
                <p className="text-gray-500 text-xs mt-0.5">{faculty.designation}</p>
                <div className="flex items-center gap-1.5 mt-2 mb-3">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  <span className="text-xs text-amber-600 font-semibold">
                    {faculty.experience} Experience
                  </span>
                </div>

                {/* Expertise tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {faculty.expertise.map((tag) => (
                    <span
                      key={tag}
                      className="bg-blue-50 text-blue-700 text-[10px] font-medium px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Certifications */}
                <div className="pt-2 border-t border-gray-100">
                  <div className="text-[10px] text-gray-400 font-medium mb-1">Certifications</div>
                  <div className="flex flex-wrap gap-1">
                    {faculty.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="bg-amber-50 text-amber-700 text-[10px] font-medium px-2 py-0.5 rounded-full"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {FACULTY_TRUST_STATS.map((stat) => (
            <div
              key={stat}
              className="flex items-center gap-3 bg-white rounded-xl p-4 border border-blue-100 shadow-sm"
            >
              <CheckCircle2 size={20} className="text-green-500 shrink-0" />
              <span className="text-sm font-semibold text-blue-900 leading-tight">{stat}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
