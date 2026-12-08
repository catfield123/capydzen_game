import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.addInitScript(() => { window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, initDataUnsafe:{user:{language_code:'ru'}} } }; });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
await p.evaluate(() => { document.querySelector('[data-act="play"]').click(); });
await p.waitForTimeout(300);
for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('[data-act="next"]')?.click()); await p.waitForTimeout(120); }
await p.evaluate(() => {
  const el = document.elementFromPoint(300, 300);
  el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 3, pointerType: 'touch', clientX: 300, clientY: 300, bubbles: true, cancelable: true, isPrimary: true }));
});
console.log(await p.evaluate(() => {
  const app = document.getElementById('app');
  const base = document.getElementById('joystick-base');
  const cs = getComputedStyle(app);
  const r = base.getBoundingClientRect();
  return {
    appTransform: cs.transform, appOrigin: cs.transformOrigin,
    appRect: (q => [q.x, q.y, q.width, q.height])(app.getBoundingClientRect()),
    baseInline: [base.style.left, base.style.top],
    baseTransform: getComputedStyle(base).transform,
    baseRectCenter: [r.x + r.width / 2, r.y + r.height / 2],
    rotated: window.__game.input.rotated,
  };
}));
await b.close();
