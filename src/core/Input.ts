import * as THREE from 'three';

/**
 * Unified input: WASD/arrows + mouse-click dash on desktop,
 * floating virtual joystick + dash button on touch devices.
 */
export class Input {
  move = new THREE.Vector2(0, 0); // normalized -1..1 (x right, y down on screen = +z world)
  dashQueued = false;
  skillQueued = false;
  pauseQueued = false;
  confirmQueued = false;

  private keys = new Set<string>();
  private touchActive = false;
  private touchVec = new THREE.Vector2(0, 0);
  private joyBase = { x: 0, y: 0 };
  private joyId: number | null = null;
  private el: HTMLElement;
  private joystickBase: HTMLElement;
  private joystickKnob: HTMLElement;
  private dashBtn: HTMLElement;
  private skillBtn: HTMLElement | null;
  private dashHeld = false;

  constructor() {
    this.el = document.getElementById('joystick-layer') as HTMLElement;
    this.joystickBase = document.getElementById('joystick-base') as HTMLElement;
    this.joystickKnob = document.getElementById('joystick-knob') as HTMLElement;
    this.dashBtn = document.getElementById('dash-btn') as HTMLElement;
    this.skillBtn = document.getElementById('skill-btn');

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', () => this.keys.clear());

    // Joystick lives on the whole screen except UI (UI has higher z-index & pointer-events).
    window.addEventListener('pointerdown', this.onPointerDown, { passive: false });
    window.addEventListener('pointermove', this.onPointerMove, { passive: false });
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerUp);

    this.dashBtn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.dashQueued = true;
      this.dashHeld = true;
      this.dashBtn.classList.add('pressed');
    });
    const release = () => { this.dashHeld = false; this.dashBtn.classList.remove('pressed'); };
    this.dashBtn.addEventListener('pointerup', release);
    this.dashBtn.addEventListener('pointercancel', release);

    if (this.skillBtn) {
      const sb = this.skillBtn;
      sb.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        this.skillQueued = true;
        sb.classList.add('pressed');
      });
      const sRelease = () => { sb.classList.remove('pressed'); };
      sb.addEventListener('pointerup', sRelease);
      sb.addEventListener('pointercancel', sRelease);
    }

    // Show touch controls after first touch.
    window.addEventListener('touchstart', () => this.enableTouchUI(), { once: true, passive: true });
    if (window.matchMedia?.('(pointer: coarse)').matches) this.enableTouchUI();
  }

  private enableTouchUI(): void {
    this.touchActive = true;
    this.dashBtn.classList.remove('hidden');
    // Skill button visibility is owned by Game (setSkillIcon); only un-hide
    // the container here when a skill has been chosen.
    const sb = this.skillBtn;
    if (sb && !sb.classList.contains('no-skill')) sb.classList.remove('hidden');
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.repeat) return;
    this.keys.add(e.code);
    if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      this.dashQueued = true;
      e.preventDefault();
    }
    if (e.code === 'KeyE') this.skillQueued = true;
    if (e.code === 'Escape' || e.code === 'KeyP') this.pauseQueued = true;
    if (e.code === 'Enter') this.confirmQueued = true;
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  /** True when #app is CSS-rotated 90° (Telegram portrait virtual landscape). */
  rotated = false;
  /** Extra quarter-turns applied to the stick vector (settings dial, 0..3). */
  stickRot = 0;

  private invMatrix: DOMMatrix | null = null;
  private invMatrixTime = 0;

  /** Refresh the inverse of the ACTUAL CSS transform applied to #app.
   *  Self-calibrating: whatever rotation the device really applies, the
   *  touch->local mapping follows it (no hardcoded axis-swap guessing). */
  private refreshInvMatrix(): void {
    const now = performance.now();
    if (this.invMatrix && now - this.invMatrixTime < 500) return;
    this.invMatrixTime = now;
    const el = document.getElementById('app');
    if (!el || typeof DOMMatrix === 'undefined') return;
    const t = getComputedStyle(el).transform;
    try {
      const m = new DOMMatrix(t && t !== 'none' ? t : undefined);
      this.invMatrix = m.inverse();
    } catch { this.invMatrix = null; }
  }

  /** Drop cached inverse matrix (call when #app's CSS transform changes). */
  invalidateTransform(): void {
    this.invMatrix = null;
    this.invMatrixTime = 0;
  }

  /** Screen coords -> #app local coords under the transform actually applied. */
  private mapPointer(e: PointerEvent): { x: number; y: number } {
    this.refreshInvMatrix();
    if (this.invMatrix) {
      const p = this.invMatrix.transformPoint(new DOMPoint(e.clientX, e.clientY));
      return { x: p.x, y: p.y };
    }
    if (!this.rotated) return { x: e.clientX, y: e.clientY };
    return { x: window.innerHeight - e.clientY, y: e.clientX };
  }

  /** Rotate a vector by stickRot quarter turns (dial escape hatch). */
  private applyStickRot(x: number, y: number): [number, number] {
    switch (this.stickRot % 4) {
      case 1: return [-y, x];
      case 2: return [-x, -y];
      case 3: return [y, -x];
      default: return [x, y];
    }
  }

  private onPointerDown = (e: PointerEvent): void => {
    const target = e.target as HTMLElement;
    // Ignore presses on UI elements & buttons.
    if (target.closest('button, .panel, .modal, .screen-overlay, .menu-screen, #ui-root .hud')) return;
    if (target.closest('#dash-btn') || target.closest('#skill-btn')) return;

    if (e.pointerType === 'touch') {
      if (this.joyId !== null) return; // only one joystick
      // Fixed gamepad-style stick: vector comes from the touch DELTA only,
      // so viewport-size math can never offset or skew it.
      const p = this.mapPointer(e);
      this.joyId = e.pointerId;
      this.joyBase = { x: p.x, y: p.y };
      // Floating stick: base appears exactly under the finger.
      this.joystickBase.classList.remove('hidden');
      this.joystickBase.style.left = `${p.x}px`;
      this.joystickBase.style.top = `${p.y}px`;
      this.updateKnob(0, 0);
      e.preventDefault();
    } else if (e.pointerType === 'mouse' && e.button === 0) {
      // Mouse click = dash (nice for trackpad users).
      this.dashQueued = true;
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (e.pointerId !== this.joyId) return;
    const p = this.mapPointer(e);
    const dx = p.x - this.joyBase.x;
    const dy = p.y - this.joyBase.y; // delta: any constant offset cancels out
    const max = 56;
    const len = Math.hypot(dx, dy);
    const clamped = Math.min(len, max);
    const nx = len > 0.001 ? (dx / len) * clamped : 0;
    const ny = len > 0.001 ? (dy / len) * clamped : 0;
    this.updateKnob(nx, ny);
    const dead = 8;
    if (len > dead) {
      const scale = (clamped - dead) / (max - dead);
      const [ux, uy] = this.applyStickRot(dx / len, dy / len);
      this.touchVec.set(ux * scale, uy * scale);
    } else {
      this.touchVec.set(0, 0);
    }
    e.preventDefault();
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (e.pointerId !== this.joyId) return;
    this.joyId = null;
    this.touchVec.set(0, 0);
    this.joystickBase.classList.add('hidden');
    this.updateKnob(0, 0);
  };

  private updateKnob(x: number, y: number): void {
    this.joystickKnob.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  }

  /** Recompute final move vector. Call once per frame. */
  update(): void {
    let x = 0, y = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (x !== 0 || y !== 0) {
      const l = Math.hypot(x, y);
      this.move.set(x / l, y / l);
    } else if (this.touchActive || this.touchVec.lengthSq() > 0) {
      this.move.copy(this.touchVec);
    } else {
      this.move.set(0, 0);
    }
  }

  consumeDash(): boolean {
    const d = this.dashQueued;
    this.dashQueued = false;
    return d;
  }

  consumeSkill(): boolean {
    const s = this.skillQueued;
    this.skillQueued = false;
    return s;
  }

  /** Show/hide the skill button + its emoji. 'no-skill' keeps it hidden until a skill is picked. */
  setSkillIcon(icon: string | null): void {
    if (!this.skillBtn) return;
    if (icon) {
      this.skillBtn.textContent = icon;
      this.skillBtn.classList.remove('no-skill');
      if (this.touchActive) this.skillBtn.classList.remove('hidden');
    } else {
      this.skillBtn.textContent = '';
      this.skillBtn.classList.add('no-skill', 'hidden');
    }
  }

  setSkillCooldown(fraction: number): void {
    if (!this.skillBtn) return;
    const f = Math.round(fraction * 40) / 40;
    if (f === this.skillCdWritten) return;
    this.skillCdWritten = f;
    this.skillBtn.classList.toggle('cooldown', f > 0);
    if (f > 0) {
      this.skillBtn.style.background = `conic-gradient(rgba(126,200,255,0.45) ${f * 360}deg, rgba(255,255,255,0.10) 0deg)`;
    } else {
      this.skillBtn.style.background = '';
    }
  }

  private skillCdWritten = -1;

  consumePause(): boolean {
    const p = this.pauseQueued;
    this.pauseQueued = false;
    return p;
  }

  consumeConfirm(): boolean {
    const c = this.confirmQueued;
    this.confirmQueued = false;
    return c;
  }

  setDashCooldown(fraction: number): void {
    // Throttled: rewriting conic-gradient every frame forces a paint.
    const f = Math.round(fraction * 40) / 40;
    if (f === this.dashCdWritten) return;
    this.dashCdWritten = f;
    this.dashBtn.classList.toggle('cooldown', f > 0);
    if (f > 0) {
      this.dashBtn.style.background = `conic-gradient(rgba(255,179,71,0.45) ${f * 360}deg, rgba(255,255,255,0.10) 0deg)`;
    } else {
      this.dashBtn.style.background = '';
    }
  }

  private dashCdWritten = -1;

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
  }
}
