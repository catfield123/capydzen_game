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
await p.waitForTimeout(400);
for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('[data-act="next"]')?.click()); await p.waitForTimeout(150); }
// --- wasp dive escape fix ---
const waspRes = await p.evaluate(async () => {
  const g = window.__game;
  g.spawnEnemy('wasp');
  const e = g.enemies[g.enemies.length - 1];
  e.pos.set(43, 1.4, 0); // near arena edge
  e.snapState = 'dive';
  e.chargeDir.set(1, 0, 0); // dive straight OUT
  e.snapTimer = 2.2;
  const samples = [];
  for (let i = 0; i < 120; i++) {
    await new Promise(r => setTimeout(r, 16));
    samples.push(Math.hypot(e.pos.x, e.pos.z));
  }
  return { maxR: Math.max(...samples), state: e.snapState, finalR: Math.hypot(e.pos.x, e.pos.z) };
});
console.log('wasp dive: maxR', waspRes.maxR.toFixed(1), '-> finalR', waspRes.finalR.toFixed(1), 'state', waspRes.state, '(arena 44, must stay <=45 and leave dive)');
// --- orange banking on pause restart ---
const bank = await p.evaluate(async () => {
  const g = window.__game;
  g.runOranges = 7;
  const before = g.save.oranges;
  g.ui.showPause();
  await new Promise(r => setTimeout(r, 100));
  document.querySelector('[data-act="restart"]').click();
  await new Promise(r => setTimeout(r, 300));
  return { before, after: g.save.oranges, runOranges: g.runOranges };
});
console.log('bank on restart:', JSON.stringify(bank), '(after-before must be 7, runOranges 0)');
console.log('errors:', errs.length ? errs : 'none');
await b.close();
