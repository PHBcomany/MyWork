// Проверка подписи сохранения. Запуск: node verify.js <путь к game/index.html> <путь к three.min.js>
// Нужны: playwright (с Chromium), three@0.128.0. Игра сама грузит three с CDN, здесь файл подменяется локальным.
// Чтобы видеть внутренние переменные, сначала создайте копию игры, где после строки "let S=null,C=CL[0],createC=0;"
// добавлены window.__dbg=()=>DB; window.__ns=newState; window.__save=()=>save(); window.__tam=()=>TAMPER;
const { chromium } = require('playwright');
const [gamePath, threePath] = process.argv.slice(2);
if (!gamePath || !threePath) { console.error('usage: node verify.js <instrumented index.html> <three.min.js>'); process.exit(1); }
const KEY = 'dungeons.v2';
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.route('https://cdnjs.cloudflare.com/**', r => r.fulfill({ path: threePath, contentType: 'application/javascript' }));
  const page = await ctx.newPage();
  const state = () => page.evaluate(() => ({ tam: __tam(), gold: __dbg().chars[0] && __dbg().chars[0].store.gold, accGold: __dbg().acc && __dbg().acc.gold, tamFlag: __dbg().acc && __dbg().acc.tam, sig: !!__dbg().sig }));
  const warned = () => page.evaluate(() => document.body.textContent.includes('изменено вне игры'));
  await page.goto('file://' + gamePath); await page.waitForTimeout(1200);
  await page.evaluate(() => { const d = __dbg(); d.chars.push(__ns(0)); d.cur = 0; __save(); });
  await page.reload(); await page.waitForTimeout(2000);
  console.log('A legit reload:', JSON.stringify(await state()), 'warned:', await warned());
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem(KEY)); d.chars[0].store.gold = 999999; localStorage.setItem(KEY, JSON.stringify(d)); });
  await page.reload(); await page.waitForTimeout(4000);
  console.log('B gold edited outside the game:', JSON.stringify(await state()), 'warned:', await warned());
  await page.evaluate(() => __save());
  await page.reload(); await page.waitForTimeout(3000);
  console.log('C after next save (flag kept in account):', JSON.stringify(await state()));
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem(KEY)); delete d.sig; localStorage.setItem(KEY, JSON.stringify(d)); });
  await page.reload(); await page.waitForTimeout(3000);
  console.log('D signature stripped:', JSON.stringify(await state()), 'warned:', await warned());
  await page.evaluate(() => __save());
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem(KEY)); d.acc.gold = 1e15; localStorage.setItem(KEY, JSON.stringify(d)); });
  await page.reload(); await page.waitForTimeout(2000);
  console.log('E absurd account gold on load:', JSON.stringify(await state()));
  await browser.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
