// телефон (эмулятор) и настоящая программа для ПК соединяются кодами. Сначала зовёт компьютер, потом телефон
const { execSync, spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const { quit, attach, attachPhone, wait, till, text, press, draw, hero } = require('../play.js'), F = require('../far/lib.js');
const sh = c => execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28 }), t0 = Date.now(), errs = []; const log = (...a) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + a.join(' '); console.log(s); fs.appendFileSync('shots/far.txt', s + '\n'); };
const cap = n => { try { fs.writeFileSync(`shots/far_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 })); log('снимок', n); } catch (e) { log('снимок не вышел', n); } };
setTimeout(() => { log('ВРЕМЯ ВЫШЛО', [...new Set(errs)].join('\n')); process.exit(1); }, 11 * 60000).unref();
const top = () => { try { return (sh('adb shell dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity)[^\n]*/) || [''])[0].trim().slice(0, 160); } catch (e) { return '?'; } };
(async () => {
  sh('adb shell am start -n com.phb.dungeons/.MainActivity'); await wait(9000);
  const P = (await attachPhone(async () => { sh('adb forward tcp:9333 localabstract:webview_devtools_remote_' + sh('adb shell pidof com.phb.dungeons').trim()); return (await fetch('http://127.0.0.1:9333/json')).json(); }, errs, 'телефон')).p; log('телефон на связи');
  spawn('npx', ['electron', '.', '--no-sandbox', '--remote-debugging-port=9334', '--user-data-dir=' + path.join(os.tmpdir(), 'dg-far')], { detached: true, stdio: 'ignore' }).unref(); const C = (await attach(9334, errs, 'компьютер')).p; log('герои:', await hero(P, 'Лира', 0), await hero(C, 'Борис', 2));
  // 1. зовёт компьютер
  let c1 = await F.invite(C); log('компьютер зовёт:', c1 ? c1.length + ' букв, ' + F.kinds(c1) : 'НЕТ КОДА ' + await F.toasts(C)); let c2 = c1 && await F.reply(P, 'Заходи! Код:\n' + c1); log('ответ телефона:', c2 ? c2.length + ' букв, ' + F.kinds(c2) : 'НЕТ ' + await F.toasts(P)); await draw(P, true); await wait(2500); cap('1reply'); log('окно телефона:', await text(P, '#tg'));
  // кнопки телефона: скопировать, прочитать буфер, отправить другу
  await press(P, '#tg [data-a="fc"]'); await wait(900); log('скопировал:', await F.toasts(P)); const clip = await P.evaluate(() => window.dgLan.paste().catch(e => 'НЕТ: ' + e.message)); log('буфер телефона читается:', String(clip).includes(c2) ? 'да' : 'НЕТ: ' + String(clip).slice(0, 80)); await press(P, '#tg [data-a="fs"]'); await wait(3500); log('окно «Отправить другу»:', top()); cap('2share'); sh('adb shell input keyevent KEYCODE_BACK'); await wait(2500); log('после возврата:', top());
  await draw(P, false); let t = Date.now(); if (c2) await F.take(C, c2); log('компьютер видит:', await F.met(C), 'телефон видит:', await F.met(P), 'через', Date.now() - t, 'мс'); await draw(P, true); await wait(2500); cap('3together'); log('окно телефона:', await text(P, '#tg')); await draw(P, false);
  await press(C, '#tg [data-a="out"]'); log('телефон узнал о закрытии:', await till(P, () => { const t = [...document.querySelectorAll('#toast div')].map(e => e.textContent).join(' / '); return /закрыл|пропала/.test(t) && t; }, null, 25000)); await wait(1500);
  // 2. зовёт телефон
  c1 = await F.invite(P); log('телефон зовёт:', c1 ? c1.length + ' букв, ' + F.kinds(c1) : 'НЕТ КОДА ' + await F.toasts(P)); await draw(P, true); await wait(2500); cap('4invite'); await draw(P, false); c2 = c1 && await F.reply(C, c1); log('ответ компьютера:', c2 ? c2.length + ' букв, ' + F.kinds(c2) : 'НЕТ ' + await F.toasts(C)); t = Date.now(); if (c2) await F.take(P, c2); log('телефон видит:', await F.met(P), 'компьютер видит:', await F.met(C), 'через', Date.now() - t, 'мс'); await draw(P, true); await wait(2500); cap('5together2');
  // телефон свернули на 20 секунд: связь держится или честно пропадает
  sh('adb shell input keyevent KEYCODE_HOME'); await wait(20000); log('телефон свёрнут 20 с, у компьютера:', await text(C, '#party')); sh('adb shell am start -n com.phb.dungeons/.MainActivity'); await wait(6000); log('телефон вернулся, у компьютера:', await text(C, '#tg'));
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет'); log('игра на компьютере закрыта:', await quit(C, 9334));
})().catch(e => { log('СБОЙ', e.stack || e, '\n' + [...new Set(errs)].join('\n')); cap('far_fail'); }).finally(() => process.exit(0));
