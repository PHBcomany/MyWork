// две копии настоящей игры на одном компьютере соединяются кодами, как через Интернет. Коды идут через буфер обмена кнопками игры
const { spawn, execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { attach, wait, till, text, press, draw, hero } = require('../play.js'), F = require('../far/lib.js');
const EXE = process.argv[2], t0 = Date.now(), errs = []; const log = (...a) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + a.join(' '); console.log(s); fs.appendFileSync('shots/far.txt', s + '\n'); };
const EXTRA = [...(process.platform === 'linux' ? ['--no-sandbox'] : []), '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'];
setTimeout(() => { log('ВРЕМЯ ВЫШЛО', [...new Set(errs)].join('\n')); process.exit(1); }, 9 * 60000).unref();
const run = (n, port) => spawn(EXE, [...(process.argv[3] ? [process.argv[3]] : []), '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(os.tmpdir(), 'dgf-' + n), ...EXTRA], { detached: true, stdio: 'ignore' }).unref();
(async () => {
  run('a', 9343); const a = (await attach(9343, errs, 'A')).p; run('b', 9344); const b = (await attach(9344, errs, 'B')).p; log('герои:', await hero(a, 'Лира', 0), await hero(b, 'Борис', 2));
  const c1 = await F.invite(a); log('приглашение:', c1 ? c1.length + ' букв' : 'НЕТ', c1 ? F.kinds(c1) : '', '|', await F.toasts(a)); log('окно A:', await text(a, '#tg'));
  // буфер обмена: копируем кнопкой, вставляем кнопкой при пустом поле
  await press(a, '#tg [data-a="fc"]'); await wait(700); log('скопировано:', await F.toasts(a)); await F.openFar(b); await press(b, '#tg [data-a="fj"]'); let c2 = await till(b, () => { const e = document.querySelector('.tfk'); return e && e.textContent.trim(); }, null, 25000); log('B взял код из буфера сам:', !!c2, await F.toasts(b)); if (!c2) c2 = await F.reply(b, c1);
  log('ответ:', c2 ? c2.length + ' букв' : 'НЕТ', c2 ? F.kinds(c2) : ''); log('окно B:', await text(b, '#tg')); await press(b, '#tg [data-a="fc"]'); await wait(700); const t = Date.now(); await press(a, '#tg [data-a="fa"]'); await wait(500); if (!/Соединяюсь|Герои/.test(await text(a, '#tg'))) { log('A сам не взял код:', await F.toasts(a)); await F.take(a, c2); }
  log('A видит:', await F.met(a), 'B видит:', await F.met(b), 'через', Date.now() - t, 'мс'); log('окно A:', await text(a, '#tg')); log('окно B:', await text(b, '#tg'));
  // хозяин закрывает игру для друзей: гость узнаёт
  await press(a, '#tg [data-a="out"]'); log('B узнал о закрытии:', await till(b, () => { const t = [...document.querySelectorAll('#toast div')].map(e => e.textContent).join(' / '); return /закрыл|пропала/.test(t) && t; }, null, 25000)); log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => { log('СБОЙ', e.stack || e, '\n' + [...new Set(errs)].join('\n')); }).finally(() => { if (process.platform === 'win32') try { execFileSync('powershell', ['-NoProfile', '-Command', 'Get-Process Dungeons -ErrorAction SilentlyContinue | Stop-Process -Force']); } catch (e) { } process.exit(0); });
