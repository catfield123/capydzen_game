// Smoke test for event waves (2.1) + new enemies (2.2):
// swarm/rain/festival rotation on 4th waves, duck quacks, hedgehog curl,
// aura pop, contact multiplier, festival fruit x2.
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
  for (const id of ['enemy_tower', 'tower']) {
    if (!g.save.seenHints.includes(id)) g.save.seenHints.push(id);
  }
  document.querySelector('[data-act="hintok"]')?.click();
});
await p.waitForTimeout(300);

const ok = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' — ' + name);

// Helper: force the next wave and wait through chill -> warning -> wave.
// Level-up modals freeze the world, so dismiss them while waiting.
async function nextWave(wave) {
  await p.evaluate((w) => {
    const g = window.__game;
    g.wave = w;
    g.phase = 'chill';
    g.phaseKey = 'chill';
    g.phaseTimer = 0.05;
  }, wave);
  for (let i = 0; i < 12; i++) {
    await p.waitForTimeout(280);
    await p.evaluate(() => {
      document.querySelector('.upgrade-card')?.click();
      document.querySelector('[data-act="hintok"]')?.click();
    });
  }
}

// Make sure no modal is holding the world before micro-tests.
async function unblock() {
  for (let i = 0; i < 5; i++) {
    const open = await p.evaluate(() => {
      const c = document.querySelector('.upgrade-card');
      if (c) { c.click(); return true; }
      const h = document.querySelector('[data-act="hintok"]');
      if (h) { h.click(); return true; }
      return false;
    });
    if (!open) break;
    await p.waitForTimeout(150);
  }
  await p.waitForTimeout(150);
}

// --- 1. Swarm on wave 4.
await nextWave(4);
const swarm = await p.evaluate(() => {
  const g = window.__game;
  return {
    ev: g.eventWave, budget: g.waveBudget,
    types: [...new Set(g.enemies.map((e) => e.type))],
    banner: document.querySelector('.wave-banner')?.textContent ?? '',
  };
});
ok('wave 4 -> swarm event', swarm.ev === 'swarm');
ok('swarm budget x1.6 (54)', swarm.budget === 54);
ok('swarm banner shown', swarm.banner.includes('РОЕНИЕ'));
ok('swarm spawns only mosquitoes', swarm.types.length === 0 || swarm.types.every((t) => t === 'mosquito'));

// --- 2. Rain on wave 8: slippery + body class.
await nextWave(8);
const rain = await p.evaluate(() => {
  const g = window.__game;
  return {
    ev: g.eventWave,
    slippery: g.capybara.slippery,
    cls: document.body.classList.contains('event-rain'),
    banner: document.querySelector('.wave-banner')?.textContent ?? '',
  };
});
ok('wave 8 -> rain event', rain.ev === 'rain');
ok('rain makes capy slippery', rain.slippery === true);
ok('rain overlay class on body', rain.cls === true);
ok('rain banner shown', rain.banner.includes('ДОЖДЬ'));

// --- 3. Festival on wave 16 (12 skipped: croc chase).
await nextWave(16);
const fest = await p.evaluate(() => {
  const g = window.__game;
  return { ev: g.eventWave, banner: document.querySelector('.wave-banner')?.textContent ?? '' };
});
ok('wave 16 -> festival event', fest.ev === 'festival');
ok('festival banner shown', fest.banner.includes('ФЕСТИВАЛЬ'));

// Festival fruit x2.
const festFruit = await p.evaluate(() => {
  const g = window.__game;
  const before = g.runOranges;
  g.spawnPickup('orange', g.capybara.pos.clone());
  g.updatePickups(0.016);
  return g.runOranges - before;
});
ok('festival fruit worth x2', festFruit === 2);

// --- 4. Duck: quack shots. Freeze the wave spawner first so the test
// controls the field entirely.
await unblock();
await p.evaluate(() => {
  const g = window.__game;
  g.phase = 'chill'; g.phaseKey = 'chill'; g.phaseTimer = 90;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  const orig = g.fireQuack.bind(g);
  g.__quackCount = 0;
  g.fireQuack = (...a) => { g.__quackCount++; return orig(...a); };
});
ok('state playing before micro-tests', await p.evaluate(() => window.__game.state === 'playing'));
const duck = await p.evaluate(() => {
  const g = window.__game;
  const V = g.capybara.pos.constructor;
  g.spawnEnemy('duck', g.capybara.pos.clone().add(new V(8, 0, 0)));
  const e = g.enemies[g.enemies.length - 1];
  e.shootCd = 0;
  return e.type;
});
await p.waitForTimeout(400);
const quacks = await p.evaluate(() => window.__game.__quackCount);
ok('duck spawned', duck === 'duck');
ok('duck fires quack shots', quacks >= 1);

// --- 5. Hedgehog: curl near player, dash-clank armor, aura pop, contact x1.6.
const hedge = await p.evaluate(() => {
  const g = window.__game;
  for (const e of g.enemies) e.despawn();
  g.enemies.length = 0;
  const V = g.capybara.pos.constructor;
  g.spawnEnemy('hedgehog', g.capybara.pos.clone().add(new V(3, 0, 0)));
  return g.enemies[g.enemies.length - 1].type;
});
await p.waitForTimeout(400);
const curl = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find((x) => x.type === 'hedgehog');
  if (!e) return { state: 'missing' };
  const maxHp = e.hp;
  e.takeDamage(100);
  const lost = maxHp - e.hp;
  return { state: e.hedgeState, lost };
});
ok('hedgehog curls near player', curl.state === 'curl');
ok('curled armor: dmg x0.1 (10 of 100)', Math.abs(curl.lost - 10) < 0.01);

// Aura pulse pops it.
const pop = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find((x) => x.type === 'hedgehog');
  e.pos.copy(g.capybara.pos); e.pos.x += 2;
  g.auraTimer = 0;
  g.updateAura(0.016);
  return e.hedgeState;
});
ok('aura pulse uncurls hedgehog', pop === 'walk');

// Curled contact hits x1.6.
const contact = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find((x) => x.type === 'hedgehog');
  e.curlUp();
  e.pos.copy(g.capybara.pos);
  e.attackCd = 0;
  const c = g.capybara;
  c.hp = 100; c.invulnTimer = 0; c.secondWindUsed = true; // isolate: no second wind
  g.stats.secondWind = false;
  g.updateContacts();
  return 100 - c.hp;
});
ok('curled hedgehog contact x1.6 (22.4)', Math.abs(contact - 22.4) < 0.01);

// --- 6. Rain cleared after wave end.
await p.evaluate(() => {
  const g = window.__game;
  g.waveCleared();
});
const cleared = await p.evaluate(() => {
  const g = window.__game;
  return { ev: g.eventWave, slip: g.capybara.slippery, cls: document.body.classList.contains('event-rain') };
});
ok('waveCleared clears event state', cleared.ev === null && cleared.slip === false && cleared.cls === false);

console.log('pageerrors:', errs.length ? errs : 'none');
await b.close();
process.exit(errs.length ? 1 : 0);