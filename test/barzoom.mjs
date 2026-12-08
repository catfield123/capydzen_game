import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
await p.click('[data-act="play"]');
await p.waitForTimeout(800);
// Force one goose close to capybara with half HP, freeze game
const info = await p.evaluate(() => {
  const g = window.__game;
  g.wave = 4; g.phase = 'warning'; g.phaseTimer = 0.01;
  return true;
});
await p.waitForTimeout(4000);
const zoom = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies[0];
  if (!e) return 'none';
  e.hp = e.maxHp * 0.55; e.bar.set(e.hpFraction);
  // Report sprite world positions
  const bg = e.bar.group.children[0], fill = e.bar.group.children[1];
  const bgWorld = new (window.__THREE ? window.__THREE.Vector3 : Object)();
  return {
    enemyPos: [e.pos.x.toFixed(2), e.pos.z.toFixed(2)],
    rigPos: [e.rig.group.position.x.toFixed(2), e.rig.group.position.z.toFixed(2)],
    bgLocal: [bg.position.x, bg.position.y, bg.position.z],
    fillLocal: [fill.position.x.toFixed(3), fill.position.y, fill.position.z],
    fillScale: [fill.scale.x.toFixed(3), fill.scale.y],
    fillCenter: [fill.center.x, fill.center.y],
  };
});
console.log(JSON.stringify(zoom, null, 1));
await p.screenshot({ path: 'shots/zoom-bar.png', clip: { x: 440, y: 100, width: 400, height: 300 } });
await b.close();
