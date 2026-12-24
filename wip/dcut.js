// dcut.js <page> <out> <floors> : hero right behind a wall and behind a pillar
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, out, fl] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const errs = [], info = {};
  await Promise.all(fl.split(',').map(Number).map(async f => {
    const p = await b.newPage({ viewport: { width: 960, height: 540 } }); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('console', m => { if (/error|warn/i.test(m.type()) && !/GPU stall|GL Driver/.test(m.text())) errs.push(m.text().slice(0, 400)); });
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'high' })); } catch (e) {} let s = 11; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; });
    await p.goto('file://' + page); await p.waitForTimeout(1200);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="4"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(800);
    await p.addStyleTag({ content: '.ui,#unit,#gmap,#cmap,#micro,#mtog,#toast,#mob,#chatb,.help,#chat,#cbtn{visibility:hidden!important}' });
    await p.evaluate(f => { const D = window.__dbg; D.S.best = 90; D.go('dungeon', f); }, f); await p.waitForTimeout(1500);
    const spots = await p.evaluate(() => { const D = window.__dbg, V = D.views.dungeon, m = V.mapInfo(), N = m.N, r = []; const g = m.grid; for (let z = 3; z < N - 3 && r.length < 1; z++) for (let x = 3; x < N - 3; x++) if (g[z * N + x] && g[z * N + x - 1] && g[z * N + x + 1] && g[(z - 1) * N + x] && !g[(z + 1) * N + x] && !g[(z + 1) * N + x + 1] && !g[(z + 1) * N + x - 1]) { r.push([(x - N / 2 + .5) * 2, (z - N / 2 + .5) * 2 + .6]); break; } const o = (V.obst || (() => []))(); return { r, o: o.slice(0, 2).map(q => [q[0], q[1] - q[2] - .45]) }; });
    const L = [...spots.r, ...spots.o]; let i = 0;
    for (const s of L) { await p.evaluate(s => { const D = window.__dbg; D.P.pos.x = s[0]; D.P.pos.z = s[1]; D.views.dungeon.foes.forEach(e => { e.st = 'sleep'; }); }, s); await p.waitForTimeout(1500); await p.screenshot({ path: `${out}_${f}_${i++}.png` }); }
    info[f] = L; await p.close();
  }));
  console.log(JSON.stringify(info), JSON.stringify([...new Set(errs)])); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
