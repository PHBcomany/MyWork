// node trin.js <page> x z [gfx] : сколько треугольников в кадре столицы смотрит туда, откуда камера их не видит никогда
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, X='0', Z='38', gfx='low'] = process.argv;
const INIT = `(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: '${gfx}', daynight:false })); } catch (e) {}
  let T = 0; const q = []; let __s = 20241224; Math.random = () => { __s = (__s * 1664525 + 1013904223) >>> 0; return __s / 4294967296; };
  performance.now = () => T; window.requestAnimationFrame = (cb) => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const cbs = q.splice(0); for (const cb of cbs) cb(T); } }; })();`;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  p.on('pageerror', e => console.log('ERR', String(e.stack || e).slice(0, 300)));
  await p.addInitScript(INIT); await p.goto('file://' + page); await p.waitForTimeout(800);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Тест0'; document.querySelector('#cnew').requestSubmit(); });
  await p.waitForTimeout(500);
  const r = await p.evaluate(([x, z]) => { const D = window.__dbg; D.R.render = () => {}; D.go('city'); window.__step(3); D.P.pos.set(+x, 0, +z); window.__step(120);
    const V = D.views.city, cam = V.cam; V.sc.updateMatrixWorld(true); const F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const S = { all: 0, n: 0, d: 0, e: 0, w: 0, top: 0, s: 0, oth: 0, back: 0 }; const v = new THREE.Vector3(), M = new THREE.Matrix3(), pa = new THREE.Vector3(), pb = new THREE.Vector3(), pc = new THREE.Vector3();
    V.sc.traverseVisible(o => { if (!o.isMesh || o.isInstancedMesh) return; if (o.frustumCulled && !F.intersectsObject(o)) return; const g = o.geometry, I = g.index, N = g.attributes.normal, P = g.attributes.position; if (!N) return; M.getNormalMatrix(o.matrixWorld); const n = I ? I.count : P.count;
      for (let i = 0; i < n; i += 3) { const a = I ? I.getX(i) : i, b1 = I ? I.getX(i + 1) : i + 1, c1 = I ? I.getX(i + 2) : i + 2; v.fromBufferAttribute(N, a).applyMatrix3(M).normalize(); S.all++;
        if (v.z < -.95) S.n++; else if (v.y < -.95) S.d++; else if (v.y > .95) S.top++; else if (v.z > .95) S.s++; else if (v.x > .95) S.e++; else if (v.x < -.95) S.w++; else S.oth++;
        pa.fromBufferAttribute(P, a).applyMatrix4(o.matrixWorld); pb.fromBufferAttribute(P, b1).applyMatrix4(o.matrixWorld); pc.fromBufferAttribute(P, c1).applyMatrix4(o.matrixWorld); pb.sub(pa); pc.sub(pa); pb.cross(pc); pa.sub(cam.position); if (pb.dot(pa) >= 0) S.back++ } }); return S }, [X, Z]);
  const k = n => (n / r.all * 100).toFixed(0) + '%'; console.log(page.split('/').pop(), X, Z, gfx, 'всего', r.all, '| север', k(r.n), 'низ', k(r.d), 'верх', k(r.top), 'юг', k(r.s), 'восток', k(r.e), 'запад', k(r.w), 'прочие', k(r.oth), '| отвёрнуто от камеры', k(r.back)); await b.close();
})();
