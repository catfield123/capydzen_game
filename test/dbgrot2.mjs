import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.addInitScript(() => { window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, initDataUnsafe:{user:{language_code:'ru'}} } }; });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
const bb = await p.evaluate(() => { const r = document.querySelector('[data-act="play"]').getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; });
await p.touchscreen.tap(bb.x, bb.y);
await p.waitForTimeout(600);
console.log(await p.evaluate(() => {
  window.__game.togglePause();
  const m = document.querySelector('.modal');
  const r = m.getBoundingClientRect();
  const chain = [];
  let el = m;
  while (el && el !== document.documentElement) {
    const cs = getComputedStyle(el);
    chain.push({ tag: el.id || el.className.toString().slice(0, 20), pos: cs.position, tr: cs.transform !== 'none' });
    el = el.parentElement;
  }
  return { offset: [m.offsetWidth, m.offsetHeight], rect: [Math.round(r.width), Math.round(r.height)], chain };
}));
await b.close();
