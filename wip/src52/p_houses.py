# Чем полезен каждый вид дома: сон и опыт, сытость в походе, здоровье. Отдых действует один поход
import sys
sys.path.insert(0, '/tmp/qa/town/src52')
from lib import Doc
d = Doc(sys.argv[1], 'польза дома')
rep = d.rep

# терем: сытость в походе убывает медленнее
rep("S.hunger=Math.max(0,S.hunger-dt*(cur===views.dungeon?.09:.04));", "S.hunger=Math.max(0,S.hunger-dt*(cur===views.dungeon?hsT()===1?.0765:.09:.04));")
# усадьба: здоровье всех героев
rep("function maxHP(){return Math.round((70+stat(0)*10+gstats().hp)*(1+tal('hpp')/100))}", "function maxHP(){return Math.round((70+stat(0)*10+gstats().hp)*(1+(tal('hpp')+(hsT()===2?4:0))/100))}")
# отдых: прибавка к опыту на один поход
rep("S.hxp+=Math.round(n*(1+(tal('xpp')+czXP())/100));", "S.hxp+=Math.round(n*(1+(tal('xpp')+czXP()+(cur===views.dungeon&&P.rst||0))/100));")
rep("P.food=S.food||null;if(S.food){toast(`Сытный поход: ${S.food.n}`);S.food=null}P.rune=P.elx=null;",
    "P.food=S.food||null;if(S.food){toast(`Сытный поход: ${S.food.n}`);S.food=null}P.rst=Math.max(0,Math.min(15,+S.rst||0));if(P.rst){toast(`Вы отдохнули: опыт +${P.rst}% на весь поход`);S.rst=0}P.rune=P.elx=null;")
rep("${foodTxt(P.food)}\">${dishIc(P.food.n.split(' (')[0])}</span>`:'')+(P.elx", "${foodTxt(P.food)}\">${dishIc(P.food.n.split(' (')[0])}</span>`:'')+(P.rst?`<span class=\"ic pas\" style=\"--c:#4a5a9a\" data-n=\"Отдых: опыт +${P.rst}% на весь поход\"><svg viewBox=\"0 0 24 24\"><path d=\"M20.500 14.800A8.800 8.800 0 1 1 9.200 3.500a7.200 7.200 0 0 0 11.300 11.300z\"/></svg></span>`:'')+(P.elx")
rep("P.dead=false;P.food=null;P.rs=0;", "P.dead=false;P.food=null;P.rst=P.rs=0;")
# сон ещё и лечит
rep("setTimeout(()=>{S.rst=v;sfx('chime');save()},750);", "setTimeout(()=>{S.rst=v;P.hp=P.max;P.mp=P.mmax;sfx('chime');save()},750);")
d.save(sys.argv[2])
