// node wip/emu/crash.js <название сборки> <метка> : телефону не хватило памяти, и он закрыл страницу игры. Игра открывает её заново сама, герой на месте
const { execSync } = require('child_process'), fs = require('fs');
const { attachPhone, wait, till, hero, draw } = require('../play.js');
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return String((e && e.stdout) || ''); } };
const name = process.argv[2] || 'сборка', tag = process.argv[3] || 'a', errs = [];
const log = (...a) => { const s = name + ': ' + a.join(' '); console.log(s); fs.appendFileSync('shots/crash.txt', s + '\n'); };
const pid = () => sh('adb shell pidof com.phb.dungeons').trim(), cap = n => { try { fs.writeFileSync(`shots/crash_${tag}_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 })); } catch (e) { log('снимок не вышел', n); } };
const page = tries => attachPhone(async () => { sh('adb forward tcp:9335 localabstract:webview_devtools_remote_' + pid()); return (await fetch('http://127.0.0.1:9335/json')).json(); }, errs, 'телефон', tries);
const where = p => till(p, () => ['#ui-home', '#ui-city'].some(q => document.querySelector(q).classList.contains('on')) ? (document.querySelector('#ui-city').classList.contains('on') ? 'столица, ' : 'двор, ') + document.querySelector('#who').textContent.split('·')[0] : '', null, 60000);
const free = p => till(p, () => !document.querySelector('#load').classList.contains('on'), null, 60000);
setTimeout(() => { log('ВРЕМЯ ВЫШЛО', [...new Set(errs)].join('\n')); process.exit(1); }, 280000).unref();
(async () => {
  sh('adb shell am force-stop com.phb.dungeons'); sh('adb shell pm clear com.phb.dungeons'); await wait(2000); sh('adb logcat -c'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(4000);
  let P = await page(60); await hero(P.p, 'Искра', 0); await draw(P.p, true); log('герой создан:', await where(P.p)); await wait(3000);
  // 1. страница упала, игра на экране. 2. страница упала, пока игра свёрнута, потом игрок вернулся
  for (const back of [0, 1]) {
    const a = pid(); await P.p.evaluate(() => { window.__mark = 1; }); if (back) { sh('adb shell input keyevent KEYCODE_HOME'); await wait(2500); }
    P.cmd('Page.crash').catch(() => { }); await wait(4000); const t = Date.now(), what = back ? 'страница закрыта, пока игра свёрнута' : 'страница закрыта при открытой игре';
    if (back) { sh('adb shell am start -n com.phb.dungeons/.MainActivity'); await wait(3000); }
    if (pid() !== a) { log(what + ': ИГРА ЗАКРЫЛАСЬ'); cap(back ? 'back' : 'front'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(4000); P = await page(40); await where(P.p); continue; }
    P = await page(40); const w = await where(P.p), fresh = await P.p.evaluate(() => window.__mark === undefined); await free(P.p); log(`${what}: ${w && fresh ? 'игра открылась заново' : 'СБОЙ'}, ${w}`); await wait(5000); cap(back ? 'back' : 'front');
  }
  // 3. пропала картинка и сама не вернулась
  await P.p.evaluate(() => { window.__mark = 1; document.querySelector('#gl').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); }); await wait(1500); cap('gl_wait');
  const again = await till(P.p, () => window.__mark === undefined, null, 40000).catch(() => null); if (!again) P = await page(20); const w = await where(P.p); await free(P.p); log('картинка пропала и не вернулась:', await P.p.evaluate(() => window.__mark === undefined) ? 'игра открылась заново,' : 'СБОЙ', w); await wait(5000); cap('gl_again');
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 400), [...new Set(errs)].join('\n'))).finally(() => { const L = sh('adb logcat -d -v time').split('\n').filter(s => /FATAL|AndroidRuntime|Render process|crash_dump|Killing.*dungeons|dungeons.*(died|has died)/i.test(s)).map(s => s.slice(0, 220)); if (L.length) fs.appendFileSync('shots/crash_log.txt', `== ${name}\n` + L.slice(0, 40).join('\n') + '\n'); process.exit(0); });
