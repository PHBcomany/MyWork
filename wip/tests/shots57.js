// shots57.js <страница> <папка> <pc|phone> <какие через запятую> : снимки игры для магазинов. Компьютер 1920×1080, телефон 1920×1080 (640×360 в тройной чёткости)
const L = require('./arl53.js'), fs = require('fs'); const [, , page, dir, kind = 'pc', what = 'dun'] = process.argv; fs.mkdirSync(dir, { recursive: true });
const phone = kind === 'phone';
module.exports = { L, fs, page, dir, phone, what: what.split(',') };
