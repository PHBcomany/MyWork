# p_ads.py <вход> <выход> : реклама на каждом третьем переходе (только в приложении, где её умеет показать сама программа).
# Номер версии не меняется: правила, мир и сохранение те же, сборки с рекламой и без неё играют вместе
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'ads')
js = open(os.path.join(H, 'ads57.js'), encoding='utf-8').read().rstrip('\n')
# звук: пока идёт реклама, игра молчит и не просыпается от касания
d.rep("document.addEventListener('visibilitychange',()=>{if(ac)try{document.hidden?ac.suspend():on&&ac.resume()}catch(e){}});",
      "let hsh=0;document.addEventListener('visibilitychange',()=>{if(ac)try{document.hidden?ac.suspend():on&&!hsh&&ac.resume()}catch(e){}});")
d.rep("const wake=()=>{init();if(ac&&ac.state==='suspended')ac.resume()}", "const wake=()=>{if(hsh)return;init();if(ac&&ac.state==='suspended')ac.resume()}")
d.rep("get on(){return on},setVol(v){", "get on(){return on},hush(v){hsh=v?1:0;if(ac)try{hsh?ac.suspend():on&&!document.hidden&&ac.resume()}catch(e){}},setVol(v){")
# экран загрузки: сначала реклама, потом новое место
d.rep("function loadS(t,fn){if(LDN&&LDN!==3)return;LDN=1;LDH=0;const my=++LDT;loadOn(t);P.hold=false;",
      js + "\nfunction loadS(t,fn,ad){if(LDN&&LDN!==3)return;LDN=1;LDH=0;const my=++LDT;loadOn(t);P.hold=false;if(ad){ADV.show(()=>{LDN=0;loadS(t,fn)});return}")
d.rep("let LDN=0,LDT=0,LDH=0;", "let LDN=0,LDT=0,LDH=0,HLD=0;")
d.rep("if(LDH){try{MP.tick(dt)}catch(e){}return}", "if(LDH||HLD){try{MP.tick(dt)}catch(e){}return}")
d.rep("&&!P.dead&&!LDH){RUNT+=dt;", "&&!P.dead&&!LDH&&!HLD){RUNT+=dt;")
# переходы между двором, столицей и подземельем. На арену реклама не мешает: там все начинают вместе
d.rep("if(v!=='dungeon'&&SEEN[v])go(v,arg);else loadS(t,()=>{SEEN[v]=1;go(v,arg)})}",
      "const ad=v!=='arena'&&!LDN&&!!cur&&!!cur.walk&&ADV.hop('t',v==='dungeon'&&MP.friends().length>0);if(v!=='dungeon'&&SEEN[v]&&!ad)go(v,arg);else loadS(t,()=>{SEEN[v]=1;go(v,arg)},ad)}")
# следующий этаж
d.rep("function descend(){loadS(`${biome(F+1).n}: этаж ${F+1}`,()=>{const b0=B;build(F+1,1);toast(B!==b0?`Этаж ${F}: ${B.n}`:`Этаж ${F}: враги стали сильнее`)})}",
      "function descend(){const ad=!LDN&&ADV.hop('f',CO.list.length>0);loadS(`${biome(F+1).n}: этаж ${F+1}`,()=>{const b0=B;build(F+1,1);toast(B!==b0?`Этаж ${F}: ${B.n}`:`Этаж ${F}: враги стали сильнее`)},ad)}")
# площадка в браузере даёт облако вместо файла: это всё ещё страница, а не программа
d.rep("phone=()=>!!window.Capacitor||!window.dgSave&&isTouch()", "phone=()=>!!window.Capacitor||(!window.dgSave||window.dgWeb)&&isTouch()")
d.rep("APP=!!(window.dgSave||window.Capacitor)", "APP=!!(window.dgSave&&!window.dgWeb||window.Capacitor)")
# чужие адреса площадка не пропускает, а своего сервера для игры вместе там пока нет: кнопку, поиск комнат и их настройки не показываем
d.rep("const NYR=(()=>{const d=new Date()", "const WEBN=!!window.dgWeb&&!window.dgMp;if(WEBN)document.body.classList.add('solo');\nconst NYR=(()=>{const d=new Date()")
d.rep("OK=!!(SB&&FAR.ok&&", "OK=!WEBN&&!!(SB&&FAR.ok&&")
d.rep("function together(v){busy='';", "function together(v){if(WEBN)return;busy='';")
d.rep("${sw('chat',!!SET.chat,'Чат','Сообщения друзей, когда вы играете вместе')}", "${WEBN?'':sw('chat',!!SET.chat,'Чат','Сообщения друзей, когда вы играете вместе')}")
d.rep("<div class=\"sec\">Игра через Интернет</div>${sw('rooms',!!SET.rooms,'Комнаты','Вы видите комнаты других игроков, а они видят, что вы в игре')}", "${WEBN?'':`<div class=\"sec\">Игра через Интернет</div>${sw('rooms',!!SET.rooms,'Комнаты','Вы видите комнаты других игроков, а они видят, что вы в игре')}`}")
d.rep("#micro.on{display:flex}", "#micro.on{display:flex}body.solo #micro #mfr{display:none}")
# в настройках видно, какая сборка стоит
d.rep("Версия игры: ${GAMEV}<br>", "Версия игры: ${GAMEV}${window.dgAds&&!window.dgWeb?', с рекламой':''}<br>")
d.save(sys.argv[2])
