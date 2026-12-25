// node trid.js <page> x z [gfx] : треугольники в кадре по удалению от героя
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
    const V = D.views.city, cam = V.cam; V.sc.updateMatrixWorld(true); const F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const L = [], bb = new THREE.Box3();
    V.sc.traverseVisible(o => { if (!o.isMesh) return; if (o.frustumCulled && !F.intersectsObject(o)) return; const g = o.geometry; let n = (g.index ? g.index.count : g.attributes.position.count) / 3; if (o.isInstancedMesh) n *= o.count; bb.setFromObject(o); const inbox = F.intersectsBox(bb); L.push([Math.round(n), +((bb.min.x + bb.max.x) / 2).toFixed(0), +((bb.min.z + bb.max.z) / 2).toFixed(0), inbox ? 1 : 0, +bb.max.z.toFixed(0), +bb.max.y.toFixed(0)]) });
    return L.sort((a, b) => b[2] - a[2]) }, [X, Z]);
  let s = 0, nb = 0; const B = {}; for (const l of r) { s += l[0]; if (!l[3]) nb += l[0]; const d = Math.floor((+Z - l[2]) / 10) * 10; (B[d] = B[d] || [0, 0]); B[d][0] += l[0]; B[d][1]++ }
  console.log('всего', s, 'коробка вне кадра', nb); for (const k of Object.keys(B).sort((a, b) => a - b)) console.log('на север от героя', k + '..' + (+k + 10), B[k].join(' треуг., сеток '));
  for (const l of r.filter(l => +Z - l[2] > 40).sort((a, b) => b[0] - a[0]).slice(0, 14)) console.log(l.join(' ')); await b.close();
})();
