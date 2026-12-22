import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cinematicScore, type ScoreMood } from './audio/cinematicScore';
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop';
import { CinematicIntro } from './components/CinematicIntro';
import { ConfessionSection } from './components/ConfessionSection';
import { FinalInvitation } from './components/FinalInvitation';
import { FocusReadingProvider } from './components/FocusReader';
import { PinGate } from './components/PinGate';
import { StoryChapters } from './components/StoryChapters';
import { StoryChrome } from './components/StoryChrome';

interface SectionMeta {
  id: string;
  label: string;
  mood: ScoreMood;
  backdropMood: 'intro' | 'story' | 'confession' | 'invitation';
}

const SECTION_META: SectionMeta[] = [
  { id: 'intro', label: 'A Story By Bhargav', mood: 'intro', backdropMood: 'intro' },
  { id: 'chapter-1', label: 'Chapter One · Before Everything', mood: 'story', backdropMood: 'story' },
  { id: 'chapter-2', label: 'Chapter Two · November 2024', mood: 'story', backdropMood: 'story' },
  { id: 'chapter-3', label: 'Chapter Three · Building', mood: 'story', backdropMood: 'story' },
  { id: 'chapter-4', label: 'Chapter Four · The Apology', mood: 'apology', backdropMood: 'story' },
  { id: 'chapter-5', label: 'Chapter Five · Missed Conversations', mood: 'story', backdropMood: 'story' },
  { id: 'chapter-6', label: 'Chapter Six · Two Years', mood: 'story', backdropMood: 'story' },
  { id: 'chapter-7', label: 'Chapter Seven · The Confession', mood: 'confession', backdropMood: 'confession' },
  { id: 'invitation', label: 'The Invitation', mood: 'invitation', backdropMood: 'invitation' },
];

export function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionMeta>(SECTION_META[0]);

  useEffect(() => {
    const unsubscribe = cinematicScore.subscribe(setIsAudioPlaying);
    return () => {
      unsubscribe();
      cinematicScore.dispose();
    };
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(window.scrollY / maxScroll);
      }

      const probeY = window.innerHeight * 0.42;
      let matched = SECTION_META[0];
      for (const meta of SECTION_META) {
        const el = document.getElementById(meta.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = meta;
        }
      }
      setActiveSection((prev) => (prev.id === matched.id ? prev : matched));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isUnlocked]);

  useEffect(() => {
    if (isUnlocked) {
      cinematicScore.setMood(activeSection.mood);
    }
  }, [activeSection.mood, isUnlocked]);

  const handleUnlock = () => {
    window.scrollTo({ top: 0 });
    setIsUnlocked(true);
  };

  const handleToggleAudio = () => {
    void cinematicScore.toggle();
  };

  return (
    <div className="relative min-h-dvh bg-[#090909] text-[#F5F0E8]">
      <AtmosphericBackdrop mood={isUnlocked ? activeSection.backdropMood : 'pin'} />

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <PinGate key="pin-gate" onUnlock={handleUnlock} />
        ) : (
          <motion.div
            key="story-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <StoryChrome
              currentChapterLabel={activeSection.label}
              progress={scrollProgress}
              isAudioPlaying={isAudioPlaying}
              onToggleAudio={handleToggleAudio}
            />

            <FocusReadingProvider>
              <main>
                <CinematicIntro
                  isAudioPlaying={isAudioPlaying}
                  onToggleAudio={handleToggleAudio}
                />
                <StoryChapters />
                <ConfessionSection />
                <FinalInvitation />
              </main>
            </FocusReadingProvider>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
