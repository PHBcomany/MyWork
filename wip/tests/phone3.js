// phone3.js <page> <prefix> : hint place, tap with the joystick held, home / city / dungeon, three screen sizes in parallel
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, prefix] = process.argv;
const sizes = [[915, 412], [740, 360], [640, 360]];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const run = async ([W, H]) => {
    const out = { W, H }, errs = [];
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36' });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) {} });
    await p.goto('file://' + page); await p.waitForTimeout(2000);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Арвен'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(2500);
    const probe = async (id, name) => { out[name] = await p.evaluate(id => { const e = document.querySelector(id), r = e.getBoundingClientRect(); const pts = [[.05, .5], [.25, .5], [.5, .5], [.75, .5], [.95, .5]].map(([a, c]) => { const t = document.elementFromPoint(r.x + r.width * a, r.y + r.height * c); return t === e || e.contains(t) ? 1 : (t ? t.id || t.className || t.tagName : 0); }); const over = [...document.querySelectorAll('#ms .mb,#jb,#gmap,#cmap,#unit,.top')].filter(o => { const c = getComputedStyle(o), q = o.getBoundingClientRect(); return c.display !== 'none' && q.width && q.x < r.right && q.right > r.x && q.y < r.bottom && q.bottom > r.y; }).map(o => o.id || o.className); return { t: e.textContent, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), pts, over }; }, id); await p.screenshot({ path: `${prefix}_${W}_${name}.png` }); };
    await p.evaluate(() => { const D = window.__dbg; D.P.pos.set(-10, 0, 8); }); await p.waitForTimeout(1200); await probe('#hhint', 'home');
    // tap on the hint while another finger holds the joystick
    const cdp = await ctx.newCDPSession(p); const jx = 120, jy = H - 90;
    const r = out.home; const hx = r.x + r.w / 2, hy = r.y + r.h / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: jx, y: jy, id: 1 }] }); await p.waitForTimeout(80);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: jx, y: jy, id: 1 }, { x: hx, y: hy, id: 2 }] }); await p.waitForTimeout(60);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ x: jx, y: jy, id: 1 }] }); await p.waitForTimeout(500);
    out.modalWithJoy = await p.evaluate(() => (document.querySelector('#modal.on .mbox') || {}).textContent?.slice(0, 60) || null);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
    await p.evaluate(() => { const x = document.querySelector('#modal .mx'); if (x) x.click(); });
    await p.evaluate(() => window.__dbg.go('city')); await p.waitForTimeout(2500);
    await p.evaluate(() => { const D = window.__dbg, I = D.views.city.__inter(); const it = I.reduce((a, c) => (c.label || '').length > (a.label || '').length && !c.off ? c : a, I[0]); D.P.pos.set(it.p.x + .4, D.P.pos.y, it.p.z + .4); }); await p.waitForTimeout(1500); await probe('#chint', 'city');
    await p.evaluate(() => window.__dbg.go('dungeon', 1)); await p.waitForTimeout(2500);
    await p.evaluate(() => { const D = window.__dbg, l = D.views.dungeon.inter(); D.views.dungeon.foes.forEach(e => { e.pos.x += 500; }); const it = l.find(i => /Приручить/.test(i.label)) || l[0]; D.P.pos.set(it.p.x + .9, D.P.pos.y, it.p.z + .3); }); await p.waitForTimeout(1300); await probe('#dhint', 'dungeon');
    out.errs = errs.slice(0, 4); await ctx.close(); return out;
  };
  const res = await Promise.all(sizes.map(s => run(s).catch(e => ({ s, fail: String(e).slice(0, 300) }))));
  for (const r of res) console.log(JSON.stringify(r).replace(/},"/g, '},\n "')); await b.close();
})().catch(e => { console.error('FAILED', (e && e.stack) || e); process.exit(1); });
