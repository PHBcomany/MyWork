// сервер телефона (Java): те же правила, что у сервера Windows, и поиск между ними в обе стороны
const { spawn } = require('child_process'), WebSocket = require('ws'), host = require('./electron/host'), net = require('net'), path = require('path');
let ok = 0, bad = 0; const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok  ' : 'BAD ') + n, x === undefined ? '' : JSON.stringify(x)); }, W = ms => new Promise(r => setTimeout(r, ms));
const J = path.join(__dirname, 'java'), env = Object.assign({}, process.env); delete env.JAVA_TOOL_OPTIONS; delete env._JAVA_OPTIONS;
const j = spawn('java', ['-cp', [J + '/out', J + '/lib/*'].join(':'), 'com.phb.dungeons.Main'], { env }); let buf = ''; const wait = []; j.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); const f = wait.shift(); f && f(JSON.parse(l)); } }); j.stderr.on('data', d => { const s = String(d); if (!/SLF4J|Picked/.test(s)) console.log('java:', s.slice(0, 600)); });
const cmd = s => new Promise(r => { wait.push(r); j.stdin.write(s + '\n'); });
const cl = (port, hi = '{"t":"hi","p":1}') => new Promise(ok => { const w = new WebSocket('ws://127.0.0.1:' + port); w.log = []; w.code = 0; w.on('open', () => { if (hi) w.send(hi); }); w.on('message', m => { const o = JSON.parse(m); w.log.push(o); if (o.t === 'me') { w.me = o.id; } }); w.on('close', (c, r) => { w.code = c; }); w.on('error', () => { }); setTimeout(() => ok(w), 250); });
(async () => {
  console.log('адреса', await cmd('ips')); const g = await cmd('open Арвен "и" друзья'); T('игра открыта', g.port === 47800, g); const P = g.port;
  const a = await cl(P), b = await cl(P); T('номера', a.me === 'p1' && b.me === 'p2'); T('первый узнал о втором', a.log.some(m => m.t === 'peers' && m.c === '' && m.p[0] && m.p[0][0] === 'p2'));
  const d = { n: 'Лира "<b>" 𝔘 ё', x: 1.25, z: -3, fk: '123:0:1:abc', w: { a: [[1, 2.5, -3, 1000]], k: '0f' }, big: 1999999999, t: true, z0: null, e: 1e-7 }; a.send(JSON.stringify({ t: 'p', c: '', d })); await W(150);
  const got = b.log.filter(m => m.p && m.p[0] && m.p[0][0] === 'p1').pop(); T('сообщение дошло без изменений', got && JSON.stringify(got.p[0][1], Object.keys(d).sort()) === JSON.stringify(d, Object.keys(d).sort()) && JSON.stringify(got.p[0][1].w) === JSON.stringify(d.w), got && got.p[0][1]); T('себе не вернулось', !a.log.some(m => m.p && m.p.some(q => q[0] === 'p1')));
  const c = await cl(P); T('новый видит последнее положение', c.log.some(m => m.p && m.p.some(q => q[0] === 'p1' && q[1].n === d.n)));
  c.close(); await W(150); T('об уходе узнали', a.log.some(m => m.x && m.x[0] === 'p3') && b.log.some(m => m.x && m.x[0] === 'p3'));
  // задержка пересылки
  const t = []; for (let i = 0; i < 60; i++) { const n = b.log.length, s = process.hrtime.bigint(); a.send(JSON.stringify({ t: 'p', c: '', d: { i, pad: 'x'.repeat(2000) } })); while (b.log.length === n) await new Promise(r => setImmediate(r)); t.push(Number(process.hrtime.bigint() - s) / 1e6); await W(12); } t.sort((x, y) => x - y); T('пересылка быстрая, мс', t[30] < 5, { середина: +t[30].toFixed(2), худшая: +t[59].toFixed(2) }); await W(1100);
  // порядок и поток
  const n0 = b.log.length; for (let i = 0; i < 80; i++) a.send(JSON.stringify({ t: 'p', c: '', d: { q: i } })); await W(400); const q = b.log.slice(n0).map(m => m.p[0][1].q); T('80 сообщений подряд дошли по порядку', q.length === 80 && q.every((v, i) => v === i), q.length); await W(1000);
  const n1 = b.log.length; for (let i = 0; i < 200; i++) a.send(JSON.stringify({ t: 'p', c: '', d: { q: i } })); await W(500); T('лишние сообщения отброшены, связь жива', b.log.length - n1 <= 90 && a.readyState === 1, b.log.length - n1); await W(1000);
  for (const s of ['{', '[]', '"x"', '{"t":"p"}', '{"t":"p","c":"","d":[]}', '{"t":"p","c":"z","d":{}}', '{"t":"zz"}']) a.send(s); a.send(Buffer.from([1, 2, 3])); await W(200); T('битые сообщения не мешают', a.readyState === 1 && b.readyState === 1);
  const big = await cl(P); big.send(JSON.stringify({ t: 'p', c: '', d: { s: 'x'.repeat(60000) } })); await W(300); T('слишком большое сообщение отклонено', big.readyState !== 1 && !b.log.some(m => m.p && m.p[0] && m.p[0][1].s), big.code);
  const old = await cl(P, '{"t":"hi","p":99}'); T('другая версия: код 4004', old.code === 4004, old.code);
  const many = []; for (let i = 0; i < 12; i++) many.push(await cl(P)); T('не больше 10 игроков: код 4001', many.filter(w => w.me).length === 8 && many.filter(w => w.code === 4001).length === 4, [many.filter(w => w.me).length, many.map(w => w.code)]);
  // поиск в обе стороны
  let l = await host.find(); T('Windows видит игру телефона', l.length === 1 && l[0].name === 'Арвен "и" друзья' && l[0].port === P && l[0].n === 10, l); l = await cmd('find'); T('телефон видит свою игру один раз', l.length === 1 && l[0].port === P, l);
  await cmd('close'); await W(300); T('гости узнали о закрытии: код 4000', a.code === 4000 && b.code === 4000, [a.code, b.code]); T('после закрытия никого', (await cmd('find')).length === 0);
  const busy = net.createServer().listen(47800); await W(100); const g2 = await cmd('open Б'); T('порт занят: берёт следующий', g2.port === 47802, g2); await cmd('close'); busy.close(); await W(100);
  const h = await host.open('Компьютер'); l = await cmd('find'); T('телефон видит игру Windows', l.length === 1 && l[0].name === 'Компьютер' && l[0].port === h.port, l); await host.close();
  for (let i = 0; i < 3; i++) { const o = await cmd('open Ещё'); if (o.port !== 47800) T('повторное открытие', false, o); await cmd('close'); } T('открыть и закрыть три раза', true);
  console.log(ok + ' ok, ' + bad + ' bad'); j.kill(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('СБОЙ', e); j.kill(); process.exit(2); });
