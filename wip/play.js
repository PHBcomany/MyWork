// общее для проверок вдвоём на настоящих устройствах: окно игры через отладочный порт, шаги обычными кнопками
// на старых Android Playwright не ставится и не нужен: страница телефона открывается напрямую (attachPhone)
let pw = {}; for (const n of ['playwright', 'playwright-core']) try { pw = require(n); } catch (e) { }
const { chromium } = pw;
const wait = ms => new Promise(r => setTimeout(r, ms));
async function attach(port, errs, nm, tries = 90) {
  for (let i = 0; i < tries; i++) {
    try {
      const b = await chromium.connectOverCDP('http://127.0.0.1:' + port), p = b.contexts()[0].pages()[0];
      if (p) {
        p.on('pageerror', e => errs.push(nm + ': ' + String(e.stack || e).slice(0, 400)));
        p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver|WebSocket connection/.test(m.text())) errs.push(nm + ' ' + m.type() + ': ' + m.text().slice(0, 300)); });
        await p.waitForLoadState(); return { b, p };
      }
    } catch (e) { }
    await wait(1000);
  }
  throw new Error('окно не появилось: ' + nm);
}
// телефон: у WebView нет управления вкладками, поэтому говорим с его страницей напрямую по отладочному протоколу
async function attachPhone(list, errs, nm, tries = 60, limit = 60000) {
  let ws, id = 0; const wait4 = new Map(), lim = (p, ms = 6000) => Promise.race([p, wait(ms).then(() => { throw 0; })]);
  const cmd = (method, params, ms = limit) => new Promise((r, j) => { const n = ++id, t = setTimeout(() => { wait4.delete(n); j(new Error('нет ответа: ' + method)); }, ms); wait4.set(n, m => { clearTimeout(t); r(m); }); ws.send(JSON.stringify({ id: n, method, params: params || {} })); });
  for (let i = 0; !ws && i < tries; i++) {
    let s = null;
    try {
      // закрывающееся окно телефона принимает связь и молчит, а страница, которую система только что закрыла, ещё висит в списке: берём ту, что ответила
      const t = (await lim(list())).find(x => x.type === 'page'); if (!t) throw 0;
      s = new WebSocket(t.webSocketDebuggerUrl); await lim(new Promise((r, j) => { s.onopen = r; s.onerror = j; }));
      s.onmessage = e => {
        const m = JSON.parse(e.data); if (m.id) { const f = wait4.get(m.id); wait4.delete(m.id); if (f) f(m); return; }
        if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errs.push(nm + ': ' + ((d.exception && d.exception.description) || d.text).slice(0, 400)); }
        if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) { const x = m.params.args.map(a => a.value || a.description || '').join(' ').slice(0, 300); if (!/GPU stall|GL Driver|WebSocket connection/.test(x)) errs.push(nm + ' ' + m.params.type + ': ' + x); }
      };
      ws = s; await cmd('Runtime.enable', {}, 12000);
    } catch (e) { ws = null; if (s) try { s.close(); } catch (q) { } await wait(1500); }
  }
  if (!ws) throw new Error('окно не появилось: ' + nm);
  const evaluate = async (f, arg) => {
    const m = await cmd('Runtime.evaluate', { expression: `(${f})(${arg === undefined ? '' : JSON.stringify(arg)})`, returnByValue: true, awaitPromise: true });
    if (m.error) throw new Error(m.error.message); const d = m.result.exceptionDetails; if (d) throw new Error('страница: ' + ((d.exception && d.exception.description) || d.text).slice(0, 300));
    return m.result.result.value;
  };
  return { p: { evaluate }, cmd };
}
// закрыть игру на компьютере, как крестиком окна, и дождаться, пока освободится её порт
async function quit(p, port) { await p.evaluate(() => { setTimeout(() => window.close(), 50); }).catch(() => { }); for (let i = 0; i < 20; i++) { await wait(500); try { await fetch(`http://127.0.0.1:${port}/json`); } catch (e) { return true; } } return false; }
const till = async (p, f, arg, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await p.evaluate(f, arg).catch(() => null); if (v) return v; await wait(300); } return null; };
const text = (p, q) => p.evaluate(q => { const e = document.querySelector(q); return e ? e.innerText.replace(/\s*\n+\s*/g, ' / ').trim() : 'НЕТ'; }, q);
const press = (p, sel, re) => p.evaluate(([sel, re]) => { const e = [...document.querySelectorAll(sel)].find(x => x.getBoundingClientRect().width > 2 && (!re || new RegExp(re).test(x.textContent))); if (!e) return false; e.click(); return true; }, [sel, re || '']);
const hint = p => p.evaluate(() => [...document.querySelectorAll('.hint.on')].filter(e => e.getBoundingClientRect().width).map(e => e.textContent.trim()).join(' | '));
// на машине проверки нет видеокарты, и рисование занимает почти всё время: пока идём, выключаем его, для снимков включаем
const draw = (p, on) => p.evaluate(on => { const G = WebGL2RenderingContext.prototype, K = window.__draw = window.__draw || {}; for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) { K[k] = K[k] || G[k]; G[k] = on ? K[k] : function () { }; } }, on);
// то же самое сразу после открытия окна и после каждой перезагрузки: две рисующие копии игры занимают машину проверки целиком, и она пропадает
const calm = async p => { await draw(p, false); await p.context().addInitScript(() => { const G = WebGL2RenderingContext.prototype, K = window.__draw = {}; for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) { K[k] = G[k]; G[k] = function () { }; } }); };
// новый герой на низком качестве: на машине проверки нет видеокарты
async function hero(p, name, cls) {
  await p.evaluate(() => { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); location.reload(); }).catch(() => { }); await wait(6000);
  await till(p, () => !!document.querySelector('#clist .cbtn'));
  await draw(p, false);
  await p.evaluate(([n, c]) => { document.querySelector(`#clist .cbtn[data-i="${c}"]`).click(); document.querySelector('#cname').value = n; const f = document.querySelector('#cnew'); f.requestSubmit ? f.requestSubmit() : f.querySelector('button[type=submit],button:not([type])').click(); }, [name, cls]);
  // с версии 43 новый герой начинает в столице, раньше начинал во дворе
  return till(p, () => ['#ui-home', '#ui-city'].some(q => document.querySelector(q).classList.contains('on')));
}
const key = (p, code, type) => p.evaluate(([code, type]) => dispatchEvent(new KeyboardEvent(type, { code, key: code.replace('Key', '').toLowerCase(), bubbles: true })), [code, type]);
// идём, пока не появится нужная подсказка действия
async function walk(p, code, re, ms = 120000) { await key(p, code, 'keydown'); const t = Date.now(); let h = ''; while (Date.now() - t < ms) { h = await hint(p); if (re.test(h)) break; await wait(150); } await key(p, code, 'keyup'); return h; }
// окно может открыться только на следующем кадре, а кадр на машине проверки бывает дольше секунды: ждём кнопку, а не время
const pick = async (p, sel, re, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await press(p, sel, re)) return true; await wait(250); } return false; };
const frames = (p, n) => p.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
const rate = p => p.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(), f = () => { const d = performance.now() - t; d > 4000 ? r((n / d * 1000).toFixed(1)) : (n++, requestAnimationFrame(f)); }; requestAnimationFrame(f); }));
// портал столицы и кнопка what в его окне. Рядом стоит Веста: на медленной машине герой делает лишний шаг, и подсказка меняется. Тогда возвращаемся
async function portal(p, log, what) {
  for (let i = 0; i < 6; i++) {
    log('портал в столице:', await walk(p, i % 2 ? 'KeyA' : 'KeyD', /Портал/, 45000)); await wait(1500); let h = await hint(p);
    // машина проверки бывает так занята, что за один кадр герой уходит дальше: возвращаемся по одному кадру и каждый раз смотрим, кто рядом
    if (!/Портал/.test(h)) { log('прошёл мимо, рядом:', h || 'никого', '· кадров в секунду:', await rate(p)); const c = i % 2 ? 'KeyD' : 'KeyA'; for (let k = 0; k < 12 && !/Портал/.test(h); k++) { await key(p, c, 'keydown'); await frames(p, 2); await key(p, c, 'keyup'); await frames(p, 2); h = await hint(p); } log('вернулся на шаг:', h || 'никого'); if (!/Портал/.test(h)) continue; }
    await press(p, '.hint.on'); if (await pick(p, '#modal button', what, 6000)) return true; log('открылось другое окно:', (await text(p, '#modal')).slice(0, 80)); await press(p, '#modal .mx'); await wait(1000);
  }
  return false;
}
const at = (p, id) => p.evaluate(id => document.querySelector(id).classList.contains('on'), id);
async function toHome(p, log) { if (!await at(p, '#ui-home')) await portal(p, log, 'Домой'); return !!await till(p, () => document.querySelector('#ui-home').classList.contains('on')); }
// большая карта: что на ней написано
const mapSay = p => p.evaluate(() => { const m = document.querySelector('#bigmap'); return m && m.classList.contains('on') ? 'открыта · ' + m.querySelector('.bms').innerText.replace(/\s*\n+\s*/g, ' / ').slice(0, 200) : 'ЗАКРЫТА'; });
// что лежит в сохранении: печати, украшения во дворе и на складе
const decSay = p => p.evaluate(() => { const a = JSON.parse((localStorage.getItem('dungeons.v3') || localStorage.getItem('dungeons.v2')) || '{}').acc || {}; return 'печатей ' + a.seals + ', стоит: ' + ((a.dec || []).map(d => d[0] + ' ' + d[1] + ':' + d[2]).join(', ') || 'ничего'); });
// ставим вещь, которую уже ведём: если место занято, отходим и пробуем снова. Дешёвую вещь игра предлагает поставить ещё раз, поэтому смотрим на число вещей в сохранении и заканчиваем кнопкой «Готово»
const decNum = p => p.evaluate(() => ((JSON.parse((localStorage.getItem('dungeons.v3') || localStorage.getItem('dungeons.v2')) || '{}').acc || {}).dec || []).length);
async function decPut(p, log) {
  // герой появляется в комнате, а скамья ставится во дворе: выходим на дорожку. Рисование на время выключаем, иначе он идёт минутами
  const n = await decNum(p), go = async (k, ms) => { await key(p, k, 'keydown'); await wait(ms); await key(p, k, 'keyup'); await wait(500); }; await draw(p, false); await go('KeyS', 2500);
  for (let i = 0; i < 8; i++) {
    await press(p, '#dbb [data-d="put"]'); if (await till(p, n => ((JSON.parse((localStorage.getItem('dungeons.v3') || localStorage.getItem('dungeons.v2')) || '{}').acc || {}).dec || []).length > n, n, 2500)) { await wait(500); log('готово:', await press(p, '#dbb [data-d="no"]')); return !!await till(p, () => !document.body.classList.contains('dmode'), null, 5000); }
    log('место не подошло:', await text(p, '#dbw')); await go(['KeyS', 'KeyD', 'KeyS', 'KeyA'][i % 4], 1000);
  }
  return false;
}
// из двора через столицу на первый этаж
async function toDungeon(p, log) {
  if (!await p.evaluate(() => document.querySelector('#ui-city').classList.contains('on'))) { log('камень телепорта:', await walk(p, 'KeyS', /елепорт/)); await press(p, '.hint.on'); await till(p, () => document.querySelector('#ui-city').classList.contains('on')); } await wait(2500);
  await portal(p, log, 'подземелья');
  await till(p, () => /Войти на|К другу/.test(document.querySelector('#modal .mbtn').innerText), null, 15000); log('камень подземелий:', (await text(p, '#modal .mbtn'))); return true;
}
// праздник идёт с 20 декабря по 14 января по часам устройства: дорога от ворот ведёт прямо к Деду Морозу, подарок и снежок
const isNY = p => p.evaluate(() => { const d = new Date(), m = d.getMonth(), k = d.getDate(); return m === 11 && k >= 20 || m === 0 && k <= 14; });
const nySay = p => p.evaluate(() => { const n = (JSON.parse((localStorage.getItem('dungeons.v3') || localStorage.getItem('dungeons.v2')) || '{}').acc || {}).ny; return n ? `подарок ${n.g || 'не взят'}, поиск ${n.s ? 'начат' : 'не начат'}, шаров ${n.b.length}` : 'записи нет'; });
async function frost(p, log, snap) {
  if (!await isNY(p)) { log('праздник: сейчас не идёт'); return false; }
  log('праздник, до разговора:', await nySay(p)); log('у ёлки:', await walk(p, 'KeyW', /Дед Мороз/, 90000)); await press(p, '.hint.on');
  await till(p, () => /Дед Мороз/.test(document.querySelector('#modal').innerText), null, 15000); log('разговор:', (await text(p, '#modal')).slice(0, 160)); await snap('frost');
  log('подарок взят:', await pick(p, '#modal .mbtn button', 'подарок')); const ok = await till(p, () => /Спасибо/.test(document.querySelector('#modal').innerText), null, 40000); log('окно подарка:', ok ? (await text(p, '#modal')).slice(0, 160) : 'НЕ ОТКРЫЛОСЬ'); await snap('gift'); await pick(p, '#modal .mbtn button', 'Спасибо', 5000); await wait(800);
  await key(p, 'KeyQ', 'keydown'); await key(p, 'KeyQ', 'keyup'); await wait(2500); log('праздник, после подарка:', await nySay(p), '· задания:', (await text(p, '#cq')).slice(0, 160)); await snap('elka');
  // обратно к воротам: открываем игру заново, герой снова появляется у портала, а праздник должен остаться в сохранении
  await p.evaluate(() => location.reload()).catch(() => { }); await wait(4000);
  // после перезагрузки страницы игра сама продолжает с того же героя, после запуска программы показывает список
  await till(p, () => !!document.querySelector('.chrow') || ['#ui-home', '#ui-city'].some(q => document.querySelector(q).classList.contains('on'))); await draw(p, false); if (await press(p, '.chrow')) { await wait(800); await press(p, '#chgo'); }
  await till(p, () => ['#ui-home', '#ui-city'].some(q => document.querySelector(q).classList.contains('on'))); await wait(2500); log('праздник, после перезапуска:', await nySay(p)); return !!ok;
}
// арена: распорядитель стоит сразу за порталом столицы. Бой 2 на 2 с ботами: гонг, удары, умения, потом «Сдаться» и назад в столицу
const arSay = p => p.evaluate(() => { const e = document.querySelector('#ant'); return e && e.getBoundingClientRect().width > 2 ? e.innerText.replace(/\s*\n+\s*/g, ' / ') + ' · бойцов на панелях ' + document.querySelectorAll('#anl>*,#anr>*').length : ''; });
async function arena(p, log, snap, hit) {
  let h = ''; for (let i = 0; i < 6 && !/Арена: /.test(h); i++) { await walk(p, i % 2 ? 'KeyA' : 'KeyD', /Арена: /, 30000); await wait(1200); h = await hint(p); } log('у арены:', h || 'никого'); if (!/Арена: /.test(h)) return false;
  await press(p, '.hint.on'); const w = await till(p, () => { const e = document.querySelector('#modal.on #arw'); return e && e.innerText.replace(/\s*\n+\s*/g, ' / ').slice(0, 180); }, null, 15000); log('окно арены:', w || 'НЕ ОТКРЫЛОСЬ'); await snap('win');
  await press(p, '#modal [data-an="2"]'); await wait(400); await pick(p, '#modal .mbtn button', 'В бой'); const t = Date.now(); const on = await till(p, () => { const e = document.querySelector('#ant'), l = [...document.querySelectorAll('#load')].pop(); return !!e && e.getBoundingClientRect().width > 2 && !!l && !l.classList.contains('on'); }, null, 90000); log('арена открылась:', on ? 'через ' + ((Date.now() - t) / 1000).toFixed(1) + ' с' : 'НЕ ДОЖДАЛСЯ'); if (!on) return false;
  await wait(6000); log('бой:', await arSay(p)); await snap('fight1'); await hit(); await snap('fight2'); log('бой идёт:', await arSay(p));
  const over = () => /Победа|Поражение|Ничья/.test((document.querySelector('#modal.on') || { innerText: '' }).innerText);
  if (!await p.evaluate(over)) { await press(p, '#anq'); await wait(1200); log('сдаёмся:', await pick(p, '#modal .mbtn button', 'Сдаться', 8000)); } const e = await till(p, over, null, 60000); await wait(1500); log('итог:', e ? (await text(p, '#modal')).slice(0, 200) : 'НЕТ ТАБЛИЦЫ'); await snap('end');
  await pick(p, '#modal .mbtn button', 'столиц', 8000); const c = await till(p, () => { const l = [...document.querySelectorAll('#load')].pop(); return document.querySelector('#ui-city').classList.contains('on') && !!l && !l.classList.contains('on'); }, null, 60000); await wait(2000); log('после боя в столице:', !!c); return !!(e && c);
}
// герой в проверке новичок, а машина медленная: пока набираем чат, враги могут его победить. Тогда он очнётся в столице, и проверка пойдёт дальше
async function wake(p, log, who) {
  const fell = () => { const m = document.querySelector('#modal'); return m.classList.contains('on') && /Вы пали/.test(m.innerText) ? 'окно' : document.querySelector('#fallen').classList.contains('on') ? 'лежит' : ''; };
  const a = await p.evaluate(fell); if (!a) return false; log(who + ': герой упал'); if (a === 'лежит') { await press(p, '#fallen button'); await till(p, () => { const m = document.querySelector('#modal'); return m.classList.contains('on') && /Вы пали/.test(m.innerText); }, null, 20000); }
  await pick(p, '#modal .mbtn button', 'Очнуться'); log(who + ': очнулся в столице:', !!await till(p, () => { const l = [...document.querySelectorAll('#load')].pop(); return document.querySelector('#ui-city').classList.contains('on') && !!l && !l.classList.contains('on'); })); await wait(1500); return true;
}
const inDungeon = p => till(p, () => document.querySelector('#ui-dungeon').classList.contains('on') && document.querySelector('#floor').textContent);
// клавиатура телефона: программа сообщает странице, какую долю экрана она закрыла, а страница поднимает поле. Видно ли его?
const kbWatch = p => p.evaluate(() => { const f = window.dgKb; if (f && !f.w) { window.dgKb = k => { window.__k = k; f(k); }; window.dgKb.w = 1; } return !!f; });
const kbSee = (p, sel) => p.evaluate(sel => { const a = document.querySelector(sel), r = a.getBoundingClientRect(), k = window.__k || 0, H = innerHeight * (1 - k), v = k > 0 && r.top >= 0 && r.bottom <= H + 1; return (v ? 'ВИДНО' : 'НЕ ВИДНО') + `, клавиатура закрыла ${Math.round(k * 100)}% экрана, поле ${Math.round(r.top)}..${Math.round(r.bottom)}, граница ${Math.round(H)}, размер страницы ${innerWidth}x${innerHeight}`; }, sel);
// набираем текст настоящей клавиатурой: ждём, пока поле станет активным, и сверяем набранное
async function typeIn(p, sel, txt, tap, sh, log) {
  await kbWatch(p);
  for (let i = 0; i < 4; i++) {
    await tap(); if (!await till(p, q => document.activeElement === document.querySelector(q), sel, 15000)) { log('поле не стало активным:', sel); continue; }
    await till(p, () => (window.__k || 0) > 0, null, 12000); await wait(700); sh(`adb shell input text ${txt}`);
    if (await till(p, ([q, t]) => document.querySelector(q).value === t, [sel, txt], 15000)) return true;
    log('в поле не то, что набрано:', JSON.stringify(await p.evaluate(q => { const e = document.querySelector(q), v = e.value; e.value = ''; return v; }, sel)));
  }
  return false;
}
// окно героя: надетую вещь тянут мышью в сумку и обратно, потом быстрые щелчки со сдвигом. Иконка у курсора не должна застревать
async function bag(p, log, snap) {
  const c = s => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.getBoundingClientRect().width > 2); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, e.dataset.i || e.dataset.di || '']; }, s);
  const say = () => p.evaluate(() => 'надето ' + document.querySelectorAll('.hsl .cell[data-src="eq"]').length + ', в сумке ' + document.querySelectorAll('.hside .cell[data-src="inv"]').length + ', лишних иконок ' + document.querySelectorAll('.dragg').length);
  const drag = async (a, b, mid) => { const A = await c(a), B = await c(b); if (!A || !B) { log('сумка: НЕТ КЛЕТКИ', A ? b : a); return ''; } await p.mouse.move(A[0], A[1]); await p.mouse.down(); for (let i = 1; i <= 6; i++) { await p.mouse.move(A[0] + (B[0] - A[0]) * i / 6, A[1] + (B[1] - A[1]) * i / 6); await wait(60); } if (mid) { log('сумка, вещь у курсора:', await say()); await mid(); } await p.mouse.up(); await wait(600); return A[2]; };
  await p.keyboard.press('KeyC'); await wait(1200); log('сумка:', await say()); const k = await drag('.hsl .cell[data-src="eq"]', '.hside', snap); log('сумка, после снятия:', await say());
  await drag('.hside .cell[data-src="inv"]', '.hsl .cell.empty[data-di="' + k + '"]'); log('сумка, надели обратно:', await say());
  const a = await c('.hsl .cell[data-src="eq"]'); for (let i = 0; a && i < 14; i++) { await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(a[0] + 4 + i * 2, a[1] + 4 + i); await p.mouse.up(); await wait(35); } await wait(400); log('сумка, после быстрых щелчков:', await say());
  await p.keyboard.press('Escape'); await wait(600); log('сумка закрыта:', await p.evaluate(() => !document.querySelector('#inv').classList.contains('on') && !document.querySelector('.dragg')));
}
module.exports = { frames, rate, quit, arena, bag, frost, isNY, calm, kbWatch, kbSee, typeIn, attach, attachPhone, wait, till, text, press, hint, draw, hero, key, walk, pick, toDungeon, toHome, inDungeon, wake, mapSay, decSay, decPut };
