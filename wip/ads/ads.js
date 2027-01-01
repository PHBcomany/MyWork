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
// что стоит на экране рекламы: дерево видов берём у самой системы, видео ей не мешает
const SCR = { w: 1200, h: 540 };
function tree() {
  const t = sh('adb shell dumpsys activity top'), i = t.indexOf('ACTIVITY com.phb.dungeons/com.yandex'); if (i < 0) return [];
  const j = t.indexOf('\n  ACTIVITY ', i + 10), s = t.slice(i, j < 0 ? t.length : j), k = s.indexOf('View Hierarchy:'); if (k < 0) return [];
  const st = [], out = [];
  for (const line of s.slice(k).split('\n').slice(1)) {
    const m = line.match(/^(\s*)([\w.$@]+)[[{]/); if (!m) continue;
    const d = m[1].length; while (st.length && st[st.length - 1].d >= d) st.pop();
    const p = st[st.length - 1] || { x: 0, y: 0, v: true }, q = line.match(/\{(\w+) (\S+) (\S+) (-?\d+),(-?\d+)-(-?\d+),(-?\d+)(.*)\}/);
    const o = q ? { d, x: p.x + +q[4], y: p.y + +q[5], v: p.v && q[2][0] === 'V' } : { d, x: p.x, y: p.y, v: p.v }; st.push(o);
    if (q && o.v) out.push({ c: m[2].split('.').pop(), tap: q[2][6] === 'C', x: o.x, y: o.y, w: q[6] - q[4], h: q[7] - q[5], id: (q[8].match(/:id\/([^\s}]+)/) || [])[1] || '' });
  }
  return out;
}
const anim = v => { for (const k of ['window_animation_scale', 'transition_animation_scale', 'animator_duration_scale']) sh(`adb shell settings put global ${k} ${v}`); };
const btns = () => tree().filter(v => v.tap && v.w > 8 && v.h > 8 && v.w < SCR.w * .6), name = v => `${v.id || v.c} ${v.w}×${v.h} в ${v.x},${v.y}`;
const exit = v => v.c === 't91' && v.w < SCR.w * .1, onTop = () => /AdActivity/.test(top());
// смотрим рекламу, ничего не нажимая: снимки и кнопки, какие появляются и пропадают
async function watch(tag, sec) {
  const t = Date.now(); let was = '', n = 0; while (Date.now() - t < sec * 1000 && onTop()) { cap(`${tag}${String(++n).padStart(2, '0')}`); const now = btns().map(name).join(' | '), at = ((Date.now() - t) / 1000).toFixed(0); if (now !== was) log(`  ${tag} ${n}, ${at} с: кнопки:`, now || 'нет'); was = now; await wait(2500); }
  log(`  ${tag}: смотрели`, ((Date.now() - t) / 1000).toFixed(0), 'с, реклама', onTop() ? 'ещё на экране' : 'ушла сама');
}
// закрываем так же, как человек: стрелка пропуска у правого края ролика, потом такая же на второй странице, на третьей крестик. В библиотеке 8.6.0 это вид t91.
// Через 6 секунд стрелка на ролике прячется, касание экрана её возвращает. Пока стрелки ещё не было, касание считается нажатием на рекламу
async function shut(tag, max = 120) {
  const t = Date.now(), how = [], sec = () => ((Date.now() - t) / 1000).toFixed(0); let free = t + 2000; while (Date.now() - t < max * 1000) {
    if (!onTop()) return (how.join(', потом ') || 'закрылась сама') + ', через ' + ((Date.now() - t) / 1000).toFixed(1) + ' с';
    const b = btns().filter(exit)[0]; if (b) { cap(`${tag}x${how.length + 1}`); sh(`adb shell input tap ${b.x + (b.w >> 1)} ${b.y + (b.h >> 1)}`); how.push(name(b) + ' на ' + sec() + '-й секунде'); free = Date.now(); await wait(900); }
    else if (Date.now() - free > 6000) { sh(`adb shell input tap ${Math.round(SCR.w * .12)} ${Math.round(SCR.h * .6)}`); how.push('пустое место на ' + sec() + '-й секунде'); free = Date.now(); await wait(300); } else await wait(400);
  }
  cap(`${tag}stuck`); return 'НЕ ЗАКРЫЛАСЬ за ' + max + ' с, нажимали: ' + (how.join(', ') || 'ничего');
}
(async () => {
  sh('adb shell wm size 540x1200'); sh('adb shell wm density 210'); anim(1); sh('adb shell settings put secure immersive_mode_confirmations confirmed'); sh('adb shell settings put global hide_error_dialogs 1'); await wait(3000);
  log('установка:', sh('adb install -r Dungeons-ads.apk').trim().split('\n').pop(), 'файл', fs.statSync('Dungeons-ads.apk').size, 'без рекламы', fs.existsSync('Dungeons-plain.apk') ? fs.statSync('Dungeons-plain.apk').size : '?'); sh('adb logcat -c'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(20000); await attach();
  log('мост:', await about()); await until(`document.querySelectorAll('#clist .cbtn').length&&${open}`);
  await ev(`document.querySelector('#cname').value='Tester';var f=document.querySelector('#cnew');f.requestSubmit?f.requestSubmit():f.querySelector('button[type=submit],button:not([type])').click();return 1`); log('столица:', await until(`document.querySelector('#ui-city').classList.contains('on')&&${open}`)); await wait(3000);
  // два перехода уже были, три этажа пройдены: следующий переход третий
  const arm = async () => { await ev(`localStorage.setItem('dungeons.ad','{"n":2,"f":3,"t":0}');setTimeout(function(){location.reload()},50);return 1`); await wait(9000); log('игра открылась снова:', await until(`(document.querySelector('#ui-city').classList.contains('on')||document.querySelector('#ui-home').classList.contains('on'))&&${open}`), await view()); };
  await arm(); log('реклама скачана:', await until(`window.dgAds.ready()`, 120000), '·', await about());
  const b = await ev(`var r=document.querySelector('#jb').getBoundingClientRect(),d=devicePixelRatio;return[(r.x+r.width/2)*d,(r.y+r.height/2)*d]`), stick = async (dx, dy, ms) => { sh(`adb shell input swipe ${Math.round(b[0])} ${Math.round(b[1])} ${Math.round(b[0] + dx)} ${Math.round(b[1] + dy)} ${ms}`); await wait(300); };
  const toGate = async () => { let h = await hint(), side = 110; for (let i = 0; i < 90 && !/Портал/.test(h); i++) { await stick(side, 0, 420); h = await hint(); if (i === 44) side = -side; } return h; };
  const home = async () => { log('у портала:', await toGate()); await tap('.hint.on'); await wait(1500); return say('Домой'); };
  const leave = async () => { const from = await view(); if (from !== 'home') { await home(); return from; } let h = await hint(); for (let i = 0; i < 60 && !/Портал/.test(h); i++) { await stick(0, i < 30 ? 110 : -110, 420); h = await hint(); } log('у портала двора:', h); await tap('.hint.on'); await wait(300); return from; };
  log('нажали «Домой»:', await home()); await wait(600); cap('cover'); log('экран загрузки:', await cover() || 'ЕГО НЕТ', '· герой пока:', await view(), '· счёт:', await ad());
  let t = Date.now(); while (Date.now() - t < 15000 && !/AdActivity/.test(top())) await wait(300); log('РЕКЛАМА НА ЭКРАНЕ:', /AdActivity/.test(top()) ? 'да, через ' + ((Date.now() - t) / 1000).toFixed(1) + ' с' : 'НЕТ', top()); await wait(2500); cap('ad');
  log('игра под рекламой: спрятана', await ev(`return document.hidden`), '·', await cover(), '·', await about()); await watch('w', 14); if (onTop()) { sh('adb shell input keyevent KEYCODE_BACK'); await wait(2000); log('кнопка «Назад»:', onTop() ? 'реклама осталась' : 'реклама закрылась'); } log('закрыли:', await shut('w', 90)); cap('after');
  log('ГЕРОЙ ВО ДВОРЕ:', await until(`document.querySelector('#ui-home').classList.contains('on')&&${open}`)); await wait(3000); cap('home'); log('сейчас:', await view(), '· счёт:', await ad(), '· окон игры создано:', made());
  log('кадров в секунду:', await ev(`return new Promise(function(r){var n=0,t=performance.now();(function f(){n++;var d=performance.now()-t;d<4000?requestAnimationFrame(f):r((n/d*1000).toFixed(1))})()})`)); await wait(5000); log('следующая:', await about());
  // ещё показы напрямую: человек спешит и закрывает сразу; потом обычный размер экрана телефона
  const PARTS = process.env.PARTS || '', on = k => !PARTS || PARTS.split(',').includes(k);
  const again = async tag => { await ev(`window.dgAds.load()`); log(`показ ${tag}: скачана`, await until(`window.dgAds.ready()`, 60000)); await ev(`window.dgAds.show()`); const t = Date.now(); while (Date.now() - t < 15000 && !onTop()) await wait(300); log(`показ ${tag}:`, onTop() ? 'на экране' : 'НЕТ', top()); };
  const back = async () => { await wait(2500); log('игра снова на экране:', /MainActivity/.test(top()), await view(), '· на экране по словам моста:', await ev(`return window.dgAds.showing()`)); };
  if (on('q')) { await again('q'); log('закрыли сразу:', await shut('q', 90)); await back(); }
  if (on('f')) {
  sh('adb shell wm size reset'); sh('adb shell wm density reset'); await wait(6000); { const m = [...sh('adb shell wm size').matchAll(/(\d+)x(\d+)/g)].pop(); if (m) { SCR.w = Math.max(+m[1], +m[2]); SCR.h = Math.min(+m[1], +m[2]); } } log('экран телефона:', SCR.w + '×' + SCR.h);
  await again('f'); await watch('f', 9); log('закрыли на обычном экране:', await shut('f', 90)); await back();
  sh('adb shell wm size 540x1200'); sh('adb shell wm density 210'); await wait(5000); SCR.w = 1200; SCR.h = 540;
  }
  // никто не трогает: окно закрывается само
  if (on('s')) { await again('s'); t = Date.now(); let st = 0; while (Date.now() - t < 130000 && onTop()) { await wait(1500); if (Date.now() - t > st) { st += 15000; log(`  s ${((Date.now() - t) / 1000).toFixed(0)} с: часы телефона ${sh('adb shell cat /proc/uptime').split(' ')[0]}, экран ${(sh('adb shell dumpsys power').match(/mWakefulness=\S+/) || ['?'])[0]}, ${await about()}`); } } cap('s_end'); log('рекламу никто не трогал:', onTop() ? 'ОСТАЛАСЬ' : 'закрылась сама через ' + ((Date.now() - t) / 1000).toFixed(0) + ' с'); await back(); }
  // анимации телефона выключены: реклама закрывается так же
  if (on('z')) { anim(0); await wait(700); await again('z'); log('закрыли без анимаций:', await shut('z', 90)); await back(); anim(1); await wait(600); }
  // случайно нажали на саму рекламу: открылся браузер, человек возвращается кнопкой «Назад» или значком игры
  if (on('c')) { await arm(); log('реклама скачана:', await until(`window.dgAds.ready()`, 120000)); const was = await leave(); t = Date.now(); while (Date.now() - t < 15000 && !onTop()) await wait(300); log('показ c:', onTop() ? 'на экране' : 'НЕТ', top()); await wait(1800);
  sh(`adb shell input tap ${Math.round(SCR.w * .35)} ${Math.round(SCR.h * .5)}`); await wait(5000); cap('c1'); log('нажали на рекламу, сверху:', top()); for (let i = 0; i < 3 && !/phb/.test(top()); i++) { sh('adb shell input keyevent KEYCODE_BACK'); await wait(2500); }
  if (!/phb/.test(top())) { log('кнопкой «Назад» не вернулись, нажимаем значок игры'); sh('adb shell monkey -p com.phb.dungeons -c android.intent.category.LAUNCHER 1'); await wait(3000); } log('вернулись, сверху:', top()); cap('c2'); if (onTop()) log('закрыли после браузера:', await shut('c', 90));
  log('ПОСЛЕ НАЖАТИЯ НА РЕКЛАМУ игра идёт дальше:', await until(`!document.querySelector('#ui-${was}').classList.contains('on')&&${open}`, 30000), was, '→', await view(), '· на экране по словам моста:', await ev(`return window.dgAds.showing()`), '· счёт:', await ad()); await wait(1500); cap('c3'); }
  // сети нет: скачать нечего, переходы идут сразу
  if (!on('n')) throw new Error('части закончились');
  for (const k of ['wifi', 'data']) { if (/Exception|denied|Neither/i.test(sh(`adb shell svc ${k} disable 2>&1`))) sh(`adb shell su 0 svc ${k} disable`); } await wait(4000); log('сеть выключена:', /100% packet loss|unreachable|unknown host/i.test(sh('adb shell ping -c 1 -W 2 8.8.8.8 2>&1')) ? 'да' : 'НЕТ'); sh('adb shell am force-stop com.phb.dungeons'); await wait(1500); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(15000); await attach(); await until(`(document.querySelector('#ui-city').classList.contains('on')||document.querySelector('#ui-home').classList.contains('on'))&&${open}`);
  await arm(); await wait(12000); log('без сети:', await about()); const from = await leave(); await wait(500); log('переход без сети:', await until(`!document.querySelector('#ui-${from}').classList.contains('on')&&${open}`, 30000), from, '→', await view(), '· счёт:', await ad()); cap('offline');
  log('ошибки страницы:', errs.length ? [...new Set(errs)].join(' || ') : 'нет'); log('падения:', (L().match(/FATAL EXCEPTION[^\n]*\n[^\n]*\n[^\n]*/g) || ['нет']).slice(0, 2).join(' | ').slice(0, 500));
})().catch(e => { if (/части закончились/.test(String(e))) return log('ошибки страницы:', errs.length ? [...new Set(errs)].join(' || ') : 'нет'); log('СБОЙ', String(e.stack || e).slice(0, 400)); cap('fail'); }).finally(() => { fs.writeFileSync('shots/ads_log.txt', L().split('\n').filter(s => /DungeonsAds|Yandex|FATAL|E\/AndroidRuntime|Capacitor/i.test(s)).map(s => s.slice(0, 260)).slice(0, 260).join('\n')); fs.writeFileSync('shots/ads_events.txt', L().split('\n').filter(s => /DungeonsAds|FATAL/.test(s)).map(s => s.slice(0, 200)).join('\n')); process.exit(0); });
