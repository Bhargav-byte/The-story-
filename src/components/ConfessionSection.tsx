import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CHAPTER_SEVEN } from '../data/storyData';
import { FocusParagraph } from './FocusReader';

export const ConfessionSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="chapter-7"
      data-chapter-id="chapter-7"
      className="relative z-10 border-t border-white/[0.04] bg-[#050506]/90 px-6 py-32 sm:px-8 sm:py-44"
    >
      {/* Subtle intimate dark vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgba(213,183,124,0.04)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[720px]">
        <motion.header
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 text-center sm:mb-24"
        >
          <p className="text-[11px] font-medium tracking-[0.34em] text-[#D5B77C] uppercase">
            {CHAPTER_SEVEN.label}
          </p>
          <div className="mx-auto mt-6 h-px w-14 bg-gradient-to-r from-transparent via-[#D5B77C]/60 to-transparent" />
        </motion.header>

        {/* Each sentence displayed separately with slow cinema pacing */}
        <div className="space-y-12 text-center sm:space-y-16">
          {CHAPTER_SEVEN.sentences.map((sentence, idx) => {
            const isName = sentence === 'Nandhini,';
            const isLove = sentence === 'I love you.';
            const isFinalLine = idx === CHAPTER_SEVEN.sentences.length - 1;

            return (
              <motion.div
                key={`c7-${idx}`}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: shouldReduceMotion ? 0.25 : 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <FocusParagraph
                  id={`c7-${idx}`}
                  className={
                    isLove
                      ? 'font-serif text-4xl font-normal italic tracking-wide text-[#D5B77C] sm:text-6xl'
                      : isName
                        ? 'pt-6 font-serif text-2xl tracking-[0.12em] text-[#F5F0E8] sm:text-3xl'
                        : isFinalLine
                          ? 'pb-4 font-serif text-xl italic leading-relaxed text-[#F5F0E8] sm:text-2xl'
                          : 'font-serif text-xl leading-[1.85] text-[#F5F0E8]/92 sm:text-2xl sm:leading-[1.9]'
                  }
                >
                  {sentence}
                </FocusParagraph>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
