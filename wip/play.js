// общее для проверок вдвоём на настоящих устройствах: окно игры через отладочный порт, шаги обычными кнопками
let pw; try { pw = require('playwright-core'); } catch (e) { pw = require('playwright'); }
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
const till = async (p, f, arg, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await p.evaluate(f, arg).catch(() => null); if (v) return v; await wait(300); } return null; };
const text = (p, q) => p.evaluate(q => { const e = document.querySelector(q); return e ? e.innerText.replace(/\s*\n+\s*/g, ' / ').trim() : 'НЕТ'; }, q);
const press = (p, sel, re) => p.evaluate(([sel, re]) => { const e = [...document.querySelectorAll(sel)].find(x => x.getBoundingClientRect().width > 2 && (!re || new RegExp(re).test(x.textContent))); if (!e) return false; e.click(); return true; }, [sel, re || '']);
const hint = p => p.evaluate(() => [...document.querySelectorAll('.hint.on')].filter(e => e.getBoundingClientRect().width).map(e => e.textContent.trim()).join(' | '));
// новый герой на низком качестве: на машине проверки нет видеокарты
async function hero(p, name, cls) {
  await p.evaluate(() => { localStorage.setItem('dungeons.set', JSON.stringify({ gfx: 'low' })); location.reload(); }).catch(() => { }); await wait(6000);
  await till(p, () => !!document.querySelector('#clist .cbtn'));
  await p.evaluate(([n, c]) => { document.querySelector(`#clist .cbtn[data-i="${c}"]`).click(); document.querySelector('#cname').value = n; document.querySelector('#cnew').requestSubmit(); }, [name, cls]);
  return till(p, () => document.querySelector('#ui-home').classList.contains('on'));
}
const key = (p, code, type) => p.evaluate(([code, type]) => dispatchEvent(new KeyboardEvent(type, { code, key: code.replace('Key', '').toLowerCase(), bubbles: true })), [code, type]);
// идём, пока не появится нужная подсказка действия
async function walk(p, code, re, ms = 120000) { await key(p, code, 'keydown'); const t = Date.now(); let h = ''; while (Date.now() - t < ms) { h = await hint(p); if (re.test(h)) break; await wait(150); } await key(p, code, 'keyup'); return h; }
// из двора через столицу на первый этаж
async function toDungeon(p, log) {
  log('камень телепорта:', await walk(p, 'KeyS', /елепорт/)); await press(p, '.hint.on'); await till(p, () => document.querySelector('#ui-city').classList.contains('on')); await wait(2500);
  log('портал в столице:', await walk(p, 'KeyD', /Портал/)); await press(p, '.hint.on'); await wait(700); await press(p, '#modal button', 'подземелья'); await wait(700); log('камень подземелий:', (await text(p, '#modal .mbtn'))); return true;
}
const inDungeon = p => till(p, () => document.querySelector('#ui-dungeon').classList.contains('on') && document.querySelector('#floor').textContent);
module.exports = { attach, wait, till, text, press, hint, hero, key, walk, toDungeon, inDungeon };
