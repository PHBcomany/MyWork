// win.js <page> <out> : pictures of the main windows on desktop and phone
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const errs = [];
  const one = async (tag, o) => {
    const c = await b.newContext(o), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await p.goto('file://' + page); await p.waitForTimeout(1200);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Арвен'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(1500);
    await p.evaluate(() => { const S = window.__dbg.S; S.store.gold = 900; ['mint', 'copper', 'iron', 'ess'].forEach(k => S.store[k] = 12); });
    const shots = [['eq', () => document.querySelector('#mbag').click()], ['bag', () => document.querySelector('#inv [data-t="bag"]').click()], ['tal', () => document.querySelector('#inv [data-t="tal"]').click()]];
    for (const [n, f] of shots) { await p.evaluate(f); await p.waitForTimeout(500); await p.screenshot({ path: `${out}_${tag}_${n}.png` }); }
    await p.evaluate(() => { document.querySelector('#invx').click(); window.__dbg.go('city'); }); await p.waitForTimeout(1500);
    await p.evaluate(() => { const D = window.__dbg, I = D.views.city.__inter(), it = I.find(i => /Лавка товаров/.test(i.label)); D.P.pos.set(it.p.x, 0, it.p.z); it.act(); }); await p.waitForTimeout(700); await p.screenshot({ path: `${out}_${tag}_vend.png` });
    await c.close();
  };
  await Promise.all([one('d', { viewport: { width: 1280, height: 720 } }), one('m', { viewport: { width: 800, height: 360 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36' })]);
  console.log(JSON.stringify([...new Set(errs)])); await b.close();
})();
