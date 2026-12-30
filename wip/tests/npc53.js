// npc53.js <страница> <папка> : распорядитель арены в столице, гонг, окно, вход в бой настоящими нажатиями, возвращение
const { start } = require('./arl53.js'), fs = require('fs'); const [, , page, dir, gfx = 'high'] = process.argv; fs.mkdirSync(dir, { recursive: true });
(async () => { const T = await start(page, { size: '1280x720', cls: 4, lv: 12, gfx });
  await T.ev(() => { const D = __dbg; D.go('city', 'tp'); __adv(90); D.P.pos.x = 8.4; D.P.pos.z = 80.1; D.P.face = Math.PI; document.querySelector('#toast').innerHTML = ''; __adv(150); }); await T.shot(dir + '/npc.png');
  T.is('подсказка у распорядителя', /Арена: Распорядитель Ратмир/.test(await T.ev(() => document.querySelector('#chint').textContent)), await T.ev(() => document.querySelector('#chint').textContent));
  await T.p.keyboard.press('f'); await T.adv(.5); await T.shot(dir + '/npcwin.png'); T.is('окно открылось', await T.ev(() => !!document.querySelector('#modal.on #arw')));
  await T.p.keyboard.press('Escape'); await T.adv(.2); T.is('окно закрылось', await T.ev(() => !document.querySelector('#modal.on')));
  await T.p.keyboard.press('m'); await T.w(400); await T.adv(.3); await T.w(300); await T.shot(dir + '/map.png'); await T.p.keyboard.press('Escape'); await T.adv(.2);
  await T.p.keyboard.press('f'); await T.adv(.3); await T.p.click('[data-an="2"]'); await T.p.click('#modal .mbtn button'); for (let i = 0; i < 12; i++) { await T.w(120); await T.adv(.2); }
  T.is('бой 2 на 2 начался', await T.ev(() => { const A = __dbg.views.arena.AN; return A && A.n === 2 && __dbg.cur === __dbg.views.arena; })); await T.adv(4); await T.shot(dir + '/f2.png');
  await T.p.keyboard.press('Escape'); await T.adv(.2); console.log(await T.ev(() => document.querySelector('#modal').innerText.replace(/\n+/g, ' / '))); await T.shot(dir + '/quit.png');
  await T.ev(() => [...document.querySelectorAll('#modal button')].find(b => /Сдаться/.test(b.textContent)).click()); await T.adv(4); await T.shot(dir + '/lost.png'); console.log(await T.ev(() => document.querySelector('#modal').innerText.replace(/\n+/g, ' / ')));
  await T.ev(() => [...document.querySelectorAll('#modal button')].find(b => /столиц/.test(b.textContent)).click()); for (let i = 0; i < 10; i++) { await T.w(120); await T.adv(.2); }
  T.is('вернулись в столицу', await T.ev(() => __dbg.cur === __dbg.views.city)); console.log(await T.ev(() => JSON.stringify([__dbg.P.pos.x.toFixed(1), __dbg.P.pos.z.toFixed(1), __dbg.S.arn]))); await T.shot(dir + '/back.png'); await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
