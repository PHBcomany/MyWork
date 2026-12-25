// node wip/emu/black.js : после пересоздания окна трёхмерная картинка иногда остаётся чёрной. Ищем такие случаи, записываем состояние и пробуем способы вернуть картинку
const { execSync, spawn } = require('child_process'), fs = require('fs');
const { attachPhone, wait, till } = require('../play.js');
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return String((e && e.stdout) || ''); } };
const t0 = Date.now(), errs = [], log = (...a) => { const s = ((Date.now() - t0) / 1000).toFixed(0) + 'с ' + a.join(' '); console.log(s); fs.appendFileSync('shots/black.txt', s + '\n'); };
const cap = n => { try { fs.writeFileSync(`shots/black_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 })); } catch (e) { } };
const black = () => { const b = execSync('adb exec-out screencap', { maxBuffer: 1 << 28 }), w = b.readUInt32LE(0), h = b.readUInt32LE(4), o = b.length - w * h * 4; let n = 0, k = 0;
  for (let y = h * .2 | 0; y < h * .8; y += 6) for (let x = w * .36 | 0; x < w * .64; x += 6) { const i = o + (y * w + x) * 4; n++; if (b[i] + b[i + 1] + b[i + 2] < 6) k++; } return Math.round(k / n * 100); };
const page = () => attachPhone(async () => { sh('adb forward tcp:9336 localabstract:webview_devtools_remote_' + sh('adb shell pidof com.phb.dungeons').trim()); return (await fetch('http://127.0.0.1:9336/json')).json(); }, errs, 'телефон', 20);
const NAV = ['threebutton', 'gestural'].map(k => 'com.android.internal.systemui.navbar.' + k); let nav = 0, cases = 0, tries = 0;
const ready = P => till(P.p, () => !!window.dgOn && !document.querySelector('#load').classList.contains('on'), null, 40000);
// состояние картинки: пиксели берём сразу после кадра игры, пока они ещё целы
const state = P => P.p.evaluate(() => new Promise(r => { const c = document.querySelector('#gl'), g = c.getContext('webgl2'); let n = 0; const s = performance.now(); (function f() { if (++n < 12) return requestAnimationFrame(f); const px = []; for (const [x, y] of [[.5, .5], [.5, .3], [.4, .6], [.6, .4]]) { const u = new Uint8Array(4); g.readPixels(c.width * x | 0, c.height * y | 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, u); px.push([...u].join(',')); } r(JSON.stringify({ lost: g.isContextLost(), err: g.getError(), size: c.width + 'x' + c.height, css: Math.round(c.clientWidth) + 'x' + Math.round(c.clientHeight), vis: document.visibilityState, fps: Math.round(n / (performance.now() - s) * 1000), px })); })(); }));
const WAYS = [
  ['холст заново', P => P.p.evaluate(() => { const c = document.querySelector('#gl'); const w = c.width; c.width = w + 2; c.width = w; })],
  ['спрятать и показать холст', async P => { await P.p.evaluate(() => { document.querySelector('#gl').style.display = 'none'; }); await wait(700); await P.p.evaluate(() => { document.querySelector('#gl').style.display = ''; }); }],
  ['свернуть игру и вернуться', async () => { sh('adb shell input keyevent KEYCODE_HOME'); await wait(2500); sh('adb shell am start -n com.phb.dungeons/.MainActivity'); await wait(1500); }],
  ['отдать и вернуть видеокарту', async P => { await P.p.evaluate(() => { window.__x = document.querySelector('#gl').getContext('webgl2').getExtension('WEBGL_lose_context'); __x.loseContext(); }); await wait(700); await P.p.evaluate(() => { window.__x.restoreContext(); }); await wait(1500); }],
  ['открыть страницу заново', async P => { await P.p.evaluate(() => { location.reload(); }); await wait(4000); }]];
(async () => {
  sh('adb shell settings put global hide_error_dialogs 1');
  while (Date.now() - t0 < 13 * 60000 && cases < 7) { const ms = [500, 900, 1500, 700, 1200][tries++ % 5];
    sh('adb shell am force-stop com.phb.dungeons'); sh('adb shell pm clear com.phb.dungeons'); await wait(2500); sh('adb logcat -c');
    spawn('adb', ['shell', 'am', 'start', '-n', 'com.phb.dungeons/.MainActivity'], { stdio: 'ignore' }); await wait(ms); sh(`adb shell cmd overlay enable-exclusive --category ${NAV[nav++ % 2]}`); await wait(5000);
    let P; try { P = await page(); await ready(P); } catch (e) { log(`${ms} мс: страница не ответила`); continue; } await wait(1500); const k = black(); if (k < 60) { log(`${ms} мс: картинка есть (${k}%)`); continue; }
    const c = ++cases; log(`${ms} мс: ЧЁРНАЯ КАРТИНКА, случай ${c}:`, await state(P).catch(e => 'нет ответа ' + e.message)); cap(c + '_0');
    fs.writeFileSync(`shots/black_log${c}.txt`, sh('adb logcat -d -v time').split('\n').filter(s => /chromium|cr_|EGL|GLES|gralloc|HardwareBuffer|SharedImage|RenderThread|OpenGL|goldfish|Surface|BLAST|HWUI|dungeons|Capacitor/i.test(s) && !/AppsFilter/.test(s)).map(s => s.slice(0, 260)).slice(-400).join('\n'));
    await wait(6000); const again = black(); log(`   через 6 с без вмешательства: ${again}%`); if (again < 30) continue;
    for (let i = 0; i < WAYS.length; i++) { const [n, f] = WAYS[(i + c - 1) % WAYS.length]; try { await f(P); } catch (e) { log(`   ${n}: сбой ${e.message.slice(0, 80)}`); } await wait(2500); const q = black(); log(`   ${n}: ${q < 30 ? 'КАРТИНКА ВЕРНУЛАСЬ' : 'не помогло'} (${q}%)`); if (q < 30) { cap(c + '_1'); break; } try { P = await page(); await ready(P); } catch (e) { } }
  }
  log(`всего запусков ${tries}, чёрных ${cases}`, errs.length ? '\n' + [...new Set(errs)].slice(0, 6).join('\n') : '');
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 400))).finally(() => process.exit(0));
