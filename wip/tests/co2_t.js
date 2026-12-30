// co2.js <page> [gfx]: два игрока через настоящий сервер пересылки: общий этаж, враги, урон, босс, помощь, передача врагов
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const { createRelay } = require('/home/user/net/electron/lan.js');
const page = process.argv[2], gfx = process.argv[3] || 'low', part = process.argv[4] || 'all';let ok = 0, bad = 0;const T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok  ' : 'BAD ') + n + (x === undefined ? '' : ' · ' + (typeof x === 'string' ? x : JSON.stringify(x)))); }, W = ms => new Promise(r => setTimeout(r, ms));
(async () => { const relay = createRelay({ port: 0, host: '127.0.0.1' }), port = await relay.ready;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), errs = [];
  const open = async (nm, cls) => { const c = await b.newContext({ viewport: { width: 640, height: 360 } }), p = await c.newPage(); p.nm = nm;
    p.on('pageerror', e => errs.push(nm + ': ' + String(e.stack || e).slice(0, 400))); p.on('console', m => { if (/error|warning/.test(m.type()) && !/GPU stall|GL Driver|fonts\.g|ERR_|WebSocket connection/.test(m.text())) errs.push(nm + ' console: ' + m.text().slice(0, 300)); });
    await p.addInitScript(g => { try { if (!localStorage.getItem('dungeons.set')) localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) { } }, gfx); await p.goto('file://' + page); await p.waitForTimeout(600);
    await p.evaluate(([i, n]) => { document.querySelector(`#clist .cbtn[data-i="${i}"]`).click(); document.querySelector('#cname').value = n; document.querySelector('#cnew').requestSubmit(); }, [cls, nm]); await p.waitForTimeout(500);
    await p.evaluate(() => { const D = __dbg; D.R.render = () => { }; D.R.compile = () => { }; window.V = D.views.dungeon; window.CO = D.CO; window.MP = D.MP; window.P = D.P; window.fr = () => MP.friends()[0]; const t = document.querySelector('#toast'); window.__t = []; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => __t.push(n.textContent)))).observe(t, { childList: true }); }); return p; };
  const A = await open('Лира', 0), B = await open('Борис', 2);
  await A.evaluate(p => MP.joinLan('127.0.0.1', p), port); await B.evaluate(p => MP.joinLan('127.0.0.1', p), port); await W(500);
  T('видят друг друга', await A.evaluate(() => MP.friends().map(p => p.nm + ' ' + p.C.id).join()) === 'Борис mage' && await B.evaluate(() => MP.friends().map(p => p.nm + ' ' + p.C.id).join()) === 'Лира warrior');
  T('карточка друга слева', await B.evaluate(() => (document.querySelector('.pm') || {}).textContent));
  await A.evaluate(() => __dbg.go('city')); await B.evaluate(() => __dbg.go('city')); await W(1500);
  T('в городе друг стоит рядом', await A.evaluate(() => !!(fr().h && fr().h.parent === __dbg.views.city.sc)));
  // вход в подземелье и вход следом
  await A.evaluate(() => __dbg.goL('dungeon', 1)); await W(800); T('у второго подсказка о входе', await B.evaluate(() => __t.join(' / ')));
  await B.evaluate(() => MP.follow(fr())); await W(700);
  const st = p => p.evaluate(() => ({ fk: CO.fk, own: CO.own, n: CO.list.length, ek: CO.ek, f: V.F, foes: V.foes.length, me: CO.me }));
  let a = await st(A), c = await st(B); T('один и тот же этаж', a.fk === c.fk && a.n === 1 && c.n === 1, [a, c]); T('врагов ведёт первый', a.own && !c.own);
  T('вошёл рядом с другом', await B.evaluate(() => Math.hypot(P.pos.x - fr().tx, P.pos.z - fr().tz) < 3));
  T('модель друга стоит на этаже', await B.evaluate(() => !!(fr().h && fr().h.parent === V.coop.lvl)));
  // враги двигаются одинаково
  await A.evaluate(() => { P.max = P.hp = 1e6; }); await B.evaluate(() => { P.max = P.hp = 1e6; });
  await A.evaluate(() => { const e = V.foes[3]; P.pos.copy(e.pos).x += 1.2; }); await B.evaluate(() => { const e = V.foes[3]; P.pos.copy(e.pos).z += 1.2; }); await W(2500);
  const cmp = async () => { const [x, y] = await Promise.all([A, B].map(p => p.evaluate(() => V.foes.map(e => [e.id, e.pos.x, e.pos.z, e.hp / e.max, e.st])))); const m = new Map(y.map(r => [r[0], r])); let n = 0, d = 0, md = 0, hp = 0, ch = 0; for (const r of x) { const q = m.get(r[0]); if (!q) { n++; continue; } if (r[4] !== 'chase') continue; ch++; const L = Math.hypot(r[1] - q[1], r[2] - q[2]); d += L; md = Math.max(md, L); hp = Math.max(hp, Math.abs(r[3] - q[3])); } return { всего: [x.length, y.length], нет: n, вБою: ch, расхождение: +(d / (ch || 1)).toFixed(2), худшее: +md.toFixed(2), здоровье: +hp.toFixed(3) }; };
  let q = await cmp(); T('враги на тех же местах', q.нет === 0 && q.вБою > 0 && q.худшее < 2, q);
  // ведущий далеко: враг рядом со вторым бьёт второго
  await A.evaluate(() => { P.pos.copy(V.foes[3].pos).x += 26; }); await B.evaluate(() => { const e = V.foes.find(e => !e.D.ranged && !e.D.fly && e.st !== 'sleep') || V.foes[3]; window.E0 = e.id; P.pos.copy(e.pos).z += 1.2; P.hp = 1e6; }); const hb = await (async () => { for (let i = 0; i < 60; i++) { const v = await B.evaluate(() => { const e = V.foes.find(e => e.id === E0); if (e && Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) > 3) { P.pos.copy(e.pos).z += 1.2; } return Math.round(1e6 - P.hp); }); if (v > 3) return v; await W(150); } return 0; })();
  T('враг бьёт второго, пока первый далеко', hb > 3, hb); await A.evaluate(() => { P.pos.set(fr().tx + 1, 0, fr().tz); }); await W(600);
  // урон второго игрока
  const id = await B.evaluate(() => { const e = V.foes.filter(e => e.st === 'chase').sort((a, b) => b.hp - a.hp)[0]; window.E = e; return e.id; }); const h0 = await A.evaluate(id => { const e = V.foes.find(e => e.id === id); return e.hp; }, id);
  await B.evaluate(() => { V.__hurtFoe(E, E.max * .2); }); await W(400); const h1 = await A.evaluate(id => (V.foes.find(e => e.id === id) || { hp: 0 }).hp, id), hB = await B.evaluate(() => E.hp); T('удар второго игрока дошёл', h1 < h0 && Math.abs(h1 - hB) < h0 * .02, [h0, h1, hB].map(v => +v.toFixed(1)));
  const k0 = await Promise.all([A, B].map(p => p.evaluate(() => [V.foes.length, __dbg.S.hxp + (__dbg.S.lv || 1) * 1e6, __dbg.S.bag.gold || 0])));
  await B.evaluate(() => { for (let i = 0; i < 12 && V.foes.includes(E); i++) V.__hurtFoe(E, E.max); }); await W(500);
  const k1 = await Promise.all([A, B].map(p => p.evaluate(() => [V.foes.length, __dbg.S.hxp + (__dbg.S.lv || 1) * 1e6, __dbg.S.bag.gold || 0])));
  T('убит у обоих, опыт и золото у обоих', k1[0][0] === k1[1][0] && k1[0][0] < k0[0][0] && k1[0][1] > k0[0][1] && k1[1][1] > k0[1][1] && k1[0][2] > k0[0][2] && k1[1][2] > k0[1][2], [k0, k1]);
  // настоящие удары и умения обоих
  for (const p of [A, B]) await p.evaluate(() => { P.mmax = P.mp = 1e6; const e = V.foes.find(e => e.st === 'chase') || V.foes[0]; if (e) { P.pos.copy(e.pos).x += 1.5; } P.hold = true; window.__c = setInterval(() => { for (let i = 0; i < 5; i++) { P.cd[i] = 0; V.cast(i); } }, 350); });
  await W(5000); for (const p of [A, B]) await p.evaluate(() => { clearInterval(__c); P.hold = false; }); await W(1700); q = await cmp(); T('после боя у обоих одно и то же', q.нет === 0 && q.всего[0] === q.всего[1] && q.здоровье < .05, q);
  T('события доходят', await B.evaluate(() => fr().evn > 5) && await A.evaluate(() => fr().evn > 5), [await A.evaluate(() => fr().evn), await B.evaluate(() => fr().evn)]);
  // помощь павшему
  await A.evaluate(() => { P.pos.set(fr().tx + 1, 0, fr().tz); }); await B.evaluate(() => { P.inv = 0; P.max = 100; P.hp = 1; __dbg.S.bag.copper = 5; V.foes.slice().forEach(e => { }); }); await B.evaluate(() => { for (let i = 0; i < 40 && !P.dead; i++) { P.inv = 0; V.__hurt(50, 'lava'); } }); await W(500);
  T('павший ждёт помощи', await B.evaluate(() => P.dead && !!CO.wait && document.querySelector('#fallen').classList.contains('on') && __dbg.S.bag.copper === 5 && !document.querySelector('#modal.on')));
  T('у друга появилось действие', await A.evaluate(() => { const it = V.inter().find(i => i.rv); return it ? it.label : 'нет'; }) === 'Поднять героя: Борис', await A.evaluate(() => { const it = V.inter().find(i => i.rv); return it ? it.label : 'нет'; }));
  await A.evaluate(() => { for (const e of V.foes) if (e.pos.distanceTo(P.pos) < 12) { e.stun = 60; } P.pos.set(fr().tx + 1, 0, fr().tz); P.vel.set(0, 0, 0); V.inter().find(i => i.rv).act(); });
  // помощь длится 2,4 с игрового времени: на занятой машине это заметно дольше трёх секунд
  for (let i = 0; i < 80 && await B.evaluate(() => P.dead); i++) await W(150); await W(500);
  T('друг поднят', await B.evaluate(() => !P.dead && !CO.wait && P.hp > 20 && !document.querySelector('#fallen').classList.contains('on') && __dbg.S.bag.copper === 5), await B.evaluate(() => [P.dead, P.hp, __t.slice(-2)])); T('действие исчезло', await A.evaluate(() => !V.inter().some(i => i.rv) && !fr().dead));
  // хозяин врагов уходит на другой этаж
  await B.evaluate(() => { P.max = P.hp = 1e6; }); const f0 = await B.evaluate(() => V.foes.map(e => [e.id, +(e.hp / e.max).toFixed(2)])); await A.evaluate(() => V.__descend()); await W(900); a = await st(A); c = await st(B); T('первый ушёл на 2 этаж, врагов принял второй', a.f === 2 && c.f === 1 && a.own && c.own && !a.n && !c.n, [a, c]);
  const f1 = await B.evaluate(() => V.foes.map(e => [e.id, +(e.hp / e.max).toFixed(2)])); T('враги остались теми же', f0.length === f1.length, [f0.length, f1.length]); T('подсказка, куда ушёл друг', await B.evaluate(() => __t.slice(-3)));
  await B.evaluate(() => MP.follow(fr())); await W(900); a = await st(A); c = await st(B); // друг догнал в первые полторы секунды: врагов может повести и он. Важно, что ведёт ровно один
  T('снова вместе на 2 этаже', a.fk === c.fk && a.n === 1 && c.n === 1 && a.own !== c.own && a.foes === c.foes, [a, c]);
  // уход в город и возвращение: убитые остаются убитыми
  await A.evaluate(() => { V.foes.slice(0, 5).forEach(e => { for (let i = 0; i < 9 && V.foes.includes(e); i++) V.__hurtFoe(e, e.max * 3); }); }); await W(400); const left = await B.evaluate(() => V.foes.length); await A.evaluate(() => __dbg.go('city', 'tp')); await W(600);
  T('врагов ведёт второй', await B.evaluate(() => CO.own && !CO.list.length)); await A.evaluate(() => MP.follow(fr())); const t0=Date.now(); let tl=[]; for(let i=0;i<60;i++){ a = await st(A); c = await st(B); tl.push([Date.now()-t0,a.f,a.fk===c.fk?1:0,a.own?1:0,a.n,a.foes,c.foes].join(':')); if(a.fk===c.fk && !a.own && a.foes===c.foes && a.foes===left) break; await W(100);} console.log('ХОД', tl.join(' | ')); T('вернувшийся видит тот же бой', a.fk === c.fk && !a.own && c.own && a.foes === c.foes && a.foes === left, [a, c, left]);
  // собранная руда не вырастает заново, если уйти и вернуться
  const off0 = await A.evaluate(() => { const L = V.inter().filter(i => i.t && !i.off); L[0].off = 1; L[2].off = 1; return [[L[0].p.x, L[0].p.z], [L[2].p.x, L[2].p.z]]; }); await A.evaluate(() => __dbg.go('city', 'tp')); await W(500); await A.evaluate(() => MP.follow(fr())); await W(900);
  T('собранное не выросло заново', await A.evaluate(l => l.every(([x, z]) => { const i = V.inter().find(i => i.t && Math.abs(i.p.x - x) < .01 && Math.abs(i.p.z - z) < .01); return i && i.off && !i.o.parent; }), off0) && await A.evaluate(() => V.inter().filter(i => i.t && !i.off).length > 5));
  console.log(ok + ' ok, ' + bad + ' bad'); console.log('ошибки:', errs.slice(0, 12)); await b.close(); await relay.close(); process.exit(bad || errs.length ? 1 : 0); })().catch(e => { console.log('СБОЙ', e); process.exit(2); });
