// arhelp53.js <страница> <папка> : проверка общего шага «арена» из wip/play.js обычными клавишами
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), P = require('/home/user/build/wip/play.js'), fs = require('fs'); const page = process.argv[2], dir = process.argv[3]; fs.mkdirSync(dir, { recursive: true });
const t0 = Date.now(), log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', a.join(' ').slice(0, 330));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1100, height: 620 } }); p.on('pageerror', e => console.log('ОШИБКА', String(e).slice(0, 300)));
  await p.addInitScript(() => localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' }))); await p.goto('http://127.0.0.1:8899/' + page); await P.till(p, () => !!document.querySelector('#clist .cbtn')); await P.draw(p, false);
  await p.fill('#cname', 'Tester'); await p.click('#cnew button:has-text("Создать")'); await P.till(p, () => document.querySelector('#ui-city').classList.contains('on')); await P.wait(2500);
  const ok = await P.arena(p, log, async n => { await P.draw(p, true); await P.wait(2500); await p.screenshot({ path: dir + '/' + n + '.png' }); await P.draw(p, false); }, async () => { await p.mouse.move(700, 200); await p.mouse.down(); await P.wait(3500); await p.mouse.up(); for (let i = 1; i < 6; i++) { await p.keyboard.press('Digit' + i); await P.wait(700); } }); log('шаг арены:', ok);
  // после арены портал подземелий должен находиться обычным шагом
  await P.toDungeon(p, log); await b.close(); })().catch(e => { console.log('СБОЙ', String(e.stack || e).slice(0, 500)); process.exit(1); });
