// Ширина самого узкого места на лучшем пути от ворот до каждой двери торгового квартала
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const INIT = `(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low', daynight:false })); } catch (e) {}
  let T = 0; const q = []; let __s = 20241224; Math.random = () => { __s = (__s * 1664525 + 1013904223) >>> 0; return __s / 4294967296; };
  performance.now = () => T; window.requestAnimationFrame = (cb) => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const cbs = q.splice(0); for (const cb of cbs) cb(T); } }; })();`;
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader'] });
  try { for (const page of process.argv.slice(2)) {
    const p = await (await browser.newContext({ viewport: { width: 320, height: 200 } })).newPage();
    await p.addInitScript(INIT); await p.goto('file://' + page); await p.waitForTimeout(700);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т0'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(400);
    const r = await p.evaluate(() => { const D = window.__dbg; D.R.render = () => {}; D.go('city'); __step(3); const V = D.views.city, I = V.info();
      // расстояние до ближайшего препятствия считаем по спискам, а не пробами
      const { cW, cC } = I, S = .5, X0 = -31, Z0 = -11, nx = 125, nz = 194, clr = new Float32Array(nx * nz);
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = X0 + i * S, z = Z0 + j * S; let d = 3; for (const r of cW) { const dx = Math.max(r[0] - x, 0, x - r[1]), dz = Math.max(r[2] - z, 0, z - r[3]); const q = Math.hypot(dx, dz); if (q < d) d = q; } for (const c of cC) { const q = Math.hypot(x - c[0], z - c[1]) - c[2]; if (q < d) d = q; } clr[j * nx + i] = d; }
      const best = new Float32Array(nx * nz).fill(-1), start = Math.round((81 - Z0) / S) * nx + Math.round((0 - X0) / S), bk = Array.from({ length: 61 }, () => []); best[start] = clr[start]; bk[60].push(start);
      for (let b = 60; b > 0; b--) while (bk[b].length) { const c = bk[b].pop(), i = c % nx, j = (c / nx) | 0; for (const [a, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = i + a, y = j + q; if (x < 0 || y < 0 || x >= nx || y >= nz) continue; const d = y * nx + x, v = Math.min(best[c], clr[d]); if (v > best[d] + .01 && v > .3) { best[d] = v; bk[Math.min(b, Math.ceil(v * 20))].push(d); } } }
      const out = []; for (const q of I.MAP.poi) { if (Math.abs(q[0]) > 31 || ['fountain', 'gate', 'castle'].includes(q[2])) continue; let m = 0; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (Math.hypot(X0 + i * S - q[0], Z0 + j * S - q[1]) < 1.6) m = Math.max(m, best[j * nx + i]); out.push([q[2], +(m * 2).toFixed(1)]); } return out; });
    console.log(page.split('/').pop(), r.map(x => x.join(' ')).join(' | ')); await p.close(); }
  } finally { await browser.close(); }
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
