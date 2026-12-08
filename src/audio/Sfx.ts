/**
 * Procedural SFX bank — everything synthesized with WebAudio, zero assets.
 * Must be initialized after a user gesture (browser autoplay policies).
 */
export class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private lastPlay = new Map<string, number>();
  enabled = true;

  init(): void {
    if (this.ctx) return;
    try {
      const AC = window.AudioContext ?? (window as any).webkitAudioContext;
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.ratio.value = 6;
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      // Pre-render 1s of white noise.
      const len = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    } catch {
      this.ctx = null;
    }
  }

  resume(): void {
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  /** Shared context handle so Music can reuse the (working) SFX context. */
  get context(): AudioContext | null { return this.ctx; }
  get noiseBuffer(): AudioBuffer | null { return this.noiseBuf; }

  setEnabled(v: boolean): void {
    this.enabled = v;
    if (this.master) this.master.gain.value = v ? 0.5 : 0;
  }

  private throttled(key: string, minMs: number): boolean {
    const now = performance.now();
    const last = this.lastPlay.get(key) ?? 0;
    if (now - last < minMs) return true;
    this.lastPlay.set(key, now);
    return false;
  }

  private tone(opts: {
    freq: number; endFreq?: number; dur?: number; type?: OscillatorType;
    gain?: number; attack?: number; delay?: number;
  }): void {
    if (!this.ctx || !this.master || !this.enabled) return;
    const t0 = this.ctx.currentTime + (opts.delay ?? 0);
    const dur = opts.dur ?? 0.12;
    const osc = this.ctx.createOscillator();
    osc.type = opts.type ?? 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), t0 + dur);
    const g = this.ctx.createGain();
    const peak = opts.gain ?? 0.3;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + (opts.attack ?? 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  private noise(opts: {
    dur?: number; gain?: number; filter?: BiquadFilterType; freq?: number; freqEnd?: number;
    q?: number; delay?: number;
  }): void {
    if (!this.ctx || !this.master || !this.noiseBuf || !this.enabled) return;
    const t0 = this.ctx.currentTime + (opts.delay ?? 0);
    const dur = opts.dur ?? 0.1;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = opts.filter ?? 'lowpass';
    f.frequency.setValueAtTime(opts.freq ?? 1000, t0);
    if (opts.freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(30, opts.freqEnd), t0 + dur);
    f.Q.value = opts.q ?? 0.8;
    const g = this.ctx.createGain();
    const peak = opts.gain ?? 0.25;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
  }

  // ---------- game events ----------

  pickup(combo: number): void {
    if (this.throttled('pickup', 40)) return;
    const base = 520 * Math.pow(1.045, Math.min(combo, 24));
    this.tone({ freq: base, endFreq: base * 1.5, dur: 0.09, type: 'sine', gain: 0.22 });
    this.tone({ freq: base * 2, endFreq: base * 3, dur: 0.07, type: 'sine', gain: 0.07, delay: 0.02 });
  }

  eatBig(): void {
    this.tone({ freq: 300, endFreq: 150, dur: 0.12, type: 'sine', gain: 0.3 });
    this.noise({ dur: 0.08, gain: 0.12, filter: 'lowpass', freq: 800 });
  }

  hit(): void {
    if (this.throttled('hit', 35)) return;
    this.noise({ dur: 0.06, gain: 0.16, filter: 'lowpass', freq: 1200, freqEnd: 300 });
    this.tone({ freq: 160, endFreq: 90, dur: 0.07, type: 'square', gain: 0.1 });
  }

  kill(): void {
    if (this.throttled('kill', 45)) return;
    this.noise({ dur: 0.12, gain: 0.2, filter: 'lowpass', freq: 900, freqEnd: 200 });
    this.tone({ freq: 240, endFreq: 60, dur: 0.14, type: 'triangle', gain: 0.2 });
  }

  pulse(): void {
    if (this.throttled('pulse', 90)) return;
    this.noise({ dur: 0.16, gain: 0.06, filter: 'bandpass', freq: 400, freqEnd: 1200, q: 2 });
    this.tone({ freq: 150, endFreq: 220, dur: 0.14, type: 'sine', gain: 0.06 });
  }

  dash(): void {
    this.noise({ dur: 0.14, gain: 0.14, filter: 'highpass', freq: 600, freqEnd: 2400 });
    this.tone({ freq: 300, endFreq: 520, dur: 0.1, type: 'sine', gain: 0.08 });
  }

  hurt(): void {
    if (this.throttled('hurt', 200)) return;
    this.tone({ freq: 130, endFreq: 60, dur: 0.22, type: 'square', gain: 0.2 });
    this.noise({ dur: 0.15, gain: 0.15, filter: 'lowpass', freq: 500 });
  }

  levelUp(): void {
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => this.tone({ freq: f, dur: 0.16, type: 'triangle', gain: 0.16, delay: i * 0.07 }));
  }

  zenBurst(): void {
    this.tone({ freq: 70, endFreq: 32, dur: 0.5, type: 'sine', gain: 0.4 });
    this.noise({ dur: 0.45, gain: 0.2, filter: 'bandpass', freq: 300, freqEnd: 3000, q: 1.4 });
    [523, 659, 784].forEach((f, i) => this.tone({ freq: f, dur: 0.4, type: 'sine', gain: 0.08, delay: 0.05 + i * 0.04 }));
  }

  crocRoar(): void {
    this.tone({ freq: 75, endFreq: 48, dur: 0.6, type: 'sawtooth', gain: 0.22 });
    this.tone({ freq: 52, endFreq: 38, dur: 0.65, type: 'square', gain: 0.14, delay: 0.05 });
    this.noise({ dur: 0.5, gain: 0.1, filter: 'lowpass', freq: 350, freqEnd: 120 });
  }

  crocLunge(): void {
    this.noise({ dur: 0.3, gain: 0.2, filter: 'highpass', freq: 400, freqEnd: 1800 });
  }

  bossDown(): void {
    this.tone({ freq: 90, endFreq: 30, dur: 0.9, type: 'sawtooth', gain: 0.3 });
    this.noise({ dur: 0.7, gain: 0.25, filter: 'lowpass', freq: 1200, freqEnd: 100 });
    [392, 523, 659, 784].forEach((f, i) => this.tone({ freq: f, dur: 0.3, type: 'triangle', gain: 0.12, delay: 0.25 + i * 0.09 }));
  }

  gameOver(): void {
    [330, 262, 196].forEach((f, i) => this.tone({ freq: f, dur: 0.4, type: 'triangle', gain: 0.16, delay: i * 0.25 }));
  }

  uiClick(): void {
    this.tone({ freq: 700, endFreq: 900, dur: 0.05, type: 'sine', gain: 0.1 });
  }

  buy(): void {
    this.tone({ freq: 880, dur: 0.08, type: 'sine', gain: 0.15 });
    this.tone({ freq: 1320, dur: 0.12, type: 'sine', gain: 0.15, delay: 0.07 });
  }

  error(): void {
    this.tone({ freq: 180, dur: 0.09, type: 'square', gain: 0.12 });
    this.tone({ freq: 140, dur: 0.12, type: 'square', gain: 0.12, delay: 0.09 });
  }

  waveStart(): void {
    this.tone({ freq: 196, dur: 0.3, type: 'triangle', gain: 0.16 });
    this.tone({ freq: 147, dur: 0.4, type: 'triangle', gain: 0.16, delay: 0.18 });
  }

  waveClear(): void {
    [392, 494, 587].forEach((f, i) => this.tone({ freq: f, dur: 0.18, type: 'sine', gain: 0.12, delay: i * 0.08 }));
  }
}
