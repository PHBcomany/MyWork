// сохранение в настоящей программе: герой возвращается после перезапуска, даже если память страницы пропала или файл испорчен
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { attach, wait, till, hero } = require('../play.js');
const EXE = process.argv[2], EXTRA = process.platform === 'linux' ? ['--no-sandbox'] : [], dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dg-save-')), errs = [];
const file = path.join(dir, 'saves', 'dungeons.json'), prev = path.join(dir, 'saves', 'dungeons.prev.json');
fs.mkdirSync('shots', { recursive: true }); const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync('shots/save.txt', s + '\n'); };
const names = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')).chars.map(c => c.name).join(', '); } catch (e) { return 'нет'; } };
// запуск, действие, обычное закрытие окна; ждём, пока программа выйдет сама
async function session(port, act) {
  const c = spawn(EXE, [...(process.argv[3] ? [process.argv[3]] : []), '--remote-debugging-port=' + port, '--user-data-dir=' + dir, ...EXTRA], { stdio: 'ignore' }), out = new Promise(r => c.on('exit', () => r(true)));
  const { p } = await attach(port, errs, 'игра'); const r = await act(p); await wait(500); p.evaluate(() => window.close()).catch(() => { });
  if (!await Promise.race([out, wait(20000).then(() => false)])) { log('программа не вышла сама'); c.kill(); await out; } return r;
}
const where = p => till(p, () => ['#ui-home', '#ui-city'].some(q => document.querySelector(q).classList.contains('on')) ? (document.querySelector('#ui-city').classList.contains('on') ? 'столица, ' : 'двор, ') + document.querySelector('#who').textContent.split('·')[0] : document.querySelector('#ui-create').classList.contains('on') ? 'создание героя' : '', null, 20000);
(async () => {
  log('новая игра:', await session(9341, where));
  log('герой создан:', await session(9342, p => hero(p, 'Мирослава', 2)), '| файл:', names(file));
  log('обычный перезапуск:', await session(9343, where));
  fs.rmSync(path.join(dir, 'Local Storage'), { recursive: true, force: true }); log('память страницы пропала:', await session(9344, where), '| прошлая копия:', names(prev));
  fs.rmSync(path.join(dir, 'Local Storage'), { recursive: true, force: true }); fs.writeFileSync(file, '{"chars":[{"na'); log('пропала память и испорчен файл:', await session(9345, where), '| файл:', names(file));
  // файл правят вне игры: прогресс начинается заново, окно об этом говорит, дальше всё работает как обычно
  const say = p => till(p, () => { const m = document.querySelector('#modal'); return m && m.classList.contains('on') && m.innerText.replace(/\s+/g, ' ').slice(0, 160); }, null, 9000);
  { const t = fs.readFileSync(file, 'utf8'), u = t.replace(/"gold":\d+/, '"gold":777777'); log('файл подписан:', /"sig":"[0-9a-z]+"\}$/.test(t), '| правка внесена:', u !== t); fs.writeFileSync(file, u); }
  log('файл правили вне игры:', await session(9346, async p => [await where(p), await say(p) || 'ОКНА НЕТ'].join(' | ')));
  log('новый герой после сброса:', await session(9347, p => hero(p, 'Забава', 3)), '| файл:', names(file)); log('и ещё один запуск:', await session(9348, async p => [await where(p), await say(p) || 'окна нет'].join(' | ')));
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => log('СБОЙ', e.stack || e, [...new Set(errs)].join('\n'))).finally(() => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(0); });
