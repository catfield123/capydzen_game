import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.log('PAGEERROR:', e.message));
p.on('console', m => { const t=m.text(); if(t.includes('FIRE')||t.includes('DBG')) console.log(t); });
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(500);
await p.evaluate(() => { const g = window.__game; g.wave = 4; g.phase = 'warning'; g.phaseTimer = 0.01; });
await p.waitForTimeout(5000);
// Patch fireFeather to log, and watch shootCd over time
const r = await p.evaluate(async () => {
  const g = window.__game;
  const goose = g.enemies.find(e => e.type === 'goose');
  if (!goose) return 'no goose';
  const log = [];
  // Wrap onShoot
  const origShoot = goose.onShoot;
  goose.onShoot = (pos, dir) => { log.push('onShoot CALLED dist='+Math.hypot(pos.x-g.capybara.pos.x,pos.z-g.capybara.pos.z).toFixed(1)); origShoot(pos,dir); };
  const samples = [];
  for (let i=0;i<10;i++){
    await new Promise(r=>setTimeout(r,400));
    samples.push({cd:+goose.shootCd.toFixed(2), dist:+Math.hypot(goose.pos.x-g.capybara.pos.x,goose.pos.z-g.capybara.pos.z).toFixed(1), shots:g.shots.length, alive:goose.alive});
  }
  return { log, samples };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
