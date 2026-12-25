#!/bin/bash
# версия 44 = готовая 43.2 + новый герой, оружие, броня и горожане. ONLINE=адрес задаёт сервер только для проверочной страницы
set -e
cd /tmp/qa/town
mkdir -p /home/user/work44
OUT=/home/user/work44/index.html
python3 src44/p1.py /home/user/work43/index.html $OUT
for n in 2 3 4 5 6 7 8 9; do if [ -f src44/p$n.py ]; then python3 src44/p$n.py $OUT $OUT; fi; done
python3 chk.py $OUT chk44.js
node --check chk44.js && echo syntax ok
python3 mkdbg44.py $OUT now44.html
sed -i 's#__FM:()=>FM,#__roof:()=>HOP,#' now44.html
sed -i "s#const ONLINE='';#const ONLINE='${ONLINE:-ws://127.0.0.1:8787}';#" now44.html
sed -i 's#coop,art:WART,#coop,art:WART,MAKE,golem,BOSSES,rigBake,rigCopy,animFoe:(...a)=>animFoe(...a),dieFoe:(...a)=>dieFoe(...a),#' now44.html
sed -i 's#^// ===== Мобы =====#&\nsetTimeout(()=>{try{window.__MOB=MOB}catch(e){}try{try{window.__farm=farmMove}catch(e){}try{window.__itemPix=itemPix}catch(e){}window.__hx={sfx:(k,o)=>SFX.play(k,o),TQ,TQL,tqGo,tqAt,lookParse,sd,HN,PI,VMS,VM,grp,G,hero,dressHero,sheathe,CL,makeItem,animHero,assemble,weapon,rebuildWeapon,VB,vgeo,vmesh,H3G,HZA,folk,mentor,FKP,FKR,FKT,npcModel,h3App,clsLook,hero3,h3Wear,getS:()=>S,setS:x=>{S=x}};window.__beasts=typeof BEAF==="undefined"?{hen,cow,sheep,boar,bear}:Object.fromEntries(Object.keys(BEAF).map(k=>[k,()=>beastOf(k)]))}catch(e){console.warn("hx",e)}});#' now44.html
python3 - <<'P'
f='/tmp/qa/town/now44.html';s=open(f,encoding='utf-8').read()
i=s.index('window.__dbg={');j=s.index('};',i)+2;d=s[i:j]
g=d.replace('off,cam,','').replace('P,','P,runGo,openEat,dishEat,eatSnack,fsTick,killMe:()=>P,addSeals,achCheck,openJournal,sealsInfo,goldBox,',1)
e='if(DB.cur>=0&&DB.chars[DB.cur])useChar(DB.cur);else DB.cur=-1;\nrenderWho();';assert s.count(e)==1
s=s.replace(e,g+'\n'+e).replace(d,'')
open(f,'w',encoding='utf-8').write(s)
P
