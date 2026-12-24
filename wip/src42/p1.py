# версия 42, часть 1: подземелье для нескольких игроков
import sys,re
D='/tmp/qa/town/src42/'
src=open(sys.argv[1],encoding='utf-8').read()
rd=lambda n:open(D+n,encoding='utf-8').read().rstrip('\n')+'\n'
def rep(a,b,n=1):
    global src
    c=src.count(a)
    assert c==n,(n,c,a[:140])
    src=src.replace(a,b)
def cut(a,z,b):
    """заменить всё от a (включая) до z (не включая)"""
    global src
    assert src.count(a)==1,('a',src.count(a),a[:140])
    i=src.index(a);j=src.index(z,i+1)
    old=src[i:j];src=src[:i]+b+src[j:]
    return old

# ---- номер версии и общее состояние ----
rep("(()=>{const sc=new THREE.Scene();sc.background=new THREE.Color(0x07060b)",rd('co.js')+"CO.hs=[P];\n(()=>{const sc=new THREE.Scene();sc.background=new THREE.Color(0x07060b)")
rep('Версия игры: 41</p>','Версия игры: ${GAMEV}</p>')

# ---- этаж: одинаковый у всех, кто в одном походе ----
rep("timers=[],rooms=[],traps=[],flow=null,flowK=-1;","timers=[],rooms=[],traps=[];")
rep("traps=[];flowK=-1;zones=[];","traps=[];zones=[];")
rep("function clear(){clearParts();if(lvl){sc.remove(lvl);","function clear(){clearParts();if(lvl){for(const o of lvl.children.slice())if(o.userData.mate)lvl.remove(o);sc.remove(lvl);")
rep("L.rooms.filter(r=>!r.ks.includes(stK)&&!r.ks.includes(L.far)&&r.ks.length>14).sort(()=>Math.random()-.5);let nd=0;","shk(L.rooms.filter(r=>!r.ks.includes(stK)&&!r.ks.includes(L.far)&&r.ks.length>14));let nd=0;")
rep("rooms.slice().sort(()=>Math.random()-.5).slice(0,2+","shk(rooms).slice(0,2+")
rep("else{const ks=r.ks.filter(inner).sort(()=>Math.random()-.5);","else{const ks=shk(r.ks.filter(inner));")
rep("  tc.sort(()=>Math.random()-.5);const tsel=[];for(const t of tc){","  const tsel=[];for(const t of shk(tc)){")
rep("cand=L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!(lava&&lava[k])).sort(()=>Math.random()-.5);","cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!(lava&&lava[k])));")
rep("ks=r.ks.filter(k=>!(lava&&lava[k])).sort(()=>Math.random()-.5);","ks=shk(r.ks.filter(k=>!(lava&&lava[k])));")
rep("const tc=L.cells.filter(k=>L.dist[k]>5&&k!==L.far&&!(lava&&lava[k])&&!L.rooms.some(r=>r.ks.includes(k))).sort(()=>Math.random()-.5);","const tc=shk(L.cells.filter(k=>L.dist[k]>5&&k!==L.far&&!(lava&&lava[k])&&!L.rooms.some(r=>r.ks.includes(k))));")
cut(" let fid=0,coopSeed=null;function build(f){"," function build0(f){fid=0;",""" // Поход задаётся числом SEED: по нему этаж строится одинаково у всех, кто в этом походе.
 // RS начинает новый ряд случайных чисел перед каждой частью этажа, SV даёт каждому существу свой ряд: уже готовые в памяти модели и картинки не сдвигают расстановку
 let fid=0,fbase=0,TC=0,SEED=0,SR=0;const gone=new Set();
 const mulb=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const RS=k=>{if(SR)Math.random=mulb(SR+k*15485863|0)},SV=(k,f)=>{if(!SR)return f();const r=Math.random;Math.random=mulb((SR^k*2654435761)|0);try{return f()}finally{Math.random=r}};
 const shk=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]);
 // собранное на этаже: если уйти и вернуться к другу, руда и травы не вырастают заново
 let I0=[];const offs=new Map();
 function build(f){offs.set(CO.fk,I0.map((it,i)=>it.off?i:-1).filter(i=>i>=0));if(offs.size>20)offs.delete(offs.keys().next().value);const R0=Math.random;SR=(Math.imul(SEED,7919)+f*104729|0)||1;try{RS(1);build0(f)}finally{Math.random=R0;SR=0}
  fbase=fid;TC=0;gone.clear();
  // отпечаток этажа: друзья видят друг друга, только если карта, враги и ловушки совпали
  let h=5381;const H=v=>{h=Math.imul(h,33)^Math.round(v)|0};for(let k=0;k<N*N;k++)H((grid[k]?1:0)+(lava&&lava[k]?2:0)+(water&&water[k]?4:0)+gh[k]*25);for(const o of obst){H(o[0]*50);H(o[1]*50)}for(const e of foes){H(e.t.charCodeAt(0)*31+e.t.charCodeAt(1));H(e.home.x*50);H(e.home.z*50);H(e.el|0)}for(const t of traps){H(t.p.x*50);H(t.p.z*50);H(t.t*50)}
  CO.sd=SEED;CO.md=EPIC?2:HEROIC?1:0;CO.fk=[SEED,CO.md,f,(h>>>0).toString(36)].join(':');CO.ev=[];CO.hits=[];told.clear();CO.wait=0;fallen(0);
  I0=inter.slice();for(const i of offs.get(CO.fk)||[]){const it=I0[i];if(!it||it.off)continue;it.off=1;if(it.o)lvl.remove(it.o);if(it===babe)babe=null;if(it===cub)cub=null}
  const L=MP.onFloor(CO.fk);CO.ek=1+L.reduce((m,p)=>Math.max(m,p.ek),0);const w=CO.want&&L.find(p=>p.peer===CO.want.to);CO.want=null;
  if(L.length){const c=w&&!w.dead?new V3(w.tx,0,w.tz):P.pos.clone();for(let i=0;i<24;i++){const a=i*2.4+CO.ek,r=1.3+(i>11?1:0),p=c.clone().add(new V3(Math.cos(a)*r,0,Math.sin(a)*r));if(!blocked(p.x,p.z)&&!onLava(p)&&los(c,p)&&!L.some(q=>Math.hypot(q.tx-p.x,q.tz-p.z)<1)){P.pos.copy(p);break}}cam.position.copy(P.pos).add(off);if(w)P.inv=2}}
""")
rep(" function build0(f){fid=0;clear();F=f;S.best=Math.max(S.best,f);"," function build0(f){fid=0;clear();F=f;if(f<=(S.best||0)+1)S.best=Math.max(S.best||0,f);")
rep("  walls.forEach(k=>{const x0=wx(k%N),z0=wx(k/N|0),hb=","  RS(2);walls.forEach(k=>{const x0=wx(k%N),z0=wx(k/N|0),hb=")
rep("  lava=B.lava?new Uint8Array(N*N):null;if(lava){","  RS(3);lava=B.lava?new Uint8Array(N*N):null;if(lava){")
rep("  const rb0=[];gh=new Float32Array(N*N);obst=[];","  RS(4);const rb0=[];gh=new Float32Array(N*N);obst=[];")
rep("  const edge=floors.filter(k=>{","  RS(5);const edge=floors.filter(k=>{")
rep("for(let i=0;i<46&&edge.length;i++){const p=cpos(pick(edge));","for(let i=0;i<46&&edge.length;i++){RS(100+i);const p=cpos(pick(edge));")
rep(" function deco(kind,p,mat){const m=new THREE.Mesh("," function deco(kind,p,mat){const ox=rnd(-.5,.3),oz=rnd(-.5,.3),ro=(Math.random()*4|0)*PI/2,m=new THREE.Mesh(")
rep("m.position.set(p.x+rnd(-.5,.3),0,p.z+rnd(-.5,.3));m.rotation.y=(Math.random()*4|0)*PI/2;","m.position.set(p.x+ox,0,p.z+oz);m.rotation.y=ro;")
# столбы: место из общего ряда, вид из своего (three.js сам тратит случайные числа на каждый новый предмет)
rep("obst.push([p.x,p.z,.5]);\n     const hgt=rnd(1.2,3),","obst.push([p.x,p.z,.5]);\n     SV(100+obst.length,()=>{const hgt=rnd(1.2,3),")
rep("rbk.rotation.y=rnd(0,3);g.add(rbk)}g.position.copy(p);sh(g);lvl.add(g)}}}","rbk.rotation.y=rnd(0,3);g.add(rbk)}g.position.copy(p);sh(g);lvl.add(g)})}}}")
rep("  const tc=[];floors.forEach(k=>{const x=k%N,z=k/N|0;for(const[dx,dz]of","  RS(6);const tc=[];floors.forEach(k=>{const x=k%N,z=k/N|0;for(const[dx,dz]of")
rep("  const exit=cpos(L.far),cand=","  RS(7);const exit=cpos(L.far),cand=")
rep("o=golem(BK);$('#bossbar h3')","o=SV(1,()=>golem(BK));$('#bossbar h3')")
rep("  const nN=f%10===0?0:14+Math.min(8,f);","  RS(9);const nN=f%10===0?0:14+Math.min(8,f);")
rep("  const fN=f%10===0?0:Math.min(64,24+Math.round(f*3));let placed=0;","  RS(10);const fN=f%10===0?0:Math.min(64,24+Math.round(f*3));let placed=0;")
rep("  if(f>=2&&f%10!==0){const tc=shk(","  RS(11);if(f>=2&&f%10!==0){const tc=shk(")
rep("i<Math.min(10,3+f)&&i<tc.length;i++)addTrap(cpos(tc[i]))}","i<Math.min(10,3+f)&&i<tc.length;i++)addTrap(cpos(tc[i]),rnd(0,3.2))}")
rep("  if(f%10!==0&&Math.random()<.6&&cand.length)addBabe(","  RS(12);if(f%10!==0&&Math.random()<.6&&cand.length)addBabe(")
rep(" function addTrap(p){const g="," const addTrap=(p,t)=>SV(3000+traps.length,()=>addTrap0(p,t));\n function addTrap0(p,t0){const g=")
rep("traps.push({p:p.clone(),sp,gl,t:rnd(0,3.2),hit:0})}","traps.push({p:p.clone(),sp,gl,t:t0,hit:0})}")
rep("cub=null;if(f%10!==0&&(f===2||","cub=null;RS(8);if(f%10!==0&&(f===2||")
rep(" function addNode(t,p){const g=new THREE.Group(),r=RES[t],k=r[2];"," const addNode=(t,p)=>SV(1000+nodes.length,()=>addNode0(t,p));\n function addNode0(t,p){const g=new THREE.Group(),r=RES[t],k=r[2];")
rep(" function addFoe(t,p,alerted){const D="," const addFoe=(t,p,al)=>SV(5000+fid,()=>addFoe0(t,p,al));\n function addFoe0(t,p,alerted){const D=")

# ---- ловушки, путь, тревога ----
rep("function updTraps(dt){for(const t of traps){t.t+=dt;const c=t.t%3.2;","function updTraps(dt){for(const t of traps){const c=(t.t+TC)%3.2;")
rep("  if(up)for(const e of foes)if(!e.D.fly&&","  if(up&&CO.own)for(const e of foes)if(!e.D.fly&&")
cut(" // поиск пути: волна от клетки героя"," function los(a,b){",""" // поиск пути: волна от клетки героя, враги идут по ней, если не видят его напрямую. У каждого героя своя волна
 function updFlow(H){if(!grid)return null;const k=ci(H.pos.z)*N+ci(H.pos.x);if(k===H.flK&&H.flG===grid)return H.flow;H.flK=k;H.flG=grid;const flow=H.flow=H.flow||new Int16Array(N*N);flow.fill(-1);if(!(k>=0&&k<N*N)||!grid[k])return flow;const obsAt=n=>{const p=cpos(n);return obst.some(o=>(p.x-o[0])**2+(p.z-o[1])**2<(o[2]+.35)**2)};const q=[k];flow[k]=0;
  for(let h=0;h<q.length;h++){const c=q[h];for(const d of[1,-1,N,-N]){const n=c+d;if(n>=0&&n<N*N&&grid[n]&&flow[n]<0&&!obsAt(n)){flow[n]=flow[c]+1;q.push(n)}}}return flow}
""")
rep(" function pathDir(e){if(!flow)return null;"," function pathDir(e,H){const flow=updFlow(H);if(!flow)return null;")
rep(" function aggro(e){if(e.st==='chase')return;sfx('alert');e.st='chase';"," function aggro(e,H){if(!CO.own||e.st==='chase')return;sfx('alert');e.st='chase';if(H)e.tg=H;")

# ---- урон врагам и боссу ----
rep("function hurtFoe(e,d){if(e.hp<=0)return;if(typeof MP!=='undefined'&&MP.coopHit&&!hurtFoe.remote)MP.coopHit(e.id,d);","function hurtFoe(e,d){if(e.hp<=0)return;")
rep("d*=1+tal('exec')/100;e.hp-=d;sfx('hit',{crit});shake=Math.max(shake,crit?.26:.1);","d*=1+tal('exec')/100;if(CO.own){e.hp-=d/CO.k();e.hb=P}else{CO.hit(e.id,d,crit?1:0);e.hp=Math.max(1,e.hp-d/CO.k())}sfx('hit',{crit});shake=Math.max(shake,crit?.26:.1);")
rep("P.hp=Math.min(P.max,P.hp+d*tal('leech')/100);aggro(e);floater(e.pos,","P.hp=Math.min(P.max,P.hp+d*tal('leech')/100);aggro(e,P);floater(e.pos,")
rep("e.kb.copy(k);if(e.wind&&crit)e.wind=0;","if(CO.own){e.kb.copy(k);if(e.wind&&crit)e.wind=0}")
cut(" function killFoe(e){sfx('kill');RUNK++;foes.splice(foes.indexOf(e),1);lvl.remove(e.bar);e.dy=.5;dying.push(e);","burst(lvl,e.pos.clone().setY(e.D.fly?1.2:.6),e.D.col,18,3,4,.13,.8);",""" // добычу и опыт получает каждый герой, который был рядом. quiet: враг погиб без нас, он просто исчезает
 function killFoe(e,quiet){const i=foes.indexOf(e);if(i<0)return;foes.splice(i,1);if(e.id<=fbase)gone.add(e.id);if(CO.own&&!quiet)CO.push('k',e.id);lvl.remove(e.bar);const nr=Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)<28;if(quiet||!nr){if(nr){e.dy=.5;dying.push(e)}else lvl.remove(e.o);return}
  sfx('kill');RUNK++;e.dy=.5;dying.push(e);""")
cut(" function hurtBoss(d){"," function inArc(p,r,dot){",""" function hurtBoss(d){if(!boss||boss.dead||boss.hp<=0)return;boss.agg=1;if(boss.vuln>0)d*=1.3;const crit=Math.random()<critCh();if(crit){d*=1.8;hitstop=Math.max(hitstop,.05)}if(boss.hp/boss.max<.3)d*=1+tal('exec')/100;if(tal('leech')&&!P.dead)P.hp=Math.min(P.max,P.hp+d*tal('leech')/100);sfx('hit',{crit});shake=Math.max(shake,crit?.3:.12);boss.fl=.15;
  floater(boss.pos.clone().add(new V3(0,2,0)),Math.round(d)+(crit?'!':''),crit?'crit':'');burst(lvl,boss.pos.clone().setY(1.8),0xff8a3a,4,3,2,.09,.4);if(CO.own)bossTake(d);else{CO.hit(0,d,crit?1:0);boss.hp=Math.max(1,boss.hp-d/CO.k())}}
 // урон боссу от своего героя или от друга: если за время каста набралось достаточно, каст сбит
 function bossTake(d){boss.agg=1;boss.hp-=d/CO.k();const bc=boss.cast;if(bc&&bc.intr){bc.acc+=d;if(bc.acc>=bc.intr){CO.push('ci');castStop()}}if(boss.hp<=0)killBoss()}
 function castStop(){boss.cast=null;$('#bcast').classList.remove('on');boss.stun=2;floater(boss.pos.clone().add(new V3(0,2.6,0)),'Каст сбит!','crit');toast(`${boss.bk.storm} сбита! ${boss.nm} оглушён`);hitstop=.1}
""")

# ---- удары и умения ----
rep(" const fxCol=()=>C.id==='paladin'||C.id==='priest'?0xffd870:C.col;"," const fxColOf=c=>c.id==='paladin'||c.id==='priest'?0xffd870:c.col,fxCol=()=>fxColOf(C);")
rep(" function slash(w,r,col){const arc="," function slash(w,r,col,A){A=A||P;if(!A.h)return;const arc=")
i=src.index(" function slash(w,r,col,A){");j=src.index(" // ---- друид: объёмные корни",i)
s=src[i:j];s=s.replace("(P.h.userData.alt||0)","(A.h.userData.alt||0)").replace("W.rotation.y=P.face;W.position.copy(P.pos).setY(.7+P.y)","W.rotation.y=A.face;W.position.copy(A.pos).setY(.7+A.y)").replace("W.position.copy(P.pos).setY(.7+P.y)}})","W.position.copy(A.pos).setY(.7+A.y)}})").replace("const a=P.face+rnd(-w,w)*PI","const a=A.face+rnd(-w,w)*PI").replace("p0=P.pos.clone().setY(.7+P.y)","p0=A.pos.clone().setY(.7+A.y)")
assert 'P.' not in s.replace('A=A||P;','').replace('THREE.','').replace('.pos','.pos').replace('RP.',''),re.findall(r'.{20}P\..{20}',s)
src=src[:i]+s+src[j:]
rep(" function vineWhip(face){"," function vineWhip(face,A){A=A||P;")
rep("addFx(g,.42,(o,kk)=>{o.position.copy(P.pos).setY(1);const sw=","addFx(g,.42,(o,kk)=>{o.position.copy(A.pos).setY(1);const sw=")
rep("  burst(lvl,P.pos.clone().setY(1),0x8ad84a,8,2,2,.08,.5)}\n function leafSwirl(){","  burst(lvl,A.pos.clone().setY(1),0x8ad84a,8,2,2,.08,.5)}\n function leafSwirl(A){A=A||P;")
rep("addFx(g,.7,(o,kk)=>{o.position.copy(P.pos);L.forEach(","addFx(g,.7,(o,kk)=>{o.position.copy(A.pos);L.forEach(")
rep("for(const e of foes)if(e.hp>0&&e.pos.distanceTo(z.p)<3.5){hurtFoe(e,z.dmg);e.slow=Math.max(e.slow||0,1)}if(boss&&!boss.dead&&boss.pos.distanceTo(z.p)<4.5)hurtBoss(z.dmg)}","for(const e of foes.slice())if(e.hp>0&&e.pos.distanceTo(z.p)<3.5){if(!z.vis)hurtFoe(e,z.dmg);e.slow=Math.max(e.slow||0,1)}if(!z.vis&&boss&&!boss.dead&&boss.pos.distanceTo(z.p)<4.5)hurtBoss(z.dmg)}")
# цепная молния и луч
rep("const end=P.pos.clone().add(new V3(Math.sin(P.face)*8,1,Math.cos(P.face)*8));bolt3(src,end,.12,0x7ab8ff);return}","const end=P.pos.clone().add(new V3(Math.sin(P.face)*8,1,Math.cos(P.face)*8));bolt3(src,end,.12,0x7ab8ff);CO.push('bz',[src.x,src.z,end.x,end.z].map(r2));return}")
rep("const hitL=new Set();let from=src;for(let k=0;k<4&&t;k++){const to=t.pos.clone().setY(t===boss?1.8:.9);","const hitL=new Set(),pt=[src.x,src.z];let from=src;for(let k=0;k<4&&t;k++){const to=t.pos.clone().setY(t===boss?1.8:.9);pt.push(to.x,to.z);")
rep("const d=e.pos.distanceTo(t.pos);if(d<bd){bd=d;nx=e}}t=nx}shake=Math.max(shake,.25)}","const d=e.pos.distanceTo(t.pos);if(d<bd){bd=d;nx=e}}t=nx}CO.push('bz',pt.map(r2));shake=Math.max(shake,.25)}")
cut("  const a=P.pos.clone().setY(1.1+P.y).addScaledVector(dir,.4),b=a.clone().addScaledVector(dir,Math.max(1,L));","  for(const e of foes){const v=e.pos.clone().sub(P.pos).setY(0),pr=v.dot(dir);","  const a=P.pos.clone().setY(1.1+P.y).addScaledVector(dir,.4),b=a.clone().addScaledVector(dir,Math.max(1,L));beamFx(a,b);CO.push('bm',r2(a.x),r2(a.z),r2(b.x),r2(b.z));\n")
rep("  for(const e of foes){const v=e.pos.clone().sub(P.pos).setY(0),pr=v.dot(dir);","  for(const e of foes.slice()){const v=e.pos.clone().sub(P.pos).setY(0),pr=v.dot(dir);")
rep(" function seg(a,b,w,m){",""" function beamFx(a,b){const dir=b.clone().sub(a),L=dir.length();if(!(L>.1))return;dir.normalize();const g=new THREE.Group(),c1=addM(0xffffff),c2=addM(0xffd870),c3=addM(0xffa040);c3.opacity=.3;g.add(seg(a,b,.16,c1),seg(a,b,.42,c2),seg(a,b,.9,c3));lvl.add(g);c2.opacity=.6;
  fx.push({m:g,t:0,d:.45,f:(o,k)=>{const w=k<.15?k/.15:1-(k-.15)/.85;o.children.forEach(ch=>{ch.scale.x=ch.scale.y=Math.max(.05,w)});c1.opacity=w;c2.opacity=.6*w;c3.opacity=.3*w}});
  for(let k=0;k<L;k+=.8)burst(lvl,a.clone().addScaledVector(dir,k),pick([0xfff2b0,0xffd870]),2,1,1.5,.08,.4,-.5)}
 function seg(a,b,w,m){""")
rep(" function projMesh(col,size,kind){const id=C.id,"," function projMesh(col,size,kind,id){const ")
cut("function shoot(t,dmg,col,size,speed,kind){"," const MC={druid:"," function shoot(t,dmg,col,size,speed,kind,A){const vis=!!A;A=A||P;const b=projMesh(col,size,kind,vis?A.C.id:C.id);b.position.copy(A.pos).setY(1.2+A.y);b.position.x+=Math.sin(A.face)*.5;b.position.z+=Math.cos(A.face)*.5;lvl.add(b);shots.push({m:b,t,col,dir:new V3(Math.sin(A.face),0,Math.cos(A.face)),dmg,life:1.4,sp:speed||16,vis})}\n")
rep(" function magicCircle(pos,R0,dur,big){const cs=MC[C.id]||[C.col,0xffd870,0xffffff],"," function magicCircle(pos,R0,dur,big,A){const cs=MC[(A?A.C:C).id]||[C.col,0xffd870,0xffffff],own=A||P,")
rep("o.position.copy(big?o.position:P.pos).setY(.06)}});","o.position.copy(big?o.position:own.pos).setY(.06)}});")
rep(" function castRune(col,big){magicCircle(P.pos.clone(),big?2.2:1.4,big?1.1:.8,false)}"," function castRune(col,big,A){magicCircle((A||P).pos.clone(),big?2.2:1.4,big?1.1:.8,false,A)}")
cut(" function attack(){if(paused||P.dead||P.acd>0"," function hurtP(d,src){",rd('act.js')+rd('coop.js'))

# ---- гибель и помощь друга ----
cut(" function die(){P.dead=true;sfx('die');","S.inv=S.inv.filter(i=>!i.run);S.bag={};const pet=P.pet;",""" function die(){P.dead=true;sfx('die');P.hp=0;P.gather=null;P.hold=false;P.dodge=0;CO.now=1;burst(lvl,P.pos.clone().setY(1),0x8a1a1a,20,2,3,.12,1);if(CO.list.some(H=>!H.dead)){CO.wait=1;CO.wt=0;fallen(1)}else dieEnd()}
 // друзей рядом нет или игрок сам решил очнуться: поход закончен. now: окно показываем сразу
 function dieEnd(now){CO.wait=0;fallen(0);const lost=Object.entries(S.bag).filter(e=>e[1]>0),li=S.inv.filter(i=>i.run);
  const found=Math.random()<.45&&(lost.length||li.length);if(found){const half={};lost.forEach(([k,v])=>{half[k]=Math.ceil(v/2)});S.mail.push({from:pick(['Бродяга Ойген','Гномка Тиль','Старый рудокоп Брам']),text:`Нашёл вашу сумку у костей на ${F} этаже. Что смог, донёс. Остальное, увы, растащили крысы.`,bag:half,items:li.map(i=>Object.assign({},i,{run:0}))})}
  """)
rep("[['Очнуться в городе',()=>goL('city','tp')]]),1100)}","[['Очнуться в городе',()=>goL('city','tp')]]),now?0:1100)}")

# ---- босс ----
rep(" function killBoss(){boss.dead=1;sfx('boss');"," // quiet: босса победили до нашего прихода, остаётся только портал. Награда за босса одна, даже если уйти и вернуться к другу\n const bossWon=new Set();\n function killBoss(quiet){if(boss.dead)return;boss.dead=1;if(CO.own&&!quiet)CO.push('bd');if(bossWon.has(CO.fk))quiet=1;else if(!quiet)bossWon.add(CO.fk);for(const k of['sl','sw'])if(boss[k]){lvl.remove(boss[k].m);boss[k]=null}if(quiet){$('#bossbar').style.display='none';$('#bcast').classList.remove('on');lvl.remove(boss.o);boss.aura.visible=false;addPortal(boss.pos.clone().add(new V3(0,0,-2.5)));return}sfx('boss');")
rep(" function bossMech(b,dt,d,ph){if(P.dead)return;const BR=(b.rage?3:1)*1.4,"," function bossMech(b,dt,d,ph,H){if(H.dead)return;const BR=(b.rage?3:1)*1.4,")
rep("  if(b.en==null){Object.assign(b,{en:360,so:16,mk:9,st2:12,sz:14,ad:18,cu:11,stun:0})}\n","  if(b.so==null)Object.assign(b,{en:b.en==null?360:b.en,so:16,mk:9,st2:12,sz:14,ad:18,cu:11,stun:b.stun||0});\n")
rep("b.rage=1;toast(`Энрейдж: ${b.nm} в ярости! Урон ×3`);shake=1}\n  const mm=Math.max(0,Math.ceil(b.en)),tt=`${mm/60|0}:${String(mm%60).padStart(2,'0')}`;$('#bph').textContent=`· фаза ${ph} · ${b.rage?'ЯРОСТЬ':'ярость через '+tt}`;","b.rage=1;CO.say(`Энрейдж: ${b.nm} в ярости! Урон ×3`);shake=1}\n  bossTxt(b,ph);")
rep(" // механики босса: энрейдж,"," function bossTxt(b,ph){const mm=Math.max(0,Math.ceil(b.en==null?360:b.en)),t=`· фаза ${ph} · ${b.rage?'ЯРОСТЬ':`ярость через ${mm/60|0}:${String(mm%60).padStart(2,'0')}`}`,el=$('#bph');if(el.textContent!==t)el.textContent=t}\n // механики босса: энрейдж,")
i=src.index(" function bossMech(b,dt,d,ph,H){");j=src.index(" function updCurse(dt){",i);s=src[i:j]
def r1(a,b,n=1):
    global s
    c=s.count(a);assert c==n,('mech',n,c,a[:120]);s=s.replace(a,b)
r1("toast('Метеор! Встаньте в золотой круг, чтобы принять удар');","CO.say('Метеор! Встаньте в золотой круг, чтобы принять удар')")
r1("addZone(P.pos.clone(),2.2,3,'mark',(10+F*.6)*BR);floater(P.pos,'Метка жара','crit')}","const W=pick(CO.hs.filter(h=>!h.dead));addZone(W.pos.clone(),2.2,3,'mark',(10+F*.6)*BR,0,W)}")
k0=s.index(",3,()=>{shake=1;for(let i=0;i<30;i++)");k1=s.index(",b.max*.05)}",k0);s=s[:k0]+",3,'storm',b.max*.05*CO.k())}"+s[k1+len(",b.max*.05)}"):]
r1("castB('Обвал свода · в зелёный круг!',4,()=>{})}","castB('Обвал свода · в зелёный круг!',4,'none')}")
r1("const p=rp();const z=addZone(p,2,4,'safe'","const p=rp();addZone(p,2,4,'safe'")
r1("e.summ=1}toast(`${b.bk.addN}! Убейте их, пока они лечат босса`)}","e.summ=1}CO.say(`${b.bk.addN}! Убейте их, пока они лечат босса`)}")
r1("toast('Ледяные шипы! Уйдите с линии');","CO.say('Ледяные шипы! Уйдите с линии');")
r1("toast('Споры! Не стойте в зелёных лужах')","CO.say('Споры! Не стойте в зелёных лужах')")
r1("floater(P.pos,'Теневой рывок!','crit');","floater(H.pos,'Теневой рывок!','crit');if(H!==P)CO.push('m','Теневой рывок! Отойдите из круга');")
r1("toast('Камнепад! Уходите из-под теней');","CO.say('Камнепад! Уходите из-под теней');")
r1("toast('Огненные лужи!');","CO.say('Огненные лужи!');")
r1("toast('Костяной Король поднимает мёртвых!')","CO.say('Костяной Король поднимает мёртвых!')")
r1("toast('Корни рвутся из земли! Уйдите с линий');","CO.say('Корни рвутся из земли! Уйдите с линий');")
r1("toast('Кристаллы смыкаются! Найдите просвет');","CO.say('Кристаллы смыкаются! Найдите просвет');")
r1("b.cu=16;P.curse=8;floater(P.pos,'Проклятие пепла','hurt');toast('Проклятие пепла: выпейте зелье или используйте лечение, чтобы снять')}}","b.cu=16;CO.push('cu');cursed()}}\n function cursed(){if(P.dead)return;P.curse=8;floater(P.pos,'Проклятие пепла','hurt');toast('Проклятие пепла: выпейте зелье или используйте лечение, чтобы снять')}")
n=s.count("P.pos");s=s.replace("const dv=P.pos.clone()","const dv=H.pos.clone()").replace("const p=P.pos.clone()","const p=H.pos.clone()").replace("const tp=P.pos.clone()","const tp=H.pos.clone()").replace("const d0=P.pos.clone()","const d0=H.pos.clone()").replace("c=P.pos.clone()","c=H.pos.clone()")
left=re.findall(r"[^\w]P\.\w+",s);print('  в приёмах босса осталось от своего героя:',left)
src=src[:i]+s+src[j:]
rep(" function castB(n,d,f,intr){sfx('ecast');boss.cast={n,t:0,d,f,intr:intr||0,acc:0};"," function castB(n,d,f,intr){if(CO.own)CO.push('c',n,d,f,intr?1:0);sfx('ecast');boss.cast={n,t:0,d,f,intr:intr||0,acc:0};$('#bcast i').style.background=intr?'linear-gradient(90deg,#ffd76a,#ff5a2a)':'';")
rep(" function addZone(p,r,tele,kind,dmg,life){"," // круги на полу одинаковы у всех, урон каждый считает своему герою. who: за кем идёт метка, loc: круг уже есть у остальных\n function addZone(p,r,tele,kind,dmg,life,who,loc){if(CO.own&&!loc)CO.push('z',r2(p.x),r2(p.z),r,tele,kind,r2(dmg),life||0,who?(who===P?CO.me:who.peer):'');if(kind==='mark'&&who===P)floater(P.pos,'Метка жара','crit');")
rep("const z={p:p.clone().setY(0),r,tele,T:tele,kind,dmg,life:life||0,g,fill,tick:0};","const z={p:p.clone().setY(0),r,tele,T:tele,kind,dmg,life:life||0,g,fill,tick:0,who};")
rep("  if(z.kind==='mark'){z.p.copy(P.pos).setY(0);z.g.position.set(P.pos.x,.06,P.pos.z)}","  if(z.kind==='mark'&&z.who){z.p.copy(z.who.pos).setY(0);z.g.position.set(z.p.x,.06,z.p.z)}")
rep("   if(z.tele<=0){const inn=d<z.r;\n    if(z.kind==='soak'){if(inn){hurtP(z.dmg*.25);floater(P.pos,'Удар принят','heal')}else{hurtP(z.dmg);toast('Метеор упал без вас: урон по всей арене')}","   if(z.tele<=0){const inn=d<z.r,al=!P.dead;\n    if(z.kind==='soak'){if(inn&&al){hurtP(z.dmg*.25);floater(P.pos,'Удар принят','heal')}else if(!CO.hs.some(h=>!h.dead&&Math.hypot(h.pos.x-z.p.x,h.pos.z-z.p.z)<z.r+.3)&&al){hurtP(z.dmg);toast('Метеор никто не принял: урон по всей арене')}")
rep("    if(z.kind==='safe'){if(!inn){hurtP(z.dmg,'lava');toast(","    if(z.kind==='safe'){if(!al){}else if(!inn){hurtP(z.dmg,'lava');toast(")
rep("    if(z.kind==='mark'){const dbl=zones.some(o=>o!==z&&o.kind==='pool'&&o.p.distanceTo(z.p)<o.r+z.r*.6);hurtP(z.dmg*(dbl?2:1));if(dbl)floater(P.pos,'Двойной взрыв!','crit');for(const e of foes)if(e.pos.distanceTo(z.p)<z.r)hurtFoe(e,z.dmg*.8);addZone(z.p.clone(),2,.05,'pool',4+F*.3,7);","    if(z.kind==='mark'){const dbl=zones.some(o=>o!==z&&o.kind==='pool'&&o.p.distanceTo(z.p)<o.r+z.r*.6);if(inn&&al){hurtP(z.dmg*(dbl?2:1));if(dbl)floater(P.pos,'Двойной взрыв!','crit')}if(CO.own)for(const e of foes.slice())if(e.pos.distanceTo(z.p)<z.r)hurtFoe(e,z.dmg*.8);addZone(z.p.clone(),2,.05,'pool',4+F*.3,7,null,1);")

# ---- враги ----
cut(" function foeAttack(e){const D=e.D,d="," function animFoe(e,dt,moving,wk,dir){",rd('foes.js')+rd('boss.js'))

# ---- шаг игры ----
rep(" function upd(dt){T+=dt;if(paused)return;"," // с друзьями на этаже мир не останавливается, даже если открыто окно\n function upd(dt){T+=dt;const co=CO.list.length>0;if(paused&&!co)return;TC+=dt;")
rep("timers.splice(i,1);if(!P.dead||(boss&&boss.dead))f()}}","timers.splice(i,1);if(!P.dead||co||(boss&&boss.dead))f()}}")
rep("if(g.chip<=0){g.chip=.3;burst(lvl,g.it.p.clone().setY(.5),RES[g.it.t][1],4,1.5,2.5,.07,.5)}\n   if(g.t>=g.d){const it=g.it;it.off=1;","if(g.chip<=0){g.chip=.3;burst(lvl,g.it.p.clone().setY(.5),g.it.rv?0xfff0a0:RES[g.it.t][1],4,1.5,2.5,.07,.5)}\n   if(g.t>=g.d&&g.it.rv){CO.push('rv',g.it.rv);sfx('c_priest',{i:2});P.gather=null}else if(g.t>=g.d){const it=g.it;it.off=1;")
rep("  updFlow();updTraps(dt);\n","  updTraps(dt);\n")
i=src.index("  foes.forEach(e=>{const D=e.D;if(e.taunt>0)e.taunt-=dt;");j=src.index("  for(let i=dying.length-1;i>=0;i--){",i);s=src[i:j]
r1("  foes.forEach(e=>{const D=e.D;if(e.taunt>0)e.taunt-=dt;","  foes.slice().forEach(e=>{if(e.hp<=0)return;if(e.pos.distanceTo(P.pos)<8)near=true;if(!CO.own){showFoe(e,dt);return}const D=e.D,H=foeT(e),hd=H.dead;if(e.taunt>0)e.taunt-=dt;")
r1("(e.taunt>0||CP.p.distanceTo(e.pos)+1.5<e.pos.distanceTo(P.pos))),TP=onPet?CP.p:P.pos,","(e.taunt>0||H===P&&CP.p.distanceTo(e.pos)+1.5<e.pos.distanceTo(P.pos))),TP=onPet?CP.p:H.pos,")
r1("if(e.pos.distanceTo(P.pos)<8)near=true;let moving=false;","let moving=false;")
r1("const pd=pathDir(e);","const pd=pathDir(e,H);")
r1("   if(e.st==='chase'&&!P.dead){\n","   if(e.st==='chase'&&!hd){\n")
r1("if(e.onPet)hurtCP(e.dmg*1.5);else{const ev=evade();if(ev)floater(P.pos,ev,'heal');else{hurtP(e.dmg*1.5);P.vel.addScaledVector(e.dd,8)}}}","if(e.onPet)hurtCP(e.dmg*1.5);else if(H===P)foeRam(e);else CO.push('a',e.id,H.peer,1)}")
r1("const fw=new V3(Math.sin(P.face),0,Math.cos(P.face)),np=P.pos.clone().addScaledVector(fw,-2.2);","const fw=new V3(Math.sin(H.face),0,Math.cos(H.face)),np=H.pos.clone().addScaledVector(fw,-2.2);")
r1("if(e.st!=='chase'&&!P.dead&&","if(e.st!=='chase'&&!hd&&")
r1("||(e.st!=='sleep'&&d<3.2)))aggro(e);","||(e.st!=='sleep'&&d<3.2)))aggro(e,H);")
r1("e.alertT-=dt;if(e.alertT<=0)aggro(e)}","e.alertT-=dt;if(e.alertT<=0)aggro(e,H)}")
r1("if(e.st==='chase'){if(P.dead)e.st='return';","if(e.st==='chase'){if(hd)e.st='return';")
r1("if(e.st==='chase'&&!P.dead&&!e.wind&&","if(e.st==='chase'&&!hd&&!e.wind&&")
r1("e.wind=0;e.cd=D.cd;if(!P.dead)foeAttack(e)}}","e.wind=0;e.cd=D.cd;if(!hd)foeAttack(e,H)}}")
left=re.findall(r".{24}[^\w]P\.\w+.{12}",s);print('  в ходе врагов осталось от своего героя:');[print('    ',x) for x in left]
src=src[:i]+s+src[j:]
rep("else{hurtP(s.dmg);done=true}}\n   if(done){","else{hurtP(s.dmg);done=true}}\n   if(!done)for(const H of CO.list)if(!H.dead&&H.y<=.9&&Math.hypot(s.m.position.x-H.pos.x,s.m.position.z-H.pos.z)<.5){done=true;break}\n   if(done){")
cut("  if(boss&&!boss.dead){const b=boss,u=b.o.userData,d=b.pos.distanceTo(P.pos);if(d<16)b.agg=1;","  if(boss&&boss.dead&&boss.dy>0){boss.dy-=dt;","  if(boss&&!boss.dead)near=updBoss(dt)||near;\n")
rep("   for(const e of foes){if(!e.D.agile||e.dg>0||","   if(CO.own)for(const e of foes){if(!e.D.agile||e.dg>0||")
rep("{hurtFoe(e,s.dmg);if(s.pr)wProc(e,s.dmg);if(s.emp)shockwave(e.pos,1.8,s.col,.3);hit=true;","{if(!s.vis){hurtFoe(e,s.dmg);if(s.pr)wProc(e,s.dmg)}if(s.emp)shockwave(e.pos,1.8,s.col,.3);hit=true;")
rep("boss.pos.distanceTo(s.m.position.clone().setY(0))<1.6){hurtBoss(s.dmg);hit=true}","boss.pos.distanceTo(s.m.position.clone().setY(0))<1.6){if(!s.vis)hurtBoss(s.dmg);hit=true}")
rep("BL.begin();BL.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const e of foes)","BL.begin();BL.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const H of CO.list)if(H.h&&H.h.parent)BL.put(H.pos.x,H.gh||0,H.pos.z,1.5*Math.max(.45,1-H.y*.3));for(const e of foes)")
rep("showHint($('#dhint'),this.near,P.gather?`Собираю… ${","showHint($('#dhint'),this.near,P.gather?`${P.gather.it.rv?'Поднимаю':'Собираю'}… ${")
cut(" const coop={setSeed(v){coopSeed=v},"," views.dungeon={coop,","")
rep("enter(f){S.runs=(S.runs||0)+1;","enter(f){SEED=CO.want?CO.want.sd:1+(Math.random()*2e9|0);S.runs=(S.runs||0)+1;")
rep("return{N,CS,grid,seen:seenA,foes,boss,inter,lava,F}}","return{N,CS,grid,seen:seenA,foes,boss,inter,lava,F}}",1)

# ---- рывок виден друзьям, карта показывает друзей ----
rep("P.face=Math.atan2(d.x,d.z);P.gather=null;P.lock=0;shake=Math.max(shake,.08)}","P.face=Math.atan2(d.x,d.z);P.gather=null;P.lock=0;shake=Math.max(shake,.08);if(typeof CO!=='undefined')CO.push('dg',r2(P.face))}")
rep("pts.push({x:px(I.boss.pos.x),y:pz(I.boss.pos.z),r:6,t:'Босс этажа'})}cap='Этаж '+I.F}","pts.push({x:px(I.boss.pos.x),y:pz(I.boss.pos.z),r:6,t:'Босс этажа'})}\n  for(const H of CO.list){const a=px(H.pos.x)-W/2,b=pz(H.pos.z)-W/2,L=Math.hypot(a,b),m=W/2-9,q=L>m?m/L:1;ctx.fillStyle=H.dead?'#c8c8c8':'#5ad0ff';ctx.strokeStyle='#04222e';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(W/2+a*q,W/2+b*q,4.4,0,7);ctx.fill();ctx.stroke();pts.push({x:W/2+a*q,y:W/2+b*q,r:5,t:H.nm})}cap='Этаж '+I.F}")
open(sys.argv[2],'w',encoding='utf-8').write(src)
print('p1 ok',len(src))
