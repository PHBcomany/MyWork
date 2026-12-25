# версия 48, часть 3: звери двора и питомец-медведь в стиле нового героя
import sys,os
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
a=s.index("// глаз с бликом на передней стенке головы\nconst EYE=");b=s.index("// готовые тела вида хранится одно" if "// готовые тела вида хранится одно" in s else "// готовое тело вида хранится одно",a)
s=s[:a]+open(os.path.join(D,'beast.js'),encoding='utf-8').read().rstrip()+"\n"+s[b:]
# длина ноги: у детёныша своя, шаг подогнан под неё
rep("boar:{v:.7,st:.32,","boar:{v:.7,st:.333,");rep("sheep:{v:.6,st:.38,","sheep:{v:.6,st:.375,")
rep("u.ph+=u.sp*dt*PI/(2*q.st*sc*Math.sin(q.am));","u.ph+=u.sp*dt*PI/(2*(u.st||q.st)*sc*Math.sin(q.am));")
# когда зверь щиплет траву, опускается и шея, а не только голова
rep("u.go=a.rotation.y;u.tm=rnd(0,9);u.rf=rnd(4,12)}","u.go=a.rotation.y;u.tm=rnd(0,9);u.rf=rnd(4,12);u.nk=0;u.h0=u.hd.position.y}")
rep("u.hd.rotation.x=u.hx;u.hd.rotation.y=u.hy;\n u.bd.rotation.x+=(bx","u.hd.rotation.x=u.hx;u.hd.rotation.y=u.hy;u.nk+=((eat&&!hun?1:0)-u.nk)*e*.8;u.hd.position.y=u.h0-u.nk*(q.nd||0);\n u.bd.rotation.x+=(bx")
rep("hg:.98,r:.95,h:1.85}","hg:.98,r:.95,h:1.85,nd:.25}");rep("hg:.82,r:.72,h:1.5}","hg:.82,r:.72,h:1.5,nd:.17}");rep("am:.55,hg:.5,r:.74,h:1.4}","am:.55,hg:.5,r:.74,h:1.4,nd:.09}")
# тело зверя это капсула от хвоста до морды: соседи не проходят друг сквозь друга, а переступают и отворачиваются
rep("nd:.25}","nd:.25,b:[.33,-.63,1.17]}");rep("nd:.17}","nd:.17,b:[.44,-.67,.89]}");rep("nd:.09}","nd:.09,b:[.3,-.5,1.04]}");rep("hen:{v:.62,st:.21,am:.62,hg:.62,r:.42,h:1.2}","hen:{v:.62,st:.21,am:.62,hg:.62,r:.42,h:1.2,b:[.21,-.54,.46]}")
rep("""for(const b of all)if(b!==a&&b.userData.pb===B){const x=a.position.x-b.position.x,z=a.position.z-b.position.z,d=Math.hypot(x,z)||.01,w=(q.r*sc+FRL[b.userData.t.k||'boar'].r*b.scale.x)*.82;if(d<w){const f=Math.min(1,dt*1.4)*(w-d)/d;a.position.x+=x*f;a.position.z+=z*f;if(u.md===1&&Math.random()<dt*3)u.go=Math.atan2(x,z)}}""",
"""const ox=a.position.x,oz=a.position.z;for(const b of all)if(b!==a&&b.userData.pb===B)farmPart(a,b,q,u,dt);if(B.tr)farmPart(a,B.tr,q,u,dt);
 u.sv+=(Math.min(q.v,Math.hypot(a.position.x-ox,a.position.z-oz)/Math.max(dt,.001))-u.sv)*Math.min(1,dt*7);""")
rep("u.nk=0;u.h0=u.hd.position.y}","u.nk=u.sv=0;u.h0=u.hd.position.y}")
rep("u.ph+=u.sp*dt*PI/(2*(u.st||q.st)*sc*Math.sin(q.am));const g=Math.min(1,u.sp/(q.v*.55))","u.ph+=(u.sp+u.sv)*dt*PI/(2*(u.st||q.st)*sc*Math.sin(q.am));const g=Math.min(1,(u.sp+u.sv)/(q.v*.55))")
# поилка в загоне твёрдая: подходят к ней, а не встают в воду. Новый зверь встаёт на свободное место, а не внутрь другого
rep("function syncAnimals(){animals.forEach(","function syncAnimals(){const put=[];animals.forEach(")
rep("{const o=APOS.get(t),ok=o&&o[3]===pb;b.position.set(ok?o[0]:rnd(pb[0]+1.3,pb[1]-1.3),0,ok?o[1]:rnd(pb[2]+1.3,pb[3]-1.3));b.rotation.y=ok?o[2]:rnd(0,7)}",
"if(!pb.tr){const m=PENS.indexOf(pb)?-1:1;pb.tr={position:{x:(pb[0]+pb[1])/2+m*((pb[1]-pb[0])/2-.75),z:pb[3]-1.35},rotation:{y:0},scale:{x:1},userData:{t:{k:'tr'}}}}\n  {const o=APOS.get(t),ok=o&&o[3]===pb,T=pb.tr.position;let X=0,Z=0,far=-1;if(ok){X=o[0];Z=o[1]}else for(let k=0;k<16;k++){const x=rnd(pb[0]+1.3,pb[1]-1.3),z=rnd(pb[2]+1.3,pb[3]-1.3);let d=Math.hypot(x-T.x,z-T.z);for(const q of put)if(q[2]===pb)d=Math.min(d,Math.hypot(q[0]-x,q[1]-z));if(d>far){far=d;X=x;Z=z}}put.push([X,Z,pb]);b.position.set(X,0,Z);b.rotation.y=ok?o[2]:rnd(0,7)}")
rep("const FRL={cow:","const FRL={tr:{b:[.34,-.71,.71]},cow:")
rep("function farmMove(a,dt,all){","""function farmPart(a,b,q,u,dt){const Q=FRL[b.userData.t.k||'boar'],s1=a.scale.x,s2=b.scale.x,X=a.position.x-b.position.x,Z=a.position.z-b.position.z,w1=q.b[0]*s1,w2=Q.b[0]*s2,w=w1+w2+.05;if(Math.hypot(X,Z)>w+q.b[2]*s1+Q.b[2]*s2)return;
 const sa=Math.sin(a.rotation.y),ca=Math.cos(a.rotation.y),sb=Math.sin(b.rotation.y),cb=Math.cos(b.rotation.y),p0=q.b[1]*s1+w1,p1=q.b[2]*s1-w1*.8,r0=Q.b[1]*s2+w2,r1=Q.b[2]*s2-w2*.8;let d=99,ex=0,ez=0,at=0;
 for(let i=0;i<4;i++){const z=p0+(p1-p0)*i/3;for(let j=0;j<4;j++){const y=r0+(r1-r0)*j/3,x=X+sa*z-sb*y,v=Z+ca*z-cb*y,h=Math.hypot(x,v);if(h<d){d=h;ex=x;ez=v;at=z}}}
 if(d>=w)return;const m=Math.min(Math.min(.5,dt*8)*(w-d),dt*1.2);if(d<w*.45){ex=X||.01;ez=Z;d=Math.hypot(ex,ez)}const f=m/d,side=ex*ca-ez*sa;a.position.x+=ex*f;a.position.z+=ez*f;
 if(Math.abs(at)>.2){const t=Math.max(-dt,Math.min(dt,side*f*.8/at));a.rotation.y+=t;u.go+=t}
 if(u.md===1&&at>.2&&ex*sa+ez*ca<0){u.sp*=Math.max(0,1-dt*20);if(Math.random()<dt*4)u.go=a.rotation.y+(side<0?-1:1)*rnd(.9,1.8)}}
function farmMove(a,dt,all){""")
open(f if len(sys.argv)<3 else sys.argv[2],'w',encoding='utf-8').write(s);print('p3 ok',len(s))
