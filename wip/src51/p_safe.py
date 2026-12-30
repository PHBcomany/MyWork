# Защита сохранения: подпись без ложных тревог, сброс правленого вне игры, подпись файла переноса, спокойная сеть
import sys
s = open(sys.argv[1], encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit('защита: ожидалось %d, найдено %d: %s' % (n, c, a[:140]))
    s = s.replace(a, b)


# ---------- 1. подпись и чтение сохранения ----------
i = s.index("// Подпись сохранения ловит правку файла")
j = s.index("let S=null,C=CL[0],createC=0;", i)
s = s[:i] + r'''// ===== Подпись сохранения: ловит правку вне игры (в блокноте или в консоли браузера) =====
// Подписан сам текст. Буквы кроме латинских и знак вопроса не считаем: хранилище телефона могло записать их по-своему, а чисел это не касается.
// Ключ лежит в самой игре, поэтому это защита от простых правок. Полную защиту даёт только проверка на сервере.
const SIGK=0x5d3a91c2,SGK='dungeons.sg',BADK='dungeons.tampered';
function sigT(t){let a=0xdeadbeef^SIGK,b=0x41c6ce57^SIGK;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);if(c>126||c===63)continue;a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)}
const sealT=(t,at)=>{t=t.slice(0,-1)+',"sat":'+at+',"sig":"';return t+sigT(t)+'"}'};
function seal(d){delete d.sat;delete d.sig;if(!(d.at>0))d.at=Date.now();return sealT(JSON.stringify(d),d.at)}
// подписанный текст в память страницы. Рядом лежит время последней подписи: по нему видно, что подпись стёрли
function putS(t,at){localStorage.setItem(KEY,t);try{localStorage.setItem(SGK,String(at))}catch(e){}}
// 0: подписи нет, 1: после подписи сохраняла прежняя версия игры, она подписывать не умеет, 2: подпись верна, 3: текст правили вне игры
const sigSt=(t,d,at)=>{if(d.sig===undefined&&d.sat===undefined)return 0;if(d.sig!==undefined&&d.sat!==at)return 1;const i=t.lastIndexOf(',"sig":"');return i>0&&sigT(t.slice(0,i+8))+'"}'===t.slice(i+8).trim()?2:3};
let TAMPER=false;
// В программе для ПК и на телефоне есть вторая копия сохранения в файле: берём более свежую из двух
{const ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}},sg=+ls(SGK)||0,was=ls(BADK),rd=f=>{try{const t=f(),d=JSON.parse(t||'null');if(!d||!Array.isArray(d.chars))return null;
  let s=sigSt(t,d,d.at);if(!s&&sg&&d.at===sg)s=3;return s===3&&t===was?null:{t,d,s}}catch(e){return null}};
 const a=rd(()=>localStorage.getItem(KEY)),b=window.dgSave?rd(()=>window.dgSave.get()):null,q=a&&b?(+b.d.at||0)>(+a.d.at||0)?b:a:a||b,z=a&&a.s===3?a:b&&b.s===3?b:null;
 // правили хотя бы одну из двух копий: прогресс на этом устройстве начинается заново. Правленый текст остаётся рядом, второй раз за него не наказывают
 if(z){TAMPER=true;try{localStorage.setItem(BADK,z.t)}catch(e){}DB={chars:[],cur:-1,at:Date.now()};const t=seal(DB);try{putS(t,DB.at)}catch(e){}if(window.dgSave)try{window.dgSave.put(t)}catch(e){}}
 else if(q)DB=q.d;delete DB.sat;delete DB.sig}
''' + s[j:]
rep("DB.at=Date.now();if(TAMPER&&DB.acc)DB.acc.tam=1;const t=seal(DB);try{localStorage.setItem(KEY,t)}catch(e){}", "DB.at=Date.now();const t=seal(DB);try{putS(t,DB.at)}catch(e){}")
i = s.index("if(TAMPER){const f=()=>LDN")
j = s.index("\n", i)
s = s[:i] + '''if(TAMPER){const f=()=>LDN?setTimeout(f,300):modal('Прогресс сброшен','<p>Сохранение на этом устройстве изменили вне игры, поэтому игра начинается заново.</p><p class="sm dim">Прежняя копия осталась в памяти игры.</p>',[['Понятно',null]]);setTimeout(f,900)}''' + s[j:]

# ---------- 2. перенос героев ----------
# запасная копия перед переносом тоже подписана: прежние версии игры её читают как раньше
rep("save();const was=JSON.stringify(DB),n=JSON.parse(was);let sel=0;", "save();const was=seal(DB),n=JSON.parse(was);let sel=0;")
rep("save();const was=JSON.stringify(DB),n=JSON.parse(JSON.stringify(bk.d)),", "save();const was=seal(DB),n=JSON.parse(JSON.stringify(bk.d)),")
rep("d=b&&JSON.parse(b.t);if(d&&Array.isArray(d.chars)&&d.chars.length)bk={at:+b.at||0,d}", "d=b&&JSON.parse(b.t);if(d&&Array.isArray(d.chars)&&d.chars.length&&sigSt(b.t,d,d.at)!==3)bk={at:+b.at||0,d}")
# файл с героями подписан так же. Файлы прежних версий подписи не знают, их принимаем
rep("async function toFile(send){const p=pack(),t=JSON.stringify(p),", "async function toFile(send){const p=pack(),t=sealT(JSON.stringify(p),p.now),")
rep("function read(t,near){let p=null;try{p=JSON.parse(t)}catch(e){}if(p&&Array.isArray(p.chars))",
    "function read(t,near){let p=null;try{p=JSON.parse(t)}catch(e){}if(p&&!near){const raw=Array.isArray(p.chars),q=sigSt(t.trim(),p,raw?p.at:p.now);if(q===3||!raw&&p.g==='dungeons'&&q!==2&&(q||(p.v|0)>50))throw new Error('Этот файл правили вне игры, поэтому герои из него не переносятся')}if(p&&Array.isArray(p.chars))")
# облачное сохранение пишет тот же подписанный текст
rep("DB=d;accNorm();try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}", "DB=d;accNorm();try{const t=seal(DB);putS(t,DB.at)}catch(e){}")
rep("try{localStorage.setItem(KEY,t);ok=true}catch(e){}", "try{putS(t,n.at);ok=true}catch(e){}")

# ---------- 3. сеть ----------
# вид друга перестраивается не чаще, чем раз в 0,7 секунды: поток чужих сообщений не тормозит игру
rep("if(p.key!==key){p.key=key;junk(p)}if(p.lbl!==lb)", "p.nk=key;if(p.key!==key)fresh1(p);if(p.lbl!==lb)")
rep("  function drop(p){if(p.h&&p.h.parent){", "  function fresh1(p){const n=performance.now();if(p.key===p.nk||n-(p.kt||-1e4)<700)return;p.kt=n;p.key=p.nk;junk(p)}\n  function drop(p){if(p.h&&p.h.parent){")
rep("  function place(p,here,dt){if(!p.h){", "  function place(p,here,dt){if(p.key!==p.nk)fresh1(p);if(!p.h){")

# ---------- 4. номер версии ----------
rep("const GAMEV=50;", "const GAMEV=51;")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('защита: готово', len(s))
