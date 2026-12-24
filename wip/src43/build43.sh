#!/bin/bash
# версия 43 = готовая 42 + игра через Интернет. ONLINE=адрес ./build43.sh задаёт сервер только для проверочной страницы
set -e
cd /tmp/qa/town
OUT=/home/user/work43/index.html
python3 src43/net.py /home/user/work/index.html $OUT
for n in 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22; do [ -f src43/p$n.py ] && python3 src43/p$n.py $OUT $OUT; done
python3 mkdbg42.py $OUT now43.html
sed -i 's#__FM:()=>FM,#__roof:()=>HOP,#' now43.html
sed -i "s#const ONLINE='';#const ONLINE='${ONLINE:-ws://127.0.0.1:8787}';#" now43.html
sed -i 's#coop,art:WART,#coop,art:WART,MAKE,golem,BOSSES,rigBake,rigCopy,animFoe:(...a)=>animFoe(...a),dieFoe:(...a)=>dieFoe(...a),#' now43.html
sed -i 's#^// ===== Мобы =====#&\nsetTimeout(()=>{try{window.__MOB=MOB}catch(e){}try{try{window.__farm=farmMove}catch(e){}try{window.__itemPix=itemPix}catch(e){}window.__hx={sfx:(k,o)=>SFX.play(k,o),TQ,TQL,tqGo,tqAt,lookParse,sd,HN,PI,VMS,VM,grp,G,hero,dressHero,sheathe,CL,makeItem,animHero,assemble,weapon,rebuildWeapon,VB,vgeo,vmesh,getS:()=>S,setS:x=>{S=x}};window.__beasts=typeof BEAF==="undefined"?{hen,cow,sheep,boar,bear}:Object.fromEntries(Object.keys(BEAF).map(k=>[k,()=>beastOf(k)]))}catch(e){}});#' now43.html
python3 chk.py $OUT chk43.js
node --check chk43.js && echo syntax ok
# в версии 43 новый герой сразу в городе: проверочные имена нужны с самого начала
python3 - <<'P'
import re
f='/tmp/qa/town/now43.html';s=open(f,encoding='utf-8').read()
i=s.index('window.__dbg={');j=s.index('};',i)+2;d=s[i:j]
g=d.replace('off,cam,','').replace('P,','P,runGo,openEat,dishEat,eatSnack,fsTick,killMe:()=>P,addSeals,achCheck,openJournal,sealsInfo,goldBox,',1)
e='if(DB.cur>=0&&DB.chars[DB.cur])useChar(DB.cur);else DB.cur=-1;\nrenderWho();';assert s.count(e)==1
s=s.replace(e,g+'\n'+e).replace(d,'')
open(f,'w',encoding='utf-8').write(s)
P
