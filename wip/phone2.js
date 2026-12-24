// phone2.js <page> <prefix> [W H] : every hint kind in the dungeon on a touch phone
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, prefix, W = '915', H = '412'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const out = {}, errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
      userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36' });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) {} });
    await p.goto('file://' + page);
    await p.waitForTimeout(2000);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Арвен'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(2000);
    await p.evaluate(() => window.__dbg.go('dungeon', 1));
    await p.waitForTimeout(2500);
    out.labels = await p.evaluate(() => { const I = window.__dbg.views.dungeon.inter; const l = typeof I === 'function' ? I() : I; return [...new Set(l.map(i => i.label))]; });
    const seen = [];
    for (const lab of out.labels) {
      const r = await p.evaluate(lab => { const D = window.__dbg, V = D.views.dungeon; const l = typeof V.inter === 'function' ? V.inter() : V.inter; const it = l.find(i => i.label === lab && !i.off); if (!it) return null; if (V.foes) V.foes.forEach(e => { e.pos.x += 500; }); D.P.pos.set(it.p.x + .9, D.P.pos.y, it.p.z + .3); return [it.p.x, it.p.z]; }, lab);
      await p.waitForTimeout(1300);
      const h = await p.evaluate(() => { const e = document.querySelector('#dhint'), r = e.getBoundingClientRect(), c = getComputedStyle(e); return { on: c.display !== 'none', x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), t: e.textContent }; });
      const i = out.labels.indexOf(lab);
      await p.screenshot({ path: `${prefix}_h${i}.png` });
      seen.push({ lab, r, h });
      if (i > 6) break;
    }
    out.seen = seen;
  } finally { out.errs = errs.slice(0, 5); console.log(JSON.stringify(out).replace(/},\{/g, '},\n{')); await b.close(); }
})().catch(e => { console.error('FAILED', (e && e.stack) || e); process.exit(1); });
