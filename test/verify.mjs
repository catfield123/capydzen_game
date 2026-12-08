import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(400);
const t0 = Date.now();
await p.keyboard.down('w');
const s0 = await p.evaluate(() => ({ rt: window.__game.runTime, x: window.__game.capybara.pos.x, z: window.__game.capybara.pos.z }));
await p.waitForTimeout(3000);
const s1 = await p.evaluate(() => ({ rt: window.__game.runTime, x: window.__game.capybara.pos.x, z: window.__game.capybara.pos.z }));
await p.keyboard.up('w');
const real = (Date.now() - t0) / 1000;
console.log('sim ratio:', ((s1.rt - s0.rt) / real).toFixed(2) + 'x', '| fps:', (await p.evaluate(() => +window.__game.fpsEma.toFixed(0))));
// Fast-forward into waves to exercise towers/feathers/kois.
await p.evaluate(() => { const g = window.__game; g.phaseTimer = 0.01; });
await p.waitForTimeout(3500);
await p.evaluate(() => { const g = window.__game; g.wave = 4; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(6000);
const st = await p.evaluate(() => {
  const g = window.__game;
  return { phase: g.phase, wave: g.wave, enemies: g.enemies.length, towers: g.towers.length,
    kois: g.kois.length, shots: g.shots.length, arenaR: +g.arenaRadius().toFixed(1),
    capyBarVisible: g.capybara.bar.group.visible, hp: Math.round(g.capybara.hp),
    rangedGeese: g.enemies.filter(e => e.ranged).length, fps: +g.fpsEma.toFixed(0) };
});
console.log('state:', JSON.stringify(st));
console.log('errors:', errs.length ? errs.slice(0, 6) : 'none');
await b.close();
