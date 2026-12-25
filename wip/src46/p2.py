# v46, часть 2: предметы можно обойти, мелочь на полу, цветы, спокойный лёд
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src46/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
rep('// ===== Игра вместе: общее для сети и подземелья =====',rd('props3.js')+'// ===== Игра вместе: общее для сети и подземелья =====')
# ---- обход крупных предметов: мягко выталкиваем, застрять нельзя ----
rep(" let hole=-1;const dcell=new Set();"," let hole=-1;const dcell=new Set(),solid=[];\n // крупный предмет выталкивает того, кто в него вошёл. Если за спиной стена, пропускает: застрять нельзя\n function pushOut(p,r){for(const o of solid){if(o[3]&&o[3].off)continue;const dx=p.x-o[0],dz=p.z-o[1],R=o[2]+r,d=dx*dx+dz*dz;if(d>=R*R||d<1e-6)continue;const q=R/Math.sqrt(d),x=o[0]+dx*q,z=o[1]+dz*q;if(!blocked(x,z)){p.x=x;p.z=z}}}")
rep("dcell.clear();RS(2);","dcell.clear();solid.length=0;RS(2);")
rep("  dcell.add(k);m.scale.setScalar(s);","  dcell.add(k);if(D.cr)solid.push([x,z,D.cr*s]);m.scale.setScalar(s);")
rep("nodes.push(it);inter.push(it)}\n // сундук босса","nodes.push(it);inter.push(it);if(PROP[t]&&PROP[t].cr)solid.push([p.x,p.z,PROP[t].cr,it])}\n // сундук босса")
rep("ch.position.set(x,0,z);lvl.add(ch);","ch.position.set(x,0,z);lvl.add(ch);solid.push([x-.35,z,.5],[x+.35,z,.5]);")
rep("g.position.copy(p);lvl.add(g);g.userData.spin=b;","g.position.copy(p);lvl.add(g);solid.push([p.x-1,p.z,.36],[p.x+1,p.z,.36]);g.userData.spin=b;")
rep("const mv=moveP(dt,blocked,m.spd,B.ice);","const mv=moveP(dt,blocked,m.spd,B.ice);if(P.y<.7&&!P.dead)pushOut(P.pos,.26);")
rep("if(bl){e.str*=-1;e.pt=null;if(e.st==='chase')e.blk=.8}}","if(bl){e.str*=-1;e.pt=null;if(e.st==='chase')e.blk=.8}if(!D.fly&&d<26)pushOut(e.pos,.3)}")
rep("if(!blocked(c.p.x,nz))c.p.z=nz;","if(!blocked(c.p.x,nz))c.p.z=nz;pushOut(c.p,.2);")
# ---- украшений больше; на слабых настройках часть мест остаётся пустой, но одинаковой у всех ----
rep("for(let i=0;i<Math.min(46,ek.length);i++){RS(100+i);deco(D[i%D.length],ek[i])}}","for(let i=0;i<Math.min(64,ek.length);i++){RS(100+i);deco(D[i%D.length],ek[i],GFXT==='low'&&i>39)}\n   RS(90);const cl='cl'+BIO.indexOf(B),ck=shk(floors.filter(k=>k!==hole&&!dcell.has(k)&&!(lava&&lava[k])&&!(water&&water[k])&&L.dist[k]>1)).slice(0,130),sq=new THREE.Quaternion(),up=new V3(0,1,0);for(const v of[0,1]){const a=ck.filter((k,i)=>(i&1)===v),im=new THREE.InstancedMesh(propG(cl,BIO.indexOf(B),v),PRM,Math.max(1,a.length));a.forEach((k,i)=>{m4.compose(pv.set(wx(k%N)+rnd(-.75,.75),gh[k],wx(k/N|0)+rnd(-.75,.75)),sq.setFromAxisAngle(up,rnd(-.8,.8)),sv.setScalar(rnd(.75,1.2)));im.setMatrixAt(i,m4)});im.count=a.length;im.userData.keep=1;im.receiveShadow=true;lvl.add(im)}}")
rep(" function deco(kind,k){"," function deco(kind,k,skip){")
rep("m.rotation.y=-wx0*.55+rnd(-.5,.5);lvl.add(m);","m.rotation.y=-wx0*.55+rnd(-.5,.5);if(skip){solid.length-=D.cr?1:0;return}lvl.add(m);")
# ---- цветы: ромашка из двух головок вместо кубика на ножке ----
rep("fg=vgeo(VB().b(0,0,0,1,3,1,0x4a8a3a).b(-1,3,-1,2,1,2,0xffffff).b(0,3,0,2,1,2,0xffffff).s(0,4,0,0xffe070),1/16)","fg=vgeo(VB().b(0,0,0,1,4,1,0x5a9a48).b(1,1,0,2,1,1,0x6fae58).b(-2,2,0,2,1,1,0x5a9a48).b(-1,4,-1,3,1,3,0xffffff).s(0,5,0,0xffe070).b(3,0,2,1,2,1,0x5a9a48).b(2,2,1,3,1,3,0xf0f0f0).s(3,3,2,0xffe070),1/22)")
# ---- свет у спуска мягче ----
rep("y:.85,c:0xffb04a,k:1.5,r:4.6,g:1.5}","y:.85,c:0xffb04a,k:.75,r:4.2,g:1.3}");rep("y:.2,c:0xffa040,k:1.1,r:3})","y:.2,c:0xffa040,k:.7,r:3})")
# ---- ледяной пол: вместо частых штрихов большие ступенчатые заносы, фон чуть темнее, белых врагов видно ----
rep("for(let k=0;k<R*R*.16;k++){const q=Math.pow(r(),.5)*R,t=r()*6.3;f('rgba(226,242,255,.1)',X+Math.cos(t)*q*1.2,Y+Math.sin(t)*q*.8,6+(r()*10|0),2+(r()*2|0)*2)}","const a1=r()*6,a2=r()*6;for(let y=-R;y<R;y+=4)for(let x=-R*1.4;x<R*1.4;x+=4){const t=Math.atan2(y,x),d=Math.hypot(x/1.35,y/.8)/R*(1+.16*Math.sin(t*3+a1)+.1*Math.sin(t*5+a2));if(d<1)f(`rgba(222,238,252,${d<.45?.3:d<.75?.2:.1})`,X+x,Y+y,4,4)}")
rep("D=BIO[bi],FL=D.floor,WL=D.wall,","D=BIO[bi],FL=bi===2?D.floor.map(c=>sd(c,.86)):D.floor,WL=D.wall,")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p2 ok',len(s.encode()))
