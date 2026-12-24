// вторая копия сохранения: запись, повтор, порча файла, выход во время записи
const fs = require('fs'), path = require('path'), os = require('os'), { createStore } = require('/home/user/rel/electron/save.js');
let ok = 0, bad = 0; const t = (n, c) => { c ? ok++ : bad++; console.log((c ? 'ok   ' : 'ПЛОХО ') + n); }, wait = ms => new Promise(r => setTimeout(r, ms));
const mk = () => fs.mkdtempSync(path.join(os.tmpdir(), 'dgs-')), db = (...n) => JSON.stringify({ chars: n.map(name => ({ name })), cur: 0, at: Date.now() }), rd = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')).chars.map(c => c.name).join(); } catch (e) { return 'нет'; } };
(async () => { const d = mk(), dir = path.join(d, 'saves'), now = path.join(dir, 'dungeons.json'), old = path.join(dir, 'dungeons.prev.json');
  let s = createStore(dir, 60); t('пустая папка: копии нет', s.get() === null); s.flush(); t('без героев файл не создаётся', !fs.existsSync(now));
  t('чужой текст не принимаем', !s.put('привет') && !s.put('{"a":1}') && !s.put(5) && !s.put('x'.repeat(9e6)));
  s.put(db('Аня')); t('до записи отдаёт свежую копию', /Аня/.test(s.get())); await wait(160); t('записано по времени', rd(now) === 'Аня' && !fs.existsSync(now + '.tmp'));
  s.put(db('Аня', 'Боря')); s.put(db('Аня', 'Боря', 'Вера')); s.flush(); t('при выходе записано сразу последнее', rd(now) === 'Аня,Боря,Вера'); await wait(150); t('таймер после выхода не портит файл', rd(now) === 'Аня,Боря,Вера');
  s = createStore(dir, 60); t('новый запуск читает файл', /Вера/.test(s.get())); s.put(db('Аня')); await wait(160); t('прошлая сессия отложена', rd(old) === 'Аня,Боря,Вера' && rd(now) === 'Аня');
  fs.writeFileSync(now, '{"chars":[{"na'); s = createStore(dir, 60); t('файл испорчен: берём прошлую сессию', /Вера/.test(s.get())); s.put(db('Гена')); await wait(160); t('испорченный файл не затёр прошлую сессию', rd(old) === 'Аня,Боря,Вера' && rd(now) === 'Гена');
  s = createStore(dir, 60); s.put(db()); await wait(160); t('герои удалены игроком: файл пуст, прошлая сессия цела', rd(now) === '' && rd(old) === 'Гена'); s = createStore(dir, 60); s.put(db()); await wait(160); t('пустой список не затирает прошлую сессию', rd(old) === 'Гена');
  // занятый файл: запись повторяется
  s = createStore(dir, 60); fs.rmSync(now); fs.mkdirSync(now); fs.writeFileSync(path.join(now, 'x'), ''); s.put(db('Дима')); await wait(100); t('пока файл занят, копия в памяти', /Дима/.test(s.get())); fs.rmSync(now, { recursive: true }); await wait(200); t('после освобождения записано само', rd(now) === 'Дима');
  // выход посреди большой записи
  const big = JSON.stringify({ chars: [{ name: 'Женя', x: 'ы'.repeat(3e6) }], cur: 0 }); s = createStore(dir, 5); s.put(big); await wait(6); s.put(db('Зоя')); s.flush(); await wait(300); t('выход посреди записи: в файле последнее', rd(now) === 'Зоя');
  fs.rmSync(d, { recursive: true, force: true }); console.log(`итог: ${ok} ok, ${bad} плохо`); process.exit(bad ? 1 : 0); })();
