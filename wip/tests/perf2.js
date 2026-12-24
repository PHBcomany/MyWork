// perf2.js <page> <gfx> : draw calls, triangles, JS time of a frame at fixed spots (fake clock, seeded)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, gfx = 'high'] = process.argv;
const INIT = `(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: '${gfx}' })); } catch (e) {}
  const real = performance.now.bind(performance); window.__now = real; let T = 0; const q = []; let s = 977; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  performance.now = () => T; window.requestAnimationFrame = cb => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const c = q.splice(0); for (const f of c) f(T); } }; })();`;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 480, height: 270 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(INIT); await p.goto('file://' + page); await p.waitForTimeout(600);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); window.__step(3); }); await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const D = window.__dbg, real = D.R.render.bind(D.R), out = [];
    const meas = (name, view, spot, arg) => {
      D.R.render = real; if (D.cur !== D.views[view] || arg) D.go(view, arg); window.__step(3); if (spot) { D.P.pos.x = spot[0]; D.P.pos.z = spot[1]; } window.__step(4);
      const i = D.R.info.render, calls = i.calls, tri = i.triangles; D.R.render = () => {}; window.__step(30); const t0 = window.__now(); window.__step(120); const js = (window.__now() - t0) / 120; D.R.render = real; out.push([name, calls, tri, +js.toFixed(2)]);
    };
    meas('дом', 'home', [0, 1]); meas('двор', 'home', [0, 12]); meas('город ворота', 'city', [0, 78]); meas('город улица', 'city', [0, 45]); meas('город площадь', 'city', [0, 8]); meas('город дворец', 'city', [0, -55]); meas('этаж 1', 'dungeon', null, 1); meas('этаж 21', 'dungeon', null, 21); meas('этаж 31', 'dungeon', null, 31);
    return out;
  });
  console.log(gfx, page.split('/').pop()); for (const x of r) console.log('  ' + x.join(' | ')); if (errs.length) console.log(errs); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
