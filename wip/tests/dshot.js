// dshot.js <page> <out> <floors,comma> [gfx] [seed] : dungeon picture near the start and by a torch, seeded, UI hidden
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out, fl, gfx = 'high', seed = '7'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const floors = fl.split(',').map(Number), errs = [], info = {};
  const run = async list => {
    const p = await b.newPage({ viewport: { width: 960, height: 540 } }); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('console', m => { if (m.type() === 'warning' && !/GPU stall|GL Driver/.test(m.text())) errs.push('W ' + m.text().slice(0, 200)); });
    await p.addInitScript(([g, sd]) => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) {} let s = sd; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }, [gfx, +seed]);
    await p.goto('file://' + page); await p.waitForTimeout(1200);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(800);
    await p.addStyleTag({ content: '.ui,#unit,#gmap,#cmap,#micro,#mtog,#toast,#mob,#chatb,.help,#chat,#cbtn{visibility:hidden!important}' });
    for (const f of list) {
      await p.evaluate(f => { const D = window.__dbg; D.S.best = 90; D.go('dungeon', f); }, f); await p.waitForTimeout(1800);
      await p.evaluate(() => { const V = window.__dbg.views.dungeon; V.foes.forEach(e => { if (Math.hypot(e.pos.x - window.__dbg.P.pos.x, e.pos.z - window.__dbg.P.pos.z) < 12) e.st = 'sleep'; }); });
      await p.screenshot({ path: `${out}_${f}.png` });
      info[f] = await p.evaluate(() => { const D = window.__dbg, r = D.R.info.render; return [r.calls, r.triangles]; });
    }
    await p.close();
  };
  const g = [[], [], []]; floors.forEach((f, i) => g[i % 3].push(f));
  await Promise.all(g.filter(x => x.length).map(run)); console.log(JSON.stringify(info), JSON.stringify([...new Set(errs)])); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
