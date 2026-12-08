import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 392, height: 852 }, hasTouch: true });
await ctx.addInitScript(() => {
  window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, safeAreaInset:{top:50}, initDataUnsafe:{user:{language_code:'ru'}} } };
});
const p = await ctx.newPage();
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/menurot2.png' });
await b.close();
