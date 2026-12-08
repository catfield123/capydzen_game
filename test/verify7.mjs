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

// Force wave 2, wait for towers to trickle in
await p.evaluate(() => { const g = window.__game; g.wave = 2; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(12000);
const r1 = await p.evaluate(() => {
  const g = window.__game;
  return { phase: g.phase, towers: g.towers.length, enemies: g.enemies.length, wave: g.wave };
});
console.log('wave2 state:', JSON.stringify(r1));

// Kill all enemies + towers -> wave should clear
await p.evaluate(() => {
  const g = window.__game;
  for (const e of [...g.enemies]) g.damageEnemy(e, 9999, new (g.capybara.pos.constructor)(1,0,0));
  for (const t of [...g.towers]) g.damageTower(t, 9999);
});
await p.waitForTimeout(3000);
const r2 = await p.evaluate(() => {
  const g = window.__game;
  return { phase: g.phase, towers: g.towers.length, wave: g.wave };
});
console.log('after clear:', JSON.stringify(r2));

// Tower pool integrity: spawn/despawn cycles shouldn't duplicate towers
const pool = await p.evaluate(() => {
  const g = window.__game;
  return { towerCount: g.towers.length, poolSize: g.towerPool.length };
});
console.log('pool:', JSON.stringify(pool));

// Feather aura-swats: force a feather near capybara
const swat = await p.evaluate(async () => {
  const g = window.__game;
  g.wave = 4; g.phase = 'warning'; g.phaseTimer = 0.01;
  await new Promise(r => setTimeout(r, 8000));
  const capy = g.capybara;
  // spawn geese close so they shoot
  for (let i = 0; i < 3; i++) g.spawnEnemy('goose', capy.pos.clone());
  await new Promise(r => setTimeout(r, 6000));
  const feathersBefore = g.shots.filter(s => s.kind === 'feather').length;
  // wait for an aura pulse to swat them
  await new Promise(r => setTimeout(r, 2500));
  const feathersAfter = g.shots.filter(s => s.kind === 'feather' && Math.hypot(s.pos.x-capy.pos.x, s.pos.z-capy.pos.z) < g.capybara.stats.auraRadius).length;
  return { feathersBefore, feathersNearAfter: feathersAfter };
});
console.log('feather swat:', JSON.stringify(swat));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
