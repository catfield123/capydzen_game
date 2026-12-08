import { firefox } from 'playwright';
import path from 'path';
const b = await firefox.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto('file://' + path.resolve('test/ogcard.html'), { waitUntil: 'load' });
await p.waitForTimeout(400);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('og.png saved');
