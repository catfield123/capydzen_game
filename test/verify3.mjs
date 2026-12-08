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

// Bar fill visibility: check the fill sprite is actually in front of camera.
const bar = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find(x => x.type !== 'croc') || null;
  // force-spawn a goose to test
  return { capyBarVisible: g.capybara.bar.group.visible, capyFillScale: +g.capybara.bar.fill.scale.x.toFixed(2), capyFillZ: g.capybara.bar.fill.position.z };
});
console.log('capy bar:', JSON.stringify(bar));

// Wave 3 => ranged geese. Watch for shots AND tower bolts.
await p.evaluate(() => { const g = window.__game; g.wave = 3; g.phase = 'warning'; g.phaseTimer = 0.01; });
let maxFeather = 0, maxBolt = 0, towerFired = false;
for (let i = 0; i < 30; i++) {
  await p.waitForTimeout(500);
  const s = await p.evaluate(() => {
    const g = window.__game;
    return {
      feather: g.shots.filter(x => x.kind === 'feather').length,
      bolt: g.shots.filter(x => x.kind === 'bolt').length,
      towers: g.towers.length,
      capyHp: Math.round(g.capybara.hp),
    };
  });
  maxFeather = Math.max(maxFeather, s.feather);
  maxBolt = Math.max(maxBolt, s.bolt);
  if (s.bolt > 0) towerFired = true;
}
console.log('max feathers:', maxFeather, '| max tower bolts:', maxBolt, '| tower fired:', towerFired);

// Croc HP check
const crocHp = await p.evaluate(() => {
  const g = window.__game;
  const c = g.enemies.find(e => e.type === 'croc');
  return c ? { hp: Math.round(c.hp), max: Math.round(c.maxHp) } : 'no croc yet';
});
console.log('croc:', JSON.stringify(crocHp));
console.log('errors:', errs.length ? errs.slice(0,5) : 'none');
await b.close();
