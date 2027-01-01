// node wip/win/up.js <прежняя программа> <новая программа> : обновление с версии 56.1 на компьютере. Папка данных одна, как у игрока
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { attach, wait, till, hero } = require('../play.js');
const [, , OLD, NEW] = process.argv, EXTRA = process.platform === 'linux' ? ['--no-sandbox'] : [], dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dg-up-')), errs = [], file = path.join(dir, 'saves', 'dungeons.json');
fs.mkdirSync('shots', { recursive: true }); const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync('shots/up.txt', s + '\n'); };
const names = () => { try { const d = JSON.parse(fs.readFileSync(file, 'utf8')); return d.chars.map(c => c.name).join(', ') + ' · номер сброса ' + (d.ep || 'нет'); } catch (e) { return 'нет'; } };
async function session(exe, port, act) {
  const c = spawn(exe, ['--remote-debugging-port=' + port, '--user-data-dir=' + dir, ...EXTRA], { stdio: 'ignore' }), out = new Promise(r => c.on('exit', () => r(true)));
  const { p } = await attach(port, errs, 'игра'); await till(p, () => { const l = document.querySelector('#load'); return window.dgOn === 1 && l && !l.classList.contains('on'); }, null, 90000); await wait(2500); const r = await act(p); await wait(500); p.evaluate(() => window.close()).catch(() => { });
  if (!await Promise.race([out, wait(20000).then(() => false)])) { log('программа не вышла сама'); c.kill(); await out; } return r;
}
const see = p => p.evaluate(() => { const on = q => { const e = document.querySelector(q); return !!e && e.classList.contains('on'); }, names = k => { try { return JSON.parse(localStorage.getItem(k)).chars.map(c => c.name).join(', ') || 'без героев'; } catch (e) { return 'нет'; } }; return { где: on('#ui-create') ? 'создание героя' : (on('#ui-city') ? 'столица, ' : on('#ui-home') ? 'двор, ' : on('#ui-chars') ? 'список героев, ' : '?, ') + document.querySelector('#who').textContent.split('·')[0].trim(), окно: on('#modal') ? document.querySelector('#modal').innerText.replace(/\s*\n+\s*/g, ' / ').slice(0, 300) : 'нет', v2: names('dungeons.v2'), архив: names('dungeons.before57'), v3: names('dungeons.v3'), программа: (navigator.userAgent.match(/Dungeons\/\S+/) || ['?'])[0] }; });
const say = o => Object.entries(o).map(([k, v]) => k + ': ' + v).join(' · ');
(async () => {
  log('прежняя версия:', say(await session(OLD, 9361, async p => { await hero(p, 'Старожил', 0); await wait(7000); return see(p); })), '· в файле:', names());
  let s = await session(NEW, 9362, async p => { const s = await see(p); await p.screenshot({ path: 'shots/up_1_sbros.png' }); const b = p.locator('#modal .mbox button').last(); if (await b.count()) { await b.click(); await wait(500); log('после кнопки окно:', (await see(p)).окно); } return s; }); log('новая версия, первый запуск:', say(s), '· в файле:', names());
  log(/Все начинают заново/.test(s.окно) && s.где === 'создание героя' && /Старожил/.test(s.архив) ? 'ОБЩИЙ СБРОС: да' : 'СБОЙ: сброса нет');
  s = await session(NEW, 9363, async p => { const s = await see(p); await hero(p, 'Новичок', 8); await wait(7000); return s; }); log('ещё один запуск без героя:', say(s), '· в файле после создания:', names()); log(s.окно === 'нет' ? 'окно не повторяется' : 'СБОЙ: окно снова');
  s = await session(NEW, 9364, see); log('перезапуск:', say(s)); log(/Новичок/.test(s.где) && s.окно === 'нет' ? 'герой на месте' : 'СБОЙ: героя нет');
  fs.rmSync(path.join(dir, 'Local Storage'), { recursive: true, force: true }); s = await session(NEW, 9365, see); log('память страницы пропала:', say(s)); log(/Новичок/.test(s.где) && s.окно === 'нет' ? 'герой вернулся из файла, сброс не повторился' : 'СБОЙ: сброс повторился');
  // прежняя версия, запущенная по ошибке после новой, героев не портит
  s = await session(OLD, 9366, async p => { await wait(6000); return see(p); }); log('прежняя версия после новой:', say(s), '· в файле:', names()); s = await session(NEW, 9367, see); log('и снова новая:', say(s)); log(/Новичок/.test(s.где) && s.окно === 'нет' ? 'герой на месте' : 'СБОЙ: героя нет');
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => log('СБОЙ', e.stack || e, [...new Set(errs)].join('\n'))).finally(() => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(0); });
