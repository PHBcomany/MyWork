const { go } = require('./tl54u.js'); const [page] = process.argv.slice(2);
(async () => { const T = await go(page, 8, { gfx: 'low', size: '760x520', floor: 3, lv: 60 });
  console.log(JSON.stringify(await T.ev(() => { H.reset({}); const e = H.dum(0, 3.4, { mob: 'goblin' }), e2 = H.dum(1.5, 4.6, { mob: 'goblin' }); H.step(.4); H.at(e); H.P.mp = H.P.mmax; H.P.acd = 0; H.P.lock = 0; const r = H.V.cast(2); const cd = H.P.cd.slice(); H.step(1); const L = H.L; return { cd, tt: L.TT, mk: e.mkT, mv: e.mkV, sund: e.sundT, sv: e.sundV, weak: e.weakV, ks: Object.keys(e).filter(k => /mk|sund|weak/.test(k)), cls: H.D.C.id, sk: H.D.C.sk[2] }; })));
  await T.end(); })();
