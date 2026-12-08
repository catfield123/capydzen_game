/**
 * Global time control: hit-stop (freeze frames) and slow-motion.
 * This is the backbone of game "juice" — impacts get weight.
 */
export class TimeControl {
  /** Current scale applied to simulation dt (0 = frozen). */
  scale = 1;
  private freezeTimer = 0;
  private slowMoScale = 1;
  private slowMoTimer = 0;
  private recoverRate = 14; // how fast time returns to normal

  /** Freeze simulation for `dur` seconds (real time). E.g. on kill/impact. */
  hitStop(dur: number): void {
    this.freezeTimer = Math.max(this.freezeTimer, dur);
  }

  /** Slow motion for `dur` seconds at given scale. E.g. death, boss kill. */
  slowMo(scale: number, dur: number): void {
    this.slowMoScale = scale;
    this.slowMoTimer = Math.max(this.slowMoTimer, dur);
  }

  /**
   * Advance real-time timers and return the SCALED DELTA IN SECONDS for this
   * frame (rawDt * scale). Must never return the bare scale — callers use the
   * result as "seconds to simulate".
   */
  update(rawDt: number): number {
    if (this.freezeTimer > 0) {
      this.freezeTimer -= rawDt;
      this.scale = 0;
      return 0;
    }
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= rawDt;
      this.scale += (this.slowMoScale - this.scale) * Math.min(1, rawDt * 20);
      return rawDt * this.scale;
    }
    // Ease back to 1.
    this.scale += (1 - this.scale) * Math.min(1, rawDt * this.recoverRate);
    if (Math.abs(this.scale - 1) < 0.005) this.scale = 1;
    return rawDt * this.scale;
  }

  reset(): void {
    this.scale = 1;
    this.freezeTimer = 0;
    this.slowMoTimer = 0;
  }
}
