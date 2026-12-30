// arco53.js <страница, полный путь> [часть] : бой с друзьями на арене, два игрока. Сбор, приглашение, удары, раунды, итог, второй бой, выход
const { T, W, till, relay, open, done, errs } = require('./colib.js'); const page = process.argv[2], part = process.argv[3] || 'all';
const an = p => p.evaluate(() => { const A = __dbg.views.arena.AN; return A ? { st: A.st, t: +A.t.toFixed(1), tt: +A.tt.toFixed(1), rd: A.rd, sc: A.sc.slice(), own: A.own, F: A.F.map(f => ({ n: f.nm, tm: f.tm, bot: !!f.bot, me: !!f.me, far: !!f.far, hp: Math.round(f.hp), mx: f.max, dead: !!f.dead, x: +f.pos.x.toFixed(1), z: +f.pos.z.toFixed(1), i: f.i })) } : null; });
const txt = (p, s) => p.evaluate(q => { const e = document.querySelector(q); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; }, s);
const btn = (p, t) => p.evaluate(q => { const b = [...document.querySelectorAll('#modal .mbtn button')].find(x => x.innerText.trim() === q); if (b) b.click(); return !!b; }, t);
const err = () => errs.slice(0, 3).join(' | ');
const body = p => p.evaluate(() => { const A = __dbg.views.arena.AN; return !!A && A.F.filter(f => f.peer).every(f => { let q = f.p.h, r = null; while (q) { if (!q.visible) return false; r = q; q = q.parent; } return !!r && r.type === 'Scene' && Math.hypot(f.p.h.position.x - f.pos.x, f.p.h.position.z - f.pos.z) < .5; }); });
module.exports = { an, txt, btn, body };
if (require.main === module) (async () => {
  const r = await relay(), [A, B] = await Promise.all([open(page, 'Лира', 0), open(page, 'Борис', 2)]); for (const p of [A, B]) await p.evaluate(q => MP.joinLan('127.0.0.1', q), r.port); await till(() => A.evaluate(() => MP.friends().length === 1)); await W(500);
  T('герои в столице', await A.evaluate(() => __dbg.cur === __dbg.views.city) || await A.evaluate(() => 'иначе: ' + document.body.className), await A.evaluate(() => MP.friends().map(p => [p.nm, p.v])));
  await A.evaluate(() => __dbg.ARB.host(1)); await W(300); T('окно сбора открыто', (await txt(A, '#modal h2,#modal .mttl,#modal h3')).length > 0, await txt(A, '#arlb'));
  T('другу пришло приглашение', await till(() => B.evaluate(() => document.querySelector('#acall').classList.contains('on')), 5000), await txt(B, '#acall'));
  await B.keyboard.press('KeyY'); await W(200); T('у друга окно сбора', await till(() => B.evaluate(() => !!document.querySelector('#arlb .arp')), 4000), await txt(B, '#arlb'));
  T('друг в списке у собирающего, напротив', await till(() => A.evaluate(() => __dbg.ARB.B && __dbg.ARB.B.L.length === 2 && __dbg.ARB.B.L[1][1] === 1), 5000), await A.evaluate(() => JSON.stringify(__dbg.ARB.B.L)));
  await W(500); T('оба видят одинаковый состав', (await A.evaluate(() => JSON.stringify(__dbg.ARB.B.L))) === (await B.evaluate(() => JSON.stringify(__dbg.ARB.B.L))));
  await btn(A, 'Начать бой'); T('оба вошли в бой', await till(async () => { const a = await an(A), b = await an(B); return a && b && a.st !== 'wait' && b.st !== 'wait'; }, 25000, 300), { a: (await an(A) || {}).st, b: (await an(B) || {}).st });
  const a0 = await an(A), b0 = await an(B); T('в бою двое, бойцы те же', a0 && b0 && a0.F.length === 2 && b0.F.length === 2 && a0.F.map(f => f.n).join() === b0.F.map(f => f.n).join(), { a: a0 && a0.F.map(f => f.n + ' ' + f.tm + (f.me ? ' я' : '')), b: b0 && b0.F.map(f => f.n + ' ' + f.tm + (f.me ? ' я' : '')) });
  T('ведёт бой собиравший', a0 && a0.own && !b0.own);
  T('бой начался у обоих', await till(async () => (await an(A)).st === 'go' && (await an(B)).st === 'go', 15000, 100), err());
  T('тело друга стоит на поле у обоих', await body(A) && await body(B), [await body(A), await body(B)]);
  // удары: ставим соперников рядом
  const near = async () => { await A.evaluate(() => { const A = __dbg.views.arena.AN, e = A.F.find(f => !f.me); P.pos.set(0, 0, 2); P.face = Math.PI; }); await B.evaluate(() => { P.pos.set(0, 0, 3.4); }); await W(500); };
  await near(); const h0 = await B.evaluate(() => P.hp); await A.evaluate(() => { P.aim = { x: 0, z: 3.4 }; P.hold = true; }); await W(2500); await A.evaluate(() => { P.hold = false; }); await W(400); const h1 = await B.evaluate(() => P.hp), h2 = (await an(A)).F.find(f => !f.me).hp;
  T('удары доходят до друга', h1 < h0 - 5, [h0, h1].map(Math.round)); T('здоровье друга одинаково у обоих', Math.abs(h1 - h2) < 12, [h1, h2].map(Math.round));
  const g0 = await A.evaluate(() => P.hp); await B.evaluate(() => { P.aim = { x: 0, z: 2 }; P.hold = true; }); await W(2500); await B.evaluate(() => { P.hold = false; }); await W(400); const g1 = await A.evaluate(() => P.hp); T('ответные удары мага доходят', g1 < g0 - 5, [g0, g1].map(Math.round));
  const eva = await B.evaluate(() => { P.dcd = 0; return !!__dbg.views.arena.free(); }); T('друг может двигаться и уворачиваться', eva);
  // добиваем: раунд за раундом, всё должно идти одинаково
  const kill = async (X, Y) => { await Y.evaluate(() => { const A = __dbg.views.arena.AN; A.ME.hp = P.hp = 3; }); await near(); await X.evaluate(() => { const A = __dbg.views.arena.AN, e = A.F.find(f => !f.me); P.aim = { x: e.pos.x, z: e.pos.z }; P.hold = true; }); const v = await till(async () => { const q = await an(Y); return q.F.find(f => f.me).dead; }, 8000, 100); await X.evaluate(() => { P.hold = false; }); return v; };
  T('герой друга пал', await kill(A, B)); T('оба видят конец раунда', await till(async () => (await an(A)).sc.join() === '1,0' && (await an(B)).sc.join() === '1,0', 4000, 100), { a: (await an(A)).sc, b: (await an(B)).sc });
  T('второй раунд у обоих', await till(async () => (await an(A)).rd === 2 && (await an(B)).rd === 2 && (await an(B)).st === 'go' && (await an(A)).st === 'go', 15000, 100), { a: (await an(A)).st, b: (await an(B)).st });
  T('здоровье снова полное', (await an(A)).F.every(f => f.hp === f.mx) && (await an(B)).F.every(f => f.hp === f.mx), (await an(B)).F.map(f => f.hp + '/' + f.mx));
  T('теперь пал первый', await kill(B, A)); T('счёт 1:1 у обоих', await till(async () => (await an(A)).sc.join() === '1,1' && (await an(B)).sc.join() === '1,1', 4000, 100), { a: (await an(A)).sc, b: (await an(B)).sc });
  T('третий раунд', await till(async () => (await an(A)).rd === 3 && (await an(B)).rd === 3 && (await an(B)).st === 'go', 15000, 100)); T('решающий удар', await kill(A, B));
  T('итог у обоих', await till(async () => (await an(A)).st === 'res' && (await an(B)).st === 'res', 9000, 150), { a: (await an(A)).sc, b: (await an(B)).sc }); await W(1500);
  const ta = await txt(A, '#modal'), tb = await txt(B, '#modal'); console.log('итог А:', ta); console.log('итог Б:', tb); T('победа и поражение верно', /Победа/.test(ta) && /Поражение/.test(tb));
  const tab = p => p.evaluate(() => { const o = {}; document.querySelectorAll('#modal .antb tr').forEach(r => { const c = [...r.children].map(x => x.innerText.trim()); if (c.length === 6) o[c[1]] = c.slice(2).join(' '); }); return JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]])); }); T('таблицы итогов совпадают', (await tab(A)) === (await tab(B)), [await tab(A), await tab(B)]);
  T('рейтинг не менялся', await A.evaluate(() => (S.arn || {}).r) === 1000, await A.evaluate(() => [S.arn, S.st.arf]));
  // снова к сбору и второй бой
  await btn(A, 'К сбору команды'); await btn(B, 'К сбору команды'); T('оба снова в сборе', await till(async () => (await A.evaluate(() => !!document.querySelector('#modal.on #arlb') && !__dbg.views.arena.AN && __dbg.ARB.B.L.length === 2)) && (await B.evaluate(() => !!document.querySelector('#modal.on #arlb'))), 12000, 200), [await txt(A, '#arlb'), await txt(B, '#arlb')]);
  await btn(A, 'Начать бой'); T('второй бой начался у обоих', await till(async () => { const a = await an(A), b = await an(B); return a && b && a.st === 'go' && b.st === 'go'; }, 30000, 300), { a: await an(A), b: await an(B) });
  // друг выходит посреди боя: за него сражается бот
  await B.evaluate(() => __dbg.views.arena.quit()); await W(200); await btn(B, 'Выйти'); T('друг вернулся в столицу', await till(() => B.evaluate(() => __dbg.cur === __dbg.views.city), 9000, 200)); T('за друга сражается бот', await till(async () => { const a = await an(A); return a && a.F.some(f => f.bot && f.n === 'Борис' && !f.far); }, 7000, 150), (await an(A)).F.map(f => f.n + (f.bot ? ' бот' : '')));
  await W(2500); const a9 = await an(A); T('бой продолжается', a9.st === 'go' || a9.st === 'end' || a9.st === 'in', a9.st + ' ' + a9.sc); T('ошибок нет', !errs.length, err());
  await done(); })().catch(e => { console.error('СБОЙ', e.stack || e); console.log(errs.slice(0, 5)); process.exit(2); });
