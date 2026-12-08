import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
await p.click('[data-act="play"]');
await p.waitForTimeout(1500);
// Manually call updateBar and inspect immediately
const r = await p.evaluate(() => {
  const g = window.__game;
  const cap = g.capybara;
  cap.hp = 50;
  cap.updateBar();
  return {
    hpFrac: cap.hp / cap.stats.maxHp,
    fillScaleX: +cap.bar.fill.scale.x.toFixed(3),
    fillVisible: cap.bar.fill.visible,
    groupVisible: cap.bar.group.visible,
    groupParentChain: (() => { let o = cap.bar.group, arr=[]; while(o){arr.push(o.type||o.name); o=o.parent;} return arr.join('<-'); })(),
    fillMaterialOpacity: cap.bar.fill.material.opacity,
    fillMapImage: cap.bar.fill.material.map ? (cap.bar.fill.material.map.image ? 'hasImage' : 'noImage') : 'noMap',
  };
});
console.log(JSON.stringify(r, null, 1));
await p.screenshot({ path: 'shots/bar-test.png' });
await b.close();
