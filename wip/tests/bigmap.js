// bigmap.js <страница> <куда> : большая карта города
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const [, , page, out] = process.argv;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); try { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 })).newPage(); p.on('pageerror', e => console.log('ERR', String(e.stack || e).slice(0, 300)));
  await p.addInitScript(() => localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low', daynight: false }))); await p.goto('http://127.0.0.1:8899/' + page); await p.waitForSelector('#clist .cbtn'); await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="4"]').click(); document.querySelector('#cname').value = 'Лира'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(2200);
  await p.evaluate(() => { const D = __dbg; if (D.cur !== D.views.city) D.go('city'); D.P.pos.set(0, 0, 40) }); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelector('#cmap').click()); await p.waitForTimeout(600); await p.screenshot({ path: out });
} finally { await b.close(); } })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(1); });
