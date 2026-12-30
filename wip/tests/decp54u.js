// node decp54u.js <страница> <папка> <day|night|do|in> : украшения с новыми делами на картинках
const { start } = require('./lib52.js'); const [, , page, dir, what = 'day'] = process.argv; const fs = require('fs'); fs.mkdirSync(dir, { recursive: true });
(async () => {
  const night = what === 'night', T = await start(page, { own: [], hs: [0, 0, 1], summer: true, night, gfx: 'high', cls: 2 }), { p } = T; const step = sec => T.ev(n => { const V = __dbg.cur; for (let i = 0; i < n; i++) V.update(1 / 60); }, Math.round(sec * 60));
  await T.ev(() => { __dbg.S.lv = 20; });
  const set = async (L, at, z) => { const n = await T.ev(([L, at, z]) => { const D = __dbg, V = D.views.home; D.DB.acc.dec = L; __hx.decNorm(D.DB.acc); if (V.dec.sync) 0; D.go('home', 'tp'); D.P.pos.set(at[0], 0, at[1]); const c = V.__y().cam; c.zoom = z || 1; c.updateProjectionMatrix(); return D.DB.acc.dec.length; }, [L, at, z]); if (n !== L.length) console.log('не всё встало', n, 'из', L.length, JSON.stringify(await T.ev(() => __dbg.DB.acc.dec))); await step(1.2); await T.w(700); };
  await T.yard();
  if (what === 'day' || night) {
    await set([0, 1, 2, 3].map(i => ['topi', 6 + i * 2.2, 14, 0, i]).concat([0, 1, 2, 3, 4, 5, 6].map(i => ['flag', 4 + i * 2, 17.5, 0, i])), [10, 18.8], 1.25); await T.shot(dir + `/${what}_topi_flag.png`);
    await set([0, 1, 2, 3].map(i => ['garl', i % 2 ? 14 : 8, i > 1 ? 18.5 : 15, 0, i]).concat([['lamp', 4.5, 15.5, 0, 0], ['lamp', 4.5, 18.5, 0, 1], ['toro', 17.5, 15.5, 0, 0], ['toro', 17.5, 18.5, 0, 1]]), [11, 19.8], 1.1); await T.shot(dir + `/${what}_garl_lamp.png`);
  }
  if (what === 'topi') { await set([0, 1, 2, 3].map(i => ['topi', 6 + i * 2, 13.5, 0, i]), [9, 17.2], 1.5); await T.ev(() => { __dbg.P.h.visible = false; document.querySelectorAll('body > *').forEach(e => { if (!e.querySelector || (e.id !== 'gl' && !e.querySelector('#gl'))) e.style.visibility = 'hidden'; }); document.querySelectorAll('#ui-home,#unit,#mm,#toast,#side').forEach(e => e.style.visibility = 'hidden'); }); await T.shot(dir + '/topi.png'); }
  if (what === 'do') {
    const F = [['flow', 0], ['vase', 0], ['hedge', 0], ['rose', 0], ['cher', 0], ['shr', 0], ['cryd', 0], ['fcart', 0], ['barr', 0], ['pond', 0], ['snow', 0], ['topi', 1]];
        for (const [k, v] of F) { await set([[k, 10, 15, 0, v]], [10, 17], 2); const h = await T.ev(k => { const D = __dbg, V = D.views.home, t = V.dec.items().find(t => t.k === k); D.P.pos.set(t.x, 0, t.F[3] + .55); D.P.face = Math.PI; const c = V.__y().cam; c.zoom = 2; c.updateProjectionMatrix(); return 1; }, k); await step(.5); const l = await T.ev(() => { const h = document.querySelector('#hhint'); return h.classList.contains('on') ? h.textContent : ''; }); await p.keyboard.press('KeyF'); await step(k === 'pond' ? .9 : k === 'snow' ? .3 : .55); await T.shot(dir + `/do_${k}.png`, { clip: { x: 320, y: 130, width: 640, height: 480 } }); await step(1); console.log(k, l); }
  }
  if (what === 'in') {
    await set([['rug', 0, -.75, 0, 0], ['plant', 2.5, -1.5, 0, 0], ['flamp', 4.5, -1.5, 0, 0]], [0, .8], 1.6); await T.shot(dir + '/in_a.png'); await p.keyboard.press('KeyF'); await step(1); await T.shot(dir + '/in_rug.png'); await p.keyboard.press('KeyF'); await step(.6); await T.ev(() => { __dbg.P.pos.set(2.5, 0, -.5); }); await step(.4); await p.keyboard.press('KeyF'); await step(.5); await T.shot(dir + '/in_plant.png');
  }
  await T.end();
})();
