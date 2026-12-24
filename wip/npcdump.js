const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const page = process.argv[2];
const INIT = `(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low', daynight:false })); } catch (e) {}
  let T = 0; const q = []; let __s = 20241224; Math.random = () => { __s = (__s * 1664525 + 1013904223) >>> 0; return __s / 4294967296; };
  performance.now = () => T; window.requestAnimationFrame = (cb) => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const cbs = q.splice(0); for (const cb of cbs) cb(T); } }; })();`;
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  try {
    const p = await (await browser.newContext({ viewport: { width: 640, height: 360 } })).newPage();
    p.on('pageerror', e => console.log('ERR', String(e).slice(0, 200)));
    await p.addInitScript(INIT); await p.goto('file://' + page); await p.waitForTimeout(800);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т0'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const D = window.__dbg; D.R.render = () => {}; D.go('city'); __step(5); D.P.pos.set(-52, 0, 30); const res = [];
      const V = D.views.city.info(); const f = v => +(v || 0).toFixed(2);
      for (let k = 0; k < 4; k++) { __step(60); const row = [];
        for (const n of V.npcs) { const m = n.m, d = Math.hypot(m.position.x + 52, m.position.z - 30); if (d > 14) continue; const u = m.userData; row.push([n.name, n.role, 'cls=' + u.cls, 'rx' + f(m.rotation.x), 'rz' + f(m.rotation.z), 'upx' + f(u.up.rotation.x), 'upz' + f(u.up.rotation.z), 'root' + (u.root ? f(u.root.rotation.x) : '-'), 'run' + f(u.run), 'jb' + f(u.jb), 'sw' + f(u.sw), 'cs' + f(u.cs), 'hi' + f(u.hi), 'lL' + f(u.lL.rotation.x), 'pos' + f(m.position.x) + ',' + f(m.position.y) + ',' + f(m.position.z)].join(' ')); }
        res.push(row); } return res; });
    r.forEach((x, i) => { console.log('--', i); x.forEach(y => console.log(y)); });
  } finally { await browser.close(); }
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
