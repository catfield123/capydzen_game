import { firefox } from 'playwright';
const b = await firefox.launch({ headless: true });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const p = await ctx.newPage();
await p.route('**/*', r => { const u = r.request().url(); (u.startsWith('http://localhost')||u.startsWith('data:')) ? r.continue() : r.abort(); });
await p.addInitScript(() => {
  window.Telegram = { WebApp: { ready(){}, expand(){}, onEvent(){}, lockOrientation(){}, requestFullscreen(){return{catch(){}}}, initDataUnsafe:{user:{language_code:'ru'}} } };
});
await p.goto('http://localhost:4173/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
const bb = await p.evaluate(() => { const r = document.querySelector('[data-act="play"]').getBoundingClientRect(); return { x: r.x + r.width/2, y: r.y + r.height/2 }; });
await p.touchscreen.tap(bb.x, bb.y);
await p.waitForTimeout(800);
// for several finger positions, check where the joystick base actually renders
for (const [sx, sy] of [[100, 600], [300, 200], [200, 700]]) {
  const r = await p.evaluate(([x, y]) => {
    const el = document.elementFromPoint(x, y);
    el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 5, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true, isPrimary: true }));
    const base = document.getElementById('joystick-base');
    const rect = base.getBoundingClientRect();
    const cx = rect.x + rect.width / 2, cy = rect.y + rect.height / 2;
    window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 5, pointerType: 'touch', clientX: x, clientY: y, bubbles: true }));
    return { want: [x, y], got: [Math.round(cx), Math.round(cy)] };
  }, [sx, sy]);
  const off = Math.hypot(r.want[0] - r.got[0], r.want[1] - r.got[1]);
  console.log(`finger ${JSON.stringify(r.want)} -> stick drawn at ${JSON.stringify(r.got)}  off=${off.toFixed(0)}px`);
}
await b.close();
