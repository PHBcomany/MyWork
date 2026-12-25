# v44, часть 6: враги, боссы, украшения этажей и огонь на кухне без фигур, похожих на крест
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
# кости на полу: две кости порознь и череп, а не две кости накрест
rep("if(kind==='bones'){v.b(0,0,0,5,1,1,0xe6dfcc).b(2,0,-2,1,1,5,0xe6dfcc).b(4,0,1,3,2,3,0xe6dfcc).s(5,1,3,0x111111)}",
    "if(kind==='bones'){const B=0xe6dfcc,b=0xcfc6ae;v.b(0,0,-2,5,1,1,B).b(-1,0,-3,1,1,2,b).b(5,0,-2,1,1,2,b).b(0,0,1,1,1,3,B).b(-1,0,0,2,1,1,b).b(0,0,4,2,1,1,b).b(3,0,1,3,2,3,B).b(3,2,1,3,1,2,0xf2ecda).s(3,1,3,0x17120e).s(5,1,3,0x17120e).s(4,0,3,0x5a4c3e)}")
# крона дерева: бока плоские квадратные, без ступеньки крестом
rep("if(dx*dx+dz*dz+dy*dy*1.8<11)v.s(x,y,z,(x+y+z)%3?0x3a7a30:0x4a8a3a)","if(dx*dx+dz*dz+dy*dy*1.8<12.6)v.s(x,y,z,(x+y+z)%3?0x3a7a30:0x4a8a3a)")
# мечи и кинжалы без гарды: кольцо не шире клинка
rep(".b(0,-3,0,1,3,1,0x4a3020).b(-1,0,0,3,1,1,0x7a6242)",".b(0,-3,0,1,3,1,0x4a3020).b(-1,0,0,2,1,1,0x7a6242)")
rep(".b(0,-3,0,1,3,1,0x4a3020).b(-1,0,0,3,1,1,GOLD)",".b(0,-3,0,1,3,1,0x4a3020).b(0,0,-1,1,1,2,GOLD)")
rep(".b(0,-2,0,1,3,1,0x1a1424).b(-1,1,0,3,1,1,0x8a6ac0)",".b(0,-2,0,1,3,1,0x1a1424).s(0,1,0,0x8a6ac0)")
rep("RBX(a,-2,3,-7,4,3,14,IR);CRY(a,0,5,6,0,.8,1,6,1.6,0x8a7680);CRY(a,0,5,-6,0,.8,-1,6,1.6,0x8a7680)","RBX(a,-2,3,-4,4,3,8,IR);CRY(a,0,5,4,0,1,.35,7,1.5,0x8a7680);CRY(a,0,5,-4,0,1,-.35,7,1.5,0x8a7680)")
rep("RBX(a,-2,3,-9,4,3,18,GD)","RBX(a,-2,3,-5,4,3,10,GD)")
# камни в груди боссов: середина прямоугольная
rep("if(r<3)g.s(x,y,9,r<1.6?0xe8ffe0:GL)","if(r<3)g.s(x,y,9,Math.max(Math.abs(x+.5),Math.abs(y-21.5))<2?0xe8ffe0:GL)")
rep("if(r<3.6)g.s(x,y,z+1,r<1.8?0xf4feff:GL)","if(r<3.6)g.s(x,y,z+1,Math.abs(x)<2&&Math.abs(y-25.5)<1.6?0xf4feff:GL)")
# посох тени: длинные полосы вместо коротких колец
rep("BX(a,-1,-16,-1,2,52,2,(x,y)=>(y%9+9)%9<2?TR:0x3a2c54)","BX(a,-1,-16,-1,2,52,2,(x,y)=>(y%10+10)%10<4?TR:0x3a2c54)")
# осколки вокруг рукавиц кристального босса стоят по углам кубиков: у них ровные бока
rep("CRY(v,k+x+.5,-13,z+.5,x*.12,1,z*.12,6,1.8,0x9ae8ff)","CRY(v,k+x,-13,z,x*.12,1,z*.12,6,1.9,0x9ae8ff)")
# спутники живого кристалла: осколок из двух столбиков разной высоты
rep("q.b(x,y-2,z,1,5,1,0x8adcff).b(x-(x?0:1),y-1,z-(z?0:1),x?1:3,3,z?1:3,0xb8f0ff)","q.b(x,y-2,z,1,5,1,0x8adcff).b(x+(x?0:1),y-1,z+(z?0:1),1,3,1,0xb8f0ff)")
# светящиеся шары шамана и беса круглее
rep("R.gl(a,ELL(VB(),0,0,0,2,2,2,0),s,0x6affa4)","R.gl(a,ELL(VB(),0,0,0,3.3,3.3,3.3,0),s*.68,0x6affa4)")
rep("R.gl(u.aR,ELL(VB(),0,0,0,2.2,2.2,2.2,0),s,0xffa040,2.6)","R.gl(u.aR,ELL(VB(),0,0,0,3.3,3.3,3.3,0),s*.74,0xffa040,2.6)")
# череп лешего: между рогами мох, сверху больше нет белого креста
rep("for(let i=0;i<11;i++){const x=-5+i,n=4+Math.floor((5-Math.abs(x))*.8+HN(i,4,1)*4);BX(v,x,1-n,-1-(i&1),1,n,2,MS)}}})},","BX(v,-2,7,-3,4,1,4,MS);for(let i=0;i<11;i++){const x=-5+i,n=4+Math.floor((5-Math.abs(x))*.8+HN(i,4,1)*4);BX(v,x,1-n,-1-(i&1),1,n,2,MS)}}})},")
# лицо призрака шире: чернота вокруг глаз целая, а не крестом между ними
rep("(x,y,z)=>z>2&&y>0&&y<7&&Math.abs(x+.5)<3?0x0b0c18:FUR(c,0,8,.06,.9,1.2)(x,y,z));hv.b(-3,1,2,6,5,1,0x0b0c18)","(x,y,z)=>z>1&&y>0&&y<6&&Math.abs(x+.5)<4?0x0b0c18:FUR(c,0,8,.06,.9,1.2)(x,y,z));hv.b(-3,1,2,6,5,1,0x0b0c18)")
# огонь под котлом: язычки внизу два на два кубика
rep("const w=y<H*.45?1:0;for(let p=-w;p<=w;p++)for(let q=-w;q<=w;q++)if(!w||Math.abs(p)+Math.abs(q)<2)v.s(x+p,y,z+q,y>H*.6?c1:c0)","const w=y<H*.45?1:0;for(let p=0;p<=w;p++)for(let q=0;q<=w;q++)v.s(x+p,y,z+q,y>H*.6?c1:c0)")
# портрет: герой на миг встаёт прямо, иначе после прыжка или удара лицо уходило из круга
rep("scn.add(h);h.position.set(0,0,0);h.rotation.set(0,0,0);h.updateMatrixWorld(true);const bb=","scn.add(h);h.position.set(0,0,0);h.rotation.set(0,0,0);const JP=U.v3?[U.root,U.up,U.hd,U.aL,U.aR,U.eL,U.eR].map(q=>[q,q.position.clone(),q.rotation.clone()]):[];for(const[q]of JP)q.rotation.set(0,0,0);const scl=h.scale.clone();if(U.v3){h.scale.set(1,1,1);U.root.position.set(0,0,0);U.up.position.set(0,U.upY,0)}h.updateMatrixWorld(true);const bb=")
rep("scn.remove(h);if(par)par.add(h);h.position.copy(pos);h.rotation.copy(rot)}catch(e){console.warn(e)}}\nfunction updUnit(","scn.remove(h);if(par)par.add(h);h.position.copy(pos);h.rotation.copy(rot);h.scale.copy(scl);for(const[q,p,r]of JP)q.position.copy(p),q.rotation.copy(r)}catch(e){console.warn(e)}}\nfunction updUnit(")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p6 ok',len(s.encode()))
