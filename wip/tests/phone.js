// phone.js <page> <prefix> : dungeon HUD, hints and menus on a landscape phone (touch)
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
    await p.waitForTimeout(2500);
    out.touch = await p.evaluate(() => document.body.classList.contains('touch'));
    await p.evaluate(() => window.__dbg.go('dungeon', 1));
    await p.waitForTimeout(3500);
    const box = s => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const c = getComputedStyle(e), r = e.getBoundingClientRect(); return { on: c.display !== 'none' && c.visibility !== 'hidden', x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), t: (e.textContent || '').trim().slice(0, 60) }; }, s);
    out.cur = await p.evaluate(() => { const D = window.__dbg, v = Object.keys(D.views).find(k => D.views[k] === D.cur); return v; });
    out.inter = await p.evaluate(() => { const D = window.__dbg, V = D.views.dungeon; return Object.keys(V).slice(0, 60).join(','); });
    await p.screenshot({ path: `${prefix}_a.png` });
    for (const s of ['#unit', '#cmap', '#dhint', '#bar', '#ms', '#jz', '#mtog', '#micro', '#ui-dungeon .side', '#ui-dungeon .top', '#dq', '#bossbar', '#toast']) out[s] = await box(s);
  } finally { out.errs = errs.slice(0, 5); console.log(JSON.stringify(out, null, 0).replace(/},/g, '},\n')); await b.close(); }
})().catch(e => { console.error('FAILED', (e && e.stack) || e); process.exit(1); });
