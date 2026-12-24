// поиск, порт занят, закрытие с кодом 4000
const host = require('./electron/host'), lan = require('./electron/lan'), WebSocket = require('ws'), net = require('net');
let ok = 0, bad = 0; const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok  ' : 'BAD ') + n, x === undefined ? '' : JSON.stringify(x)); }, W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  T('никого нет', (await host.find()).length === 0);
  const g = await host.open('Лира'); T('игра открыта', g.port === lan.PORT && Array.isArray(g.ips), g);
  const l = await host.find(); T('игра найдена', l.length === 1 && l[0].name === 'Лира' && l[0].port === g.port, l);
  const c = new WebSocket('ws://127.0.0.1:' + g.port); let code = 0, me = null; c.on('open', () => c.send('{"t":"hi","p":1}')); c.on('message', m => { const o = JSON.parse(m); if (o.t === 'me') me = o.id; }); c.on('close', q => code = q); await W(200); T('вошёл', me === 'p1', me);
  T('повторное открытие даёт ту же игру', (await host.open('Другой')).port === g.port); T('в списке один герой', (await host.find())[0].n === 1);
  await host.close(); await W(400); T('гость узнал о закрытии', code === 4000, code); T('после закрытия игра не видна', (await host.find()).length === 0);
  const busy = net.createServer().listen(lan.PORT); await W(100); const g2 = await host.open('Б'); T('порт занят: берёт следующий', g2.port === lan.PORT + 2, g2.port); T('найдена на другом порту', (await host.find())[0].port === g2.port); await Promise.all([host.close(), host.open('В')]); T('закрыл и сразу открыл', host.isOpen()); await host.close(); busy.close();
  // чужие и битые сообщения не мешают
  const g3 = await host.open('Г'), d = require('dgram').createSocket('udp4'); for (const s of ['', '{', '{"g":"dungeons"}', 'x'.repeat(500), '{"g":"dungeons","q":2}']) d.send(Buffer.from(s), lan.FIND, '127.0.0.1'); await W(100); d.close(); T('битые вопросы не мешают', (await host.find()).length === 1); await host.close();
  console.log(ok + ' ok, ' + bad + ' bad'); process.exit(bad ? 1 : 0);
})();
