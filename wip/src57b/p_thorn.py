# p_thorn.py <игра> <итог> : «Колючие заросли» не закрывают всю арену, когда их ставят несколько друидов
import sys
sys.path.insert(0, '/tmp/qa/town/src57b')
from lib import Doc
d = Doc(sys.argv[1], 'p_thorn')
d.rep("function addThorns(c0,dmg,vis,z,T0){z=z||1;T0=T0||6;const N=22,Q=[];",
      "function addThorns(c0,dmg,vis,z,T0){z=z||1;T0=T0||6;\n  // на арене стебли ниже и реже, а там, где заросли уже стоят, новых почти не прибавляется: бойцов под ними должно быть видно\n  const nr=thz.reduce((n,q)=>n+(Math.hypot(q.p.x-c0.x,q.p.z-c0.z)<4.5*z?1:0),0),N=Math.max(7,Math.round((ANON?14:22)/(1+nr))),k0=(ANON?.78:1)*(nr?.88:1),Q=[];")
d.rep("rz:rnd(-.18,.18),s:rnd(.85,1.3)*(z>1?1.15:1),t:r*.05})}\n  props('thorn',N,T0,", "rz:rnd(-.18,.18),s:rnd(.85,1.3)*(z>1?1.15:1)*k0,t:r*.05})}\n  props('thorn',N,T0,")
d.rep("for(let i=0;i<7;i++)later(i*.02,()=>{const q=Q[i*3];burst(", "for(let i=0;i<7;i++)later(i*.02,()=>{const q=Q[i*3%N];burst(")
d.save(sys.argv[2])
print('заросли: готово')
