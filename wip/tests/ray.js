// ray.js <page> <out> : phone view of the street by night, finds neon green pixels and white balls and says what object is there
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  try {
    const c = await b.newContext({ viewport: { width: 915, height: 412 }, hasTouch: true, isMobile: true }); const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e).slice(0, 200)));
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) { } const n = Date.now(); window.__night = 0; Date.now = () => n + window.__night; const pn = performance.now.bind(performance); });
    await p.goto('file://' + page); await p.waitForTimeout(1200);
    await p.evaluate(() => { document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(700);
    await p.evaluate(() => __dbg.go('city')); await p.waitForTimeout(2200);
    const spots = [[4.4, 50], [4.4, 46], [4.4, 42], [-52, 34]];
    for (const [i, [x, z]] of spots.entries()) {
      await p.evaluate(([x, z]) => { const P = __dbg.P; P.pos.set(x, 0, z); }, [x, z]); await p.waitForTimeout(900);
      const f = `${out}_${i}.png`; await p.screenshot({ path: f });
      const hits = await p.evaluate(() => {
        const V = __dbg.views.city, cam = V.cam, R = new THREE.Raycaster(), res = [], seen = new Set(), gl = document.querySelector('#gl'), W = innerWidth, H = innerHeight;
        const cv = document.createElement('canvas'); cv.width = 305; cv.height = 137; const g = cv.getContext('2d');
        return new Promise(r => requestAnimationFrame(() => { __dbg.R && 0; g.drawImage(gl, 0, 0, 305, 137); const d = g.getImageData(0, 0, 305, 137).data; let any = 0;
          for (let y = 0; y < 137; y += 2) for (let x = 0; x < 305; x += 2) { const k = (y * 305 + x) * 4, a = d[k], q = d[k + 1], c2 = d[k + 2]; if (a + q + c2) any++; const green = q > 170 && a < q * .72 && c2 < q * .72, white = a > 235 && q > 235 && c2 > 235; if (!green && !white) continue;
            R.setFromCamera(new THREE.Vector2(x / 305 * 2 - 1, 1 - y / 137 * 2), cam); const h = R.intersectObjects(V.sc.children, true).filter(o => o.object.visible)[0]; if (!h) continue; const m = Array.isArray(h.object.material) ? h.object.material[0] : h.object.material; const key = (green ? 'зелёный ' : 'белый ') + h.point.x.toFixed(0) + ',' + h.point.y.toFixed(0) + ',' + h.point.z.toFixed(0) + ' ' + m.type + ' ' + (m.color ? m.color.getHexString() : '') + ' em ' + (m.emissive ? m.emissive.getHexString() + '*' + m.emissiveIntensity : '') + ' ' + (h.object.isSprite ? 'sprite' : '') + ' верш ' + (h.object.geometry.attributes.position.count); if (!seen.has(key)) { seen.add(key); res.push(key); } }
          r({ any, res: res.slice(0, 12) }); }));
      });
      console.log(x, z, JSON.stringify(hits));
    }
  } finally { await b.close(); }
})().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
