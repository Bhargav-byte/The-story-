import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { INTRO_COPY } from '../data/storyData';

interface CinematicIntroProps {
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  isAudioPlaying,
  onToggleAudio,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number, duration = 1.1) =>
    shouldReduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.3 },
        }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="intro"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-6 pt-20 pb-16 text-center"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Name reveal */}
        <motion.h1
          {...fadeUp(0.25, 1.3)}
          className="font-serif text-4xl font-normal tracking-[0.22em] text-[#F5F0E8] sm:text-6xl md:text-7xl"
        >
          {INTRO_COPY.name}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: shouldReduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="my-8 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#D5B77C]/65 to-transparent"
        />

        {/* First line */}
        <motion.p
          {...fadeUp(1.2, 1.15)}
          className="font-serif text-xl italic leading-relaxed text-[#F5F0E8]/95 sm:text-2xl md:text-[1.75rem]"
        >
          {INTRO_COPY.openingLine}
        </motion.p>

        {/* Dramatic pause before second line */}
        <motion.p
          {...fadeUp(2.35, 1.2)}
          className="mt-5 font-serif text-xl italic leading-relaxed text-[#D5B77C] sm:text-2xl md:text-[1.75rem]"
        >
          {INTRO_COPY.secondLine}
        </motion.p>

        {/* Sub-line */}
        <motion.p
          {...fadeUp(3.35, 1.2)}
          className="mt-9 max-w-xl text-sm leading-relaxed font-light text-[#A5A19A] sm:text-base sm:leading-loose"
        >
          {INTRO_COPY.subLine}
        </motion.p>

        {/* Film Title Credit */}
        <motion.div
          {...fadeUp(4.15, 1.1)}
          className="mt-12 flex flex-col items-center gap-1.5"
        >
          <span className="text-[11px] font-medium tracking-[0.34em] text-[#D5B77C] uppercase">
            {INTRO_COPY.credit}
          </span>
          <span className="text-xs tracking-[0.26em] text-[#8E7650]">
            {INTRO_COPY.years}
          </span>
        </motion.div>

        {/* Optional Audio Invitation */}
        <motion.div {...fadeUp(4.5, 0.9)} className="mt-8">
          <button
            type="button"
            onClick={onToggleAudio}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D5B77C]/25 bg-[#111113]/80 px-4 py-2 text-xs tracking-[0.16em] text-[#F5F0E8]/85 uppercase transition-colors hover:border-[#D5B77C]/60 hover:text-[#D5B77C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5B77C]"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAudioPlaying ? 'bg-[#D5B77C]' : 'bg-[#8E7650]'
              }`}
            />
            {isAudioPlaying ? 'Score Playing · Mute' : 'Play Cinematic Score (Optional)'}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#chapter-1"
        aria-label="Scroll to Chapter One"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: shouldReduceMotion ? 0.2 : 4.7, duration: 1.0 }}
        className="mt-14 flex flex-col items-center gap-3 text-[10px] tracking-[0.32em] text-[#A5A19A] uppercase transition-colors hover:text-[#D5B77C]"
      >
        <span>Begin Reading</span>
        <motion.span
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-[#D5B77C]/30 p-1.5"
        >
          <span className="h-1.5 w-0.5 rounded-full bg-[#D5B77C]" />
        </motion.span>
      </motion.a>
    </section>
  );
};
