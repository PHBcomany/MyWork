# v46, часть 1: предметы подземелий нарисованы заново: украшения у стен, жилы, травы, эссенция, ловушки, портал, спуск, сундук и пламя
import sys,re
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src46/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
def cut(a,b,c):
    # заменить кусок от a (вместе с ним) до b (без него)
    global s
    assert s.count(a)==1,(a[:120],s.count(a));i=s.index(a);j=s.index(b,i);old=s[i:j];s=s[:i]+c+s[j:];return old
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
rep('const GAMEV=45;','const GAMEV=46;')
rep('// ===== Игра вместе: общее для сети и подземелья =====',rd('props.js')+rd('props2.js')+'// ===== Игра вместе: общее для сети и подземелья =====')
# ---- одна сетка на все одинаковые предметы ----
cut(' const DG={};\n function decoGeo(kind)',' // ==== облик этажа:',rd('place.js'))
cut("  const glowM=G(B.torch,1.2),iceM=","  tl.forEach((l,i)=>{l.color.setHex(B.torch)","""  // украшения стоят у стен, в каждой клетке одно, и не закрывают спуск
  {const D=PSET[BIO.indexOf(B)],ek=shk(edge.filter(k=>Math.abs(k%N-L.far%N)>1||Math.abs((k/N|0)-(L.far/N|0))>1));for(let i=0;i<Math.min(46,ek.length);i++){RS(100+i);deco(D[i%D.length],ek[i])}}
""")
# ---- спуск на следующий этаж ----
cut("  if(f%10!==0){const stairs=new THREE.Group();","  if(f%5===0&&f%10!==0)addPortal(","""  if(f%10!==0){const st=stairsAt(L.far);inter.push({p:exit,r:1.9,label:`Спуститься на этаж ${f+1}`,act(){descend()}})}
""")
rep("cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!(lava&&lava[k])));","cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!dcell.has(k)&&!(lava&&lava[k])));")
rep("if(!grid[k]||lava&&lava[k])continue;const y=gh[k],C=chunk(wx(x),wx(z))","if(!grid[k]||lava&&lava[k]||k===hole)continue;const y=gh[k],C=chunk(wx(x),wx(z))")
rep("  RS(2);const CH=shell(L);","  hole=f%10===0?-1:L.far;dcell.clear();RS(2);const CH=shell(L);")
# ---- портал, жилы и травы, ловушки ----
cut(" function addPortal(p){"," const mob=(k,f)=>{",rd('nodes.js'))
cut(" function addTrap0(p,t0){"," function updTraps(dt){",rd('trap.js'))
rep("n.o.userData.float.rotation.y+=dt*2;","n.o.userData.float.rotation.y+=dt*1.4;")
# ---- сундук босса открывается ----
cut("const ch=new THREE.Group();ch.add(vprop(VB().b(-5,0,-3,10,5,7,0x8a5a2e)","burst(lvl,ch.position.clone().setY(1),0xffd040,20,2,4,.1,1);","const ch=bossChest(p.x,p.z+2.5);")
rep("act(){if(it.off)return;it.off=1;ch.visible=false;burst(lvl,it.p.clone().setY(.8),0xffd040,30,3,6,.12,1.2);","act(){if(it.off)return;it.off=1;ch.userData.open();")
rep("const SL=boss&&boss.sl;modal('Добыча босса',","const SL=boss&&boss.sl;later(.75,()=>modal('Добыча босса',")
rep("[['Забрать'],['Открыть сумку',()=>openInv('eq'),'ghost']])}};\n  inter.push(it);","[['Забрать'],['Открыть сумку',()=>openInv('eq'),'ghost']]))}};\n  inter.push(it);")
# ---- пламя факелов и жаровен ----
rep("flame=(x,y,z,s)=>{const f=at(box(.16*s,.26*s,.16*s,G(bi===1?B.torch:B.flame||0xffa040,2.5)),x,y,z);lvl.add(f);torches.push(f);return f};","flame=(x,y,z,s)=>{const f=propM('flame');f.castShadow=f.receiveShadow=false;f.scale.setScalar(.8*s);f.position.set(x,y-.13*s,z);f.userData.s=.8*s;lvl.add(f);torches.push(f);return f};")
rep("if(bi===1){b(0,1.5,.12,.2,.34,.24,0xd8d0c0,4);const f=flame(x-dx*.2,1.78,z-dz*.2,1);f.scale.set(2.8,.6,2.8)}","if(bi===1){const m=propM('wlamp');m.position.set(x,1.42,z);m.rotation.y=dz?0:dx>0?-PI/2:PI/2;m.castShadow=false;lvl.add(m);torches.push(m);m.userData.s=0}")
rep("const f=flame(o.p.x,o.top+1.52,o.p.z,2.3);f.scale.set(1.1,1,1.1);","flame(o.p.x,o.top+1.6,o.p.z,2.3);")
rep("torches.forEach((t,i)=>t.scale.y=1+Math.sin(T*12+i)*.15);","torches.forEach((t,i)=>{const k=t.userData.s;if(k){t.scale.y=k*(1+Math.sin(T*12+i)*.12+Math.sin(T*7.3+i*2)*.07);t.rotation.y=Math.sin(T*2.6+i)*.5}});")
# ---- листья кувшинок ----
rep("const lp=at(box(.5,.05,.5,M(0x3a7a3a)),0,0,0);lp.position.set(","const lp=propM('lily',i);lp.scale.setScalar(rnd(.8,1.25));lp.position.set(");rep(",-.12,wx(k/N|0)+rnd(-.6,.6));lp.rotation.y=rnd(0,3);",",-.135,wx(k/N|0)+rnd(-.6,.6));lp.rotation.y=rnd(0,6);")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p1 ok',len(s.encode()))
