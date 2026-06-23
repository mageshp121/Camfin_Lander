'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, Users, Briefcase, MapPin, ChevronRight } from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import { TRUST_BADGES } from '@/lib/constants';

const badgeIcons = [CheckCircle2, Users, Briefcase, MapPin];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 pt-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-700/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-800/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold px-3 py-1.5 rounded-full">
                <GraduationCap size={14} />
                Admissions Open — Limited Seats
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
            >
              Build a Successful Career with{' '}
              <span className="text-amber-400">Industry-Focused</span> Professional Courses
            </motion.h1>

            {/* Subheadline */}
            <motion.p variants={itemVariants} className="text-blue-200 text-base sm:text-lg leading-relaxed">
              <span className="font-semibold text-white">Accounting | Logistics | HR Management</span>
              <br />
              Get expert career guidance and choose the right course for your future.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-3"
            >
              {TRUST_BADGES.map((badge, i) => {
                const Icon = badgeIcons[i];
                return (
                  <motion.div
                    key={badge}
                    variants={itemVariants}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 border border-white/20"
                  >
                    <Icon size={16} className="text-amber-400 shrink-0" />
                    <span className="text-white text-xs sm:text-sm font-medium">{badge}</span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3">
              <a
                href="#hero-form"
                className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/30 transition-all duration-200"
              >
                Get Free Consultation
              </a>
              <a
                href="#courses"
                className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-900 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all duration-200"
              >
                Get Course Details
                <ChevronRight size={16} className="text-amber-500" />
              </a>
            </motion.div>

            {/* Mobile-only social proof */}
            <motion.div
              variants={itemVariants}
              className="lg:hidden flex items-center gap-3 text-blue-200 text-sm"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="w-8 h-8 rounded-full bg-blue-600 border-2 border-blue-900 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(64 + n)}
                  </div>
                ))}
              </div>
              <span>2,500+ students trained across Kerala</span>
            </motion.div>
          </motion.div>

          {/* Right: Lead Form */}
          <motion.div
            id="hero-form"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8"
          >
            <div className="mb-5">
              <h2 className="text-xl font-bold text-blue-900">Get Free Career Counseling</h2>
              <p className="text-gray-500 text-sm mt-1">
                Fill in your details — our counselor will call you within 24 hours.
              </p>
            </div>
            <LeadForm source="hero" ctaText="Get Free Career Counseling →" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
