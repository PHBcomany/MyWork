# f1.py <вход> <выход> : замечания пользователя от 26 декабря. Лук: руки ставятся по месту, лук смотрит точно на цель, тетива идёт за рукой по прямой
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a)); s=s.replace(a,b)
# 1. корпус у лучника разворачивался не в ту сторону: левое плечо должно идти к цели. Переворачиваем разворот корпуса и головы во всех выстрелах
L=s.split('\n'); done=[]
for i,l in enumerate(L):
    m=re.match(r' (bow1|bow2|bow3|bowA|kVolley):\{',l) or re.match(r'  ?(kVolley):\{',l)
    if not m or m.group(1) in done: continue
    k=m.group(1); done.append(k)
    neg=lambda x:('%.3f'%(-float(x))).rstrip('0').rstrip('.') if float(x) else '0'
    tw=lambda x:neg(str(float(x)*1.45)) if abs(float(x))>.35 else neg(x)
    l=re.sub(r'\bb:\[([^,\]]+),([^,\]]+),([^\]]+)\]',lambda q:'b:[%s,%s,%s]'%(q[1],tw(q[2]),neg(q[3])),l)
    l=re.sub(r'\bH:\[([^,\]]+),([^\]]+)\]',lambda q:'H:[%s,%s]'%(q[1],neg(str(float(q[2])*1.6)) if abs(float(q[2]))>.35 else neg(q[2])),l)
    L[i]=l
assert sorted(done)==['bow1','bow2','bow3','bowA','kVolley'],done
s='\n'.join(L)
# 2. сама постановка рук
rep("const _bw=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Quaternion(),new THREE.Vector3()];",r"""const _bw=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Quaternion(),new THREE.Vector3()];
// ===== Стрельба из лука: кисти ставятся по месту, а плечо и локоть под них подбираются. Лук всегда смотрит вперёд, рука тянет тетиву по прямой =====
// x, y: где проходит стрела относительно пояса, z: куда рука доводит тетиву, c: наклон лука
const BWQ={x:-.15,z:-.04,c:-.3},_ik=[0,0,0,0,0,0,0,0].map(()=>new THREE.Vector3()),_iq=[0,0,0,0].map(()=>new THREE.Quaternion()),_ie=new THREE.Euler();
// рука J с локтем E и кистью H тянется к точке T, локоть отходит в сторону pl (всё в координатах корпуса). k: 0 обычная поза, 1 точно по месту, между ними кисть едет по прямой
function armTo(J,E,H,T,pl,k){const a=-E.position.y,b=-H.position.y,[d,u,v,w,n]=_ik,q=_iq[0],r=_iq[1];d.copy(H.position).applyQuaternion(E.quaternion).add(E.position).applyQuaternion(J.quaternion);w.set(0,0,-1).applyQuaternion(J.quaternion);
 T.sub(J.position);d.lerp(T,k);w.lerp(pl,k);const L=Math.max(.05,Math.min(d.length(),(a+b)*.998)),f=Math.acos(Math.max(-1,Math.min(1,(L*L-a*a-b*b)/(2*a*b))));d.normalize();
 u.set(0,-a-b*Math.cos(f),b*Math.sin(f)).normalize();q.setFromUnitVectors(u,d);v.set(0,0,-1).addScaledVector(u,u.z).normalize().applyQuaternion(q);w.addScaledVector(d,-w.dot(d)).normalize();r.setFromAxisAngle(d,Math.atan2(d.dot(n.crossVectors(v,w)),v.dot(w)));J.quaternion.multiplyQuaternions(r,q);E.rotation.x=-f}
// выстрел по шагам: рука берёт стрелу из колчана, кладёт на тетиву, тянет, отпускает
function bowPose(u,dt){const T=u.tq,q=T&&T.q.dr,B=u.OH[0],G=u.bowS,p=q?Math.min(1,T.t/T.d):1,R=q?q[1]:1,on=q?1:0,re=on&&p<R+.24?1:0,kL=u.akL=(u.akL||0)+(on-(u.akL||0))*Math.min(1,dt*(on?22:7)),kR=u.akR=(u.akR||0)+(re-(u.akR||0))*Math.min(1,dt*(re?26:9));
 if(kL<.004&&kR<.004&&!on){u.akL=u.akR=0;return}
 const up=u.up,a0=R*.2,b0=R*.44,c0=R*.9,aa=-u.eL.position.y-u.hL.position.y,t=_ik[5],h=_ik[6],pl=_ik[7],Q=_iq[2],m=_iq[3];up.updateMatrix();
 // левая кисть с луком: прямо перед героем на высоте плеч, после выстрела рука чуть отдаёт назад
 t.copy(u.aL.position).applyMatrix4(up.matrix);const X=BWQ.x,Y=t.y+.02,rr=aa*(.985-(on&&p>R?.05*Math.sin(Math.min(1,(p-R)/.22)*PI):0));t.z+=Math.sqrt(Math.max(.05,rr*rr-(X-t.x)*(X-t.x)));t.x=X;t.y=Y;const zb=t.z-(u.bz||0)+G.rest.z;
 m.copy(up.quaternion).invert();t.sub(up.position).applyQuaternion(m);pl.set(.7,-.7,-.1).applyQuaternion(m);armTo(u.aL,u.eL,u.hL,t,pl,kL);
 // лук смотрит вперёд, верх чуть наклонён от лица, после выстрела он кивает
 Q.copy(up.quaternion).multiply(u.aL.quaternion).multiply(u.eL.quaternion).invert();_ie.set(on&&p>R?Math.sin(Math.min(1,(p-R)/.3)*PI)*.2:0,0,-BWQ.c*(on&&T.q.cn||1));B.quaternion.slerp(Q.multiply(m.setFromEuler(_ie)),kL);B.position.set(0,0,-(u.bz||0)).applyQuaternion(B.quaternion);
 // правая кисть. Точки пути считаются от пояса, путь к колчану начинается там, где рука была
 const H=u.bh||(u.bh=new THREE.Vector3(-.3,-.3,.1)),S0=u.bs||(u.bs=new THREE.Vector3()),qv=t.copy(u.aR.position);if(u.bq!==T){u.bq=T;S0.copy(H)}qv.x-=.12;qv.y+=.2;qv.z-=.24;const zf=Math.min(zb-.12,BWQ.z-(on&&T.q.em?.06:0));m.copy(up.quaternion).invert();
 if(on&&p<a0)h.lerpVectors(S0,qv,ease(p/a0));else{if(p<b0)h.set(X,Y,zb);else if(p<R)h.set(X,Y,lerp(zb,zf,ease(Math.min(1,(p-b0)/(c0-b0)))));else{const e=1-(1-Math.min(1,(p-R)/.14))**3;h.set(X-.16*e,Y+.03*e,zf-.2*e)}
  h.sub(up.position).applyQuaternion(m);if(p<b0){const e=ease((p-a0)/(b0-a0));h.lerpVectors(qv,h,e);h.x-=Math.sin(e*PI)*.2;h.y+=Math.sin(e*PI)*.1}}
 pl.set(-.55,.35,-.8).applyQuaternion(m);armTo(u.aR,u.eR,u.hR,h,pl,kR);H.copy(u.hR.position).applyQuaternion(u.eR.quaternion).add(u.eR.position).applyQuaternion(u.aR.quaternion).add(u.aR.position)}""")
rep(" u.aL.rotation.set(aL,aLy,aLz);u.aR.rotation.set(aR,aRy,aRr);u.up.rotation.set(lean,twist,roll);"," u.aL.rotation.set(aL,aLy,aLz);u.aR.rotation.set(aR,aRy,aRr);u.up.rotation.set(lean,twist,roll);if(u.bowS&&u.eL&&!u.sheath&&u.OH&&u.OH[0]&&u.OH[0].parent===u.hL&&(u.akL||u.tq&&u.tq.q.dr))bowPose(u,dt);")
# стрела лежит вдоль лука, а не между рукой и рукоятью: так она не косит, когда рука ещё у самой тетивы
rep("const hp=_bw[0].set(0,0,0),gp=_bw[1];u.hR.getWorldPosition(hp);B.bm.getWorldPosition(gp);gp.sub(hp).normalize();","const gp=_bw[1].set(0,0,1);B.bm.getWorldQuaternion(_bw[2]);gp.applyQuaternion(_bw[2]);")
# стрела и тетива живут от наложения до выстрела
for k,a,b in (('bow1','dr:[.1,.56]','dr:[.23,.56]'),('bow2','dr:[.1,.54]','dr:[.22,.54]'),('bow3','dr:[.08,.62]','dr:[.26,.62]'),('bowA','dr:[.05,.4]','dr:[.16,.4]'),('kVolley','dr:[.02,.3]','dr:[.12,.3]')): rep(a,b)
open(sys.argv[2],'w',encoding='utf-8').write(s); print('f1 ok',len(s))
