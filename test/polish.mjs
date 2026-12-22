// Polish pass (M4) smoke: threat layer, tutorial steps, resonances, daily streak.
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
await p.evaluate(() => document.querySelector('[data-act="play"]').click());
await p.waitForTimeout(300);
for (let i = 0; i < 3; i++) {
  await p.evaluate(() => document.querySelector('[data-act="next"]')?.click());
  await p.waitForTimeout(120);
}
await p.waitForTimeout(300);
const ok = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' — ' + name);

ok('threat layer exists', await p.evaluate(() => !!document.getElementById('threat-layer')));
ok('tutorial strip shows step 1', await p.evaluate(() => (document.querySelector('[data-tutorial]')?.textContent ?? '').includes('Собери')));

// Fruit advances the tutorial.
await p.evaluate(() => {
  const g = window.__game;
  g.spawnPickup('orange', g.capybara.pos.clone());
  g.updatePickups(0.016);
});
await p.waitForTimeout(200);
ok('fruit advances tutorial to dash', await p.evaluate(() => window.__game.tutorialStep === 1));

// Dash advances it.
await p.evaluate(() => {
  const g = window.__game;
  g.input.move.set(1, 0);
  g.input.dashQueued = true;
});
await p.waitForTimeout(300);
ok('dash advances tutorial to wave 1', await p.evaluate(() => window.__game.tutorialStep === 2));

// Resonances.
const res = await p.evaluate(() => {
  const g = window.__game;
  g.upgradeLevels = { auraRadius: 2, auraDamage: 1, maxHp: 3 };
  g.checkResonances();
  return { zen: g.resonanceActive('zen'), vit: g.resonanceActive('vitality'), invuln: g.stats.contactInvuln };
});
ok('zen resonance active at 3', res.zen === true);
ok('vitality resonance sets invuln 1.2', res.vit === true && res.invuln === 1.2);

// Daily streak: gap -> 1, yesterday -> 2.
const streak = await p.evaluate(() => {
  const g = window.__game;
  const y = new Date(Date.now() - 86400000);
  const yk = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  g.save.lastDailyKey = '2020-01-01'; g.save.dailyStreak = 0; g.score = 10;
  g.recordDaily();
  const first = g.save.dailyStreak;
  g.save.lastDailyKey = yk;
  g.recordDaily();
  return { first, second: g.save.dailyStreak };
});
ok('streak gap -> 1', streak.first === 1);
ok('streak yesterday -> 2', streak.second === 2);

// Gameover tip by wave.
const tip = await p.evaluate(() => {
  const g = window.__game;
  g.wave = 2; g.runSkill = null;
  return g.resultTip();
});
ok('tip for wave<=2 mentions totems', tip.includes('тоте'));

console.log('pageerrors:', errs.length ? errs : 'none');
await b.close();
process.exit(errs.length ? 1 : 0);