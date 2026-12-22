import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const WorkspaceVisual: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="my-12 space-y-6">
      {/* Late-night coding & startup desk scene */}
      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        aria-label="Late-night software development workspace illustration"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
          {/* Warm desk lamp & screen glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 22%, rgba(213, 183, 124, 0.14) 0%, transparent 45%), radial-gradient(circle at 42% 52%, rgba(142, 118, 80, 0.12) 0%, #09090B 72%)',
            }}
          />

          {/* Subtle blurred code lines inside open dark laptop */}
          <div className="absolute inset-0 flex items-center justify-center px-6 pt-4 pb-10">
            <div className="relative w-full max-w-md">
              {/* Laptop screen */}
              <div className="mx-auto w-[86%] rounded-t-xl border border-[#D5B77C]/20 bg-[#121216] p-4 shadow-[0_0_50px_rgba(213,183,124,0.08)] sm:p-5">
                <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-[#D5B77C]/40" />
                  </div>
                  <span className="font-mono text-[9px] tracking-widest text-[#8E7650]">
                    02:14 AM · BUILD
                  </span>
                </div>

                {/* Abstract glowing code lines */}
                <div className="space-y-2 font-mono text-[10px] opacity-80">
                  <div className="flex gap-2">
                    <span className="h-1.5 w-10 rounded-full bg-[#D5B77C]/50" />
                    <span className="h-1.5 w-24 rounded-full bg-white/15" />
                    <span className="h-1.5 w-12 rounded-full bg-[#D5B77C]/25" />
                  </div>
                  <div className="flex gap-2 pl-4">
                    <span className="h-1.5 w-16 rounded-full bg-white/20" />
                    <span className="h-1.5 w-28 rounded-full bg-[#D5B77C]/35" />
                  </div>
                  <div className="flex gap-2 pl-4">
                    <span className="h-1.5 w-24 rounded-full bg-white/12" />
                    <span className="h-1.5 w-14 rounded-full bg-white/18" />
                  </div>
                  <div className="flex gap-2 pl-8">
                    <span className="h-1.5 w-20 rounded-full bg-[#D5B77C]/45" />
                    <span className="h-1.5 w-16 rounded-full bg-white/10" />
                  </div>
                  <div className="flex gap-2 pl-4">
                    <span className="h-1.5 w-14 rounded-full bg-white/15" />
                    <span className="h-1.5 w-24 rounded-full bg-white/10" />
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="h-1.5 w-12 rounded-full bg-[#D5B77C]/35" />
                    {!shouldReduceMotion && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                        className="h-3 w-1 bg-[#D5B77C]"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Laptop base */}
              <div className="mx-auto h-3 w-[98%] rounded-b-lg border-x border-b border-white/10 bg-gradient-to-b from-[#202026] to-[#121215]" />
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/5 bg-black/40 px-5 py-3 backdrop-blur-sm sm:px-7">
            <span className="text-[10px] tracking-[0.26em] text-[#D5B77C]/80 uppercase">
              14 Hours A Day
            </span>
            <span className="font-serif text-xs italic text-[#A5A19A]">
              Coding, testing, building from scratch.
            </span>
          </div>
        </div>
      </div>

      {/* Understated editorial brand reveals — part of the story, not an advertisement */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-xl border border-[#D5B77C]/20 bg-[#141417] p-6"
        >
          <span className="text-[10px] tracking-[0.28em] text-[#8E7650] uppercase">
            December 24, 2025
          </span>
          <p className="mt-3 font-serif text-2xl tracking-[0.14em] text-[#F5F0E8] uppercase">
            BENVORA
          </p>
          <p className="mt-1 text-xs tracking-wider text-[#A5A19A]">
            Benvora Groups Private Limited · Managing Director
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-xl border border-[#D5B77C]/20 bg-[#141417] p-6"
        >
          <span className="text-[10px] tracking-[0.28em] text-[#8E7650] uppercase">
            April 2, 2026
          </span>
          <p className="mt-3 font-serif text-2xl tracking-[0.2em] text-[#D5B77C] uppercase">
            KAATY
          </p>
          <p className="mt-1 text-xs tracking-wider text-[#A5A19A]">
            From 14-hour nights to launch day.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
