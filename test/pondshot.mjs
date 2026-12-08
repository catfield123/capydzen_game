import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(600);
// teleport capybara to pond edge to verify heal + see sparkles
await p.evaluate(() => {
  const g = window.__game;
  g.capybara.pos.set(20, 0, -10); // south edge of pond (pond at 20,-16 r7.5)
  g.capybara.hp = 40;
});
await p.waitForTimeout(2500);
const heal = await p.evaluate(() => {
  const g = window.__game;
  return { hp: +g.capybara.hp.toFixed(1), inPondHeal: g.capybara.hp > 40 };
});
console.log('heal test:', JSON.stringify(heal));
await p.screenshot({ path: 'shots/pond-heal.png' });
console.log('errors:', errs.length ? errs : 'none');
await b.close();
