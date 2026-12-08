/**
 * Generative layered music: a chill pentatonic pluck+bass bed that morphs
 * into a driving beat as wave intensity rises. Fully synthesized, no assets.
 */
export class Music {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private delaySend: DelayNode | null = null;
  private intensity = 0;          // 0 = chill, 1 = full chaos
  private targetIntensity = 0;
  private nextBeatTime = 0;
  private beatIndex = 0;
  private scheduled: { osc?: OscillatorNode; src?: AudioBufferSourceNode }[] = [];
  enabled = true;
  private noiseBuf: AudioBuffer | null = null;

  /** C major pentatonic across two octaves. */
  private static SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 784.0];
  private static BASS = [65.41, 65.41, 49.0, 55.0]; // C C G A

  /**
   * Reuses the SFX AudioContext when possible: some webviews (Telegram
   * Desktop) only allow one working context — creating a second one here
   * used to fail silently and kill all music.
   */
  init(sharedCtx: AudioContext | null, sharedNoise: AudioBuffer | null): void {
    try {
      if (this.ctx) { this.noiseBuf = sharedNoise; return; }
      this.ctx = sharedCtx ?? new (window.AudioContext ?? (window as any).webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.34 : 0;
      this.master.connect(this.ctx.destination);
      // Shared echo for plucks — adds depth.
      const delay = this.ctx.createDelay(0.6);
      delay.delayTime.value = 0.28;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.25;
      const wet = this.ctx.createGain();
      wet.gain.value = 0.3;
      delay.connect(fb).connect(delay);
      delay.connect(wet).connect(this.ctx.destination);
      this.delaySend = delay;
      this.noiseBuf = sharedNoise;
      this.nextBeatTime = this.ctx.currentTime + 0.1;
    } catch {
      this.ctx = null;
    }
  }

  setEnabled(v: boolean): void {
    this.enabled = v;
    if (this.master) this.master.gain.value = v ? 0.34 : 0;
  }

  /** The music context is separate from SFX — it needs its own resume. */
  resume(): void {
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  /** 0..1 — crossfades chill <-> chaos layers. */
  setIntensity(v: number): void {
    this.targetIntensity = Math.max(0, Math.min(1, v));
  }

  private pluck(freq: number, time: number, gain: number, type: OscillatorType = 'triangle'): void {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq * (1 + (Math.random() - 0.5) * 0.004);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(gain, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.42);
    osc.connect(g);
    g.connect(this.master);
    if (this.delaySend) g.connect(this.delaySend);
    osc.start(time);
    osc.stop(time + 0.5);
  }

  private kick(time: number): void {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.12);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.5, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    osc.connect(g).connect(this.master);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  private hat(time: number, gain: number): void {
    if (!this.ctx || !this.master || !this.noiseBuf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 6000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
    src.connect(f).connect(g).connect(this.master);
    src.start(time);
    src.stop(time + 0.06);
  }

  /** Call every frame; schedules audio slightly ahead of time. */
  update(): void {
    if (!this.ctx || !this.master || !this.enabled) return;
    if (this.ctx.state === 'suspended') return;
    this.intensity += (this.targetIntensity - this.intensity) * 0.02;

    const beatDur = 0.5 - this.intensity * 0.16; // 0.5s -> 0.34s
    const lookahead = this.ctx.currentTime + 0.15;

    while (this.nextBeatTime < lookahead) {
      const t = this.nextBeatTime;
      const i = this.beatIndex;
      const bar = Math.floor(i / 8) % 4;

      // Bass on beat 0 & 4 of each bar.
      if (i % 4 === 0) {
        this.pluck(Music.BASS[bar], t, 0.22 + this.intensity * 0.1, 'sine');
      }
      // Chaos: driving bass ostinato + kick.
      if (this.intensity > 0.25) {
        if (i % 2 === 0) this.kick(t);
        if (this.intensity > 0.5 && i % 4 === 2) {
          this.pluck(Music.BASS[bar] * 2, t, 0.1 * this.intensity, 'square');
        }
      }
      // Hats on chaos.
      if (this.intensity > 0.4) {
        this.hat(t, 0.05 * this.intensity);
        this.hat(t + beatDur / 2, 0.035 * this.intensity);
      }
      // Melody plucks: sparser when chill, busier when intense.
      const chance = 0.3 + this.intensity * 0.4;
      if (Math.random() < chance) {
        const oct = Math.random() < 0.3 ? 2 : 1;
        const note = Music.SCALE[Math.floor(Math.random() * Music.SCALE.length)] * oct;
        this.pluck(note, t + (Math.random() < 0.3 ? beatDur / 2 : 0), 0.09 + this.intensity * 0.05);
      }

      this.beatIndex++;
      this.nextBeatTime += beatDur;
    }
  }

  stop(): void {
    this.beatIndex = 0;
    if (this.ctx) this.nextBeatTime = this.ctx.currentTime + 0.1;
  }
}
