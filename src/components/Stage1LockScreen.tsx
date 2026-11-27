import { FormEvent, useState } from 'react';
import { HelpCircle, KeyRound, Lock, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface Stage1LockScreenProps {
  onUnlock: () => void;
}

export function Stage1LockScreen({ onUnlock }: Stage1LockScreenProps) {
  const [passcode, setPasscode] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);

  const { lockScreen } = BIRTHDAY_CONFIG;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = passcode.trim().replace(/\s+/g, ' ').toLowerCase();

    if (!cleaned) {
      setErrorMessage('Type your answer first to open your surprise.');
      return;
    }

    const matched = lockScreen.acceptedAnswers.some(
      (ans) => ans.trim().replace(/\s+/g, ' ').toLowerCase() === cleaned
    );

    if (matched) {
      setErrorMessage('');
      setIsUnlocking(true);
      window.setTimeout(() => {
        onUnlock();
      }, 520);
    } else {
      setErrorMessage('Not quite that one—tap "Need a gentle hint?" below.');
    }
  };

  return (
    <section
      aria-label="Secret Best-Friend Lock Screen"
      className={`relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-12 transition-all duration-500 ${
        isUnlocking ? 'scale-[1.02] opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-lg rounded-3xl border border-[#E8C27A]/20 bg-[#0F172E]/88 p-7 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-10">
        {/* Subtle emblem */}
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E8C27A]/30 bg-[#E8C27A]/10 text-[#E8C27A]">
          <Lock className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="text-center text-xs font-medium tracking-[0.2em] text-[#F4A98B] uppercase">
          Chennai · Switzerland
        </p>

        <h1 className="mt-3 text-center font-display text-3xl font-semibold tracking-tight text-[#FBF7F0] sm:text-4xl">
          {lockScreen.heading}
        </h1>

        <p
          lang="ta"
          className="mt-3 text-center text-base font-medium text-[#E8C27A] sm:text-lg"
        >
          “{lockScreen.tamilQuote}”
        </p>

        <div className="my-7 h-px w-full bg-gradient-to-r from-transparent via-[#E8C27A]/25 to-transparent" />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="secret-passcode"
              className="block text-sm leading-relaxed font-medium text-[#FBF7F0]/90"
            >
              {lockScreen.question}
            </label>
            <div className="relative mt-3">
              <KeyRound
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#E8C27A]/70"
                aria-hidden="true"
              />
              <input
                id="secret-passcode"
                type="text"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Type your answer..."
                autoComplete="off"
                className="min-h-[48px] w-full rounded-xl border border-[#E8C27A]/25 bg-[#070B1A]/80 py-3 pr-4 pl-11 text-base text-[#FBF7F0] placeholder-[#FBF7F0]/40 transition-colors focus:border-[#E8C27A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/50"
              />
            </div>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="text-sm font-medium text-[#F4A98B]"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8C27A] to-[#F4A98B] px-6 py-3 text-sm font-semibold text-[#070B1A] shadow-lg shadow-[#E8C27A]/15 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D89B]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Unlock My Birthday Gift</span>
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#E8C27A]/85 transition-colors hover:text-[#F6D89B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/40"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>{showHint ? 'Hide hint' : 'Need a gentle hint?'}</span>
          </button>

          {showHint && (
            <p className="mt-2 rounded-xl border border-[#E8C27A]/15 bg-[#070B1A]/60 px-4 py-3 text-xs leading-relaxed text-[#FBF7F0]/80">
              {lockScreen.hint}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
