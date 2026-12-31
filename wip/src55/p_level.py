# p_level.py <вход> <выход> : максимальный уровень 150, к нему у героя есть очки на все таланты своего класса
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d = Doc(sys.argv[1], 'level')
d.rep("// ===== Уровень героя: медленный рост до 100, очко таланта раз в 3 уровня =====\nconst MAXLV=100,TALENT_EVERY=3;",
      "// ===== Уровень героя: медленный рост до 150, очко таланта раз в 3 уровня, рубежи 100 и 150 дают ещё по одному =====\n// На вершине очков ровно столько, сколько стоят все таланты класса (51). Тренировки в оплоте позволяют собрать их раньше\nconst MAXLV=150,TALENT_EVERY=3;")
d.rep("const talEarned=lv=>Math.floor((lv-1)/TALENT_EVERY),talNext=lv=>lv>MAXLV-TALENT_EVERY?0:TALENT_EVERY*(talEarned(lv)+1)+1;",
      "const talEarned=lv=>Math.floor((lv-1)/TALENT_EVERY)+(lv>=100?1:0)+(lv>=MAXLV?1:0),talNext=lv=>{const a=talEarned(lv);for(let l=lv+1;l<=MAXLV;l++)if(talEarned(l)>a)return l;return 0};")
d.rep("S.lv++;up=1;if(talEarned(S.lv)>talEarned(S.lv-1))tp=1;", "S.lv++;up=1;tp+=talEarned(S.lv)-talEarned(S.lv-1);")
d.rep("sfx('lvl');toast(S.lv>=MAXLV?`Вершина! Уровень ${MAXLV}, выше героев не бывает`:tp&&talFree()>0?`Уровень ${S.lv}: новое очко таланта`:`Уровень ${S.lv}: урон и здоровье +0,5%`);",
      "tp=Math.min(tp,talFree());sfx('lvl');toast(S.lv>=MAXLV?`Вершина! Уровень ${MAXLV}: очков хватает на все таланты`:tp>0?`Уровень ${S.lv}: ${tp>1?tp+ruN(tp,' новое очко',' новых очка',' новых очков'):'новое очко'} таланта`:`Уровень ${S.lv}: урон и здоровье +0,5%`);")
# всего очков нужно классу: больше не выдаём, лишних не показываем
d.rep("const talSpent=()=>Object.values(S.tal||{}).reduce((a,b)=>a+b,0),talPool=()=>{talMig();return Math.max(talEarned(S.lv||1)+(S.trn||0)+(S.tb||0),S.tmax||0)}",
      "const talAll=()=>TALS().reduce((a,b)=>a+b.t.reduce((x,t)=>x+t.max,0),0)||99;\nconst talSpent=()=>Object.values(S.tal||{}).reduce((a,b)=>a+b,0),talPool=()=>{talMig();return Math.min(talAll(),Math.max(talEarned(S.lv||1)+(S.trn||0)+(S.tb||0),S.tmax||0))}")
# окно талантов: сколько открыто из всех
d.rep("if(invTab==='tal'){const fr=talFree(),spent=talSpent(),tot=spent+fr,nx=talNext(S.lv||1);", "if(invTab==='tal'){const fr=talFree(),spent=talSpent(),all=talAll(),full=spent+fr>=all,nx=full?0:talNext(S.lv||1);")
d.rep("<div class=\"sm dim\">${nx?`Очко таланта даётся раз в ${TALENT_EVERY} уровня, следующее на ${nx} уровне`:'Все очки за уровни получены'}. Ещё очки даёт тренировка в оплоте класса. Чем больше очков в ветке, тем глубже она открывается.${talPool()>talEarned(S.lv||1)+(S.trn||0)+(S.tb||0)?' Очки из прежних версий сохранены, новые добавятся, когда уровень их догонит.':''}</div><div class=\"tbar\"><i style=\"width:${tot?Math.round(spent/tot*100):0}%\"></i></div>",
      "<div class=\"sm dim\">${full?(fr?'У вас есть очки на все таланты класса. Чем больше очков в ветке, тем глубже она открывается.':'Все таланты класса открыты.'):`Очко таланта даётся раз в ${TALENT_EVERY} уровня, следующее на ${nx} уровне. Ещё очки даёт тренировка в оплоте класса. К ${MAXLV} уровню откроются все таланты.`}</div><div class=\"tbar\"><i style=\"width:${Math.round(spent/all*100)}%\"></i></div>")
d.rep("<div class=\"pts\"><b>${fr}</b> свободно<br><span class=\"sm\">вложено ${spent}</span></div>", "<div class=\"pts\"><b>${fr}</b> свободно<br><span class=\"sm\">открыто ${spent} из ${all}</span></div>")
# наставник оплота не берёт золото за лишние очки
d.rep("const tn=S.trn||0,cap=Math.max(tn,trnCap()),cost=trnCost(tn),has=", "const tn=S.trn||0,cap=Math.max(tn,trnCap()),cost=trnCost(tn),full=talPool()>=talAll(),has=")
d.rep("<p class=\"sm\">Тренировка даёт дополнительное очко таланта. Пройдено: <b>${tn}</b> из ${cap}. Ещё одна тренировка открывается каждые 10 уровней героя.</p>",
      "<p class=\"sm\">${full?'Вам больше нечему учиться: очков хватает на все таланты вашего класса.':`Тренировка даёт дополнительное очко таланта. Пройдено: <b>${tn}</b> из ${cap}. Ещё одна тренировка открывается каждые 10 уровней героя.`}</p>")
d.rep("[tn>=cap?'Тренировка: нужен уровень выше':`Тренировка: +1 очко таланта за ${cost} ${COIN}`,()=>{if(tn>=cap)", "[full?'Тренировки пройдены':tn>=cap?'Тренировка: нужен уровень выше':`Тренировка: +1 очко таланта за ${cost} ${COIN}`,()=>{if(full){toast('Очков хватает на все таланты');return}if(tn>=cap)")
# достижения: сотый уровень больше не вершина
d.rep("['l100','Вершина','Достигните 100 уровня','lv',100,4000],", "['l100','Сотый рубеж','Достигните 100 уровня','lv',100,4000],['l125','За гранью','Достигните 125 уровня','lv',125,5000],['l150','Вершина','Достигните 150 уровня','lv',150,7000],['tal51','Мастер своего класса','Откройте все таланты класса','tals',1,3000],")
d.rep("function achVal(k){const st=S.st||{};return k==='best'?(S.best||0):", "function achVal(k){const st=S.st||{};return k==='tals'?(talSpent()>=talAll()?1:0):k==='best'?(S.best||0):")
d.rep("l75:24,l100:40,","l75:24,l100:40,l125:45,l150:60,tal51:25,")
# питомец растёт вместе с героем: в проверке сохранения раньше стоял потолок 100 (таблица уровней там ещё не готова, поэтому число)
d.rep("Math.max(1,Math.min(100,+s.lv||1))", "Math.max(1,Math.min(150,+s.lv||1))")
d.rep("Math.max(1,Math.min(100,a[3]|0))", "Math.max(1,Math.min(150,a[3]|0))")
d.save(sys.argv[2])
