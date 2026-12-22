import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const BadmintonVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [14, -14]);

  return (
    <div
      ref={containerRef}
      className="relative my-14 overflow-hidden rounded-2xl border border-[#D5B77C]/15 bg-[#111113] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      aria-label="Illustration of a white shuttlecock resting on a dark computer desk under warm lamp light"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
        {/* Deep obsidian background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 62% 28%, rgba(213, 183, 124, 0.16) 0%, rgba(28, 24, 18, 0.65) 45%, #0B0B0D 100%)',
          }}
        />

        {/* Desk lamp cone of warm golden light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-8 h-[130%] w-64 rotate-[18deg] opacity-40 blur-2xl sm:right-16 sm:w-80"
          style={{
            background:
              'linear-gradient(180deg, rgba(213, 183, 124, 0.35) 0%, rgba(213, 183, 124, 0.08) 55%, transparent 100%)',
          }}
        />

        {/* Dark walnut computer desk surface */}
        <div
          className="absolute inset-x-0 bottom-0 h-[42%] border-t border-[#D5B77C]/10"
          style={{
            background:
              'linear-gradient(180deg, #171411 0%, #100E0C 45%, #090909 100%)',
          }}
        />

        {/* Subtle desk grain highlight */}
        <div
          className="absolute inset-x-0 bottom-[42%] h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 5%, rgba(213,183,124,0.22) 55%, transparent 95%)',
          }}
        />

        {/* Subtle silhouette of a dark laptop edge & monitor glow on the left */}
        <motion.div
          style={{ y: parallaxY }}
          className="absolute bottom-[36%] left-[8%] h-24 w-44 rounded-t-md border border-white/5 bg-gradient-to-b from-[#1a1a1f] to-[#0f0f12] shadow-2xl sm:h-32 sm:w-64"
        >
          <div className="mx-3 mt-3 h-1.5 w-16 rounded-full bg-[#D5B77C]/15" />
          <div className="mx-3 mt-2 h-1 w-28 rounded-full bg-white/5" />
          <div className="mx-3 mt-1.5 h-1 w-20 rounded-full bg-white/5" />
        </motion.div>

        {/* Detailed Feather Shuttlecock resting on the right side of the desk */}
        <motion.div
          style={{ y: parallaxY }}
          className="absolute bottom-[25%] right-[14%] sm:bottom-[26%] sm:right-[18%]"
        >
          <svg
            viewBox="0 0 220 140"
            className="h-28 w-44 drop-shadow-[0_14px_18px_rgba(0,0,0,0.85)] sm:h-36 sm:w-56"
            fill="none"
          >
            <defs>
              <radialGradient id="shuttleShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="corkGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5F0E8" />
                <stop offset="60%" stopColor="#D6CFC2" />
                <stop offset="100%" stopColor="#9A8E7A" />
              </linearGradient>
              <linearGradient id="featherGrad" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#F7F3EB" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#DFD8CA" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#A99F8D" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {/* Ground shadow on desk */}
            <ellipse cx="108" cy="112" rx="74" ry="13" fill="url(#shuttleShadow)" />

            {/* Tilted Shuttlecock */}
            <g transform="translate(36, 26) rotate(-14 75 52)">
              {/* Feather skirt */}
              <path
                d="M44 46 L124 14 L134 25 L48 52 Z"
                fill="url(#featherGrad)"
                stroke="#F5F0E8"
                strokeOpacity="0.28"
                strokeWidth="0.7"
              />
              <path
                d="M46 50 L134 27 L139 40 L48 56 Z"
                fill="url(#featherGrad)"
                stroke="#F5F0E8"
                strokeOpacity="0.32"
                strokeWidth="0.7"
              />
              <path
                d="M48 55 L139 42 L139 56 L48 61 Z"
                fill="url(#featherGrad)"
                stroke="#F5F0E8"
                strokeOpacity="0.26"
                strokeWidth="0.7"
              />
              <path
                d="M47 60 L137 58 L131 71 L45 65 Z"
                fill="url(#featherGrad)"
                stroke="#F5F0E8"
                strokeOpacity="0.2"
                strokeWidth="0.7"
              />
              <path
                d="M44 64 L128 73 L118 83 L42 69 Z"
                fill="url(#featherGrad)"
                stroke="#F5F0E8"
                strokeOpacity="0.16"
                strokeWidth="0.7"
              />

              {/* Feather quills */}
              <line x1="46" y1="49" x2="128" y2="21" stroke="#F5F0E8" strokeOpacity="0.45" strokeWidth="1" />
              <line x1="47" y1="53" x2="136" y2="35" stroke="#F5F0E8" strokeOpacity="0.5" strokeWidth="1" />
              <line x1="48" y1="58" x2="138" y2="49" stroke="#F5F0E8" strokeOpacity="0.45" strokeWidth="1" />
              <line x1="46" y1="62" x2="133" y2="64" stroke="#F5F0E8" strokeOpacity="0.35" strokeWidth="1" />
              <line x1="43" y1="66" x2="122" y2="78" stroke="#F5F0E8" strokeOpacity="0.28" strokeWidth="1" />

              {/* Binding thread band */}
              <path
                d="M66 41 Q70 57 65 73"
                stroke="#D5B77C"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                fill="none"
              />
              <path
                d="M84 35 Q88 57 82 77"
                stroke="#D5B77C"
                strokeOpacity="0.38"
                strokeWidth="1.1"
                fill="none"
              />

              {/* Gold & black collar tape */}
              <path
                d="M39 45 C44 45 47 52 47 58 C47 64 44 71 39 71 L45 71 C50 71 53 64 53 58 C53 52 50 45 45 45 Z"
                fill="#1D1B18"
              />
              <path
                d="M44 45 C48 45 51 52 51 58 C51 64 48 71 44 71"
                stroke="#D5B77C"
                strokeWidth="1.4"
                fill="none"
              />

              {/* Cork base */}
              <path
                d="M40 45 C24 45 18 52 18 58 C18 64 24 71 40 71 C44 71 46 64 46 58 C46 52 44 45 40 45 Z"
                fill="url(#corkGrad)"
              />
              {/* Warm specular highlight on cork */}
              <ellipse cx="29" cy="53" rx="6" ry="3" fill="#FFFDF8" fillOpacity="0.55" />
            </g>
          </svg>
        </motion.div>

        {/* Caption bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-3.5 sm:px-7">
          <span className="text-[10px] tracking-[0.28em] text-[#D5B77C]/80 uppercase">
            May 2024 · Ten Days
          </span>
          <span className="font-serif text-xs italic text-[#A5A19A]">
            Still on my computer desk.
          </span>
        </div>
      </div>
    </div>
  );
};
