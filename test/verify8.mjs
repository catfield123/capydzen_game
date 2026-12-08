import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(600);
await p.evaluate(() => { setInterval(() => { const c = document.querySelector('.upgrade-card'); if (c) c.click(); }, 300); });
await p.evaluate(() => { const g = window.__game; g.wave = 2; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(9000); // let one tower rise

// Exhaust budget, wipe enemies; keep towers alive -> wave must NOT clear
const gate = await p.evaluate(async () => {
  const g = window.__game;
  g.waveSpawned = g.waveBudget;
  for (const e of [...g.enemies]) g.damageEnemy(e, 9999, new (g.capybara.pos.constructor)(1,0,0));
  await new Promise(r => setTimeout(r, 4000));
  const withTowers = { phase: g.phase, towers: g.towers.length };
  // now destroy the towers too
  for (const t of [...g.towers]) g.damageTower(t, 9999);
  await new Promise(r => setTimeout(r, 2500));
  return { withTowers, afterTowersDead: { phase: g.phase, wave: g.wave, towers: g.towers.length } };
});
console.log(JSON.stringify(gate, null, 1));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
