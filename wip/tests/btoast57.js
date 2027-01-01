// btoast57.js <страница> <pc|touch> <размеры через запятую> [снимок.png] : сообщения во время боя с боссом стоят под его панелью и ничего не закрывают, строка фазы цела
const L = require('./lib52.js'); const [, , page = 'off57.html', kind = 'touch', sz = '740x360', png = ''] = process.argv;
(async () => { const touch = kind === 'touch', S0 = sz.split(','), T = await L.start(page, { size: S0[0], touch, gfx: 'low', own: 'all', hs: [1, 0, 0], seals: 340, g: 1840, cls: 1 });
  await T.yard(); await T.ev(() => { const S = __dbg.S; S.lv = 60; S.hxp = 900; for (const k of ['kitB', 'hp1', 'scroll']) S.store[k] = 3; });
  await T.ev(() => __dbg.go('dungeon', 10)); await T.w(900);
  await T.ev(() => { const V = __dbg.views.dungeon, P = __dbg.P, b = V.boss; P.inv = 1e9; b.hp = b.max = 1e9; P.pos.x = b.pos.x + 5; P.pos.z = b.pos.z + 5; }); await T.w(1600);
  const on = await T.ev(() => getComputedStyle(document.querySelector('#bossbar')).display); T.is('бой с боссом начался', on === 'block', on);
  let i = 0; for (const s of S0) { const [w, h] = s.split('x').map(Number); await T.p.setViewportSize({ width: w, height: h }); await T.w(1100);
    for (const cast of [0, 1]) { const r = await T.ev(([cast, touch]) => { const q = document.querySelector('#toast'); q.innerHTML = ''; const c = document.querySelector('#bcast'); c.classList.toggle('on', !!cast); if (cast) c.querySelector('span').textContent = 'Опоры: 3 · Пир мертвецов';
        __dbg.toast('Каменный Хранитель бьёт по кругу: отойдите'); __dbg.toast('Сначала разбейте три опоры');
        const R = e => e.getBoundingClientRect(), vis = e => { if (!e || e.hidden) return false; const r = R(e); if (!r.width || !r.height) return false; let p = e; while (p && p !== document.body) { const c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < .05) return false; p = p.parentElement } return true };
        const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1, out = [], ts = [...q.children];
        for (const s of ['#bossbar', '#unit', '#mtog', '#micro', '#ui-dungeon .side.pn', '#bar', '#ms .mb', '#stick']) for (const e of document.querySelectorAll(s)) if (vis(e)) for (const t of ts) if (hit(R(t), R(e))) out.push('сообщение на ' + s + (e.dataset.x || e.dataset.k || ''));
        const b = R(document.querySelector('#bossbar')), ph = document.querySelector('#bph'), g = document.createRange(); g.selectNodeContents(ph); const rows = new Set([...g.getClientRects()].map(r => Math.round(r.top))).size, name = ph.parentNode.firstChild, g2 = document.createRange(); g2.selectNodeContents(name); const n2 = new Set([...g2.getClientRects()].map(r => Math.round(r.top))).size;
        const own = Math.abs(R(ph).top - g2.getBoundingClientRect().top) > 8; if (rows > 1) out.push('фаза рвётся на ' + rows + ' строки'); if (n2 > 1) out.push('имя рвётся'); if (own && ph.textContent[0] === '·') out.push('строка фазы начинается с точки'); if (!own && ph.textContent[0] !== '·') out.push('нет точки между именем и фазой');
        const last = R(ts[ts.length - 1]).bottom; if (last > innerHeight * .62) out.push('сообщение слишком низко: ' + Math.round(last));
        return { out: [...new Set(out)], ph: ph.textContent, b: Math.round(b.bottom), t: ts.map(t => Math.round(R(t).top)), h: Math.round(b.height) } }, [cast, touch]);
      T.is(`${s} ${cast ? 'с ударом' : 'без удара'}: панель до ${r.b}, сообщения с ${r.t.join(' и ')}, «${r.ph}»`, !r.out.length, r.out.join('; ')); if (png && cast) await T.p.screenshot({ path: png.replace('.png', '_' + s + '.png') }); } i++; }
  // бой кончился: сообщения возвращаются на своё место
  const back = await T.ev(() => { const D = __dbg; D.go('city', 'tp'); return 1 }); await T.w(1500); const top = await T.ev(() => { __dbg.toast('Проверка'); return document.querySelector('#toast').style.top }); T.is('после боя сообщения на обычном месте', top === '', top);
  await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
