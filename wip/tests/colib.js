// общее для проверок вдвоём: сервер пересылки, страницы игроков, счёт
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const { createRelay } = require('/home/user/net/electron/lan.js');
let ok = 0, bad = 0; const errs = [];
const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok  ' : 'BAD ') + n + (x === undefined ? '' : ' · ' + (typeof x === 'string' ? x : JSON.stringify(x)))); return !!c; }, W = ms => new Promise(r => setTimeout(r, ms));
const till = async (f, ms = 8000, step = 150) => { const t = Date.now(); let v; while (Date.now() - t < ms) { v = await f(); if (v) return v; await W(step); } return v; };
let b;
const relay = async port => { const r = createRelay({ port: port || 0, host: '127.0.0.1' }); r.port = await r.ready; return r; };
const open = async (page, nm, cls, gfx = 'low', o = {}) => { b = b || await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const c = await b.newContext(Object.assign({ viewport: { width: 640, height: 360 } }, o.ctx)), p = await c.newPage(); p.nm = nm;
  p.on('pageerror', e => errs.push(nm + ': ' + String(e.stack || e).slice(0, 500)));
  p.on('console', m => { if (/error|warning/.test(m.type()) && !/GPU stall|GL Driver|fonts\.g|ERR_|WebSocket connection/.test(m.text())) errs.push(nm + ' console: ' + m.text().slice(0, 400)); });
  await p.addInitScript(g => { try { if (!localStorage.getItem('dungeons.set')) localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) { } }, gfx); if (o.init) await p.addInitScript(o.init);
  await p.goto('file://' + page); await p.waitForTimeout(600);
  await p.evaluate(([i, n]) => { document.querySelector(`#clist .cbtn[data-i="${i}"]`).click(); document.querySelector('#cname').value = n; document.querySelector('#cnew').requestSubmit(); }, [cls, nm]); await p.waitForTimeout(500);
  await p.evaluate(draw => { const D = __dbg; window.__real = D.R.render.bind(D.R); if (!draw) { D.R.render = () => { }; D.R.compile = () => { }; } window.V = D.views.dungeon; window.CO = D.CO; window.MP = D.MP; window.P = D.P; window.S = D.S; window.fr = () => MP.friends()[0]; const t = document.querySelector('#toast'); window.__t = []; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => __t.push(n.textContent)))).observe(t, { childList: true }); }, !!o.draw); return p; };
const st = p => p.evaluate(() => ({ fk: CO.fk, own: CO.own, n: CO.list.length, ek: CO.ek, f: V.F, foes: V.foes.length, me: CO.me }));
const done = async () => { console.log(ok + ' ok, ' + bad + ' bad'); console.log('ошибки:', errs.slice(0, 12)); if (b) await b.close(); process.exit(bad || errs.length ? 1 : 0); };
module.exports = { T, W, till, relay, open, st, done, errs };
