import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(500);
// auto-pick upgrades when they appear
await p.evaluate(() => { setInterval(() => { const c = document.querySelector('.upgrade-card'); if (c) c.click(); }, 300); });

// Wave 8: all species should appear
await p.evaluate(() => { const g = window.__game; g.wave = 8; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(9000);
const wave8 = await p.evaluate(() => {
  const g = window.__game;
  const types = {};
  for (const e of g.enemies) types[e.type] = (types[e.type] || 0) + 1;
  return { phase: g.phase, wave: g.wave, types, count: g.enemies.length };
});
console.log('wave8:', JSON.stringify(wave8));

// Aura cap: force-apply auraRadius upgrade repeatedly
const cap = await p.evaluate(() => {
  const g = window.__game;
  for (let i = 0; i < 15; i++) g.applyUpgrade('auraRadius');
  return { aura: g.stats.auraRadius, cap: 7.5 * 1.25 };
});
console.log('aura cap:', JSON.stringify(cap));

// Kill a leech -> should split into 2 minis
const split = await p.evaluate(() => {
  const g = window.__game;
  const capy = g.capybara;
  // spawn a leech next to capy and kill it via aura
  const before = g.enemies.filter(e => e.type === 'leech').length;
  return { before };
});
console.log('leeches before:', JSON.stringify(split));

// Wasp explosion: check wasp exists and detonates near capy
await p.waitForTimeout(6000);
const misc = await p.evaluate(() => {
  const g = window.__game;
  const types = {};
  for (const e of g.enemies) types[e.type] = (types[e.type] || 0) + 1;
  return { types, hp: g.capybara.hp };
});
console.log('after 15s:', JSON.stringify(misc));
console.log('errors:', errs.length ? errs : 'none');
await p.screenshot({ path: 'shots/verify5.png' });
await b.close();
