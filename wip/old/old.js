// node wip/old/old.js <версия Android> : старые версии Android по-своему читают настройку окна из манифеста.
// Поворот при запуске, размер шрифта, плотность, размер экрана, тема: окно игры должно создаваться один раз
const { execSync } = require('child_process'), fs = require('fs'), tag = process.argv[2] || 'x'; fs.mkdirSync('shots', { recursive: true });
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 40000, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return String((e && ((e.stdout || '') + (e.stderr || ''))) || ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms)), log = (...a) => { const s = `Android API ${tag}: ` + a.join(' '); console.log(s); fs.appendFileSync(`shots/old_${tag}.txt`, s + '\n'); };
const L = () => sh('adb logcat -d -v time'), made = () => (L().match(/Starting BridgeActivity/g) || []).length, cap = n => { try { fs.writeFileSync(`shots/old_${tag}_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28, timeout: 40000 })); } catch (e) { } };
const NAV = 'com.android.internal.systemui.navbar.';
(async () => {
  sh('adb shell wm size 540x1200'); sh('adb shell wm density 210'); sh('adb shell settings put secure immersive_mode_confirmations confirmed'); sh('adb shell settings put global hide_error_dialogs 1'); await wait(3000);
  log('установка:', sh('adb install -r Dungeons-android.apk').trim().split('\n').pop()); sh('adb logcat -c'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(20000);
  log('браузер:', (L().match(/Loaded version=\S+/) || ['?'])[0], '· окон при запуске:', made()); cap('start');
  let bad = made() !== 1 ? 1 : 0;
  for (const [n, c] of [['крупный шрифт', 'adb shell settings put system font_scale 1.3'], ['обычный шрифт', 'adb shell settings put system font_scale 1.0'], ['плотность экрана', 'adb shell wm density 240'], ['прежняя плотность', 'adb shell wm density 210'], ['размер экрана', 'adb shell wm size 600x1200'], ['прежний размер', 'adb shell wm size 540x1200'], ['ночной режим', 'adb shell cmd uimode night yes'], ['дневной режим', 'adb shell cmd uimode night no'], ['полоса кнопками', `adb shell cmd overlay enable-exclusive --category ${NAV}threebutton`], ['полоса жестами', `adb shell cmd overlay enable-exclusive --category ${NAV}gestural`]]) { const m = made(), pid = sh('adb shell pidof com.phb.dungeons').trim(), say = sh(c).trim().split('\n')[0].slice(0, 80); await wait(4500); const d = made() - m, same = sh('adb shell pidof com.phb.dungeons').trim() === pid; if (d || !same) bad++; log(`${n}: ${d || !same ? 'СБОЙ' : 'ок'}, окно создано заново ${d} раз${same ? '' : ', программа другая'}${say ? ' · ' + say : ''}`); }
  await wait(3000); cap('end'); log(bad ? 'СБОЕВ ' + bad : 'окно создано один раз');
  fs.writeFileSync(`shots/old_${tag}_log.txt`, L().split('\n').filter(s => /Capacitor|chromium|AndroidRuntime|FATAL|cr_/i.test(s)).map(s => s.slice(0, 260)).slice(0, 200).join('\n'));
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 300))).finally(() => process.exit(0));
