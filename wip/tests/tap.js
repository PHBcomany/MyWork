// tap.js <page> [mode] : the hint must fire once per tap, alone and with the joystick held
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const errs = [], out = {};
  const ctx = await b.newContext({ viewport: { width: 740, height: 360 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36' });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) {} });
  await p.goto('file://' + page); await p.waitForTimeout(1800);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); const D = window.__dbg; for (const k of Object.keys(D.views.home.lots)) D.DB.acc.own[k] = 1; D.go('home'); });
  await p.waitForTimeout(2200);
  const cdp = await ctx.newCDPSession(p);
  const near = async () => { await p.evaluate(() => { window.__dbg.P.pos.set(-4.5, window.__dbg.P.pos.y, -1.9); }); await p.waitForTimeout(700); return p.evaluate(() => { const e = document.querySelector('#hhint'), r = e.getBoundingClientRect(); return { t: e.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2, on: e.classList.contains('on') }; }); };
  const st = () => p.evaluate(() => document.querySelector('#inv').classList.contains('on'));
  for (const joy of [0, 1]) {
    const h = await near(); out['hint' + joy] = h;
    if (joy) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 120, y: 270, id: 1 }] }); await p.waitForTimeout(60); }
    const J = joy ? [{ x: 120, y: 270, id: 1 }] : [];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [...J, { x: h.x, y: h.y, id: 2 }] }); await p.waitForTimeout(50);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: J.length ? [{ x: h.x, y: h.y, id: 2 }] : [] }); await p.waitForTimeout(500);
    out['open' + joy] = await st();
    if (joy) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await p.screenshot({ path: `tap${joy}.png` });
    await p.evaluate(() => { const x = document.querySelector('#invx'); if (x) x.click(); }); await p.waitForTimeout(400); out['closed' + joy] = !(await st());
  }
  out.errs = errs; console.log(JSON.stringify(out)); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
