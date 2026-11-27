/**
 * Gentle Web Audio synthesizer fallback used ONLY if `voice-intro.mp3` or
 * `song.mp3` have not yet been placed in `/public`.
 * Produces a warm, cozy celesta/music-box melody without needing external files.
 */

export class GentleMusicBox {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private startTimestamp = 0;
  private pausedOffset = 0;
  private noteIndex = 0;
  private onTimeUpdate?: (seconds: number) => void;
  private onEnded?: () => void;

  // Gentle 32-second birthday ambient arpeggio (C major / A minor warm progression)
  private readonly duration = 32;
  private readonly melody = [
    523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
    587.33, 698.46, 880.0, 698.46,  // D5 F5 A5 F5
    440.0, 523.25, 659.25, 523.25,  // A4 C5 E5 C5
    392.0, 493.88, 587.33, 659.25,  // G4 B4 D5 E5
    523.25, 659.25, 783.99, 1046.5, // C5 E5 G5 C6
    880.0, 783.99, 659.25, 587.33,  // A5 G5 E5 D5
    523.25, 587.33, 659.25, 783.99, // C5 D5 E5 G5
    659.25, 587.33, 523.25, 523.25, // E5 D5 C5 C5
  ];

  constructor(
    onTimeUpdate?: (seconds: number) => void,
    onEnded?: () => void
  ) {
    this.onTimeUpdate = onTimeUpdate;
    this.onEnded = onEnded;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, durationSec = 0.85, gainLevel = 0.055) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.15, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    oscHarmonic.start(now);
    osc.stop(now + durationSec + 0.05);
    oscHarmonic.stop(now + durationSec + 0.05);
  }

  playVoiceChime(): void {
    // Soft 4-note welcoming chime for voice intro preview
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      window.setTimeout(() => {
        this.playTone(freq, 1.2, 0.06);
      }, i * 260);
    });
  }

  start(): void {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;
    this.startTimestamp = performance.now() - this.pausedOffset * 1000;
    this.noteIndex = Math.floor(this.pausedOffset) % this.melody.length;

    let lastTickNote = -1;
    this.timerId = window.setInterval(() => {
      if (!this.isPlaying) return;
      const elapsed = (performance.now() - this.startTimestamp) / 1000;

      if (elapsed >= this.duration) {
        this.pausedOffset = 0;
        this.stop();
        this.onTimeUpdate?.(0);
        this.onEnded?.();
        return;
      }

      const currentBeat = Math.floor(elapsed);
      if (currentBeat !== lastTickNote) {
        lastTickNote = currentBeat;
        const freq = this.melody[currentBeat % this.melody.length];
        this.playTone(freq, 0.95, 0.05);
      }

      this.onTimeUpdate?.(elapsed);
    }, 100);
  }

  pause(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.pausedOffset = (performance.now() - this.startTimestamp) / 1000;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  seek(seconds: number): void {
    this.pausedOffset = Math.max(0, Math.min(seconds, this.duration));
    this.startTimestamp = performance.now() - this.pausedOffset * 1000;
    this.onTimeUpdate?.(this.pausedOffset);
  }

  stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  getDuration(): number {
    return this.duration;
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
