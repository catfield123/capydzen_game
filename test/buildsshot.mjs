// Screenshots of the build system: level-3 skill draft modal + HUD with chips/skill button.
import { firefox } from 'playwright';

const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 900, height: 500 }, hasTouch: true });
const p = await ctx.newPage();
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
  for (const id of ['enemy_goose', 'enemy_mosquito', 'enemy_tower', 'tower']) {
    if (!g.save.seenHints.includes(id)) g.save.seenHints.push(id);
  }
  document.querySelector('[data-act="hintok"]')?.click();
  g.level = 2; g.xpNeeded = 10; g.xp = 10; g.pendingLevelUps = 0; g.state = 'playing';
  g.checkLevelUp();
});
await p.waitForTimeout(400);
await p.screenshot({ path: 'shots/skill-modal.png' });
// Pick Zen Wave, give the run a few cards so chips render, then HUD shot.
await p.evaluate(() => document.querySelector('.upgrade-card[data-skill="zenwave"]').click());
await p.waitForTimeout(200);
await p.evaluate(() => {
  const g = window.__game;
  g.applyUpgrade('auraRadius'); g.applyUpgrade('moveSpeed'); g.applyUpgrade('thorns');
  g.pendingLevelUps = 0;
  // Touch UI on so the skill button appears.
  window.dispatchEvent(new WheelEvent('wheel')); // no-op, keep loop alive
});
// Force touch UI via a real tap on the joystick layer.
await p.touchscreen.tap(450, 300);
await p.waitForTimeout(400);
await p.screenshot({ path: 'shots/skill-hud.png' });
console.log('done');
await b.close();