// M1 leftovers smoke test: aura swats tower bolts (1.3), wave-1 totem HP
// softening (1.4), dash hint mentions the skill key (1.5).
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
  for (const id of ['tower', 'enemy_tower']) {
    if (!g.save.seenHints.includes(id)) g.save.seenHints.push(id);
  }
  document.querySelector('[data-act="hintok"]')?.click();
});
await p.waitForTimeout(300);
const ok = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' — ' + name);

// --- 1.3: aura pulse destroys a tower bolt standing next to the capybara.
const swat = await p.evaluate(() => {
  const g = window.__game;
  g.phase = 'chill'; g.phaseKey = 'chill'; g.phaseTimer = 90;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  const s = g.acquireShot('bolt');
  s.alive = true;
  s.pos.copy(g.capybara.pos);
  s.pos.x += 2;
  s.mesh.visible = true;
  g.shots.push(s);
  g.auraTimer = 0;
  g.updateAura(0.016);
  return { inShots: g.shots.includes(s), alive: s.alive };
});
ok('aura swats tower bolt', !swat.inShats && !swat.alive);

// quacks too
const swat2 = await p.evaluate(() => {
  const g = window.__game;
  const s = g.acquireShot('quack');
  s.alive = true;
  s.pos.copy(g.capybara.pos);
  s.pos.x -= 2;
  g.shots.push(s);
  g.auraTimer = 0;
  g.updateAura(0.016);
  return g.shots.includes(s);
});
ok('aura swats quacks', !swat2);

// --- 1.4: wave-1 totem spawns at 88 HP (110 * 0.8).
const hp = await p.evaluate(() => {
  const g = window.__game;
  g.wave = 1;
  g.spawnTower();
  const t = g.towers[g.towers.length - 1];
  return t.state.maxHp;
});
ok('wave-1 totem HP 88', hp === 88);

// --- 1.5: dash hint card mentions the skill key (E).
await p.evaluate(() => {
  const g = window.__game;
  g.save.seenHints = g.save.seenHints.filter((id) => id !== 'intro_dash');
  g.queueHint('intro_dash');
});
await p.waitForTimeout(400);
const dashCard = await p.evaluate(() => document.querySelector('.hint-modal')?.textContent ?? '');
ok('dash hint mentions skill key', dashCard.includes('E'));
await p.evaluate(() => document.querySelector('[data-act="hintok"]')?.click());

console.log('pageerrors:', errs.length ? errs : 'none');
await b.close();
process.exit(errs.length ? 1 : 0);