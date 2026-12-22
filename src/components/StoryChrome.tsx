import React from 'react';

interface StoryChromeProps {
  currentChapterLabel: string;
  progress: number;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const StoryChrome: React.FC<StoryChromeProps> = ({
  currentChapterLabel,
  progress,
  isAudioPlaying,
  onToggleAudio,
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

      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-8">
        <div className="pointer-events-auto min-w-0 pr-3">
          <p className="truncate text-[10px] font-medium tracking-[0.26em] text-[#A5A19A]/85 uppercase sm:text-[11px]">
            {currentChapterLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isAudioPlaying ? 'Mute background music' : 'Play background music'}
          aria-pressed={isAudioPlaying}
          className="pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-[#090909]/75 px-3 py-1.5 text-[10px] tracking-[0.2em] text-[#F5F0E8]/85 uppercase backdrop-blur-md transition-colors hover:border-[#D5B77C]/45 hover:text-[#D5B77C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5B77C]"
        >
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span
              className={`w-[2px] rounded-full bg-[#D5B77C] transition-all duration-300 ${
                isAudioPlaying ? 'h-2.5 animate-pulse' : 'h-1 opacity-50'
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-[#D5B77C] transition-all duration-300 ${
                isAudioPlaying ? 'h-3 animate-pulse [animation-delay:150ms]' : 'h-1.5 opacity-50'
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-[#D5B77C] transition-all duration-300 ${
                isAudioPlaying ? 'h-2 animate-pulse [animation-delay:300ms]' : 'h-1 opacity-50'
              }`}
            />
          </span>
          <span>{isAudioPlaying ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </div>
    </header>
  );
};
