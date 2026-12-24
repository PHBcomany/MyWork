// tap2.js <page> : подсказка действия при пальце на джойстике, что именно приходит странице
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const [,, page] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 740, height: 360 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36' });
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ошибка', String(e).slice(0, 200)));
  await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) { } window.__ev = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointerdown', 'pointerup', 'pointercancel', 'click']) addEventListener(k, e => window.__ev.push(k + ' ' + ((e.target.id && '#' + e.target.id) || e.target.className || e.target.tagName) + (e.changedTouches ? ' n' + e.changedTouches.length + ' id' + [...e.changedTouches].map(t => t.identifier) : '')), true); });
  await p.goto('file://' + page); await p.waitForSelector('#clist .cbtn'); await p.waitForTimeout(1000);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); const D = window.__dbg; for (const k of Object.keys(D.views.home.lots)) D.DB.acc.own[k] = 1; D.go('home'); }); await p.waitForTimeout(2500);
  const cdp = await ctx.newCDPSession(p), send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints }).catch(e => console.log('отказ', type, String(e).slice(0, 120)));
  await p.evaluate(() => { window.__dbg.P.pos.set(-4.5, window.__dbg.P.pos.y, -1.9); }); await p.waitForTimeout(700);
  const h = await p.evaluate(() => { const e = document.querySelector('#hhint'), r = e.getBoundingClientRect(); return { t: e.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2 }; }), J = { x: 120, y: 270, id: 1 };
  await p.evaluate(() => window.__ev.length = 0); await send('touchStart', [J]); await p.waitForTimeout(100); await send('touchStart', [J, { x: h.x, y: h.y, id: 2 }]); await p.waitForTimeout(80); await send('touchEnd', [{ x: h.x, y: h.y, id: 2 }]); await p.waitForTimeout(600);
  console.log(h.t, '| открыто:', await p.evaluate(() => document.querySelector('#inv').classList.contains('on')), '| события:', (await p.evaluate(() => window.__ev)).join(' ; ')); await b.close();
})().catch(e => { console.error('СБОЙ', e && e.stack || e); process.exit(1); });
