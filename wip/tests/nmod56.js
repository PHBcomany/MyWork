// nmod56.js <страница> <куда без расширения> [качество] : скелеты некроманта крупно: обычные, в бою и великан
const { go } = require('./tl54u.js'); const [page, out, gfx] = process.argv.slice(2);
(async () => { const T = await go(page, 8, { gfx: gfx || 'high', size: '900x700', floor: +(process.env.F || 3), lv: 60 }); let k = 0;
  await T.p.addStyleTag({ content: '#stage>*:not(canvas),#toast,#modal,.pn,#ui-dungeon{visibility:hidden!important}#stage>*:not(canvas) *{visibility:hidden!important}' });
  const zoom = (z, look) => T.ev(([z]) => { const c = H.V.cam; c.zoom = z; c.updateProjectionMatrix(); }, [z]);
  await T.ev(g => { H.reset(g ? { n16: 1, n13: 1 } : {}); H.P.inv = 0; H.step(.4); H.P.mp = H.P.mmax; H.P.acd = 0; H.P.lock = 0; H.V.cast(4); H.step(2.6); }, !!process.env.G);
  await zoom(2.6); await T.shot(`${out}_${k++}.png`);
  await T.ev(() => { const o = { mob: 'goblin' }; H.dum(-2.6, 2.4, o); H.dum(2.6, 2.4, { mob: 'slime' }); H.dum(0, 4.2, o); });
  for (const d of [.5, .25, .15, .2]) { await T.ev(d => H.step(d), d); await T.shot(`${out}_${k++}.png`); }
  console.log(JSON.stringify(await T.ev(() => ({ nk: H.V.NK.map(m => [m.k, m.g ? 1 : 0, +m.hp.toFixed(0), +m.life.toFixed(1)]), dmg: H.dums.map(e => Math.round(H.d(e))), draws: __dbg.R.info.render.calls, tri: __dbg.R.info.render.triangles })))); await T.end(); })();
