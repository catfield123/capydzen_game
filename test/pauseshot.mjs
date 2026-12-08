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
await p.waitForTimeout(400);
for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('[data-act="next"]')?.click()); await p.waitForTimeout(200); }
await p.waitForTimeout(800);
await p.screenshot({ path: 'shots/pause-left.png' });
console.log('shot done');
await b.close();