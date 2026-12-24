const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 640, height: 360 } });
  p.on('console', m => { if (/attribute d/.test(m.text())) console.log('C', m.text().slice(0, 120), JSON.stringify(m.location())); });
  await p.addInitScript(() => { const d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML'); Object.defineProperty(Element.prototype, 'innerHTML', { get() { return d.get.call(this); }, set(v) { if (String(v).includes('d="undefined"')) { const i = String(v).indexOf('d="undefined"'); console.log('BAD ' + String(v).slice(Math.max(0, i - 160), i + 120) + ' STACK ' + new Error().stack.split('\n').slice(2, 6).join(' < ')); } d.set.call(this, v); } }); });
  p.on('console', m => { if (/^BAD/.test(m.text())) console.log(m.text().slice(0, 900)); });
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(800);
  await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Т'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(1200);
  await p.evaluate(() => { const D = window.__dbg, V = D.views.home; for (const it of [...V.inter()]) { if (/столиц|город/i.test(it.label)) continue; D.P.pos.set(it.p.x, 0, it.p.z); try { it.act(); } catch (e) { console.log('ERR ' + e); } for (const q of ['#modal .mx', '#invx', '#crx', '#vx']) { const x = document.querySelector(q); if (x && x.getBoundingClientRect().width) x.click(); } } });
  await p.waitForTimeout(500); await b.close();
})();
