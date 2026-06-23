'use client';

import { CSSProperties, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Quote, TrendingUp } from 'lucide-react';
import StatsBar from '@/components/StatsBar';
import { TESTIMONIALS } from '@/lib/constants';

type TestimonialEntry = (typeof TESTIMONIALS)[number];
type CourseStyle = { pill: string; bar: string; avatar: string };

const COURSE_STYLES: Record<string, CourseStyle> = {
  'Corporate Accounting': {
    pill: 'bg-blue-100 text-blue-700',
    bar: 'bg-blue-600',
    avatar: 'bg-blue-600',
  },
  Logistics: {
    pill: 'bg-amber-100 text-amber-700',
    bar: 'bg-amber-500',
    avatar: 'bg-amber-500',
  },
  'GCA Program': {
    pill: 'bg-emerald-100 text-emerald-700',
    bar: 'bg-emerald-600',
    avatar: 'bg-emerald-600',
  },
};

const DEFAULT_STYLE: CourseStyle = {
  pill: 'bg-blue-100 text-blue-700',
  bar: 'bg-blue-600',
  avatar: 'bg-blue-600',
};

function TestimonialCard({ t }: { t: TestimonialEntry }) {
  const style = COURSE_STYLES[t.course] ?? DEFAULT_STYLE;

  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg overflow-hidden flex flex-col transition-shadow duration-300 shrink-0"
      style={{ width: '280px' }}
    >
      {/* Course accent bar */}
      <div className={`h-1 w-full ${style.bar}`} />

      <div className="p-4 flex flex-col gap-3">
        {/* Stars + course pill */}
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${style.pill}`}>
            {t.course}
          </span>
        </div>

        {/* Quote */}
        <div className="relative">
          <Quote className="w-5 h-5 text-gray-100 absolute -top-0.5 -left-0.5" fill="currentColor" />
          <p className="text-gray-600 text-xs leading-relaxed italic pl-4">
            {t.quote}
          </p>
        </div>

        {/* Before → After */}
        <div className="flex items-center gap-1.5 text-[11px]">
          <div className="flex-1 bg-red-50 border border-red-100 rounded-lg p-2">
            <p className="text-red-500 font-bold uppercase tracking-wide text-[9px] mb-0.5">Before</p>
            <p className="text-gray-600 leading-snug">{t.before}</p>
          </div>
          <div className="shrink-0 w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center">
            <ArrowRight className="w-3 h-3 text-amber-600" />
          </div>
          <div className="flex-1 bg-green-50 border border-green-100 rounded-lg p-2">
            <p className="text-green-600 font-bold uppercase tracking-wide text-[9px] mb-0.5">After</p>
            <p className="text-gray-600 leading-snug">{t.after}</p>
          </div>
        </div>

        {/* Student info */}
        <div className="pt-2 border-t border-gray-100 flex items-center gap-2">
          <div className={`w-7 h-7 rounded-full ${style.avatar} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
            {t.name.charAt(0)}
          </div>
          <div>
            <p className="text-xs font-bold text-gray-900 leading-tight">{t.name}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">{t.branch} Branch</p>
          </div>
          <div className="ml-auto">
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  speed = 35,
}: {
  items: TestimonialEntry[];
  direction: 'left' | 'right';
  speed?: number;
}) {
  const [paused, setPaused] = useState(false);
  const doubled = [...items, ...items];

  const trackStyle: CSSProperties = {
    display: 'flex',
    gap: '20px',
    width: 'max-content',
    paddingTop: '8px',
    paddingBottom: '8px',
    animationName: direction === 'left' ? 'marquee-left' : 'marquee-right',
    animationDuration: `${speed}s`,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    animationPlayState: paused ? 'paused' : 'running',
  };

  const wrapStyle: CSSProperties = {
    overflow: 'hidden',
    paddingTop: '4px',
    paddingBottom: '4px',
    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
    maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
  };

  return (
    <div
      style={wrapStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div style={trackStyle}>
        {doubled.map((t, i) => (
          <TestimonialCard key={`${direction}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

function useMarqueeKeyframes() {
  useEffect(() => {
    const id = 'marquee-keyframes';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      @keyframes marquee-left {
        0%   { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      @keyframes marquee-right {
        0%   { transform: translateX(-50%); }
        100% { transform: translateX(0); }
      }
    `;
    document.head.appendChild(style);
  }, []);
}

export default function SuccessStories() {
  useMarqueeKeyframes();
  const mid = Math.ceil(TESTIMONIALS.length / 2);
  const row1 = TESTIMONIALS;
  const row2 = [...TESTIMONIALS.slice(mid), ...TESTIMONIALS.slice(0, mid)];

  return (
    <>
      <section className="bg-gray-50 py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center mb-14"
          >
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Student Success Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Real Students.{' '}
              <span className="text-[#1E3A8A]">Real Career Growth.</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-base">
              Hundreds of students across Kerala have transformed their careers with CAMFiN Global Academy.
            </p>
          </motion.div>

          {/* Stats bar */}
          <div className="mb-14">
            <StatsBar />
          </div>
        </div>

        {/* Full-bleed marquee rows */}
        <div className="flex flex-col gap-5 px-4">
          <MarqueeRow items={row1} direction="left" speed={30} />
          <MarqueeRow items={row2} direction="right" speed={25} />
        </div>
      </section>
    </>
  );
}
