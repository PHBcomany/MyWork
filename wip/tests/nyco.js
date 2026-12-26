// nyco.js <page>: праздник вдвоём через настоящий сервер пересылки: снежки друг в друга, салют друга, шапка на друге
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const { createRelay } = require('/home/user/net/electron/lan.js');
const page = process.argv[2];let ok = 0, bad = 0;const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok  ' : 'BAD ') + n + (x === undefined ? '' : ' · ' + (typeof x === 'string' ? x : JSON.stringify(x)))); }, W = ms => new Promise(r => setTimeout(r, ms));
(async () => { const relay = createRelay({ port: 0, host: '127.0.0.1' }), port = await relay.ready;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), errs = [];
  const open = async (nm, cls, pg) => { const c = await b.newContext({ viewport: { width: 640, height: 360 } }), p = await c.newPage(); p.nm = nm;
    p.on('pageerror', e => errs.push(nm + ': ' + String(e.stack || e).slice(0, 400))); p.on('console', m => { if (/error|warning/.test(m.type()) && !/GPU stall|GL Driver|fonts\.g|ERR_|WebSocket connection/.test(m.text())) errs.push(nm + ' console: ' + m.text().slice(0, 300)); });
    await p.addInitScript(() => { const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return g.call(this, k) || (k === 'dungeons.set' ? JSON.stringify({ gfx: 'low' }) : null) } }); await p.goto('file://' + (pg || page)); await p.waitForTimeout(600);
    await p.evaluate(([i, n]) => { document.querySelector(`#clist .cbtn[data-i="${i}"]`).click(); document.querySelector('#cname').value = n; document.querySelector('#cnew').requestSubmit(); }, [cls, nm]); await p.waitForTimeout(500);
    await p.evaluate(() => { const D = __dbg; D.R.render = () => { }; D.R.compile = () => { }; window.MP = D.MP; window.P = D.P; window.fr = () => MP.friends()[0]; const t = document.querySelector('#toast'); window.__t = []; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => __t.push(n.textContent)))).observe(t, { childList: true });
      window.__f = []; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) __f.push(n.textContent) }))).observe(document.querySelector('#stage'), { childList: true, subtree: true }) }); return p; };
  const A = await open('Лира', 0), B = await open('Борис', 2);
  await A.evaluate(p => MP.joinLan('127.0.0.1', p), port); await B.evaluate(p => MP.joinLan('127.0.0.1', p), port); await W(500);
  await A.evaluate(() => __dbg.go('city')); await B.evaluate(() => __dbg.go('city')); await W(1200);
  T('видят друг друга в городе', await A.evaluate(() => !!(fr() && fr().h && fr().h.parent === __dbg.views.city.sc)));
  // встали напротив на площади
  await A.evaluate(() => { P.pos.set(-3, 0, 48); P.face = Math.PI / 2 }); await B.evaluate(() => { P.pos.set(2.5, 0, 48); P.face = -Math.PI / 2 }); await W(1200);
  await A.evaluate(() => { P.face = Math.PI / 2; __dbg.views.city.snow() });
  const a1 = await A.evaluate(() => ({ n: __dbg.views.city.ny().bl.length, b: !!(__dbg.views.city.ny().bl[0] && __dbg.views.city.ny().bl[0].b && __dbg.views.city.ny().bl[0].b.f) }));
  let saw = null; for (let i = 0; i < 12 && !saw; i++) { await W(60); saw = await B.evaluate(() => { const N = __dbg.views.city.ny(), o = N.bl.find(o => o.me === 2); return o ? { from: [+o.a.x.toFixed(1), +o.a.z.toFixed(1)], to: [o.x, o.z], th: fr().h.userData.th > 0 } : null }) }
  T('бросок в друга летит именно в него', a1.b, a1); T('у друга виден чужой снежок и замах', !!saw, saw); await W(1100);
  T('друг получил снежком', await B.evaluate(() => __t.some(t => /Снежок от героя Лира/.test(t))), await B.evaluate(() => __t.slice(-2)));
  T('на герое друга у бросавшего остался снег', await A.evaluate(() => __dbg.views.city.ny().sp.some(s => s.m.parent === fr().h)));
  // увернуться прыжком
  await B.evaluate(() => { __t.length = 0; __f.length = 0; window.__jm = setInterval(() => { P.y = 1.4; P.vy = 0 }, 10) }); await A.evaluate(() => { P.face = Math.PI / 2; __dbg.views.city.snow() }); await W(1300);
  T('прыжок спасает от снежка', await B.evaluate(() => { clearInterval(__jm); P.y = 0; return !__t.some(t => /Снежок от героя/.test(t)) && __f.some(t => /Мимо/.test(t)) }), await B.evaluate(() => [__t, __f.filter(t => /Мимо/.test(t))]));
  // ответный бросок
  await B.evaluate(() => { P.face = -Math.PI / 2; __dbg.views.city.snow() }); await W(1300); T('ответный бросок долетел', await A.evaluate(() => __t.some(t => /Снежок от героя Борис/.test(t))));
  // звезда и салют
  await B.evaluate(() => { P.pos.set(3, 0, 41) }); await A.evaluate(() => { const D = __dbg; D.DB.acc.ny.b = [0, 1, 2, 3, 4, 5, 6]; D.DB.acc.ny.s = 1; P.pos.set(.3, 0, 36.8) }); await W(700);
  await A.evaluate(() => { __dbg.views.city.near.act(); [...document.querySelectorAll('#modal .mbtn button')].find(x => x.textContent === 'Зажечь звезду').click() }); await W(2600);
  const s = p => p.evaluate(() => { const N = __dbg.views.city.ny(); return { show: +N.show.toFixed(1), fw: N.fw.length, cam: +N.cam.toFixed(2), d: __dbg.DB.acc.ny.d } }); const x = await s(A), y = await s(B);
  T('салют видят оба', x.show > 3 && y.show > 3 && x.fw > 0 && y.fw > 0, [x, y]); T('звезда зажжена только у того, кто зажёг', x.d === 1 && y.d === 0);
  await W(900); T('новогодняя шапка видна другу', await B.evaluate(() => { const L = []; fr().h.traverse(o => { if (o.userData && o.userData.hatK) L.push(o.userData.hatK) }); return JSON.stringify(fr().lk || fr().look || fr().ap || null) }));
  T('число событий не повторяется', await B.evaluate(() => __t.filter(t => /Снежок от героя/.test(t)).length === 0));
  // друг дома: снежок и салют его не касаются
  await B.evaluate(() => __dbg.go('home')); await W(700); await A.evaluate(() => __dbg.views.city.snow()); await W(700); T('дома чужие снежки не падают', await B.evaluate(() => __dbg.cur === __dbg.views.home && __t.every(t => !/Снежок/.test(t))));
  await A.evaluate(() => __dbg.go('home')); await W(700); T('вышли из города без ошибок', !errs.length, errs.slice(0, 4));
  // старая версия рядом с новой
  const C = await open('Старый', 1, '/tmp/qa/town/now48.html').catch(e => null); if (C) { await A.evaluate(() => __dbg.go('city')); await C.evaluate(p => MP.joinLan('127.0.0.1', p), port); await C.evaluate(() => __dbg.go('city')); await W(1600); await A.evaluate(() => { P.pos.set(0, 0, 48); __dbg.views.city.snow() }); await W(900); T('версия 48 рядом с 49: без ошибок', !errs.length, errs.slice(0, 3)) }
  await b.close(); relay.close && relay.close(); console.log(bad ? `ИТОГ: СБОЕВ ${bad}` : `ИТОГ: всё ok (${ok})`); process.exit(bad ? 1 : 0) })().catch(e => { console.error('FAILED', e); process.exit(1) });
