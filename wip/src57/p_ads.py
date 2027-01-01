# p_ads.py <вход> <выход> : реклама на каждом третьем переходе (только в приложении, где её умеет показать сама программа)
# и номер версии 57. Для игры вместе версии 56 и 57 подходят друг другу: правила и мир не менялись
import sys, os, re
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
# переходы между двором, столицей и подземельем. На арену реклама не мешает: там все начинают вместе
d.rep("if(v!=='dungeon'&&SEEN[v])go(v,arg);else loadS(t,()=>{SEEN[v]=1;go(v,arg)})}",
      "const ad=v!=='arena'&&!LDN&&!!cur&&!!cur.walk&&ADV.hop('t',v==='dungeon'&&MP.friends().length>0);if(v!=='dungeon'&&SEEN[v]&&!ad)go(v,arg);else loadS(t,()=>{SEEN[v]=1;go(v,arg)},ad)}")
# следующий этаж
d.rep("function descend(){loadS(`${biome(F+1).n}: этаж ${F+1}`,()=>{const b0=B;build(F+1,1);toast(B!==b0?`Этаж ${F}: ${B.n}`:`Этаж ${F}: враги стали сильнее`)})}",
      "function descend(){const ad=!LDN&&ADV.hop('f',CO.list.length>0);loadS(`${biome(F+1).n}: этаж ${F+1}`,()=>{const b0=B;build(F+1,1);toast(B!==b0?`Этаж ${F}: ${B.n}`:`Этаж ${F}: враги стали сильнее`)},ad)}")
# номер версии: в окне настроек 57, а для игры вместе общий номер 56
d.rep("const GAMEV=56;", "const GAMEV=57,NETV=56;")
n = 0
for a in ["alien=p=>!!p.gv&&p.gv!==GAMEV", "const b=[16+kind,GAMEV&255", "o.gv!==(GAMEV&255)", "if(r.gv&&r.gv!==GAMEV)", ",gv:GAMEV}", ",gv:GAMEV,", "(b.g===GAMEV)-(a.g===GAMEV)", "mayIn=r=>r.g===GAMEV", "const desc=()=>{const v=MP.place();return{g:GAMEV", "if((o.g|0)!==GAMEV", "lock(key,{g:GAMEV", "no=r.g!==GAMEV?r.g>GAMEV?", "if(p.gv&&p.gv!==GAMEV)",
          # перенос героев между устройствами: сохранение тоже не менялось
          "k:'heroes',v:GAMEV", "if((p.v|0)>GAMEV)", "а здесь ${GAMEV}. Сначала", "id:snd.id,v:GAMEV", "if((r.v|0)>GAMEV)"]:
    c = d.s.count(a)
    if c: d.s = d.s.replace(a, a.replace('GAMEV', 'NETV')); n += c
print('сетевых мест', n, 'осталось GAMEV', len(re.findall(r'\bGAMEV\b', d.s)))
d.save(sys.argv[2])
