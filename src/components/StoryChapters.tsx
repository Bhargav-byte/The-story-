import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CHAPTER_FIVE,
  CHAPTER_FOUR,
  CHAPTER_ONE,
  CHAPTER_SIX,
  CHAPTER_THREE,
  CHAPTER_TWO,
} from '../data/storyData';
import { FocusParagraph } from './FocusReader';
import { BadmintonVisual } from './visuals/BadmintonVisual';
import { WorkspaceVisual } from './visuals/WorkspaceVisual';

interface ChapterHeaderProps {
  label: string;
  title: string;
}

const ChapterHeader: React.FC<ChapterHeaderProps> = ({ label, title }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 sm:mb-16"
    >
      <p className="text-[11px] font-medium tracking-[0.32em] text-[#D5B77C] uppercase">
        {label}
      </p>
      <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#F5F0E8] sm:text-5xl">
        {title}
      </h2>
      <div className="mt-7 h-px w-16 bg-gradient-to-r from-[#D5B77C]/60 to-transparent" />
    </motion.header>
  );
};

const ChapterDivider: React.FC = () => (
  <div className="mx-auto my-8 flex max-w-[760px] items-center justify-center px-6 sm:my-14" aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D5B77C]/20 to-transparent" />
    <span className="mx-4 h-1.5 w-1.5 rotate-45 border border-[#D5B77C]/50" />
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D5B77C]/20 to-transparent" />
  </div>
);

export const StoryChapters: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative z-10">
      {/* CHAPTER ONE: BEFORE EVERYTHING */}
      <section
        id="chapter-1"
        data-chapter-id="chapter-1"
        className="mx-auto max-w-[760px] px-6 py-24 sm:px-8 sm:py-32"
      >
        <ChapterHeader label={CHAPTER_ONE.label} title={CHAPTER_ONE.title} />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_ONE.paragraphs.slice(0, 7).map((text, idx) => (
            <FocusParagraph
              key={`c1-a-${idx}`}
              id={`c1-a-${idx}`}
              className={idx === 2 || idx === 4 ? 'font-serif text-xl italic text-[#F5F0E8] sm:text-2xl' : ''}
            >
              {text}
            </FocusParagraph>
          ))}
        </div>

        <BadmintonVisual />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_ONE.paragraphs.slice(7).map((text, idx) => (
            <FocusParagraph
              key={`c1-b-${idx}`}
              id={`c1-b-${idx}`}
              className={
                idx === 2 || idx === 5
                  ? 'font-serif text-xl italic text-[#D5B77C] sm:text-2xl'
                  : ''
              }
            >
              {text}
            </FocusParagraph>
          ))}
        </div>
      </section>

      <ChapterDivider />

      {/* CHAPTER TWO: NOVEMBER 2024 */}
      <section
        id="chapter-2"
        data-chapter-id="chapter-2"
        className="mx-auto max-w-[760px] px-6 py-20 sm:px-8 sm:py-28"
      >
        {/* Cinematic date interlude */}
        <motion.div
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 flex min-h-[38vh] flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-[#111113]/65 px-6 py-16 text-center"
        >
          <span className="text-[10px] tracking-[0.38em] text-[#8E7650] uppercase">
            A Turning Point
          </span>
          <p className="mt-5 font-serif text-3xl tracking-[0.22em] text-[#D5B77C] sm:text-5xl">
            {CHAPTER_TWO.transitionDate}
          </p>
        </motion.div>

        <ChapterHeader label={CHAPTER_TWO.label} title={CHAPTER_TWO.title} />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_TWO.paragraphs.map((text, idx) => (
            <FocusParagraph
              key={`c2-${idx}`}
              id={`c2-${idx}`}
              className={idx === 4 || idx === 8 ? 'font-serif text-xl italic text-[#F5F0E8] sm:text-2xl' : ''}
            >
              {text}
            </FocusParagraph>
          ))}
        </div>
      </section>

      <ChapterDivider />

      {/* CHAPTER THREE: THE THINGS I WAS BUILDING */}
      <section
        id="chapter-3"
        data-chapter-id="chapter-3"
        className="mx-auto max-w-[780px] px-6 py-24 sm:px-8 sm:py-32"
      >
        <ChapterHeader label={CHAPTER_THREE.label} title={CHAPTER_THREE.title} />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_THREE.paragraphsBeforeTimeline.map((text, idx) => (
            <FocusParagraph key={`c3-pre-${idx}`} id={`c3-pre-${idx}`}>
              {text}
            </FocusParagraph>
          ))}
        </div>

        {/* Visual Milestone Timeline */}
        <div className="my-14 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CHAPTER_THREE.timeline.map((item, idx) => (
            <FocusParagraph
              key={item.date}
              id={`c3-ms-${idx}`}
              as="div"
              className="rounded-xl border border-white/10 bg-[#18181B]/75 px-5 py-4"
            >
              <p className="text-[10px] font-medium tracking-[0.26em] text-[#D5B77C] uppercase">
                {item.date}
              </p>
              <p className="mt-1.5 text-sm font-medium tracking-[0.14em] text-[#F5F0E8] uppercase">
                {item.label}
              </p>
            </FocusParagraph>
          ))}
        </div>

        <WorkspaceVisual />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_THREE.paragraphsAfterTimeline.map((text, idx) => (
            <FocusParagraph
              key={`c3-post-${idx}`}
              id={`c3-post-${idx}`}
              className="font-serif text-xl italic text-[#D5B77C] sm:text-2xl"
            >
              {text}
            </FocusParagraph>
          ))}
        </div>
      </section>

      <ChapterDivider />

      {/* CHAPTER FOUR: THE APOLOGY */}
      <section
        id="chapter-4"
        data-chapter-id="chapter-4"
        className="mx-auto max-w-[740px] px-6 py-24 sm:px-8 sm:py-32"
      >
        <ChapterHeader label={CHAPTER_FOUR.label} title={CHAPTER_FOUR.title} />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_FOUR.paragraphs.map((text, idx) => (
            <FocusParagraph
              key={`c4-${idx}`}
              id={`c4-${idx}`}
              className={
                idx === 3 || idx === 5 || idx === 11
                  ? 'font-serif text-xl italic text-[#F5F0E8] sm:text-2xl'
                  : ''
              }
            >
              {text}
            </FocusParagraph>
          ))}
        </div>
      </section>

      <ChapterDivider />

      {/* CHAPTER FIVE: ALL THOSE MISSED CONVERSATIONS */}
      <section
        id="chapter-5"
        data-chapter-id="chapter-5"
        className="mx-auto max-w-[780px] px-6 py-24 sm:px-8 sm:py-32"
      >
        <ChapterHeader label={CHAPTER_FIVE.label} title={CHAPTER_FIVE.title} />

        {/* Interactive vertical timeline */}
        <div className="relative pl-6 sm:pl-9">
          {/* Vertical gold spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[#D5B77C]/60 via-[#D5B77C]/25 to-transparent sm:left-[11px]"
          />

          <div className="space-y-8 sm:space-y-10">
            {CHAPTER_FIVE.entries.map((entry, entryIdx) => (
              <FocusParagraph
                key={entry.date}
                id={`c5-entry-${entryIdx}`}
                as="div"
                className="group relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={[
                    'absolute -left-6 top-6 h-3.5 w-3.5 rounded-full border transition-colors duration-300 sm:-left-9',
                    entry.highlight
                      ? 'border-[#D5B77C] bg-[#D5B77C]/25 shadow-[0_0_12px_rgba(213,183,124,0.3)]'
                      : 'border-[#D5B77C]/55 bg-[#090909]',
                  ].join(' ')}
                />

                <article
                  onClick={(e) => {
                    e.currentTarget.scrollIntoView({
                      behavior: shouldReduceMotion ? 'auto' : 'smooth',
                      block: 'center',
                    });
                  }}
                  className={[
                    'cursor-pointer rounded-2xl border p-5 transition-colors duration-300 sm:p-7',
                    entry.highlight
                      ? 'border-[#D5B77C]/30 bg-[#18181B]/90 hover:border-[#D5B77C]/55'
                      : 'border-white/[0.08] bg-[#111113]/85 hover:border-[#D5B77C]/30',
                  ].join(' ')}
                >
                  <header className="mb-3 flex items-center justify-between gap-2">
                    <time className="text-[11px] font-medium tracking-[0.28em] text-[#D5B77C] uppercase">
                      {entry.date}
                    </time>
                  </header>

                  <div className="space-y-4 text-base leading-[1.85] text-[#F5F0E8]/90 sm:text-[1.0625rem]">
                    {entry.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </article>
              </FocusParagraph>
            ))}
          </div>
        </div>

        {/* Closing reflection of Chapter Five */}
        <div className="mt-16 space-y-7 border-t border-white/[0.07] pt-14 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_FIVE.closingParagraphs.map((text, idx) => (
            <FocusParagraph
              key={`c5-close-${idx}`}
              id={`c5-close-${idx}`}
              className={idx >= 4 ? 'font-serif text-xl italic text-[#D5B77C] sm:text-2xl' : ''}
            >
              {text}
            </FocusParagraph>
          ))}
        </div>
      </section>

      <ChapterDivider />

      {/* CHAPTER SIX: TWO YEARS, ONE FEELING */}
      <section
        id="chapter-6"
        data-chapter-id="chapter-6"
        className="mx-auto max-w-[760px] px-6 py-24 sm:px-8 sm:py-32"
      >
        <ChapterHeader label={CHAPTER_SIX.label} title={CHAPTER_SIX.title} />

        <div className="space-y-7 text-base leading-[1.9] text-[#F5F0E8]/92 sm:text-lg sm:leading-[1.95]">
          {CHAPTER_SIX.paragraphs.map((text, idx) => (
            <FocusParagraph
              key={`c6-${idx}`}
              id={`c6-${idx}`}
              className={
                idx === 7 || idx === 14 || idx === 18
                  ? 'font-serif text-xl italic text-[#F5F0E8] sm:text-2xl'
                  : ''
              }
            >
              {text}
            </FocusParagraph>
          ))}
        </div>
      </section>
    </div>
  );
};
