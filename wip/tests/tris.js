// node tris.js <page> x z [gfx] : какие сетки столицы дают больше всего треугольников в этом месте
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, X='0', Z='38.6', gfx='high'] = process.argv;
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
  const r = await p.evaluate(([x, z]) => { const D = window.__dbg; const rr = D.R.render.bind(D.R); D.R.render = () => {}; D.go('city'); window.__step(3); D.P.pos.set(+x, 0, +z); window.__step(120);
    D.R.render = (s, c) => rr(s, c); window.__step(1); const i = D.R.info.render, tot = { calls: i.calls, tris: i.triangles }; D.R.render = () => {};
    const V = D.views.city, cam = V.cam, F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const L = [];
    V.sc.traverseVisible(o => { if (!o.isMesh && !o.isPoints) return; const g = o.geometry; let n = (g.index ? g.index.count : g.attributes.position.count) / 3; if (o.isInstancedMesh) n *= o.count; if (o.frustumCulled && !F.intersectsObject(o)) return; let q = o, nm = ''; while (q && q !== V.sc) { if (q.userData.dyn) nm += 'dyn '; q = q.parent } const bs = g.boundingSphere; L.push([Math.round(n), o.castShadow ? 'S' : '-', o.isInstancedMesh ? 'inst' + o.count : '', nm, bs ? [bs.center.x, bs.center.y, bs.center.z, bs.radius].map(v => +v.toFixed(1)).join(' ') : '', g.type, o.material.type]) });
    L.sort((a, b) => b[0] - a[0]); return { tot, sum: L.reduce((a, e) => a + e[0], 0), shad: L.filter(e => e[1] === 'S').reduce((a, e) => a + e[0], 0), L: L.slice(0, 26) } }, [X, Z]);
  console.log(JSON.stringify(r.tot), 'в кадре', r.sum, 'с тенью', r.shad); for (const l of r.L) console.log(l.join(' | ')); await b.close();
})();
