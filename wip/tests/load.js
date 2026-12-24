// load.js <page> [throttle] : how long each place takes to open, phone settings, script time only
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const [,, page, th = '1'] = process.argv;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  try { const c = await b.newContext({ viewport: { width: 480, height: 216 }, hasTouch: true, isMobile: true }); const p = await c.newPage(); p.on('pageerror', e => console.log('ОШИБКА', String(e).slice(0, 300)));
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) { } const q = []; window.__raf = q; window.requestAnimationFrame = cb => { q.push(cb); return q.length; }; window.__step = () => { const a = q.splice(0); for (const f of a) f(performance.now()); }; });
    const cdp = await c.newCDPSession(p); if (+th > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: +th });
    const t0 = Date.now(); await p.goto('file://' + page); const load = Date.now() - t0;
    const r = await p.evaluate(() => { const o = {}, T = (n, f) => { const t = performance.now(); f(); o[n] = Math.round(performance.now() - t); }; T('первый кадр', () => __step()); T('создать героя и двор', () => { document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); }); T('двор, первый кадр', () => __step()); T('двор, второй кадр', () => __step());
      T('город', () => __dbg.go('city')); T('город, первый кадр', () => __step()); T('город, второй кадр', () => __step()); T('снова двор', () => __dbg.go('home')); T('снова двор, кадр', () => __step()); T('снова город', () => __dbg.go('city')); T('снова город, кадр', () => __step()); T('этаж 1', () => __dbg.go('dungeon', 1)); T('этаж 1, кадр', () => __step()); T('этаж 1, второй кадр', () => __step()); return o; });
    console.log('загрузка страницы', load, JSON.stringify(r));
  } finally { await b.close(); } })().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
