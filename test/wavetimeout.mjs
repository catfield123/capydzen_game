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
// jump to a live wave with one unkillable straggler
const res = await p.evaluate(async () => {
  const g = window.__game;
  g.spawnEnemy('croc'); // tanky, ignore damage
  g.phase = 'wave'; g.phaseKey = 'wave'; g.phaseTimer = 0.6;
  g.waveSpawned = g.waveBudget; // fully spawned
  const out = {};
  await new Promise(r => setTimeout(r, 900));
  out.afterWaveTimeout = { phase: g.phase, enemies: g.enemies.length, banner: !!document.querySelector('.banner') };
  // now in chill with straggler alive -> must still roll into next wave
  g.phaseTimer = 0.5;
  await new Promise(r => setTimeout(r, 900));
  out.afterChill = { phase: g.phase, enemies: g.enemies.length };
  return out;
});
console.log(JSON.stringify(res, null, 1));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
