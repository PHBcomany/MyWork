#!/bin/bash
# быстрая сборка проверочной страницы версии 51: слитая игра + бой и свиток + ремесло + (дальше по списку)
set -e
cd /tmp/qa/town
A=/tmp/mrg/all.html; n=0
for p in p_boss p_craft p_lvl p_sex p_sexui p_safe p_misc; do [ -f src51/$p.py ] || continue; n=$((n+1)); python3 src51/$p.py $A /tmp/qa/f51_$n.html; A=/tmp/qa/f51_$n.html; done
cp $A /tmp/qa/f51.html
python3 /tmp/kit/chk.py /tmp/qa/f51.html /tmp/qa/town/chk51.js && node --check /tmp/qa/town/chk51.js && echo SYNTAX_OK
python3 /tmp/kit/mkpage.py /tmp/qa/f51.html now51.html
python3 - <<'P'
p='/tmp/qa/town/now51.html'; s=open(p,encoding='utf-8').read(); a='window.__dbg={SFX,'; assert s.count(a)==1; s=s.replace(a,'window.__dbg={folk,mentor,needXP,flXP,talFree,talPool,talSpent,talOk,TALS,GEN,CLT,heroXP,talNext,FAR,totem,runeMesh,scrollProp,allRecs,tal,BST,ENC,RES,useBoost,openBoost,openCraft,skLv,renderCraft,mods,qkB,SFX,'); open(p,'w',encoding='utf-8').write(s)
P
