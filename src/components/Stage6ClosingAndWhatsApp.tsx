import { useState } from 'react';
import { Heart, MessageCircleHeart, Phone } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

export function Stage6ClosingAndWhatsApp() {
  const { closingNote, whatsappNumber } = BIRTHDAY_CONFIG;
  const [wishText, setWishText] = useState('');

  const trimmedWish = wishText.trim();
  const messageBody = trimmedWish
    ? `Hey, I just saw the birthday website you made! My birthday wish is: ${trimmedWish}`
    : 'Hey, I just saw the birthday website you made! Calling or texting you right now 💚';

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    messageBody
  )}`;
  const phoneCallUrl = `tel:+${whatsappNumber}`;

  return (
    <section
      id="closing-wish"
      aria-label="Heartfelt Note and Birthday Wish Box"
      className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-10 pb-20 sm:px-6"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Heartfelt Closing Card */}
        <article className="flex flex-col justify-between rounded-3xl border border-[#E8C27A]/25 bg-[#0F172E]/85 p-7 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10 lg:col-span-7">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4A98B]/15 text-[#F4A98B]">
                <Heart className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#E8C27A] uppercase">
                06 · From Chennai With Gratitude
              </p>
            </div>

            <h2 className="mt-5 font-display text-3xl font-semibold text-[#FBF7F0] sm:text-4xl">
              {closingNote.title}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#FBF7F0]/85 sm:text-base">
              {closingNote.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-[#E8C27A]/20 pt-6">
            <p
              lang="ta"
              className="font-display text-2xl font-semibold text-[#E8C27A]"
            >
              {closingNote.tamilClosing}
            </p>
            <p className="mt-1 text-xs text-[#FBF7F0]/60">
              Chennai · Always in your corner
            </p>
          </div>
        </article>

        {/* Interactive Birthday Wish Box + Always-Here WhatsApp & Call */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#E8C27A]/25 bg-[#16213E]/85 p-7 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-9 lg:col-span-5">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
              <MessageCircleHeart className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold text-[#FBF7F0]">
              Always Here For You
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FBF7F0]/85">
              Whenever you feel low, whenever you need someone to lean on, whenever you
              need to rant, or whenever you feel overwhelmed—tap below and call
              or message anytime. Always there for you, best friend.
            </p>

            <label htmlFor="birthday-wish-input" className="sr-only">
              Write your birthday wish or message
            </label>
            <textarea
              id="birthday-wish-input"
              rows={4}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Write your birthday wish, your rant, or anything on your heart..."
              className="mt-5 w-full resize-none rounded-2xl border border-[#E8C27A]/25 bg-[#070B1A]/80 p-4 text-sm leading-relaxed text-[#FBF7F0] placeholder-[#FBF7F0]/40 transition-colors focus:border-[#E8C27A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/50"
            />
          </div>

          <div className="mt-6 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1FA855] px-6 py-3.5 text-sm font-semibold text-[#041B0D] shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <span>Send My Reaction to You 💚</span>
            </a>

            <a
              href={phoneCallUrl}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-[#E8C27A]/35 bg-[#070B1A]/65 px-6 py-3 text-sm font-medium text-[#F6D89B] transition-colors hover:border-[#E8C27A] hover:bg-[#070B1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/50"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Touch Here to Call Anytime</span>
            </a>

            <p className="pt-1 text-center text-xs text-[#FBF7F0]/55">
              Always one tap away — day or night
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
