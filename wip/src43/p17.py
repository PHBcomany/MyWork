# Эффекты боя: все частицы четырьмя вызовами вместо сотен сеток, след клинка, взмахи, вспышки, волны, трещины, круги рун
import sys,re
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
D=__file__.rsplit('/',1)[0]+'/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    # вырезать от начала a до начала b
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
rep("const PMS={};const pmat=" if s.count("const PMS={};const pmat=") else ",PMS={};const pmat=c=>PMS[c]||(PMS[c]=new THREE.MeshBasicMaterial({color:c}));",";")
rep("let parts=[];\nfunction imCull","function imCull")
cut("const PFREE=[];const pcap=()=>","\n// ===== Воксели =====",rd('fx.js'))
# подземелье: взмахи и попадания
cut(" const CRG={};function crescent("," // ---- друид: объёмные корни",rd('dfx.js'))
cut(" function impact(K,p,col){const cs="," function chainLightning(t0,dmg)",rd('dfx2.js'))
rep(" function projMesh(col,size,kind,id){const g=new THREE.Group();let ori=0;"," function projMake(col,size,kind,id){const g=new THREE.Group();let ori=0;")
cut(" function magicCircle(pos,R0,dur,big,A){"," function castRune(col,big,A)",""" // круг рун: два слоя крутятся навстречу, вверх поднимаются огоньки
 function magicCircle(pos,R0,dur,big,A){const cl=A?A.C:C,cs=MC[cl.id]||[cl.col,0xffd870,0xffffff],own=A||P,T=runeTex(cl.id),g=new THREE.Group(),a=flat(T[0],cs[0]),b=flat(T[1],cs[1]);g.add(a,b);b.position.y=.015;const at=big?pos.clone():own.pos;lvl.add(g);
  fx.push({m:g,t:0,d:dur,f:(o,k)=>{o.position.set(at.x,GH(at.x,at.z)+.07,at.z);a.scale.setScalar(R0*ease(Math.min(1,k/.2))+.01);b.scale.setScalar(R0*ease(Math.max(0,Math.min(1,(k-.06)/.22)))+.01);a.rotation.y=k*dur*1.3;b.rotation.y=-k*dur*2;const op=k>.6?1-(k-.6)/.4:1;a.material.opacity=op;b.material.opacity=op*.9}});
  for(let k=0;k<(big?20:9);k++){const an=rnd(0,PI*2),r=rnd(.25,1)*R0;later(rnd(0,dur*.5),()=>puff(lvl,new V3(at.x+Math.cos(an)*r,GH(at.x,at.z)+.12,at.z+Math.sin(an)*r),pick(cs),.2,.05,.75,rnd(1.2,2.4)))}}
""")
cut(" function shockwave(pos,R,col,dur){const m="," function wProc(e,dmg){","")
rep("burst(lvl,e.pos.clone().setY((e.D.h||1.6)*.55),crit?0xffe070:0xfff2d0,crit?10:5,2.6,2.2,.07,.28);e.hit=.18;","hitFx(e,crit,d);e.hit=.18;")
rep("if(e.wind&&crit)e.wind=0}burst(lvl,e.pos.clone().setY(.8),crit?0xffd23a:0xffffff,crit?8:4,2.5,2.5,.07,.35);if(e.hp<=0)killFoe(e)}","if(e.wind&&crit)e.wind=0}if(e.hp<=0)killFoe(e)}")
rep("burst(lvl,boss.pos.clone().setY(1.8),0xff8a3a,4,3,2,.09,.4);if(CO.own)bossTake(d)","hitFx(boss,crit,d);if(CO.own)bossTake(d)")
rep("burst(lvl,e.pos.clone().setY(e.D.fly?1.2:.6),e.D.col,18,3,4,.13,.8);","{const p=e.pos.clone().setY(GH(e.pos.x,e.pos.z)+(e.D.fly?1.2:.7));burst(lvl,p,e.D.col,18,3,4.5,.15,.85);puff(lvl,p,0xffe8c0,.6,2.6,.24);sparks(lvl,p,[0xfff2d0,e.D.col],10,{sp:8,life:.36,up:2})}")
# взмахи берутся из общего запаса и гаснут, а не удаляются
rep("if(f.t>=f.d){lvl.remove(f.m);fx.splice(i,1)}}","if(f.t>=f.d){if(f.e)f.e();else lvl.remove(f.m);fx.splice(i,1)}}")
rep("dying=[];fx=[];shots=[];eshots=[];traps=[];zones=[];","dying=[];fx=[];for(const m of SWL)m.visible=false;shots=[];eshots=[];traps=[];zones=[];")
rep("plight.position.set(P.pos.x,3,P.pos.z+.5);","plight.position.set(P.pos.x,3,P.pos.z+.5);{PLF.t-=dt;const q=Math.max(0,PLF.t/PLF.d);if(q>0||PLF.o){plight.color.copy(PLB).lerp(PLF.c,q*.6);plight.intensity=1.4+PLF.k*q;PLF.o=q>0}}")
rep("setHero(sc);P.max=maxHP();P.mmax=maxMP();","setHero(sc);fxWarm();P.max=maxHP();P.mmax=maxMP();")
# луч: общие кубики вместо новых сеток
rep("const L=a.distanceTo(b),x=new THREE.Mesh(new THREE.BoxGeometry(w,w,L),m);x.position","const L=a.distanceTo(b),x=new THREE.Mesh(PGEO,m);x.scale.set(w,w,L);x.userData.w=w;x.position")
rep("o.children.forEach(ch=>{ch.scale.x=ch.scale.y=Math.max(.05,w)});c1.opacity=w;","o.children.forEach(ch=>{ch.scale.x=ch.scale.y=ch.userData.w*Math.max(.05,w)});c1.opacity=w;")
rep("new THREE.RingGeometry(.42,.56,20),new THREE.MeshBasicMaterial({color:0x8ad8ff,transparent:true,opacity:.75,depthTest:false,depthWrite:false}));xray.rotation.x=-PI/2;xray.renderOrder=9;sc.add(xray);","new THREE.RingGeometry(.44,.55,24),new THREE.MeshBasicMaterial({color:0x8ad8ff,transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));xray.rotation.x=-PI/2;xray.renderOrder=2;{const m=new THREE.Mesh(xray.geometry,new THREE.MeshBasicMaterial({color:0x8ad8ff,transparent:true,opacity:.22,depthWrite:false,depthFunc:THREE.GreaterDepth}));m.renderOrder=9;xray.add(m)}sc.add(xray);")
rep("xray.position.set(P.pos.x,.08+P.y,P.pos.z);","xray.position.set(P.pos.x,(P.gh||0)+.08,P.pos.z);")
open(out,'w',encoding='utf-8').write(s);print('p17 ok',len(s))
