'use client';

import { motion } from 'framer-motion';
import { BookOpen, Users, Truck, ArrowRight, ChevronRight, Flame } from 'lucide-react';
import { COURSE_CARDS } from '@/lib/constants';

type IconKey = 'accounting' | 'hr' | 'logistics';

const ICONS: Record<IconKey, React.ElementType> = {
  accounting: BookOpen,
  hr: Users,
  logistics: Truck,
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.55, ease: 'easeOut' as const },
  }),
};

export default function CoursesSection() {
  const scrollToForm = () => {
    document.getElementById('hero-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="courses" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              <Flame className="w-3.5 h-3.5" />
              High Demand Courses
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Explore Our Courses
            </h2>
            <p className="mt-2 text-gray-500 text-base max-w-lg">
              Industry-focused programs designed for real-world careers in Kerala and beyond.
            </p>
          </div>

          {/* CTA on desktop */}
          <button
            onClick={scrollToForm}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-blue-700 transition-colors shrink-0"
          >
            Get Free Counseling
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COURSE_CARDS.map((course, i) => {
            const Icon = ICONS[course.icon];
            return (
              <motion.div
                key={course.tag}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden flex flex-col transition-shadow duration-300"
              >
                {/* Visual area */}
                <div className={`relative h-52 bg-linear-to-br ${course.gradient} overflow-hidden flex flex-col justify-between p-6`}>
                  {/* Decorative circles */}
                  <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-black/10 -mb-8 -ml-6" />

                  {/* Top row: badge + icon */}
                  <div className="flex items-start justify-between relative z-10">
                    {course.badge && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold bg-amber-400 text-amber-900 px-2.5 py-1 rounded-full">
                        {course.badge}
                      </span>
                    )}
                    <div className={`ml-auto ${course.iconBg} rounded-xl p-2.5`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Course tag + subtitle */}
                  <div className="relative z-10">
                    <div className="text-5xl font-black text-white/90 leading-none tracking-tight">
                      {course.tag}
                    </div>
                    <div className="text-xs text-white/60 mt-1 font-medium tracking-wide">
                      {course.subtitle}
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    {course.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-6 flex-1">
                    {course.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                        <ChevronRight className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* CTAs */}
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={scrollToForm}
                      className="flex-1 bg-[#1E3A8A] hover:bg-blue-800 text-white text-sm font-semibold py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      Know More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={scrollToForm}
                      className="flex-1 border-2 border-[#F59E0B] text-amber-600 hover:bg-amber-50 text-sm font-semibold py-2.5 px-3 rounded-xl transition-colors text-center"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 bg-[#1E3A8A] text-white text-sm font-semibold px-6 py-3 rounded-xl"
          >
            Get Free Course Counseling
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
