// cpu.js <page> <view> <arg|-> <x> <z> [gfx] : CPU profile of 600 frames without drawing
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, view, arg, X, Z, gfx = 'high'] = process.argv;
const INIT = `(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: '${gfx}' })); } catch (e) {}
  const real = performance.now.bind(performance); window.__now = real; let T = 0; const q = []; let s = 977; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  performance.now = () => T; window.requestAnimationFrame = cb => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const c = q.splice(0); for (const f of c) f(T); } }; })();`;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 480, height: 270 } });
  await p.addInitScript(INIT); await p.goto('file://' + page); await p.waitForTimeout(600);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); window.__step(3); }); await p.waitForTimeout(300);
  await p.evaluate(([v, a, x, z]) => { const D = window.__dbg; D.go(v, a === '-' ? undefined : +a); window.__step(3); if (x !== undefined && x !== '-') { D.P.pos.x = +x; D.P.pos.z = +z; } D.R.render = () => {}; window.__step(60); }, [view, arg, X, Z]);
  const c = await p.context().newCDPSession(p); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 100 }); await c.send('Profiler.start');
  const ms = await p.evaluate(() => { const D = window.__dbg, t = window.__now(); for (let i = 0; i < 600; i++) { D.P.hp = D.P.max; window.__step(1); } return (window.__now() - t) / 600; });
  const { profile } = await c.send('Profiler.stop'); const self = new Map(); const dt = profile.timeDeltas; const byId = new Map(profile.nodes.map(n => [n.id, n]));
  profile.samples.forEach((id, i) => { const n = byId.get(id), k = n.callFrame.functionName + ':' + (n.callFrame.lineNumber + 1) + ':' + n.callFrame.columnNumber; self.set(k, (self.get(k) || 0) + dt[i]); });
  console.log('кадр', ms.toFixed(2), 'мс'); [...self].sort((a, b) => b[1] - a[1]).slice(0, 16).forEach(([k, v]) => console.log('  ' + (v / 600 / 1000).toFixed(3), k)); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
