/**
 * ShangHero Cohesive Audio Engine:
 * - Offline-safe Mandarin Chinese TTS (Web Speech API) with normal & slow speed
 * - Continuous, seamless stage-aware Web Audio forest soundscape (no loop clicks!)
 *   that adapts to Village Stages 0-3, Active Quest, and Celebration
 * - Subtle Breath-of-the-Wild / Märchen harp & chime SFX
 */

export type SoundscapeMood =
  | 'village-0'
  | 'village-1'
  | 'village-2'
  | 'village-3'
  | 'quest'
  | 'celebration';

const MOOD_CONFIG: Record<
  SoundscapeMood,
  {
    breezeFreq: number;
    breezeGain: number;
    scale: number[];
    intervalMs: number;
    birds: boolean;
    padFreq?: number;
  }
> = {
  'village-0': {
    breezeFreq: 520,
    breezeGain: 0.014,
    // Bright warm D-major pentatonic (sunlit BotW village vibe)
    scale: [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66],
    intervalMs: 2800,
    birds: true,
  },
  'village-1': {
    breezeFreq: 400,
    breezeGain: 0.016,
    // Golden-hour wistful A-minor / C-major pentatonic
    scale: [440.0, 523.25, 587.33, 659.25, 783.99],
    intervalMs: 3600,
    birds: false,
  },
  'village-2': {
    breezeFreq: 310,
    breezeGain: 0.02,
    // Misty emerald twilight bells
    scale: [329.63, 392.0, 493.88, 587.33, 659.25],
    intervalMs: 4200,
    birds: false,
    padFreq: 164.81,
  },
  'village-3': {
    breezeFreq: 230,
    breezeGain: 0.024,
    // Deep looming horizon resonance (cozy atmospheric, never harsh)
    scale: [293.66, 349.23, 440.0, 523.25],
    intervalMs: 4900,
    birds: false,
    padFreq: 110.0,
  },
  quest: {
    breezeFreq: 450,
    breezeGain: 0.011,
    // Gentle cozy adventure plucks
    scale: [523.25, 587.33, 659.25, 783.99, 880.0],
    intervalMs: 3900,
    birds: false,
  },
  celebration: {
    breezeFreq: 560,
    breezeGain: 0.012,
    // Joyful sparkling festival harp
    scale: [523.25, 659.25, 783.99, 880.0, 1046.5, 1318.51],
    intervalMs: 2100,
    birds: true,
  },
};

class ShangHeroAudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceHandle: {
    stop: () => void;
    updateMood: (mood: SoundscapeMood) => void;
  } | null = null;
  private sfxEnabled = true;
  private ambienceEnabled = true;
  private ttsRate = 0.92;
  private mood: SoundscapeMood = 'village-1';

  configure(opts: { sfxEnabled: boolean; ambienceEnabled: boolean; ttsRate: number }) {
    this.sfxEnabled = opts.sfxEnabled;
    this.ttsRate = opts.ttsRate;
    if (opts.ambienceEnabled !== this.ambienceEnabled) {
      this.ambienceEnabled = opts.ambienceEnabled;
      if (this.ambienceEnabled) {
        this.startAmbience();
      } else {
        this.stopAmbience();
      }
    }
  }

  /** Call on first user tap/click so mobile Chrome unlocks Web Audio cleanly */
  unlock() {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (this.ambienceEnabled && !this.ambienceHandle) {
      this.startAmbience();
    }
  }

  setSoundscapeMood(mood: SoundscapeMood) {
    this.mood = mood;
    if (this.ambienceHandle) {
      this.ambienceHandle.updateMood(mood);
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    volume = 0.075,
    type: OscillatorType = 'triangle',
    ignoreSfxMute = false
  ) {
    if (!ignoreSfxMute && !this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state === 'suspended') return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  private playBirdChirp() {
    const ctx = this.getContext();
    if (!ctx || ctx.state === 'suspended') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const base = 2100 + Math.random() * 900;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.28, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(base * 0.94, now + 0.16);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.012, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playCardFlip() {
    this.unlock();
    this.playTone(523.25, 0, 0.14, 0.045, 'sine');
    this.playTone(659.25, 0.04, 0.16, 0.04, 'triangle');
  }

  playPassHit() {
    this.unlock();
    this.playTone(587.33, 0, 0.18, 0.065, 'triangle');
    this.playTone(880.0, 0.06, 0.26, 0.055, 'sine');
    this.playTone(1174.66, 0.11, 0.34, 0.04, 'sine');
  }

  playAgainMiss() {
    this.unlock();
    this.playTone(329.63, 0, 0.16, 0.055, 'sine');
    this.playTone(293.66, 0.09, 0.22, 0.05, 'triangle');
  }

  playMilestone() {
    this.unlock();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, i * 0.08, 0.52, 0.072, 'triangle'));
  }

  /**
   * Tactile RPG magical attack SFX for Bramble Golem 10% milestone strikes:
   * rising arcane whoosh -> deep resonant impact thud + wood/crystal crack -> shimmering rune ring.
   */
  playBossAttack() {
    this.unlock();
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state === 'suspended') return;
    const now = ctx.currentTime;

    // 1. Swift arcane spell whoosh (0.00s -> 0.13s)
    const sweepOsc = ctx.createOscillator();
    const sweepGain = ctx.createGain();
    sweepOsc.type = 'sawtooth';
    const sweepFilter = ctx.createBiquadFilter();
    sweepFilter.type = 'bandpass';
    sweepFilter.frequency.setValueAtTime(420, now);
    sweepFilter.frequency.exponentialRampToValueAtTime(2200, now + 0.12);
    sweepFilter.Q.value = 2.2;

    sweepOsc.frequency.setValueAtTime(240, now);
    sweepOsc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
    sweepGain.gain.setValueAtTime(0.001, now);
    sweepGain.gain.exponentialRampToValueAtTime(0.085, now + 0.06);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    sweepOsc.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(ctx.destination);
    sweepOsc.start(now);
    sweepOsc.stop(now + 0.16);

    // 2. Heavy resonant boss impact thud (at t + 0.10s)
    const hitTime = now + 0.1;
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'triangle';
    thudOsc.frequency.setValueAtTime(175, hitTime);
    thudOsc.frequency.exponentialRampToValueAtTime(42, hitTime + 0.24);
    thudGain.gain.setValueAtTime(0.001, hitTime);
    thudGain.gain.exponentialRampToValueAtTime(0.24, hitTime + 0.012);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, hitTime + 0.28);
    thudOsc.connect(thudGain);
    thudGain.connect(ctx.destination);
    thudOsc.start(hitTime);
    thudOsc.stop(hitTime + 0.3);

    // 3. Crisp bramble/crystal impact crackle noise burst (at t + 0.10s)
    const burstLen = Math.floor(ctx.sampleRate * 0.18);
    const burstBuf = ctx.createBuffer(1, burstLen, ctx.sampleRate);
    const ch = burstBuf.getChannelData(0);
    for (let i = 0; i < burstLen; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (burstLen * 0.28));
    }
    const burstSrc = ctx.createBufferSource();
    burstSrc.buffer = burstBuf;
    const burstFilter = ctx.createBiquadFilter();
    burstFilter.type = 'bandpass';
    burstFilter.frequency.setValueAtTime(1400, hitTime);
    burstFilter.Q.value = 0.9;
    const burstGain = ctx.createGain();
    burstGain.gain.setValueAtTime(0.14, hitTime);
    burstGain.gain.exponentialRampToValueAtTime(0.0001, hitTime + 0.18);
    burstSrc.connect(burstFilter);
    burstFilter.connect(burstGain);
    burstGain.connect(ctx.destination);
    burstSrc.start(hitTime);

    // 4. Shimmering arcane rune ring after impact
    this.playTone(880.0, 0.11, 0.36, 0.055, 'sine');
    this.playTone(1318.51, 0.14, 0.44, 0.045, 'triangle');
    this.playTone(1760.0, 0.18, 0.5, 0.03, 'sine');
  }

  playQuestArrival() {
    this.unlock();
    const notes = [293.66, 440.0, 523.25, 587.33, 880.0];
    notes.forEach((n, i) => this.playTone(n, i * 0.14, 0.78, 0.065, 'sine'));
  }

  playVictoryFanfare() {
    this.unlock();
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, i) => this.playTone(n, i * 0.095, 0.85, 0.078, 'triangle'));
  }

  speakChinese(text: string, slow = false) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[……/]/g, ' ').trim();
      if (!cleaned) return;
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'zh-CN';
      utter.rate = slow ? Math.max(0.55, this.ttsRate * 0.72) : this.ttsRate;
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
      if (zhVoice) utter.voice = zhVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore TTS errors gracefully
    }
  }

  private startAmbience() {
    if (this.ambienceHandle) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Smooth pink-filtered forest breeze (continuous across video loop seams!)
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.015) * 0.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.1;

    const breezeGain = ctx.createGain();
    noise.connect(filter);
    filter.connect(breezeGain);
    breezeGain.connect(ctx.destination);
    noise.start();

    // Subtle atmospheric harmonic pad for twilight/shadow stages
    const padOsc = ctx.createOscillator();
    const padGain = ctx.createGain();
    padOsc.type = 'sine';
    padGain.gain.value = 0.0001;
    padOsc.connect(padGain);
    padGain.connect(ctx.destination);
    padOsc.start();

    let currentCfg = MOOD_CONFIG[this.mood];
    const applyMoodParams = (m: SoundscapeMood) => {
      currentCfg = MOOD_CONFIG[m];
      const t = ctx.currentTime;
      filter.frequency.setTargetAtTime(currentCfg.breezeFreq, t, 0.8);
      breezeGain.gain.setTargetAtTime(currentCfg.breezeGain, t, 0.8);
      if (currentCfg.padFreq) {
        padOsc.frequency.setTargetAtTime(currentCfg.padFreq, t, 0.8);
        padGain.gain.setTargetAtTime(0.012, t, 1.2);
      } else {
        padGain.gain.setTargetAtTime(0.0001, t, 0.9);
      }
    };
    applyMoodParams(this.mood);

    let timerId = 0;
    const scheduleNextPhrase = () => {
      if (!this.ambienceEnabled) return;
      const delay = currentCfg.intervalMs * (0.75 + Math.random() * 0.6);
      timerId = window.setTimeout(() => {
        if (!this.ambienceEnabled) return;
        const scale = currentCfg.scale;
        const n1 = scale[Math.floor(Math.random() * scale.length)];
        this.playTone(n1, 0, 2.2, 0.018, 'sine', true);
        if (Math.random() > 0.45) {
          const n2 = scale[Math.floor(Math.random() * scale.length)];
          this.playTone(n2, 0.38, 2.0, 0.013, 'triangle', true);
        }
        if (currentCfg.birds && Math.random() > 0.55) {
          window.setTimeout(() => this.playBirdChirp(), 420);
        }
        scheduleNextPhrase();
      }, delay);
    };
    scheduleNextPhrase();

    this.ambienceHandle = {
      updateMood: applyMoodParams,
      stop: () => {
        window.clearTimeout(timerId);
        try {
          noise.stop();
          padOsc.stop();
        } catch {
          // ignore
        }
        breezeGain.disconnect();
        padGain.disconnect();
      },
    };
  }

  private stopAmbience() {
    if (this.ambienceHandle) {
      this.ambienceHandle.stop();
      this.ambienceHandle = null;
    }
  }
}

export const audioEngine = new ShangHeroAudioEngine();
