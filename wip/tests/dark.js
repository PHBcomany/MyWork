// dark.js <page> <out> : the same dungeon spots at low / mid / high, average brightness of the middle of the picture
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const run = async gfx => {
    const p = await b.newPage({ viewport: { width: 640, height: 360 } });
    await p.addInitScript(g => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) {} let s = 7; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }, gfx);
    await p.goto('file://' + page); await p.waitForTimeout(1500);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(1200);
    const r = {};
    for (const f of [1, 11, 21]) {
      await p.evaluate(f => { const D = window.__dbg; D.S.best = 90; D.go('dungeon', f); }, f); await p.waitForTimeout(3000);
      await p.screenshot({ path: `${out}_${gfx}_${f}.png` });
      r[f] = await p.evaluate(() => { const D = window.__dbg; return { tier: D.GFXT, pos: [Math.round(D.P.pos.x), Math.round(D.P.pos.z)] }; });
    }
    await p.close(); return [gfx, r];
  };
  const res = await Promise.all(['low', 'high'].map(run)); console.log(JSON.stringify(res)); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
