import { Game } from './Game';
import { BrowserAdapter } from './platform/browser';
import { TelegramAdapter, loadTelegramSdk, looksLikeTelegram } from './platform/telegram';
import { OrientationManager } from './platform/orientation';
import type { PlatformAdapter } from './platform/types';

async function main(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

  // Start the virtual-landscape rotation BEFORE awaiting the Telegram SDK:
  // the loading screen and the first paint must already be horizontal.
  const looksTg = looksLikeTelegram();
  const orientation = new OrientationManager(looksTg);

  // Platform detection: load the WebApp SDK only if we look like Telegram.
  // It has a timeout — an unreachable CDN must never block the game boot.
  let platform: PlatformAdapter = new BrowserAdapter();
  let tg: any = null;
  if (looksTg) {
    tg = await loadTelegramSdk(2500);
    if (tg && typeof tg.ready === 'function') {
      platform = new TelegramAdapter(tg);
    }
  }
  const isTelegram = platform.isTelegram();
  orientation.setTelegram(isTelegram);
  await platform.init();

  const game = new Game(canvas, platform, orientation);
  await game.boot();
  (window as any).__game = game; // debug handle

  // Hide loading screen.
  const loading = document.getElementById('loading-screen');
  if (loading) {
    loading.classList.add('fade');
    setTimeout(() => loading.remove(), 600);
  }

  // Prevent long-press context menus (mobile juice!).
  window.addEventListener('contextmenu', (e) => e.preventDefault());

  // Telegram: pause when the app is deactivated (user switched chats).
  if (isTelegram) {
    tg.onEvent?.('deactivated', () => {
      if (game.state === 'playing') game.togglePause();
    });
    tg.onEvent?.('fullscreenChanged', () => game.resize());
  }
}

main().catch((err) => {
  console.error('Boot failed:', err);
  const el = document.getElementById('loading-text');
  if (el) el.textContent = String(err);
});
