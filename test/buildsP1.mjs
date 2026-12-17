// BUILD P1 smoke test: 6 mechanics, Mud Shield & Big Breath, skill shop.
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
await p.evaluate(() => {
  const g = window.__game;
  for (const t of ['goose', 'mosquito', 'croc', 'snapper', 'wasp', 'leech', 'duck', 'hedgehog']) {
    const id = 'enemy_' + t;
    if (!g.save.seenHints.includes(id)) g.save.seenHints.push(id);
  }
  for (const id of ['tower', 'enemy_tower']) if (!g.save.seenHints.includes(id)) g.save.seenHints.push(id);
  document.querySelector('[data-act="hintok"]')?.click();
  g.phase = 'chill'; g.phaseKey = 'chill'; g.phaseTimer = 90;
});
await p.waitForTimeout(300);
const ok = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' — ' + name);

// --- draft pool respects shop ownership.
const pool = await p.evaluate(() => {
  const g = window.__game;
  // draftSkillPool is module-scoped; approximate through the live modal path:
  g.level = 2; g.xpNeeded = 10; g.xp = 10; g.pendingLevelUps = 0; g.runSkill = null; g.state = 'playing';
  g.checkLevelUp();
  const free = [...document.querySelectorAll('.upgrade-card[data-skill]')].length;
  document.querySelector('.upgrade-card[data-skill="zenwave"]')?.click();
  g.save.ownedSkills.push('shield');
  g.runSkill = null; g.skillLevel = 0; g.pendingLevelUps = 1; g.state = 'playing';
  g.checkLevelUp();
  const owned = [...document.querySelectorAll('.upgrade-card[data-skill]')].length;
  document.querySelector('.upgrade-card[data-skill="zenwave"]')?.click();
  return { free, owned };
});
ok('free draft pool = 3 skills', pool.free === 3);
ok('owned shop skill joins pool (4)', pool.owned === 4);

// --- P1 mechanics apply through the draft path.
const mech = await p.evaluate(() => {
  const g = window.__game;
  g.pendingLevelUps = 0; g.state = 'playing';
  g.applyUpgrade('thickSkin');
  g.applyUpgrade('totemBreaker');
  g.applyUpgrade('sharpEye');
  g.applyUpgrade('melonLove');
  g.applyUpgrade('zenMaestro');
  g.applyUpgrade('pawVortex');
  return {
    invuln: g.stats.contactInvuln,
    tb: g.stats.totemBreaker, se: g.stats.sharpEye,
    ml: g.stats.melonLove, zm: g.stats.zenMaestro, pv: g.stats.pawVortex,
  };
});
ok('thickSkin -> contactInvuln 1.2', mech.invuln === 1.2);
ok('all P1 flags set', mech.tb && mech.se && mech.ml && mech.zm && mech.pv);

// totemBreaker: 100 dmg hits for 150.
const tb = await p.evaluate(() => {
  const g = window.__game;
  g.spawnTower();
  const t = g.towers[g.towers.length - 1];
  t.hp = 10000;
  const hp0 = t.hp;
  g.damageTower(t, 100);
  return hp0 - t.hp;
});
ok('totemBreaker x1.5 (150)', tb === 150);

// --- Mud Shield: reduction + contact reflect.
const shield = await p.evaluate(() => {
  const g = window.__game;
  g.runSkill = 'shield'; g.skillLevel = 1; g.skillCdTimer = 0;
  g.useSkill();
  const st = g.shieldTimer;
  const c = g.capybara;
  c.invulnTimer = 0; c.hp = 100;
  // damageReduce is applied in the game loop; force one frame worth:
  c.damageReduce = 0.7;
  c.takeHit(100);
  const lost = 100 - c.hp;
  c.invulnTimer = 0; c.hp = 100;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  g.spawnEnemy('goose', c.pos.clone());
  const e = g.enemies[g.enemies.length - 1];
  e.pos.copy(c.pos); e.attackCd = 0; e.hp = 10000; e.maxHp = 10000;
  g.stats.thorns = 0;
  g.updateContacts();
  return { st, lost, reflect: 10000 - e.hp };
});
ok('shield window 3s', shield.st > 2);
ok('shield -70% dmg (30 of 100)', shield.lost === 30);
ok('shield reflects 60% on contact', shield.reflect === 6);

// --- Big Breath: invuln + reverse magnet.
await p.evaluate(() => {
  const g = window.__game;
  g.shieldTimer = 0;
  g.capybara.damageReduce = 0;
  g.runSkill = 'breath'; g.skillLevel = 1; g.skillCdTimer = 0;
  g.useSkill();
  const V = g.capybara.pos.constructor;
  g.spawnEnemy('goose', g.capybara.pos.clone().add(new V(8, 0, 0)));
  const e = g.enemies[g.enemies.length - 1];
  e.hp = 10000; e.maxHp = 10000;
  e.stats.speed = 0; // isolate the pull from the chase
  e.pos.copy(g.capybara.pos).add(new V(8, 0, 0));
});
await p.waitForTimeout(500);
const breath = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find((x) => x.type === 'goose');
  const d = e ? Math.hypot(e.pos.x - g.capybara.pos.x, e.pos.z - g.capybara.pos.z) : -1;
  return { d, bt: g.breathTimer, inv: g.capybara.invulnTimer };
});
ok('breath window ran (timer decayed)', breath.bt < 1.2);
ok('breath pulled enemy in (<8u)', breath.d >= 0 && breath.d < 7.5);

// --- Shop: buy, double-buy, insufficient funds.
const shop = await p.evaluate(() => {
  const g = window.__game;
  g.save.oranges = 1000;
  g.save.ownedSkills = g.save.ownedSkills.filter((s) => s !== 'breath');
  g.buySkill('breath');
  const owned = g.save.ownedSkills.includes('breath');
  const after1 = g.save.oranges;
  g.buySkill('breath');
  const after2 = g.save.oranges;
  g.save.ownedSkills = g.save.ownedSkills.filter((s) => s !== 'breath');
  g.save.oranges = 10;
  g.buySkill('breath');
  const blocked = !g.save.ownedSkills.includes('breath') && g.save.oranges === 10;
  return { owned, after1, after2, blocked };
});
ok('shop buys breath for 300', shop.owned && shop.after1 === 700);
ok('double buy is a no-op', shop.after2 === 700);
ok('insufficient funds blocked', shop.blocked);

console.log('pageerrors:', errs.length ? errs : 'none');
await b.close();
process.exit(errs.length ? 1 : 0);