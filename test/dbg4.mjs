import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.log('PAGEERROR:', e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(500);
await p.evaluate(() => { const g = window.__game; g.wave = 4; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(5000);
const info = await p.evaluate(() => {
  const g = window.__game;
  const goose = g.enemies.find(e => e.type === 'goose');
  if (!goose) return 'no goose';
  const before = g.shots.length;
  // Force fire path
  goose.shootCd = 0;
  // Simulate one enemy update tick manually won't help; instead call fireFeather via reflection isn't exposed.
  // Check the wiring:
  return {
    ranged: goose.ranged,
    hasOnShoot: typeof goose.onShoot === 'function',
    shootCd: +goose.shootCd.toFixed(2),
    dist: +Math.hypot(goose.pos.x-g.capybara.pos.x, goose.pos.z-g.capybara.pos.z).toFixed(1),
    fireRange: 30,
    before,
  };
});
console.log('goose wiring:', JSON.stringify(info));
// Now tick 3s and see if onShoot fires
await p.waitForTimeout(3000);
const after = await p.evaluate(() => ({ shots: window.__game.shots.length, feathers: window.__game.shots.filter(s=>s.kind==='feather').length }));
console.log('after 3s:', JSON.stringify(after));
await b.close();
