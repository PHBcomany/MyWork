// node wip/gp/hole.js <метка> : вырез камеры. Телефон изображает разные вырезы, а игра должна лежать рядом с ними, не под ними
const { execSync } = require('child_process'), fs = require('fs'), tag = process.argv[2] || 'x', PK = 'com.phb.dungeons';
fs.mkdirSync('shots', { recursive: true });
const sh = (c, ms = 60000) => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: ms, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return String((e && ((e.stdout || '') + (e.stderr || ''))) || ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms)), log = (...a) => { const s = `Android API ${tag}, вырез: ` + a.join(' '); console.log(s); fs.appendFileSync(`shots/hole_${tag}.txt`, s + '\n'); };
const cap = n => { try { fs.writeFileSync(`shots/hole_${tag}_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28, timeout: 40000 })); } catch (e) { log('снимок не вышел', n); } };
const wait4 = new Map(), errs = []; let ws, id = 0;
const cmd = (method, params) => new Promise((r, j) => { const n = ++id, t = setTimeout(() => { wait4.delete(n); j(new Error('нет ответа: ' + method)); }, 60000); wait4.set(n, m => { clearTimeout(t); r(m); }); ws.send(JSON.stringify({ id: n, method, params: params || {} })); });
const ev = async js => { const m = await cmd('Runtime.evaluate', { expression: `(function(){${js}})()`, returnByValue: true, awaitPromise: true }); if (m.error || m.result.exceptionDetails) throw new Error('js: ' + JSON.stringify(m.error || m.result.exceptionDetails).slice(0, 300)); return m.result.result.value; };
async function attach() {
  for (let i = 0; i < 25; i++) { try { sh(`adb forward tcp:9222 localabstract:webview_devtools_remote_${sh(`adb shell pidof ${PK}`).trim()}`); const p = (await (await fetch('http://127.0.0.1:9222/json')).json()).find(x => x.type === 'page');
    if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const f = wait4.get(m.id); wait4.delete(m.id); f && f(m); } else if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errs.push(((d.exception && d.exception.description) || d.text).slice(0, 300)); } }; await cmd('Runtime.enable'); return; } } catch (e) { } await wait(1500); }
  throw new Error('страница игры не найдена');
}
// где вырез: система пишет отступы от краёв экрана, слева, сверху, справа и снизу
const cut = () => { const m = /cutout=DisplayCutout\{insets=Rect\((\d+), (\d+) - (\d+), (\d+)\)/i.exec(sh('adb shell dumpsys window displays')) || /DisplayCutout\{insets=Rect\((\d+), (\d+) - (\d+), (\d+)\)/i.exec(sh('adb shell dumpsys display')); return m ? m.slice(1).map(Number) : null; };
// тёмная полоса у левого и правого края снимка, в долях ширины
const strip = () => { try { const b = execSync('adb exec-out screencap', { maxBuffer: 1 << 28, timeout: 40000 }), w = b.readUInt32LE(0), h = b.readUInt32LE(4), o = b.length - w * h * 4, dark = x => { for (let k = 1; k < 30; k++) { const i = o + (Math.floor(h * k / 30) * w + x) * 4; if (Math.abs(b[i] - 14) + Math.abs(b[i + 1] - 11) + Math.abs(b[i + 2] - 20) > 14) return false; } return true; }; let l = 0, r = 0; while (l < w / 3 && dark(l)) l++; while (r < w / 3 && dark(w - 1 - r)) r++; return `слева ${(l / w * 100).toFixed(1)}%, справа ${(r / w * 100).toFixed(1)}% из ${w}x${h}`; } catch (e) { return 'снимок не вышел'; } };
const page = () => ev('return [innerWidth,innerHeight,devicePixelRatio,screen.width,screen.height]');
(async () => {
  sh('adb shell wm size 540x1200'); sh('adb shell wm density 210'); sh('adb shell settings put secure immersive_mode_confirmations confirmed'); sh('adb shell settings put global hide_error_dialogs 1'); await wait(2500);
  log('установка:', sh('adb install -r Dungeons-android.apk', 200000).trim().split('\n').pop()); sh(`adb shell am start -W -n ${PK}/.MainActivity`); await wait(12000); await attach();
  log('браузер:', (await ev('return navigator.userAgent')).match(/Chrome\/[\d.]+/)[0]); const say = async n => { const c = cut(), q = await page(), W = Math.round(q[3] * q[2]), w = Math.round(q[0] * q[2]), want = c ? W - c[0] - c[2] : W; log(n + ':', 'отступы', c ? c.join(' ') : 'нет', '· страница', `${q[0]}x${q[1]}`, '·', w, 'из', W, Math.abs(w - want) <= 4 ? '· рядом с вырезом' : '· ДОЛЖНО БЫТЬ ' + want, '·', strip()); };
  await say('без выреза'); cap('0');
  for (const k of ['tall', 'double', 'corner', 'hole', 'waterfall']) {
    const r = sh(`adb shell cmd overlay enable --user 0 com.android.internal.display.cutout.emulation.${k}`).trim(); await wait(7000); await say(k + (r ? ' (' + r.slice(0, 60) + ')' : '')); cap(k);
    // телефон повернули другой стороной: вырез оказался с другого края
    if (k === 'tall') { sh('adb shell settings put system accelerometer_rotation 0'); sh('adb shell settings put system user_rotation 3'); await wait(5000); await say(k + ', другой стороной'); cap(k + '_2'); sh('adb shell settings put system user_rotation 1'); await wait(4000); }
    sh(`adb shell cmd overlay disable --user 0 com.android.internal.display.cutout.emulation.${k}`); await wait(5000);
  }
  await say('снова без выреза'); log('ошибки страницы:', errs.length ? [...new Set(errs)].join(' || ') : 'нет');
})().catch(e => { log('СБОЙ', String(e.stack || e).slice(0, 300)); cap('fail'); }).finally(() => process.exit(0));
