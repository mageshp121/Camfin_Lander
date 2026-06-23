'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
  valueClassName?: string;
  labelClassName?: string;
}

export default function StatCounter({
  value,
  suffix = '',
  label,
  duration = 1500,
  valueClassName = 'text-blue-900',
  labelClassName = 'text-gray-600',
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * value));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return (
    <div ref={ref} className="text-center px-4">
      <div className={`text-4xl md:text-5xl font-bold ${valueClassName}`}>
        {count}
        {suffix}
      </div>
      <div className={`text-sm md:text-base mt-2 font-medium ${labelClassName}`}>{label}</div>
    </div>
  );
}
