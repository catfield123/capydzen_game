// Smoke test for the build system (docs/BUILD_SYSTEM.md P0):
// skill draft modal, zen wave stun, vortex lifecycle, puddle slow,
// second wind, thorns, lucky orange, draft v2 sanity.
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
// Mute hint cards so freezes don't interfere.
await p.evaluate(() => {
  const g = window.__game;
  for (const id of ['enemy_goose', 'enemy_mosquito', 'enemy_tower', 'tower']) {
    if (!g.save.seenHints.includes(id)) g.save.seenHints.push(id);
  }
  document.querySelector('[data-act="hintok"]')?.click();
});
await p.waitForTimeout(400);

const ok = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' — ' + name);

// --- 1. Draft v2 sanity: always 3 cards; pity mechanic by lvl 4+; skill card shows up.
const draft = await p.evaluate(() => {
  const g = window.__game;
  g.level = 6; g.runSkill = 'vortex'; g.skillLevel = 1; g.mechanicOffered = false;
  const lens = new Set(); let mechSeen = false; let skillSeen = false;
  for (let i = 0; i < 60; i++) {
    const c = g.pickUpgrades();
    lens.add(c.length);
    if (c.some((u) => u.kind === 'mechanic')) mechSeen = true;
    if (c.some((u) => u.kind === 'skill')) skillSeen = true;
    g.mechanicOffered = false; // re-enable pity each round (forcing path)
  }
  return { lens: [...lens], mechSeen, skillSeen };
});
ok('draft always 3 cards', draft.lens.length === 1 && draft.lens[0] === 3);
ok('pity mechanic appears', draft.mechSeen);
ok('skill card injected', draft.skillSeen);

// --- 2. Level-3 skill draft modal + pick zenwave.
await p.evaluate(() => {
  const g = window.__game;
  g.runSkill = null; g.skillLevel = 0; g.mechanicOffered = false;
  g.level = 2; g.xpNeeded = 10; g.xp = 10; g.pendingLevelUps = 0; g.state = 'playing';
  g.checkLevelUp();
});
await p.waitForTimeout(200);
const modal = await p.evaluate(() => {
  const cards = [...document.querySelectorAll('.upgrade-card[data-skill]')].map((c) => c.dataset.skill);
  return { cards, title: document.querySelector('.upgrade-title')?.textContent ?? '' };
});
ok('skill modal shows 3 skills', modal.cards.length === 3);
ok('skill modal cards = zenwave/vortex/puddle', ['zenwave', 'vortex', 'puddle'].every((s) => modal.cards.includes(s)));
await p.evaluate(() => document.querySelector('.upgrade-card[data-skill="zenwave"]').click());
await p.waitForTimeout(200);
const afterPick = await p.evaluate(() => {
  const g = window.__game;
  return {
    runSkill: g.runSkill, lvl: g.skillLevel, state: g.state,
    btnIcon: document.getElementById('skill-btn')?.textContent ?? '',
    chips: document.querySelectorAll('.hud-chip').length,
  };
});
ok('skill picked (zenwave lv1)', afterPick.runSkill === 'zenwave' && afterPick.lvl === 1);
ok('modal closed -> playing', afterPick.state === 'playing');
ok('skill button has icon', afterPick.btnIcon === '🌊');
ok('build chips rendered', afterPick.chips >= 1);

// --- 3. Zen wave: big ring, 4x dmg, stun.
const zen = await p.evaluate(() => {
  const g = window.__game;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  g.spawnEnemy('goose', g.capybara.pos.clone());
  const e = g.enemies[g.enemies.length - 1];
  e.pos.copy(g.capybara.pos); e.pos.x += 2;
  e.hp = 10000; e.maxHp = 10000;
  g.skillCdTimer = 0;
  g.useSkill();
  return { dmg: 10000 - e.hp, stun: e.stunTimer, cd: g.skillCdTimer };
});
ok('zen wave deals 4x aura dmg (48)', Math.abs(zen.dmg - 48) < 0.01);
ok('zen wave stuns (0.8s)', zen.stun > 0.5);
ok('skill cd set (14s)', zen.cd > 10);

// --- 4. Second wind.
const sw = await p.evaluate(() => {
  const g = window.__game;
  g.stats.secondWind = true;
  const c = g.capybara;
  c.secondWindUsed = false; c.invulnTimer = 0; c.hp = 10;
  c.takeHit(999);
  const survived = c.hp; const used = c.secondWindUsed;
  c.invulnTimer = 0;
  c.takeHit(5);
  return { survived, used, after: c.hp };
});
ok('second wind saves at 30 HP', sw.survived === 30 && sw.used);
ok('no double save in same wave', sw.after === 25);

// --- 5. Thorns reflect contact damage.
const th = await p.evaluate(() => {
  const g = window.__game;
  g.stats.secondWind = false; g.stats.thorns = 1;
  const c = g.capybara;
  c.hp = 80; c.invulnTimer = 0; c.secondWindUsed = false;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  g.spawnEnemy('goose', g.capybara.pos.clone());
  const e = g.enemies[g.enemies.length - 1];
  e.pos.copy(c.pos); e.attackCd = 0; e.hp = 10000; e.maxHp = 10000;
  g.updateContacts();
  return { reflected: 10000 - e.hp, capyHp: c.hp };
});
ok('thorns reflect (goose deals 10)', th.reflected === 10);
ok('capy still took contact hit', th.capyHp === 70);

// --- 6. Lucky orange x3.
const lucky = await p.evaluate(() => {
  const g = window.__game;
  g.stats.thorns = 0; g.stats.luckyChance = 1;
  const before = g.runOranges;
  g.spawnPickup('orange', g.capybara.pos.clone());
  g.updatePickups(0.016);
  return g.runOranges - before;
});
ok('lucky triples fruit (3)', lucky === 3);

// --- 7. Puddle: slide + slow field.
await p.evaluate(() => {
  const g = window.__game;
  g.stats.luckyChance = 0;
  g.runSkill = 'puddle'; g.skillLevel = 1; g.skillCdTimer = 0;
  g.useSkill();
});
await p.waitForTimeout(450);
const pud = await p.evaluate(() => {
  const g = window.__game;
  const n = g.puddles.length;
  const pos = n ? g.puddles[0].pos : null;
  if (pos) {
    g.spawnEnemy('goose', g.capybara.pos.clone());
    const e = g.enemies[g.enemies.length - 1];
    e.pos.copy(pos); e.hp = 10000; e.maxHp = 10000;
  }
  return { n, hasPos: !!pos };
});
await p.waitForTimeout(250);
const slow = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies[g.enemies.length - 1];
  return e && g.puddles.length ? e.slowMul : -1;
});
ok('puddle spawned after slide', pud.n === 1 && pud.hasPos);
ok('enemy slowed in puddle (0.5x)', slow === 0.5);

// --- 8. Vortex lifecycle: cast, pierce damage, expiry.
await p.evaluate(() => {
  const g = window.__game;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  g.runSkill = 'vortex'; g.skillLevel = 1; g.skillCdTimer = 0;
  g.useSkill();
});
const vor = await p.evaluate(() => window.__game.vortices.length);
ok('vortex spawned', vor === 1);
await p.waitForTimeout(1500);
const vorGone = await p.evaluate(() => window.__game.vortices.length);
ok('vortex expires (~1.1s round trip)', vorGone === 0);

// --- 9. Skill level card applies.
const sl = await p.evaluate(() => {
  const g = window.__game;
  g.runSkill = 'zenwave'; g.skillLevel = 1; g.pendingLevelUps = 0;
  g.applySkillLevel();
  return { lvl: g.skillLevel, state: g.state };
});
ok('skill levels to 2', sl.lvl === 2);

console.log('pageerrors:', errs.length ? errs : 'none');
await b.close();
process.exit(errs.length ? 1 : 0);