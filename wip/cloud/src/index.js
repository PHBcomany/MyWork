// Данженс: игра через Интернет. Сервер только пересылает сообщения между игроками одной комнаты,
// так же, как домашний сервер в программе (electron/lan.js). Сохранений и паролей здесь нет.
import { DurableObject } from 'cloudflare:workers';

const PROTO = 1, MAX_PLAYERS = 10, MAX_CHARS = 48 * 1024, MAX_RATE = 60, QUIET = 75000;
const CODE = /^\/r\/(\d{8})$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url), room = CODE.exec(url.pathname);
    if (url.pathname === '/') return new Response('Данженс: сервер игры работает', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    if (!room) return new Response('Нет такой страницы', { status: 404 });
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Сюда входит только игра', { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(room[1])).fetch(request);
  }
};

// Комната. Между сообщениями она засыпает и не тратит бесплатные лимиты: всё нужное лежит в самих соединениях
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rate = new Map();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  // вошедшие игроки: [соединение, номер]
  players(but) {
    const out = [];
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (ws !== but && ws.readyState === 1 && a && a.id) out.push([ws, a.id]);
    }
    return out;
  }

  async fetch(request) {
    const go = new URL(request.url).searchParams.get('go'), [client, ws] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(ws);
    const n = this.players().length;
    // new: игрок открывает комнату, join: входит по коду друга, back: возвращается после обрыва связи.
    // Отказ уходит в ответ на первое сообщение: раньше игра не успевает услышать причину
    const no = go === 'join' && !n ? 4005 : go === 'new' && n ? 4006 : n >= MAX_PLAYERS ? 4001 : 0;
    ws.serializeAttachment({ k: crypto.randomUUID().slice(0, 8), t: Date.now(), no });
    if (await this.ctx.storage.getAlarm() === null) await this.ctx.storage.setAlarm(Date.now() + QUIET);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    const a = ws.deserializeAttachment();
    if (!a) return;
    if (a.no) { ws.close(a.no, 'no'); return; }
    if (typeof raw !== 'string' || raw.length > MAX_CHARS) { this.gone(ws); ws.close(1009, 'size'); return; }
    const now = Date.now(), r = this.rate.get(a.k) || { t: now, n: 0 };
    if (now - r.t > 1000) { r.t = now; r.n = 0; }
    this.rate.set(a.k, r);
    if (++r.n > MAX_RATE) { if (r.n > MAX_RATE * 4) { this.gone(ws); ws.close(4003, 'rate'); } return; }
    let m;
    try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (!a.id) {
      if (m.t !== 'hi' || m.p !== PROTO) { ws.close(4004, 'version'); return; }
      const all = this.players(ws);
      if (all.length >= MAX_PLAYERS) { ws.close(4001, 'full'); return; }
      a.id = 'p' + a.k;
      ws.serializeAttachment(a);
      ws.send(JSON.stringify({ t: 'me', id: a.id }));
      // положение остальных придёт от них самих: увидев новичка, каждый присылает себя заново
      ws.send(JSON.stringify({ t: 'peers', c: '', p: all.map(([, id]) => [id, {}]), x: [] }));
      this.tell(all, { t: 'peers', c: '', p: [[a.id, {}]], x: [] });
      return;
    }
    if (m.t === 'p' && m.c === '' && m.d && typeof m.d === 'object' && !Array.isArray(m.d)) this.tell(this.players(ws), { t: 'peers', c: '', p: [[a.id, m.d]], x: [] });
  }

  tell(list, o) {
    const s = JSON.stringify(o);
    for (const [ws] of list) try { ws.send(s); } catch (e) { }
  }

  gone(ws) {
    const a = ws.deserializeAttachment();
    if (a) this.rate.delete(a.k);
    if (!a || !a.id) return;
    ws.serializeAttachment(null);
    this.tell(this.players(ws), { t: 'peers', c: '', p: [], x: [a.id] });
  }
  async webSocketClose(ws, code) { this.gone(ws); try { ws.close(code === 1005 || code === 1006 ? 1000 : code, 'bye'); } catch (e) { } }
  async webSocketError(ws) { this.gone(ws); }

  // телефон мог пропасть из сети без прощания: игра каждые 25 секунд шлёт ping, молчащих убираем
  async alarm() {
    const now = Date.now();
    let left = 0;
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment(), p = this.ctx.getWebSocketAutoResponseTimestamp(ws), seen = Math.max(p ? +p : 0, a ? a.t : 0);
      if (now - seen > QUIET) { this.gone(ws); try { ws.close(4007, 'quiet'); } catch (e) { } } else left++;
    }
    if (left) await this.ctx.storage.setAlarm(now + QUIET);
  }
}
