// reach.js <page> : walk (flood fill) from the start point to every person, door and object in the town and in the yard
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(1200);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(1200);
  const fill = async (view, x0, z0) => p.evaluate(([view, x0, z0]) => {
    const D = window.__dbg, V = D.views[view]; D.go(view);
    const bl = V.__blocked || V.blk, st = .4, seen = new Map(), q = [[0, 0]], key = (i, j) => i + ',' + j; seen.set('0,0', 1);
    while (q.length) { const [i, j] = q.pop(); for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = key(i + a, j + c); if (seen.has(k)) continue; const x = x0 + (i + a) * st, z = z0 + (j + c) * st; if (Math.abs(x) > 130 || Math.abs(z) > 130 || bl(x, z)) { seen.set(k, 0); continue; } seen.set(k, 1); q.push([i + a, j + c]); } }
    const pts = [...seen].filter(e => e[1]).map(e => { const [i, j] = e[0].split(',').map(Number); return [x0 + i * st, z0 + j * st]; });
    const I = (V.__inter || V.inter)(); const bad = [], far = []; for (const it of I) { let m = 1e9; for (const [x, z] of pts) { const d = Math.hypot(x - it.p.x, z - it.p.z); if (d < m) m = d; } if (m >= it.r) bad.push(it.label + ' ' + m.toFixed(1) + ' > ' + it.r); else if (m > it.r * .85) far.push(it.label + ' ' + m.toFixed(1) + '/' + it.r); }
    return { view, points: pts.length, things: I.length, bad, far };
  }, [view, x0, z0]);
  console.log(JSON.stringify(await fill('city', 0, 78))); console.log(JSON.stringify(await fill('home', 0, 12))); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
