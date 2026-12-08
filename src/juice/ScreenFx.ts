/**
 * Full-screen flashes & vignette (damage feedback, zen burst whiteout).
 */
export class ScreenFx {
  private layer: HTMLElement;
  private flashEl: HTMLDivElement;
  private vignetteEl: HTMLDivElement;
  private vignetteTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.layer = document.getElementById('fx-layer') as HTMLElement;
    this.flashEl = document.createElement('div');
    this.flashEl.className = 'fx-flash';
    this.flashEl.style.background = '#fff';
    this.layer.appendChild(this.flashEl);
    this.vignetteEl = document.createElement('div');
    this.vignetteEl.className = 'fx-vignette';
    this.layer.appendChild(this.vignetteEl);
  }

  flash(color = '#ffffff', opacity = 0.55, duration = 220): void {
    this.flashEl.style.background = color;
    this.flashEl.style.transition = 'none';
    this.flashEl.style.opacity = String(opacity);
    // Next frame: fade out.
    requestAnimationFrame(() => {
      this.flashEl.style.transition = `opacity ${duration}ms ease-out`;
      this.flashEl.style.opacity = '0';
    });
  }

  damageVignette(strength = 1): void {
    this.vignetteEl.style.opacity = String(Math.min(1, strength));
    if (this.vignetteTimeout) clearTimeout(this.vignetteTimeout);
    this.vignetteTimeout = setTimeout(() => {
      this.vignetteEl.style.opacity = '0';
    }, 140);
  }

  clear(): void {
    this.flashEl.style.opacity = '0';
    this.vignetteEl.style.opacity = '0';
  }
}
