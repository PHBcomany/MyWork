// narv56.js <страница> <куда без расширения> [n] : некромант в бою на арене: кадры боя ботов и своих умений
const { start } = require('./arl53.js'); const [page, out, n = '1'] = process.argv.slice(2);
(async () => { const T = await start(page, { gfx: 'high', size: '900x560', cls: 8 }); let k = 0; await T.ev(() => __dbg.SFX.setVol(0));
  await T.p.addStyleTag({ content: '#toast,#modal,#fsb,#mhelp{visibility:hidden!important}' });
  await T.ev(n => { const D = __dbg; D.S.lv = 40; D.go('arena', { n: +n, T: +n === 1 ? [['me'], [8]] : [['me', 8], [8, 0]], sk: .7, seed: 5 }); const A = D.views.arena.AN; A.t = .05; __adv(8); D.P.mp = 200; }, n);
  for (let i = 0; i < 8; i++) { await T.ev(i => { const D = __dbg, A = D.views.arena.AN, P = D.P; const E = A.F.find(f => f.tm !== A.ME.tm && !f.dead); if (E) { P.aim = new D.THREE.Vector3(E.pos.x, 0, E.pos.z); P.hold = false; } A.ME.hp = A.ME.max; for (const f of A.F) if (f !== A.ME) f.hp = Math.max(f.hp, f.max * .5); P.mp = 200; P.cd = [0, 0, 0, 0, 0]; P.acd = 0; P.lock = 0; D.views.dungeon.cast([1, 2, 0, 4, 3, 1, 0, 2][i]); __adv(i === 3 ? 30 : 16); }, i); await T.shot(`${out}_${k++}.png`); await T.ev(() => __adv(24)); }
  console.log(JSON.stringify(await T.ev(() => { const A = __dbg.views.arena.AN; return { st: A.st, F: A.F.map(f => [f.C.id, f.tm, Math.round(f.hp), f.s]), draws: __dbg.R.info.render.calls }; }))); await T.end(); })();
