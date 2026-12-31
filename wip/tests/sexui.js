// sexui.js <страница> <out без .png> <1|2> [ШxВ] [touch]
// 1: создание героини (список классов, имя, внешность), вход в игру, портрет, смена пола в окне героя, сохранение и повторный запуск
// 2: снимки окон при этом размере
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [, , page, out, part = '1', size = '1366x768', touch] = process.argv; const [w, h] = size.split('x').map(Number);
let ok = 0, bad = 0; const errs = [], T = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'ok  ' : 'BAD ') + n + (x === undefined ? '' : ' · ' + JSON.stringify(x))); };
// обрезанный текст: содержимое шире или выше своей коробки, либо элемент вышел за окно
const cut = sel => { const L = []; const box = document.querySelector(sel); if (!box) return ['нет ' + sel]; const B = box.getBoundingClientRect(); for (const e of box.querySelectorAll('button,h1,h2,h3,b,span,p,div')) { if (!e.offsetParent || !e.textContent.trim() || e.children.length > 2) continue; const r = e.getBoundingClientRect(); if (!r.width) continue; if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'visible' && getComputedStyle(e).overflowX !== 'auto') L.push('узко: ' + e.textContent.trim().slice(0, 30)); if (r.right > innerWidth + 1 || r.left < -1) L.push('за краем: ' + e.textContent.trim().slice(0, 30)); if (r.right > B.right + 2) L.push('вне окна: ' + e.textContent.trim().slice(0, 30)); } return L.slice(0, 8); };
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }); const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch, deviceScaleFactor: 1 }); const p = await c.newPage();
  p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 500))); p.on('console', m => { if (m.type() === 'error' && !/ERR_|GPU stall/.test(m.text())) errs.push('console: ' + m.text().slice(0, 300)); });
  const url = 'http://127.0.0.1:8899/' + page; const tap = async sel => { await p.evaluate(s => { const e = document.querySelector(s); if (!e) throw Error('нет ' + s); e.click(); }, sel); await p.waitForTimeout(160); };
  try { await p.goto(url); await p.waitForTimeout(1200);
    const lst = () => p.evaluate(() => [...document.querySelectorAll('#clist .cbtn div')].map(d => d.firstChild.nodeValue));
    const a0 = await lst(); T('список классов сначала мужской', a0[0] === 'Воин' && a0.length === 8, a0);
    await tap('#cgen [data-av="f"]'); const a1 = await lst(); T('женский пол: имена классов меняются сразу', a1[0] === 'Воительница' && a1[2] === 'Волшебница' && a1[4] === 'Охотница', a1);
    T('заголовок класса', await p.evaluate(() => document.querySelector('#cinfo h1').textContent) === 'Воительница');
    T('строки про бороду нет', await p.evaluate(() => !document.querySelector('#cinfo [data-ap="b"]')));
    T('женских причёсок одиннадцать', await p.evaluate(() => document.querySelectorAll('#cinfo [data-ap="h"]').length) === 11);
    T('подсказка имени', true, await p.evaluate(() => document.querySelector('#cname').placeholder));
    const hh = []; for (let i = 0; i < 8; i++) { await tap(`#clist .cbtn[data-i="${i}"]`); hh.push(await p.evaluate(() => (document.querySelector('#cinfo [data-ap="h"].on') || { dataset: {} }).dataset.av)); } T('у каждого класса своя причёска', new Set(hh).size >= 6, hh);
    if (part === '2') { for (const [i, n] of [[3, 'a'], [7, 'b']]) { await tap(`#clist .cbtn[data-i="${i}"]`); await p.waitForTimeout(700); await p.evaluate(() => { const e = [...document.querySelectorAll('#cinfo .sec')].find(e => /Внешность/.test(e.textContent)); if (e) e.scrollIntoView(); }); await p.waitForTimeout(500); await p.screenshot({ path: `${out}_make_${n}.png` }); console.log('обрезано в создании', JSON.stringify(await p.evaluate(cut, '#cinfo')), JSON.stringify(await p.evaluate(cut, '#clist'))); } }
    await tap('#clist .cbtn[data-i="0"]'); await p.evaluate(() => { document.querySelector('#cname').value = 'Злата'; document.querySelector('#cnew').requestSubmit(); }); await p.waitForTimeout(1500);
    const s0 = await p.evaluate(() => ({ g: __dbg.S.app && __dbg.S.app.g, cls: document.querySelector('#ucls').textContent, nm: document.querySelector('#uname').textContent })); T('героиня создана, портрет подписан', s0.g === 'f' && s0.cls === 'Воительница' && s0.nm === 'Злата', s0);
    await p.evaluate(() => __dbg.openInv('hero')); await p.waitForTimeout(500);
    const nm = await p.evaluate(() => document.querySelector('.hnm').textContent); T('окно героя', /Воительница/.test(nm), nm);
    const bt = await p.evaluate(() => document.querySelector('#tface').textContent); T('кнопка «Внешность»', bt === 'Внешность', bt); await tap('#tface');
    const key = () => p.evaluate(() => { const u = __dbg.P.h.userData; return [u.ap && u.ap.g, u.ap && u.ap.h, Object.keys(u.v3).length, u.v3.bd.geometry.attributes.position.count, u.v3.hd.geometry.attributes.position.count]; });
    const k0 = await key(); if (part === '2') { await p.waitForTimeout(400); await p.screenshot({ path: out + '_face_f.png' }); console.log('обрезано в окне героя', JSON.stringify(await p.evaluate(cut, '#inv .ibox'))); }
    await tap('#inv [data-ap="h"][data-av="twin"]'); T('причёска меняется', (await key())[1] === 'twin', await key());
    await tap('#inv [data-ap="g"][data-av="m"]'); const k1 = await key(); T('смена на мужской: модель другая, причёска из мужских', k1[0] === 'm' && await p.evaluate(k => [...document.querySelectorAll('#inv [data-ap="h"]')].map(e => e.dataset.av).includes(k) && document.querySelectorAll('#inv [data-ap="h"]').length === 11, k1[1]) && k1[1] !== 'twin' && k1[3] !== k0[3], [k0, k1]);
    T('имя класса сразу другое', /· Воин ·/.test(await p.evaluate(() => document.querySelector('.hnm').textContent)) && await p.evaluate(() => { __dbg.renderInv && __dbg.renderInv(); return document.querySelector('#ucls').textContent; }) !== '', await p.evaluate(() => [document.querySelector('.hnm').textContent, document.querySelector('#ucls').textContent]));
    T('борода доступна мужскому герою', await p.evaluate(() => !!document.querySelector('#inv [data-ap="b"]')));
    await tap('#inv [data-ap="b"][data-av="1"]'); await tap('#inv [data-ap="g"][data-av="f"]'); const k2 = await p.evaluate(() => { const a = __dbg.P.h.userData.ap; return [a.g, a.b, JSON.stringify(__dbg.S.app)]; }); T('женский пол снимает бороду', k2[0] === 'f' && !k2[1], k2);
    await tap('#inv [data-ap="reset"]'); const k3 = await key(); T('«Как у класса» оставляет пол', k3[0] === 'f' && k3[1] === 'braid', k3);
    await tap('#tface'); await p.waitForTimeout(300); const pt = await p.evaluate(() => document.querySelector('#ucls').textContent); T('портрет', pt === 'Воительница', pt);
    if (part === '2') { await p.screenshot({ path: out + '_hero.png' }); }
    await p.evaluate(() => { __dbg.save(); }); await p.waitForTimeout(300); await p.reload(); await p.waitForTimeout(1500);
    const s1 = await p.evaluate(() => ({ g: __dbg.DB.chars[0].S.app.g, line: ((document.querySelector('#who') || document.body).textContent.match(/Воительница[^·]*·[^·]*/) || [])[0] })); T('после повторного запуска', s1.g === 'f', s1);
    await p.evaluate(() => __dbg.go('chars')); await p.waitForTimeout(800); const ch = await p.evaluate(() => [document.querySelector('#chname').textContent, document.querySelector('.chinfo b').textContent, document.querySelector('.chrow span:not(.av)').textContent]); T('выбор героя', ch.every(t => /Воительница/.test(t)), ch);
    if (part === '2') { await p.waitForTimeout(500); await p.screenshot({ path: out + '_list.png' }); console.log('обрезано в списке', JSON.stringify(await p.evaluate(cut, '#ui-chars'))); }
  } catch (e) { bad++; console.log('СБОЙ', String(e.stack || e).slice(0, 600)); }
  console.log(ok + ' ok, ' + bad + ' bad'); console.log('ошибки:', errs.slice(0, 8)); await b.close(); process.exit(bad || errs.length ? 1 : 0); })();
