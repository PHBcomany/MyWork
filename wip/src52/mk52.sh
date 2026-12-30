#!/bin/bash
# сборка проверочной страницы версии 52: версия 51 + заплаты src52 по порядку
set -e
cd /tmp/qa/town
A=/home/user/work52/base.html; n=0
for p in p_acc p_yard1 p_yard2 p_houses p_ui p_guide p_trade p_misc; do [ -f src52/$p.py ] || continue; n=$((n+1)); python3 src52/$p.py $A /tmp/qa/f52_$n.html; A=/tmp/qa/f52_$n.html; done
cp $A /tmp/qa/f52.html
python3 /tmp/kit/chk.py /tmp/qa/f52.html /tmp/qa/town/chk52.js && node --check /tmp/qa/town/chk52.js && echo SYNTAX_OK
python3 /tmp/kit/mkpage.py /tmp/qa/f52.html now52.html
python3 - <<'P'
p='/tmp/qa/town/now52.html'; s=open(p,encoding='utf-8').read(); a='window.__dbg={SFX,'; assert s.count(a)==1; s=s.replace(a,'window.__dbg={TRD,EFC,itemStats,folk,mentor,needXP,flXP,talFree,talPool,talSpent,talOk,TALS,GEN,CLT,heroXP,talNext,FAR,totem,runeMesh,scrollProp,allRecs,tal,BST,ENC,RES,useBoost,openBoost,openCraft,skLv,renderCraft,mods,qkB,SFX,'); 
b="views.home={"; assert s.count(b)==1; s=s.replace(b,"views.home={__y:()=>({LOT,LK,HS,HX,HZ,HSG,ROOM,up,HMS,DM,RAISE,PLO,CMP,BRG,CP0,BRP,LP,PTH,HID,SFT,WL,WLB,DZN,DIT,mb,HOP,animals,homePet,inter,P,cam,FOC,ofC}),__f:{yard,roads,landFix,yardSt,hsShow,raiseHs,wallsOf,ptsOf,landWhy,landWay,ldSpot,blocked,rest,raiseLot,dm:()=>DM},")
open(p,'w',encoding='utf-8').write(s)
P
