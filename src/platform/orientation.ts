/**
 * Landscape orientation controller.
 *
 * Telegram Mini Apps are portrait-locked on most clients. When the viewport is
 * portrait inside Telegram we render the whole app in a logical landscape box
 * and CSS-rotate it into the portrait viewport ("virtual landscape").
 *
 * The rotation direction must follow the physical side the phone is held on:
 *   - phone's top edge points LEFT  -> content rotated +90°  (CSS rotate(90deg))
 *   - phone's top edge points RIGHT -> content rotated -90°  (CSS rotate(-90deg))
 * The side is detected from DeviceOrientation gamma (see onDeviceOrientation),
 * with the legacy -90° direction as the initial default. Input maps pointer
 * coordinates through the inverse of the actual CSS transform, so it follows
 * either direction automatically.
 *
 * In real landscape (viewport already wider than tall) no CSS rotation is
 * applied — the OS / Telegram rotates the viewport itself.
 */

export type LandscapeSide = 'left' | 'right';

export interface LogicalSize {
  width: number;
  height: number;
}

/** Height below which the menu switches to its compact two-column layout. */
export const COMPACT_LANDSCAPE_MAX_HEIGHT = 520;

export class OrientationManager {
  private isTelegram: boolean;
  private _rotated = false;
  private _side: LandscapeSide = 'right';
  private _compact = false;

  private listeners: Array<() => void> = [];
  private sideCandidate: LandscapeSide | null = null;
  private sideCandidateSince = 0;
  private permissionRequested = false;

  constructor(isTelegram: boolean) {
    this.isTelegram = isTelegram;
    this.bind();
    this.sync();
  }

  get rotated(): boolean { return this._rotated; }
  get side(): LandscapeSide { return this._side; }
  /** CSS rotation angle applied to #app in virtual landscape: +90 or -90. */
  get angle(): 90 | -90 { return this._side === 'left' ? 90 : -90; }
  get compact(): boolean { return this._compact; }

  /** Logical (visible, unrotated) viewport size. */
  logicalSize(): LogicalSize {
    if (this._rotated) {
      return { width: window.innerHeight, height: window.innerWidth };
    }
    return { width: window.innerWidth, height: window.innerHeight };
  }

  onChange(fn: () => void): void {
    this.listeners.push(fn);
  }

  /** Update Telegram mode after async platform detection (e.g. SDK failed). */
  setTelegram(v: boolean): void {
    if (v === this.isTelegram) return;
    this.isTelegram = v;
    this.sync();
  }

  /** Recompute rotation/compact state and apply DOM geometry. */
  sync = (): void => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const portrait = vh > vw;
    const rotated = this.isTelegram && portrait;
    const logicalW = rotated ? vh : vw;
    const logicalH = rotated ? vw : vh;
    const compact = logicalW > logicalH && logicalH <= COMPACT_LANDSCAPE_MAX_HEIGHT;

    const changed = rotated !== this._rotated || compact !== this._compact;
    this._rotated = rotated;
    this._compact = compact;

    document.body.classList.toggle('rotated', rotated);
    document.body.classList.toggle('landscape-compact', compact);
    this.applyGeometry();

    if (changed) this.emit();
  };

  /** Exact-px rotation geometry (see docs/ARCHITECTURE.md). */
  private applyGeometry(): void {
    const app = document.getElementById('app');
    if (!app) return;
    const ui = document.getElementById('ui-root');
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (this._rotated) {
      // Logical landscape box is vh wide and vw tall.
      app.style.width = `${vh}px`;
      app.style.height = `${vw}px`;
      app.style.transformOrigin = '0 0';
      if (this._side === 'left') {
        // rotate(90deg): (x,y) -> (vw - y, x)
        app.style.transform = `translate(${vw}px, 0px) rotate(90deg)`;
      } else {
        // rotate(-90deg): (x,y) -> (y, vh - x)
        app.style.transform = `translate(0px, ${vh}px) rotate(-90deg)`;
      }
      if (ui) {
        ui.style.width = `${vh}px`;
        ui.style.height = `${vw}px`;
      }
    } else {
      app.style.width = '';
      app.style.height = '';
      app.style.transform = '';
      app.style.transformOrigin = '';
      if (ui) {
        ui.style.width = '';
        ui.style.height = '';
      }
    }
  }

  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  private bind(): void {
    window.addEventListener('resize', this.sync);
    window.addEventListener('orientationchange', this.sync);
    try {
      (screen.orientation as any)?.addEventListener?.('change', this.sync);
    } catch { /* unsupported */ }

    window.addEventListener('deviceorientation', this.onDeviceOrientation as EventListener, { passive: true });
    // Chrome/Android can deliver the absolute variant instead; harmless elsewhere.
    window.addEventListener('deviceorientationabsolute' as any, this.onDeviceOrientation as EventListener, { passive: true });

    // iOS 13+ gates motion sensors behind a user-gesture permission prompt.
    // Best-effort: ask on the first touch inside Telegram only.
    window.addEventListener('pointerdown', this.requestSensorPermission, { capture: true, passive: true });
    window.addEventListener('touchstart', this.requestSensorPermission, { capture: true, passive: true });
  }

  private requestSensorPermission = (): void => {
    if (!this.isTelegram || this.permissionRequested) return;
    this.permissionRequested = true;
    const DOE = (window as any).DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') {
      try {
        Promise.resolve(DOE.requestPermission())
          .then((res: string) => { if (res === 'granted') this.resetSensorState(); })
          .catch(() => { /* denied / unsupported */ });
      } catch { /* ignore */ }
    }
  };

  private resetSensorState(): void {
    this.sideCandidate = null;
    this.sideCandidateSince = 0;
  }

  /**
   * DeviceOrientation frame (W3C):
   *   phone upright, top edge LEFT  (CCW from portrait) -> gamma ≈ -90
   *   phone upright, top edge RIGHT (CW  from portrait) -> gamma ≈ +90
   *   phone portrait / flat                             -> gamma ≈ 0
   * We only react when the phone is clearly held sideways, and require the
   * new side to be stable for a short moment before flipping the UI.
   */
  private onDeviceOrientation = (e: DeviceOrientationEvent): void => {
    if (!this.isTelegram) return;
    const gamma = e.gamma;
    if (gamma == null || !Number.isFinite(gamma)) return;
    if (Math.abs(gamma) < 40) {
      this.resetSensorState();
      return;
    }
    const side: LandscapeSide = gamma < 0 ? 'left' : 'right';
    if (side === this._side) {
      this.resetSensorState();
      return;
    }
    const now = performance.now();
    if (this.sideCandidate !== side) {
      this.sideCandidate = side;
      this.sideCandidateSince = now;
      return;
    }
    if (now - this.sideCandidateSince < 120) return;
    this.resetSensorState();
    this._side = side;
    if (this._rotated) {
      this.applyGeometry();
      this.emit();
    }
  };
}
