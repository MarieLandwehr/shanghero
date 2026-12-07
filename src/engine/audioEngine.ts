/**
 * ShangHero Audio Engine:
 * - Offline-safe Mandarin Chinese TTS (Web Speech API) with adjustable playback speed
 * - Synthesized Breath-of-the-Wild / Märchen harp & piano chimes (zero network or audio file dependencies)
 * - Optional gentle forest breeze & distant chime ambience
 */

class ShangHeroAudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceNodes: { stop: () => void } | null = null;
  private sfxEnabled = true;
  private ambienceEnabled = false;
  private ttsRate = 0.92;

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

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    volume = 0.08,
    type: OscillatorType = 'triangle'
  ) {
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playCardFlip() {
    this.playTone(523.25, 0, 0.14, 0.045, 'sine');
    this.playTone(659.25, 0.04, 0.16, 0.04, 'triangle');
  }

  playPassHit() {
    // Crisp BotW-inspired pentatonic spell/sparkle hit
    this.playTone(587.33, 0, 0.18, 0.07, 'triangle'); // D5
    this.playTone(880.0, 0.06, 0.25, 0.06, 'sine'); // A5
    this.playTone(1174.66, 0.11, 0.32, 0.045, 'sine'); // D6
  }

  playAgainMiss() {
    // Lighthearted gentle wooden wobble (never harsh)
    this.playTone(329.63, 0, 0.16, 0.055, 'sine');
    this.playTone(293.66, 0.09, 0.22, 0.05, 'triangle');
  }

  playMilestone() {
    // Magical ascending 4-note BotW piano/harp flourish every 10%
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, i * 0.075, 0.45, 0.075, 'triangle'));
  }

  playQuestArrival() {
    // Evocative mysterious-heroic opening motif
    const notes = [293.66, 440.0, 523.25, 587.33];
    notes.forEach((n, i) => this.playTone(n, i * 0.13, 0.65, 0.065, 'sine'));
  }

  playVictoryFanfare() {
    // Radiant golden storybook victory arpeggio
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    notes.forEach((n, i) => this.playTone(n, i * 0.09, 0.7, 0.08, 'triangle'));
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
      // Gracefully ignore TTS errors on unsupported browsers
    }
  }

  private startAmbience() {
    if (this.ambienceNodes) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Gentle filtered breeze noise + occasional soft forest chime
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.value = 0.012;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0];
    const chimeTimer = window.setInterval(() => {
      if (!this.ambienceEnabled || !this.ctx) return;
      const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = this.ctx.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.016, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.9);
    }, 5200);

    this.ambienceNodes = {
      stop: () => {
        window.clearInterval(chimeTimer);
        try {
          noise.stop();
        } catch {
          // ignore
        }
        gain.disconnect();
      },
    };
  }

  private stopAmbience() {
    if (this.ambienceNodes) {
      this.ambienceNodes.stop();
      this.ambienceNodes = null;
    }
  }
}

export const audioEngine = new ShangHeroAudioEngine();
