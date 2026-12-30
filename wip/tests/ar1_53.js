// ar1_53.js <страница> <папка> <класс> <n> [качество] [размер] [touch] : первый бой, снимки по ходу
const { start } = require('./arl53.js'), fs = require('fs'); const [, , page, dir, cls = '0', n = '1', gfx = 'high', size = '1280x720', touch] = process.argv; fs.mkdirSync(dir, { recursive: true });
(async () => { const T = await start(page, { size, gfx, cls: +cls, touch: !!touch }), P = dir + '/n' + n + 'c' + cls + (touch ? 't' : '') + '_';
  const r = await T.ev(n => { const t = window.__pn(); __dbg.go('arena', { n, sk: .6, seed: 77 }); const A = __dbg.views.arena.AN; return [Math.round(window.__pn() - t), A.F.map(f => f.nm + ' ' + f.C.id + ' ' + f.tm + ' ' + Math.round(f.max))]; }, +n); console.log('сборка мс', r[0]); console.log(r[1].join(' | '));
  const st = () => T.ev(() => { const A = __dbg.views.arena.AN; return A ? [A.st, 'р' + A.rd, A.t.toFixed(1), A.tt.toFixed(1), A.sc.join(':'), A.F.map(f => Math.round(f.hp / f.max * 100) + (f.dead ? 'x' : '')).join(' ')].join(' ') : 'нет'; });
  await T.adv(.9); await T.shot(P + '1.png'); await T.adv(2.2); await T.shot(P + '2.png'); await T.adv(1.2); await T.shot(P + '3.png'); await T.adv(1.1); await T.shot(P + '4.png'); console.log(await st());
  for (let k = 0; k < 4; k++) { await T.adv(2.6); await T.shot(P + (5 + k) + '.png'); console.log(await st()); }
  for (let k = 0; k < 40; k++) { await T.adv(3); const s = await st(); if (k % 4 === 0 || /res/.test(s)) console.log(s); if (/^res|нет/.test(s)) break; }
  await T.shot(P + '9.png'); await T.ev(() => { const b = [...document.querySelectorAll('#modal button')].find(b => /столиц/.test(b.textContent)); b && b.click(); }); await T.w(300); await T.adv(.5); await T.w(300); await T.adv(.5); console.log('после', await T.ev(() => [Object.keys(__dbg.views).find(k => __dbg.views[k] === __dbg.cur), __dbg.P.hp, __dbg.P.max, document.body.className].join(' '))); await T.shot(P + '91.png');
  await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
