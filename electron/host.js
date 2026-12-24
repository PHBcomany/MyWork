// Открытая игра этого компьютера: сервер пересылки и ответы на поиск
const lan = require('./lan');
let game = null, busy = null;

async function open(name) {
  if (game) return info();
  // обычный порт может быть занят другой программой: берём следующий
  let relay = null, port = 0, err = null;
  for (let i = 0; i < 10 && !relay; i++) {
    const r = lan.createRelay({ port: lan.PORT + (i ? i + 1 : 0) });
    try { port = await r.ready; relay = r; } catch (e) { err = e; r.close(); }
  }
  if (!relay) throw new Error(err && err.code === 'EADDRINUSE' ? 'порт занят другой программой' : String(err && err.message || err));
  game = { relay, port, stop: lan.answer(() => ({ name, port, n: relay.count() })) };
  return info();
}
const info = () => ({ port: game.port, ips: lan.addresses().map(a => a.ip), win: process.platform === 'win32' });
async function close() {
  const g = game;
  game = null;
  if (!g) return;
  g.stop();
  await g.relay.close(4000);
}
// действия идут по очереди: «закрыть» и сразу «открыть» не мешают друг другу
const line = f => (busy = (busy || Promise.resolve()).catch(() => { }).then(f));

module.exports = { open: name => line(() => open(name)), close: () => line(close), find: () => lan.find(), isOpen: () => !!game };
