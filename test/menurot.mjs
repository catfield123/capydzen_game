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
// menu in portrait telegram (rotated): must fit on screen
const menuFit = await p.evaluate(() => {
  const m = document.querySelector('.menu-screen');
  const r = m.getBoundingClientRect();
  return { w: Math.round(r.width), h: Math.round(r.height), scrollable: m.scrollHeight > m.clientHeight };
});
console.log('menu-screen rect (logical 844x390 expected):', JSON.stringify(menuFit));
const bb = await p.evaluate(() => { const r = document.querySelector('[data-act="play"]').getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; });
await p.touchscreen.tap(bb.x, bb.y);
await p.waitForTimeout(800);
// pause menu modal fit
const modal = await p.evaluate(() => {
  window.__game.togglePause();
  const m = document.querySelector('.modal');
  if (!m) return null;
  const r = m.getBoundingClientRect();
  return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), scrolls: m.scrollHeight > m.clientHeight };
});
console.log('pause modal rect (viewport 390x844):', JSON.stringify(modal));
console.log('errors:', errs.length ? errs : 'none');
await p.screenshot({ path: 'shots/menurot.png' });
await b.close();
