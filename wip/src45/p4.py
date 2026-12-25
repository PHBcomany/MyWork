# помощники босса строятся под экраном загрузки
import sys
s=open(sys.argv[1],encoding='utf-8').read()
a="try{RS(1);build0(f)}finally{Math.random=R0;SR=0}"
assert s.count(a)==1
s=s.replace(a,a+"""
  // Помощники босса рисуются заранее, под экраном загрузки: иначе первый призыв дёргает бой
  if(boss){const W=[...new Set([boss.bk.add,...B.mobs])].map(t=>{const o=MAKE[t]();o.scale.setScalar(.001);o.position.copy(P.pos);lvl.add(o);return o});later(.5,()=>{for(const o of W)lvl.remove(o)})}""")
open(sys.argv[2],'w',encoding='utf-8').write(s)
