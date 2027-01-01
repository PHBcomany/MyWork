# p_era.py <игра> <итог> : общий сброс героев один раз (версия 57) и строгая подпись сохранения
import sys
sys.path.insert(0, '/tmp/qa/town/src57b')
from lib import Doc
d = Doc(sys.argv[1], 'p_era')

# ---- сохранение лежит под новым именем и помнит, с какого сброса оно начато ----
d.rep("const KEY='dungeons.v2';\n", """// С версии 57 у всех игроков игра начинается заново. Номер сброса лежит в самом сохранении, поэтому сброс бывает один раз,
// даже если память страницы пропала, а копия в файле цела. Имя тоже новое: прежние версии игры это сохранение не портят
const KEY='dungeons.v3',OLDK='dungeons.v2',ARCK='dungeons.before57',ERA=1,ERAV=57,newEra=d=>(d.ep|0)>=ERA;
""")
d.rep("// Ключ лежит в самой игре, поэтому это защита от простых правок. Полную защиту даёт только проверка на сервере.\nconst SIGK=0x5d3a91c2,SGK='dungeons.sg',BADK='dungeons.tampered';",
      "// Ключ лежит в самой игре, поэтому это защита от простых правок. Полную защиту даёт только проверка на сервере.\nconst SIGK=0x5d3a91c2,BADK='dungeons.tampered';")
d.rep("function seal(d){delete d.sat;delete d.sig;if(!(d.at>0))d.at=Date.now();return sealT(JSON.stringify(d),d.at)}",
      "function seal(d){delete d.sat;delete d.sig;d.ep=ERA;if(!(d.at>0))d.at=Date.now();return sealT(JSON.stringify(d),d.at)}")
d.rep("""// подписанный текст в память страницы. Рядом лежит время последней подписи: по нему видно, что подпись стёрли
function putS(t,at){localStorage.setItem(KEY,t);try{localStorage.setItem(SGK,String(at))}catch(e){}}
""", """// подписанный текст в память страницы. Если места нет, оно нужнее новому прогрессу, чем копиям времён до сброса
function putS(t){for(const k of['dungeons.back',ARCK,OLDK,''])try{localStorage.setItem(KEY,t);return}catch(e){if(!k)throw e;localStorage.removeItem(k)}}
""")
d.cut("let TAMPER=false;\n", "let S=null,C=CL[0],createC=0;", """let TAMPER=false,ANEW=false;
// В программе для ПК и на телефоне есть вторая копия сохранения в файле: берём более свежую из двух
{const ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}},was=ls(BADK),rd=f=>{try{const t=f(),d=JSON.parse(t||'null');if(!d||!Array.isArray(d.chars))return null;
  const s=newEra(d)?sigSt(t,d,d.at):-1;return s>=0&&s!==2&&t===was?null:{t,d,s}}catch(e){return null}};
 const L=[rd(()=>ls(KEY)),window.dgSave?rd(()=>window.dgSave.get()):null].filter(x=>x),q=L.filter(x=>x.s===2).sort((a,b)=>(+b.d.at||0)-(+a.d.at||0))[0];
 // правили хотя бы одну из двух копий: прогресс на этом устройстве начинается заново. Правленый текст остаётся рядом, второй раз за него не наказывают.
 // Копию, которую после подписи сохранила совсем старая версия, не берём, пока есть вторая, целая
 const z=L.find(x=>x.s===0||x.s===3||x.s===1&&!q);
 if(z){TAMPER=true;try{localStorage.setItem(BADK,z.t)}catch(e){}DB={chars:[],cur:-1,at:Date.now()};const t=seal(DB);try{putS(t)}catch(e){}if(window.dgSave)try{window.dgSave.put(t)}catch(e){}}
 else if(q)DB=q.d;
 else{const o=[rd(()=>ls(OLDK)),...L].find(x=>x&&x.s<0&&x.d.chars.length);
  // общий сброс: прежнее сохранение уходит в архив, настройки остаются
  if(o){ANEW=true;try{localStorage.setItem(ARCK,o.t);localStorage.removeItem(OLDK);localStorage.removeItem('dungeons.ad')}catch(e){}try{putS(seal(DB))}catch(e){}}}
 DB.ep=ERA;delete DB.sat;delete DB.sig}
""")
d.rep("const t=seal(DB);try{putS(t,DB.at)}catch(e){}if(window.dgSave)try{window.dgSave.put(t)}catch(e){}if(typeof MP!=='undefined')MP.mark()}",
      "const t=seal(DB);try{putS(t)}catch(e){}if(window.dgSave)try{window.dgSave.put(t)}catch(e){}if(typeof MP!=='undefined')MP.mark()}")

# ---- перенос героев: только из сохранений после сброса и только с верной подписью ----
d.rep("const BKEY='dungeons.back',", "const BKEY='dungeons.back3',")
d.cut(" function read(t,near){let p=null;", "  if((p.v|0)>GAMEV)throw", """ const OLDH=`Эти герои из прежней версии. С версии ${ERAV} все начинают заново, поэтому перенести их нельзя`;
 function read(t,near){let p=null;try{p=JSON.parse(t)}catch(e){}const raw=!!p&&Array.isArray(p.chars),db=raw?p:p&&p.g==='dungeons'&&p.k==='heroes'&&isO(p.db)&&Array.isArray(p.db.chars)?p.db:null;
  if(!db)throw new Error('Это не файл с героями Данженса');
  if(!newEra(db))throw new Error(OLDH);
  if(!near&&sigSt(t.trim(),p,raw?p.at:p.now)!==2)throw new Error('Этот файл правили вне игры, поэтому герои из него не переносятся');
  if(raw)p={g:'dungeons',k:'heroes',v:0,db};
""")
d.rep("if(d&&Array.isArray(d.chars)&&d.chars.length&&sigSt(b.t,d,d.at)!==3)bk=", "if(d&&Array.isArray(d.chars)&&d.chars.length&&newEra(d)&&sigSt(b.t,d,d.at)===2)bk=")
d.rep("  try{putS(t,n.at);ok=true}catch(e){}", "  try{putS(t);ok=true}catch(e){}")
d.rep("Сначала обновите игру`);return}if(n<1||n>900)return;", "Сначала обновите игру`);return}if((r.v|0)<ERAV){toast(OLDH);return}if(n<1||n>900)return;")

# ---- окно при первом запуске ----
d.rep("if(TAMPER){const f=()=>LDN?setTimeout(f,300):modal(", """if(ANEW){const f=()=>LDN?setTimeout(f,300):modal('Все начинают заново',`<p>Некоторые сохранения правили вне игры. Чтобы все снова были на равных, с версии ${ERAV} каждый игрок начинает сначала: герои, двор, печати и рейтинг арены теперь новые.</p><p class="sm dim">Настройки остались прежними.</p>`,[['Начать',null]]);setTimeout(f,900)}
if(TAMPER){const f=()=>LDN?setTimeout(f,300):modal(""")

# ---- номер версии ----
d.rep("const GAMEV=56,GAMEU=1;", "const GAMEV=57,GAMEU=0;")
d.rep("Версия игры: ${GAMEV}.${GAMEU}${", "Версия игры: ${GAMEV}${GAMEU?'.'+GAMEU:''}${")
d.save(sys.argv[2])
print('сброс и подпись: готово')
