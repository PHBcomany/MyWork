// prof.js <page> : where the time goes when the town opens for the first time
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const [,, page, what = 'city'] = process.argv;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  try { const c = await b.newContext({ viewport: { width: 480, height: 216 }, hasTouch: true, isMobile: true }); const p = await c.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); } catch (e) { } const q = []; window.requestAnimationFrame = cb => { q.push(cb); return q.length; }; window.__step = () => { const a = q.splice(0); for (const f of a) f(performance.now()); }; });
    await p.goto('file://' + page); await p.evaluate(() => { __step(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); __step(); });
    if (what === 'home2') await p.evaluate(() => { __step(); __dbg.go('city'); __step(); __step(); __dbg.go('home'); }); const cdp = await c.newCDPSession(p); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start');
    const ms = await p.evaluate(w => { const t = performance.now(); if (w === 'home2') { } else __dbg.go(w, 1); const a = performance.now() - t; __step(); return [Math.round(a), Math.round(performance.now() - t - a)]; }, what);
    const { profile } = await cdp.send('Profiler.stop'); console.log(what, ms);
    const N = new Map(profile.nodes.map(n => [n.id, n])), self = new Map(), par = new Map(); for (const n of profile.nodes) for (const k of n.children || []) par.set(k, n.id);
    const dt = profile.timeDeltas; profile.samples.forEach((s, i) => self.set(s, (self.get(s) || 0) + dt[i] / 1000));
    const name = n => n.callFrame.functionName + '@' + (n.callFrame.lineNumber + 1) + ':' + n.callFrame.columnNumber, S = new Map(), TT = new Map();
    for (const [id, ms] of self) { const n = N.get(id); S.set(name(n), (S.get(name(n)) || 0) + ms); const seen = new Set(); for (let k = id; k; k = par.get(k)) { const nm = name(N.get(k)); if (!seen.has(nm)) { seen.add(nm); TT.set(nm, (TT.get(nm) || 0) + ms); } } }
    const top = (M, n) => [...M].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => v.toFixed(0).padStart(6) + ' ' + k).join('\n');
    console.log('СВОЁ\n' + top(S, 22)); console.log('ВСЕГО\n' + top(TT, 34));
  } finally { await b.close(); } })().catch(e => { console.error('FAILED', e.stack || e); process.exit(1); });
