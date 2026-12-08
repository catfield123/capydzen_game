/** Speed probe: measures sim-time vs real-time and actual entity speeds. */
import { firefox } from 'playwright';

const URL = process.argv[2] ?? 'http://localhost:4173/';
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.route('**/*', (r) => {
  const u = r.request().url();
  if (u.startsWith('http://localhost') || u.startsWith('data:')) r.continue(); else r.abort();
});
await page.goto(URL, { waitUntil: 'load' });
await page.waitForTimeout(1500);
await page.click('[data-act="play"]');
await page.waitForTimeout(300);

// Hold W for 3 seconds, sampling position & sim time.
await page.keyboard.down('w');
const samples = [];
const t0 = Date.now();
for (let i = 0; i < 7; i++) {
  await page.waitForTimeout(500);
  samples.push(await page.evaluate(() => {
    const g = window.__game;
    return {
      real: +( (performance.now()) / 1000 ).toFixed(2),
      runTime: +g.runTime.toFixed(2),
      posX: +g.capybara.pos.x.toFixed(2),
      posZ: +g.capybara.pos.z.toFixed(2),
      speed: +Math.hypot(g.capybara.vel.x, g.capybara.vel.z).toFixed(2),
      stateSpeed: g.capybara.stats.speed,
      enemies: g.enemies.length,
      hp: Math.round(g.capybara.hp),
      fps: +g.fpsEma.toFixed(1),
    };
  }));
}
await page.keyboard.up('w');
console.log('=== movement/sim samples (500ms apart) ===');
for (const s of samples) console.log(JSON.stringify(s));

// Ratio: sim time advanced / real time advanced
const dt = samples[samples.length - 1].runTime - samples[0].runTime;
const dist = Math.hypot(samples[6].posX - samples[0].posX, samples[6].posZ - samples[0].posZ);
console.log(`sim advanced ${dt}s over ~3s real => ratio ${(dt / 3).toFixed(2)}x`);
console.log(`distance ${dist.toFixed(1)} units over 3s => ${ (dist/3).toFixed(1) } u/s`);

// Idle death test: stand still in the middle, measure HP drain.
await page.evaluate(() => { const g = window.__game; g.capybara.pos.set(0, 0, 0); g.capybara.vel.set(0,0,0); });
const hpLog = [];
for (let i = 0; i < 12; i++) {
  await page.waitForTimeout(1000);
  hpLog.push(await page.evaluate(() => {
    const g = window.__game;
    return { t: +g.runTime.toFixed(1), hp: Math.round(g.capybara.hp), enemies: g.enemies.length, phase: g.phase, state: g.state };
  }));
}
console.log('=== idle HP drain ===');
for (const h of hpLog) console.log(JSON.stringify(h));
await browser.close();
