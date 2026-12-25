// tabs.js <страница> : две страницы игры сразу. Старая грузится дольше новой, как при перезапуске окна на Android: сохранять должна новая
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const page = process.argv[2]; let bad = 0; const ok = (n, v, d) => { if (!v) bad++; console.log(v ? '  ok ' : 'СБОЙ', n, d === undefined ? '' : JSON.stringify(d)) };
const W = ms => new Promise(r => setTimeout(r, ms)), URL0 = 'http://127.0.0.1:8899/' + page;
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const make = p => p.evaluate(() => { document.querySelector('#clist .cbtn[data-i="0"]').click(); document.querySelector('#cname').value = 'Тест'; document.querySelector('#cnew').requestSubmit() });
  const warn = p => p.evaluate(() => document.querySelector('#modal').classList.contains('on') && /другой вкладке/.test(document.querySelector('#modal').innerText));
  const names = p => p.evaluate(() => { const d = JSON.parse(localStorage.getItem('dungeons.v2') || '{"chars":[]}'); return d.chars.map(c => c.name) });
  try { for (const app of [0, 1]) for (const slow of [1, 0]) { const c = await b.newContext({ viewport: { width: 640, height: 360 } }), errs = []; await c.addInitScript(app => { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); if (app) window.dgSave = { get: () => window.__file || null, put: t => { window.__file = t; return true } } }, app);
    const A = await c.newPage(), B = await c.newPage(); for (const p of [A, B]) p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    if (slow) await A.route(URL0, async r => { await W(4000); await r.fallback() });
    const ga = A.goto(URL0); await W(slow ? 300 : 2500); await B.goto(URL0); await ga; for(const p of [A,B])await p.waitForSelector('#clist .cbtn'); await W(1200);
    console.log(app ? 'программа' : 'браузер', slow ? 'старая страница догрузилась последней' : 'обычный порядок');
    ok('новая страница без предупреждения', !await warn(B)); ok(app ? 'в программе предупреждения нет вовсе' : 'старая страница предупреждает', app ? !await warn(A) : await warn(A));
    await make(B); await W(900); ok('новая страница сохраняет', (await names(B)).join() === 'Тест', await names(B));
    if (!app) { await A.evaluate(() => [...document.querySelectorAll('#modal button')].find(b => /Играть здесь/.test(b.textContent)).click()); await W(800); await A.waitForLoadState(); await A.waitForFunction(()=>window.__dbg&&__dbg.S,null,{timeout:20000}); await W(900); ok('«Играть здесь»: старая вкладка стала главной, герой на месте', !await warn(A) && await A.evaluate(() => !!__dbg.S)); ok('другая вкладка уступила', await warn(B)); }
    ok('ошибок нет', !errs.length, errs.slice(0, 2)); await c.close(); }
    console.log(bad ? 'есть сбои: ' + bad : 'всё хорошо') } finally { await b.close() } })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(1) });
