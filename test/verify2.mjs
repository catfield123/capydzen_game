import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(500);

// Force wave 5 and let it run long enough for croc chase (wave%3==0 at wave 6).
await p.evaluate(() => { const g = window.__game; g.wave = 5; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(12000);
const croc = await p.evaluate(() => {
  const g = window.__game;
  const c = g.enemies.find(e => e.type === 'croc');
  return c ? { state: c.crocState, x: +c.pos.x.toFixed(1), z: +c.pos.z.toFixed(1),
    distFromCenter: +Math.hypot(c.pos.x, c.pos.z).toFixed(1), hpFrac: +c.hpFraction.toFixed(2),
    barVisible: c.bar.group.visible } : null;
});
console.log('croc after 12s:', JSON.stringify(croc));

// Watch croc position over 20s — it must never escape the arena.
let maxR = 0, states = new Set();
for (let i = 0; i < 20; i++) {
  await p.waitForTimeout(1000);
  const s = await p.evaluate(() => {
    const g = window.__game;
    const c = g.enemies.find(e => e.type === 'croc');
    return c ? { r: Math.hypot(c.pos.x, c.pos.z), st: c.crocState } : null;
  });
  if (s) { maxR = Math.max(maxR, s.r); states.add(s.st); }
}
console.log('croc max dist from center over 20s:', maxR.toFixed(1), '(arena cap 50) | states seen:', [...states].join(','));

// Feather projectiles: count over time with ranged geese.
await p.evaluate(() => { const g = window.__game; g.wave = 6; g.phase = 'warning'; g.phaseTimer = 0.01; });
let maxShots = 0;
for (let i = 0; i < 14; i++) {
  await p.waitForTimeout(700);
  const n = await p.evaluate(() => window.__game.shots.length);
  maxShots = Math.max(maxShots, n);
}
console.log('max concurrent feathers:', maxShots);

// Pond heal check.
const pond = await p.evaluate(async () => {
  const g = window.__game;
  g.capybara.pos.set(20, 0, -16);
  g.capybara.hp = 40;
  await new Promise(r => setTimeout(r, 2500));
  return { hp: Math.round(g.capybara.hp), kois: g.kois.length };
});
console.log('pond heal 2.5s from 40hp:', JSON.stringify(pond));

// Tower break.
const tower = await p.evaluate(async () => {
  const g = window.__game;
  if (!g.towers.length) return 'no towers';
  const t = g.towers[0];
  const before = g.towers.length;
  g.damageEnemyPublic ? null : null;
  // Damage it directly through the public path.
  for (let i = 0; i < 40 && t.alive; i++) { t.takeDamage(20); await new Promise(r => setTimeout(r, 20)); }
  return { before, after: g.towers.length, scoreGained: g.score };
});
console.log('tower break:', JSON.stringify(tower));

// Restart leaks no old capybara.
await p.evaluate(() => window.__game.startRun());
await p.waitForTimeout(800);
const capyCount = await p.evaluate(() => {
  let n = 0;
  window.__game.scene.traverse(o => { if (o.userData?.isCapyRoot) n++; });
  return { capy: !!window.__game.capybara, towers: window.__game.towers.length, enemies: window.__game.enemies.length, kois: window.__game.kois.length };
});
console.log('after restart:', JSON.stringify(capyCount));
console.log('errors:', errs.length ? errs.slice(0, 5) : 'none');
await b.close();
