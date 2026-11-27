import { useState } from 'react';
import { Lock } from 'lucide-react';
import { StarlightSnowCanvas } from './components/StarlightSnowCanvas';
import { Stage1LockScreen } from './components/Stage1LockScreen';
import { Stage2FlightAndVoice } from './components/Stage2FlightAndVoice';
import { Stage3BirthdayCake } from './components/Stage3BirthdayCake';
import { Stage4SongAndMemories } from './components/Stage4SongAndMemories';
import { Stage5EnvelopesAndScratch } from './components/Stage5EnvelopesAndScratch';
import { StageAutograph } from './components/StageAutograph';
import { Stage6ClosingAndWhatsApp } from './components/Stage6ClosingAndWhatsApp';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [songAutoPlaySignal, setSongAutoPlaySignal] = useState(0);

  const handleUnlock = () => {
    setIsUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCandlesBlown = () => {
    setSongAutoPlaySignal((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#070B1A] text-[#FBF7F0]">
      {/* Ambient Starry Night & Drifting Snow Particles */}
      <StarlightSnowCanvas />

      {!isUnlocked ? (
        <main>
          <Stage1LockScreen onUnlock={handleUnlock} />
        </main>
      ) : (
        <>
          {/* Compact 3-Zone Top Bar (under 15% mobile sticky cap) */}
          <header className="sticky top-0 z-30 border-b border-[#E8C27A]/15 bg-[#070B1A]/85 backdrop-blur-md">
            <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6">
              {/* Zone 1: Single Brand Wordmark */}
              <a
                href="#flight-intro"
                className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#F6D89B]"
              >
                Pavi’s Day
              </a>

              {/* Zone 2: Concise Single-Line Nav Links */}
              <nav
                aria-label="Birthday sections"
                className="hidden items-center gap-6 text-xs font-medium text-[#FBF7F0]/75 md:flex"
              >
                <a
                  href="#flight-intro"
                  className="shrink-0 whitespace-nowrap transition-colors hover:text-[#E8C27A]"
                >
                  Dedication
                </a>
                <a
                  href="#birthday-cake"
                  className="shrink-0 whitespace-nowrap transition-colors hover:text-[#E8C27A]"
                >
                  Cake
                </a>
                <a
                  href="#song-memories"
                  className="shrink-0 whitespace-nowrap transition-colors hover:text-[#E8C27A]"
                >
                  Memories
                </a>
                <a
                  href="#autograph"
                  className="shrink-0 whitespace-nowrap transition-colors hover:text-[#E8C27A]"
                >
                  Autograph
                </a>
                <a
                  href="#closing-wish"
                  className="shrink-0 whitespace-nowrap transition-colors hover:text-[#E8C27A]"
                >
                  Wish Box
                </a>
              </nav>

              {/* Zone 3: Single Primary Action */}
              <button
                type="button"
                onClick={() => setIsUnlocked(false)}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E8C27A]/25 bg-[#0F172E] px-3.5 py-1.5 text-xs font-medium text-[#E8C27A] transition-colors hover:border-[#E8C27A]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lock</span>
              </button>
            </div>
          </header>

          {/* Interactive Stages in Order */}
          <main>
            <Stage2FlightAndVoice />
            <Stage3BirthdayCake onCandlesBlown={handleCandlesBlown} />
            <Stage4SongAndMemories autoPlaySignal={songAutoPlaySignal} />
            <Stage5EnvelopesAndScratch />
            <StageAutograph />
            <Stage6ClosingAndWhatsApp />
          </main>

          <footer className="relative z-10 border-t border-[#E8C27A]/10 py-6 text-center text-xs text-[#FBF7F0]/50">
            <p>Crafted with warmth · Chennai to Switzerland</p>
          </footer>
        </>
      )}
    </div>
  );
}
