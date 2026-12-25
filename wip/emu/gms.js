// node wip/emu/gms.js <название сборки> : сервисы Google перезапускаются при открытой игре, игра должна остаться на экране.
// Системный браузер берёт у них шрифты при каждом запуске. Пока связь «жёсткая» (s больше нуля), Android закрывает игру вместе с ними.
const { execSync } = require('child_process'), fs = require('fs');
const sh = c => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return String((e && e.stdout) || ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms)), name = process.argv[2] || 'сборка';
const log = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync('shots/gms.txt', s + '\n'); };
const pid = () => sh('adb shell pidof com.phb.dungeons').trim();
const link = () => { let on = false; for (const s of sh('adb shell dumpsys activity providers').split('\n')) { const m = /ContentProviderRecord\{\S+ \S+ ([^}]+)\}/.exec(s); if (m) on = /fonts\.provider/.test(m[1]); const q = on && /com\.phb\.dungeons\S* s(\d+)\/(\d+) u(\d+)\/(\d+)/.exec(s); if (q) return `s${q[1]} u${q[3]}`; } return 'нет'; };
(async () => {
  for (const after of [5, 12, 25]) {
    sh('adb shell am force-stop com.phb.dungeons'); await wait(2500); sh('adb logcat -c'); sh('adb shell am start -W -n com.phb.dungeons/.MainActivity');
    const t0 = Date.now(), L = []; let last = ''; while (Date.now() - t0 < after * 1000) { const k = link(); if (k !== last) { L.push(((Date.now() - t0) / 1000).toFixed(1) + 'с ' + k); last = k; } await wait(500); }
    const a = pid(); if (!a) { log(`${name}: игра не запустилась`); continue } const g = sh('adb shell pidof com.google.android.gms.persistent com.google.android.gms').trim(); sh(`adb shell kill -9 ${g}`); await wait(4000); const b = pid();
    log(`${name}: связь с сервисами по времени: ${L.join(', ')}. Через ${after} с сервисы Google закрыты (${g ? 'да' : 'не нашлись'}): ${a && a === b ? 'игра осталась' : 'ИГРА ЗАКРЫЛАСЬ'}`);
    log('   ' + (sh('adb logcat -d -v time').split('\n').filter(s => /Killing.*dungeons/.test(s)).map(s => s.slice(0, 220)).join('\n   ') || 'система игру не закрывала')); await wait(9000);
  }
})().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 400))).finally(() => process.exit(0));
