import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.log('PAGEERROR:', e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(500);
// Force a NORMAL wave (not chase): wave=4, warning->wave
await p.evaluate(() => { const g = window.__game; g.wave = 4; g.phase = 'warning'; g.phaseTimer = 0.01; });
// Move capybara toward center so geese close in
await p.waitForTimeout(6000);
let maxF = 0, maxB = 0, fired = false;
for (let i = 0; i < 30; i++) {
  await p.waitForTimeout(500);
  const s = await p.evaluate(() => {
    const g = window.__game;
    const geese = g.enemies.filter(e => e.type==='goose');
    return {
      phase: g.phase,
      feather: g.shots.filter(x=>x.kind==='feather').length,
      bolt: g.shots.filter(x=>x.kind==='bolt').length,
      geese: geese.length,
      gooseDist: geese.length ? Math.min(...geese.map(e=>Math.hypot(e.pos.x-g.capybara.pos.x,e.pos.z-g.capybara.pos.z))) : 999,
      towerDist: g.towers.length ? Math.min(...g.towers.map(t=>Math.hypot(t.pos.x-g.capybara.pos.x,t.pos.z-g.capybara.pos.z))) : 999,
    };
  });
  maxF=Math.max(maxF,s.feather); maxB=Math.max(maxB,s.bolt);
  if (s.feather>0||s.bolt>0) fired=true;
  if (i%6===0) console.log(i, JSON.stringify(s));
}
console.log('MAX feather:', maxF, 'bolt:', maxB, 'fired:', fired);
// Croc hp at wave 4 is n/a; force chase to check croc
await p.evaluate(() => { const g=window.__game; g.wave=6; g.phase='warning'; g.phaseTimer=0.01; });
await p.waitForTimeout(3000);
const croc = await p.evaluate(()=>{const g=window.__game;const c=g.enemies.find(e=>e.type==='croc');return c?{hp:Math.round(c.hp),max:Math.round(c.maxHp)}:'none';});
console.log('croc:', JSON.stringify(croc));
await p.screenshot({ path: 'shots/verify4.png' });
await b.close();
