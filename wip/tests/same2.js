const { chromium } = require('/opt/node22/lib/node_modules/playwright');const page = process.argv[2];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const errs = [];
  const open = async gfx => { const c = await b.newContext({ viewport: { width: 640, height: 360 } }), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.addInitScript(g => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: g })); } catch (e) { } window.requestAnimationFrame = () => 0; }, gfx); await p.goto('file://' + page); await p.waitForTimeout(600);
    await p.evaluate(() => { document.querySelector('#cname').value = 'Тест'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(400); return p; };
  const info = (p, f) => p.evaluate(f => { const D = __dbg, V = D.views.dungeon; D.P.dead = true; D.CO.want = { sd: 123456 }; D.go('dungeon', f); const m = V.map();
    return { fk: D.CO.fk, g: m.g.join(''), w: m.w ? m.w.join('') : '', P: m.P.join(), t: JSON.stringify(m.t), obst: JSON.stringify(V.obst().map(o => o.map(v => Math.round(v * 100) / 100))), foes: V.foes.map(e => e.t + ':' + e.home.x.toFixed(2) + ',' + e.home.z.toFixed(2) + (e.el ? '*' : '')), nodes: V.__nodes().map(n => n.t + n.p.x + ',' + n.p.z).join() }; }, f);
  const A = await open('high'), B = await open('low');
  for (const f of [58, 2, 1]) await info(B, f);
  for (const f of [1, 2, 58]) { const a = await info(A, f), c = await info(B, f); console.log('этаж', f, a.fk, c.fk); for (const k of Object.keys(a)) if (k !== 'fk' && JSON.stringify(a[k]) !== JSON.stringify(c[k])) { console.log('  разное:', k); if (k === 'foes') { const i = a.foes.findIndex((x, i) => x !== c.foes[i]); console.log('   ', i, a.foes.slice(Math.max(0, i - 1), i + 4).join(' '), '|', c.foes.slice(Math.max(0, i - 1), i + 4).join(' ')); } else console.log('   ', String(a[k]).slice(0, 200), '|', String(c[k]).slice(0, 200)); } }
  console.log(errs); await b.close(); })();
