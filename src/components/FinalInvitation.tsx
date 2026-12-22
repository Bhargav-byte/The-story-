import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getWhatsAppInvitationUrl } from '../config/storyConfig';
import { INVITATION_COPY, SIGNATURE_COPY } from '../data/storyData';
import { FocusParagraph } from './FocusReader';
import { RainyCafeVisual } from './visuals/RainyCafeVisual';

export const FinalInvitation: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppInvitationUrl();

  return (
    <section
      id="invitation"
      data-chapter-id="invitation"
      className="relative z-10 border-t border-[#D5B77C]/15 bg-gradient-to-b from-[#090909] via-[#130F0B] to-[#090909] px-6 pt-24 pb-28 sm:px-8 sm:pt-32 sm:pb-36"
    >
      <div className="mx-auto max-w-[760px]">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <RainyCafeVisual />
        </motion.div>

        <div className="mx-auto max-w-[660px] space-y-7 text-center">
          <FocusParagraph
            id="inv-lead"
            className="font-serif text-2xl italic leading-relaxed text-[#F5F0E8] sm:text-3xl"
          >
            {INVITATION_COPY.lead}
          </FocusParagraph>

          <FocusParagraph
            id="inv-can-we"
            className="pt-2 font-serif text-3xl font-normal tracking-wide text-[#D5B77C] sm:text-4xl"
          >
            {INVITATION_COPY.questionLead}
          </FocusParagraph>

          <div className="space-y-6 pt-4 text-base leading-[1.9] text-[#F5F0E8]/90 sm:text-lg">
            {INVITATION_COPY.paragraphs.map((text, idx) => (
              <FocusParagraph key={`inv-p-${idx}`} id={`inv-p-${idx}`}>
                {text}
              </FocusParagraph>
            ))}
          </div>

          {/* Final question + Coffee CTA */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="pt-10 pb-8"
          >
            <p className="text-xs font-medium tracking-[0.34em] text-[#D5B77C] uppercase sm:text-sm">
              {INVITATION_COPY.finalQuestion}
            </p>

            <div className="mt-7 flex justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#D5B77C]/70 bg-gradient-to-b from-[#D5B77C]/20 to-[#8E7650]/15 px-8 py-3.5 text-sm font-medium tracking-[0.12em] text-[#F5F0E8] shadow-[0_12px_40px_rgba(213,183,124,0.16)] transition-all duration-300 hover:border-[#D5B77C] hover:bg-[#D5B77C]/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5B77C] sm:px-10 sm:text-base"
              >
                {INVITATION_COPY.ctaLabel}
              </a>
            </div>

            <p className="mt-5 text-xs tracking-widest text-[#A5A19A]">
              {INVITATION_COPY.footnote}
            </p>
          </motion.div>
        </div>

        {/* FINAL IDENTITY REVEAL */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.2 }}
          className="mx-auto mt-20 max-w-md border-t border-white/[0.08] pt-16 text-center"
        >
          <p className="font-serif text-lg italic leading-relaxed text-[#A5A19A] sm:text-xl">
            {SIGNATURE_COPY.preface}
          </p>

          {/* Handwritten-style signature reveal */}
          <div className="mt-8 flex flex-col items-center">
            <motion.svg
              viewBox="0 0 280 86"
              className="h-16 w-52 sm:h-20 sm:w-64"
              fill="none"
              aria-label="Bhargav."
            >
              {/* Flowing cursive strokes spelling "Bhargav." */}
              <motion.path
                d="M28 62 C32 34, 40 16, 44 14 C46 13, 44 38, 38 64 M40 24 C58 14, 72 24, 58 37 C46 46, 38 44, 52 44 C70 44, 72 62, 46 64 C36 65, 32 62, 34 58"
                stroke="#D5B77C"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 1 : 0.3 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M78 16 C75 36, 72 52, 71 62 C76 48, 86 41, 91 45 C95 48, 90 58, 94 61 C99 63, 108 46, 114 45 C118 44, 119 52, 117 58 C113 62, 105 62, 105 55 C105 47, 114 42, 119 46 C119 52, 118 59, 122 61 C126 62, 132 52, 135 45 C137 41, 141 43, 140 48 C139 54, 140 60, 144 61 C149 61, 156 50, 162 46 C166 44, 169 49, 166 56 C162 61, 154 61, 154 54 C154 47, 162 43, 168 46 C168 56, 166 72, 157 78 C150 82, 145 77, 151 70 C158 63, 174 52, 181 46 C185 43, 187 50, 184 57 C180 62, 173 61, 174 54 C175 47, 183 43, 188 46 C188 53, 188 60, 193 61 C198 61, 203 52, 206 46 C209 53, 212 60, 215 61 C219 61, 224 51, 227 45"
                stroke="#D5B77C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 1 : 0.3 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 2.0, delay: shouldReduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Period */}
              <motion.circle
                cx="240"
                cy="59"
                r="2.1"
                fill="#D5B77C"
                initial={{ scale: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 1 : 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 2.8 }}
              />
            </motion.svg>

            <span className="sr-only">{SIGNATURE_COPY.signature}</span>

            <p className="mt-4 text-[11px] tracking-[0.3em] text-[#8E7650] uppercase">
              {SIGNATURE_COPY.date}
            </p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
};
