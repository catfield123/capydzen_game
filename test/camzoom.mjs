import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
// phone landscape
const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
await p.tap('[data-act="play"]');
await p.waitForTimeout(2500);
await p.screenshot({ path: 'shots/cam-phone.png' });
console.log('errors:', errs.length ? errs : 'none');
await b.close();
