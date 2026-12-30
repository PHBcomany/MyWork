// arpic53.js <страница> <папка> <seed> <n> : картинки зала во время боя для окна арены
const { start } = require('./arl53.js'), fs = require('fs'); const [, , page, dir, seed = '5', n = '5'] = process.argv; fs.mkdirSync(dir, { recursive: true });
(async () => { const T = await start(page, { size: '1400x420', cls: 1, lv: 40, gfx: 'high' });
  await T.ev(([s, n]) => { const D = __dbg; D.go('arena', { n: +n, sk: .7, seed: +s }); __adv(60); const V = D.views.arena, T3 = D.THREE, c = new T3.PerspectiveCamera(30, 1400 / 420, .1, 200), rr = window.__rr; window.__cm = c; window.__shot = q => { c.fov = q[6]; c.updateProjectionMatrix(); c.position.set(q[0], q[1], q[2]); c.lookAt(q[3], q[4], q[5]); c.updateMatrixWorld(); D.R.render = (s, cam) => { const A = V.AN; A.F.forEach(f => { if (f.lb) f.lb.visible = false; }); rr(s, c); }; __adv(1, 1 / 60); D.R.render = () => { }; }; }, [seed, n]);
  await T.p.addStyleTag({ content: 'body>*:not(#gl){visibility:hidden!important}#gl{visibility:visible!important}' });
  for (let k = 0; k < 6; k++) { await T.adv(k ? 1.1 : 4.6); await T.ev(q => __shot(q), [0, 4.6, 14.6, 0, 1.1, -1, 30]); await T.p.screenshot({ path: `${dir}/s${seed}_${k}.png` }); }
  await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
