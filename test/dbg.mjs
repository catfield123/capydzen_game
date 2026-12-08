import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(600);

// Spawn geese wave, check shooting
await p.evaluate(() => { const g = window.__game; g.wave = 3; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(1200);
let shot = false, gooseInfo = null;
for (let i = 0; i < 25; i++) {
  await p.waitForTimeout(400);
  const info = await p.evaluate(() => {
    const g = window.__game;
    const geese = g.enemies.filter(e => e.type === 'goose');
    const ranged = geese.filter(e => e.ranged);
    return {
      geese: geese.length, ranged: ranged.length,
      shots: g.shots.length,
      minDist: geese.length ? Math.min(...geese.map(e => Math.hypot(e.pos.x-g.capybara.pos.x, e.pos.z-g.capybara.pos.z))) : 999,
      sampleCd: ranged.length ? +ranged[0].shootCd.toFixed(2) : null,
    };
  });
  if (info.shots > 0) { shot = true; console.log('SHOT FIRED at sample', i, JSON.stringify(info)); break; }
  gooseInfo = info;
}
if (!shot) console.log('NO SHOTS. last sample:', JSON.stringify(gooseInfo));

// Check HP bar sprite rendering
const bar = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find(x => x.type === 'goose') || g.enemies[0];
  if (!e) return 'no enemy';
  const bg = e.bar.group.children[0], fill = e.bar.fill;
  return {
    barGroupVisible: e.bar.group.visible,
    bgVisible: bg.visible, fillVisible: fill.visible,
    fillScaleX: +fill.scale.x.toFixed(3),
    fillCenter: [fill.center.x, fill.center.y],
    hpFrac: +e.hpFraction.toFixed(2),
    inScene: !!e.bar.group.parent,
    matType: fill.material.type, mapExists: !!fill.material.map,
  };
});
console.log('bar check:', JSON.stringify(bar));

// Tower behavior: does the tower damage enemies? (user says towers should be ENEMIES)
const tw = await p.evaluate(() => {
  const g = window.__game;
  return { towers: g.towers.length, towerHp: g.towers[0]?.hp, towerAlive: g.towers[0]?.alive };
});
console.log('towers:', JSON.stringify(tw));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
