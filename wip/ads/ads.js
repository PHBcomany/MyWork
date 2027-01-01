// node wip/ads/ads.js : настоящая тестовая реклама Яндекса на телефоне. Третий переход показывает её под экраном загрузки, после закрытия герой во дворе.
// Потом телефон без сети: переходы идут сразу
const { execSync } = require('child_process'), fs = require('fs'), tag = process.argv[2] || 'ads'; fs.mkdirSync('shots', { recursive: true });
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 40000, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return String((e && ((e.stdout || '') + (e.stderr || ''))) || ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms)), log = (...a) => { const s = `реклама: ` + a.join(' '); console.log(s); fs.appendFileSync(`shots/ads.txt`, s + '\n'); };
const L = () => sh('adb logcat -d -v time'), made = () => (L().match(/Starting BridgeActivity/g) || []).length, cap = n => { try { fs.writeFileSync(`shots/ads_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28, timeout: 40000 })); } catch (e) { } };
const wait4 = new Map(), errs = []; let ws, id = 0;
const cmd = (method, params) => new Promise((r, j) => { const n = ++id, t = setTimeout(() => { wait4.delete(n); j(new Error('нет ответа: ' + method)); }, 60000); wait4.set(n, m => { clearTimeout(t); r(m); }); ws.send(JSON.stringify({ id: n, method, params: params || {} })); });
const ev = async js => { const m = await cmd('Runtime.evaluate', { expression: `(function(){${js}})()`, returnByValue: true, awaitPromise: true }); if (m.error || m.result.exceptionDetails) throw new Error('js: ' + JSON.stringify(m.error || m.result.exceptionDetails).slice(0, 300)); return m.result.result.value; };
async function attach() {
  for (let i = 0; i < 20; i++) { try { sh(`adb forward tcp:9222 localabstract:webview_devtools_remote_${sh('adb shell pidof com.phb.dungeons').trim()}`); const p = (await (await fetch('http://127.0.0.1:9222/json')).json()).find(x => x.type === 'page');
    if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const f = wait4.get(m.id); wait4.delete(m.id); f && f(m); } else if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errs.push(((d.exception && d.exception.description) || d.text).slice(0, 300)); } }; await cmd('Runtime.enable'); return; } } catch (e) { } await wait(1500); }
  throw new Error('страница игры не найдена');
}
const until = async (js, ms = 90000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(`return !!(${js})`)) return ((Date.now() - t) / 1000).toFixed(1) + ' с'; await wait(400); } return 'НЕ ДОЖДАЛСЯ'; };
const open = "(function(){var l=document.querySelectorAll('#load');l=l[l.length-1];return l&&!l.classList.contains('on')})()", tap = q => ev(`var L=[].slice.call(document.querySelectorAll(${JSON.stringify(q)})).filter(function(x){return x.getBoundingClientRect().width>2});if(L[0])L[0].click();return L.length`);
const touch = async q => { const r = await ev(`var L=[].slice.call(document.querySelectorAll(${JSON.stringify(q)})).filter(function(x){return x.getBoundingClientRect().width>2});if(!L[0])return null;var r=L[0].getBoundingClientRect(),d=devicePixelRatio;return[(r.left+r.width/2)*d,(r.top+r.height/2)*d,d]`); if (!r) return 0; sh(`adb shell input tap ${Math.round(r[0])} ${Math.round(r[1])}`); await wait(400); return Math.round(r[0]) + ',' + Math.round(r[1]) + ' при плотности ' + r[2]; };
const say = q => ev(`var L=[].slice.call(document.querySelectorAll('#modal button')).filter(function(x){return x.textContent.indexOf(${JSON.stringify(q)})>=0&&x.getBoundingClientRect().width>2});if(L[0])L[0].click();return L.length`);
const top = () => (sh('adb shell dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity)[=:].*?\s(\S+\/\S+)/) || ['', '?'])[1], about = () => ev(`return window.dgAds?window.dgAds.about():'МОСТА НЕТ'`);
const hint = () => ev(`return [].slice.call(document.querySelectorAll('.hint.on')).map(function(e){return e.textContent.trim()}).join(' ')`), view = () => ev(`return ['home','city','dungeon'].filter(function(k){return document.querySelector('#ui-'+k).classList.contains('on')}).join()`);
const ad = () => ev(`return localStorage.getItem('dungeons.ad')`), cover = () => ev(`var l=document.querySelector('#load');return l.classList.contains('on')?l.innerText.replace(/\\s*\\n+\\s*/g,' / '):''`);
// закрыть рекламу так же, как человек: крестик появляется через несколько секунд
async function shut() {
  const t = Date.now(); let how = 'НЕ ЗАКРЫЛАСЬ';
  for (let i = 0; i < 14; i++) {
    await wait(4000); if (!/AdActivity/.test(top())) { how = i ? how : 'закрылась сама'; break; }
    const x = sh('adb exec-out uiautomator dump /dev/tty'), b = x.match(/<node[^>]*(?:content-desc|resource-id)="[^"]*(?:[Cc]lose|[Зз]акрыть|cross|skip)[^"]*"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
    if (b) { const q = b.slice(1).map(Number); sh(`adb shell input tap ${(q[0] + q[2]) >> 1} ${(q[1] + q[3]) >> 1}`); how = `крестик ${q.join(',')}`; } else if (i > 2) { sh('adb shell input keyevent KEYCODE_BACK'); how = 'кнопка «Назад»'; }
    if (i === 1) { const names = [...x.matchAll(/(?:content-desc|resource-id|text)="([^"]+)"/g)].map(m => m[1]).filter(s => s.length < 60); log('что на экране:', [...new Set(names)].slice(0, 14).join(' | ') || 'пусто'); cap('ad_later'); }
    await wait(1200); if (!/AdActivity/.test(top())) break;
  }
  return how + ', через ' + ((Date.now() - t) / 1000).toFixed(1) + ' с';
}
(async () => {
  sh('adb shell wm size 540x1200'); sh('adb shell wm density 210'); sh('adb shell settings put secure immersive_mode_confirmations confirmed'); sh('adb shell settings put global hide_error_dialogs 1'); await wait(3000);
  log('установка:', sh('adb install -r Dungeons-ads.apk').trim().split('\n').pop(), 'файл', fs.statSync('Dungeons-ads.apk').size, 'без рекламы', fs.existsSync('Dungeons-plain.apk') ? fs.statSync('Dungeons-plain.apk').size : '?'); sh('adb logcat -c'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(20000); await attach();
  log('мост:', await about()); await until(`document.querySelectorAll('#clist .cbtn').length&&${open}`);
  await ev(`document.querySelector('#cname').value='Tester';var f=document.querySelector('#cnew');f.requestSubmit?f.requestSubmit():f.querySelector('button[type=submit],button:not([type])').click();return 1`); log('столица:', await until(`document.querySelector('#ui-city').classList.contains('on')&&${open}`)); await wait(3000);
  // два перехода уже были, три этажа пройдены: следующий переход третий
  const arm = async () => { await ev(`localStorage.setItem('dungeons.ad','{"n":2,"f":3,"t":0}');setTimeout(function(){location.reload()},50);return 1`); await wait(9000); log('игра открылась снова:', await until(`(document.querySelector('#ui-city').classList.contains('on')||document.querySelector('#ui-home').classList.contains('on'))&&${open}`), await view()); };
  await arm(); log('реклама скачана:', await until(`window.dgAds.ready()`, 120000), '·', await about());
  const b = await ev(`var r=document.querySelector('#jb').getBoundingClientRect(),d=devicePixelRatio;return[(r.x+r.width/2)*d,(r.y+r.height/2)*d]`), stick = async (dx, dy, ms) => { sh(`adb shell input swipe ${Math.round(b[0])} ${Math.round(b[1])} ${Math.round(b[0] + dx)} ${Math.round(b[1] + dy)} ${ms}`); await wait(300); };
  const toGate = async () => { let h = await hint(), side = 110; for (let i = 0; i < 90 && !/Портал/.test(h); i++) { await stick(side, 0, 420); h = await hint(); if (i === 44) side = -side; } return h; };
  const home = async () => { log('у портала:', await toGate()); await tap('.hint.on'); await wait(1500); return say('Домой'); };
  log('нажали «Домой»:', await home()); await wait(600); cap('cover'); log('экран загрузки:', await cover() || 'ЕГО НЕТ', '· герой пока:', await view(), '· счёт:', await ad());
  let t = Date.now(); while (Date.now() - t < 15000 && !/AdActivity/.test(top())) await wait(300); log('РЕКЛАМА НА ЭКРАНЕ:', /AdActivity/.test(top()) ? 'да, через ' + ((Date.now() - t) / 1000).toFixed(1) + ' с' : 'НЕТ', top()); await wait(2500); cap('ad');
  log('игра под рекламой: спрятана', await ev(`return document.hidden`), '·', await cover(), '·', await about()); log('закрыли:', await shut()); cap('after');
  log('ГЕРОЙ ВО ДВОРЕ:', await until(`document.querySelector('#ui-home').classList.contains('on')&&${open}`)); await wait(3000); cap('home'); log('сейчас:', await view(), '· счёт:', await ad(), '· окон игры создано:', made());
  log('кадров в секунду:', await ev(`return new Promise(function(r){var n=0,t=performance.now();(function f(){n++;var d=performance.now()-t;d<4000?requestAnimationFrame(f):r((n/d*1000).toFixed(1))})()})`)); await wait(5000); log('следующая:', await about());
  // сети нет: скачать нечего, переходы идут сразу
  sh('adb shell svc wifi disable'); sh('adb shell svc data disable'); await wait(4000); sh('adb shell am force-stop com.phb.dungeons'); await wait(1500); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(15000); await attach(); await until(`(document.querySelector('#ui-city').classList.contains('on')||document.querySelector('#ui-home').classList.contains('on'))&&${open}`);
  await arm(); await wait(12000); log('без сети:', await about()); t = Date.now(); const from = await view();
  if (from === 'home') { let h = await hint(); for (let i = 0; i < 60 && !/Портал/.test(h); i++) { await stick(0, i < 30 ? 110 : -110, 420); h = await hint(); } log('у портала двора:', h); await tap('.hint.on'); await wait(300); } else await home(); await wait(500); log('переход без сети:', await until(`!document.querySelector('#ui-${from}').classList.contains('on')&&${open}`, 30000), from, '→', await view(), '· счёт:', await ad()); cap('offline');
  log('ошибки страницы:', errs.length ? [...new Set(errs)].join(' || ') : 'нет'); log('падения:', (L().match(/FATAL EXCEPTION[^\n]*\n[^\n]*\n[^\n]*/g) || ['нет']).slice(0, 2).join(' | ').slice(0, 500));
})().catch(e => { log('СБОЙ', String(e.stack || e).slice(0, 400)); cap('fail'); }).finally(() => { fs.writeFileSync('shots/ads_log.txt', L().split('\n').filter(s => /DungeonsAds|Yandex|AndroidRuntime|FATAL|Capacitor/i.test(s)).map(s => s.slice(0, 260)).slice(0, 260).join('\n')); process.exit(0); });
