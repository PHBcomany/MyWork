// hall53.js <страница> <папка> <качество> <радиус> : картинки арены без боя
const { start } = require('./lib52.js'), fs = require('fs'); const [, , page, dir, gfx = 'high', R = '13', size = '1280x720'] = process.argv; fs.mkdirSync(dir, { recursive: true });
(async () => { const T = await start(page, { size, gfx, summer: 1 });
  for (const [n, x, z, f] of [['c', 0, 0, 0], ['w', -(R - 3), 0, 1.57], ['e', R - 3, 0, -1.57], ['n', 0, -(R - 1.5), 0], ['s', 0, R - 1, 3.14], ['nw', -(R * .62), -(R * .62), 0]]) {
    const r = await T.ev(([x, z, f, R]) => { const t = performance.now(); __dbg.go('arena', { x, z, f, R }); return [+(performance.now() - t).toFixed(0), __dbg.views.arena.__h().n]; }, [x, z, f, +R]); await T.w(1500);
    const i = await T.ev(() => { const D = __dbg; D.R.info.autoReset = true; D.R.render(D.views.arena.sc, D.views.arena.cam); return [D.R.info.render.calls, D.R.info.render.triangles]; }); console.log(n, 'сборка мс', r[0], 'зрителей', r[1], 'вызовов', i[0], 'треугольников', i[1]); await T.shot(dir + '/' + n + '_' + gfx + '.png'); }
  await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
