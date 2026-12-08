import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.addInitScript(() => {
  window.Telegram = { WebApp: {
    ready() {}, expand() {}, onEvent() {}, lockOrientation() {},
    requestFullscreen() { return { catch() {} }; },
    initDataUnsafe: { user: { language_code: 'ru' } },
  } };
});
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);

const st = await p.evaluate(() => ({
  rotated: document.body.classList.contains('rotated'),
  overlay: getComputedStyle(document.getElementById('rotate-overlay')).display,
  canvas: (() => { const c = document.getElementById('game-canvas'); return { w: c.width, h: c.height, cssW: c.style.width || 'auto' }; })(),
  platform: window.__game.platform.name,
}));
console.log('portrait telegram ->', JSON.stringify(st));

// play
const bb = await p.evaluate(() => {
  const b = document.querySelector('[data-act="play"]');
  const r = b.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
});
await p.touchscreen.tap(bb.x, bb.y);
await p.waitForTimeout(1000);
console.log('state:', await p.evaluate(() => window.__game.state));

// joystick drag: finger down on screen => game +x
const before = await p.evaluate(() => ({ x: window.__game.capybara.pos.x, z: window.__game.capybara.pos.z }));
await p.evaluate(() => {
  const el = document.elementFromPoint(200, 600);
  const opts = { pointerId: 7, pointerType: 'touch', clientX: 200, clientY: 600, bubbles: true, cancelable: true, isPrimary: true };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  for (let i = 1; i <= 10; i++) el.dispatchEvent(new PointerEvent('pointermove', { ...opts, clientY: 600 + i * 8 }));
});
await p.waitForTimeout(1200);
const move = await p.evaluate(() => ({ x: +window.__game.input.move.x.toFixed(2), y: +window.__game.input.move.y.toFixed(2) }));
const after = await p.evaluate(() => ({ x: window.__game.capybara.pos.x, z: window.__game.capybara.pos.z }));
console.log('drag down on screen -> move vec:', JSON.stringify(move), '(expect x>0, y~0)');
console.log('capy moved:', (after.x - before.x).toFixed(2), 'x,', (after.z - before.z).toFixed(2), 'z');

// dash button tap (screen coords from transformed rect)
const db = await p.evaluate(() => { const r = document.getElementById('dash-btn').getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2, vis: !document.getElementById('dash-btn').classList.contains('hidden') }; });
console.log('dash btn:', JSON.stringify(db));
await p.touchscreen.tap(db.x, db.y);
await p.waitForTimeout(300);
console.log('dash triggered:', await p.evaluate(() => window.__game.capybara.dashing || window.__game.capybara.dashCdTimer > 0));
await p.screenshot({ path: 'shots/vland.png' });
console.log('errors:', errs.length ? errs : 'none');
await b.close();
