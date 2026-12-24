// ph41.js <page> <out> : phone 915x412 with real touches: hero screen, yard menu after Back, quest panel; prints what covers the menu button
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 915, height: 412 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1.3125, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 6) AppleWebKit/537.36 Chrome/113.0 Mobile Safari/537.36' });
    const p = await c.newPage(); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) { } });
    await p.goto('file://' + page); await p.waitForTimeout(1800); await p.screenshot({ path: out + '_create.png' }); for (const [w, h] of [[800, 360], [740, 360]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(700); await p.screenshot({ path: out + '_c' + w + '.png' }); } await p.setViewportSize({ width: 915, height: 412 }); await p.waitForTimeout(500);
    const over = await p.evaluate(() => { const R = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }; return { форма: R('#cnew'), классы: R('#clist'), описание: R('#cinfo'), заголовок: R('#ui-create h1'), всё: [...document.querySelectorAll('#ui-create>*')].map(e => (e.id || e.className || e.tagName) + ' ' + JSON.stringify([...['left', 'top', 'right', 'bottom'].map(k => Math.round(e.getBoundingClientRect()[k]))])) }; });
    console.log(JSON.stringify(over));
    await p.evaluate(() => { document.querySelector('#cname').value = 'Тестер'; });
    const f = await p.evaluate(() => { const r = document.querySelector('#cnew button').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    const t0 = Date.now(); await p.touchscreen.tap(f[0], f[1]); await p.waitForTimeout(3500);
    console.log('назад:', await p.evaluate(() => window.dgBack && window.dgBack()), 'подсказка:', await p.evaluate(() => document.querySelector('#toast').textContent)); await p.waitForTimeout(3300);
    const m = await p.evaluate(() => { const r = document.querySelector('#mtog').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return { x, y, top: document.elementsFromPoint(x, y).slice(0, 4).map(e => e.id || e.className || e.tagName) }; });
    console.log('кнопка меню', JSON.stringify(m)); await p.touchscreen.tap(m.x, m.y); await p.waitForTimeout(700);
    console.log('меню открыто:', await p.evaluate(() => document.body.classList.contains('mopen') + ' ' + getComputedStyle(document.querySelector('#micro')).visibility)); await p.screenshot({ path: out + '_menu.png' });
    await p.touchscreen.tap(m.x, m.y); await p.waitForTimeout(400); console.log('второе касание, открыто:', await p.evaluate(() => document.body.classList.contains('mopen')));
    if (await p.evaluate(() => !!window.__dbg)) { await p.evaluate(() => { __dbg.go('city'); }); await p.waitForTimeout(2500); await p.screenshot({ path: out + '_city.png' }); }
  } finally { await b.close(); }
  console.log('ошибки:', errs.length ? errs.join('\n') : 'нет');
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
