#!/bin/bash
# версия 49 = готовая 48 + Новый год
set -e
cd /tmp/qa/town
mkdir -p /home/user/work49
OUT=/home/user/work49/index.html
python3 src49/p1.py /home/user/work48/index.html $OUT
for n in 2 3 4 5 6 7 8 9; do if [ -f src49/p$n.py ]; then python3 src49/p$n.py $OUT $OUT; fi; done
python3 chk.py $OUT chk49.js
node --check chk49.js && echo syntax ok
python3 mkdbg49.py $OUT now49.html
sed -i 's#__FM:()=>FM,#__roof:()=>HOP,#' now49.html
sed -i "s#const ONLINE='';#const ONLINE='${ONLINE:-ws://127.0.0.1:8787}';#" now49.html
sed -i 's#coop,art:WART,#coop,art:WART,blockedAt:(x,z)=>blocked(x,z),wayFrom:(x,z)=>typeof wayTo==="function"?wayTo(x,z):null,traps:()=>traps,solid:()=>solid,propM,propG:(...a)=>propG(...a),PROP,PSET,BIO,MAKE,golem,BOSSES,rigBake,rigCopy,addFoe,animFoe:(...a)=>animFoe(...a),dieFoe:(...a)=>dieFoe(...a),#' now49.html
sed -i 's#^// ===== Мобы =====#&\nsetTimeout(()=>{try{window.__MOB=MOB}catch(e){}try{try{window.__farm=farmMove}catch(e){}try{window.__itemPix=itemPix}catch(e){}window.runTo_=(d,m)=>runTo(d,m);window.runOpen_=(d,m)=>runOpen(d,m);window.GATE_=()=>GATE;window.setMode_=(h,e)=>{HEROIC=!!h;EPIC=!!e};window.runK_=()=>[RUNK,RUNT];window.BM_=()=>BM;window.MPV_=()=>MPV;window.bmW_=(x,y)=>bmW(x,y);window.miniMap_=e=>miniMap(e);window.bmDraw_=()=>bmDraw();window.bmOpen_=()=>bmOpen();window.bmClose_=()=>bmClose();window.yardN_=()=>homeMapN;window.__hx={vgeoM,noPlus:typeof noPlus==="undefined"?null:noPlus,hEdge,pgeo,fgeo,RIGG:{rigBake,rigCopy},decG:(...q)=>decG(...q),DPROP,PRM,PV,dwLive:(...q)=>dwLive(...q),WVW:()=>WVW,decWin:k=>decWin(k),dwOff:()=>dwOff(),DECO,DKEY,cozy:()=>cozy(),decNorm,statG:p=>statG(p),sfx:(k,o)=>SFX.play(k,o),TQ,TQL,tqGo,tqAt,lookParse,sd,HN,PI,VMS,VM,grp,G,hero,dressHero,sheathe,CL,makeItem,animHero,assemble,weapon,rebuildWeapon,VB,vgeo,vmesh,H3G,HZA,folk,mentor,FKP,FKR,FKT,npcModel,h3App,clsLook,hero3,h3Wear,getS:()=>S,setS:x=>{S=x}};window.__beasts=typeof BEAF==="undefined"?{hen,cow,sheep,boar,bear}:Object.fromEntries(Object.keys(BEAF).map(k=>[k,()=>beastOf(k)]))}catch(e){console.warn("hx",e)}});#' now49.html
python3 - <<'P'
f='/tmp/qa/town/now49.html';s=open(f,encoding='utf-8').read()
i=s.index('window.__dbg={');j=s.index('};',i)+2;d=s[i:j]
g=d.replace('off,cam,','').replace('P,','P,runGo,openEat,dishEat,eatSnack,fsTick,killMe:()=>P,addSeals,achCheck,openJournal,sealsInfo,goldBox,',1)
e='if(DB.cur>=0&&DB.chars[DB.cur])useChar(DB.cur);else DB.cur=-1;\nrenderWho();';assert s.count(e)==1
s=s.replace(e,g+'\n'+e).replace(d,'')
open(f,'w',encoding='utf-8').write(s)
P
python3 - <<'P'
f='/tmp/qa/town/now49.html';s=open(f,encoding='utf-8').read()
a='{const w=1+.24*NYO.cam*e;off.y=.8+(13.2-.5*e)*w;off.z=(11+7*e)*w}'
if a in s:s=s.replace(a,'if(!window.__fix)'+a)
open(f,'w',encoding='utf-8').write(s)
P
