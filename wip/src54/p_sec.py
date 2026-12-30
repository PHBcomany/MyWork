# p_sec.py <вход> <выход> : тайные комнаты за стенами с трещинами
import sys,os,re
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a));s=s.replace(a,b)
j=open(D+'/secret.js',encoding='utf-8').read().rstrip('\n')
rep(" const mob=(k,f)=>{if(GFXT!=='high')k+='~';",j+"\n const mob=(k,f)=>{if(GFXT!=='high')k+='~';")
rep("function clear(){clearParts();clearPcs();brks=[];chs=[];","function clear(){clearParts();clearPcs();brks=[];chs=[];secs=[];")
# место комнаты выбираем сразу после карты этажа: туда не попадут лава, факелы и украшения
rep("const L=gen(f);grid=L.g;","const L=gen(f);grid=L.g;secGen(L,f);secs=L.sec;")
rep("const nx=k=>k===L.far||L.fr>=0&&(k===L.fr||k===L.fr+N),","const nx=k=>k===L.far||L.fr>=0&&(k===L.fr||k===L.fr+N)||L.sec.some(s=>k===s.f||k===s.f+N),")
rep("hole=f%10===0?-1:L.far;dcell.clear();solid.length=0;RS(2);const CH=shell(L);","hole=f%10===0?-1:L.far;dcell.clear();solid.length=0;for(const s of secs)dcell.add(s.f);RS(2);const CH=shell(L);secFill(L,CH);")
rep("ek=shk(edge.filter(k=>(Math.abs(k%N-L.far%N)>1","ek=shk(edge.filter(k=>!dcell.has(k)&&(Math.abs(k%N-L.far%N)>1")
rep("floors.forEach(k=>{if(k===L.fr-N)return;const x=k%N,z=k/N|0;","floors.forEach(k=>{if(k===L.fr-N||secs.some(s=>Math.abs(k-s.f)<2))return;const x=k%N,z=k/N|0;")
rep("last=WART;last.length=0;","last=WART;last.length=0;for(const s of secs)last.push([wx(s.x),wx(s.z)-1,'sec']);")
# облик: скала и пол рисуются по клетке. Клетки у тайной комнаты идут в свои сетки: закрытую и открытую
a="  const ring=new Uint8Array(N*N).fill(9);let q=[];"
rep(a,"  let ring;const rings=()=>{ring=new Uint8Array(N*N).fill(9);let q=[];")
rep("ring[Y*N+X]=d;nx.push(Y*N+X)}}}q=nx}\n","ring[Y*N+X]=d;nx.push(Y*N+X)}}}q=nx}};rings();\n")
rep("  const H=DV.H,WL=B.wall;for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x;if(ring[k]>0&&ring[k]<9)H[k]=","  const H=DV.H,WL=B.wall,highs=()=>{for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x;if(ring[k]>0&&ring[k]<9)H[k]=")
rep("+(bi===4||bi===5?0:(x*7+z*13)%3*.04)}\n","+(bi===4||bi===5?0:(x*7+z*13)%3*.04)}};highs();\n")
rep("  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x,d=ring[k];if(!d||d>5)continue;const x0=wx(x)-1,x1=x0+2,z0=wx(z)-1,z1=z0+2,h=H[k],C=chunk(x0+1,z0+1),","  const rockAt=(x,z,C)=>{const k=z*N+x,d=ring[k];if(!d||d>5)return;const x0=wx(x)-1,x1=x0+2,z0=wx(z)-1,z1=z0+2,h=H[k],")
rep("   if(d===1)rim(x,z,h,C)}\n","   if(d===1)rim(x,z,h,C)};\n")
rep("  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x;if(!grid[k]||lava&&lava[k]||k===hole)continue;const y=gh[k],C=chunk(wx(x),wx(z)),ar=","  const floorAt=(x,z,C)=>{const k=z*N+x;if(!grid[k]||lava&&lava[k]||k===hole)return;const y=gh[k],ar=")
rep("   edges(x,z,y,C)}\n  return CH}","""   edges(x,z,y,C)};
  const cellAt=(x,z,C)=>{rockAt(x,z,C);floorAt(x,z,C)};
  for(let z=0;z<N;z++)for(let x=0;x<N;x++)if(secOf(L,x,z)<0)rockAt(x,z,chunk(wx(x),wx(z)));
  for(let z=0;z<N;z++)for(let x=0;x<N;x++)if(secOf(L,x,z)<0)floorAt(x,z,chunk(wx(x),wx(z)));
  // у каждой клетки здесь свой ряд случайных чисел: камни, которых не коснулся пролом, остаются на своих местах
  L.sec.forEach((s,i)=>{const draw=t=>{const C=CH[t+i]={f:GB(),r:GB(),s:HB(),g:HB()};for(let z=Math.max(0,s.z-10);z<=s.z;z++)for(let x=Math.max(0,s.x-7);x<=Math.min(N-1,s.x+7);x++)SV(20000+z*N+x,()=>cellAt(x,z,C))};s.ga=new THREE.Group();s.gb=new THREE.Group();s.gb.visible=false;lvl.add(s.ga,s.gb);draw('a');for(const k of s.ks)grid[k]=1;rings();highs();draw('b');for(const k of s.ks)grid[k]=0;rings();highs()});
  return CH}""")
rep("  for(const k in CH){const c=CH[k];for(const m of[c.f.mesh(c.m||dmat(bi,0)),c.r.mesh(dmat(bi,1)),c.s.size?c.s.mesh(dhouse()):null,c.g.size?c.g.mesh(dglow()):null])if(m){m.castShadow=false;lvl.add(m)}}}","  for(const k in CH){const c=CH[k],to=/^[ab]\\d/.test(k)?secs[+k.slice(1)]['g'+k[0]]:lvl;for(const m of[c.f.mesh(c.m||dmat(bi,0)),c.r.mesh(dmat(bi,1)),c.s.size?c.s.mesh(dhouse()):null,c.g.size?c.g.mesh(dglow()):null])if(m){m.castShadow=false;to.add(m)}}}")
# отпечаток этажа
rep("H(c.kd*2+c.mim)}\n","H(c.kd*2+c.mim)}for(const q of secs)H(q.f)\n")
rep("  updBrk(dt);updChest(dt);","  updBrk(dt);updChest(dt);updSec(dt);")
# карта: открытая комната появляется на плане сразу
rep("return{N,CS,grid,seen:seenA,v:seenV,fk:CO.fk,","return{N,CS,grid,gv:gridV,seen:seenA,v:seenV,fk:CO.fk,")
rep("function floorPlan(I){if(FLR&&FLR.g===I.grid)return FLR;","function floorPlan(I){if(FLR&&FLR.g===I.grid&&FLR.gv===I.gv)return FLR;")
rep("F=FLR={g,N,v:-1,n:0};","F=FLR={g,gv:I.gv,N,v:-1,n:0};")
rep("key(){const I=views.dungeon.mapInfo();return I.fk}","key(){const I=views.dungeon.mapInfo();return I.fk+'/'+I.gv}")
rep("I.lights.filter(l=>!(l.y<.21))","I.lights.filter(l=>!(l.y<.21)&&!l.hd)")
# звук находки
rep("  chlock:o=>{","""  secret:()=>{noise('lowpass',520,1,.004,.9,1,60,0,drive);noise('bandpass',900,1,.01,.5,.5,240,.05);tone(58,'sine',.004,.8,.8,26);for(let i=0;i<9;i++)noise('bandpass',rnd(400,1500),2.2,.002,.08,.28,null,.08+i*.07+rnd(0,.04));[392,523,659,784,1047,1319].forEach((f,i)=>{tone(f,'sine',.01,.9,.1,null,.42+i*.1);tone(f*1.5,'triangle',.01,.35,.025,null,.44+i*.1)})},
  chlock:o=>{""")
rep("['bm3','Большой бум',","['sec1','Тайное стало явным','Найдите тайную комнату','sec',1,150],['sec20','Чутьё искателя','Найдите 20 тайных комнат','sec',20,900],['bm3','Большой бум',")
open(sys.argv[2],'w',encoding='utf-8').write(s)
