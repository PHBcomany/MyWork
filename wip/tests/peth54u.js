// node peth54u.js <страница> <папка> <что: yard|win|new|phone|walk> : питомцы дома
const { start } = require('./lib52.js'); const [, , page, dir, what = 'yard'] = process.argv; const fs = require('fs'); fs.mkdirSync(dir, { recursive: true });
const P5 = [['wolf', 0, 'Клык'], ['bear', 1, 'Буран'], ['fox', 4, 'Искра'], ['cat', 1, 'Вьюга'], ['owl', 4, 'Луна']];
(async () => {
  const phone = what === 'phone'; const T = await start(page, { own: ['pet', 'p1', 'g1', 'cook'], hs: [0, 0, 1], summer: true, size: phone ? '915x412' : '1280x720', touch: phone, gfx: 'mid', cls: 4, dsf: phone ? 1 : 1 });
  const { p } = T;
  await T.ev(L => { const D = __dbg, N = __PET.petNew; D.S.lv = 20; D.S.cpet = Object.assign(N(L[0][0], L[0][1]), { n: L[0][2] }); D.S.pets = L.slice(1).map(a => Object.assign(N(a[0], a[1]), { n: a[2] })); D.S.store.meat = 12; D.S.store.carrot = 3; D.S.store.potato = 3; D.S.petm = [['Уголёк', 'boar', 1, 14], ['Тень', 'cat', 2, 23]]; }, P5);
  await T.yard(); await T.w(900);
  if (what === 'yard') {
    const at = await T.ev(() => { const L = __dbg.views.home.__y().LOT.pet; const D = __dbg; D.P.pos.set(L.cx - .4, 0, L.cz + 4.2); D.P.face = Math.PI; return [L.cx, L.cz]; }); console.log('будка', at);
    await T.w(2600); await T.shot(dir + '/yard1.png'); await T.w(6000); await T.shot(dir + '/yard2.png');
    console.log(JSON.stringify(await T.ev(() => __dbg.views.home.pets.list().map(h => [h.r.n, h.kd, h.me, h.rs, +h.s.toFixed(2), +h.l.toFixed(2), +h.o.position.x.toFixed(1), +h.o.position.z.toFixed(1), +h.o.position.y.toFixed(2)]))));
    // все сидят, потом все лежат
    for (const m of ['sit', 'lie']) { await T.ev(m => { for (const h of __dbg.views.home.pets.list()) { h.rs = m; h.mt = 99; h.nr = 1; h.gx = null; h.jy = 0; if (h.me) h.id = m === 'sit' ? 5 : 23; } }, m); await T.w(3200); await T.shot(dir + '/' + m + '.png'); }
  }
  if (what === 'win' || phone) {
    await T.ev(() => __PET.petWin()); await T.w(1500); await T.shot(dir + `/${what}1.png`);
    await T.ev(() => { __PET.petAct('love'); }); await T.w(420); await T.shot(dir + `/${what}2.png`);
    await T.ev(() => { document.querySelectorAll('#ptw [data-pi]')[2].click(); }); await T.w(900); await T.shot(dir + `/${what}3.png`);
    await T.ev(() => { document.querySelector('#ptw [data-pn]').click(); }); await T.w(900); await T.shot(dir + `/${what}4.png`);
    await T.ev(() => { document.querySelector('#ptw [data-pk="owl"]').click(); document.querySelector('#ptw [data-pc="4"]').click(); }); await T.w(900); await T.shot(dir + `/${what}5.png`);
    await T.ev(() => { document.querySelectorAll('#ptw [data-pi]')[0].click(); document.querySelector('#ptw [data-pa="name"]').click(); }); await T.w(500); await T.shot(dir + `/${what}6.png`);
  }
  if (what === 'six') { await T.ev(() => __PET.petWin(null, 'new')); await T.w(600); for (const k of (process.argv[5] || 'wolf,bear,fox,cat,boar,owl').split(',')) { await T.ev(k => { document.querySelector(`#ptw [data-pk="${k}"]`).click(); __PET.PTV().tk = 99; }, k); await T.w(500); const r = await T.ev(() => { const q = document.querySelector('#ptv').getBoundingClientRect(); return { x: q.x, y: q.y, width: q.width, height: q.height }; }); await T.shot(dir + `/six_${k}.png`, { clip: r }); await T.ev(() => { const V = __PET.PTV(); V.tk = 99; __PET.petTrick(); }); await T.w(420); await T.shot(dir + `/six_${k}_t.png`, { clip: r }); } }
  if (what === 'walk') {
    const r = await T.ev(() => { const D = __dbg, V = D.views.home, Y = V.__y(), f = V.__f, out = []; const L = Y.LOT, HX = Y.HX, HZ = Y.HZ; D.S.beds && 0;
      const go = (path, sp, name) => { let bad = 0, tel = 0, far = 0, n = 0, mx = 0; const h = V.pets.list().find(q => q.me), dt = 1 / 60; D.P.pos.set(path[0][0], 0, path[0][1]); for (let i = 0; i < 90; i++) V.update(dt); let px = h.o.position.x, pz = h.o.position.z;
        for (let k = 1; k < path.length; k++) { const [X, Z] = path[k]; for (let g = 0; g < 4000; g++) { const dx = X - D.P.pos.x, dz = Z - D.P.pos.z, m = Math.hypot(dx, dz); if (m < .06) break; const s = Math.min(m, sp * dt); D.P.pos.x += dx / m * s; D.P.pos.z += dz / m * s; if (f.blocked(D.P.pos.x, D.P.pos.z)) out.push('герой в стене ' + name + ' ' + D.P.pos.x.toFixed(1) + ' ' + D.P.pos.z.toFixed(1)); V.update(dt); const x = h.o.position.x, z = h.o.position.z; if (f.blocked(x, z)) bad++; if (Math.hypot(x - px, z - pz) > .5) tel++; px = x; pz = z; const d = Math.hypot(x - D.P.pos.x, z - D.P.pos.z); mx = Math.max(mx, d); n++; } }
        for (let i = 0; i < 150; i++) V.update(dt); const d = Math.hypot(h.o.position.x - D.P.pos.x, h.o.position.z - D.P.pos.z); return { name, bad, tel, mx: +mx.toFixed(2), end: +d.toFixed(2), n }; };
      // дорога в обход стен: поиск по клеткам 0,4 м
      const route = (A, B) => { const q = .4, K = (i, j) => i + ',' + j, I = v => Math.round(v / q), S0 = [I(A[0]), I(A[1])], E = [I(B[0]), I(B[1])], from = new Map([[K(...S0), null]]), Q = [S0]; while (Q.length) { const c = Q.shift(); if (c[0] === E[0] && c[1] === E[1]) { const L = []; let k = c; while (k) { L.push([k[0] * q, k[1] * q]); k = from.get(K(...k)); } return L.reverse(); } for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [c[0] + x, c[1] + z]; if (from.has(K(...n))) continue; let ok = 1; for (let i = 0; i <= 4; i++) if (f.blocked((c[0] + x * i / 4) * q, (c[1] + z * i / 4) * q)) ok = 0; if (!ok) continue; from.set(K(...n), c); Q.push(n); } } return null; };
      const res = [], X = HX, Z = HZ, stops = [[X, Z + 1], [X + 9, Z + 2], [X - 3, Z + 1], [8, 4], [12.9, 12], [20, -8], [12, -7], [-10, 11], [-13, 6], [0, 15.2], [X, Z + 1]];
      for (let i = 1; i < stops.length; i++) { const R = route(stops[i - 1], stops[i]); if (!R) { out.push('нет дороги ' + stops[i - 1] + ' ' + stops[i]); continue; } res.push(go(R, 5 + i % 2 * 3, 'отрезок ' + i)); } return { res, out: out.slice(0, 6) }; });
    for (const q of r.res) T.is(`${q.name}: в стене 0, скачков 0, в конце рядом`, !q.bad && !q.tel && q.end < 2.6 && q.mx < 6, q); console.log(JSON.stringify(r.out), JSON.stringify(r.res));
  }
  if (what === 'pose') {
    await T.ev(() => { const D = __dbg, N = __PET.petNew; D.S.cpet = null; D.S.pets = ['wolf', 'bear', 'fox', 'cat', 'boar'].map((k, i) => Object.assign(N(k, 0), { n: 'П' + i })); D.views.home.pets.sync(); const L = D.views.home.__y().LOT.pet; D.P.pos.set(L.cx + 6, 0, L.cz + 6); const c = D.views.home.__y().cam; c.zoom = 2.6; c.updateProjectionMatrix(); D.P.h.visible = false; });
    for (const m of ['', 'sit', 'lie']) for (const f of [0.5, 1.7]) { await T.ev(([m, f]) => { const D = __dbg; D.P.h.visible = false; D.views.home.pets.list().forEach((h, i) => { h.rs = m; h.mt = 99; h.nr = 1; h.gx = null; h.jy = 0; h.hx = D.P.pos.x - 3 + i * 1.5; h.hz = D.P.pos.z + .3; h.o.position.set(h.hx, 0, h.hz); h.o.rotation.y = f; h.wy = f; h.st.fy = 0; h.s = m === 'sit' ? 1 : 0; h.l = m === 'lie' ? 1 : 0; }); }, [m, f]); await T.w(500); await T.ev(f => { __dbg.P.h.visible = false; __dbg.views.home.pets.list().forEach(h => { h.wy = f; h.o.rotation.y = f; }); }, f); await T.w(250); await T.shot(dir + `/pose_${m || 'st'}_${f > 1 ? 's' : 'f'}.png`, { clip: { x: 200, y: 200, width: 880, height: 330 } }); }
  }
  await T.end();
})();
