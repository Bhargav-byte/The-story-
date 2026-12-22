import React from 'react';

interface StoryChromeProps {
  currentChapterLabel: string;
  progress: number;
  isFocusMode: boolean;
  onToggleFocusMode: () => void;
}

export const StoryChrome: React.FC<StoryChromeProps> = ({
  currentChapterLabel,
  progress,
  isFocusMode,
  onToggleFocusMode,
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

        <button
          type="button"
          onClick={onToggleFocusMode}
          aria-pressed={isFocusMode}
          aria-label={isFocusMode ? 'Turn Focus Mode off' : 'Turn Focus Mode on'}
          className={[
            'pointer-events-auto inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border bg-[#090909]/70 px-3 py-1.5 backdrop-blur-md transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5B77C]',
            isFocusMode
              ? 'border-[#D5B77C]/30 text-[#D5B77C]/90 hover:border-[#D5B77C]/65 hover:bg-[#14120E]/85 hover:text-[#D5B77C]'
              : 'border-white/15 text-[#A5A19A] hover:border-white/30 hover:bg-[#111113]/85 hover:text-[#F5F0E8]',
          ].join(' ')}
        >
          {/* Minimal camera-lens focus icon */}
          <svg
            viewBox="0 0 16 16"
            className={`h-3 w-3 shrink-0 transition-colors duration-300 ${
              isFocusMode ? 'text-[#8E7650]' : 'text-[#71717A]'
            }`}
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.2" />
            <circle
              cx="8"
              cy="8"
              r="1.75"
              className="transition-colors duration-300"
              fill={isFocusMode ? '#D5B77C' : 'none'}
              stroke={isFocusMode ? 'none' : 'currentColor'}
              strokeWidth="1.1"
            />
          </svg>
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase">
            {isFocusMode ? 'FOCUS MODE' : 'FOCUS OFF'}
          </span>
        </button>
      </div>
    </header>
  );
};
