# v46, часть 5: портал столицы того же вида, что в подземельях, только сиреневый
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src46/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
def cut(a,b,c):
    global s
    assert s.count(a)==1,(a[:120],s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+c+s[j:]
# оба слоя вихря крутятся навстречу
rep("it.o.userData.spin.rotation.z+=dt*2;","it.o.userData.spin.rotation.z+=dt*1.6;it.o.userData.spin2.rotation.z+=dt*2.3;")
cut(" {const ob=new THREE.Group(),v=VB();v.b(-4,0,-4,8,1,8,0x5a5668)","  inter.push({p:new V3(5.6,0,77),r:2.6,label:'Портал: подземелья и дом'",""" {const ob=gateMesh(1,0xc8a8ff,0xf2e6ff);ob.scale.setScalar(1.25);ob.position.set(5.6,0,77);ob.userData.dyn=1;sc.add(ob);CGT=ob;for(const x of[-1.15,-.4,.4,1.15])cC.push([5.6+x,77,.55]);MAP.poi.push([5.6,77,'gate','Портал: подземелья и дом']);
""")
rep("let DRS=[];const FLMC=[];","let DRS=[],CGT=null;const FLMC=[];")
rep("for(const f of FLMC)if(f.visible=","if(CGT&&(CGT.visible=Math.abs(77-P.pos.z)<46)){const u=CGT.userData;u.spin.rotation.z+=dt*1.4;u.spin2.rotation.z+=dt*2;if(Math.random()<dt*7){const a=rnd(0,PI*2);burst(sc,new V3(5.6+Math.cos(a)*1.5,.3,77+Math.sin(a)*1),0xc49aff,1,.1,1.7,.07,1.1,-.8)}}for(const f of FLMC)if(f.visible=")
# сиреневый отсвет на мостовой
rep("for(const q of smokes)if(q[3]==='fire')G.push([q[0],q[1],q[2],7,0xffae50,1]);","for(const q of smokes)if(q[3]==='fire')G.push([q[0],q[1],q[2],7,0xffae50,1]);G.push([5.6,1.5,78,5.5,0x9a62ff,1.3]);")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p5 ok',len(s.encode()))
