// Игра по домашней сети: маленький сервер, который пересылает сообщения между игроками, и поиск открытых игр.
// Сервер ничего не решает в самой игре: положение героев и врагов присылают сами игроки.
const os = require('os');
const dgram = require('dgram');
const { WebSocketServer } = require('ws');

const PORT = 47800, FIND = 47801, PROTO = 1;
const MAX_PLAYERS = 10, MAX_BYTES = 48 * 1024, MAX_RATE = 90, MAX_CHANNELS = 4;
// метка этого запуска: по ней поиск узнаёт свою же открытую игру и не показывает одну игру дважды
const ME = Math.random().toString(36).slice(2, 12);

// адреса компьютера в домашней сети и адреса «всем сразу» для поиска
function addresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const a of list || []) {
    if (a.family !== 'IPv4' || a.internal || a.address.startsWith('169.254.')) continue;
    const ip = a.address.split('.').map(Number), mask = a.netmask.split('.').map(Number);
    out.push({ ip: a.address, all: ip.map((b, i) => (b & mask[i]) | (~mask[i] & 255)).join('.'), virt: /virtual|vethernet|vmware|vbox|docker|wsl|hyper-v|loopback|tailscale|zerotier|radmin|hamachi/i.test(name) });
  }
  // домашние адреса впереди, виртуальные сетевые карты в конце
  const rank = a => (a.virt ? 10 : 0) + (a.ip.startsWith('192.168.') ? 0 : a.ip.startsWith('10.') ? 1 : 2);
  return out.sort((a, b) => rank(a) - rank(b));
}

// пересылка: у каждого игрока есть номер, сообщения канала получают все остальные в этом канале
function createRelay(opts = {}) {
  const channels = new Map(), players = new Map();
  let nextId = 1;
  const send = (ws, o) => { if (ws.readyState === 1 && ws.bufferedAmount < 1 << 20) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
  const leave = (p, c) => {
    const ch = channels.get(c);
    if (!ch || !ch.delete(p.id)) return;
    p.in.delete(c);
    for (const id of ch.keys()) send(players.get(id).ws, { t: 'peers', c, p: [], x: [p.id] });
    if (!ch.size) channels.delete(c);
  };
  const join = (p, c) => {
    if (p.in.has(c) || p.in.size >= MAX_CHANNELS) return;
    let ch = channels.get(c);
    if (!ch) channels.set(c, ch = new Map());
    send(p.ws, { t: 'peers', c, p: [...ch], x: [] });
    ch.set(p.id, {});
    p.in.add(c);
    for (const id of ch.keys()) if (id !== p.id) send(players.get(id).ws, { t: 'peers', c, p: [[p.id, {}]], x: [] });
  };
  const wss = new WebSocketServer({ port: opts.port == null ? PORT : opts.port, host: opts.host, maxPayload: MAX_BYTES, perMessageDeflate: false, clientTracking: true });
  wss.on('connection', ws => {
    if (wss.clients.size > MAX_PLAYERS * 3) { ws.terminate(); return; }
    const p = { id: 'p' + nextId++, ws, in: new Set(), hello: false, n: 0, t: Date.now(), alive: true };
    const hi = setTimeout(() => { if (!p.hello) ws.close(4002, 'hello'); }, 5000);
    ws.on('pong', () => { p.alive = true; });
    ws.on('error', () => { });
    ws.on('close', () => { clearTimeout(hi); for (const c of [...p.in]) leave(p, c); players.delete(p.id); });
    ws.on('message', (raw, binary) => {
      const now = Date.now();
      if (now - p.t > 1000) { p.t = now; p.n = 0; }
      if (++p.n > MAX_RATE) { if (p.n > MAX_RATE * 4) ws.close(4003, 'rate'); return; }
      if (binary) return;
      let m;
      try { m = JSON.parse(raw.toString('utf8')); } catch (e) { return; }
      if (!m || typeof m !== 'object') return;
      if (!p.hello) {
        if (m.t !== 'hi' || m.p !== PROTO) { ws.close(4004, 'version'); return; }
        if (players.size >= MAX_PLAYERS) { ws.close(4001, 'full'); return; }
        p.hello = true;
        players.set(p.id, p);
        send(ws, { t: 'me', id: p.id });
        join(p, '');
        return;
      }
      const c = typeof m.c === 'string' && /^[a-z0-9-]{0,24}$/.test(m.c) ? m.c : null;
      if (c === null) return;
      if (m.t === 'j') join(p, c);
      else if (m.t === 'l') { if (c) leave(p, c); }
      else if (m.t === 'p' && p.in.has(c) && m.d && typeof m.d === 'object' && !Array.isArray(m.d)) {
        const ch = channels.get(c);
        ch.set(p.id, m.d);
        const s = JSON.stringify({ t: 'peers', c, p: [[p.id, m.d]], x: [] });
        for (const id of ch.keys()) if (id !== p.id) send(players.get(id).ws, s);
      }
    });
  });
  // телефон мог уйти из сети без прощания
  const beat = setInterval(() => { for (const p of players.values()) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; try { p.ws.ping(); } catch (e) { } } }, 5000);
  return {
    ready: new Promise((ok, no) => { wss.once('listening', () => ok(wss.address().port)); wss.once('error', no); }),
    count: () => players.size,
    // code 4000: хозяин закрыл игру, гости не ждут возвращения
    close: code => new Promise(ok => {
      clearInterval(beat);
      for (const ws of wss.clients) {
        if (!code) { ws.terminate(); continue; }
        try { ws.close(code, 'closed'); } catch (e) { }
        setTimeout(() => ws.terminate(), 300);
      }
      wss.close(() => ok());
    })
  };
}

// Хозяин отвечает на вопрос «кто открыл игру?». Спрашивает тот, кто ищет: так ему не нужно открывать порт в брандмауэре
function answer(info, onReady) {
  const s = dgram.createSocket({ type: 'udp4', reuseAddr: true });
  s.on('error', () => { try { s.close(); } catch (e) { } });
  s.on('message', (b, from) => {
    if (b.length > 100) return;
    try {
      const m = JSON.parse(b.toString('utf8'));
      if (m.g !== 'dungeons' || m.q !== 1) return;
      const o = info();
      s.send(Buffer.from(JSON.stringify({ g: 'dungeons', p: PROTO, id: ME, name: String(o.name || '').slice(0, 24), port: o.port, n: o.n })), from.port, from.address, () => { });
    } catch (e) { }
  });
  s.bind(FIND, () => onReady && onReady());
  return () => { try { s.close(); } catch (e) { } };
}

// из нескольких адресов одного компьютера берём тот, до которого проще дойти
const far = ip => ip === '127.0.0.1' ? 3 : ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : 2;

// поиск: спрашиваем всех в домашней сети три раза за секунду и собираем ответы
function find(ms = 1300) {
  return new Promise(ok => {
    const seen = new Map(), s = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    let end = false;
    const stop = () => { if (end) return; end = true; clearInterval(t); try { s.close(); } catch (e) { } ok([...seen.values()]); };
    const ask = () => {
      const b = Buffer.from(JSON.stringify({ g: 'dungeons', q: 1 }));
      for (const a of new Set(['255.255.255.255', '127.0.0.1', ...addresses().map(x => x.all)])) try { s.send(b, FIND, a, () => { }); } catch (e) { }
    };
    s.on('error', stop);
    s.on('message', (b, from) => {
      if (b.length > 400 || seen.size > 20) return;
      try {
        const m = JSON.parse(b.toString('utf8')), port = m.port | 0;
        if (m.g !== 'dungeons' || m.p !== PROTO || port < 1024 || port > 65535) return;
        if (m.id === ME) return;
        const k = typeof m.id === 'string' && m.id ? m.id.slice(0, 16) : from.address + ':' + port, was = seen.get(k);
        if (was && far(was.ip) < far(from.address)) return;
        seen.set(k, { ip: from.address, port, name: String(m.name || 'Игра').slice(0, 24), n: Math.max(1, Math.min(MAX_PLAYERS, m.n | 0)) });
      } catch (e) { }
    });
    const t = setInterval(ask, 400);
    s.bind(0, () => { try { s.setBroadcast(true); } catch (e) { } ask(); });
    setTimeout(stop, ms);
  });
}

module.exports = { PORT, FIND, PROTO, addresses, createRelay, answer, find };
