import React from 'react';

interface StoryChromeProps {
  currentChapterLabel: string;
  progress: number;
}

export const StoryChrome: React.FC<StoryChromeProps> = ({
  currentChapterLabel,
  progress,
}) => {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#090909] via-[#090909]/85 to-transparent pb-5">
      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-[#8E7650] via-[#D5B77C] to-[#F5F0E8]/80 transition-[width] duration-300 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
        <div className="pointer-events-auto min-w-0 pr-2">
          <p className="truncate text-[10px] font-medium tracking-[0.26em] text-[#A5A19A]/85 uppercase sm:text-[11px]">
            {currentChapterLabel}
          </p>
        </div>

        <div
          aria-label="Cinematic Focus Mode active"
          className="pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D5B77C]/25 bg-[#090909]/70 px-3 py-1.5 backdrop-blur-md"
        >
          {/* Minimal camera-lens focus icon in muted gold */}
          <svg
            viewBox="0 0 16 16"
            className="h-3 w-3 shrink-0 text-[#8E7650]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="8" cy="8" r="1.75" fill="#D5B77C" />
          </svg>
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#D5B77C]/85 uppercase">
            FOCUS MODE
          </span>
        </div>
      </div>
    </header>
  );
};
