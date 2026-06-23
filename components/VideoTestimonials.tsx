'use client';

import { useState, useRef, useEffect, CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Play, MapPin } from 'lucide-react';
import { VIDEO_TESTIMONIALS } from '@/lib/constants';

type VideoEntry = (typeof VIDEO_TESTIMONIALS)[number];

const CARD_GRADIENTS = [
  'from-blue-900 via-blue-800 to-blue-700',
  'from-teal-900 via-teal-800 to-emerald-700',
  'from-orange-900 via-amber-800 to-amber-700',
];

/* ─── Video card ───────────────────────────────────────────────── */
function VideoCard({
  video,
  colorIndex,
}: {
  video: VideoEntry;
  colorIndex: number;
}) {
  const [playing, setPlaying] = useState(false);
  const [srcLoaded, setSrcLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (srcLoaded && videoRef.current) {
      videoRef.current.play();
    }
  }, [srcLoaded]);

  const handlePlay = () => {
    setPlaying(true);
    if (!srcLoaded) {
      setSrcLoaded(true); // triggers useEffect → play
    } else {
      videoRef.current?.play();
    }
  };

  const gradient = CARD_GRADIENTS[colorIndex % CARD_GRADIENTS.length];

  return (
    <div
      className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer shrink-0"
      style={{ width: '340px', height: '212px' }}
    >
      {/* Gradient bg */}
      <div className={`absolute inset-0 bg-linear-to-br ${gradient}`} />

      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Video element */}
      <video
        ref={videoRef}
        src={srcLoaded ? video.src : undefined}
        poster={video.poster}
        controls={playing}
        playsInline
        preload="none"
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Pre-play overlay */}
      {!playing && (
        <>
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />

          {/* Play button */}
          <button
            onClick={handlePlay}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="relative flex items-center justify-center">
              <span className="absolute w-16 h-16 rounded-full bg-[#F59E0B]/30 animate-ping" />
              <span className="relative w-14 h-14 bg-[#F59E0B] hover:bg-amber-400 rounded-full flex items-center justify-center shadow-2xl transition-all duration-200 group-hover:scale-110">
                <Play className="w-5 h-5 text-white ml-1" fill="white" />
              </span>
            </span>
          </button>

          {/* Student info */}
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-3 pointer-events-none">
            <p className="text-white font-bold text-sm leading-tight">{video.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-[#F59E0B] text-amber-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                {video.course}
              </span>
              <span className="flex items-center gap-1 text-white/60 text-xs">
                <MapPin className="w-3 h-3" />
                {video.branch}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Marquee row ──────────────────────────────────────────────── */
function MarqueeRow({
  videos,
  direction,
  speed = 35,
}: {
  videos: VideoEntry[];
  direction: 'left' | 'right';
  speed?: number;
}) {
  const [paused, setPaused] = useState(false);

  // Double the list for a seamless loop (animate to -50% then reset)
  const items = [...videos, ...videos];

  const trackStyle: CSSProperties = {
    display: 'flex',
    gap: '16px',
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
    // Left & right fade masks
    WebkitMaskImage:
      'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
    maskImage:
      'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
  };

  return (
    <div
      style={wrapStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div style={trackStyle}>
        {items.map((video, i) => (
          <VideoCard
            key={`${direction}-${i}`}
            video={video}
            colorIndex={i % videos.length}
          />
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

/* ─── Section ──────────────────────────────────────────────────── */
export default function VideoTestimonials() {
  useMarqueeKeyframes();
  const row1 = VIDEO_TESTIMONIALS;
  const mid = Math.ceil(VIDEO_TESTIMONIALS.length / 2);
  const row2 = [...VIDEO_TESTIMONIALS.slice(mid), ...VIDEO_TESTIMONIALS.slice(0, mid)];

  return (
    <>
      <section className="py-16 sm:py-24 bg-linear-to-b from-[#0c1a40] to-[#1e3a8a] overflow-hidden">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
              <Play className="w-3 h-3" fill="currentColor" />
              Student Stories
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Hear It From Our Students
            </h2>
            <p className="mt-3 text-blue-200/70 text-base max-w-xl mx-auto">
              Real students. Real results. Watch how CAMFiN Global Academy
              transformed their careers.
            </p>
          </motion.div>
        </div>

        {/* Full-bleed marquee rows */}
        <div className="flex flex-col gap-5 px-4">
          <MarqueeRow videos={row1} direction="left" speed={30} />
          <MarqueeRow videos={row2} direction="right" speed={25} />
        </div>
      </section>
    </>
  );
}
