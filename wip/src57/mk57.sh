#!/bin/bash
# сборка проверочной страницы версии 57: версия 56 + реклама
set -e
cd /tmp/qa/town
A=/home/user/work56/base.html; n=0
for p in p_necro p_minion p_town p_ui p_misc; do [ -f src56/$p.py ] || continue; n=$((n+1)); python3 src56/$p.py $A /tmp/qa/f57_$n.html; A=/tmp/qa/f57_$n.html; done
python3 src57/p_ads.py $A /tmp/qa/f57a.html
python3 src57/p_fix.py /tmp/qa/f57a.html /tmp/qa/f57.html
python3 /tmp/kit/chk.py /tmp/qa/f57.html /tmp/qa/town/chk57.js && node --check /tmp/qa/town/chk57.js && echo SYNTAX_OK
python3 /tmp/kit/mkpage.py /tmp/qa/f57.html now57.html
python3 - <<'P'
p='/tmp/qa/town/now57.html'; s=open(p,encoding='utf-8').read(); a='window.__dbg={SFX,'; assert s.count(a)==1; s=s.replace(a,'window.__dbg={DECO,PRM,arTop,ARB,arnFr,arnWin,arS,arnEnd,arL,ARL,arO,heroBake,hbGhost,hbDrop,THREE,TQGO:tqGo,TQAT:(ci,n,u)=>tqAt(CL[ci].id,n,u),SKT:(ci,i)=>SKTM[CL[ci].id][i][0],FLASH:flash,SKTM,TQ,TRD,EFC,itemStats,folk,mentor,needXP,flXP,talFree,talPool,talSpent,talOk,TALS,CLT,heroXP,talNext,FAR,totem,runeMesh,scrollProp,allRecs,tal,BST,ENC,RES,useBoost,openBoost,openCraft,skLv,renderCraft,mods,qkB,SFX,')
b="views.home={"; assert s.count(b)==1; s=s.replace(b,"views.home={__y:()=>({LOT,LK,HS,HX,HZ,HSG,ROOM,up,HMS,DM,RAISE,PLO,CMP,BRG,CP0,BRP,LP,PTH,HID,SFT,WL,WLB,DZN,DIT,mb,HOP,animals,HPT,inter,P,cam,FOC,ofC,near:()=>petNear()}),__f:{yard,roads,landFix,yardSt,hsShow,raiseHs,wallsOf,ptsOf,landWhy,landWay,ldSpot,blocked,rest,raiseLot,dm:()=>DM},")
c=' views.dungeon={__hurt:'; assert s.count(c)==1; s=s.replace(c,'window.__AS=()=>shots;window.__AO=()=>obst;window.__TL={get DOT(){return DOT},get FLD(){return FLD},get SNR(){return SNL},get shots(){return shots},get trees(){return trees},get thz(){return thz},get TT(){return TT},get TNR(){return TNR},hk,putSt,stIn,addFoe:(...q)=>addFoe(...q),baseD,tbV,tbOn,tgM,kindM,critCh,ready,back,healMe,shield,cell,blocked,los:(a,b)=>los(a,b),GH,hurtP:(...q)=>hurtP(...q),hurtFoe:(...q)=>hurtFoe(...q),hurtBoss:(...q)=>hurtBoss(...q),killFoe:(...q)=>killFoe(...q),coop:()=>coop,foeT:e=>foeT(e),tauntGo:()=>tauntGo(),talTxt,talReset,TBY,setFoes:a=>{for(const e of foes)lvl.remove(e.o);foes=a||[]},setBoss:b=>{boss=b},hurtCP:d=>hurtCP(d),stGot,alGot,fdGot,TNK,petDmg:t=>petDmg(t),petHit:(...q)=>petHit(...q),petDie:()=>petDie(),newCP(){if(CP){lvl.remove(CP.o);CP=null}},cubOf:r=>cubOf(r),addCub:(...q)=>addCub(...q),get nodes(){return nodes},get cub(){return cub},petT:(...q)=>petT(...q),get boss(){return boss},zones:()=>zones,addZone:(...q)=>addZone(...q)};'+c)
open(p,'w',encoding='utf-8').write(s)
P
python3 - <<'P'
p='/tmp/qa/town/now57.html'; s=open(p,encoding='utf-8').read(); a='window.__beasts=typeof BEAF'
assert s.count(a)==1; s=s.replace(a,'window.__PET={PET,PETK,petWin,petTrick,petAct,petMain,PTW:()=>PTW,PTV:()=>PTV,LOVE,petRest,petPose,petNew,petNorm,petAll,petCap,petIco,petName:petKind};window.__petOf=typeof petOf==="undefined"?null:petOf;window.__PETC=typeof PETC==="undefined"?null:PETC;window.__resPix=resPix;window.__srcT=typeof srcT==="undefined"?null:srcT;window.__PR=PR;window.__potK=typeof potK==="undefined"?null:potK;window.__makeItem=makeItem;window.__itemVal=itemVal;'+a); open(p,'w',encoding='utf-8').write(s)
P
# проверочная страница не ходит к настоящим серверам: их заменяют местные
python3 src56/hook56.py /tmp/qa/town/now57.html
python3 src57/hook57.py /tmp/qa/town/now57.html
