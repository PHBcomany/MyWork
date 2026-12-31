// node hom54u.js <страница> <папка> <что: pen|act|beds|sim> [phone] : звери и грядки
const { start } = require('./lib52.js'); const [, , page, dir, what = 'pen', ph] = process.argv; const fs = require('fs'); fs.mkdirSync(dir, { recursive: true });
(async () => {
  const phone = ph === 'phone', T = await start(page, { own: ['p1', 'p2', 'g1', 'g2', 'cook', 'pet'], hs: [0, 0, 1], summer: true, size: phone ? '915x412' : '1280x720', touch: phone, gfx: 'mid', cls: 4 }), { p } = T;
  const TA = [['cow', 100, 80, 1], ['sheep', 100, 80, 1], ['hen', 100, 80, 2], ['boar', 100, 80, 1], ['hen', 40, 80, 0], ['cow', 30, 80, 0], ['hen', 100, 20, 3], ['sheep', 100, 80, 0], ['boar', 50, 80, 0], ['hen', 100, 80, 1]];
  await T.ev(L => { const D = __dbg; D.S.lv = 20; D.S.feeder = 9; D.S.tamed = L.map((a, i) => ({ k: a[0] === 'boar' ? undefined : a[0], n: ['Мурка', 'Кудряш', 'Пеструшка', 'Хрюн', 'Цыпа', 'Зорька', 'Ряба', 'Облачко', 'Пятачок', 'Клуша'][i], g: a[1], food: a[2], pd: a[3] })); D.S.store.carrot = 3; D.S.beds = [0.1, 0.6, 1, -1, -1, -1, -1, -1, -1]; D.S.bedK = ['carrot', 'wheat', 'pumpkin']; }, TA);
  await T.yard(); await T.w(900);
  const hint = () => T.ev(() => { const h = document.querySelector('#hhint'); return h.classList.contains('on') ? h.textContent : ''; });
  const step = sec => T.ev(n => { const V = __dbg.cur; for (let i = 0; i < n; i++) V.update(1 / 60); }, Math.round(sec * 60)); const key = async (k, sec) => { await p.keyboard.down(k); await step(sec); await p.keyboard.up(k); await step(.05); };
  if (what === 'pen') {
    await T.ev(() => { __dbg.P.pos.set(11.1, 0, 2.9); __dbg.P.face = 0; }); await step(.6); console.log('у калитки:', await hint()); await T.shot(dir + '/gate0.png');
    await key('KeyS', .4); await T.shot(dir + '/gate1.png'); await key('KeyS', .5); const z = await T.ev(() => [__dbg.P.pos.x, __dbg.P.pos.z]); T.is('через калитку вошёл в первый загон', z[1] > 6.2, z); await T.shot(dir + '/in1.png');
    await key('KeyW', 1); const w = await T.ev(() => [__dbg.P.pos.x, __dbg.P.pos.z]); T.is('и вышел обратно', w[1] < 5, w); await step(.6); await T.shot(dir + '/gate2.png');
    await T.ev(() => { __dbg.P.pos.set(14.35, 0, 3.6); }); await step(.5); await key('KeyS', 1); const z2 = await T.ev(() => [__dbg.P.pos.x, __dbg.P.pos.z]); T.is('через калитку вошёл во второй загон', z2[1] > 6.2, z2); await T.shot(dir + '/in2.png');
  }
  const st = () => T.ev(() => { const s = __dbg.S.store; return { milk: s.milk || 0, wool: s.wool || 0, egg: s.egg || 0, spore: s.spore || 0, carrot: s.carrot || 0, feeder: __dbg.S.feeder }; });
  if (what === 'act') {
    // поставить зверя на открытое место, остальных отвести, подойти и нажать F
    const near = async i => { await T.ev(i => { const D = __dbg, A = D.views.home.__y().animals, a = A[i]; window.__p2 = window.__p2 || A.map(b => b.position.x > 12.7); const p2 = __p2[i]; A.forEach((b, j) => { b.userData.hold = 99; if (j !== i) b.position.set((__p2[j] ? 17.4 : 6.8) + (j % 3) * .6, 0, 10 - (j % 2) * .7); }); a.position.set(p2 ? 14.6 : 10.2, 0, 7.6); a.rotation.y = 1.4; D.P.pos.set(a.position.x + (p2 ? .3 : .3), 0, a.position.z - .95 - a.scale.x * .2); D.P.vel.set(0, 0, 0); }, i); await step(.3); return hint(); };
    for (const [i, want, k] of [[0, /подоить/, 'milk'], [1, /остричь/, 'wool'], [3, /забрать грибы/, 'spore']]) { const h = await near(i), a = await st(); T.is('подсказка: ' + h, want.test(h), h); await p.keyboard.press('KeyF'); await step(.55); await T.shot(dir + `/act_${k}.png`); await step(1.1); const b = await st(); T.is(`${k}: ${a[k]} → ${b[k]}`, b[k] === a[k] + 1, b); await step(.3); const h2 = await hint(); T.is('дальше: ' + h2, /погладить/.test(h2), h2); await p.keyboard.press('KeyF'); await step(.3); if (!i) await T.shot(dir + '/act_love.png'); await step(.5); }
    { await T.ev(() => { __dbg.S.feeder = 0; __dbg.S.tamed[6].food = 20; }); const h = await near(6), a = await st(); T.is('голодная: ' + h, /покормить с рук/.test(h), h); await p.keyboard.press('KeyF'); await step(1.1); const b = await st(), f = await T.ev(() => __dbg.S.tamed[6].food); T.is(`корм с рук: сытость ${Math.round(f)}`, f > 95, [a, b, f]); }
    { // шаг в сторону отменяет дойку
      await T.ev(() => { __dbg.S.tamed[0].pd = 1; }); await near(0); const a = await st(); await p.keyboard.press('KeyF'); await step(.3); await key('KeyD', .4); await step(1.2); const b = await st(); T.is('шаг в сторону отменил дойку', a.milk === b.milk, [a, b]); }
    for (const [x, z, n] of [[7.75, 7.15, 'первое'], [17.25, 7.15, 'второе']]) { await T.ev(([x, z]) => { const D = __dbg, A = D.views.home.__y().animals; A.forEach((b, j) => { b.userData.hold = 99; b.position.set((__p2[j] ? 14.4 : 10.4) + (j % 2) * .8, 0, 6.6 + (j % 5) * .8); }); D.P.pos.set(x, 0, z + 1.3); D.P.face = Math.PI; }, [x, z]); await step(.4); const h = await hint(), a = await st(); await T.shot(dir + `/nest_${n === 'первое' ? 1 : 2}.png`); const m = /\((\d)\)/.exec(h); T.is(`${n} гнездо: ${h}`, !!m, h); await p.keyboard.press('KeyF'); await step(1.1); const b = await st(); T.is(`яйца ${a.egg} → ${b.egg}`, m && b.egg - a.egg === +m[1], b); }
  }
  if (what === 'yard') {
    // колодец, сено, телега
    for (const [x, z, n, want] of [[10.4, -1.9, 'Колодец', null], [7.6, 1.1, 'Сено', 'feeder'], [9.6, 3.4, 'Телега', 'potato']]) { await T.ev(([x, z]) => { const D = __dbg; D.P.pos.set(x, 0, z); D.P.hp = 20; }, [x, z]); await step(.3); const h = await hint(); T.is('подсказка: ' + h, h.includes(n), h); const a = await T.ev(() => [__dbg.S.feeder, __dbg.S.store.potato || 0, __dbg.S.store.pumpkin || 0, __dbg.P.hp]); await p.keyboard.press('KeyF'); await step(.45); await T.shot(dir + `/yard_${n === 'Колодец' ? 'well' : n === 'Сено' ? 'hay' : 'cart'}.png`); await step(.8); const b = await T.ev(() => [__dbg.S.feeder, __dbg.S.store.potato || 0, __dbg.S.store.pumpkin || 0, __dbg.P.hp]); T.is(`${n}: ${a.map(v => Math.round(v))} → ${b.map(v => Math.round(v))}`, n === 'Колодец' ? b[3] > 100 : n === 'Сено' ? b[0] - a[0] >= 2 : b[1] === a[1] + 1 && b[2] === a[2] + 1, b); await step(.3); console.log('  потом:', await hint()); }
  }
  if (what === 'beds') {
    const B = [[-10.2, 5], [-10.2, 7], [-10.2, 9]];
    for (let i = 0; i < 3; i++) { await T.ev(b => { __dbg.P.pos.set(b[0], 0, b[1] - .85); }, B[i]); await step(.3); const h = await hint(), g = () => T.ev(i => [__dbg.S.beds[i], (__dbg.S.bedW || [])[i] || 0], i), a = await g(); await p.keyboard.press('KeyF'); await step(.5); await T.shot(dir + `/bed${i}_a.png`); await step(.7); const b = await g(), h2 = await hint(); console.log(i, h, '|', a, '→', b, '|', h2); await T.shot(dir + `/bed${i}_b.png`); if (i < 2) { T.is('полив ускорил рост', b[0] - a[0] > .19 && b[1] > 0, [a, b]); T.is('подпись «растёт»', /растёт/.test(h2), h2); await p.keyboard.press('KeyF'); await step(1.2); const c = await g(); T.is('второй раз сразу нельзя', c[0] - b[0] < .05, c); } else T.is('урожай собран', b[0] === -1 && !b[1], b); }
    // вторая половина роста: снова можно полить
    await T.ev(() => { __dbg.S.beds[0] = .55; __dbg.P.pos.set(-10.2, 0, 4.15); }); await step(.3); const h = await hint(); T.is('после середины роста снова «полить»: ' + h, /полить/.test(h), h); await p.keyboard.press('KeyF'); await step(1.2); T.is('полит во второй раз', (await T.ev(() => __dbg.S.bedW[0])) === 3); 
    await T.ev(() => { __dbg.S.beds[0] = -1; __dbg.S.bedW[0] = 3; __dbg.S.store.seed_radish = 2; }); await step(.3); await p.keyboard.press('KeyF'); await T.w(300); await T.ev(() => document.querySelector('#modal [data-sow="radish"]').click()); await step(.3); const c = await T.ev(() => [__dbg.S.beds[0], __dbg.S.bedW[0]]); T.is('новый посев снова сухой', c[0] >= 0 && c[1] === 0, c);
  }
  if (what === 'sim') {
    const r = await T.ev(() => { const D = __dbg, V = D.views.home, out = {}; D.S.tamed.forEach((t, i) => { t.pd = 0; t.pt = 0; t.food = 100; t.g = 100; t.st = 0; }); D.S.feeder = 40; V.update(1 / 60); V.__y().animals; const t0 = D.S.tamed.map(t => [t.k || 'boar', t.pd || 0]); for (let i = 0; i < 30 * 60 * 10; i++) V.update(.1); out.a = D.S.tamed.map(t => (t.k || 'boar') + ':' + (t.pd || 0) + ':' + Math.round(t.food)); out.feeder = D.S.feeder; out.hint = document.querySelector('#hhint').textContent;
      // звери не выходят из загонов и не лезут в стены
      let wall = 0; const A = V.__y().animals; for (let i = 0; i < 6000; i++) { V.update(1 / 30); if (i % 10 === 0) for (const a of A) { const x = a.position.x, z = a.position.z; if (x < 5.9 || x > 19.1 || z < 5.4 || z > 11.1 || (x > 12.1 && x < 13.4)) wall++; } } out.wall = wall; return out; });
    console.log(JSON.stringify(r)); T.is('звери не вышли за ограду', r.wall === 0, r.wall);
  }
  await T.end();
})();
