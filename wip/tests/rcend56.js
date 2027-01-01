// rcend56.js <страница> : после свитка возврата кнопки расходников снова на месте (дочитал, прервал, ушёл посреди чтения)
const L = require('./lib52.js'); const [, , page] = process.argv;
(async () => { const T = await L.start(page, { size: '740x360', touch: true, gfx: 'low', own: 'all', hs: [1, 0, 0], cls: 0 }); await T.yard();
  const prep = async () => { await T.ev(() => { const D = __dbg, S = D.S; S.lv = 60; for (const k of ['scroll', 'potion', 'rune']) S.store[k] = 3; D.go('dungeon', 14) }); await T.w(1300); await T.ev(() => { const V = __dbg.views.dungeon; for (const e of V.foes) e.pos.set(900, 0, 900); __dbg.P.inv = 1e9; document.querySelector('#ms .mb[data-x="s"]').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })) }); await T.w(700) };
  const st = () => T.ev(() => [document.body.classList.contains('rcme'), getComputedStyle(document.querySelector('#rcast')).display, __dbg.cur === __dbg.views.city ? 'город' : __dbg.cur === __dbg.views.dungeon ? 'подземелье' : 'другое']);
  await prep(); let a = await st(); T.is('чтение идёт', a[0] && a[1] === 'block', a.join()); await T.ev(() => { __dbg.P.pos.x += 1.2 }); await T.p.keyboard.down('KeyD'); await T.w(300); await T.p.keyboard.up('KeyD'); await T.w(200); a = await st(); T.is('прервал шагом', !a[0] && a[1] === 'none', a.join());
  await prep(); await T.ev(() => __dbg.go('city', 'tp')); await T.w(900); a = await st(); T.is('ушёл посреди чтения', !a[0], a.join());
  await prep(); for (let i = 0; i < 30; i++) { await T.w(700); a = await st(); if (a[2] !== 'подземелье') break } await T.w(600); a = await st(); T.is('дочитал', !a[0] && a[2] !== 'подземелье', a.join());
  await T.end() })().catch(e => { console.log('СБОЙ', e.stack || e); process.exit(1) });
