// chars41.js <page> <out> : hero choice screen on phones and a laptop
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const [,, page, out] = process.argv;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const errs = [];
  try { const c = await b.newContext({ viewport: { width: 915, height: 412 }, hasTouch: true, isMobile: true }); const p = await c.newPage(); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.goto('file://' + page); await p.waitForTimeout(1200); await p.evaluate(() => { document.querySelector('#cname').value = 'Ольга'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForFunction(() => window.__dbg, null, { timeout: 15000 });
    for (const [i, n] of ['Мирра', 'Тестер'].entries()) { await p.evaluate(([i, n]) => { __dbg.go('create'); document.querySelector(`#clist .cbtn[data-i="${i * 3}"]`).click(); document.querySelector('#cname').value = n; document.querySelector('#cnew').requestSubmit(); }, [i, n]); await p.waitForTimeout(700); }
    await p.evaluate(() => __dbg.go('chars')); await p.waitForTimeout(3300); await p.screenshot({ path: out + '_chars915.png' });
    await p.setViewportSize({ width: 740, height: 360 }); await p.waitForTimeout(700); await p.screenshot({ path: out + '_chars740.png' });
    await p.evaluate(() => __dbg.go('create')); await p.waitForTimeout(900); await p.screenshot({ path: out + '_create740b.png' });
    await p.setViewportSize({ width: 915, height: 412 }); await p.waitForTimeout(700); await p.screenshot({ path: out + '_create915b.png' });
    await p.evaluate(() => { __dbg.go('chars'); document.body.classList.remove('touch'); }); for (const [w, h] of [[1024, 697], [1366, 696]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(800); await p.screenshot({ path: out + '_pc' + w + '.png' }); }
  } finally { await b.close(); } console.log('ошибки:', errs.length ? errs.join('\n') : 'нет'); })().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
