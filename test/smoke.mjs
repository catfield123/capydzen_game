/**
 * Smoke test: boots the built game in headless Firefox, plays through
 * menu → run → wave → upgrade → death, and asserts no runtime errors.
 * Usage: node test/smoke.mjs [url]
 */
import { firefox } from 'playwright';
import { mkdirSync } from 'node:fs';

const URL = process.argv[2] ?? 'http://localhost:4173/';
mkdirSync('shots', { recursive: true });

const errors = [];
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
// Offline-safe: abort anything that is not localhost.
await page.route('**/*', (route) => {
  const url = route.request().url();
  if (url.startsWith('http://localhost') || url.startsWith('data:') || url.startsWith('blob:')) route.continue();
  else route.abort();
});
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + (e.stack ?? e.message)));

const log = (name, data) => console.log(`\n=== ${name} ===\n`, JSON.stringify(data, null, 2));

try {
  await page.goto(URL, { waitUntil: 'load', timeout: 20000 });
  await page.waitForTimeout(2500);

  const webgl = await page.evaluate(() => {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  });
  const booted = await page.evaluate(() => !!window.__game);
  const menuVisible = await page.evaluate(() => !!document.querySelector('[data-act="play"]'));
  log('boot', { webgl, booted, menuVisible });
  await page.screenshot({ path: 'shots/01-menu.png' });

  // --- start a run ---
  await page.click('[data-act="play"]');
  await page.waitForTimeout(800);
  const playing = await page.evaluate(() => ({ state: window.__game.state, hud: !!document.querySelector('.hud') }));
  log('after-play', playing);

  // Dismiss tutorial cards and mute hint cards — they freeze the sim by
  // design, and every later smoke step assumes a live world.
  for (let i = 0; i < 4; i++) {
    await page.evaluate(() => document.querySelector('[data-act="next"]')?.click());
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => {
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
  await page.waitForTimeout(200);

  // --- move around with WASD ---
  await page.keyboard.down('w');
  await page.waitForTimeout(1200);
  await page.keyboard.down('a');
  await page.waitForTimeout(800);
  await page.keyboard.up('a');
  await page.keyboard.up('w');
  // dash
  await page.keyboard.press('Space');
  await page.waitForTimeout(400);
  const moved = await page.evaluate(() => {
    const p = window.__game.capybara.pos;
    return { x: +p.x.toFixed(2), z: +p.z.toFixed(2), dashCd: +window.__game.capybara.dashCdTimer.toFixed(2) };
  });
  log('movement', moved);

  // --- fast-forward to the first wave ---
  await page.evaluate(() => { window.__game.phaseTimer = 0.05; });
  await page.waitForTimeout(3000); // warning banner
  await page.evaluate(() => { window.__game.phaseTimer = 0.05; });
  await page.waitForTimeout(4000); // wave spawning
  const waveInfo = await page.evaluate(() => {
    const g = window.__game;
    return { state: g.state, phase: g.phase, wave: g.wave, enemies: g.enemies.length, spawned: g.waveSpawned, hp: Math.round(g.capybara.hp) };
  });
  log('wave', waveInfo);
  await page.screenshot({ path: 'shots/02-wave.png' });

  // let the aura fight for a while
  await page.waitForTimeout(6000);
  const combat = await page.evaluate(() => {
    const g = window.__game;
    return { kills: g.kills, score: g.score, combo: g.maxCombo, enemies: g.enemies.length, orbs: g.pickups.filter(p => p.kind === 'xp').length };
  });
  log('combat', combat);

  // --- force a level-up and pick an upgrade ---
  await page.evaluate(() => { const g = window.__game; g.xp = g.xpNeeded; g.checkLevelUpPublic?.(); });
  await page.evaluate(() => { const g = window.__game; g.xp += 1; }); // trigger via collect path? fallback below
  const cardsBefore = await page.evaluate(() => document.querySelectorAll('.upgrade-card').length);
  if (cardsBefore === 0) {
    // xp threshold only checked on orb pickup — grant via direct call
    await page.evaluate(() => {
      const g = window.__game;
      g.xp = g.xpNeeded;
      g.pickups.length && void 0;
      (g).checkLevelUp && (g).checkLevelUp();
    });
  }
  await page.waitForTimeout(600);
  const cards = await page.evaluate(() => ({
    state: window.__game.state,
    cards: document.querySelectorAll('.upgrade-card').length,
  }));
  log('upgrade', cards);
  await page.screenshot({ path: 'shots/03-upgrade.png' });
  if (cards.cards > 0) {
    await page.click('.upgrade-card');
    await page.waitForTimeout(400);
  }
  const afterPick = await page.evaluate(() => ({ state: window.__game.state, upgrades: window.__game.upgradeLevels }));
  log('after-upgrade', afterPick);

  // --- zen burst path ---
  await page.evaluate(() => { window.__game.harmony = 100; });
  await page.waitForTimeout(800);
  const harmony = await page.evaluate(() => ({ harmony: window.__game.harmony, score: window.__game.score }));
  log('zen-burst', harmony);

  // --- croc chase wave ---
  await page.evaluate(() => {
    const g = window.__game;
    g.enemies.slice().forEach(e => e.despawn());
    g.enemies.length = 0;
    g.wave = 2;
    g.phase = 'chill'; g.phaseTimer = 0.05; // next warning → wave 3 → chase (3 % 3 === 0)
  });
  await page.waitForTimeout(3000);
  await page.evaluate(() => { window.__game.phaseTimer = 0.05; });
  await page.waitForTimeout(2500);
  const chase = await page.evaluate(() => {
    const g = window.__game;
    return { phase: g.phase, crocs: g.enemies.filter(e => e.type === 'croc').length };
  });
  log('chase', chase);
  await page.screenshot({ path: 'shots/04-chase.png' });

  // --- die ---
  await page.evaluate(() => {
    const g = window.__game;
    g.capybara.invulnTimer = 0;
    g.capybara.takeHit(99999);
  });
  await page.waitForTimeout(2500);
  const gameover = await page.evaluate(() => ({
    state: window.__game.state,
    overVisible: !!document.querySelector('[data-act="retry"]'),
    best: window.__game.save.bestScore,
  }));
  log('gameover', gameover);
  await page.screenshot({ path: 'shots/05-gameover.png' });

  // --- retry from game over ---
  await page.click('[data-act="retry"]');
  await page.waitForTimeout(800);
  const retried = await page.evaluate(() => ({ state: window.__game.state, hp: window.__game.capybara.hp }));
  log('retry', retried);

  console.log('\n=== ERRORS ===');
  console.log(errors.length ? errors.join('\n') : '(none)');
  process.exitCode = errors.length ? 1 : 0;
} catch (e) {
  console.error('TEST FAILED:', e);
  console.log('errors so far:', errors.join('\n'));
  process.exitCode = 2;
} finally {
  await browser.close();
}
