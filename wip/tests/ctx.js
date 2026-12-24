// ctx.js <page> : scroll / rune / pet buttons on phone and desktop, boss bar place, windows without the menu button
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const page = process.argv[2];
const UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const errs = [], res = {};
  const start = async (ctx, gfx) => {
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(g => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) {} }, gfx);
    await p.goto('file://' + page); await p.waitForTimeout(1500);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(1200); return p;
  };
  const vis = p => p.evaluate(() => [...document.querySelectorAll('[data-x="s"],[data-x="r"],[data-x="g"]')].filter(e => e.getBoundingClientRect().width > 0).map(e => {
    const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return [e.dataset.x, Math.round(r.x), Math.round(r.y), Math.round(r.width), e.querySelector('.n').textContent, t && e.contains(t) ? 'hit' : (t && (t.id || t.className))];
  }));
  const phone = async (W, H) => {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: UA });
    const p = await start(ctx, 'low'), o = res['phone' + W] = {};
    await p.evaluate(() => window.__dbg.go('dungeon', 1)); await p.waitForTimeout(1500); o.none = await vis(p);
    await p.evaluate(() => { const S = window.__dbg.S; S.store.scroll = 2; S.store.rune = 1; S.store.meat = 3; S.cpet = S.cpet || { k: 'wolf', n: 'Волк', hp: 20, max: 100, lv: 1, g: 1 }; S.cpet.hp = 20; S.cpet.max = 100; });
    await p.waitForTimeout(700); o.all = await vis(p);
    await p.screenshot({ path: `ctx_${W}.png` });
    const tap = async x => { const v = (await vis(p)).find(q => q[0] === x); if (v) await p.touchscreen.tap(v[1] + v[3] / 2, v[2] + v[3] / 2); await p.waitForTimeout(500); };
    await tap('r'); o.rune = await p.evaluate(() => [window.__dbg.S.store.rune, window.__dbg.P.rune && Math.round(window.__dbg.P.rune.t)]);
    await tap('g'); o.pet = await p.evaluate(() => [window.__dbg.S.cpet.hp, window.__dbg.S.store.meat, window.__dbg.S.bag.meat || 0]);
    await tap('s'); o.scrollAsk = await p.evaluate(() => (document.querySelector('#modal.on h2') || {}).textContent);
    await p.screenshot({ path: `ctx_${W}_ask.png` });
    await p.evaluate(() => { const q = document.querySelector('#modal .mbtn button'); if (q) q.click(); }); await p.waitForTimeout(1500);
    o.home = await p.evaluate(() => [window.__dbg.cur === window.__dbg.views.home, window.__dbg.S.store.scroll]);
    await p.evaluate(() => { const D = window.__dbg; D.S.best = 20; D.go('dungeon', 10); }); await p.waitForTimeout(2000);
    await p.screenshot({ path: `ctx_${W}_boss.png` });
    o.boss = await p.evaluate(() => ['#ui-dungeon .top', '#bossbar', '#unit', '#mtog', '#gmap'].map(q => { const r = document.querySelector(q).getBoundingClientRect(); return [q, Math.round(r.x), Math.round(r.y), Math.round(r.right), Math.round(r.bottom)]; }));
    await p.evaluate(() => document.querySelector('#mbag').click()); await p.waitForTimeout(500);
    o.mtogInv = await p.evaluate(() => getComputedStyle(document.querySelector('#mtog')).display);
    await ctx.close();
  };
  const desk = async () => {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } });
    const p = await start(ctx, 'high'); const o = res.desk = {};
    await p.evaluate(() => { const D = window.__dbg, S = D.S; D.go('dungeon', 1); S.store.scroll = 2; S.store.rune = 1; });
    await p.waitForTimeout(1800); o.all = await vis(p); await p.screenshot({ path: 'ctx_desk.png' }); await ctx.close();
  };
  await Promise.all([phone(915, 412), phone(640, 360), desk()]);
  for (const k in res) console.log(k, JSON.stringify(res[k]));
  console.log(JSON.stringify([...new Set(errs)])); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
