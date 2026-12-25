// node wip/emu/config.js <название сборки> : система меняет настройки при открытой игре (обои и тема, полоса навигации, размер шрифта, ночной режим, плотность экрана, язык).
// Игра не должна открываться заново: метка на странице остаётся, картинка на месте
const { execSync } = require('child_process'), fs = require('fs');
const { attachPhone, wait, till, hero, draw } = require('../play.js');
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return String((e && (e.stdout + e.stderr)) || ''); } };
const name = process.argv[2] || 'сборка', tag = process.argv[3] || 'a', errs = []; let bad = 0;
const log = (...a) => { const s = name + ': ' + a.join(' '); console.log(s); fs.appendFileSync('shots/config.txt', s + '\n'); };
const pid = () => sh('adb shell pidof com.phb.dungeons').trim();
const page = tries => attachPhone(async () => { sh('adb forward tcp:9337 localabstract:webview_devtools_remote_' + pid()); return (await fetch('http://127.0.0.1:9337/json')).json(); }, errs, 'телефон', tries);
const free = p => till(p, () => !!window.dgOn && !document.querySelector('#load').classList.contains('on'), null, 60000);
const black = () => { const b = execSync('adb exec-out screencap', { maxBuffer: 1 << 28 }), w = b.readUInt32LE(0), h = b.readUInt32LE(4), o = b.length - w * h * 4; let n = 0, k = 0;
  for (let y = h * .2 | 0; y < h * .8; y += 6) for (let x = w * .36 | 0; x < w * .64; x += 6) { const i = o + (y * w + x) * 4; n++; if (b[i] + b[i + 1] + b[i + 2] < 6) k++; } return Math.round(k / n * 100); };
const NAV = 'com.android.internal.systemui.navbar.', color = c => `adb shell "settings put secure theme_customization_overlay_packages '{\\"android.theme.customization.system_palette\\":\\"${c}\\",\\"android.theme.customization.accent_color\\":\\"${c}\\",\\"android.theme.customization.color_source\\":\\"preset\\",\\"android.theme.customization.theme_style\\":\\"VIBRANT\\"}'"`;
const STEPS = [
  ['полоса навигации кнопками', `adb shell cmd overlay enable-exclusive --category ${NAV}threebutton`],
  ['полоса навигации жестами', `adb shell cmd overlay enable-exclusive --category ${NAV}gestural`],
  ['цвета темы, как при смене обоев', color('FF8000')], ['цвета темы ещё раз', color('0040FF')],
  ['крупный шрифт', 'adb shell settings put system font_scale 1.3'], ['обычный шрифт', 'adb shell settings put system font_scale 1.0'],
  ['жирный шрифт', 'adb shell settings put secure font_weight_adjustment 300'], ['обычная толщина', 'adb shell settings put secure font_weight_adjustment 0'],
  ['ночной режим', 'adb shell cmd uimode night yes'], ['дневной режим', 'adb shell cmd uimode night no'],
  ['плотность экрана', 'adb shell wm density 240'], ['прежняя плотность', 'adb shell wm density 210'],
  ['размер экрана', 'adb shell wm size 600x1200'], ['прежний размер', 'adb shell wm size 540x1200'],
  ['язык английский', 'adb shell cmd locale set-app-locales com.phb.dungeons --user 0 --locales en-US'], ['язык системы', 'adb shell cmd locale set-app-locales com.phb.dungeons --user 0 --locales ""']];
setTimeout(() => { log('ВРЕМЯ ВЫШЛО'); process.exit(1); }, 400000).unref();
(async () => {
  sh('adb shell settings put global hide_error_dialogs 1'); sh('adb shell am force-stop com.phb.dungeons'); sh('adb shell pm clear com.phb.dungeons'); await wait(6000); sh('adb logcat -c'); sh('adb shell am start -n com.phb.dungeons/.MainActivity'); await wait(4000);
  let P = await page(60); await free(P.p); await wait(2000); log('игра открыта, чёрного в середине', black() + '%');
  for (const [n, c] of STEPS) {
    await P.p.evaluate(() => { window.__mark = 1; }); const a = pid(), made = (sh('adb logcat -d -v time').match(/Starting BridgeActivity/g) || []).length; const say = sh(c).trim().split('\n')[0].slice(0, 90); await wait(4500);
    let same = false; try { same = !!await P.p.evaluate(() => window.__mark === 1); } catch (e) { } const again = (sh('adb logcat -d -v time').match(/Starting BridgeActivity/g) || []).length - made, k = black(), good = same && !again && pid() === a && k < 30; if (!good) bad++;
    log(`${n}: ${good ? 'ок' : 'СБОЙ'}, ${same ? 'страница та же' : 'страница открылась заново'}, окно создано заново ${again} раз, чёрного ${k}%${say ? ' · ' + say : ''}`);
    if (!good) { fs.writeFileSync(`shots/config_${tag}_${STEPS.findIndex(x => x[0] === n)}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 })); try { P = await page(20); await free(P.p); } catch (e) { log('страница не отвечает'); break; } }
  }
  fs.writeFileSync(`shots/config_${tag}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 })); log(bad ? 'СБОЕВ ' + bad : 'все изменения игра пережила без перезапуска', errs.length ? '\n' + [...new Set(errs)].slice(0, 5).join('\n') : '');
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 400))).finally(() => { fs.appendFileSync('shots/config_log.txt', `== ${name}\n` + sh('adb logcat -d -v time').split('\n').filter(s => /Relaunch|CONFIG_|configChanges|Config changes|Starting BridgeActivity|App destroyed/i.test(s)).map(s => s.slice(0, 260)).slice(0, 80).join('\n') + '\n'); process.exit(0); });
