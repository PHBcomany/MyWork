# версия 49, часть 4: столица легче для видеокарты. Вид не меняется
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
D='/tmp/qa/town/src49/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
rep("// ===== Новый год в столице: ёлка, гирлянды, снегопад =====",open(D+'cut.js',encoding='utf-8').read()+"// ===== Новый год в столице: ёлка, гирлянды, снегопад =====")
# дома стоят на месте, хотя и помечены подвижными: они умеют таять
rep(" mergeStatic(sc);const NS=new Set(npcs.map(n=>n.m));"," mergeStatic(sc);for(const h of houses)for(const k of[h.g,h.nw,h.inn])if(k)k.userData.fix=1;const NS=new Set(npcs.map(n=>n.m));")
rep("h.hi.castShadow=h.op>.5}if(h.nw)","h.hi.castShadow=h.op>.5&&!h.ny}if(h.nw)")
rep("if(o.geometry.boundingSphere.radius<40&&o!==sc)cull.push([o,c.x,c.z,o.geometry.boundingSphere.radius])}})}",
    "if(o.geometry.boundingSphere.radius<40&&o!==sc)cull.push([o,c.x,c.z,o.geometry.boundingSphere.radius]);let d=0;for(q=o;q;q=q.parent)if(q.userData.dyn&&!q.userData.fix)d=1;if(!d&&!o.isInstancedMesh){o.userData.wb=new THREE.Box3().setFromObject(o);camSort(o,[16,28,10])}}})}")
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p4 ok',len(s))
