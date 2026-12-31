// hswait54u.js <страница> : окно «Ваш дом готов» ждёт, пока игрок ставит украшение или смотрит другое окно
const { start } = require('./lib52.js'); const [, , page] = process.argv;
(async () => {
  const T = await start(page, { own: [], hs: 0, hp: [0, 0], summer: true, gfx: 'low', cls: 0, size: '1280x720' });
  const step = sec => T.ev(n => { const V = __dbg.cur; for (let i = 0; i < n; i++) V.update(1 / 60); }, Math.round(sec * 60));
  const title = () => T.ev(() => { const m = document.querySelector('#modal'); return m.classList.contains('on') ? (m.querySelector('h2,h3,.mh,b') || m).textContent.trim().slice(0, 40) : ''; });
  for (const how of ['украшение', 'сумка', 'сразу']) {
    await T.ev(() => { const D = __dbg, A = D.DB.acc; A.hs = 0; A.hp = [2, -2, 0]; D.S.store.gold = 90000; D.S.dec = D.S.dec || []; D.go('city', 'tp'); }); await T.w(400); await T.ev(() => __dbg.go('home', 'tp')); await T.w(900);
    const p = await T.ev(() => { const D = __dbg, V = D.views.home; if (!D.DB.acc.hp) return 'нет участка'; V.hs.build(1); return JSON.stringify(D.DB.acc.hs); }); console.log(how, 'дом', p);
    if (how === 'украшение') { const r = await T.ev(() => { const V = __dbg.views.home; V.dec.mode('bench'); const q = V.dec.dm; const m = typeof q === 'function' ? q() : q; return !!m && m.k; }); console.log('  режим расстановки:', r); }
    if (how === 'сумка') await T.ev(() => __dbg.openInv('bag'));
    // постройка идёт по кадрам, окно по часам
    await step(4.6); await T.w(1300); await step(.5); const a = await title();
    T.is(`${how}: ${how === 'сразу' ? 'окно пришло' : 'окно не мешает'}`, how === 'сразу' ? /готов/.test(a) : !/готов/.test(a), a);
    if (how === 'украшение') await T.ev(() => __dbg.views.home.dec.off()); if (how === 'сумка') await p2();
    if (how !== 'сразу') { if (how === 'сумка') await step(4.6); await T.w(1700); const b = await title(); T.is(`${how}: потом окно пришло`, /готов/.test(b), b); }
    await T.ev(() => { const x = [...document.querySelectorAll('#modal .mbtn button')].find(b => /Осмотр/.test(b.textContent)); x && x.click(); }); await T.w(300);
  }
  async function p2() { await T.p.keyboard.press('Escape'); await T.w(200); }
  await T.end();
})();
