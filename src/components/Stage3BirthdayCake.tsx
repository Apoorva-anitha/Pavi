import { useCallback, useEffect, useRef, useState } from 'react';
import { Flame, Mic, MicOff, RotateCcw, Wind } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

interface Stage3BirthdayCakeProps {
  onCandlesBlown: () => void;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  color: string;
  alpha: number;
}

const CANDLE_POSITIONS = [110, 155, 200, 245, 290];

export function Stage3BirthdayCake({ onCandlesBlown }: Stage3BirthdayCakeProps) {
  const { cake } = BIRTHDAY_CONFIG;

  const [litCandles, setLitCandles] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
  ]);
  const [micActive, setMicActive] = useState(false);
  const [micStatus, setMicStatus] = useState<string>('');
  const [breathLevel, setBreathLevel] = useState(0);
  const [celebrated, setCelebrated] = useState(false);

  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const blowFramesRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  const allOut = litCandles.every((lit) => !lit);

  const launchConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ['#E8C27A', '#F6D89B', '#F4A98B', '#FBF7F0', '#FFD79A'];
    const pieces: ConfettiPiece[] = Array.from({ length: 110 }, () => ({
      x: width * (0.2 + Math.random() * 0.6),
      y: height * 0.45,
      vx: (Math.random() - 0.5) * 9,
      vy: -(Math.random() * 9 + 4),
      size: Math.random() * 6 + 4,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
    }));

    let frameId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22; // gentle gravity
        p.vx *= 0.99;
        p.rotation += p.vr;
        if (p.y > height * 0.8) {
          p.alpha -= 0.025;
        }
        if (p.alpha > 0.02) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
          ctx.restore();
        }
      }

      if (alive) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const stopMicrophone = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setMicActive(false);
    setBreathLevel(0);
  }, []);

  useEffect(() => {
    return () => stopMicrophone();
  }, [stopMicrophone]);

  useEffect(() => {
    if (allOut && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      setCelebrated(true);
      stopMicrophone();
      launchConfetti();
      onCandlesBlown();
    }
  }, [allOut, launchConfetti, onCandlesBlown, stopMicrophone]);

  const extinguishSingleCandle = (index: number) => {
    setLitCandles((prev) => {
      if (!prev[index]) return prev;
      const next = [...prev];
      next[index] = false;
      return next;
    });
  };

  const blowAllCandles = () => {
    setLitCandles([false, false, false, false, false]);
  };

  const relightCandles = () => {
    hasTriggeredRef.current = false;
    setCelebrated(false);
    setLitCandles([true, true, true, true, true]);
  };

  const startMicrophone = async () => {
    if (micActive) {
      stopMicrophone();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Microphone unavailable here—tap the candles or button below!');
      return;
    }

    try {
      setMicStatus('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      blowFramesRef.current = 0;

      const listen = () => {
        if (!streamRef.current) return;
        analyser.getByteTimeDomainData(data);

        // Compute normalized RMS amplitude to detect blowing air
        let sumSquares = 0;
        for (let i = 0; i < data.length; i++) {
          const normalized = (data[i] - 128) / 128;
          sumSquares += normalized * normalized;
        }
        const rms = Math.sqrt(sumSquares / data.length);
        const scaled = Math.min(100, Math.round(rms * 360));
        setBreathLevel(scaled);

        if (rms > 0.14) {
          blowFramesRef.current += 1;
          if (blowFramesRef.current >= 5) {
            // Extinguish candles smoothly one by one as she blows
            setLitCandles((prev) => {
              const firstLit = prev.findIndex(Boolean);
              if (firstLit === -1) return prev;
              const next = [...prev];
              next[firstLit] = false;
              return next;
            });
            blowFramesRef.current = 2;
          }
        } else {
          blowFramesRef.current = Math.max(0, blowFramesRef.current - 1);
        }

        rafRef.current = window.requestAnimationFrame(listen);
      };

      rafRef.current = window.requestAnimationFrame(listen);
    } catch {
      setMicStatus(
        'Microphone permission was declined—no worries, just tap the candles or button below!'
      );
      stopMicrophone();
    }
  };

  return (
    <section
      id="birthday-cake"
      aria-label="Interactive Microphone Birthday Cake"
      className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#E8C27A]/20 bg-[#0F172E]/80 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10">
        {/* Confetti overlay canvas */}
        <canvas
          ref={confettiCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />

        <div className="relative z-10 text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#E8C27A] uppercase">
            02 · Make Your Birthday Wish
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FBF7F0] sm:text-4xl">
            Time to Blow the Candles
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#FBF7F0]/80 sm:text-base">
            {cake.prompt}
          </p>
        </div>

        {/* Interactive SVG Birthday Cake */}
        <div className="relative z-10 mx-auto mt-6 flex max-w-md flex-col items-center">
          <svg
            viewBox="0 0 400 290"
            className="h-auto w-full drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]"
            role="img"
            aria-label="Illustrated birthday cake with interactive candles"
          >
            <defs>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 224, 130, 0.55)" />
                <stop offset="100%" stopColor="rgba(255, 224, 130, 0)" />
              </radialGradient>
              <linearGradient id="cakeTier1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F4A98B" />
                <stop offset="100%" stopColor="#D98368" />
              </linearGradient>
              <linearGradient id="cakeTier2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBF7F0" />
                <stop offset="100%" stopColor="#E9DCC8" />
              </linearGradient>
              <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#A68246" />
                <stop offset="50%" stopColor="#F6D89B" />
                <stop offset="100%" stopColor="#A68246" />
              </linearGradient>
            </defs>

            {/* Cake Stand Plate */}
            <ellipse cx="200" cy="252" rx="158" ry="18" fill="url(#plateGrad)" />
            <ellipse cx="200" cy="249" rx="146" ry="13" fill="#16213E" />
            <rect x="184" y="258" width="32" height="16" rx="4" fill="#C9A25C" />
            <ellipse cx="200" cy="276" rx="56" ry="7" fill="#E8C27A" />

            {/* Bottom Cake Tier */}
            <rect
              x="76"
              y="174"
              width="248"
              height="74"
              rx="16"
              fill="url(#cakeTier1)"
            />
            {/* Cream Frosting Drip on Bottom Tier */}
            <path
              d="M76,184 Q96,204 116,186 Q136,208 156,186 Q178,205 200,185 Q222,208 244,186 Q264,205 284,186 Q304,202 324,184 L324,174 Q324,166 314,166 L86,166 Q76,166 76,174 Z"
              fill="#FBF7F0"
            />

            {/* Top Cake Tier */}
            <rect
              x="104"
              y="112"
              width="192"
              height="62"
              rx="14"
              fill="url(#cakeTier2)"
            />
            {/* Golden Drizzle on Top Tier */}
            <path
              d="M104,122 Q122,140 140,124 Q158,144 176,123 Q198,141 218,124 Q240,143 260,124 Q278,139 296,122 L296,112 Q296,105 286,105 L114,105 Q104,105 104,112 Z"
              fill="#E8C27A"
            />

            {/* Decorative Berry Pearls */}
            {[124, 162, 200, 238, 276].map((cx, i) => (
              <circle
                key={i}
                cx={cx}
                cy="168"
                r="5"
                fill={i % 2 === 0 ? '#E8C27A' : '#F4A98B'}
              />
            ))}

            {/* 5 Interactive Candles */}
            {CANDLE_POSITIONS.map((cx, index) => {
              const isLit = litCandles[index];
              return (
                <g
                  key={index}
                  onClick={() => extinguishSingleCandle(index)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={
                    isLit
                      ? `Tap to blow out candle ${index + 1}`
                      : `Candle ${index + 1} blown out`
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      extinguishSingleCandle(index);
                    }
                  }}
                >
                  {/* Invisible generous touch target */}
                  <rect
                    x={cx - 18}
                    y="34"
                    width="36"
                    height="78"
                    fill="transparent"
                  />

                  {/* Candle Stick */}
                  <rect
                    x={cx - 5.5}
                    y="66"
                    width="11"
                    height="42"
                    rx="3"
                    fill={index % 2 === 0 ? '#F6D89B' : '#F4A98B'}
                  />
                  {/* Candle stripe */}
                  <line
                    x1={cx - 4}
                    y1="78"
                    x2={cx + 4}
                    y2="74"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                  />
                  <line
                    x1={cx - 4}
                    y1="92"
                    x2={cx + 4}
                    y2="88"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                  />

                  {/* Wick */}
                  <line
                    x1={cx}
                    y1="66"
                    x2={cx}
                    y2="58"
                    stroke="#2B1E1A"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {isLit ? (
                    <g className="candle-flame">
                      <circle cx={cx} cy="45" r="22" fill="url(#flameGlow)" />
                      <path
                        d={`M ${cx} 28 C ${cx + 9} 40, ${cx + 8} 54, ${cx} 57 C ${cx - 8} 54, ${cx - 9} 40, ${cx} 28 Z`}
                        fill="#FFAA3B"
                      />
                      <path
                        d={`M ${cx} 35 C ${cx + 5} 43, ${cx + 4} 52, ${cx} 54 C ${cx - 4} 52, ${cx - 5} 43, ${cx} 35 Z`}
                        fill="#FFF3B0"
                      />
                    </g>
                  ) : (
                    <g className="smoke-wisp">
                      <path
                        d={`M ${cx} 54 Q ${cx - 5} 42, ${cx + 3} 32 T ${cx - 2} 18`}
                        fill="none"
                        stroke="rgba(251, 247, 240, 0.45)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Interactive Controls */}
          {!celebrated ? (
            <div className="mt-4 flex w-full flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startMicrophone}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] ${
                    micActive
                      ? 'border border-[#F4A98B] bg-[#F4A98B]/15 text-[#F4A98B]'
                      : 'bg-gradient-to-r from-[#E8C27A] to-[#F4A98B] text-[#070B1A] shadow-lg shadow-[#E8C27A]/20 hover:brightness-105'
                  }`}
                >
                  {micActive ? (
                    <>
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                      <span>Listening... Blow Gently Into Mic</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" aria-hidden="true" />
                      <span>Enable Mic to Blow Candles</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={blowAllCandles}
                  className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E8C27A]/30 bg-[#16213E]/80 px-5 py-3 text-sm font-medium text-[#FBF7F0] transition-colors hover:border-[#E8C27A]/60 hover:bg-[#16213E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/50"
                >
                  <Wind className="h-4 w-4 text-[#E8C27A]" aria-hidden="true" />
                  <span>Tap to Blow Out</span>
                </button>
              </div>

              {micActive && (
                <div className="mt-1 w-full max-w-xs">
                  <div className="flex justify-between text-xs text-[#FBF7F0]/70">
                    <span>Breath sensor</span>
                    <span>{breathLevel > 45 ? 'Blowing detected!' : 'Blow near mic'}</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#070B1A]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#E8C27A] to-[#F4A98B] transition-[width] duration-75"
                      style={{ width: `${breathLevel}%` }}
                    />
                  </div>
                </div>
              )}

              {micStatus && (
                <p className="text-center text-xs text-[#F4A98B]">{micStatus}</p>
              )}
            </div>
          ) : (
            <div className="mt-5 w-full rounded-2xl border border-[#E8C27A]/35 bg-[#16213E]/85 p-6 text-center shadow-lg">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8C27A]/15 text-[#E8C27A]">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3
                lang="ta"
                className="font-display text-2xl font-semibold text-[#F6D89B] sm:text-3xl"
              >
                {cake.wishGreetingTamil}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#FBF7F0]/85">
                {cake.wishSubtext}
              </p>
              <button
                type="button"
                onClick={relightCandles}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-[#E8C27A] transition-colors hover:bg-[#E8C27A]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Relight Candles</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
