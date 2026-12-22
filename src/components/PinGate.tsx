import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { STORY_PIN } from '../config/storyConfig';
import { PIN_GATE_COPY } from '../data/storyData';

interface PinGateProps {
  onUnlock: () => void;
}

export const PinGate: React.FC<PinGateProps> = ({ onUnlock }) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [errorState, setErrorState] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const validatePin = (nextDigits: string[]) => {
    const code = nextDigits.join('');
    if (code.length !== 4) return;

    if (code === STORY_PIN) {
      setErrorState(false);
      setUnlocking(true);
      window.setTimeout(() => {
        onUnlock();
      }, shouldReduceMotion ? 180 : 950);
    } else {
      setErrorState(true);
      window.setTimeout(() => {
        setDigits(['', '', '', '']);
        setErrorState(false);
        inputRefs.current[0]?.focus();
      }, 650);
    }
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    if (unlocking) return;

    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      const updated = [...digits];
      updated[index] = '';
      setDigits(updated);
      return;
    }

    // Handle multi-digit paste or fast mobile autofill into a single field
    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, 4).split('');
      const updated = ['', '', '', ''];
      pasted.forEach((char, idx) => {
        updated[idx] = char;
      });
      setDigits(updated);
      const nextFocus = Math.min(pasted.length, 3);
      inputRefs.current[nextFocus]?.focus();
      validatePin(updated);
      return;
    }

    const updated = [...digits];
    updated[index] = cleaned;
    setDigits(updated);
    setErrorState(false);

    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    validatePin(updated);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (unlocking) return;

    if (e.key === 'Backspace') {
      if (digits[index]) {
        const updated = [...digits];
        updated[index] = '';
        setDigits(updated);
      } else if (index > 0) {
        const updated = [...digits];
        updated[index - 1] = '';
        setDigits(updated);
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (unlocking) return;
    e.preventDefault();
    const pastedDigits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pastedDigits) return;

    const updated = ['', '', '', ''];
    pastedDigits.split('').forEach((char, idx) => {
      updated[idx] = char;
    });
    setDigits(updated);
    setErrorState(false);

    const focusIdx = Math.min(pastedDigits.length, 3);
    inputRefs.current[focusIdx]?.focus();
    validatePin(updated);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{
        opacity: unlocking ? 0 : 1,
        scale: unlocking && !shouldReduceMotion ? 1.03 : 1,
      }}
      transition={{ duration: unlocking ? 0.85 : 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      {/* Subtle golden spotlight ring behind PIN area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D5B77C]/[0.06] blur-3xl sm:h-[26rem] sm:w-[26rem]"
      />

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-md flex-col items-center"
      >
        <span className="mb-6 text-[11px] font-medium tracking-[0.36em] text-[#D5B77C] uppercase sm:text-xs">
          {PIN_GATE_COPY.eyebrow}
        </span>

        <div className="mb-8 h-px w-12 bg-gradient-to-r from-transparent via-[#D5B77C]/50 to-transparent" />

        <h1 className="font-serif text-2xl font-normal italic leading-relaxed text-[#F5F0E8] sm:text-3xl">
          {PIN_GATE_COPY.quote}
        </h1>

        <p className="mt-10 mb-5 text-[11px] font-medium tracking-[0.28em] text-[#A5A19A] uppercase">
          {PIN_GATE_COPY.prompt}
        </p>

        {/* Four PIN input boxes */}
        <motion.div
          animate={
            errorState && !shouldReduceMotion
              ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="flex items-center justify-center gap-3 sm:gap-4"
          role="group"
          aria-label="Four-digit private access PIN"
        >
          {digits.map((digit, index) => {
            const isFilled = digit !== '';
            return (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={4}
                value={digit}
                onChange={(e) => handleDigitChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                aria-label={`PIN digit ${index + 1} of 4`}
                className={[
                  'h-14 w-12 rounded-lg border bg-[#111113]/90 text-center font-serif text-2xl text-[#F5F0E8] caret-[#D5B77C] outline-none transition-all duration-300 sm:h-16 sm:w-14 sm:text-3xl',
                  errorState
                    ? 'border-[#b9685a]/80 bg-[#1a1111] shadow-[0_0_20px_rgba(185,104,90,0.16)]'
                    : unlocking
                      ? 'border-[#D5B77C] bg-[#181611] shadow-[0_0_24px_rgba(213,183,124,0.22)]'
                      : isFilled
                        ? 'border-[#D5B77C]/70 bg-[#18181B]'
                        : 'border-white/12 focus:border-[#D5B77C]/80 focus:bg-[#161619]',
                ].join(' ')}
              />
            );
          })}
        </motion.div>

        {/* Reserve fixed height so error never causes layout jump */}
        <div className="mt-5 h-6">
          {errorState && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
              className="text-xs tracking-wide text-[#d48b7e]"
            >
              {PIN_GATE_COPY.error}
            </motion.p>
          )}
          {unlocking && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs tracking-[0.22em] text-[#D5B77C] uppercase"
            >
              Opening…
            </motion.p>
          )}
        </div>
      </motion.div>
    </motion.main>
  );
};
