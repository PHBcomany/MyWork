// desk41.js <page> <out> : hero screen, yard and house on small desktop windows
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const errs = [];
  try {
    const p = await b.newPage({ viewport: { width: 1366, height: 696 } }); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'mid' })); } catch (e) { } const D = Date.now, n = D(); Date.now = () => 1200000 * 1400 + 900000 + (D() - n); });
    await p.goto('file://' + page); await p.waitForTimeout(1500); console.log('заголовок окна:', await p.title()); await p.screenshot({ path: out + '_create1366.png' });
    await p.setViewportSize({ width: 1024, height: 697 }); await p.waitForTimeout(700); await p.screenshot({ path: out + '_create1024.png' });
    await p.setViewportSize({ width: 1366, height: 696 });
    await p.evaluate(() => { document.querySelector('#cname').value = 'Тестер'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(4500); await p.screenshot({ path: out + '_house.png' });
    await p.evaluate(() => { __dbg.P.pos.set(3.4, 0, -1.6); }); await p.waitForTimeout(1500); await p.screenshot({ path: out + '_hearth.png' });
    await p.evaluate(() => { __dbg.P.pos.set(0, 0, 9); }); await p.waitForTimeout(2000); await p.screenshot({ path: out + '_yard.png' });
    await p.setViewportSize({ width: 1000, height: 620 }); await p.waitForTimeout(600); await p.screenshot({ path: out + '_small.png' });
  } finally { await b.close(); }
  console.log('ошибки:', errs.length ? errs.join('\n') : 'нет');
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
