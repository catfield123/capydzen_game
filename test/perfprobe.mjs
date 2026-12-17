import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await (await b.newContext({ viewport: { width: 900, height: 500 }, hasTouch: true })).newPage();
p.on('pageerror', e => console.log('PAGEERR', e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
await p.evaluate(() => document.querySelector('[data-act="play"]').click());
await p.waitForTimeout(300);
for (let i = 0; i < 3; i++) { await p.evaluate(() => document.querySelector('[data-act="next"]')?.click()); await p.waitForTimeout(120); }
await p.evaluate(() => { const g = window.__game; for (const t of ['goose','mosquito','croc','snapper','wasp','leech','duck','hedgehog']) { const id='enemy_'+t; if(!g.save.seenHints.includes(id)) g.save.seenHints.push(id); } for (const id of ['tower','enemy_tower']) if(!g.save.seenHints.includes(id)) g.save.seenHints.push(id); document.querySelector('[data-act="hintok"]')?.click(); g.wave = 6; g.phase = 'wave'; g.phaseTimer = 50; g.waveBudget = 60; g.waveSpawned = 0; });
await p.waitForTimeout(2500);
const info = await p.evaluate(() => {
  const g = window.__game;
  const r = g.renderer.info;
  return {
    calls: r.render.calls, tris: r.render.triangles,
    geometries: r.memory.geometries, textures: r.memory.textures,
    programs: r.programs.length,
    pr: g.renderer.getPixelRatio(),
    tier: g.qualityTier,
    enemies: g.enemies.length, towers: g.towers.length,
    sceneChildren: g.scene.children.length,
  };
});
console.log('render info:', JSON.stringify(info, null, 1));
// frame pacing over 3s
const fps = await p.evaluate(() => new Promise((res) => {
  let n = 0; const t0 = performance.now();
  const tick = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else res((n / 3).toFixed(1)); };
  requestAnimationFrame(tick);
}));
console.log('headless fps (not representative):', fps);
await b.close();
