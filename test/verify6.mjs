import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(800);
await p.evaluate(() => { setInterval(() => { const c = document.querySelector('.upgrade-card'); if (c) c.click(); }, 300); });

// 1) Aura damages towers: teleport tower onto capybara
const aura = await p.evaluate(async () => {
  const g = window.__game;
  g.wave = 2; g.phase = 'warning'; g.phaseTimer = 0.01; // ensure towers spawn
  await new Promise(r => setTimeout(r, 3500));
  const t = g.towers[0];
  if (!t) return 'no tower';
  const hp0 = t.hp;
  // place tower right on the capybara
  t.pos.set(g.capybara.pos.x + 1, 0, g.capybara.pos.z);
  t.rig.group.position.copy(t.pos);
  await new Promise(r => setTimeout(r, 3000)); // aura pulses ~1.15s
  return { hp0, hp1: t.hp, damaged: t.hp < hp0 };
});
console.log('aura vs tower:', JSON.stringify(aura));

// 2) Dash damages tower
const dash = await p.evaluate(async () => {
  const g = window.__game;
  const t = g.towers[0];
  if (!t) return 'no tower (broken earlier?)';
  const hp0 = t.hp;
  // stand next to tower, face it, dash
  g.capybara.pos.set(t.pos.x - 2, 0, t.pos.z);
  g.capybara.tryDash(new (window.__game.capybara.pos.constructor === Object ? Object : Object)()); // noop guard
  return { hp0 };
}).catch(e => 'eval err: ' + e.message);
console.log('dash setup:', JSON.stringify(dash));

// 3) Bar alignment: check bar.group world rotation vs rig
const bars = await p.evaluate(() => {
  const g = window.__game;
  const e = g.enemies[0];
  if (!e) return 'no enemy';
  const cw = e.bar.group.matrixWorld.elements;
  // extract yaw of bar group in world
  const yaw = Math.atan2(cw[8], cw[10]);
  return { rigYaw: +e.rig.group.rotation.y.toFixed(2), barWorldYaw: +yaw.toFixed(2) };
});
console.log('bar counter-rot:', JSON.stringify(bars));
console.log('errors:', errs.length ? errs : 'none');
await b.close();
