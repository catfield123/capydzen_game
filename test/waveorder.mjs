import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 900, height: 500 }, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
await p.evaluate(() => { document.querySelector('[data-act="play"]').click(); });
await p.waitForTimeout(300);
for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('[data-act="next"]')?.click()); await p.waitForTimeout(120); }
// real intro -> wave1
await p.evaluate(() => { const g = window.__game; g.phase = 'intro'; g.phaseKey = 'intro'; g.phaseTimer = 0.1; });
await p.waitForTimeout(3200);
await p.waitForTimeout(2800); // wave started at ~2.4s; tower trickles at +2.5s
console.log('wave:', await p.evaluate(() => window.__game.wave), 'phase:', await p.evaluate(() => window.__game.phase));
console.log('tower card shown:', await p.evaluate(() => document.querySelector('.hint-modal')?.textContent.includes('Тотем') ?? false), 'enemies:', await p.evaluate(() => window.__game.enemies.length));
await p.evaluate(() => document.querySelector('[data-act="hintok"]')?.click());
await p.waitForTimeout(500);
console.log('after OK: towers:', await p.evaluate(() => window.__game.towers.length), 'enemies:', await p.evaluate(() => window.__game.enemies.length), 'hold:', await p.evaluate(() => window.__game.hintHold));
// end wave1 by timeout, then chill, then wave2
await p.evaluate(() => { window.__game.phaseTimer = 0.1; });
await p.waitForTimeout(800);
console.log('after timeout: phase', await p.evaluate(() => window.__game.phase), 'wave', await p.evaluate(() => window.__game.wave));
await p.evaluate(() => { const g = window.__game; if (g.phase === 'chill') g.phaseTimer = 0.1; });
await p.waitForTimeout(3000); // warning 2.3 + spawn trickle
console.log('wave2 types:', await p.evaluate(() => [...new Set(window.__game.enemies.map(e => e.type))]), 'wave:', await p.evaluate(() => window.__game.wave));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
