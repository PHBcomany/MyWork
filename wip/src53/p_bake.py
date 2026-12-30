# Герой одним вызовом: сборка всех частей в одну сетку
import sys
sys.path.insert(0, '/tmp/qa/town/src53')
from lib import Doc
d = Doc(sys.argv[1], 'сборка героя')
S = '/tmp/qa/town/src53/'
a = "const RGM=new THREE.Matrix4(),mobCopy="
d.rep(a, open(S + 'bake.js', encoding='utf-8').read().rstrip('\n') + '\n' + a)
# модель друга нужна и бойцам арены
d.rep("_gp:gp,push:()=>","_gp:gp,friendHero,push:()=>")
d.save(sys.argv[2])
