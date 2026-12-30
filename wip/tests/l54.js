// l54.js : общая часть проверок версии 54. Время идёт шагами, картинка рисуется только для снимка
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const INIT = g => `(() => { try { if (!localStorage.getItem('dungeons.set')) localStorage.setItem('dungeons.set', JSON.stringify({ gfx: '${g}', daynight: false, autoq: false })); } catch (e) {}
  let T = 0; const q = []; let s = 20241224; const pn = performance.now.bind(performance); window.__pn = pn; window.__rs = v => { s = v; }; Math.random = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  performance.now = () => T; window.requestAnimationFrame = cb => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n, dt) => { for (let k = 0; k < (n || 1); k++) { T += dt || 1000 / 60; const c = q.splice(0); for (const f of c) f(T); } }; })();`;
exports.start = async (page, Y = {}) => { const [VW, VH] = (Y.size || '1280x720').split('x').map(Number), b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'], ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) });
  const c = await b.newContext({ viewport: { width: VW, height: VH }, hasTouch: !!Y.touch, isMobile: !!Y.touch, deviceScaleFactor: Y.dsf || 1 }), p = await c.newPage(), T = { b, c, p, errs: 0, ok: 0, bad: 0 };
  p.on('pageerror', e => { T.errs++; if (T.errs < 9) console.log('ОШИБКА', String(e.stack || e).split('\n').slice(0, 5).join(' | ').slice(0, 700)); }); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/swiftshader|GPU stall|fonts|ERR_|WebGL/i.test(t)) console.log('консоль', t.slice(0, 300)); } });
  await p.addInitScript(INIT(Y.gfx || 'high')); await p.goto('http://127.0.0.1:8899/' + page); await p.waitForSelector('#clist .cbtn', { timeout: 20000 });
  await p.evaluate(c => { document.querySelector(`#clist .cbtn[data-i="${c}"]`).click(); document.querySelector('#cname').value = 'Лира'; document.querySelector('#cnew').requestSubmit(); }, Y.cls || 0); await p.waitForTimeout(500);
  await p.evaluate(() => { const D = __dbg; window.__rr = D.R.render.bind(D.R); D.R.render = () => {}; const A = D.DB.acc; delete A.hello; D.S.fs = 9; __step(3); });
  // этаж f похода sd; враги спят далеко, если quiet
  T.floor = (f, sd, quiet) => p.evaluate(([f, sd, quiet]) => { const D = __dbg, P = D.P; if (D.cur !== D.views.dungeon) D.go('dungeon', f); __step(2); __SD(sd); const t0 = __pn(); __D().build(f); const ms = __pn() - t0; P.hp = P.max = 99999; P.mp = P.mmax = 9999; if (quiet) for (const e of __D().foes) { e.pos.set(0, 0, -300); e.home.copy(e.pos); e.st = 'sleep'; } __step(3); return Math.round(ms); }, [f, sd, quiet]);
  T.ev = (f, a) => p.evaluate(f, a); T.w = ms => p.waitForTimeout(ms);
  T.shot = async (f, noui) => { await p.evaluate(() => { const D = __dbg; D.R.render = __rr; __step(1); D.R.render = () => {}; }); if (noui) await p.addStyleTag({ content: '#stage>*:not(canvas){visibility:hidden!important}' }).catch(() => {}); await p.screenshot({ path: f }); console.log('снимок', f.split('/').pop()); };
  T.is = (n, v, x) => { if (v) { T.ok++; console.log('ок', n); } else { T.bad++; console.log('НЕТ', n, x === undefined ? '' : JSON.stringify(x)); } return !!v; };
  T.end = async () => { console.log(`итог: ок ${T.ok}, нет ${T.bad}, ошибок страницы ${T.errs}`); await b.close(); if (T.bad || T.errs) process.exitCode = 1; }; return T; };
