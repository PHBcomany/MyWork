// propz54.js <страница> <папка> <этаж> <список «вид:вариант»> [приближение] [имя] [размер] [torch=0 без факелов] : предметы вблизи. Стена с трещинами показывается на гладкой стене этажа
const L = require('./l54.js'), fs = require('fs'); const [, , page, dir, fl = '3', list = 'gpile:0,gpile:1', zoom = '.42', name = 'pr', size = '1100x640', mode = ''] = process.argv; fs.mkdirSync(dir, { recursive: true });
(async () => { const T = await L.start(page, { size, gfx: 'high' }); const F = +fl; let ok = 0; for (let sd = 1; sd < 60 && !ok; sd++) { await T.floor(F, sd * 31, 1); ok = await T.ev(() => __D().secs.length); }
  await T.ev(([list, zoom, mode]) => { const D = __D(), V = D.P.pos, s = D.secs[0], A = list.split(','), n = A.length, wall = mode === 'wall';
    if (!wall) { D.smash(s.b, 0, 1); for (const v of s.v) { v.m.visible = false; } s.ch.o.visible = false; for (const o of s.gb.children) if (o.geometry && o.userData.keep) o.visible = false; } else s.b.m.visible = false;
    const X = wall ? s.b.x : s.X, Z = wall ? s.b.z : s.Z + 1.6, W = wall ? 6.4 : 5.2; A.forEach((q, i) => { const [k, v] = q.split(':'), m = D.prop(k, +v || 0); m.position.set(X - W / 2 + W / n * (i + .5), 0, Z); if (k === 'swall') m.castShadow = false; D.lvl.add(m); });
    D.off.multiplyScalar(+zoom); V.set(X, 0, Z + (wall ? 1.2 : 0)); __step(70); D.P.h.visible = false; __dbg.R.shadowMap.needsUpdate = true; }, [list, zoom, mode]);
  await T.shot(`${dir}/${name}.png`, 1); await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(1); });
