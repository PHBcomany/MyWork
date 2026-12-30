#!/bin/bash
# сборка проверочной страницы версии 54: версия 53 + заплаты src54 по порядку
set -e
cd /tmp/qa/town
A=/home/user/work54/base.html; n=0
for p in p_brk p_chest p_sec p_54; do [ -f src54/$p.py ] || continue; n=$((n+1)); python3 src54/$p.py $A /tmp/qa/f54_$n.html; A=/tmp/qa/f54_$n.html; done
cp $A /tmp/qa/f54.html
python3 /tmp/kit/chk.py /tmp/qa/f54.html /tmp/qa/town/chk54.js && node --check /tmp/qa/town/chk54.js && echo SYNTAX_OK
python3 /tmp/kit/mkpage.py /tmp/qa/f54.html now54.html
python3 - <<'P'
p='/tmp/qa/town/now54.html'; s=open(p,encoding='utf-8').read(); a='window.__dbg={SFX,'; assert s.count(a)==1; s=s.replace(a,'window.__dbg={DECO,PRM,arTop,ARB,arnFr,arnWin,arS,arnEnd,arL,ARL,arO,heroBake,hbGhost,hbDrop,THREE,TQGO:tqGo,TQAT:(ci,n,u)=>tqAt(CL[ci].id,n,u),SKT:(ci,i)=>SKTM[CL[ci].id][i][0],FLASH:flash,SKTM,TQ,TRD,EFC,itemStats,folk,mentor,needXP,flXP,talFree,talPool,talSpent,talOk,TALS,GEN,CLT,heroXP,talNext,FAR,totem,runeMesh,scrollProp,allRecs,tal,BST,ENC,RES,useBoost,openBoost,openCraft,skLv,renderCraft,mods,qkB,SFX,')
b="views.home={"; assert s.count(b)==1; s=s.replace(b,"views.home={__y:()=>({LOT,LK,HS,HX,HZ,HSG,ROOM,up,HMS,DM,RAISE,PLO,CMP,BRG,CP0,BRP,LP,PTH,HID,SFT,WL,WLB,DZN,DIT,mb,HOP,animals,homePet,inter,P,cam,FOC,ofC}),__f:{yard,roads,landFix,yardSt,hsShow,raiseHs,wallsOf,ptsOf,landWhy,landWay,ldSpot,blocked,rest,raiseLot,dm:()=>DM},")
c=' views.dungeon={__hurt:'; assert s.count(c)==1; s=s.replace(c,'window.__AS=()=>shots;window.__AO=()=>obst;window.__D=()=>({brks,chs,secs,grid,gridV,foes,inter,LTS,lvl,nodes,solid,dcell,obst,torches,I0,P,smash,openSec,wakeMim,openChest,addFoe,CO,hitBrk,B,F,T,fx,shots,PCS,cell,blocked,gh,cam,GH,BROK,brkMask,mimMask,chestAct,mimFoe,secFind,wx,ci,N,build,bumpBrk,off,killFoe,dying,offs,WART,build0,prop:propM});window.__SD=v=>{SEED=v};'+c)
open(p,'w',encoding='utf-8').write(s)
P
