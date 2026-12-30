// acph53.js <страница> <папка> : кубок арены на телефоне 640x360, ставим пальцем
const { start } = require('./arl53.js'); const [, , page, dir] = process.argv;
(async () => {
  const T = await start(page, { size: '640x360', touch: true, gfx: 'low' });
  await T.ev(() => { const D = __dbg; for (const c of D.DB.chars) if (c.S) c.S.arn = null; D.S.arn = { r: 1900, b: 1950, w: 41 }; D.DB.acc.seals = 60; D.go('home', 'tp'); }); await T.adv(3);
  await T.ev(() => { const P = __dbg.P; P.pos.set(-4, 0, 9.5); P.vel.set(0, 0, 0); P.face = Math.PI; }); await T.adv(.5);
  await T.ev(() => __hx.decWin('acup')); await T.w(500); await T.adv(.2); await T.shot(dir + '/ph_lavka.png');
  const m = await T.ev(() => { const R = document.querySelector('#dwin').getBoundingClientRect(), b = document.querySelector('#dwa button').getBoundingClientRect(); return { win: [R.left | 0, R.top | 0, R.right | 0, R.bottom | 0], btn: [b.left | 0, b.top | 0, b.right | 0, b.bottom | 0], t: document.querySelector('#dwa button').innerText }; }); T.is('кнопка на экране', m.btn[3] <= 360 && m.btn[2] <= 640, m);
  await T.p.tap('#dwa button'); await T.w(300); await T.adv(.4); await T.shot(dir + '/ph_put.png'); const bs = await T.ev(() => ({ n: document.querySelector('#dbn').innerText, b: [...document.querySelectorAll('#dbb button')].map(b => b.innerText.trim() + (b.disabled ? ' (нет)' : '')) })); console.log(JSON.stringify(bs));
  await T.p.evaluate(() => [...document.querySelectorAll('#dbb button')].find(b => /Поставить/.test(b.innerText) || b.classList.contains('ok') || 1).setAttribute('data-tt', '1')); await T.p.tap('#dbb button[data-tt]'); await T.adv(1.2); T.is('кубок куплен и стоит', await T.ev(() => __dbg.DB.acc.dec.some(q => q[0] === 'acup') && __dbg.DB.acc.seals < 60), await T.ev(() => [__dbg.DB.acc.seals, __dbg.DB.acc.dec]));
  await T.ev(() => { const q = __dbg.DB.acc.dec.find(q => q[0] === 'acup'), P = __dbg.P; if (q) { P.pos.set(q[1], 0, q[2] + 1.25); P.vel.set(0, 0, 0); P.face = Math.PI; } }); await T.adv(1); await T.shot(dir + '/ph_dvor.png');
  await T.ev(() => __hx.decWin('acup')); await T.w(500); await T.adv(.2); await T.shot(dir + '/ph_live.png');
  await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
