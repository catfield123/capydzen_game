import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true});
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);

// dash button visible on coarse pointer?
const dashVisible = await p.evaluate(() => !document.getElementById('dash-btn').classList.contains('hidden'));
console.log('dash btn visible:', dashVisible);

await p.tap('[data-act="play"]');
await p.waitForTimeout(1000);

// 1) joystick: touch-drag on the left half
const before = await p.evaluate(() => ({ x: window.__game.capybara.pos.x, z: window.__game.capybara.pos.z }));
await p.touchscreen.tap(100, 500); // ensure touch UI enabled
await p.waitForTimeout(300);
// simulate drag via pointer events (touchscreen.tap is instant)
await p.evaluate(() => {
  const el = document.elementFromPoint(100, 500);
  const opts = { pointerId: 7, pointerType: 'touch', clientX: 100, clientY: 500, bubbles: true, cancelable: true, isPrimary: true };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  for (let i = 1; i <= 10; i++) {
    el.dispatchEvent(new PointerEvent('pointermove', { ...opts, clientX: 100, clientY: 500 - i * 8 }));
  }
});
await p.waitForTimeout(1500);
const joy = await p.evaluate(() => ({
  visible: !document.getElementById('joystick-base').classList.contains('hidden'),
  move: { x: +window.__game.input.move.x.toFixed(2), y: +window.__game.input.move.y.toFixed(2) },
}));
const after = await p.evaluate(() => ({ x: window.__game.capybara.pos.x, z: window.__game.capybara.pos.z }));
console.log('joystick visible:', joy.visible, 'move vec:', JSON.stringify(joy.move));
console.log('moved:', Math.hypot(after.x - before.x, after.z - before.z).toFixed(2), 'units');

// 2) dash button tap
await p.evaluate(() => {
  const el = document.elementFromPoint(390 - 62, 844 - 66);
  console.log('element at dash pos:', el && el.id);
  el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 9, pointerType: 'touch', bubbles: true, cancelable: true }));
  el.dispatchEvent(new PointerEvent('pointerup', { pointerId: 9, pointerType: 'touch', bubbles: true, cancelable: true }));
});
await p.waitForTimeout(400);
const dashed = await p.evaluate(() => window.__game.capybara.dashing || window.__game.capybara.dashCdTimer > 0);
console.log('dash triggered:', dashed);

// 3) hit-test: what element receives a tap at screen center (should be canvas, not .hud)
const hit = await p.evaluate(() => {
  const el = document.elementFromPoint(195, 400);
  return el ? (el.id || el.className || el.tagName) : 'none';
});
console.log('element at center:', hit);
console.log('errors:', errs.length ? errs : 'none');
await b.close();
