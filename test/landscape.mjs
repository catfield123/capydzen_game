import { firefox } from 'playwright';

const b = await firefox.launch({ headless: true });
let failures = 0;
const check = (name, cond, detail = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
  if (!cond) failures++;
};

const tgInit = () => {
  window.Telegram = {
    WebApp: {
      ready() {}, expand() {}, onEvent() {},
      lockOrientation() {},
      requestFullscreen() { return Promise.resolve(); },
      safeAreaInset: { top: 50, left: 0, right: 0, bottom: 0 },
      initDataUnsafe: { user: { language_code: 'ru' } },
    },
  };
};

async function open(viewport, telegram) {
  const ctx = await b.newContext({ viewport, hasTouch: true });
  if (telegram) await ctx.addInitScript(tgInit);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.route('**/*', (r) => {
    const u = r.request().url();
    (u.startsWith('http://localhost') || u.startsWith('data:')) ? r.continue() : r.abort();
  });
  await p.goto('http://localhost:4173/', { waitUntil: 'load' });
  await p.waitForTimeout(1400);
  return { ctx, p, errs };
}

async function menuFit(p) {
  return p.evaluate(() => {
    const menu = document.querySelector('.menu-screen');
    const r = menu.getBoundingClientRect();
    const vw = innerWidth, vh = innerHeight;
    const nodes = [...menu.querySelectorAll('button, .game-title, .game-subtitle, .menu-oranges, .menu-best')];
    const clipped = nodes.filter((el) => {
      const q = el.getBoundingClientRect();
      return q.width > 0 && (q.left < -0.5 || q.top < -0.5 || q.right > vw + 0.5 || q.bottom > vh + 0.5);
    }).map((el) => el.dataset.act || el.className);
    return {
      scrolls: menu.scrollHeight > menu.clientHeight + 2,
      scrollW: menu.scrollWidth > menu.clientWidth + 2,
      clipped,
      info: { sw: menu.scrollWidth, cw: menu.clientWidth, sh: menu.scrollHeight, ch: menu.clientHeight },
      rect: [Math.round(r.width), Math.round(r.height)],
      rotated: document.body.classList.contains('rotated'),
      compact: document.body.classList.contains('landscape-compact'),
      transform: getComputedStyle(document.getElementById('app')).transform,
    };
  });
}

// 1) Telegram portrait -> virtual landscape immediately; menu fits without scroll
{
  const { ctx, p, errs } = await open({ width: 390, height: 844 }, true);
  const m = await menuFit(p);
  check('TG portrait: rotated virtual landscape', m.rotated, JSON.stringify({ rect: m.rect, compact: m.compact }));
  check('TG portrait: landscape-compact', m.compact);
  check('TG portrait: menu does not scroll', !m.scrolls && !m.scrollW, JSON.stringify(m.info));
  check('TG portrait: no menu element clipped', m.clipped.length === 0, m.clipped.join(','));

  // flip to other side: gamma < 0 => phone top edge left => rotate(+90deg)
  await p.evaluate(() => {
    const ev = new Event('deviceorientation');
    Object.defineProperty(ev, 'gamma', { value: -80 });
    Object.defineProperty(ev, 'beta', { value: 5 });
    window.dispatchEvent(ev);
  });
  await p.waitForTimeout(180);
  await p.evaluate(() => {
    const ev = new Event('deviceorientation');
    Object.defineProperty(ev, 'gamma', { value: -82 });
    Object.defineProperty(ev, 'beta', { value: 5 });
    window.dispatchEvent(ev);
  });
  await p.waitForTimeout(150);
  const flipped = await p.evaluate(() => {
    const t = getComputedStyle(document.getElementById('app')).transform;
    return {
      transform: t,
      chromeLeft: getComputedStyle(document.documentElement).getPropertyValue('--chrome-left').trim(),
      chromeRight: getComputedStyle(document.documentElement).getPropertyValue('--chrome-right').trim(),
      side: window.__game.orientation.side,
    };
  });
  check('flip left: side=left', flipped.side === 'left', JSON.stringify(flipped));
  check('flip left: transform is rotate(+90)', /matrix\(0, 1, -1, 0/.test(flipped.transform), flipped.transform);
  check('flip left: chrome moved to left edge', parseFloat(flipped.chromeLeft) > 0 && parseFloat(flipped.chromeRight) === 0, JSON.stringify(flipped));
  const m2 = await menuFit(p);
  check('flip left: menu still fits', !m2.scrolls && m2.clipped.length === 0, JSON.stringify(m2));

  // flip back: gamma > 0 => rotate(-90deg), chrome on right
  for (const g of [70, 72]) {
    await p.evaluate((gamma) => {
      const ev = new Event('deviceorientation');
      Object.defineProperty(ev, 'gamma', { value: gamma });
      Object.defineProperty(ev, 'beta', { value: 5 });
      window.dispatchEvent(ev);
    }, g);
    await p.waitForTimeout(150);
  }
  const back = await p.evaluate(() => ({
    side: window.__game.orientation.side,
    chromeLeft: getComputedStyle(document.documentElement).getPropertyValue('--chrome-left').trim(),
    chromeRight: getComputedStyle(document.documentElement).getPropertyValue('--chrome-right').trim(),
  }));
  check('flip right: side=right', back.side === 'right', JSON.stringify(back));
  check('flip right: chrome on right edge', parseFloat(back.chromeRight) > 0 && parseFloat(back.chromeLeft) === 0, JSON.stringify(back));

  // play still works after flip (tap play via transformed rect)
  const bb = await p.evaluate(() => {
    const r = document.querySelector('[data-act="play"]').getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  await p.touchscreen.tap(bb.x, bb.y);
  await p.waitForTimeout(600);
  check('play button works in rotated view', await p.evaluate(() => window.__game.state === 'playing'));
  check('TG portrait: no page errors', errs.length === 0, errs.join('; '));
  await ctx.close();
}

// 2) real landscape phones (Telegram lock worked / normal mobile browser): menu fits
for (const vp of [{ width: 844, height: 390 }, { width: 568, height: 320 }, { width: 667, height: 375 }]) {
  const { ctx, p, errs } = await open(vp, true);
  const m = await menuFit(p);
  check(`real landscape ${vp.width}x${vp.height}: not rotated`, !m.rotated);
  check(`real landscape ${vp.width}x${vp.height}: compact`, m.compact);
  check(`real landscape ${vp.width}x${vp.height}: menu does not scroll`, !m.scrolls && !m.scrollW, JSON.stringify(m.info));
  check(`real landscape ${vp.width}x${vp.height}: no menu element clipped`, m.clipped.length === 0, m.clipped.join(','));
  check(`real landscape ${vp.width}x${vp.height}: no page errors`, errs.length === 0, errs.join('; '));
  await ctx.close();
}

// 3) desktop landscape window stays normal (not compact when tall enough)
{
  const { ctx, p } = await open({ width: 1280, height: 800 }, false);
  const m = await menuFit(p);
  check('desktop 1280x800: normal layout', !m.rotated && !m.compact);
  await ctx.close();
}

await b.close();
console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL PASS');
process.exit(failures ? 1 : 0);
