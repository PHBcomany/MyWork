// Проверка подписи сохранения и сброса подделанного сохранения.
// Запуск: node verify.js <путь к копии game/index.html с отладкой> <путь к three.min.js>
// Нужны: playwright (с Chromium), three@0.128.0. Игра грузит three с CDN, здесь файл подменяется локальным.
// Отладочная копия: после строки "let S=null,C=CL[0],createC=0;" добавьте
// window.__dbg=()=>DB; window.__ns=newState; window.__save=()=>save(); window.__tam=()=>TAMPER;
const { chromium } = require('playwright');
const [gamePath, threePath] = process.argv.slice(2);
if (!gamePath || !threePath) { console.error('usage: node verify.js <instrumented index.html> <three.min.js>'); process.exit(1); }
const KEY = 'dungeons.v2';
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.route('https://cdnjs.cloudflare.com/**', r => r.fulfill({ path: threePath, contentType: 'application/javascript' }));
  const page = await ctx.newPage();
  const heroes = () => page.evaluate(() => __dbg().chars.length);
  const warned = () => page.evaluate(() => document.body.innerText.includes('изменено вне игры'));
  const backup = () => page.evaluate(() => !!localStorage.getItem('dungeons.tampered'));
  await page.goto('file://' + gamePath); await page.waitForTimeout(1200);
  await page.evaluate(() => { const d = __dbg(); d.chars.push(__ns(0)); d.cur = 0; __save(); });
  await page.reload(); await page.waitForTimeout(2000);
  console.log('A legit save kept: heroes =', await heroes(), 'warned =', await warned());
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('dungeons.v2')); d.chars[0].store.gold = 999999; localStorage.setItem('dungeons.v2', JSON.stringify(d)); });
  await page.reload(); await page.waitForTimeout(4000);
  console.log('B gold edited outside game: heroes =', await heroes(), 'warned =', await warned(), 'backup kept =', await backup());
  await page.reload(); await page.waitForTimeout(3000);
  console.log('C next launch after reset: heroes =', await heroes(), 'warned =', await warned());
  await page.evaluate(() => { const d = __dbg(); d.chars.push(__ns(0)); d.cur = 0; __save(); });
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('dungeons.v2')); delete d.sig; localStorage.setItem('dungeons.v2', JSON.stringify(d)); });
  await page.reload(); await page.waitForTimeout(4000);
  console.log('D signature stripped: heroes =', await heroes(), 'warned =', await warned());
  await browser.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
