const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  await Promise.all([['now41.html', 'low'], ['now.html', 'low'], ['now.html', 'high']].map(async ([page, g]) => { const c = await b.newContext({ viewport: { width: 1000, height: 560 } }), p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await p.addInitScript(g => localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })), g); await p.goto('file:///tmp/qa/town/' + page); await p.waitForTimeout(900); await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Лира'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(900);
    await p.evaluate(() => { __dbg.go('city'); __dbg.P.pos.set(0, 0, 6); }); await p.waitForTimeout(6000); await p.screenshot({ path: `/tmp/qa/town/lamp_${page.replace('.html', '')}_${g}.png` }); console.log(page, g, errs); }));
  await b.close(); })();
