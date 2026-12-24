// Проверка схемы города: зазоры между домами, доступность дверей по широкому проходу, маршруты жителей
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
    p.on('pageerror', e => console.log('ERR', String(e.stack || e).slice(0, 300)));
    await p.addInitScript(INIT); await p.goto('file://' + page); await p.waitForTimeout(800);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т0'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const D = window.__dbg; D.R.render = () => {}; D.go('city'); __step(3); const V = D.views.city, I = V.info(), out = { gaps: [], doors: [], routes: [], lamps: [] };
      const B = I.MAP.bld.map(b => [b[0] - .35, b[1] + .35, b[2] - .35, b[3] + .35]); // по краю цоколя
      const name = i => { const b = I.MAP.bld[i], cx = (b[0] + b[1]) / 2, cz = (b[2] + b[3]) / 2; const q = I.MAP.poi.find(q => Math.abs(q[0] - cx) < 10 && Math.abs(q[1] - cz) < 10); return `${b[4] && q ? q[2] : 'дом'}(${cx.toFixed(0)},${cz.toFixed(0)})`; };
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j], gx = Math.max(a[0] - b[1], b[0] - a[1]), gz = Math.max(a[2] - b[3], b[2] - a[3]); const g = gx > 0 && gz > 0 ? Math.hypot(gx, gz) : Math.max(gx, gz); if (g < 4.2) out.gaps.push([+g.toFixed(2), name(i), name(j)]); }
      out.gaps.sort((a, b) => a[0] - b[0]);
      // волна по сетке 0.4 с запасом: проход считается, если в нём свободен круг радиуса rad
      const step = .4, W = 86, N0 = -96, S0 = 86, nx = Math.round(2 * W / step), nz = Math.round((S0 - N0) / step);
      const wave = rad => { const free = new Uint8Array(nx * nz), pts = []; for (let k = 0; k < 8; k++) pts.push([Math.cos(k * Math.PI / 4) * rad, Math.sin(k * Math.PI / 4) * rad]); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = -W + i * step, z = N0 + j * step; let ok = !V.blocked(x, z); if (ok && rad) for (const q of pts) if (V.blocked(x + q[0], z + q[1])) { ok = false; break; } free[j * nx + i] = ok ? 1 : 0; }
        const seen = new Uint8Array(nx * nz), q = [Math.round((78 - N0) / step) * nx + Math.round(W / step)]; seen[q[0]] = 1; while (q.length) { const c = q.pop(), i = c % nx, j = (c / nx) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= nx || y >= nz) continue; const d = y * nx + x; if (free[d] && !seen[d]) { seen[d] = 1; q.push(d); } } } return seen; };
      const wide = wave(1.1), slim = wave(0); out.dbg = [wide.reduce((a, b) => a + b, 0), slim.reduce((a, b) => a + b, 0), V.blocked(0, 78), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => V.blocked(Math.cos(k * Math.PI / 4) * 1.1, 78 + Math.sin(k * Math.PI / 4) * 1.1))];
      const near = (s, x, z, r) => { for (let j = Math.floor((z - r - N0) / step); j <= (z + r - N0) / step; j++) for (let i = Math.floor((x - r + W) / step); i <= (x + r + W) / step; i++) if (i >= 0 && j >= 0 && i < nx && j < nz && s[j * nx + i]) return true; return false; };
      const doors = I.MAP.poi.filter(q => !['castle', 'fountain', 'gate'].includes(q[2]));
      for (const q of doors) { const w = near(wide, q[0], q[1], 1.6), s = near(slim, q[0], q[1], .5); out.doors.push([q[2], w ? 'широкий' : 'УЗКИЙ', s ? 'ok' : 'НЕТ ПУТИ']); }
      const { NODES, EDG } = V.__nodes(); for (const [a, b] of EDG) { const A = NODES[a], C = NODES[b], L = Math.hypot(C[0] - A[0], C[1] - A[1]); for (let t = 0; t <= L; t += .4) { const x = A[0] + (C[0] - A[0]) * t / L, z = A[1] + (C[1] - A[1]) * t / L; if (V.blocked(x, z)) { const d = V.dbg(x, z); out.routes.push([a + '-' + b, +x.toFixed(1), +z.toFixed(1), 'стен ' + d.w.length + ', круглых ' + d.c.map(c => c.map(v => +v.toFixed(1)).join('/')).join(' ')]); break; } } }
      for (const n of I.npcs) if (n.role === 'quest' && V.blocked(n.home.x, n.home.z)) out.lamps.push(n.name + ' стоит в препятствии');
      return out; });
    console.log('отладка', JSON.stringify(r.dbg)); console.log('Зазоры меньше 4.2:'); r.gaps.forEach(g => console.log('  ', g.join('  ')));
    console.log('Двери:', r.doors.filter(d => d[1] !== 'широкий' || d[2] !== 'ok').map(d => d.join(' ')).join('; ') || 'все ' + r.doors.length + ' доступны по проходу шириной не меньше 2.8');
    console.log('Маршруты с препятствием:'); r.routes.forEach(g => console.log('  ', g.join('  '))); console.log(r.lamps.join('\n'));
  } finally { await browser.close(); }
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
