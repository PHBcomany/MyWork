// mqb.js : сервер сообщений понарошку (MQTT 3.1.1 через WebSocket), только для проверок на этом компьютере
const { WebSocketServer } = require('ws');
module.exports = (port = 0, login = null) => new Promise(ok => {
  const C = new Set(), log = { pub: 0, bytes: 0, conn: 0, bad: 0, no: 0, topics: {} }, last = []; let mode = 'on';
  const s = new WebSocketServer({ port, host: '127.0.0.1', handleProtocols: p => p.has('mqtt') ? 'mqtt' : false }, () => ok({
    port: s.address().port, url: 'ws://127.0.0.1:' + s.address().port, log, last, C,
    mode: m => { mode = m; if (m === 'down') for (const c of C) c.ws.terminate(); }, send: (t, x) => { const b = enc(t, x); for (const c of C) if (c.sub.has(t)) c.ws.send(b); },
    kill: () => { for (const c of C) c.ws.terminate(); }, close: () => { for (const c of C) c.ws.terminate(); s.close(); }
  }));
  const len = n => { const L = []; do { let d = n & 127; n >>= 7; if (n) d |= 128; L.push(d); } while (n); return Buffer.from(L); }, enc = (t, x) => { const T = Buffer.from(t), X = Buffer.from(x), n = 2 + T.length + X.length; return Buffer.concat([Buffer.from([48]), len(n), Buffer.from([T.length >> 8, T.length & 255]), T, X]); };
  s.on('connection', ws => { if (mode === 'down') { ws.terminate(); return; } const c = { ws, sub: new Set(), b: Buffer.alloc(0), id: '' }; C.add(c); log.conn++; ws.on('close', () => C.delete(c)); ws.on('error', () => { });
    ws.on('message', d => { if (mode === 'freeze') return; c.b = Buffer.concat([c.b, d]); for (; ;) { const b = c.b; if (b.length < 2) return; let n = 0, m = 1, i = 1, x = 128; while (x & 128 && i < b.length) { x = b[i++]; n += (x & 127) * m; m *= 128; } if (x & 128 || b.length < i + n) return; const h = b[0], q = b.subarray(i, i + n); c.b = b.subarray(i + n); const ty = h >> 4;
        if (ty === 1) { const L = q[0] << 8 | q[1]; if (q.toString('utf8', 2, 2 + L) !== 'MQTT' || q[2 + L] !== 4) { log.bad++; ws.close(); return; } const S = []; for (let k = 6 + L; k + 1 < q.length;) { const n = q[k] << 8 | q[k + 1]; S.push(q.toString('utf8', k + 2, k + 2 + n)); k += 2 + n; } c.id = S[0]; const fl = q[3 + L], who = fl & 128 ? S.slice(1) : []; if (login && (who[0] !== login[0] || who[1] !== login[1] || !(fl & 64))) { log.no++; ws.send(Buffer.from([32, 2, 0, 4])); ws.close(); return; } if (!login && S.length > 1) log.bad++; ws.send(Buffer.from([32, 2, 0, 0])); }
        else if (ty === 8) { if ((h & 15) !== 2) log.bad++; const R = []; let k = 2; while (k < q.length) { const L = q[k] << 8 | q[k + 1], t = q.toString('utf8', k + 2, k + 2 + L); k += 3 + L; c.sub.add(t); R.push(0); } ws.send(Buffer.from([144, 2 + R.length, q[0], q[1], ...R])); }
        else if (ty === 10) { let k = 2; while (k < q.length) { const L = q[k] << 8 | q[k + 1]; c.sub.delete(q.toString('utf8', k + 2, k + 2 + L)); k += 2 + L; } ws.send(Buffer.from([176, 2, q[0], q[1]])); }
        else if (ty === 12) ws.send(Buffer.from([208, 0]));
        else if (ty === 3) { const L = q[0] << 8 | q[1], t = q.toString('utf8', 2, 2 + L), v = q.toString('utf8', 2 + L); log.pub++; log.bytes += q.length; const g = t.split('/')[2]; log.topics[g] = (log.topics[g] || 0) + 1; last.push([t, v]); if (last.length > 300) last.shift(); const o = Buffer.concat([Buffer.from([48]), len(q.length), q]); for (const e of C) if (e.sub.has(t)) e.ws.send(o); }
        else log.bad++; } }); });
});
