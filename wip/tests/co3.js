// co3.js <page> [gfx]: босс вдвоём
const { T, W, till, relay, open, st, done } = require('./colib.js'); const page = process.argv[2], gfx = process.argv[3] || 'low';
(async () => { const r = await relay(); const A = await open(page, 'Лира', 0, gfx), B = await open(page, 'Борис', 4, gfx), both = [A, B];
  for (const p of both) await p.evaluate(q => MP.joinLan('127.0.0.1', q), r.port); await W(500);
  await A.evaluate(() => __dbg.goL('dungeon', 10)); await W(600); await B.evaluate(() => MP.follow(fr())); await W(600);
  const bs = p => p.evaluate(() => { const b = V.boss; return b ? { hp: +(b.hp / b.max).toFixed(3), max: b.max, ph: b.phase, x: +b.pos.x.toFixed(1), z: +b.pos.z.toFixed(1), dead: b.dead, cast: b.cast ? b.cast.n : '', en: Math.round(b.en || 0), foes: V.foes.length, t: document.querySelector('#bph').textContent } : null; });
  let a = await st(A), c = await st(B); T('оба на этаже босса, ведёт первый', a.fk === c.fk && a.own && !c.own && a.n === 1, [a, c]);
  for (const p of both) await p.evaluate(() => { P.max = P.hp = 1e7; P.mmax = P.mp = 1e6; });
  // первый далеко, второй рядом: босс идёт ко второму
  await B.evaluate(() => { P.pos.copy(V.boss.pos).x -= 5; }); await till(() => A.evaluate(() => Math.hypot(fr().tx - V.boss.pos.x, fr().tz - V.boss.pos.z) < 6 && fr().h && fr().h.position.distanceTo(V.boss.pos) < 6), 4000); await A.evaluate(() => { P.pos.copy(V.boss.pos).x += 11; }); await W(1200);
  let x = await bs(A), y = await bs(B); T('босс у обоих одинаковый', x && y && x.max === y.max && Math.hypot(x.x - y.x, x.z - y.z) < 1, [x, y]);
  const hurtB = await till(() => B.evaluate(() => P.hp < 1e7), 12000); T('босс бьёт второго игрока', hurtB, await B.evaluate(() => Math.round(1e7 - P.hp)));
  // урон второго
  await B.evaluate(() => { for (let i = 0; i < 5; i++) V.__hurtBoss(V.boss.max * .05); }); await W(400); x = await bs(A); y = await bs(B); T('урон второго по боссу дошёл', x.hp < .9 && Math.abs(x.hp - y.hp) < .02, [x.hp, y.hp]);
  T('таймер ярости у обоих', Math.abs(x.en - y.en) <= 2 && x.en > 300 && /ярость через/.test(y.t), [x.en, y.en, x.t, y.t]);
  // фаза 2
  await B.evaluate(() => { while (V.boss.hp / V.boss.max > .66) V.__hurtBoss(V.boss.max * .03); }); await W(900); x = await bs(A); y = await bs(B); T('вторая фаза у обоих, помощники у обоих', x.ph === 2 && y.ph === 2 && x.foes === y.foes && x.foes >= 2, [x, y]);
  T('подсказка фазы 2 у второго', await B.evaluate(() => __t.some(t => /Фаза 2/.test(t))));
  // помощники: второй убивает
  const n0 = await A.evaluate(() => V.foes.length); await B.evaluate(() => { const e = V.foes[0]; for (let i = 0; i < 20 && V.foes.includes(e); i++) V.__hurtFoe(e, e.max * 2); }); await W(400); T('помощника убил второй', await A.evaluate(() => V.foes.length) < n0 && await A.evaluate(() => V.foes.length) === await B.evaluate(() => V.foes.length), [n0, await A.evaluate(() => V.foes.length), await B.evaluate(() => V.foes.length)]);
  // буря: сбить уроном второго
  await A.evaluate(() => { V.boss.st2 = 0; V.boss.sl = null; }); const cast = await till(async () => { const q = await bs(B); return /сбить/.test(q.cast) && q; }, 14000, 60);
  if (T('каст бури виден второму', !!cast, cast && cast.cast)) { T('полоса каста золотая: можно сбить', /255, 215, 106|ffd76a/.test(await B.evaluate(() => document.querySelector('#bcast i').style.background))); await B.evaluate(() => { for (let i = 0; i < 6; i++) V.__hurtBoss(V.boss.max * .03); }); await W(350); T('каст сбит вторым у обоих', !/сбить/.test((await bs(A)).cast) && !/сбить/.test((await bs(B)).cast) && await A.evaluate(() => __t.some(t => /сбита/.test(t))) && await B.evaluate(() => __t.some(t => /сбита/.test(t)))); }
  // круги на полу, проклятие
  const z = await till(async () => { const q = await Promise.all(both.map(p => p.evaluate(() => V.zones.length))); return (q[0] > 0 && q[1] > 0 || q[0] < 0) && q; }, 12000, 100); T('круги на полу у обоих', !!z, z);
  // фаза 3
  await A.evaluate(() => { while (V.boss.hp / V.boss.max > .28) V.__hurtBoss(V.boss.max * .03); }); await W(900); x = await bs(A); y = await bs(B); T('третья фаза у обоих', x.ph === 3 && y.ph === 3, [x, y]);
  await W(5000); x = await bs(A); y = await bs(B); T('через 5 секунд босс на одном месте', Math.hypot(x.x - y.x, x.z - y.z) < 1.5 && Math.abs(x.hp - y.hp) < .02, [x, y]);
  // хозяин сворачивает игру
  await A.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await W(250); T('свернул игру: босса ведёт второй', await B.evaluate(() => CO.own && !CO.list.length)); x = await bs(B);
  await A.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); }); await W(500); a = await st(A); c = await st(B); T('вернулся: босса ведёт второй, первый помогает', !a.own && c.own && a.n === 1 && c.n === 1, [a, c]);
  // победа: добил первый (теперь гость)
  const g0 = await Promise.all(both.map(p => p.evaluate(() => S.bag.gold || 0)));
  await A.evaluate(() => { for (let i = 0; i < 40; i++) V.__hurtBoss(V.boss.max * .05); }); const dead = await till(async () => { const q = [await bs(A), await bs(B)]; return q[0].dead && q[1].dead; }, 4000); T('босс побеждён у обоих', dead, [await bs(A), await bs(B)]); await W(1900);
  const ch = await Promise.all(both.map(p => p.evaluate(() => V.inter().map(i => i.label)))); T('сундук и портал у обоих', ch.every(l => l.includes('Открыть сундук босса') && l.some(q => /Портал/.test(q))), ch);
  const g1 = await Promise.all(both.map(p => p.evaluate(() => S.bag.gold || 0))); T('золото за босса у обоих', g1[0] - g0[0] >= 200 && g1[1] - g0[1] >= 200, [g0, g1]);
  await B.evaluate(() => V.inter().find(i => /сундук/.test(i.label)).act()); await W(200); T('сундук личный', await A.evaluate(() => V.inter().some(i => /сундук/.test(i.label))) && await B.evaluate(() => S.inv.filter(i => i.run).length >= 3));
  // первый уходит и возвращается: сундука уже нет, портал есть
  await A.evaluate(() => __dbg.go('city', 'tp')); await W(600); await B.evaluate(() => { const m = document.querySelector('#modal .mx'); if (m) m.click(); }); await A.evaluate(() => MP.follow(fr())); await W(1300); const l2 = await A.evaluate(() => [V.boss.dead, V.inter().map(i => i.label), getComputedStyle(document.querySelector('#bossbar')).display]); T('вернулся: босса и сундука нет, портал есть', l2[0] && !l2[1].some(q => /сундук/.test(q)) && l2[1].some(q => /Портал/.test(q)) && l2[2] === 'none', l2);
  // домой через портал
  const w0 = await B.evaluate(() => S.store.gold || 0); await B.evaluate(() => V.inter().find(i => /Портал/.test(i.label)).act()); await W(700); T('портал: добыча второго на складе', await B.evaluate(() => (S.store.gold || 0)) > w0 && await B.evaluate(() => MP.where(fr())) !== '', [w0, await B.evaluate(() => S.store.gold), await B.evaluate(() => MP.where(fr()))]);
  // оба пали
  await B.evaluate(() => MP.follow(fr())); await W(900); T('второй вернулся на этаж', (await st(A)).n === 1);
  for (const p of both) await p.evaluate(() => { P.max = 100; P.hp = 1; P.inv = 0; P.revived = 1; }); await B.evaluate(() => V.__hurt(500, 'lava')); await W(500); T('второй ждёт', await B.evaluate(() => P.dead && !!CO.wait)); await A.evaluate(() => { P.inv = 0; V.__hurt(500, 'lava'); }); await W(2200);
  const w = await Promise.all(both.map(p => p.evaluate(() => [P.dead, CO.wait, (document.querySelector('#modal.on h2') || {}).textContent, document.querySelector('#fallen').classList.contains('on')]))); T('оба пали: окно «Вы пали» у обоих', w.every(q => q[0] && !q[1] && q[2] === 'Вы пали' && !q[3]), w);
  for (const p of both) await p.evaluate(() => document.querySelector('#modal.on .mbtn button').click()); await W(700); T('оба в городе, видят друг друга', (await Promise.all(both.map(p => p.evaluate(() => __dbg.cur === __dbg.views.city && !!fr().h && fr().h.parent === __dbg.views.city.sc && !P.dead)))).every(Boolean));
  await r.close(); await done(); })().catch(e => { console.log('СБОЙ', e); process.exit(2); });
