// fresh.js <page> [touch] : very first start, nothing saved
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const [,, page, t] = process.argv;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  try { const c = await b.newContext(t ? { viewport: { width: 915, height: 412 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 696 } }); const p = await c.newPage(); p.on('pageerror', e => console.log('ОШИБКА', String(e.stack || e).slice(0, 700))); p.on('console', m => { if (m.type() === 'error') console.log('C', m.text().slice(0, 200)); });
    await p.goto('file://' + page); await p.waitForTimeout(3500); console.log(t || 'pc', 'dbg', await p.evaluate(() => typeof window.__dbg), 'классов', await p.evaluate(() => document.querySelectorAll('#clist .cbtn').length), 'касания', await p.evaluate(() => document.body.classList.contains('touch')));
  } finally { await b.close(); } })().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
