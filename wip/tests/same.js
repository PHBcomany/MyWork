// same.js <page>: одинаковый поход даёт одинаковый этаж: на свежей странице, на странице, где уже строили другие этажи, и на другой графике
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const page = process.argv[2];
const FL = [1, 2, 5, 9, 10, 13, 24, 36, 47, 58, 66, 79];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const errs = [], R = [];
  const open = async gfx => { const c = await b.newContext({ viewport: { width: 640, height: 360 } }), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(g => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) { } window.requestAnimationFrame = () => 0; }, gfx); await p.goto('file://' + page); await p.waitForTimeout(600);
    await p.evaluate(() => { document.querySelector('#cname').value = 'Тест'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(400); return p; };
  const key = (p, f) => p.evaluate(f => { const D = __dbg; D.P.dead = true; D.CO.want = { sd: 123456 }; D.go('dungeon', f); return D.CO.fk + ' врагов ' + D.views.dungeon.foes.length; }, f);
  const A = await open('high'), a = {}; for (const f of FL) a[f] = await key(A, f);
  const B = await open('low'), bb = {}; for (const f of FL.slice().reverse()) bb[f] = await key(B, f);
  const c = {}; for (const f of [2, 24, 58]) { const C = await open('mid'); c[f] = await key(C, f); await C.context().close(); }
  let bad = 0; for (const f of FL) { const ok = a[f] === bb[f] && (!c[f] || c[f] === a[f]); if (!ok) bad++; console.log((ok ? 'ok  ' : 'BAD ') + 'этаж ' + f + ': ' + a[f] + (ok ? '' : ' | ' + bb[f] + ' | ' + c[f])); }
  console.log('другой поход даёт другой этаж:', await A.evaluate(() => { __dbg.P.dead = true; __dbg.CO.want = { sd: 999 }; __dbg.go('dungeon', 2); return __dbg.CO.fk; }));
  console.log(bad ? bad + ' не совпали' : 'все совпали', 'ошибки', errs); await b.close(); })();
