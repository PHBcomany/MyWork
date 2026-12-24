// green.js <page> : find very bright green or white things in the town by night near given points; prints object colour and place
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  try {
    const p = await b.newPage({ viewport: { width: 480, height: 270 } });
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) { } });
    await p.goto('file://' + page); await p.waitForTimeout(1200);
    await p.evaluate(() => { document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(800);
    await p.evaluate(() => __dbg.go('city')); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => {
      const sc = __dbg.views.city.sc, out = [], v = new THREE.Vector3(), c = new THREE.Color(), m4 = new THREE.Matrix4(); sc.updateMatrixWorld(true);
      sc.traverse(o => {
        if (!o.isMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material, g = o.geometry, C = g.attributes.color, pos = g.attributes.position; if (!pos) return;
        const bright = (r, g2, b2) => (g2 > .75 && r < .75 && b2 < .6) || (r > .93 && g2 > .93 && b2 > .93);
        if (o.isInstancedMesh) return;
        if (C) { let last = ''; for (let i = 0; i < pos.count; i += 4) { const R = C.getX(i), G = C.getY(i), B = C.getZ(i); if (bright(R, G, B)) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); const k = v.x.toFixed(0) + ',' + v.y.toFixed(0) + ',' + v.z.toFixed(0) + ' ' + [R, G, B].map(q => q.toFixed(2)); if (k !== last) { out.push((m.type || '') + ' ' + k); last = k; } } } }
        else if (m.color) { c.copy(m.color); if (bright(c.r, c.g, c.b)) { o.getWorldPosition(v); out.push((o.name || '') + m.type + ' map ' + !!m.map + ' ' + v.x.toFixed(1) + ',' + v.y.toFixed(1) + ',' + v.z.toFixed(1) + ' ' + c.getHexString() + ' кол ' + pos.count); } }
      });
      return out;
    });
    const near = r.filter(s => { const q = s.match(/(-?[\d.]+),(-?[\d.]+),(-?[\d.]+)/); return q && (Math.abs(+q[1]) < 14 && +q[3] > 24 && +q[3] < 66 || Math.hypot(+q[1] + 52, +q[3] - 30) < 8); });
    console.log(r.length, near.length); console.log([...new Set(near)].slice(0, 60).join('\n'));
  } finally { await b.close(); }
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
