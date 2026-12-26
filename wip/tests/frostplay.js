// frostplay.js <папка снимков> : шаг «праздник» из сценария для Windows на обычной странице игры, в настоящем времени
const { chromium } = require('playwright'); const PL = require('/home/user/build/wip/play.js'); const out = process.argv[2], t0 = Date.now(), log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', ...a);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('file://' + (process.argv[3] || '/tmp/qa/town/fin49.html')); await PL.wait(1500); log('герой', await PL.hero(p, 'Tester', 0)); await PL.wait(2500);
  const r = await PL.frost(p, log, async n => { await PL.draw(p, true); await PL.wait(2500); await p.screenshot({ path: `${out}_${n}.jpg`, type: 'jpeg', quality: 80, timeout: 60000 }); await PL.draw(p, false); });
  await PL.toDungeon(p, log); log(r ? 'ВСЁ ok' : 'СБОЙ', 'ошибки', JSON.stringify(errs.slice(0, 3))); await b.close(); process.exit(r && !errs.length ? 0 : 1);
})().catch(e => { log('СБОЙ', e.stack || e); process.exit(1); });
