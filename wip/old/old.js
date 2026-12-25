// node wip/old/old.js <версия Android> : старые версии Android по-своему читают настройку окна из манифеста.
// Поворот при запуске, размер шрифта, плотность, размер экрана, тема: окно игры должно создаваться один раз
const { execSync } = require('child_process'), fs = require('fs'), tag = process.argv[2] || 'x'; fs.mkdirSync('shots', { recursive: true });
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 40000, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return String((e && ((e.stdout || '') + (e.stderr || ''))) || ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms)), log = (...a) => { const s = `Android API ${tag}: ` + a.join(' '); console.log(s); fs.appendFileSync(`shots/old_${tag}.txt`, s + '\n'); };
const L = () => sh('adb logcat -d -v time'), made = () => (L().match(/Starting BridgeActivity/g) || []).length, cap = n => { try { fs.writeFileSync(`shots/old_${tag}_${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28, timeout: 40000 })); } catch (e) { } };
const NAV = 'com.android.internal.systemui.navbar.';
// сама игра на старом просмотрщике: он либо показывает меню и пускает играть, либо пишет понятный совет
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
const say = q => ev(`var L=[].slice.call(document.querySelectorAll('#modal button')).filter(function(x){return x.textContent.indexOf(${JSON.stringify(q)})>=0&&x.getBoundingClientRect().width>2});if(L[0])L[0].click();return L.length`);
// кнопки, которые вылезли за экран или налезли друг на друга
const lay = () => ev(`var W=innerWidth,H=innerHeight,L=[].slice.call(document.querySelectorAll('button')).filter(function(x){var r=x.getBoundingClientRect(),s=getComputedStyle(x);return r.width>4&&r.height>4&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.1}),o=L.filter(function(x){var r=x.getBoundingClientRect();return r.right>W+3||r.left<-3});return L.length+' кнопок, за краем '+o.length+(o.length?': '+o.slice(0,4).map(function(x){return x.textContent.trim().slice(0,16)}).join(' | '):'')`);
async function play() {
  await attach(); log('просмотрщик:', (await ev('return navigator.userAgent')).match(/Chrome\/[\d.]+/)[0], '· экран', await ev('return innerWidth+"x"+innerHeight'));
  const adv = await ev(`return document.body.innerText.replace(/\\s+/g,' ').slice(0,400)`);
  if (!await ev(`return document.querySelectorAll('#clist .cbtn').length`)) { log('игра не открылась и пишет:', adv); cap('advice'); return; }
  cap('1_hero'); log('создание героя:', await lay()); await ev(`document.querySelector('#cname').value='Tester';var f=document.querySelector('#cnew');f.requestSubmit?f.requestSubmit():f.querySelector('button[type=submit],button:not([type])').click();return 1`);
  log('столица:', await until(`document.querySelector('#ui-city').classList.contains('on')&&${open}`)); await wait(4000); cap('2_city'); log('столица,', await lay());
  const map = async (n, q) => { await tap(q); await wait(3000); cap('map_' + n); const say = () => ev(`var m=document.querySelector('#bigmap');return m&&m.classList.contains('on')?'открыта, строк в списке '+m.querySelectorAll('.bml [data-r]').length:'ЗАКРЫТА'`); log('карта,', n + ':', await say()); await tap('#bigmap [data-z="1.6"]'); await wait(1500); cap('map_' + n + '_in'); sh('adb shell input keyevent KEYCODE_BACK'); await wait(1200); log('карта после «Назад»:', await say()); }; await map('city', '#cmap');
  await tap('#mtog'); await wait(1200); cap('3_menu'); await tap('#mbag'); await wait(1500); cap('4_bag'); log('сумка,', await lay()); sh('adb shell input keyevent KEYCODE_BACK'); await wait(1200);
  await tap('#mtog'); await wait(1000); await tap('#mjour,[data-w="jour"]'); await wait(1500); cap('5_window'); sh('adb shell input keyevent KEYCODE_BACK'); await wait(1200);
  // к порталу столицы и в подземелье
  const b = await ev(`var e=document.querySelector('#jb');if(!e)return null;var r=e.getBoundingClientRect(),d=devicePixelRatio;return[(r.x+r.width/2)*d,(r.y+r.height/2)*d]`) || [200, 420];
  const hint = () => ev(`return [].slice.call(document.querySelectorAll('.hint.on')).map(function(e){return e.textContent.trim()}).join(' ')`); let h = ''; for (let i = 0; i < 9 && !/Портал/.test(h); i++) { sh(`adb shell input swipe ${Math.round(b[0])} ${Math.round(b[1])} ${Math.round(b[0] + 110)} ${Math.round(b[1])} 900`); await wait(700); h = await hint(); }
  log('подсказка:', h); await tap('.hint.on'); await wait(1500); cap('6_portal'); await say('подземелья'); await wait(1500); cap('6_gate'); const t0 = Date.now(); await say('Войти на'); await wait(1500); for (let i = 0; i < 4 && !await ev(`return document.querySelector('#ui-dungeon').classList.contains('on')`); i++) { await say('Войти'); await wait(1500); }
  log('подземелье:', await until(`document.querySelector('#ui-dungeon').classList.contains('on')&&${open}`)); log('этаж открылся через', ((Date.now() - t0) / 1000).toFixed(1), 'с'); await wait(4000); cap('7_dungeon'); log('подземелье,', await lay()); await map('dungeon', '#gmap');
  log('кадров в секунду:', await ev(`return new Promise(function(r){var n=0,t=performance.now();(function f(){n++;var d=performance.now()-t;d<4000?requestAnimationFrame(f):r((n/d*1000).toFixed(1))})()})`)); log('ошибки страницы:', errs.length ? [...new Set(errs)].join(' || ') : 'нет');
}
(async () => {
  sh('adb shell wm size 540x1200'); sh('adb shell wm density 210'); sh('adb shell settings put secure immersive_mode_confirmations confirmed'); sh('adb shell settings put global hide_error_dialogs 1'); await wait(3000);
  log('установка:', sh('adb install -r Dungeons-android.apk').trim().split('\n').pop()); log('в телефоне:', (sh('adb shell dumpsys package com.phb.dungeons').match(/version(Code|Name)=\S+/g) || []).join(' '), 'файл', fs.statSync('Dungeons-android.apk').size); sh('adb logcat -c'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(20000);
  log('браузер:', (L().match(/Loaded version=\S+/) || ['?'])[0], '· окон при запуске:', made()); cap('start');
  let bad = made() !== 1 ? 1 : 0;
  for (const [n, c] of [['крупный шрифт', 'adb shell settings put system font_scale 1.3'], ['обычный шрифт', 'adb shell settings put system font_scale 1.0'], ['плотность экрана', 'adb shell wm density 240'], ['прежняя плотность', 'adb shell wm density 210'], ['размер экрана', 'adb shell wm size 600x1200'], ['прежний размер', 'adb shell wm size 540x1200'], ['ночной режим', 'adb shell cmd uimode night yes'], ['дневной режим', 'adb shell cmd uimode night no'], ['полоса кнопками', `adb shell cmd overlay enable-exclusive --category ${NAV}threebutton`], ['полоса жестами', `adb shell cmd overlay enable-exclusive --category ${NAV}gestural`]]) { const m = made(), pid = sh('adb shell pidof com.phb.dungeons').trim(), say = sh(c).trim().split('\n')[0].slice(0, 80); await wait(4500); const d = made() - m, same = sh('adb shell pidof com.phb.dungeons').trim() === pid; if (d || !same) bad++; log(`${n}: ${d || !same ? 'СБОЙ' : 'ок'}, окно создано заново ${d} раз${same ? '' : ', программа другая'}${say ? ' · ' + say : ''}`); }
  await wait(3000); cap('end'); log(bad ? 'СБОЕВ ' + bad : 'окно создано один раз');
  try { await play(); } catch (e) { log('СБОЙ игры', String(e.stack || e).slice(0, 300)); cap('fail'); }
  fs.writeFileSync(`shots/old_${tag}_log.txt`, L().split('\n').filter(s => /Capacitor|chromium|AndroidRuntime|FATAL|cr_/i.test(s)).map(s => s.slice(0, 260)).slice(0, 200).join('\n'));
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 300))).finally(() => process.exit(0));
// проверка второй сборки версии 47
