import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
// portrait phone
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
const overlay = await p.evaluate(() => {
  const el = document.getElementById('rotate-overlay');
  return { exists: !!el, display: el ? getComputedStyle(el).display : 'n/a' };
});
console.log('portrait overlay:', JSON.stringify(overlay));
// rotate to landscape
await p.setViewportSize({ width: 844, height: 390 });
await p.waitForTimeout(400);
const overlay2 = await p.evaluate(() => getComputedStyle(document.getElementById('rotate-overlay')).display);
console.log('landscape overlay display:', overlay2);
// landscape: play works
await p.tap('[data-act="play"]').catch(() => {});
await p.waitForTimeout(800);
const state = await p.evaluate(() => window.__game.state);
console.log('state after play (landscape):', state);
console.log('errors:', errs.length ? errs : 'none');
await b.close();
