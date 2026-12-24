// lamp5.js: ночной город в пяти местах, версии 41 и 42 рядом
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const PL = [[0, 6], [0, -20], [20, 14], [-24, 18], [0, 52], [0, -44]];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  await Promise.all(['now41.html', 'now.html'].map(async page => { const c = await b.newContext({ viewport: { width: 900, height: 500 } }), p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await p.addInitScript(() => { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'mid' })); const o = Date.now, t0 = o(); Date.now = () => (Math.floor(t0 / 1200000) * 1200 + 900) * 1000 + (o() - t0); window.__raf = window.requestAnimationFrame; let hold = 0; window.requestAnimationFrame = f => { if (window.__hold) { window.__q = f; return 1; } return window.__raf.call(window, f); }; }); await p.goto('file:///tmp/qa/town/' + page); await p.waitForTimeout(900); await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Лира'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(900);
    await p.addStyleTag({ content: '.ui,#cmap,#mtog,.side,.hint,#toast,#fl{opacity:0!important}' });
    await p.evaluate(() => { __dbg.go('city'); }); await p.waitForTimeout(1500);
    for (let i = 0; i < PL.length; i++) { await p.evaluate(([x, z]) => { __dbg.P.pos.set(x, 0, z); }, PL[i]); await p.waitForTimeout(4200); await p.screenshot({ path: `/tmp/qa/town/l5_${page.replace('.html', '')}_${i}.png`, timeout: 60000 }); } console.log(page, errs); }));
  await b.close(); })();
