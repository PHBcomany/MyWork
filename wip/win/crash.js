// страница игры упала (не хватило памяти, сбой драйвера): программа открывает её заново сама, герой на месте
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { attach, wait, till, hero } = require('../play.js');
const EXE = process.argv[2], EXTRA = process.platform === 'linux' ? ['--no-sandbox'] : [], dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dg-crash-')), errs = [], PORT = 9351;
fs.mkdirSync('shots', { recursive: true }); const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync('shots/crash.txt', s + '\n'); };
const where = p => till(p, () => ['#ui-home', '#ui-city'].some(q => document.querySelector(q).classList.contains('on')) ? (document.querySelector('#ui-city').classList.contains('on') ? 'столица, ' : 'двор, ') + document.querySelector('#who').textContent.split('·')[0] : '', null, 40000);
(async () => {
  const c = spawn(EXE, [...(process.argv[3] ? [process.argv[3]] : []), '--remote-debugging-port=' + PORT, '--user-data-dir=' + dir, ...EXTRA], { stdio: 'ignore' }); let out = false; c.on('exit', () => { out = true; });
  let { p } = await attach(PORT, errs, 'игра'); log('герой создан:', !!await hero(p, 'Искра', 0), await where(p)); await wait(1500);
  // двух раз достаточно: отладочная команда иногда повторяется сама и роняет страницу дважды подряд, а на четвёртом падении за две минуты программа показывает сообщение и закрывается
  for (const n of [1, 2]) {
    await p.evaluate(() => { window.__mark = 1; }); const s = await p.context().newCDPSession(p), t = Date.now(); s.send('Page.crash').catch(() => { }); await wait(1500);
    if (out) { log(`падение ${n}: ПРОГРАММА ЗАКРЫЛАСЬ`); return; }
    ({ p } = await attach(PORT, errs, 'игра', 30)); const w = await where(p), fresh = await p.evaluate(() => window.__mark === undefined); log(`падение ${n}: ${w && fresh ? 'игра открылась заново' : 'СБОЙ'} через ${((Date.now() - t) / 1000).toFixed(1)} с, ${w}`);
  }
  await wait(1500); await p.screenshot({ path: 'shots/win_crash.png' }).catch(() => log('снимок не вышел')); p.evaluate(() => window.close()).catch(() => { }); for (let i = 0; i < 40 && !out; i++) await wait(500); log('программа закрылась как обычно:', out ? 'да' : 'нет'); if (!out) c.kill();
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => log('СБОЙ', e.stack || e, [...new Set(errs)].join('\n'))).finally(() => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { } process.exit(0); });
