import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Music,
  Pause,
  Play,
  RefreshCw,
} from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';
import { GentleMusicBox } from '../utils/ambientAudio';

interface Stage4SongAndMemoriesProps {
  autoPlaySignal: number;
}

export function Stage4SongAndMemories({
  autoPlaySignal,
}: Stage4SongAndMemoriesProps) {
  const { songAudioSrc, songTitle, songArtist, lyrics, memories } =
    BIRTHDAY_CONFIG;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicBoxRef = useRef<GentleMusicBox | null>(null);
  const lyricRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lyricContainerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(396);

  const [manualSlide, setManualSlide] = useState(0);
  const [syncWithSong, setSyncWithSong] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  // Setup primary HTML5 Audio + GentleMusicBox fallback
  useEffect(() => {
    const audio = new Audio(songAudioSrc);
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    const onLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => {
      setIsPlaying(false);
    };
    const onError = () => {
      setUsingFallback(true);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      musicBoxRef.current?.dispose();
    };
  }, [songAudioSrc]);

  const ensureFallbackPlayer = () => {
    if (!musicBoxRef.current) {
      musicBoxRef.current = new GentleMusicBox(
        (sec) => setCurrentTime(sec),
        () => setIsPlaying(false)
      );
      setDuration(musicBoxRef.current.getDuration());
    }
    return musicBoxRef.current;
  };

  const startPlayback = async () => {
    if (!usingFallback && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        setUsingFallback(true);
      }
    }
    const box = ensureFallbackPlayer();
    box.start();
    setIsPlaying(true);
  };

  const pausePlayback = () => {
    audioRef.current?.pause();
    musicBoxRef.current?.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  // Trigger song & synced photo flow automatically when candles are blown out in Stage 3
  useEffect(() => {
    if (autoPlaySignal > 0) {
      setSyncWithSong(true);
      void startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaySignal]);

  // Ambient idle preview before playback starts
  useEffect(() => {
    if (isPlaying || currentTime > 0 || !syncWithSong) return;
    const id = window.setInterval(() => {
      setManualSlide((prev) => (prev + 1) % memories.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isPlaying, currentTime, syncWithSong, memories.length]);

  const safeDuration = duration > 0 ? duration : 396;
  const segmentLength = safeDuration / Math.max(memories.length, 1);

  // Synced slide index mapped smoothly along the song's duration
  const syncedSlideIndex = Math.min(
    memories.length - 1,
    Math.max(0, Math.floor((currentTime / safeDuration) * memories.length))
  );

  const isFollowingSong = syncWithSong && (isPlaying || currentTime > 0);
  const activeSlide = isFollowingSong ? syncedSlideIndex : manualSlide;

  // Progress within the current flowing photo segment (0-100%)
  const currentSegmentProgress = isFollowingSong
    ? Math.min(
        100,
        Math.max(
          0,
          ((currentTime - syncedSlideIndex * segmentLength) / segmentLength) *
            100
        )
      )
    : 0;

  // Determine active karaoke lyric index
  const activeLyricIndex = lyrics.reduce((acc, line, idx) => {
    return currentTime >= line.time ? idx : acc;
  }, 0);

  const activeLyric = lyrics[activeLyricIndex] ?? lyrics[0];

  // Scroll only inside the lyric container so we never hijack page scroll
  useEffect(() => {
    if (!isPlaying) return;
    const container = lyricContainerRef.current;
    const el = lyricRefs.current[activeLyricIndex];
    if (container && el) {
      const targetTop =
        el.offsetTop -
        container.offsetTop -
        container.clientHeight / 2 +
        el.clientHeight / 2;
      container.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }
  }, [activeLyricIndex, isPlaying]);

  const seekTo = (timeSec: number) => {
    setCurrentTime(timeSec);
    if (!usingFallback && audioRef.current) {
      audioRef.current.currentTime = timeSec;
    } else {
      ensureFallbackPlayer().seek(timeSec);
    }
  };

  const handleSelectPhoto = (index: number) => {
    setSyncWithSong(false);
    setManualSlide(index);
  };

  const handleStepPhoto = (delta: number) => {
    const base = activeSlide;
    setSyncWithSong(false);
    setManualSlide((base + delta + memories.length) % memories.length);
  };

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const progressPct = Math.min(100, (currentTime / safeDuration) * 100);

  return (
    <section
      id="song-memories"
      aria-label="Song Dedicated to Pavi and Flowing Polaroid Memory Story"
      className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6"
    >
      <div className="mb-7 text-center">
        <p className="text-xs font-medium tracking-[0.18em] text-[#E8C27A] uppercase">
          03 · Song Dedicated to Pavi
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#FBF7F0] sm:text-4xl">
          Your Journey, Your Victory
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#FBF7F0]/75">
          Press play and watch your story unfold — every photo flows along with
          the song and synced Tamil lyrics.
        </p>
      </div>

      {/* Unified Top Audio Player Bar (immediately accessible above photos & lyrics) */}
      <div className="mb-6 rounded-2xl border border-[#E8C27A]/25 bg-[#0F172E]/90 p-4 shadow-xl shadow-black/40 backdrop-blur-md sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8C27A]/25 to-[#F4A98B]/20 text-[#E8C27A]">
              <Music className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3
                lang="ta"
                className="truncate font-display text-lg font-semibold text-[#FBF7F0] sm:text-xl"
              >
                {songTitle}
              </h3>
              <p className="truncate text-xs text-[#FBF7F0]/65">{songArtist}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
            className="flex min-h-[48px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8C27A] to-[#F4A98B] px-4 text-sm font-semibold text-[#070B1A] shadow-md shadow-[#E8C27A]/20 transition-transform duration-150 hover:brightness-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D89B]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play
                  className="h-4 w-4 translate-x-0.5 fill-current"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Play Story</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-3.5">
          <input
            type="range"
            min={0}
            max={safeDuration}
            step={0.1}
            value={currentTime}
            onChange={(e) => {
              setSyncWithSong(true);
              seekTo(Number(e.target.value));
            }}
            aria-label="Seek song position"
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#070B1A] accent-[#E8C27A]"
          />
          <div className="mt-1.5 flex items-center justify-between text-xs tabular-nums text-[#FBF7F0]/65">
            <span>{formatTime(currentTime)}</span>
            <span className="text-[#E8C27A]">
              {isPlaying
                ? `Flowing with Song · ${Math.round(progressPct)}%`
                : 'Tap Play to start song & photo flow'}
            </span>
            <span>{formatTime(safeDuration)}</span>
          </div>
        </div>
      </div>

      {/* Synchronized Flowing Polaroid Story + Full Karaoke Lyrics */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Flowing Polaroid Memory Gallery + Live Active Lyric Spotlight */}
        <div className="flex flex-col items-center justify-between rounded-3xl border border-[#E8C27A]/20 bg-[#0F172E]/85 p-5 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-6 lg:col-span-6">
          <div className="w-full max-w-sm">
            {/* Polaroid Card */}
            <div className="relative w-full rounded-2xl bg-[#FBF7F0] p-3.5 pb-5 shadow-2xl shadow-black/60 sm:p-4 sm:pb-6">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#16213E]">
                {memories.map((photo, index) => {
                  const isActive = index === activeSlide;
                  const isFailed = failedImages[photo.id];

                  return (
                    <div
                      key={photo.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ease-in-out ${
                        isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
                      }`}
                    >
                      {!isFailed ? (
                        <div
                          className={`h-full w-full ${
                            isActive && isPlaying ? 'ken-burns-active' : ''
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.caption}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [photo.id]: true,
                              }))
                            }
                            className={`h-full w-full ${
                              photo.imageClassName ??
                              'object-cover object-center'
                            }`}
                          />
                        </div>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16213E] via-[#0F172E] to-[#070B1A] p-6 text-center">
                          <ImageIcon
                            className="mb-2 h-8 w-8 text-[#E8C27A]/70"
                            aria-hidden="true"
                          />
                          <p className="font-display text-base font-medium text-[#FBF7F0]">
                            {photo.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Flowing Segment Progress Bar under Photo */}
              <div
                aria-hidden="true"
                className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#111A36]/12"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#C79B4B] to-[#F4A98B] transition-all duration-300"
                  style={{
                    width: `${
                      isFollowingSong ? currentSegmentProgress : 100
                    }%`,
                  }}
                />
              </div>

              {/* Polaroid Caption & Chapter Counter */}
              <div className="mt-3 px-1 text-center">
                <p
                  lang="ta"
                  className="font-display text-lg font-semibold text-[#111A36] sm:text-xl"
                >
                  {memories[activeSlide]?.caption}
                </p>
                <p className="mt-1 text-xs font-medium text-[#111A36]/65">
                  {memories[activeSlide]?.location} · {activeSlide + 1} /{' '}
                  {memories.length}
                </p>
              </div>
            </div>

            {/* Live Active Lyric Spotlight Right Under Polaroid (great on mobile!) */}
            <div className="mt-4 rounded-xl border border-[#E8C27A]/25 bg-[#070B1A]/80 px-4 py-3 text-center">
              <p
                lang="ta"
                className="text-sm font-semibold text-[#F6D89B] sm:text-base"
              >
                {activeLyric?.text}
              </p>
              {activeLyric?.tamil && (
                <p className="mt-0.5 text-xs text-[#F4A98B]">
                  {activeLyric.tamil}
                </p>
              )}
            </div>
          </div>

          {/* Gallery Controls, Re-Sync Action & Scrollable Thumbnail Strip */}
          <div className="mt-5 w-full max-w-sm">
            {!syncWithSong && (
              <div className="mb-3 flex justify-center">
                <button
                  type="button"
                  onClick={() => setSyncWithSong(true)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E8C27A]/35 bg-[#16213E]/85 px-3.5 py-1.5 text-xs font-medium text-[#F6D89B] transition-colors hover:border-[#E8C27A]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Re-sync Photos with Song</span>
                </button>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStepPhoto(-1)}
                aria-label="Previous memory photo"
                className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E8C27A]/25 bg-[#16213E]/80 text-[#FBF7F0] transition-colors hover:border-[#E8C27A] hover:text-[#E8C27A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex flex-1 items-center gap-1.5 overflow-x-auto py-1">
                {memories.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectPhoto(idx)}
                    aria-label={`View memory ${idx + 1}: ${m.caption}`}
                    className={`relative h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] ${
                      idx === activeSlide
                        ? 'border-[#E8C27A] opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={m.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className={`h-full w-full ${
                        m.imageClassName ?? 'object-cover object-center'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleStepPhoto(1)}
                aria-label="Next memory photo"
                className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E8C27A]/25 bg-[#16213E]/80 text-[#FBF7F0] transition-colors hover:border-[#E8C27A] hover:text-[#E8C27A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Synced Karaoke Lyrics List */}
        <div className="flex flex-col rounded-3xl border border-[#E8C27A]/20 bg-[#0F172E]/85 p-5 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-6 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between text-xs text-[#FBF7F0]/65">
            <span>Synced Lyrics · Tap any line to jump</span>
            <span className="text-[#E8C27A]">
              {isPlaying ? 'Playing' : 'Paused'}
            </span>
          </div>

          <div
            ref={lyricContainerRef}
            className="max-h-[460px] flex-1 space-y-2 overflow-y-auto pr-1"
          >
            {lyrics.map((line, index) => {
              const isActive = index === activeLyricIndex;
              return (
                <button
                  key={`${line.time}-${index}`}
                  ref={(el) => {
                    lyricRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setSyncWithSong(true);
                    seekTo(line.time);
                    if (!isPlaying) void startPlayback();
                  }}
                  className={`w-full cursor-pointer rounded-xl px-4 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]/50 ${
                    isActive
                      ? 'border border-[#E8C27A]/40 bg-[#E8C27A]/12 text-[#FBF7F0]'
                      : 'border border-transparent bg-[#070B1A]/40 text-[#FBF7F0]/55 hover:bg-[#070B1A]/70 hover:text-[#FBF7F0]/85'
                  }`}
                >
                  <p
                    lang="ta"
                    className={`text-sm leading-relaxed sm:text-base ${
                      isActive ? 'font-semibold text-[#F6D89B]' : 'font-normal'
                    }`}
                  >
                    {line.text}
                  </p>
                  {line.tamil && (
                    <p
                      className={`mt-0.5 text-xs ${
                        isActive ? 'text-[#F4A98B]' : 'text-[#FBF7F0]/40'
                      }`}
                    >
                      {line.tamil}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
