// co5.js <page>: уход и возвращение на этаж побеждённого босса много раз, следим, что происходит
const { T, W, till, relay, open, st, done } = require('./colib.js'); const page = process.argv[2];
(async () => { const r = await relay(); const A = await open(page, 'Лира', 0), B = await open(page, 'Борис', 4), both = [A, B];
  for (const p of both) await p.evaluate(q => MP.joinLan('127.0.0.1', q), r.port); await W(500);
  await A.evaluate(() => __dbg.goL('dungeon', 10)); await W(600); await B.evaluate(() => MP.follow(fr())); await W(600);
  for (const p of both) await p.evaluate(() => { P.max = P.hp = 1e7; }); await A.evaluate(() => { for (let i = 0; i < 40; i++) V.__hurtBoss(V.boss.max * .05); }); await W(2500);
  for (let k = 0; k < 8; k++) { await A.evaluate(() => __dbg.go('city', 'tp')); await W(150 + k * 60); await A.evaluate(() => { window.__log = []; const t0 = performance.now(); MP.follow(fr()); window.__i = setInterval(() => { const b = V.boss; const s = [Math.round(performance.now() - t0), CO.own ? 'own' : 'guest', CO.ek, CO.list.map(p => p.ek).join(), b ? (b.dead ? 'dead' : 'alive') : 'no', b && b.sy ? 'sy' : '', b ? Math.round(b.hp / b.max * 100) : '', V.inter().map(i => i.label.slice(0, 6)).join('+')].join(' '); const l = __log[__log.length - 1]; if (!l || l.split(' ').slice(1).join() !== s.split(' ').slice(1).join()) __log.push(s); }, 15); });
    await W(1600); console.log(k, await A.evaluate(() => { clearInterval(__i); return __log; }), 'B:', await B.evaluate(() => [CO.own, CO.ek, V.boss.dead, V.boss.sy])); }
  await r.close(); await done(); })().catch(e => { console.log('СБОЙ', e); process.exit(2); });
