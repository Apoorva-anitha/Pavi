import { Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

export function Stage2FlightAndVoice() {
  const { flightAndVoice } = BIRTHDAY_CONFIG;

  return (
    <section
      id="flight-intro"
      aria-label="Chennai to Switzerland Flight Path and Dedication"
      className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16"
    >
      <div className="overflow-hidden rounded-3xl border border-[#E8C27A]/20 bg-[#0F172E]/80 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#E8C27A] uppercase">
            01 · Across Time Zones
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FBF7F0] sm:text-4xl">
            From Chennai to Switzerland
          </h2>
        </div>

        {/* Animated Flight Arc Illustration */}
        <div className="relative mx-auto mt-8 max-w-3xl rounded-2xl border border-[#E8C27A]/15 bg-[#070B1A]/75 px-4 pt-8 pb-6 sm:px-8">
          <svg
            viewBox="0 0 640 210"
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="Animated glowing flight arc from Chennai to Switzerland"
          >
            <defs>
              <linearGradient id="flightArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F4A98B" />
                <stop offset="50%" stopColor="#E8C27A" />
                <stop offset="100%" stopColor="#F6D89B" />
              </linearGradient>
              <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle horizon curve */}
            <path
              d="M 40 165 Q 320 135 600 165"
              fill="none"
              stroke="rgba(232, 194, 122, 0.14)"
              strokeWidth="1"
            />

            {/* Main curved flight trajectory */}
            <path
              id="flightRoutePath"
              d="M 95 148 Q 320 15 545 128"
              fill="none"
              stroke="rgba(232, 194, 122, 0.22)"
              strokeWidth="2"
            />

            {/* Animated glowing dashed route */}
            <path
              d="M 95 148 Q 320 15 545 128"
              fill="none"
              stroke="url(#flightArcGrad)"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              className="flight-dash-line"
              filter="url(#softGlow)"
            />

            {/* Gliding Airplane along the arc */}
            <g filter="url(#softGlow)">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                rotate="auto"
                path="M 95 148 Q 320 15 545 128"
              />
              <path
                d="M-8,-4 L8,0 L-8,4 L-5,0 Z"
                fill="#F6D89B"
              />
            </g>

            {/* Chennai Pin (Origin) */}
            <g transform="translate(95, 148)">
              <circle r="14" fill="rgba(244, 169, 139, 0.16)" />
              <circle r="5" fill="#F4A98B" filter="url(#softGlow)" />
              <text
                x="0"
                y="30"
                textAnchor="middle"
                fill="#FBF7F0"
                fontSize="13"
                fontWeight="600"
                fontFamily="Poppins, sans-serif"
              >
                Chennai
              </text>
              <text
                x="0"
                y="46"
                textAnchor="middle"
                fill="rgba(251, 247, 240, 0.58)"
                fontSize="11"
                fontFamily="Poppins, sans-serif"
              >
                13.08° N · Home
              </text>
            </g>

            {/* Distance callout at apex */}
            <text
              x="320"
              y="52"
              textAnchor="middle"
              fill="#E8C27A"
              fontSize="12"
              fontWeight="500"
              fontFamily="Poppins, sans-serif"
            >
              7,500+ km · Same Sky
            </text>

            {/* Switzerland Pin (Destination) */}
            <g transform="translate(545, 128)">
              <circle r="16" fill="rgba(232, 194, 122, 0.18)" />
              <circle r="5.5" fill="#E8C27A" filter="url(#softGlow)" />
              {/* Tiny subtle Alpine peak silhouette */}
              <path
                d="M-24,-14 L-12,-28 L-2,-16 L8,-32 L22,-14"
                fill="none"
                stroke="rgba(232, 194, 122, 0.45)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="0"
                y="30"
                textAnchor="middle"
                fill="#FBF7F0"
                fontSize="13"
                fontWeight="600"
                fontFamily="Poppins, sans-serif"
              >
                Switzerland
              </text>
              <text
                x="0"
                y="46"
                textAnchor="middle"
                fill="rgba(251, 247, 240, 0.58)"
                fontSize="11"
                fontFamily="Poppins, sans-serif"
              >
                47.37° N · You
              </text>
            </g>
          </svg>

          <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-[#FBF7F0]/85 sm:text-base">
            “{flightAndVoice.caption}”
          </p>
        </div>

        {/* Small Dedication Card (replaces voice note intro) */}
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#E8C27A]/25 bg-[#16213E]/75 p-6 text-center sm:p-7">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8C27A]/15 text-[#E8C27A]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium tracking-[0.16em] text-[#F4A98B] uppercase">
            {flightAndVoice.dedicationLabel}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F6D89B] sm:text-2xl">
            {flightAndVoice.dedicationTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#FBF7F0]/85 sm:text-base">
            {flightAndVoice.dedicationMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
