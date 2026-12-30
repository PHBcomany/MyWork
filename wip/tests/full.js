// full.js <page> <part: home|city|dun1|dun2|death|save> : plays the game with a fake clock, drawing is off except for a few frames per scene
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, page, part] = process.argv;
const INIT = `(() => {
  try { if (!localStorage.getItem('dungeons.set')) localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'high' })); } catch (e) {}
  let T = 0; const q = []; let s = 977; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  performance.now = () => T;
  window.requestAnimationFrame = cb => { q.push(cb); return q.length; }; window.cancelAnimationFrame = () => {};
  window.__step = (n = 1) => { for (let k = 0; k < n; k++) { T += 1000 / 60; const c = q.splice(0); for (const f of c) f(T); } };
})();`;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const errs = [], out = [];
  const ctx = await b.newContext({ viewport: { width: 640, height: 360 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 500)));
  p.on('console', m => { if (/error|warning/.test(m.type()) && !/GPU stall|GL Driver|fonts\.g|ERR_/.test(m.text())) errs.push('console: ' + m.text().slice(0, 300)); });
  await p.addInitScript(INIT); await p.goto('http://127.0.0.1:8899/' + page.split('/').pop()); await p.waitForTimeout(700);
  const cls = { dun1: 0, dun2: 2, death: 4 }[part] || 0;
  await p.evaluate(i => { document.querySelector(`#clist .cbtn[data-i="${i}"]`).click(); document.querySelector('#cname').value = 'Тест'; document.querySelector('#cnew').requestSubmit(); }, cls);
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    window.__real = window.__dbg.R.render.bind(window.__dbg.R);
    window.__draw = on => { window.__dbg.R.render = on ? window.__real : () => {}; };
    window.__shut = () => { for (const q of ['#modal .mx', '#invx', '#crx', '#vx']) { const x = document.querySelector(q); if (x && x.getBoundingClientRect().width) x.click(); } const m = document.querySelector('#modal.on'); if (m) { const l = [...m.querySelectorAll('.mbtn button')]; if (l.length) l[l.length - 1].click(); } };
    window.__open = () => { const v = q => { const e = document.querySelector(q); return !!e && getComputedStyle(e).display !== 'none' && (e.classList.contains('on')); }; return ['#modal', '#inv', '#craft', '#crw', '#vend', '#bigmap'].filter(v).map(q => q === '#modal' ? 'окно «' + ((document.querySelector('#modal h2') || {}).textContent || '') + '»' : q); };
    window.__step(5);
  });
  const run = async (name, fn, arg) => { try { const r = await p.evaluate(fn, arg); out.push([name, r]); } catch (e) { out.push([name, 'FAIL ' + String(e).slice(0, 300)]); } };
  if (part === 'home') {
    // новый герой живёт в городе, а двор покупается: для проверки двор куплен целиком
    await run('двор куплен', () => { const D = window.__dbg, V = D.views.home; for (const k of Object.keys(V.lots)) D.DB.acc.own[k] = 1; D.go('city'); window.__step(4); D.go('home'); window.__step(8); return ['построек', Object.keys(D.DB.acc.own).length, 'мест', V.inter().length]; });
    await run('взаимодействия двора', () => {
      const D = window.__dbg, V = D.views.home, res = []; window.__draw(false);
      const n = V.inter().length;
      for (let i = 0; i < n; i++) {
        const it = V.inter()[i]; if (!it || /столиц|город/i.test(it.label)) { res.push([it && it.label, 'пропуск']); continue; }
        D.P.pos.set(it.p.x + .3, 0, it.p.z + .3); window.__step(6);
        const near = V.near, el = document.querySelector('#hhint');
        const lab = it.label; let r;
        try { it.act(); window.__step(6); r = window.__open().join(',') || (document.querySelector('#toast').lastChild || {}).textContent || '-'; } catch (e) { r = 'ОШИБКА ' + String(e).slice(0, 120); }
        for (let k = 0; k < 3; k++) { window.__shut(); window.__step(2); }
        res.push([lab, near ? (near === it ? 'ок' : 'рядом: ' + near.label) : 'НЕТ', el.classList.contains('on') ? 1 : 0, r, window.__open().length ? 'НЕ ЗАКРЫЛОСЬ' : '']);
        if (D.cur !== V) { D.go('home'); window.__step(5); }
      }
      return res;
    });
    await run('грядка: посадить, вырастить, собрать', () => {
      const D = window.__dbg, V = D.views.home, S = D.S, log = []; const beds = V.inter().filter(i => /Грядка/.test(i.label)); const it = beds[0]; S.store.wheat_s = 5;
      const seeds = Object.keys(S.store).filter(k => D.RES[k] && D.RES[k][2] === 'seed' && S.store[k] > 0); log.push('семена: ' + seeds.join(','));
      D.P.pos.set(it.p.x, 0, it.p.z); window.__step(3); it.act(); window.__step(3); const m = document.querySelector('#modal.on'); log.push(m ? m.querySelector('h2').textContent + ' | ' + [...m.querySelectorAll('button')].map(b => b.textContent.trim()).slice(0, 6).join(' / ') : 'окна нет');
      if (m) { const btn = [...m.querySelectorAll('button')].find(b => b.className !== 'mx' && !/Закрыть|Отмена|Уйти/.test(b.textContent)); if (btn) btn.click(); } window.__step(3); log.push(it.label);
      const i = S.beds.findIndex(t => t >= 0); log.push('грядка № ' + i); if (i >= 0) { S.beds[i] = 1; window.__step(3); log.push(it.label); const before = JSON.stringify(S.store); it.act(); window.__step(3); log.push(before !== JSON.stringify(S.store) ? 'урожай на складе' : 'склад не изменился'); log.push(it.label); }
      return log;
    });
    await run('костёр и котёл', () => {
      const D = window.__dbg, V = D.views.home, S = D.S, log = []; Object.assign(S.store, { meat: 9, mint: 9, carrot: 9, wheat: 9 });
      for (const re of [/остёр/, /отёл/, /аковальня/, /ормушка/, /еллер|олка/, /очт/]) { const it = V.inter().find(i => re.test(i.label)); if (!it) { log.push(String(re) + ': нет'); continue; } D.P.pos.set(it.p.x, 0, it.p.z); window.__step(3); it.act(); window.__step(3); log.push(it.label + ' → ' + (window.__open().join(',') || (document.querySelector('#toast').lastChild || {}).textContent || '-')); for (let k = 0; k < 3; k++) { window.__shut(); window.__step(2); } }
      return log;
    });
    await run('крыша дома прячется', () => { const D = window.__dbg, V = D.views.home; D.P.pos.set(0, 0, 1); window.__step(60); const a = V.__roof(); D.P.pos.set(0, 0, 14); window.__step(60); return ['в доме', a, 'снаружи', V.__roof()]; });
    await run('отрисовка двора', () => { window.__draw(true); const D = window.__dbg, r = []; for (const [x, z] of [[0, 1], [0, 14], [-10, 8], [14, 8]]) { D.P.pos.set(x, 0, z); window.__step(3); r.push(D.R.info.render.calls); } return r; });
  }
  if (part === 'city') {
    await p.evaluate(() => { window.__dbg.go('city'); window.__step(5); window.__draw(false); });
    await run('все жители и двери', () => {
      const D = window.__dbg, V = D.views.city, res = []; D.S.store.gold = 5000; const n = V.__inter().length;
      for (let i = 0; i < n; i++) {
        const it = V.__inter()[i]; if (!it) continue; const lab = it.label; if (/домой$/i.test(lab)) { res.push([lab, 'пропуск']); continue; }
        D.P.pos.set(it.p.x + .2, 0, it.p.z + .2); window.__step(4); const near = V.near; let r;
        try { it.act(); window.__step(4); r = window.__open().join(',') || (document.querySelector('#toast').lastChild || {}).textContent || '-'; const g = document.querySelectorAll('#vend.on .vc').length; if (g) r += ' товаров ' + g; } catch (e) { r = 'ОШИБКА ' + String(e).slice(0, 160); }
        for (let k = 0; k < 4; k++) { window.__shut(); window.__step(2); }
        res.push([lab, near ? (near === it ? 'ок' : 'рядом: ' + near.label) : 'НЕТ', r, window.__open().length ? 'НЕ ЗАКРЫЛОСЬ ' + window.__open() : '']);
        if (D.cur !== V) { D.go('city'); window.__step(4); }
      }
      return res;
    });
    await run('король на крыльце', () => { const D = window.__dbg, V = D.views.city; const it = V.__inter().find(i => /орол/.test(i.label)); if (!it) return 'нет'; D.P.pos.set(it.p.x, 0, it.p.z + 1.2); window.__step(30); return [it.label, 'высота под ногами', V.__gh(D.P.pos.x, D.P.pos.z).toFixed(2), 'герой', D.P.h.position.y.toFixed(2), V.near === it ? 'рядом' : 'НЕ РЯДОМ']; });
    await run('карта города', () => { window.bmOpen_(); window.__step(3); const o = window.__open(); const x = document.querySelector('#bigmap'); const t = x ? x.innerText.slice(0, 80).replace(/\n/g, ' ') : ''; window.bmClose_(); return [o, t]; });
    await run('отрисовка города', () => { window.__draw(true); const D = window.__dbg, r = []; for (const [x, z] of [[0, 78], [0, 40], [0, 0], [-40, 0], [0, -60]]) { D.P.pos.set(x, 0, z); window.__step(3); r.push([D.R.info.render.calls, D.R.info.render.triangles]); } return r; });
  }
  if (part === 'dun1' || part === 'dun2') {
    const floors = part === 'dun1' ? [1, 5, 10, 11, 21, 31] : [41, 45, 51, 61, 71, 80];
    for (const f of floors) await run('этаж ' + f, f => {
      const D = window.__dbg, V = D.views.dungeon, P = D.P, S = D.S, log = []; S.best = 90; S.lv = 30; window.__draw(true); D.go('dungeon', f); window.__step(2); window.__draw(false);
      log.push('врагов ' + V.foes.length + ', огней ' + V.LTS().length + ', живых ' + V.tl().filter(l => l.visible && l.userData.s).length);
      P.max = 1e6; P.hp = 1e6; P.mp = 1e4; let used = 0; const start = V.foes.length;
      const e0 = V.foes[0]; if (e0) { P.pos.x = e0.pos.x + 1.2; P.pos.z = e0.pos.z; if (V.obst) { } }
      for (let k = 0; k < 240; k++) { P.hp = 1e6; P.mp = 1e4; if (k % 12 === 0) V.attack(); if (k % 40 === 5) { V.cast((k / 40 | 0) % 5); used++; } if (k % 60 === 30) { P.cd = [0, 0, 0, 0, 0]; } window.__step(1); }
      log.push('осталось ' + V.foes.length + ', умений ' + used);
      for (const e of V.foes.slice(0, 6)) V.__hurtFoe(e, 1e7); window.__step(40); log.push('после добивания ' + V.foes.length);
      const nd = V.__nodes(); const kinds = [...new Set(nd.map(n => n.t))]; S.prof.mine = S.prof.mine || 1; S.prof.herb = S.prof.herb || 1; if (S.order) { for (const k of ['mine', 'herb']) if (!S.order.includes(k)) S.order.push(k); }
      const got = []; for (const t of kinds) { const n = nd.find(q => q.t === t && !q.off); if (!n) continue; const bag0 = S.bag[t] || 0; P.pos.x = n.p.x + .8; P.pos.z = n.p.z; window.__step(2); n.act(); window.__step(90); got.push(t + ':' + ((S.bag[t] || 0) - bag0) + (n.off ? '' : ' НЕ СОБРАНО')); } log.push('сбор ' + got.join(' '));
      if (f % 10 === 0) { const B = V.boss; log.push('босс ' + (B && B.nm)); for (let k = 0; k < 200; k++) { P.hp = 1e6; window.__step(1); } V.__hurtBoss(1e9); window.__step(120); log.push('босс повержен: ' + !!(V.boss && V.boss.dead) + ', ' + (window.__open().join(',') || 'без окна')); for (let k = 0; k < 3; k++) { window.__shut(); window.__step(3); } log.push('дальше: ' + V.inter().map(i => i.label).join(' / ')); }
      if (f % 5 === 0 && f % 10) { const it = V.inter().find(i => /Портал/.test(i.label)); S.bag.gold = 77; const g0 = S.store.gold || 0; it.act(); window.__step(10); log.push('портал → ' + (D.cur === D.views.city ? 'город' : '?') + ', золото +' + ((S.store.gold || 0) - g0)); }
      else if (f % 10) { V.__descend(); window.__step(5); log.push('спуск на ' + V.F); }
      return log;
    }, f);
  }
  if (part === 'death') {
    await run('смерть и письмо', () => {
      const D = window.__dbg, V = D.views.dungeon, S = D.S, P = D.P, log = []; let got = 0;
      for (let k = 0; k < 6 && !got; k++) { D.go('dungeon', 1); window.__step(3); window.__draw(false); S.bag = { gold: 30, copper: 5, meat: 2 }; V.__hurt(1e9); window.__step(120); log.push((window.__open().join(',') || 'нет окна') + ' сумка ' + JSON.stringify(S.bag)); for (let q = 0; q < 3; q++) { window.__shut(); window.__step(5); } got = S.mail.length; log.push('писем ' + S.mail.length + ', где: ' + Object.keys(D.views).find(v => D.views[v] === D.cur)); if (D.cur !== D.views.home) { D.go('home'); window.__step(3); } }
      const it = D.views.home.inter().find(i => /очт/.test(i.label)); it.act(); window.__step(3); const m = document.querySelector('#modal.on'); log.push('письмо: ' + (m ? m.innerText.replace(/\n+/g, ' ').slice(0, 220) : 'нет')); if (m) { const btn = [...m.querySelectorAll('.mbtn button')][0]; btn.click(); window.__step(3); } log.push('после: писем ' + S.mail.length + ', склад медь ' + (S.store.copper || 0));
      return log;
    });
  }
  if (part === 'save') {
    await run('перед перезагрузкой', () => { const D = window.__dbg; D.S.store.gold = 777; D.S.lv = 5; D.go('city'); window.__step(5); D.P.pos.set(3, 0, 40); window.__step(40); D.save(); return [D.S.store.gold, D.S.lv, D.DB.chars.length]; });
    await p.reload(); await p.waitForTimeout(900);
    // страница file:// в проверочном браузере иногда не видит данные с первого раза: пустой список не должен затирать сохранение
    if (await p.evaluate(() => !window.__dbg)) { console.log('   браузер не отдал данные с первого раза, ждём автосохранение и открываем снова'); await p.waitForTimeout(6000); for (let k = 0; k < 5 && await p.evaluate(() => !window.__dbg); k++) { await p.reload(); await p.waitForTimeout(900); } }
    await p.evaluate(() => { window.__step(5); const b = document.querySelector('[data-play="0"]'); if (b) b.click(); window.__step(5); }); await p.waitForTimeout(300);
    await run('после перезагрузки', () => { window.__step(5); const D = window.__dbg; return D ? [D.S.store.gold, D.S.lv, D.DB.chars.length, Object.keys(D.views).find(v => D.views[v] === D.cur)] : 'игра не вошла'; });
  }
  for (const [n, r] of out) { console.log('# ' + n); if (Array.isArray(r)) for (const x of r) console.log('   ' + (Array.isArray(x) ? x.join(' | ') : x)); else console.log('   ' + r); }
  console.log('ошибки: ' + JSON.stringify([...new Set(errs)])); await b.close();
})().catch(e => { console.error('FAILED', e && e.stack || e); process.exit(1); });
