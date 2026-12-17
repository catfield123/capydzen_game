// Daily challenge (2.3): seeded drafts, local record table, menu entry.
import { firefox } from 'playwright';

const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 900, height: 500 }, hasTouch: true });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
await p.route('**/*', (r) => {
  const u = r.request().url();
  (u.startsWith('http://localhost') || u.startsWith('data:')) ? r.continue() : r.abort();
});
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
const ok = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' — ' + name);

ok('menu has daily button', await p.evaluate(() => !!document.querySelector('[data-act="daily"]')));
await p.evaluate(() => document.querySelector('[data-act="daily"]').click());
await p.waitForTimeout(400);
const started = await p.evaluate(() => {
  const g = window.__game;
  return { daily: g.dailyMode, seeded: g.rng !== null };
});
ok('daily run starts seeded', started.daily === true && started.seeded === true);

// Determinism: same seed -> same draft.
const det = await p.evaluate(() => {
  const g = window.__game;
  g.level = 4; g.pendingLevelUps = 0;
  g.mechanicOffered = false;
  g.seedDaily();
  const a = g.pickUpgrades().map((u) => u.id).join(',');
  g.mechanicOffered = false;
  g.seedDaily();
  const b2 = g.pickUpgrades().map((u) => u.id).join(',');
  return { a, b: b2 };
});
ok('drafts deterministic per day', det.a === det.b && det.a.length > 0);

// Wave picks deterministic too.
const detw = await p.evaluate(() => {
  const g = window.__game;
  g.wave = 6;
  g.seedDaily();
  const a = [g.pickWaveEnemy(), g.pickWaveEnemy(), g.pickWaveEnemy(), g.pickWaveEnemy()].join(',');
  g.seedDaily();
  const b2 = [g.pickWaveEnemy(), g.pickWaveEnemy(), g.pickWaveEnemy(), g.pickWaveEnemy()].join(',');
  return a === b2;
});
ok('wave picks deterministic per day', detw);

// Record table: best sticks, worse runs ignored.
const rec = await p.evaluate(() => {
  const g = window.__game;
  const d = new Date();
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  g.dailyMode = true;
  g.score = 500;
  g.recordDaily();
  const first = g.save.dailyBest[key];
  g.score = 300;
  g.recordDaily();
  const second = g.save.dailyBest[key];
  return { first, second };
});
ok('record stored (500)', rec.first === 500);
ok('worse run ignored (still 500)', rec.second === 500);

// Normal run clears daily mode.
const normal = await p.evaluate(() => {
  const g = window.__game;
  g.startRun();
  return { daily: g.dailyMode, seeded: g.rng !== null };
});
ok('normal run unseeded', normal.daily === false && normal.seeded === false);

console.log('pageerrors:', errs.length ? errs : 'none');
await b.close();
process.exit(errs.length ? 1 : 0);