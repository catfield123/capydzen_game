import { CloudSaveAdapter } from './save';
import type { HapticStyle, PlatformAdapter, SaveAdapter } from './types';

/** Direct link to this mini app (bot + app name). Shared from inside TG. */
const TG_APP_LINK = 'https://t.me/capydzen_game_bot/game';

declare global {
  interface Window {
    Telegram?: any;
  }
}

/** True when the page was opened inside a Telegram webview. */
export function looksLikeTelegram(): boolean {
  if (window.Telegram?.WebApp) return true;
  const qs = location.search + location.hash;
  return /tgWebApp/i.test(qs) || /Telegram/i.test(navigator.userAgent);
}

/**
 * Inject telegram-web-app.js with a hard timeout. Resolves with the WebApp
 * object, or null if unavailable/offline — the game must never hang on it.
 */
export function loadTelegramSdk(timeoutMs = 2000): Promise<any> {
  return new Promise((resolve) => {
    if (window.Telegram?.WebApp) { resolve(window.Telegram.WebApp); return; }
    const done = (v: any) => { clearTimeout(timer); resolve(v ?? null); };
    const timer = setTimeout(() => done(null), timeoutMs);
    const s = document.createElement('script');
    s.src = 'https://telegram.org/js/telegram-web-app.js';
    s.onload = () => done(window.Telegram?.WebApp);
    s.onerror = () => done(null);
    document.head.appendChild(s);
  });
}

export class TelegramAdapter implements PlatformAdapter {
  readonly name = 'telegram' as const;
  private tg: any;
  private hapticsEnabled = true;
  private lang: 'ru' | 'en';

  constructor(tgWebApp: any, hapticsEnabled = true) {
    this.tg = tgWebApp;
    this.hapticsEnabled = hapticsEnabled;
    const code = String(tgWebApp?.initDataUnsafe?.user?.language_code ?? '').toLowerCase();
    this.lang = code.startsWith('ru') || code.startsWith('uk') || code.startsWith('be') || code.startsWith('kk') ? 'ru' : 'en';
  }

  async init(): Promise<void> {
    const tg = this.tg;
    try {
      tg.ready();
      tg.expand();
      tg.disableVerticalSwipes?.();
      // Games feel best in landscape fullscreen; ignore failures (compact windows etc).
      // lockOrientation REQUIRES the 'landscape' argument per Bot API docs and
      // Telegram only honors it in fullscreen on some clients, so: request
      // fullscreen first, then (re)try the lock both after the promise settles
      // and on fullscreenChanged.
      const lockLandscape = (): void => { try { tg.lockOrientation?.('landscape'); } catch { /* ignore */ } };
      try {
        const fs = tg.requestFullscreen?.({ immersive: true } as any);
        Promise.resolve(fs).then(lockLandscape).catch(() => {});
      } catch { /* ignore */ }
      lockLandscape();
      // If the lock really took effect, the viewport becomes landscape and the
      // virtual-rotation branch turns itself off on the next resize.
      tg.onEvent?.('fullscreenChanged', lockLandscape);

      // Theme sync — best effort, game has its own palette but honor accents.
      this.applyTheme();

      // Pause-friendly: when the app is deactivated we get an event (handled in main.ts).
      tg.onEvent?.('safeAreaChanged', () => this.applySafeArea());
      this.applySafeArea();
    } catch (e) {
      console.warn('[tg] init failed', e);
    }
  }

  private applySafeArea(): void {
    const insets = this.tg.safeAreaInset ?? this.tg.contentSafeAreaInset;
    if (!insets) return;
    const root = document.documentElement.style;
    // Guard against partially-populated inset objects: an "undefinedpx" var
    // makes any calc() using it invalid, zeroing the whole padding shorthand.
    const px = (v: unknown): string => {
      const n = Number(v);
      return `${Number.isFinite(n) ? Math.max(0, n) : 0}px`;
    };
    root.setProperty('--safe-top', px(insets.top));
    root.setProperty('--safe-bottom', px(insets.bottom));
    root.setProperty('--safe-left', px(insets.left));
    root.setProperty('--safe-right', px(insets.right));
  }

  detectLang(): 'ru' | 'en' { return this.lang; }

  userName(): string | null {
    const u = this.tg?.initDataUnsafe?.user;
    return u ? (u.first_name ?? null) : null;
  }

  setHapticsEnabled(v: boolean): void { this.hapticsEnabled = v; }

  haptic(style: HapticStyle): void {
    if (!this.hapticsEnabled) return;
    try { this.tg.HapticFeedback?.impactOccurred(style); } catch { /* ignore */ }
  }

  hapticNotify(type: 'success' | 'error' | 'warning'): void {
    if (!this.hapticsEnabled) return;
    try { this.tg.HapticFeedback?.notificationOccurred(type); } catch { /* ignore */ }
  }

  /**
   * Opens Telegram's native "send to chat" sheet with the result text and a
   * link back to the game pre-filled. openTelegramLink is the only reliable
   * way to post into a chat from a Mini App (there is no direct post API).
   */
  async share(text: string): Promise<boolean> {
    // Inside Telegram we share the mini-app's direct t.me link (rich card
    // with the app), not the GitHub Pages URL.
    const target = TG_APP_LINK || `${location.origin}${location.pathname}`;
    const url = encodeURIComponent(target);
    const link = `https://t.me/share/url?url=${url}&text=${encodeURIComponent(text)}`;
    try {
      if (this.tg.openTelegramLink) {
        this.tg.openTelegramLink(link);
        return true;
      }
      window.open(link, '_blank');
      return true;
    } catch {
      try {
        void navigator.clipboard?.writeText(text);
        return true;
      } catch {
        return false;
      }
    }
  }

  addToHomeScreen(): void {
    try { this.tg.addToHomeScreen?.(); } catch { /* ignore */ }
  }

  isTelegram(): boolean { return true; }

  /** Mini App is immersive by definition; re-request fullscreen + expand. */
  toggleFullscreen(): void {
    try {
      const fs = this.tg.requestFullscreen?.({ immersive: true });
      Promise.resolve(fs).then(() => { try { this.tg.lockOrientation?.('landscape'); } catch { /* ignore */ } }).catch(() => {});
    } catch { /* ignore */ }
    try { this.tg.expand?.(); } catch { /* ignore */ }
    try { this.tg.lockOrientation?.('landscape'); } catch { /* ignore */ }
  }

  isFullscreen(): boolean { return true; }

  saveAdapter(): SaveAdapter { return new CloudSaveAdapter(this.tg); }

  applyTheme(): void {
    try {
      const tp = this.tg.themeParams ?? {};
      const root = document.documentElement.style;
      if (tp.accent_text_color) root.setProperty('--accent', tp.accent_text_color);
      if (tp.button_color) root.setProperty('--accent2', tp.button_color);
      root.setProperty('--tg-color-scheme', this.tg.colorScheme === 'light' ? 'light' : 'dark');
      this.tg.setHeaderColor?.('#16281a');
      this.tg.setBackgroundColor?.('#16281a');
    } catch { /* ignore */ }
  }
}
