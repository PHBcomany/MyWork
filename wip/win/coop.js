// две копии настоящей игры на одном компьютере: одна открывает игру, другая находит её и входит
const { spawn, execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { attach, wait, till, text, press, draw, hero, key, pick, toDungeon, inDungeon, rate } = require('../play.js');
const EXE = process.argv[2], t0 = Date.now(), errs = []; const log = (...a) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + a.join(' '); console.log(s); fs.appendFileSync('shots/coop.txt', s + '\n'); };
const EXTRA = process.platform === 'linux' ? ['--no-sandbox'] : [];
// одно окно закрывает другое целиком: Windows перестаёт рисовать нижнее, а проверке нужны оба
EXTRA.push('--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding');
setTimeout(() => { log('ВРЕМЯ ВЫШЛО', [...new Set(errs)].join('\n')); process.exit(1); }, 12 * 60000).unref();
const run = (n, port) => spawn(EXE, [...(process.argv[3] ? [process.argv[3]] : []), '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(os.tmpdir(), 'dg-' + n), ...EXTRA], { detached: true, stdio: 'ignore' }).unref();
const QUICK = process.env.QUICK || process.platform === 'win32'; // на машине проверки нет видеокарты: снимок двух игр сразу не укладывается и в минуту
const shot = async (p, n) => { if (QUICK) return; try { await draw(p, true); await wait(3000); await p.screenshot({ path: `shots/coop_${n}.png`, timeout: 60000 }); log('снимок', n); } catch (e) { log('снимок не вышел', n, String(e).slice(0, 100)); } await draw(p, false).catch(() => { }); };
// всплывающие сообщения игры с прошлого вызова
const told = p => p.evaluate(() => { if (!window.__ts) { window.__ts = []; new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.textContent) window.__ts.push(n.textContent.slice(0, 120)); }).observe(document.querySelector('#toast'), { childList: true, subtree: true }); } return window.__ts.splice(0).join(' / '); });
(async () => {
  run('a', 9333); const A = (await attach(9333, errs, 'A')); run('b', 9334); const B = (await attach(9334, errs, 'B')); const a = A.p, b = B.p;
  log('двор A', await hero(a, 'Лира', 0), 'двор B', await hero(b, 'Борис', 8)); log('кадров в секунду:', await rate(a), await rate(b));
  if (!process.env.NOROOMS) await require('../far/roomstep.js')(a, b, 'Лира', 'Борис', log);
  await key(a, 'KeyO', 'keydown'); await wait(1500); log('окно A:', await text(a, '#modal')); await press(a, '#tg [data-a="v0"]'); await press(a, '#tg button', 'Открыть'); await till(a, () => /открыта/.test(document.querySelector('#tg').innerText)); await wait(500); log('A открыл игру:', await text(a, '#tg')); await shot(a, '1open');
  await key(b, 'KeyO', 'keydown'); log('B нашёл игру:', !!await till(b, () => !!document.querySelector('#tg [data-n]'), null, 30000), await text(b, '#tg')); await shot(b, '2find'); await told(b); let inn = false; const t1 = Date.now();
  // сеть машины проверки иногда замирает на десятки секунд: игра честно пишет «не отвечает», и человек нажал бы «Войти» ещё раз
  for (let i = 0; i < 5 && !inn; i++) { await press(b, '#tg [data-n]'); inn = !!await till(b, () => /игре друга/.test(document.querySelector('#tg').innerText) && /Лира/.test(document.querySelector('#tg').innerText), null, 15000); if (!inn) log('не вошёл, нажатие', i + 1, '· игра сказала:', await told(b) || 'ничего'); }
  log('B вошёл:', inn, 'через', ((Date.now() - t1) / 1000).toFixed(1) + ' с', await text(b, '#tg')); log('A видит:', !!await till(a, () => /Борис/.test(document.querySelector('#tg').innerText)), await text(a, '#tg'));
  for (const p of [a, b]) await press(p, '#modal .mx'); await wait(500);
  await toDungeon(a, (...x) => log('A', ...x)); await pick(a, '#modal .mbtn button', 'Войти на'); await wait(1500); await press(a, '#modal .mbtn button', 'Да, без свитка'); log('A в подземелье:', await inDungeon(a)); await wait(2500);
  log('B видит друга:', await text(b, '#party')); log('приглашение у B:', !!await till(b, () => { const c = document.querySelector('#call'); return !!c && c.classList.contains('on'); }, null, 15000), await text(b, '#call')); log('кнопка «Пойти вместе»', await press(b, '#call button', 'Пойти вместе') || (await press(b, '#party .pm.go') && 'через список друзей')); log('B в подземелье:', await inDungeon(b)); await wait(5000);
  const fl = p => p.evaluate(() => [document.querySelector('#floor').textContent, document.querySelector('#fsub') ? document.querySelector('#fsub').textContent : '', (document.querySelector('#ui-dungeon').innerText.match(/врагов на этаже: \d+/) || [''])[0]].join(' · '));
  log('A:', await fl(a), '|', await text(a, '#party')); log('B:', await fl(b), '|', await text(b, '#party')); const same = /рядом/.test(await text(a, '#party')) && /рядом/.test(await text(b, '#party')); log('НА ОДНОМ ЭТАЖЕ:', same ? 'да' : 'НЕТ'); await shot(a, '3a'); await shot(b, '3b');
  // чат
  await press(a, '#chatb'); await wait(300); await a.evaluate(() => { const i = document.querySelector('#chat input'); i.value = 'Привет, Борис!'; document.querySelector('#chat form').requestSubmit(); }); await wait(1500); await press(b, '#chatb'); await wait(500); log('чат у B:', await text(b, '#chat .chl'));
  // A закрывает окно: B сразу узнаёт
  await A.b.close().catch(() => { }); if (process.platform === 'win32') execFileSync('powershell', ['-NoProfile', '-Command', "Get-Process Dungeons | Where-Object { $_.MainWindowTitle } | Sort-Object StartTime | Select-Object -First 1 | ForEach-Object { $_.CloseMainWindow() | Out-Null }"]); else execFileSync('bash', ['-c', "pkill -TERM -f '[r]emote-debugging-port=9333' || true"]);
  log('B узнал о закрытии:', await till(b, () => { const t = [...document.querySelectorAll('#toast div')].map(e => e.textContent).join(' / '); return /закрыл|пропала/.test(t) && t; }, null, 25000)); await wait(3000); log('B играет дальше:', await fl(b), '| друзья:', await text(b, '#party')); await shot(b, '4alone');
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => { log('СБОЙ', e.stack || e, '\n' + [...new Set(errs)].join('\n')); }).finally(() => process.exit(0));
