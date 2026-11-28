import { useState } from 'react';
import { Mail, MailOpen } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

export function Stage5EnvelopesAndScratch() {
  const { envelopes } = BIRTHDAY_CONFIG;
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleEnvelope = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="envelopes-scratch"
      aria-label="Open When Envelopes"
      className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6"
    >
      <div className="mb-8 text-center">
        <p className="text-xs font-medium tracking-[0.18em] text-[#E8C27A] uppercase">
          04 · Letters For Every Moment
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#FBF7F0] sm:text-4xl">
          Open When You Need Them
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#FBF7F0]/75">
          Tap any sealed envelope below to unfold your note written just for that moment.
        </p>
      </div>

      {/* 5 Interactive 'Open When...' Envelopes */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {envelopes.map((env, index) => {
          const isOpen = openIds.includes(env.id);
          const isCenteredLast =
            index === envelopes.length - 1 && envelopes.length % 2 === 1;
          return (
            <div
              key={env.id}
              className={`rounded-3xl border transition-colors duration-200 ${
                isCenteredLast ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-xl' : ''
              } ${
                isOpen
                  ? 'border-[#E8C27A]/45 bg-[#16213E]/90 shadow-xl shadow-black/40'
                  : 'border-[#E8C27A]/20 bg-[#0F172E]/80 hover:border-[#E8C27A]/40'
              } backdrop-blur-md`}
            >
              <button
                type="button"
                onClick={() => toggleEnvelope(env.id)}
                aria-expanded={isOpen}
                className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 rounded-3xl p-5 text-left sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      isOpen
                        ? 'bg-[#E8C27A] text-[#070B1A]'
                        : 'bg-[#E8C27A]/12 text-[#E8C27A]'
                    }`}
                  >
                    {isOpen ? (
                      <MailOpen className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#F4A98B]">
                      Envelope 0{index + 1} · {isOpen ? 'Opened' : 'Tap to open'}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-[#FBF7F0]">
                      {env.prompt}
                    </h3>
                  </div>
                </div>
              </button>

              {/* Animated Unfolding Letter Card */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-6 sm:px-6">
                    <div className="rounded-2xl border border-[#E8C27A]/20 bg-[#070B1A]/70 p-5">
                      <p className="font-display text-base font-medium italic text-[#F6D89B]">
                        {env.greeting}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#FBF7F0]/90">
                        {env.body}
                      </p>
                      <p className="mt-4 text-xs font-medium text-[#F4A98B]">
                        — {env.closing}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
