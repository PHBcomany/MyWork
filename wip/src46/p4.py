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
# враг у предмета идёт в обход по клеткам, а если за секунду не сдвинулся, предмет его пропускает
rep("if(!D.fly&&d<26)pushOut(e.pos,.3)}","if(!D.fly&&d<26){if(e.gst>0)e.gst-=dt;else{if(pushOut(e.pos,.3,mx*sp,mz*sp,dt)&&e.st==='chase')e.blk=.8;if(solid.some(o=>(e.pos.x-o[0])**2+(e.pos.z-o[1])**2<(o[2]+.36)**2)&&Math.hypot(e.pos.x-(e.gx||0),e.pos.z-(e.gz||0))<.35){if((e.gt=(e.gt||0)+dt)>1){e.gt=0;if(e.st==='chase'||e.st==='return')e.gst=.9;else e.pt=null}}else{e.gt=0;e.gx=e.pos.x;e.gz=e.pos.z}}}}")
rep("if(e.st==='chase'&&see&&!D.ranged&&d>1.6&&d<5){const a=(e.fa","if(e.st==='chase'&&see&&!D.ranged&&d>1.6&&d<5&&!(e.blk>0)){const a=(e.fa")
rep("pushOut(c.p,.2);","pushOut(c.p,.2,dv.x*sp,dv.z*sp,dt);")
# ---- украшение помнит свою сетку и свет: если оно перегородит проход, его не будет ----
rep("if(D.cr)solid.push([x,z,D.cr*s]);m.scale.setScalar(s);","const so=[x,z,D.cr*s,null,m,null,0];if(D.cr&&!skip)solid.push(so);m.scale.setScalar(s);")
rep("if(skip){solid.length-=D.cr?1:0;return}lvl.add(m);","if(skip)return;lvl.add(m);")
rep("LTS.push({x,z:z+.2,y:D.l[1]*s,c,k:D.l[2],r:D.l[3]*(.7+s*.3)})}return m}","LTS.push(so[5]={x,z:z+.2,y:D.l[1]*s,c,k:D.l[2],r:D.l[3]*(.7+s*.3)})}return m}")
rep("  for(const it of inter)if(it.o&&it.p)it.o.position.y+=GH(it.p.x,it.p.z);","  openWay(L.st[1]*N+L.st[0]);ringSolid();\n  for(const it of inter)if(it.o&&it.p)it.o.position.y+=GH(it.p.x,it.p.z);")
# ---- клетка под колонной не входит в волну пути: враг, стоящий у колонны, идёт к лучшей соседней клетке ----
rep("if(k<0||k>=N*N||flow[k]<0)return null;let best=k,bv=flow[k];","if(k<0||k>=N*N)return null;let best=k,bv=flow[k]<0?1e9:flow[k];")
# ---- колонна закрывает врагу обзор, но не дорогу: он просто обходит её, а путь по клеткам нужен только за стеной ----
rep("function los(a,b){","function los(a,b,w){");rep("if(!cell(x,z))return false;for(const o of obst)if((x-o[0])**2+(z-o[1])**2<o[2]*o[2])return false}return true}\n function pathDir","if(!cell(x,z))return false;if(!w)for(const o of obst)if((x-o[0])**2+(z-o[1])**2<o[2]*o[2])return false}return true}\n function pathDir")
rep("if(e.st==='chase'&&(!see||(e.blk||0)>0)){const pd=pathDir(e,H);","if(e.st==='chase'&&((e.blk||0)>0||!see&&!(d<14&&los(e.pos,TP,1)))){const pd=pathDir(e,H);")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p4 ok',len(s.encode()))
