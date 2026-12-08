import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.addInitScript(() => { window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, initDataUnsafe:{user:{language_code:'ru'}} } }; });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => {
  const app = document.getElementById('app');
  const menu = document.querySelector('.menu-screen');
  return {
    bodyClass: document.body.className,
    appStyle: { w: app.style.width, h: app.style.height, t: app.style.transform },
    menuParent: menu ? menu.parentElement.id || menu.parentElement.className : 'none',
    uiRootParent: document.getElementById('ui-root')?.parentElement.id,
    appRect: (() => { const r = app.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })(),
  };
}));
await b.close();
