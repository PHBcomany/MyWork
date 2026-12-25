// телефон берёт цветные смайлы у сервисов Google. Если те в этот миг перезапускаются, система закрывает и игру.
// Проверяем обе стороны: сама игра этот шрифт не держит, а со смайлами на странице держала бы
const { execSync } = require('child_process'), fs = require('fs');
const { attachPhone, wait } = require('../play.js');
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return String((e && e.stdout) || e); } };
const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync('shots/emoji.txt', s + '\n'); };
const held = () => {
  const L = sh('adb shell dumpsys activity providers').split('\n'), out = new Set(); let name = '';
  for (const s of L) { const m = /ContentProviderRecord\{\S+ \S+ ([^}]+)\}/.exec(s); if (m) name = m[1]; if (/com\.phb\.dungeons/.test(s) && !/com\.phb\.dungeons/.test(name)) out.add(name + ' <- ' + s.trim().slice(0, 120)); }
  return out.size ? [...out].join('\n    ') : 'ничего чужого';
};
(async () => {
  sh('adb shell am start -W -n com.phb.dungeons/.MainActivity'); await wait(9000);
  const errs = [], { p } = await attachPhone(async () => { sh('adb forward tcp:9333 localabstract:webview_devtools_remote_' + sh('adb shell pidof com.phb.dungeons').trim()); return (await fetch('http://127.0.0.1:9333/json')).json(); }, errs, 'телефон');
  log('WebView:', await p.evaluate(() => navigator.userAgent)); log('экран игры:', await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 120)));
  await wait(4000); log('игра без смайлов держит:\n    ' + held());
  await p.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;font-size:40px;background:#fff'; d.textContent = '\u{1FA93}\u{1F34E}\u{1F52E}\u2696\uFE0F'; document.body.append(d); }); await wait(7000);
  log('добавили на страницу смайлы, держит:\n    ' + held()); fs.writeFileSync('shots/emoji.png', execSync('adb exec-out screencap -p', { maxBuffer: 1 << 28 }));
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 400))).finally(() => process.exit(0));
