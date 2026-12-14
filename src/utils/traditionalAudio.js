/**
 * Maithili Mundan Geet Audio Engine ("बरुआ के घुमड़ल केश / लट गेंदवा बबुआ के घुरमल-घुरमल केश").
 * 1. If a user-provided MP3 exists at /audio/maithili-mundan.mp3, plays it seamlessly.
 * 2. Otherwise, synthesizes a warm Mithila folk instrumental rendition using Web Audio API:
 *    - Bansuri (bamboo flute) + Harmonium reed melody in traditional folk Kaherva taal
 *    - Gentle Dholak (Bayan bass + Dayan treble) & Manjira chime accompaniment
 * Starts strictly after visitor interaction.
 */
class TraditionalAudioPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.customAudio = null;
    this.usingCustomFile = false;
    this.isPlaying = false;
    this.isMuted = false;
    this.stepTimer = null;
    this.stepIndex = 0;
    this.startPromise = null;
    this.hasCustomCached = null;

    // Traditional folk Kaherva pattern for "लट गेंदवा बबुआ के घुरमल-घुरमल केश"
    // Frequencies in Hz (Sa = D4 = 293.66, Re = 329.63, Ga = 369.99, Ma = 392.00, Pa = 440.00, Dha = 493.88, Sa' = 587.33)
    // null = sustain/rest on that eighth-beat
    this.melodyPattern = [
      // "लट गेंद-वा ब-बु-आ के"
      369.99, 392.0, 440.0, 440.0, 493.88, 440.0, 392.0, 369.99,
      // "घुर-मल घुर-मल केश..."
      329.63, 369.99, 392.0, 369.99, 329.63, 293.66, 293.66, null,
      // "दूध पो-सल बौ-आ ते-ले पो-सल केश"
      440.0, 440.0, 493.88, 587.33, 493.88, 440.0, 392.0, 440.0,
      // "लट गेंद-वा ब-बु-आ के घुर-मल केश"
      369.99, 392.0, 440.0, 392.0, 369.99, 329.63, 293.66, null,
    ];

    // Harmonium drone/chord pulses every 4 steps
    this.chordRoots = [293.66, 220.0, 293.66, 246.94];
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  async checkCustomAudioExists() {
    try {
      const res = await fetch('/audio/maithili-mundan.mp3', { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      return res.ok && contentType.includes('audio');
    } catch {
      return false;
    }
  }

  playBansuriAndHarmonium(freq, duration = 0.42) {
    if (!this.ctx || !this.isPlaying || this.isMuted || !freq) return;
    const now = this.ctx.currentTime;

    // 1. Warm Bansuri (Flute) lead with gentle vibrato
    const flute = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const fluteFilter = this.ctx.createBiquadFilter();
    const fluteEnv = this.ctx.createGain();

    flute.type = 'sine';
    flute.frequency.setValueAtTime(freq, now);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(3.2, now);
    lfo.connect(lfoGain);
    lfoGain.connect(flute.frequency);

    fluteFilter.type = 'lowpass';
    fluteFilter.frequency.setValueAtTime(1950, now);

    fluteEnv.gain.setValueAtTime(0.0001, now);
    fluteEnv.gain.linearRampToValueAtTime(0.11, now + 0.045);
    fluteEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    flute.connect(fluteFilter);
    fluteFilter.connect(fluteEnv);
    fluteEnv.connect(this.masterGain);

    flute.start(now);
    lfo.start(now);
    flute.stop(now + duration + 0.05);
    lfo.stop(now + duration + 0.05);

    // 2. Soft Harmonium reed octave layer
    const reed = this.ctx.createOscillator();
    const reedFilter = this.ctx.createBiquadFilter();
    const reedEnv = this.ctx.createGain();

    reed.type = 'sawtooth';
    reed.frequency.setValueAtTime(freq * 0.5, now);

    reedFilter.type = 'lowpass';
    reedFilter.frequency.setValueAtTime(920, now);

    reedEnv.gain.setValueAtTime(0.0001, now);
    reedEnv.gain.linearRampToValueAtTime(0.032, now + 0.03);
    reedEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.9);

    reed.connect(reedFilter);
    reedFilter.connect(reedEnv);
    reedEnv.connect(this.masterGain);

    reed.start(now);
    reed.stop(now + duration);
  }

  playHarmoniumPad(rootFreq) {
    if (!this.ctx || !this.isPlaying || this.isMuted) return;
    const now = this.ctx.currentTime;

    [rootFreq * 0.5, rootFreq * 0.75].forEach((f) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.028, now + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.35);
    });
  }

  playDholakBeat(beatInBar) {
    if (!this.ctx || !this.isPlaying || this.isMuted) return;
    const now = this.ctx.currentTime;

    // Kaherva Dholak pattern across 8 eighth-beats: Dha (0), Ge (2), Na (3), Ti (4), Na (5), Ka (6), Dhi (7)
    const isBass = beatInBar === 0 || beatInBar === 2 || beatInBar === 7;
    const isTreble = beatInBar === 0 || beatInBar === 3 || beatInBar === 5;
    const isManjira = beatInBar === 0 || beatInBar === 4;

    if (isBass) {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(beatInBar === 0 ? 128 : 108, now);
      osc.frequency.exponentialRampToValueAtTime(56, now + 0.14);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(beatInBar === 0 ? 0.12 : 0.075, now + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    if (isTreble) {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.06);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.045, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.09);
    }

    if (isManjira) {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2480, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.014, now + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.14);
    }
  }

  scheduleFolkLoop() {
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
    }

    const tick = () => {
      if (!this.isPlaying || this.isMuted) return;

      const idx = this.stepIndex % this.melodyPattern.length;
      const beatInBar = idx % 8;
      const note = this.melodyPattern[idx];

      if (note) {
        this.playBansuriAndHarmonium(note, 0.38);
      }

      if (beatInBar === 0 || beatInBar === 4) {
        const chordIdx = Math.floor(idx / 8) % this.chordRoots.length;
        this.playHarmoniumPad(this.chordRoots[chordIdx]);
      }

      this.playDholakBeat(beatInBar);
      this.stepIndex += 1;
    };

    tick();
    this.stepTimer = setInterval(tick, 340);
  }

  async start() {
    if (this.startPromise) {
      return this.startPromise;
    }

    this.startPromise = (async () => {
      try {
        if (this.isPlaying) {
          if (this.isMuted) return this.unmute();
          return true;
        }

        // Use custom MP3 if placed at public/audio/maithili-mundan.mp3
        if (this.hasCustomCached === null) {
          this.hasCustomCached = await this.checkCustomAudioExists();
        }
        if (this.hasCustomCached) {
          this.usingCustomFile = true;
          if (!this.customAudio) {
            this.customAudio = new Audio('/audio/maithili-mundan.mp3');
            this.customAudio.loop = true;
            this.customAudio.volume = 0.55;
            this.customAudio.preload = 'auto';
          }
          await this.customAudio.play();
          this.isPlaying = true;
          this.isMuted = false;
          return true;
        }

        this.initContext();
        if (!this.ctx) return false;

        if (this.ctx.state === 'suspended') {
          await this.ctx.resume();
        }

        this.isPlaying = true;
        this.isMuted = false;
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.9, this.ctx.currentTime, 0.25);
        this.scheduleFolkLoop();
        return true;
      } catch {
        return false;
      } finally {
        this.startPromise = null;
      }
    })();

    return this.startPromise;
  }

  mute() {
    this.isMuted = true;
    if (this.usingCustomFile && this.customAudio) {
      this.customAudio.pause();
      return;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.12);
    }
  }

  async unmute() {
    this.isMuted = false;
    if (!this.isPlaying) {
      return this.start();
    }
    if (this.usingCustomFile && this.customAudio) {
      await this.customAudio.play();
      return true;
    }
    if (this.ctx && this.masterGain) {
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.9, this.ctx.currentTime, 0.22);
    }
    return true;
  }

  async toggle() {
    if (!this.isPlaying || this.isMuted) {
      await this.unmute();
      return true;
    } else {
      this.mute();
      return false;
    }
  }
}

export const traditionalAudio = new TraditionalAudioPlayer();
