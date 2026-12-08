import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.addInitScript(() => { window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, initDataUnsafe:{user:{language_code:'ru'}} } }; });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
const bb = await p.evaluate(() => { const r = document.querySelector('[data-act="play"]').getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; });
await p.touchscreen.tap(bb.x, bb.y);
await p.waitForTimeout(600);
// 1) tutorial shows on first run
console.log('tutorial visible:', await p.evaluate(() => !!document.querySelector('.hint-modal')));
for (let i = 0; i < 3; i++) {
  await p.evaluate(() => document.querySelector('[data-act="next"]')?.click());
  await p.waitForTimeout(250);
}
console.log('after cards, overlay gone:', await p.evaluate(() => !document.querySelector('.hint-modal')), 'hold:', await p.evaluate(() => window.__game.tutorialHold));
// 2) floating stick: base appears under the finger
await p.evaluate(() => {
  const el = document.elementFromPoint(300, 300);
  el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 3, pointerType: 'touch', clientX: 300, clientY: 300, bubbles: true, cancelable: true, isPrimary: true }));
});
const r2 = await p.evaluate(() => { const r = document.getElementById('joystick-base').getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; });
console.log('stick at touch (300,300):', JSON.stringify(r2), 'near:', Math.abs(r2[0] - 300) < 70 && Math.abs(r2[1] - 300) < 70);
// 3) direction: drag finger UP on screen -> move.x > 0 (screen up in CCW view)
await p.evaluate(() => {
  const el = document.elementFromPoint(300, 300);
  const o = { pointerId: 3, pointerType: 'touch', clientX: 300, clientY: 300, bubbles: true, cancelable: true, isPrimary: true };
  for (let i = 1; i <= 8; i++) el.dispatchEvent(new PointerEvent('pointermove', { ...o, clientY: 300 - i * 8 }));
});
await p.waitForTimeout(300);
console.log('drag up -> move:', await p.evaluate(() => ({ x: +window.__game.input.move.x.toFixed(2), y: +window.__game.input.move.y.toFixed(2) })));
await p.evaluate(() => window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 3, pointerType: 'touch', bubbles: true })));
// 4) enemy hint = blocking card with OK + freeze
await p.evaluate(() => window.__game.spawnEnemy('goose'));
await p.waitForTimeout(300);
console.log('enemy hint blocking:', await p.evaluate(() => !!document.querySelector('.hint-modal') && window.__game.hintHold));
// queue second type -> shows after OK
await p.evaluate(() => window.__game.hintQueue.push('enemy_wasp'));
await p.evaluate(() => document.querySelector('[data-act="hintok"]')?.click());
await p.waitForTimeout(200);
console.log('queued next shown:', await p.evaluate(() => document.querySelector('.hint-modal')?.textContent.includes('Оса') ?? false));
await p.evaluate(() => document.querySelector('[data-act="hintok"]')?.click());
await p.waitForTimeout(200);
console.log('unfrozen after OKs:', await p.evaluate(() => window.__game.hintHold === false));
// 5) reload -> no tutorial
await p.reload({ waitUntil: 'load' });
await p.waitForTimeout(1200);
const bb2 = await p.evaluate(() => { const r = document.querySelector('[data-act="play"]').getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; });
await p.touchscreen.tap(bb2.x, bb2.y);
await p.waitForTimeout(600);
console.log('second run tutorial:', await p.evaluate(() => !!document.querySelector('.hint-modal')), '(expect false)');
// 6) settings reset
await p.evaluate(() => { window.__game.ui.showSettings(); });
await p.waitForTimeout(200);
await p.evaluate(() => document.querySelector('[data-act="reset_hints"]')?.click());
await p.waitForTimeout(200);
console.log('seenHints after reset:', await p.evaluate(() => JSON.stringify(window.__game.save.seenHints)));
console.log('errors:', errs.length ? errs : 'none');
await b.close();