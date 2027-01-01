// lay57.js <страница> [ширина высота плотность] : слои страницы, которые браузер рисует отдельно, и память под них
const { chromium } = require(process.env.CHROME ? 'playwright-core' : '/opt/node22/lib/node_modules/playwright');
const [, , page = 'now57b.html', W = '915', H = '412', D = '1.3125', where = 'create'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--ignore-gpu-blacklist', '--no-sandbox', '--enable-gpu-rasterization'], ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) });
  const c = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: true, isMobile: true, deviceScaleFactor: +D }), p = await c.newPage();
  p.on('pageerror', e => console.log('ОШИБКА', String(e).slice(0, 200)));
  await p.addInitScript(() => { if (!localStorage.getItem('dungeons.set')) localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low', autoq: false })); });
  await p.goto('http://127.0.0.1:8899/' + page); await p.waitForSelector('#clist .cbtn', { timeout: 60000 }); await p.waitForTimeout(3000);
  const s = await c.newCDPSession(p); let L = []; s.on('LayerTree.layerTreeDidChange', e => { if (e.layers) L = e.layers; }); await s.send('DOM.enable'); await s.send('LayerTree.enable'); await p.waitForTimeout(1500);
  const show = async t => { let sum = 0, n = 0; const R = []; for (const l of L) { const m = l.width * l.height * D * D * 4 / 1e6; let nm = ''; try { const q = await s.send('DOM.describeNode', { backendNodeId: l.backendNodeId }); const a = q.node.attributes || [], i = a.indexOf('id'), k = a.indexOf('class'); nm = q.node.nodeName.toLowerCase() + (i >= 0 ? '#' + a[i + 1] : '') + (k >= 0 ? '.' + a[k + 1].split(' ').join('.') : ''); } catch (e) { nm = '?'; } let why = ''; try { const q = await s.send('LayerTree.compositingReasons', { layerId: l.layerId }); why = (q.compositingReasonIds || q.compositingReasons || []).join(',').slice(0, 90); } catch (e) { } if (l.drawsContent) { sum += m; n++; } R.push([m, `${l.drawsContent ? 'рисует' : 'пусто '} ${l.width}x${l.height} ${m.toFixed(1)} МБ ${nm.slice(0, 60)} · ${why}`]); }
    console.log(`== ${t}: слоёв ${L.length}, рисуют ${n}, память ${sum.toFixed(1)} МБ`); R.sort((a, b) => b[0] - a[0]); for (const r of R.slice(0, 16)) console.log('  ', r[1]); };
  await show('создание героя');
  if (where === 'all') { await p.evaluate(() => { document.querySelector('#cname').value = 'Лира'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(9000); await show('столица'); await p.evaluate(() => __dbg.openInv && __dbg.openInv()); await p.waitForTimeout(2500); await show('сумка'); }
  await b.close();
})().catch(e => { console.log('СБОЙ', String(e.stack || e).slice(0, 500)); process.exit(1); });
