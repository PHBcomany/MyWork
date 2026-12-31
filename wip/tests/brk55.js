// brk55.js <страница> : серверы списка комнат. Один с именем и паролем, один без, один не отвечает, один отказывает
const { T, W, till, open, done, errs } = require('./colib.js'), mqb = require('./mqb.js'); const page = '/tmp/qa/town/' + process.argv[2];
(async () => {
  const A = await mqb(0, ['public', 'public']), B = await mqb(), C = await mqb(0, ['иное', 'иное']); const P = u => u.replace('ws://', '');
  const p = await open(page, 'Лира', 0, 'low', { init: `window.__BRK=['ws://public:public@${P(A.url)}/','${B.url}/mqtt','${C.url}','ws://127.0.0.1:9'];`, ctx: { viewport: { width: 900, height: 560 } } }); await p.evaluate(() => __dbg.go('city', 'tp'));
  const s = () => p.evaluate(() => ROOMS.W.map(w => [w.u, w.ok, w.n, w.lg ? w.lg.join(':') : '']));
  await till(async () => (await s()).filter(w => w[1]).length > 1, 9000); await W(2500); const L = await s(); console.log(JSON.stringify(L));
  T('вошёл на сервер с паролем', L[0][1] === 1 && A.log.no === 0 && A.log.conn === 1, A.log); T('пароль не попал в адрес', !/public/.test(L[0][0]), L[0][0]); T('сервер без пароля', L[1][1] === 1 && B.log.bad === 0, B.log);
  T('чужой пароль: не долбим', L[2][1] === 0 && C.log.conn < 3, C.log); T('мёртвый сервер: ждём всё дольше', L[3][1] === 0 && L[3][2] >= 1 && L[3][2] < 4, L[3]); T('объявления идут на оба', A.log.pub > 0 && B.log.pub > 0, [A.log.pub, B.log.pub]);
  A.close(); B.close(); C.close(); await done(); })().catch(e => { console.log('СБОЙ', String(e.stack || e).slice(0, 900)); console.log(errs.slice(0, 6)); process.exit(1); });
