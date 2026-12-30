// cityat53.js <страница> <файл.png> <x> <z> [качество] [размер] : столица в нужном месте, снимок и список точек рядом
const { start } = require('./arl53.js'); const [, , page, out, x, z, gfx = 'high', size = '1280x720'] = process.argv;
(async () => { const T = await start(page, { size, cls: 0, lv: 30, gfx });
  await T.ev(([x, z]) => { const D = __dbg; D.go('city', 'tp'); __adv(10); D.P.x = x; D.P.z = z; __adv(90); }, [+x, +z]); await T.shot(out);
  console.log(await T.ev(([x, z]) => { const D = __dbg, h = D.views.city; return JSON.stringify({ P: [D.P.x.toFixed(1), D.P.z.toFixed(1)], inf: Object.keys(h).join(' ') }); }, [+x, +z])); await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
