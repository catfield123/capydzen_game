import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 392, height: 852 }, hasTouch: true });
await ctx.addInitScript(() => {
  window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, safeAreaInset:{top:50}, initDataUnsafe:{user:{language_code:'ru'}} } };
});
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
const m = await p.evaluate(() => {
  const el = document.querySelector('.menu-screen');
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  return { rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
    padR: cs.paddingRight, scrollH: el.scrollHeight, clientH: el.clientHeight,
    fits: el.scrollHeight <= el.clientHeight + 2,
    rotated: document.body.classList.contains('rotated') };
});
console.log(m);
console.log('errors:', errs.length ? errs : 'none');
await b.close();
