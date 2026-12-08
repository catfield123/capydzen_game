import { LocalSaveAdapter } from './save';
import type { PlatformAdapter, SaveAdapter } from './types';

export class BrowserAdapter implements PlatformAdapter {
  readonly name = 'browser' as const;
  private hapticsEnabled = true;

  constructor(hapticsEnabled = true) {
    this.hapticsEnabled = hapticsEnabled;
  }

  setHapticsEnabled(v: boolean): void { this.hapticsEnabled = v; }

  async init(): Promise<void> { /* nothing to do */ }

  detectLang(): 'ru' | 'en' {
    const l = (navigator.language || 'en').toLowerCase();
    return l.startsWith('ru') || l.startsWith('uk') || l.startsWith('be') || l.startsWith('kk') ? 'ru' : 'en';
  }

  userName(): string | null { return null; }

  haptic(_style: string): void {
    // Some mobile browsers support the Vibration API — best-effort.
    if (!this.hapticsEnabled) return;
    try { navigator.vibrate?.(12); } catch { /* ignore */ }
  }

  hapticNotify(type: 'success' | 'error' | 'warning'): void {
    if (!this.hapticsEnabled) return;
    try {
      if (type === 'success') navigator.vibrate?.([15, 40, 15]);
      else if (type === 'error') navigator.vibrate?.([40, 30, 40]);
      else navigator.vibrate?.(25);
    } catch { /* ignore */ }
  }

  async share(text: string): Promise<boolean> {
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return true;
      }
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  addToHomeScreen(): void { /* browser: not applicable */ }

  isTelegram(): boolean { return false; }

  toggleFullscreen(): void {
    const d = document as any;
    if (!d.fullscreenElement) {
      const el = d.documentElement;
      try {
        const p = el.requestFullscreen?.({ navigationUI: 'hide' });
        p?.catch?.(() => el.webkitRequestFullscreen?.());
        if (!el.requestFullscreen) el.webkitRequestFullscreen?.();
      } catch { /* iOS Safari: unsupported, ignore */ }
    } else {
      try {
        d.exitFullscreen?.()?.catch?.(() => {});
      } catch { d.webkitExitFullscreen?.(); }
    }
  }

  isFullscreen(): boolean {
    return !!(document.fullscreenElement ?? (document as any).webkitFullscreenElement);
  }

  saveAdapter(): SaveAdapter { return new LocalSaveAdapter(); }

  applyTheme(): void { /* browser keeps its own palette */ }
}
