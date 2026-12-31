// co4.js <page> [gfx]: связь: обрыв, возвращение, закрытие игры, чат, третий игрок, разные версии, полный сервер, окно «Играть вместе»
const { T, W, till, relay, open, st, done } = require('./colib.js'); const page = process.argv[2], gfx = process.argv[3] || 'low';
(async () => { let r = await relay(); const port = r.port;
  // window.dgLan подменяем: открыть игру = сервер уже есть
  const init = `window.dgLan={open:async n=>({port:${port},ips:['192.168.1.5','10.0.0.7'],win:true}),close:async()=>{window.__closed=1},find:async()=>window.__near||[]}`;
  const A = await open(page, 'Лира', 0, gfx, { init }), B = await open(page, 'Борис', 7, gfx, { init }), C = await open(page, 'Вера', 3, gfx, { init }), all = [A, B, C];
  // окно
  await A.evaluate(() => { document.querySelector('#mfr').click(); }); await W(300); T('окно открылось кнопкой в меню', await A.evaluate(() => (document.querySelector('#modal.on h2') || {}).textContent) === 'Играть вместе');
  await A.evaluate(() => { const v = document.querySelector('#tg [data-a="v0"]'); if (v) v.click(); document.querySelector('#tg [data-a="open"]').click(); }); await W(500); const tx = await A.evaluate(() => document.querySelector('#tg').innerText); T('игра открыта, адрес показан', /Ваша игра открыта/.test(tx) && /192\.168\.1\.5:\d+/.test(tx) && /Разрешить/.test(tx), tx.replace(/\n+/g, ' / '));
  await B.evaluate(p => { window.__near = [{ ip: '127.0.0.1', port: p, name: 'Лира', n: 1 }]; MP.together(); }, port); await till(() => B.evaluate(() => !!document.querySelector('#tg [data-n]')), 4000); T('игра рядом нашлась', await B.evaluate(() => document.querySelector('#tg').innerText).then(t => /Лира/.test(t) && /героев: 1|1\/10/.test(t)));
  await B.evaluate(() => document.querySelector('#tg [data-n]').click()); await W(700); T('вошёл кнопкой, герои в списке', await B.evaluate(() => /Вы в игре друга/.test(document.querySelector('#tg').innerText) && /Лира/.test(document.querySelector('#tg').innerText)) && await A.evaluate(() => /Борис/.test(document.querySelector('#tg').innerText)), await A.evaluate(() => document.querySelector('#tg').innerText.replace(/\n+/g, ' / ')));
  // ручной ввод адреса
  await C.evaluate(() => MP.together()); await W(200); await C.evaluate(() => { const v = document.querySelector('#tg [data-a="v0"]'); if (v) v.click(); document.querySelector('#tgi').value = '300.1.1.1'; document.querySelector('[data-a="addr"]').click(); }); T('неверный адрес: понятная подсказка', await C.evaluate(() => /четырёх чисел/.test(__t.join())));
  await C.evaluate(p => { document.querySelector('#tgi').value = '127,0,0,1:' + p; document.querySelector('[data-a="addr"]').click(); }, port); await W(700); T('адрес с запятыми принят, трое вместе', await C.evaluate(() => MP.friends().length) === 2 && await A.evaluate(() => MP.friends().length) === 2);
  for (const p of all) await p.evaluate(() => { const m = document.querySelector('#modal .mx'); if (m) m.click(); }); await W(100);
  // чат
  await A.evaluate(() => { document.querySelector('#chatb').click(); }); await W(100); await A.evaluate(() => { const i = document.querySelector('#chat input'); i.value = 'Привет <b>всем</b>!'; document.querySelector('#chat form').requestSubmit(); }); await W(500);
  T('сообщение дошло обоим, разметка не сработала', (await Promise.all([B, C].map(p => p.evaluate(() => { document.querySelector('#chatb').click(); const l = document.querySelector('#chat .chl'); return /Лира: Привет <b>всем<\/b>!/.test(l.textContent) && !l.querySelector('b b'); })))).every(Boolean), await B.evaluate(() => document.querySelector('#chat .chl').textContent.slice(-80)));
  T('вкладка «Общий» скрыта, кода группы нет', await A.evaluate(() => document.querySelector('#chat [data-t="all"]').hidden && getComputedStyle(document.querySelector('#chat .chg')).display === 'none'));
  for (const p of all) await p.evaluate(() => { const x = document.querySelector('#chat .cx'); if (x) x.click(); });
  // трое в подземелье
  await A.evaluate(() => __dbg.goL('dungeon', 3)); await W(700); for (const p of [B, C]) { await p.evaluate(() => MP.follow(MP.friends().find(q => q.nm === 'Лира'))); await W(700); } let s = await Promise.all(all.map(st)); T('трое на одном этаже, ведёт один', new Set(s.map(q => q.fk)).size === 1 && s.filter(q => q.own).length === 1 && s.every(q => q.n === 2), s);
  for (const p of all) await p.evaluate(() => { P.max = P.hp = 1e7; });
  T('крепость врагов на троих', await A.evaluate(() => CO.k()) === 2);
  // хозяин вышел из игры совсем (закрыл страницу)
  await A.context().close(); await W(700); s = await Promise.all([B, C].map(st)); T('ведущий пропал: врагов ведёт следующий', s.filter(q => q.own).length === 1 && s[0].own && s.every(q => q.n === 1), s);
  T('подсказка о выходе', await B.evaluate(() => __t.some(t => /Лира больше не в игре/.test(t))));
  // обрыв связи: сервер пропал, каждый убил своего врага, сервер вернулся
  await r.close(); await W(600); T('без связи каждый ведёт врагов сам', await B.evaluate(() => CO.own && !CO.list.length) && await C.evaluate(() => CO.own && !CO.list.length)); T('подсказка об обрыве', await B.evaluate(() => /Связь пропала/.test(__t.join())));
  const kill = (p, i) => p.evaluate(i => { const e = V.foes[i], id = e.id; for (let k = 0; k < 20 && V.foes.includes(e); k++) V.__hurtFoe(e, e.max * 3); return id; }, i); const ib = await kill(B, 2), ic = await kill(C, 5); r = await relay(port); await till(async () => (await st(B)).n === 1 && (await st(C)).n === 1, 6000); await W(700); s = await Promise.all([B, C].map(st)); const has = (p, id) => p.evaluate(id => V.foes.some(e => e.id === id), id);
  T('связь вернулась, снова вместе', s.every(q => q.n === 1) && s.filter(q => q.own).length === 1, s); T('погибшие без связи погибли у обоих', !await has(B, ib) && !await has(B, ic) && !await has(C, ib) && !await has(C, ic) && s[0].foes === s[1].foes, [ib, ic, s.map(q => q.foes)]);
  // замерла сеть без закрытия: сообщения не идут 3 секунды
  await B.evaluate(() => { window.__send = WebSocket.prototype.send; WebSocket.prototype.send = function () { }; }); await C.evaluate(() => { window.__send = WebSocket.prototype.send; WebSocket.prototype.send = function () { }; }); await W(3200); s = await Promise.all([B, C].map(st)); T('тишина: каждый сам', s.every(q => q.own && q.n === 0), s); const ib2 = await kill(B, 1), ic2 = await kill(C, 4);
  for (const p of [B, C]) await p.evaluate(() => { WebSocket.prototype.send = window.__send; }); await W(1300); s = await Promise.all([B, C].map(st)); T('сеть ожила: один ведущий, враги совпали', s.filter(q => q.own).length === 1 && s.every(q => q.n === 1) && s[0].foes === s[1].foes && !await has(B, ic2) && !await has(C, ib2), [s, ib2, ic2]);
  // сервер закрыт хозяином: код 4000
  await r.close(4000); await W(700); T('друг закрыл игру', await B.evaluate(() => /Друг закрыл свою игру/.test(__t.join()) && !MP.lan && CO.own && !document.querySelector('.pm')) && await C.evaluate(() => !MP.lan && CO.own), await B.evaluate(() => [__t.slice(-2), !!MP.lan]));
  T('после закрытия бой идёт сам по себе', await B.evaluate(() => { const e = V.foes[0]; const h = e.hp; V.__hurtFoe(e, 10); return e.hp < h; }));
  // никого нет по адресу
  await C.evaluate(() => MP.joinLan('127.0.0.1', 9)); await W(500); T('никого нет по адресу: понятная ошибка', await C.evaluate(() => /Не удалось подключиться/.test(__t.join())), await C.evaluate(() => __t.slice(-1)));
  await r.close(); await done(); })().catch(e => { console.log('СБОЙ', e); process.exit(2); });
