// сценарий на эмуляторе: касания через adb, состояние страницы через отладку WebView
const { execSync } = require('child_process');
const fs = require('fs');
const sh = (c, o) => execSync(c, Object.assign({ encoding: 'utf8', maxBuffer: 1 << 28 }, o));
const wait = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0, wait4 = new Map(), errs = [], t0 = Date.now();
const log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', ...a);
async function attach() {
  for (let i = 0; i < 40; i++) {
    try {
      const pid = sh('adb shell pidof com.phb.dungeons').trim();
      sh(`adb forward tcp:9222 localabstract:webview_devtools_remote_${pid}`);
      const l = await (await fetch('http://127.0.0.1:9222/json')).json(), p = l.find(x => x.type === 'page');
      if (p) {
        ws = new WebSocket(p.webSocketDebuggerUrl);
        await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
        ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const f = wait4.get(m.id); wait4.delete(m.id); f && f(m); return; }
          if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errs.push('ошибка: ' + ((d.exception && d.exception.description) || d.text).slice(0, 400)); }
          if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) errs.push(m.params.type + ': ' + m.params.args.map(a => a.value || a.description || '').join(' ').slice(0, 300)); };
        await cmd('Runtime.enable'); return true;
      }
    } catch (e) { }
    await wait(1500);
  }
  throw new Error('страница игры не найдена');
}
const cmd = (method, params) => new Promise((r, j) => { const n = ++id; const t = setTimeout(() => { wait4.delete(n); j(new Error('нет ответа: ' + method)); }, 60000); wait4.set(n, m => { clearTimeout(t); r(m); }); ws.send(JSON.stringify({ id: n, method, params: params || {} })); });
const ev = async js => { const m = await cmd('Runtime.evaluate', { expression: `(()=>{${js}})()`, returnByValue: true, awaitPromise: true }); if (m.result.exceptionDetails) throw new Error('js: ' + JSON.stringify(m.result.exceptionDetails).slice(0, 300)); return m.result.result.value; };
let nshot = 0;
const shot = name => { const f = `shots/${String(++nshot).padStart(2, '0')}_${name}.png`; fs.writeFileSync(f, execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 })); log('снимок', f, Math.round(fs.statSync(f).size / 1024) + ' КБ'); };
const box = sel => ev(`const e=[...document.querySelectorAll(${JSON.stringify(sel)})].find(x=>{const r=x.getBoundingClientRect(),s=getComputedStyle(x);return r.width>2&&r.height>2&&s.visibility!=='hidden'&&s.display!=='none'});if(!e)return null;const r=e.getBoundingClientRect(),d=devicePixelRatio;return{x:(r.x+r.width/2)*d,y:(r.y+r.height/2)*d,t:e.textContent.trim().slice(0,60)}`);
const tap = async sel => { const b = await box(sel); if (!b) { log('НЕТ КНОПКИ', sel); return false; } sh(`adb shell input tap ${Math.round(b.x)} ${Math.round(b.y)}`); log('касание', sel, b.t); await wait(900); return true; };
const tapText = async (sel, txt) => { const b = await ev(`const e=[...document.querySelectorAll(${JSON.stringify(sel)})].find(x=>x.textContent.includes(${JSON.stringify(txt)})&&x.getBoundingClientRect().width>2);if(!e)return null;const r=e.getBoundingClientRect(),d=devicePixelRatio;return{x:(r.x+r.width/2)*d,y:(r.y+r.height/2)*d}`); if (!b) { log('НЕТ КНОПКИ', txt); return false; } sh(`adb shell input tap ${Math.round(b.x)} ${Math.round(b.y)}`); log('касание', txt); await wait(900); return true; };
const back = async () => { sh('adb shell input keyevent KEYCODE_BACK'); log('назад'); await wait(900); };
const on = q => ev(`const e=document.querySelector(${JSON.stringify(q)});return !!e&&e.classList.contains('on')`);
const fps = (s = 5) => ev(`return new Promise(r=>{let n=0;const t=performance.now();(function f(){n++;const d=performance.now()-t;d<${s * 1000}?requestAnimationFrame(f):r((n/d*1000).toFixed(1))})()})`);
const stick = async (dx, dy, ms) => { const b = await box('#jb') || { x: 200, y: 560 }; sh(`adb shell input swipe ${Math.round(b.x)} ${Math.round(b.y)} ${Math.round(b.x + dx)} ${Math.round(b.y + dy)} ${ms}`); await wait(300); };
// экран загрузки ушёл: новое место видно
const ready = async (ms = 90000) => { const t = Date.now(); while (Date.now() - t < ms && !await ev(`const l=[...document.querySelectorAll('#load')].pop();return !!l&&!l.classList.contains('on')`)) await wait(200); return ((Date.now() - t) / 1000).toFixed(1); };
const tabs = async w => log('окно о другой вкладке,', w + ':', await ev(`return /другой вкладке/.test(document.querySelector('#modal').innerText)`) ? 'ЕСТЬ' : 'нет');
// большая карта и украшения: что видно на экране и что записано в сохранении
const mapSay = () => ev(`const m=document.querySelector('#bigmap');return m&&m.classList.contains('on')?'открыта · '+m.querySelector('.bms').innerText.replace(/\\s*\\n+\\s*/g,' / ').slice(0,160):'ЗАКРЫТА'`), decSay = () => ev(`const a=JSON.parse(localStorage.getItem('dungeons.v2')||'{}').acc||{};return 'печатей '+a.seals+', стоит: '+((a.dec||[]).map(d=>d[0]+' '+d[1]+':'+d[2]).join(', ')||'ничего')`);
const top = () => sh('adb shell dumpsys activity activities | grep -m1 -E "mResumedActivity|topResumedActivity" || true').trim();
(async () => {
  await attach(); log('первый экран открылся через', await ready(), 'с'); await wait(2500); await tabs('при запуске');
  log('страница', JSON.stringify(await ev(`const c=document.createElement('canvas').getContext('webgl2');return{w:innerWidth,h:innerHeight,d:devicePixelRatio,ua:navigator.userAgent,gl:c&&c.getParameter(c.VERSION),touch:document.body.classList.contains('touch'),has:CSS.supports('selector(:has(*))')}`)));
  shot('start');
  await ev(`const f=window.dgKb;if(f)window.dgKb=k=>{window.__k=k;f(k)};return 1`); const see = () => ev(`const r=document.querySelector('#cname').getBoundingClientRect(),k=window.__k||0,H=innerHeight*(1-k);return (k>0&&r.top>=0&&r.bottom<=H+1?'ВИДНО':'НЕ ВИДНО')+', клавиатура закрыла '+Math.round(k*100)+'% экрана, поле '+Math.round(r.top)+'..'+Math.round(r.bottom)+', граница '+Math.round(H)+', размер страницы '+innerWidth+'x'+innerHeight`);
  await tap('#cname'); await wait(3500); log('поле имени:', await see()); shot('keyboard'); sh('adb shell input text Tester'); await wait(1200); shot('typed'); await back(); await wait(1200); log('клавиатура убрана, сдвиг страницы:', await ev(`return document.body.style.transform||'нет'`));
  log('имя', await ev(`return document.querySelector('#cname').value`)); shot('after_back'); await tabs('перед созданием');
  // кнопку рядом с полем нажимают, не закрывая клавиатуру
  await tap('#cname'); await wait(3000); log('поле имени снова:', await see()); await tapText('#cnew button', 'Создать'); { const t = Date.now(); while (Date.now() - t < 60000 && !await on('#ui-city')) await wait(300); await ready(); log('столица открылась через', ((Date.now() - t) / 1000).toFixed(1), 'с'); } shot('city_first'); await wait(5000); shot('city');
  log('кадров в секунду, столица', await fps());
  await back(); shot('back_toast'); log('подсказка', await ev(`return document.querySelector('#toast')?document.querySelector('#toast').textContent:''`)); await wait(3500);
  for (let i = 1; i < 4; i++) { await tap('#mtog'); await wait(1500); if (await box('#mbag')) break; log('меню не открылось, попытка', i); }
  shot('menu'); log('меню:', await ev(`var H=innerHeight,W=innerWidth,L=[].slice.call(document.querySelectorAll('#micro button')).filter(function(e){return getComputedStyle(e).display!=='none'}),o=L.filter(function(e){var r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.bottom>H||r.right>W||r.left<0||r.top<0||!h||!e.contains(h)});return L.length+' кнопок, не видно или не нажать: '+(o.length?o.map(function(e){return e.getAttribute('data-l')||e.title}).join(', '):'нет')`)); await tap('#mset'); await wait(1500); shot('settings'); log('графика:', await ev(`var e=document.querySelectorAll('#modal .mbody p');return [].slice.call(document.querySelectorAll('#modal [data-sk="gfx"]')).map(function(b){return b.textContent+(b.classList.contains('ghost')?'':'*')}).join(' ')+' · '+(e.length?e[e.length-1].innerText.replace(/\\s*\\n+\\s*/g,' / '):'')`)); await back(); await wait(700); await tap('#mtog'); await wait(1200); await tap('#mbag'); await wait(1500); log('окно героя открыто', await on('#inv')); shot('window');
  // вещь тянут пальцем в сумку и обратно, потом быстрые касания со сдвигом: иконка не застревает
  { const say = () => ev(`return 'надето '+document.querySelectorAll('.hsl .cell[data-src="eq"]').length+', в сумке '+document.querySelectorAll('.hside .cell[data-src="inv"]').length+', лишних иконок '+document.querySelectorAll('.dragg').length`), xy = b => Math.round(b.x) + ' ' + Math.round(b.y);
    const dragA = async (a, b, ms) => { const A = await box(a), B = await box(b); if (!A || !B) { log('сумка: НЕТ КЛЕТКИ', A ? b : a); return; } sh(`adb shell input swipe ${xy(A)} ${xy(B)} ${ms}`); await wait(1200); };
    const k = await ev(`const e=document.querySelector('.hsl .cell[data-src="eq"]');return e&&e.dataset.i`); log('сумка:', await say()); await dragA('.hsl .cell[data-src="eq"]', '.hside .det', 900); log('сумка, после снятия:', await say()); shot('drag_off');
    await dragA('.hside .cell[data-src="inv"]', '.hsl .cell.empty[data-di="' + k + '"]', 900); log('сумка, надели обратно:', await say());
    const q = await box('.hsl .cell[data-src="eq"]'); if (q) sh(`adb shell "for i in 1 2 3 4 5 6 7 8; do input swipe ${xy(q)} ${Math.round(q.x) + 24} ${Math.round(q.y) + 18} 60; done"`); await wait(900); log('сумка, после быстрых касаний:', await say()); }
  await tapText('.tabs button', 'Приёмы'); await wait(2500); shot('moves1'); await tapText('.mvr', 'Удар в прыжке'); await wait(900); shot('moves2'); await back(); log('окно после «Назад»', await on('#inv'));
  const hint = () => ev(`return [...document.querySelectorAll('.hint.on')].map(e=>e.textContent.trim()).filter(Boolean).join(' | ')`);
  // короткие шаги: на быстрой машине герой не проскочит портал, на медленной дойдёт до него позже. Не нашёл: идём обратно
  // арена: распорядитель стоит сразу за порталом. Бой 2 на 2 настоящими касаниями, потом «Сдаться» и назад в столицу
  let side = 130; try { let a = ''; for (let i = 0; i < 90 && !/Арена: /.test(a || ''); i++) { await stick(i < 45 ? 130 : -130, 0, 420); await wait(300); a = await hint(); } log('у арены:', a || 'никого');
    if (/Арена: /.test(a)) { const mod = () => ev(`const e=document.querySelector('#modal.on');return e?e.innerText.replace(/\\s*\\n+\\s*/g,' / ').slice(0,220):''`), inA = () => ev(`const e=document.querySelector('#ant');return e&&e.getBoundingClientRect().width>2?e.innerText.replace(/\\s*\\n+\\s*/g,' / ')+' · бойцов на панелях '+document.querySelectorAll('#anl>*,#anr>*').length:''`), over = async () => /Победа|Поражение|Ничья/.test(await mod());
      await tap('.hint.on'); await wait(1800); log('окно арены:', await mod() || 'НЕ ОТКРЫЛОСЬ'); shot('arena_win'); await tap('#modal [data-an="2"]'); await tapText('#modal .mbtn button', 'В бой'); const t = Date.now(); while (Date.now() - t < 90000 && !await inA()) await wait(300); await ready(); log('арена открылась через', ((Date.now() - t) / 1000).toFixed(1), 'с'); await wait(5500);
      log('бой:', await inA()); shot('arena_fight1'); log('кадров в секунду, арена 2 на 2', await fps(4)); await stick(130, 0, 1500); { const b = await box('.mb.atk'); if (b) sh(`adb shell "input swipe ${Math.round(b.x)} ${Math.round(b.y)} ${Math.round(b.x)} ${Math.round(b.y)} 6000 > /dev/null 2>&1 &"`); } await wait(2500); shot('arena_fight2'); await wait(4500);
      for (const i of [0, 1, 3]) { if (await over()) break; await tap(`.mb.sk[data-k="${i}"]`); await wait(700); } log('бой идёт:', await inA()); if (!await over()) { await tap('#anq'); await wait(1500); await tapText('#modal button', 'Сдаться'); } { const t = Date.now(); while (Date.now() - t < 40000 && !await over()) await wait(400); } await wait(1500); log('итог:', await mod() || 'НЕТ ТАБЛИЦЫ'); shot('arena_end');
      await tapText('#modal button', 'столиц'); { const t = Date.now(); while (Date.now() - t < 60000 && !await on('#ui-city')) await wait(300); } await ready(); await wait(2500); log('после боя в столице:', await on('#ui-city')); } } catch (e) { log('АРЕНА НЕ ПРОВЕРЕНА', String(e.stack || e).slice(0, 300)); }
  // после арены герой стоит у самого портала: сначала смотрим подсказку, потом идём
  let h = await hint(); if (/Портал/.test(h)) log('подсказка действия:', h, '· сразу'); for (let i = 0; i < 90 && !/Портал/.test(h || ''); i++) { await stick(side, 0, 420); await wait(300); const q = await hint(); if (q !== h) log('подсказка действия:', q || 'нет', '· шаг', i + 1); h = q; if (i === 44) side = -side; }
  shot('portal'); await tap('.hint.on'); await wait(1800); log('окно портала:', await ev(`return document.querySelector('#modal').innerText.replace(/\\n+/g,' / ').slice(0,200)`)); await tapText('#modal button', 'подземелья'); await wait(1500); await tapText('#modal button', 'Войти на'); { const t = Date.now(); while (Date.now() - t < 60000 && !await on('#ui-dungeon')) { await wait(400); if (Date.now() - t > 6000 && await on('#modal')) await tapText('#modal button', 'Войти'); } await ready(); log('подземелье открылось через', ((Date.now() - t) / 1000).toFixed(1), 'с'); } shot('dungeon_first');
  await wait(5000); shot('dungeon'); log('кадров в секунду, подземелье', await fps());
  await tap('#gmap'); await wait(2500); shot('map_dungeon'); log('карта этажа:', await mapSay()); await tap('#bigmap [data-z="1.6"]'); await wait(1500); shot('map_dungeon_in'); await back(); log('карта после «Назад»:', await mapSay());
  // бой: удар держим пальцем, снимок посередине; потом способности, прыжок с ударом и рывок
  const holdA = async (sel, ms) => { const b = await box(sel); if (!b) { log('НЕТ КНОПКИ', sel); return; } sh(`adb shell "input swipe ${Math.round(b.x)} ${Math.round(b.y)} ${Math.round(b.x)} ${Math.round(b.y)} ${ms} > /dev/null 2>&1 &"`); };
  for (let i = 0; i < 3; i++) await stick([130, 0, -130][i], [0, -130, 0][i], 1500);
  await holdA('.mb.atk', 9000); await wait(2500); shot('fight1'); await wait(1500); shot('fight2'); log('кадров в секунду, удары', await fps(3)); await wait(3500);
  for (let i = 0; i < 5; i++) { await tap(`.mb.sk[data-k="${i}"]`); if (i % 2 === 0) shot('skill' + (i + 1)); await wait(1200); }
  await tap('.mb.ut[data-x="j"]'); shot('jump'); await tap('.mb.ut[data-x="d"]'); await wait(800); log('герой', await ev(`return [document.querySelector('#floor').textContent,(document.querySelector('#ui-dungeon').innerText.match(/побеждено в походе: \\d+/)||[''])[0]].join(' · ')`)); shot('after_fight');
  sh('adb shell input keyevent KEYCODE_HOME'); await wait(2500); log('свёрнуто', top()); sh('adb shell am start -n com.phb.dungeons/.MainActivity'); await wait(3500); shot('resumed');
  await back(); await wait(300); await back(); await wait(1500); log('после двух «Назад»', top());
  // герой после обновления, а потом и после пропажи памяти страницы: тогда он возвращается из файла
  const again = async (what, before) => { sh('adb shell am force-stop com.phb.dungeons'); await wait(1500); if (before) await before(); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(4000); await attach(); await ready(); await wait(3000); await tabs(what);
    log('герой на месте,', what + ':', await ev(`return Object.keys(localStorage).map(k=>k+':'+localStorage.getItem(k).length).join(', ')+' имя: '+(document.body.innerText.includes('Tester')?'есть':'НЕТ')`)); };
  const files = () => sh('adb shell run-as com.phb.dungeons ls -la files | grep dungeons || true').trim().replace(/\n/g, ' ; ');
  log('вторая копия, файлы:', files());
  await again('установка поверх', async () => log('установка поверх:', sh('adb install -r Dungeons-android.apk').trim().split('\n').pop())); shot('after_update');
  // праздник идёт с 20 декабря по 14 января: от ворот прямо к ёлке, подарок и снежок настоящими касаниями
  const nySay = () => ev(`const n=(JSON.parse(localStorage.getItem('dungeons.v2')||'{}').acc||{}).ny;return n?'подарок '+(n.g||'не взят')+', поиск '+(n.s?'начат':'не начат')+', шаров '+n.b.length:'записи нет'`), says = q => ev(`return document.querySelector(${JSON.stringify(q)}).innerText.replace(/\\s*\\n+\\s*/g,' / ').slice(0,200)`), waits = async (js, ms) => { const t = Date.now(); while (Date.now() - t < ms && !await ev(js)) await wait(300); };
  if (await ev(`const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20||m===0&&k<=14`)) {
    if (await box('.chrow')) { await tap('.chrow'); await tap('#chgo'); } await waits(`return document.querySelector('#ui-city').classList.contains('on')`, 60000); await ready(); await wait(3000);
    // программу закрыли посреди похода: окно о добыче ждёт ответа
    if (await ev(`return document.querySelector('#modal').classList.contains('on')`)) { log('окно после перезапуска:', await says('#modal')); await tapText('#modal .mbtn button', 'Хорошо'); await wait(1200); }
    let q = ''; for (let i = 0; i < 30 && !/Дед Мороз/.test(q || ''); i++) { await stick(0, -130, 2500); q = await hint(); } await wait(1500);
    log('праздник, у ёлки:', q || 'никого', '·', await nySay()); shot('ny_tree'); await tap('.hint.on'); await waits(`return /Дед Мороз/.test(document.querySelector('#modal').innerText)`, 15000); log('разговор:', await says('#modal')); shot('ny_frost');
    await tapText('#modal button', 'подарок'); await waits(`return /Спасибо/.test(document.querySelector('#modal').innerText)`, 40000); log('окно подарка:', await says('#modal')); shot('ny_gift'); await tapText('#modal button', 'Спасибо');
    await tap('.mb[data-x="q"]'); shot('ny_ball'); await wait(1500); log('праздник записан:', await nySay(), '· кадров в секунду у ёлки', await fps(4)); await wait(3000); await again('после праздника');
  }
  await ev(`localStorage.removeItem('dungeons.v2')`); await wait(8000); log('память страницы стёрта:', await ev(`return localStorage.getItem('dungeons.v2')===null`)); await again('память страницы стёрта'); shot('after_loss'); log('праздник после пропажи памяти:', await nySay()); log('вторая копия, файлы:', files());
  // двор: карта, каталог украшений, скамья настоящими касаниями
  if (await box('.chrow')) { await tap('.chrow'); await tap('#chgo'); } { const t = Date.now(); while (Date.now() - t < 60000 && !await on('#ui-city') && !await on('#ui-home')) await wait(300); await ready(); await wait(2500); }
  if (!await on('#ui-home')) { h = null; side = 130; for (let i = 0; i < 90 && !/Портал/.test(h || ''); i++) { await stick(side, 0, 420); await wait(300); h = await hint(); if (i === 44) side = -side; } log('подсказка действия:', h || 'нет'); await tap('.hint.on'); await wait(1800); await tapText('#modal button', 'Домой'); const t = Date.now(); while (Date.now() - t < 60000 && !await on('#ui-home')) await wait(300); await ready(); await wait(3000); }
  log('герой дома:', await on('#ui-home')); shot('home'); log('до покупки:', await decSay()); await tap('#gmap'); await wait(2500); shot('map_home'); log('карта двора:', await mapSay()); await back(); await tap('.mb[data-x="b"]'); await wait(3500); log('каталог открыт:', await on('#dwin')); shot('build');
  // раздел «Стройка»: огород за печати ставим пальцем
  const land = () => ev(`const a=JSON.parse(localStorage.getItem('dungeons.v2')||'{}').acc||{};return (a.own||{}).g1?'огород стоит '+JSON.stringify((a.lots||{}).g1||'на обычном месте')+', печатей '+a.seals:''`);
  log('картинки построек:', await ev(`const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');return [...document.querySelectorAll('#dwl img')].slice(0,6).map(i=>{if(!i.src)return 'нет';x.clearRect(0,0,8,8);x.drawImage(i,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let s=0;for(let k=0;k<256;k+=4)s+=d[k]+d[k+1]+d[k+2];return Math.round(s/64)}).join(' ')`));
  await tap('.dlk[data-k="@g1"]'); await wait(1500); shot('build_garden'); log('огород:', await ev(`return document.querySelector('#dwd').innerText.replace(/\\s+/g,' ')`)); await tap('#dwa [data-a="buy"]'); await wait(2000); shot('build_place'); log('место огорода:', await ev(`return document.querySelector('#dbar').innerText.replace(/\\s+/g,' ')`));
  { const q = await ev(`return [innerWidth*devicePixelRatio,innerHeight*devicePixelRatio]`), P = (x, y) => Math.round(q[0] * x) + ' ' + Math.round(q[1] * y); sh(`adb shell input swipe ${P(.5, .5)} ${P(.42, .42)} 900`); } await wait(900); shot('build_drag'); log('после пальца:', await ev(`return document.querySelector('#dbw').textContent`));
  for (let i = 0; i < 6; i++) { await tap('#dbb [data-d="put"]'); await wait(2600); if (await land()) break; await stick([0, 130, 0, -130][i % 4], [130, 0, -130, 0][i % 4], 900); await wait(500); } log('после покупки огорода:', await land() || 'НЕ ВСТАЛ'); await wait(1500); shot('build_done');
  await tap('.mb[data-x="b"]'); await wait(2500); await tap('#dwt button[data-s="0"]'); await wait(1200); shot('decor'); await tap('.dwk[data-k="bench"]'); await tap('#dwa [data-a="put"]'); await wait(1500); shot('decor_ghost'); log('расстановка:', await ev(`return document.querySelector('#dbar').innerText.replace(/\\s+/g,' ')`));
  // дешёвую вещь игра предлагает поставить ещё раз: смотрим на число вещей в сохранении и заканчиваем кнопкой «Готово»
  const num = () => ev(`return((JSON.parse(localStorage.getItem('dungeons.v2')||'{}').acc||{}).dec||[]).length`), n0 = await num();
  // герой появляется в комнате, а скамья ставится во дворе: сначала выходим на дорожку
  for (let i = 0; i < 4; i++) await stick(0, 130, 2500); await wait(600); shot('decor_yard');
  for (let i = 0; i < 7; i++) { await tap('#dbb [data-d="put"]'); await wait(1200); if (await num() > n0) break; log('место не подошло:', await ev(`return document.querySelector('#dbw').textContent`)); await stick([0, 130, 0, -130][i % 4], [130, 0, 130, 0][i % 4], 900); await wait(500); }
  await tap('#dbb [data-d="no"]'); log('расстановка закрыта:', !await ev(`return document.body.classList.contains('dmode')`));
  await wait(1500); shot('decor_done'); log('после покупки:', await decSay());
  log('ошибки страницы', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => { log('СБОЙ', e.stack || e); try { shot('fail'); } catch (_) { } log('ошибки', [...new Set(errs)].join('\n')); }).finally(() => process.exit(0));
