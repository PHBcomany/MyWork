// Проверка сервера: node test.js [адрес], по умолчанию ws://127.0.0.1:8787 (запустите рядом npx wrangler dev)
const WebSocket = require('ws');
const base = process.argv[2] || 'ws://127.0.0.1:8787', wait = ms => new Promise(r => setTimeout(r, ms));
let ok = 0, bad = 0; const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok    ' : 'ПЛОХО ') + n + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); };
const code = () => String(10000000 + Math.random() * 89999999 | 0);
function player(room, go, hi = { t: 'hi', p: 1 }) {
  const ws = new WebSocket(`${base}/r/${room}?go=${go}`), P = { ws, id: '', got: [], close: 0, lat: [] };
  ws.on('open', () => hi && ws.send(JSON.stringify(hi)));
  ws.on('message', b => { const s = b.toString(); if (s === 'pong') { P.pong = 1; return; } const m = JSON.parse(s); if (m.t === 'me') P.id = m.id; else P.got.push(m); });
  ws.on('close', c => { P.close = c; }); ws.on('error', e => { P.err = e.message; });
  P.say = d => ws.send(JSON.stringify({ t: 'p', c: '', d })); P.ready = (async () => { for (let i = 0; i < 100 && !P.id && !P.close && !P.err; i++) await wait(50); return P; })(); return P;
}
(async () => {
  const http = base.replace(/^ws/, 'http'), R = code();
  T('страница сервера отвечает', /работает/.test(await (await fetch(http + '/')).text())); T('чужие адреса закрыты', (await fetch(http + '/r/abc')).status === 404 && (await fetch(http + '/r/' + R)).status === 426);
  const no = await player(R, 'join').ready; await wait(300); T('комнаты с таким кодом нет', no.close === 4005, no.close);
  const a = await player(R, 'new').ready; T('хозяин открыл комнату', !!a.id, a); const x = await player(R, 'new').ready; await wait(300); T('этот код уже занят', x.close === 4006, x.close);
  const b = await player(R, 'join').ready; await wait(300); T('друг вошёл и видит хозяина', b.id && b.got.some(m => m.p.some(p => p[0] === a.id)), b.got); T('хозяин видит друга', a.got.some(m => m.p.some(p => p[0] === b.id)), a.got);
  a.say({ n: 'Лира', x: 1.5 }); await wait(300); T('положение хозяина дошло', b.got.some(m => m.p.some(p => p[0] === a.id && p[1].n === 'Лира')), b.got); T('сам себе не шлёт', !a.got.some(m => m.p.some(p => p[0] === a.id)));
  const other = await player(code(), 'new').ready; other.say({ n: 'Чужой' }); await wait(300); T('соседняя комната не слышна', !JSON.stringify([a.got, b.got]).includes('Чужой'));
  const old = await player(R, 'join', { t: 'hi', p: 99 }).ready; await wait(300); T('другая версия не входит', old.close === 4004, old.close);
  a.ws.send('мусор'); a.ws.send('{"t":"p","c":"","d":[1]}'); a.ws.send('null'); await wait(200); T('мусор ничего не ломает', a.ws.readyState === 1 && b.ws.readyState === 1); const big = await player(R, 'join').ready; big.ws.send('x'.repeat(60000)); await wait(400); T('слишком большое сообщение закрывает вход', big.close === 1009, big.close);
  await wait(200); T('ушедший пропал у остальных', a.got.some(m => m.x.includes(big.id)), a.got.slice(-2)); const n0 = b.got.length; for (let i = 0; i < 150; i++) a.say({ n: 'Лира', i }); await wait(700); T('поток сдерживается', b.got.length - n0 <= 61, b.got.length - n0); await wait(1100);
  const more = []; for (let i = 0; i < 9; i++) more.push(await player(R, 'join').ready); await wait(400); T('десять героев, одиннадцатый не входит', more.filter(p => p.id && !p.close).length === 8 && more[8].close === 4001, more.map(p => p.close)); for (const p of more) p.ws.close(); await wait(500);
  // скорость пересылки
  const L = []; b.ws.on('message', s => { const m = JSON.parse(s.toString()), d = m.p && m.p[0] && m.p[0][1]; if (d && d.t0) L.push(performance.now() - d.t0); }); for (let i = 0; i < 40; i++) { a.say({ n: 'Лира', t0: performance.now(), w: 'x'.repeat(2500) }); await wait(40); } await wait(300); L.sort((p, q) => p - q); console.log(`      пересылка 2,5 КБ: середина ${L[20].toFixed(1)} мс, худшая ${L[L.length - 1].toFixed(1)} мс`); T('ничего не потерялось', L.length === 40, L.length);
  a.ws.send('ping'); await wait(200); T('ping получает ответ', a.pong === 1); console.log('      тишина 14 секунд, комната засыпает'); await wait(14000); const n1 = b.got.length; a.say({ n: 'Лира', x: 7 }); await wait(500); T('после сна комната помнит игроков', b.got.length === n1 + 1 && b.got[n1].p[0][0] === a.id, b.got.slice(n1)); const c = await player(R, 'join').ready; await wait(300); T('после сна можно войти', !!c.id && c.got.some(m => m.p.length === 2), c.got);
  b.ws.terminate(); await wait(700); T('обрыв связи виден остальным', a.got.some(m => m.x.includes(b.id))); const b2 = await player(R, 'back').ready; T('вернулся после обрыва', !!b2.id); for (const p of [a, c, b2, other]) p.ws.close(); await wait(600); const e = await player(R, 'join').ready; await wait(300); T('все вышли: комнаты нет', e.close === 4005, e.close); const e2 = await player(R, 'back').ready; T('но вернуться в неё можно', !!e2.id); e2.ws.close();
  console.log(`итог: ${ok} ok, ${bad} плохо`); process.exit(bad ? 1 : 0);
})();
