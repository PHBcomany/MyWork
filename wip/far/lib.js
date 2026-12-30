// общее для проверок игры через Интернет: окно «Играть вместе», вкладка «Далеко», коды
const fs = require('fs'), path = require('path'); const { wait, till, text, press, key } = require('../play.js');
// читаем адреса из кода тем же способом, что и игра. Сами адреса в журнал не пишем, только какие они
const src = fs.readFileSync(path.join(__dirname, 'far.js'), 'utf8'), FAR = new Function('window', 'GAMEV', src + ';return FAR')({}, 0);
const kinds = c => { const o = FAR.read(c); return o ? o.L.map(x => (x.s ? 'внешний' : 'домашний') + (x.ip.includes(':') ? ' v6' : '') + ' ' + x.ip.split(/[.:]/).slice(0, 2).join('.') + '.*').join(', ') : 'КОД НЕ ЧИТАЕТСЯ'; };
const openFar = async p => { if (!await p.evaluate(() => !!document.querySelector('#tg'))) { await key(p, 'KeyO', 'keydown'); await wait(1500); } await press(p, '#tg [data-a="v1"]'); await wait(400); };
const code = p => till(p, () => { const e = document.querySelector('.tfk'); return e && e.textContent.trim(); }, null, 25000);
const toasts = p => p.evaluate(() => [...document.querySelectorAll('#toast div')].map(e => e.textContent).join(' / '));
const friends = p => p.evaluate(() => { const L = [...document.querySelectorAll('#tg .tgr b')].map(e => e.textContent); return L.length ? L.join(', ') : ''; });
// зовём: код приглашения. Отвечаем: код ответа. Вставляем ответ и ждём друг друга
const invite = async p => { await openFar(p); await press(p, '#tg [data-a="fi"]'); return code(p); };
const reply = async (p, c) => { await openFar(p); await p.evaluate(c => { document.querySelector('#tfj').value = c; }, c); await press(p, '#tg [data-a="fj"]'); return code(p); };
const take = async (p, c) => { await p.evaluate(c => { document.querySelector('#tfa').value = c; }, c); return press(p, '#tg [data-a="fa"]'); };
const met = (p, ms = 60000) => till(p, () => { const e = document.querySelector('#tg .tgr b'); return e && e.textContent; }, null, ms);
module.exports = { FAR, kinds, openFar, code, toasts, friends, invite, reply, take, met };
