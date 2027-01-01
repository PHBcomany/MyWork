// crypt56.js <страница> <папка> [качество] [список: front,near,yard,in,door,map,talk,top] : склеп некромантов. WIN=1 зима
const { start } = require('./arl53.js'); const [page, dir, gfx = 'high', list = 'front,near,yard,in,map,talk'] = process.argv.slice(2), L = list.split(','), W = (process.env.WIN ? 'w_' : '') + (process.env.NIGHT ? 'n_' : '');
(async () => { const T = await start(page, { size: process.env.SIZE || '1280x720', gfx, cls: +(process.env.CLS || 8), lv: 30, touch: !!process.env.TOUCH, dsf: +(process.env.DSF || 1) }); await T.ev(() => { __dbg.go('city', 'tp'); }); await T.adv(3); const hide = h => T.ev(h => { document.querySelector('#toast').innerHTML = ''; document.querySelectorAll('#ui-city,#unit,#pur,#micro,#toast,#chatb,.top,#minim,#fsb').forEach(e => { e.style.visibility = h ? 'hidden' : ''; }); }, h);
  const go = async (x, z, f, s = 2) => { await T.ev(([x, z, f]) => { const P = __dbg.P; P.pos.set(x, 0, z); P.face = f; P.vel && P.vel.set(0, 0, 0); }, [x, z, f]); await T.adv(s); };
  for (const k of L) { await hide(1);
    if (k === 'front') { await go(-72, -30.5, Math.PI); await T.shot(`${dir}/${W}front.png`); }
    if (k === 'near') { await go(-72, -37.4, Math.PI); await T.shot(`${dir}/${W}near.png`); }
    if (k === 'yard') { await go(-66.5, -33.8, Math.PI); await go(-67.8, -33.9, Math.PI); await T.shot(`${dir}/${W}yard.png`); }
    if (k === 'left') { await go(-77.2, -34, Math.PI); await T.shot(`${dir}/${W}left.png`); }
    if (k === 'in') { await go(-72, -43.6, Math.PI, 3); await T.shot(`${dir}/${W}in.png`); }
    if (k === 'back') { await go(-72, -56, 0, 3); await T.shot(`${dir}/${W}back.png`); }
    if (k === 'top') { await T.ev(() => { const V = __dbg.views.city, TH = __dbg.THREE, c = new TH.PerspectiveCamera(32, innerWidth / innerHeight, .1, 300); c.position.set(-62, 20, -14); c.lookAt(-72, 2.5, -42); c.updateMatrixWorld(true); const f = V.sc.fog; V.sc.fog = null; window.__rr(V.sc, c); V.sc.fog = f; }); await T.p.screenshot({ path: `${dir}/${W}top.png` }); }
    if (k === 'map') { await hide(0); await T.p.keyboard.press('KeyM'); await T.adv(1); await T.shot(`${dir}/${W}map.png`); await T.p.keyboard.press('KeyM'); await T.adv(.5); }
    if (k === 'talk') { await hide(0); await go(-72, -43.6, Math.PI, 2); await T.ev(() => { const i = __dbg.views.city.inter().find(i => (i.label || '').includes('Склеп') || (i.label || '').includes('Мортен')); i && i.act(); }); await T.adv(.6); await T.shot(`${dir}/${W}talk.png`); await T.p.keyboard.press('Escape'); await T.adv(.4); } }
  console.log(JSON.stringify(await T.ev(() => [__dbg.views.city.__inter().filter(i => /Склеп|Мортен/.test(i.label || '')).map(i => [i.label, +i.p.x.toFixed(1), +i.p.z.toFixed(1)]), __dbg.R.info.render.calls]))); await T.end(); })();
