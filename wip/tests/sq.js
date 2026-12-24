// sq.js <page> <out>: площадь с фонтаном днём, несколько видов
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const [, , page, out] = process.argv; const PL = [[0, 34], [-9, 30], [9, 40], [0, 22]];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  await Promise.all(PL.map(async ([x, z], i) => { if (i > 2) return; const c = await b.newContext({ viewport: { width: 1000, height: 560 } }), p = await c.newPage();
    await p.addInitScript(() => { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'mid', daynight: false })); }); await p.goto('file://' + page); await p.waitForTimeout(900); await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Лира'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(900);
    await p.addStyleTag({ content: '.ui,#cmap,#mtog,.side,.hint,#toast,#fl,#unit,.hud,#mpbar,#chatb{display:none!important}' }); await p.evaluate(([x, z]) => { __dbg.go('city'); __dbg.P.pos.set(x, 0, z); }, [x, z]); await p.waitForTimeout(9000); await p.screenshot({ path: `${out}_${i}.png`, timeout: 60000 }); }));
  await b.close(); })();
