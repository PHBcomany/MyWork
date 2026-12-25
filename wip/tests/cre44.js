// cre44.js <страница> <куда> <номера классов> : герой на экране создания крупно
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const [, , page, out, cls] = process.argv;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); try { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.6 })).newPage(); p.on('pageerror', e => console.log('ERR', String(e.stack || e).slice(0, 300)));
  await p.addInitScript(() => localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'high' }))); await p.goto('http://127.0.0.1:8899/' + page); await p.waitForSelector('#clist .cbtn'); await p.waitForTimeout(1500);
  for (const c of cls.split(',')) { await p.evaluate(c => document.querySelector(`#clist .cbtn[data-i="${c}"]`).click(), c); await p.waitForTimeout(1800); await p.screenshot({ path: `${out}_${c}.png`, clip: { x: 380, y: 110, width: 400, height: 510 } }) }
} finally { await b.close(); } })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(1); });
