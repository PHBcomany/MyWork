# v46, часть 4: крупные предметы обтекаются, а не останавливают, и никогда не перегораживают проход
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src46/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
def cut(a,b,c):
    global s
    assert s.count(a)==1,(a[:120],s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+c+s[j:]
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
cut(" // крупный предмет выталкивает того, кто в него вошёл."," function propM(k,i){",rd('solid.js'))
rep("if(P.y<.7&&!P.dead)pushOut(P.pos,.26);","if(P.y<.7&&!P.dead)pushOut(P.pos,.26,P.vel.x,P.vel.z,dt);")
rep("if(!D.fly&&d<26)pushOut(e.pos,.3)}","if(!D.fly&&d<26)pushOut(e.pos,.3,mx*sp,mz*sp,dt)}")
rep("pushOut(c.p,.2);","pushOut(c.p,.2,dv.x*sp,dv.z*sp,dt);")
# ---- украшение помнит свою сетку и свет: если оно перегородит проход, его не будет ----
rep("if(D.cr)solid.push([x,z,D.cr*s]);m.scale.setScalar(s);","const so=[x,z,D.cr*s,null,m,null,wx0,wz];if(D.cr&&!skip)solid.push(so);m.scale.setScalar(s);")
rep("if(skip){solid.length-=D.cr?1:0;return}lvl.add(m);","if(skip)return;lvl.add(m);")
rep("LTS.push({x,z:z+.2,y:D.l[1]*s,c,k:D.l[2],r:D.l[3]*(.7+s*.3)})}return m}","LTS.push(so[5]={x,z:z+.2,y:D.l[1]*s,c,k:D.l[2],r:D.l[3]*(.7+s*.3)})}return m}")
rep("  for(const it of inter)if(it.o&&it.p)it.o.position.y+=GH(it.p.x,it.p.z);","  openWay(L.st[1]*N+L.st[0]);\n  for(const it of inter)if(it.o&&it.p)it.o.position.y+=GH(it.p.x,it.p.z);")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p4 ok',len(s.encode()))
