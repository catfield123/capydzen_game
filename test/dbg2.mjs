import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.log('PAGEERROR:', e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(600);
await p.evaluate(() => { const g = window.__game; g.wave = 3; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(4000);
const info = await p.evaluate(() => {
  const g = window.__game;
  const geese = g.enemies.filter(e => e.type === 'goose');
  return {
    state: g.state, phase: g.phase, wave: g.wave,
    capyHp: Math.round(g.capybara.hp), capyMax: g.capybara.stats.maxHp,
    capyBarFrac: +(g.capybara.hp / g.capybara.stats.maxHp).toFixed(2),
    capyFillScaleX: +g.capybara.bar.fill.scale.x.toFixed(3),
    geese: geese.length,
    gooseDetail: geese.slice(0,3).map(e => ({ ranged: e.ranged, cd: +e.shootCd.toFixed(2), dist: +Math.hypot(e.pos.x-g.capybara.pos.x, e.pos.z-g.capybara.pos.z).toFixed(1), hasOnShoot: !!e.onShoot })),
    towers: g.towers.length,
    towerDetail: g.towers.map(t => ({ alive: t.alive, pulseTimer: +t.pulseTimer.toFixed(2), hasOnFire: !!t.onFire, dist: +Math.hypot(t.pos.x-g.capybara.pos.x, t.pos.z-g.capybara.pos.z).toFixed(1), range: t.state.range })),
    shots: g.shots.length,
  };
});
console.log(JSON.stringify(info, null, 1));
await b.close();
