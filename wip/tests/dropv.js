// dropv.js <страница> <папка> <размер> [касание] : рамка места, куда можно бросить вещь (окно героя и сумка)
const A = require('./arl53.js'); const [page, dir, size, touch] = process.argv.slice(2);
(async () => { const T = await A.start(page, { size: size || '1024x697', touch: touch === '1' }); const p = T.p;
  await p.evaluate(() => { const D = __dbg, S = D.S; S.inv.length = 0; const mk = (s, l, r) => { const it = D.makeItem(s, l, r, 0); S.inv.push(it); }; mk('chest', 9, 2); mk('head', 8, 1); mk('ring', 7, 3); S.eq.weapon = D.makeItem('weapon', 5, 2, 0); D.openInv(); });
  await T.adv(.3);
  const box = q => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.x, r.y, r.width, r.height].map(Math.round); }, q);
  const a = await box('[data-src="eq"][data-i="weapon"]'), z = await box('.hside'); console.log('оружие', a, 'место', z);
  const cdp = await p.context().newCDPSession(p), tp = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1, radiusX: 5, radiusY: 5 }] });
  const down = (x, y) => touch === '1' ? tp('touchStart', x, y) : p.mouse.move(x, y).then(() => p.mouse.down()), mv = (x, y) => touch === '1' ? tp('touchMove', x, y) : p.mouse.move(x, y), up = (x, y) => touch === '1' ? tp('touchEnd', x, y) : p.mouse.up();
  await down(a[0], a[1]); for (let i = 1; i <= 8; i++) await mv(a[0] + (z[2] + z[4] * .6 - a[0]) * i / 8, a[1] + (z[3] + z[5] * .7 - a[1]) * i / 8); await T.adv(.1);
  console.log('подсвечено', await p.evaluate(() => [...document.querySelectorAll('.dropok')].map(e => e.className))); await p.screenshot({ path: `${dir}/drop_hero_${size}.png` }); await up(z[0], z[1]);
  await p.evaluate(() => { __dbg.openInv('bag'); }); await T.adv(.2); const b0 = await box('[data-src="inv"][data-i="0"]'), b1 = await box('.bagc'); if (b0 && b1) { await down(b0[0], b0[1]); for (let i = 1; i <= 8; i++) await mv(b0[0] + 20 * i, b0[1] + 18 * i); await T.adv(.1); console.log('сумка подсвечено', await p.evaluate(() => [...document.querySelectorAll('.dropok')].map(e => e.className))); await p.screenshot({ path: `${dir}/drop_bag_${size}.png` }); await up(b0[0], b0[1]); }
  await T.end();
})().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
