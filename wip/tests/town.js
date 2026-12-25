// node town.js <page> <outPrefix> <json list of [name,x,z,offx,offy,offz]> [w h dpr gfx]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, prefix, listJson, vw='1280', vh='720', dpr='1', gfx='high'] = process.argv;
const NIGHT = !!process.env.NIGHT;
const INIT = `(() => {
  ${NIGHT ? 'const D0=Date.now;Date.now=()=>Math.floor(D0()/1200000)*1200000+(+(' + (process.env.NIGHT) + ')||900)*1000;' : ''}
  try { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: '${gfx}', daynight:${NIGHT} })); } catch (e) {}
  let T = 0; const q = []; let __s = 20241224; Math.random = () => { __s = (__s * 1664525 + 1013904223) >>> 0; return __s / 4294967296; };
  performance.now = () => T;
  window.requestAnimationFrame = (cb) => { q.push(cb); return q.length; };
  window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const cbs = q.splice(0); for (const cb of cbs) cb(T); } };
})();`;
(async () => {
  const list = JSON.parse(listJson);
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const out = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: +vw, height: +vh }, deviceScaleFactor: +dpr });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
    p.on('console', m => { if (m.type() === 'error') errs.push('C:' + m.text().slice(0, 200)); });
    await p.addInitScript(INIT);
    await p.goto('file://' + page);
    await p.waitForTimeout(1000);
    await p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Тест0'; document.querySelector('#cnew').requestSubmit(); });
    await p.waitForTimeout(700);
    const t0 = Date.now();
    await p.evaluate(() => { const D=window.__dbg; D.__rr=D.R.render.bind(D.R); D.R.render=()=>{}; D.go('city'); window.__step(3); });
    out.push({ enterMs: Date.now() - t0 });
    await p.addStyleTag({ content: '*{transition:none!important}' }); // надписи гаснут по настоящему времени, на снимке ждать нечего
    if (process.env.NOUI === '2') await p.addStyleTag({ content: '#stage>*:not(canvas),body>*:not(#stage):not(canvas){visibility:hidden!important}#stage>*:not(canvas) *{visibility:hidden!important}' }); else if (process.env.NOUI) await p.addStyleTag({ content: '.ui,#chat,#chatb,#qbar,#toast,.toast,#fsteps,#pur,#mm,header,#mmenu,#dock,nav{visibility:hidden!important}' });
    if (process.env.NONPC) await p.evaluate(() => { window.__nonpc = 1 });
    for (const [name, x, z, ox, oy, oz] of list) {
      const info = await p.evaluate(([x, z, a, b, c]) => { const D = window.__dbg; D.P.pos.set(+x, 0, +z); const off = D.views.city.__off; window.__fix = a !== undefined && a !== null; if (window.__fix) off.set(+a, +b, +c); else off.set(0, 14, 11); window.__step(150); D.R.render=(s,c)=>{if(window.__nonpc){for(const n of D.views.city.info().npcs)n.m.visible=false;D.P.h.visible=false;s.traverse(o=>{if(o.isPoints)o.visible=false})}D.__rr(s,c)}; window.__step(1); D.R.getContext().finish(); D.R.render=()=>{}; const i = D.R.info.render; return { calls: i.calls, tris: i.triangles, px: +D.P.pos.x.toFixed(2), pz: +D.P.pos.z.toFixed(2), near: D.views.city.near && D.views.city.near.label }; }, [x, z, ox, oy, oz]);
      await p.screenshot({ path: `${prefix}_${name}.png`, timeout: 120000 });
      out.push({ name, ...info });
    }
    out.push({ errs: errs.slice(0, 5) });
    await ctx.close();
  } finally { await browser.close(); }
  for (const o of out) console.log(JSON.stringify(o));
})().catch(e => { console.error('FAILED', (e && e.stack) || e); process.exit(1); });
