// node wip/emu/twice.js <название сборки> : система пересоздаёт окно игры в разные моменты запуска (так бывает, когда включается SIM-карта или меняется тема).
// После этого страница должна остаться одна, а герой на экране создания виден, а не чёрный прямоугольник.
const { execSync, spawn } = require('child_process'), fs = require('fs');
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return String((e && e.stdout) || ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms)), name = process.argv[2] || 'сборка', tag = process.argv[3] || 'a';
const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync('shots/twice.txt', s + '\n'); };
// доля чёрных точек в середине экрана
const black = () => { const b = execSync('adb exec-out screencap', { maxBuffer: 1 << 28 }), w = b.readUInt32LE(0), h = b.readUInt32LE(4), o = b.length - w * h * 4; let n = 0, k = 0;
  for (let y = h * .2 | 0; y < h * .8; y += 6) for (let x = w * .36 | 0; x < w * .64; x += 6) { const i = o + (y * w + x) * 4; n++; if (b[i] + b[i + 1] + b[i + 2] < 6) k++; } return Math.round(k / n * 100); };
const pages = async () => { const pid = sh('adb shell pidof com.phb.dungeons').trim(); sh(`adb forward tcp:9223 localabstract:webview_devtools_remote_${pid}`); try { return (await (await fetch('http://127.0.0.1:9223/json')).json()).filter(p => p.type === 'page').length; } catch (e) { return '?'; } };
const NAV = ['threebutton', 'gestural'].map(k => 'com.android.internal.systemui.navbar.' + k); let nav = 0;
(async () => {
  sh('adb shell settings put global hide_error_dialogs 1');
  for (const ms of [150, 500, 900, 1500, 2600]) {
    sh('adb shell am force-stop com.phb.dungeons'); sh('adb shell pm clear com.phb.dungeons'); await wait(1500); sh('adb logcat -c');
    spawn('adb', ['shell', 'am', 'start', '-n', 'com.phb.dungeons/.MainActivity'], { stdio: 'ignore' }); await wait(ms);
    sh(`adb shell cmd overlay enable-exclusive --category ${NAV[nav++ % 2]}`);
    let k = 100, t = 0; for (; t < 9; t++) { await wait(2500); k = black(); if (t > 3 && k < 30) break; }
    const L = sh('adb logcat -d -v time'), made = (L.match(/Starting BridgeActivity/g) || []).length, gone = (L.match(/App destroyed/g) || []).length;
    fs.writeFileSync(`shots/twice_${tag}_${ms}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 }));
    log(`${name}, смена через ${ms} мс: окно создано ${made} раз, закрыто ${gone}, страниц ${await pages()}, чёрного в середине ${k}%`);
    const bad = L.split('\n').filter(s => /chromium|GLUE|EGL_emulation|HardwareBuffer|SharedImage|RenderThread/i.test(s) && / [EW]\//.test(s)).map(s => s.slice(19, 210)); if (bad.length) fs.appendFileSync('shots/twice_log.txt', `== ${name} ${ms}\n` + [...new Set(bad)].slice(0, 40).join('\n') + '\n');
  }
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 400))).finally(() => process.exit(0));
