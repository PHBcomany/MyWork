// сценарий на Windows: установленная игра запущена с отладочным портом, клавиши и мышь идут через неё
let pw; try { pw = require('playwright-core'); } catch (e) { pw = require('playwright'); }
const { chromium } = pw;
const { execFileSync, spawn } = require('child_process');
const fs = require('fs');
const { draw, till, toDungeon, press, inDungeon } = require('../play.js');
const EXE = process.argv[2], wait = ms => new Promise(r => setTimeout(r, ms)), t0 = Date.now(), errs = [];
const log = (...a) => { const s = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + a.join(' '); console.log(s); fs.appendFileSync('shots/win.txt', s + '\n'); };
const ps = c => execFileSync('powershell', ['-NoProfile', '-Command', c], { encoding: 'utf8' }).trim();
const count = () => ps("@(Get-Process Dungeons -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowTitle }).Count");
const desk = name => { ps(`Add-Type -AssemblyName System.Windows.Forms,System.Drawing; $b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; $i=New-Object System.Drawing.Bitmap $b.Width,$b.Height; $g=[System.Drawing.Graphics]::FromImage($i); $g.CopyFromScreen(0,0,0,0,$i.Size); $i.Save("$pwd\\shots\\win_${name}.png")`); log('снимок', name); };
let b, p;
async function start() {
  spawn(EXE, ['--remote-debugging-port=9333'], { detached: true, stdio: 'ignore' }).unref();
  for (let i = 0; i < 60; i++) { try { b = await chromium.connectOverCDP('http://127.0.0.1:9333'); p = b.contexts()[0].pages()[0]; if (p) break; } catch (e) { } await wait(1000); }
  if (!p) throw new Error('окно игры не появилось');
  p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) errs.push(m.type() + ': ' + m.text().slice(0, 300)); });
  await p.waitForLoadState(); { const t = Date.now(); await till(p, ready, null, 90000); log('экран загрузки ушёл через', ((Date.now() - t) / 1000).toFixed(1), 'с'); } await wait(3000);
}
const hold = async (k, ms) => { await p.keyboard.down(k); await wait(ms); await p.keyboard.up(k); await wait(300); };
const hint = () => p.evaluate(() => [...document.querySelectorAll('.hint.on')].map(e => e.textContent.trim()).filter(Boolean).join(' | '));
const fps = (s = 5) => p.evaluate(s => new Promise(r => { let n = 0; const t = performance.now(); (function f() { n++; const d = performance.now() - t; d < s * 1000 ? requestAnimationFrame(f) : r((n / d * 1000).toFixed(1)); })(); }), s);
const ready = () => { const l = [...document.querySelectorAll('#load')].pop(); return !!l && !l.classList.contains('on'); };
const size = () => p.evaluate(() => `${innerWidth}x${innerHeight} экран ${screen.width}x${screen.height}`);
(async () => {
  await start();
  log('страница', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), x = g && g.getExtension('WEBGL_debug_renderer_info'); return JSON.stringify({ ua: navigator.userAgent, gl: x && g.getParameter(x.UNMASKED_RENDERER_WEBGL), touch: document.body.classList.contains('touch') }); }));
  log('окно', await size()); desk('start');
  await p.fill('#cname', 'Tester'); await p.click('#cnew button:has-text("Создать")'); await wait(1500); await till(p, ready, null, 120000); await wait(3000); desk('city'); log('кадров в секунду, столица', await fps());
  ps("Add-Type -AssemblyName System.Windows.Forms; (New-Object -ComObject WScript.Shell).AppActivate('Данженс') | Out-Null; Start-Sleep -Milliseconds 500; [System.Windows.Forms.SendKeys]::SendWait('{F11}')"); await wait(2500); log('после F11', await size()); desk('full');
  ps("Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SendKeys]::SendWait('{F11}')"); await wait(2000); log('ещё раз F11', await size());
  // пока идём, рисование выключено: без видеокарты герой шёл бы несколько минут
  await draw(p, false); await toDungeon(p, log); await press(p, '#modal .mbtn button', 'Войти на'); await wait(1500); await press(p, '#modal .mbtn button', 'Да, без свитка'); log('подземелье:', await inDungeon(p)); await till(p, ready); await draw(p, true); await wait(6000); desk('dungeon');
  await p.mouse.move(700, 300); await p.mouse.down(); await wait(6000); desk('fight'); await p.mouse.up(); for (let i = 1; i < 6; i++) { await p.keyboard.press('Digit' + i); await wait(1200); } desk('skills'); await p.keyboard.press('KeyK'); await wait(5000); desk('moves'); await p.keyboard.press('KeyK'); await wait(800); log('кадров в секунду, подземелье', await fps());
  spawn(EXE, [], { detached: true, stdio: 'ignore' }).unref(); await wait(6000); log('окон игры после второго запуска:', count());
  await b.close().catch(() => { }); ps("Get-Process Dungeons | ForEach-Object { $_.CloseMainWindow() | Out-Null }"); await wait(5000); log('окон после закрытия:', count());
  p = null; await start(); await wait(2000); desk('again'); log('герой на месте:', await p.evaluate(() => document.body.innerText.includes('Tester') ? 'да' : 'НЕТ'));
  log('ошибки страницы:', errs.length ? '\n' + [...new Set(errs)].join('\n') : 'нет');
})().catch(e => { log('СБОЙ', e.stack || e); try { desk('fail'); } catch (_) { } log('ошибки', [...new Set(errs)].join('\n')); }).finally(() => { try { ps("Get-Process Dungeons -ErrorAction SilentlyContinue | Stop-Process -Force"); } catch (e) { } process.exit(0); });
