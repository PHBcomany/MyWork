# версия 47, часть 8: слизень бьёт прыжком вперёд, враги не застревают в стенах, питомец идёт рядом и обходит стены
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(a[:80],s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
rd=lambda n:open(D+n,encoding='utf-8').read()
# общие правила: где можно стоять
rep(" const onLava=p=>{if(!lava)return false;",rd('walk.js')+" const onLava=p=>{if(!lava)return false;")
# обход: клетки с колоннами и лестницей считаем один раз на этаж, а не на каждую волну
rep("const obsAt=n=>{const p=cpos(n);return obst.some(o=>(p.x-o[0])**2+(p.z-o[1])**2<(o[2]+.35)**2)};const q=[k];","if(OBM.g!==grid||OBM.n!==obst.length){OBM.g=grid;OBM.n=obst.length;OBM.a=new Uint8Array(N*N);for(const o of obst){const R=o[2]+.35;for(let j=ci(o[1]-R);j<=ci(o[1]+R);j++)for(let i=ci(o[0]-R);i<=ci(o[0]+R);i++)if(i>=0&&j>=0&&i<N&&j<N&&(wx(i)-o[0])**2+(wx(j)-o[1])**2<R*R)OBM.a[j*N+i]=1}}const ob=OBM.a,obsAt=n=>ob[n];const q=[k];")
rep(" function updFlow(H){"," const OBM={g:null,n:-1,a:null};function updFlow(H){")
# туннель с крутым изгибом рвался на куски или уходил за край карты, и от этажа оставался один маленький грот. Теперь он сплошной
rep("for(let t=0;t<=1;t+=.4/L){const o=Math.sin(t*PI*fq+ph)*Math.sin(t*PI)*amp;disc(a.x+dx*t+px*o,a.z+dz*t+pz*o,w*(.85+.3*Math.sin(t*9+ph)))}};","for(let t=0,q=.45/Math.hypot(L,amp*(fq+1)*PI);t<=1;t+=q){const o=Math.sin(t*PI*fq+ph)*Math.sin(t*PI)*amp;disc(inn(a.x+dx*t+px*o),inn(a.z+dz*t+pz*o),w*(.85+.3*Math.sin(t*9+ph)))}},inn=v=>Math.max(4,Math.min(N-5,v));")
# и на всякий случай: слишком маленький этаж строится заново
rep(" function gen(f){const g="," function gen(f,n){const g=")
rep("  for(let k=0;k<N*N;k++)if(dist[k]<0)g[k]=0;\n","  if(f%10!==0&&q.length<560&&!(n>5))return gen(f,(n||0)+1);\n  for(let k=0;k<N*N;k++)if(dist[k]<0)g[k]=0;\n")
# появление: никто не рождается в стене
rep("e.id=++fid;o.position.copy(p);lvl.add(o);foes.push(e);return e}","e.id=++fid;if(unwall(e.pos))e.home.copy(e.pos);o.position.copy(e.pos);lvl.add(o);foes.push(e);return e}")
rep("e.pos.set(o[0],0,o[1]).addScaledVector(v,o[2]+.45);e.home.copy(e.pos)}}groundH=GH;","e.pos.set(o[0],0,o[1]).addScaledVector(v,o[2]+.45);e.home.copy(e.pos)}}for(const e of foes)if(unwall(e.pos))e.home.copy(e.pos);groundH=GH;")
# погоня: летающие тоже не видят сквозь стены и обходят их
rep("const see=d<14&&(D.fly||los(e.pos,TP));if(e.st==='chase'&&((e.blk||0)>0||!see&&!(d<14&&los(e.pos,TP,1)))){const pd=pathDir(e,H);if(pd)dir=pd}","if(e.ux!==e.pos.x||e.uz!==e.pos.z){if(unwall(e.pos)){e.dash=0;e.kb.set(0,0,0)}e.ux=e.pos.x;e.uz=e.pos.z}const see=d<14&&los(e.pos,TP);if(e.st==='chase'&&((e.blk||0)>0||!see&&(D.fly||!(d<14&&los(e.pos,TP,1))))){const pd=pathDir(e,onPet?CP:H);if(pd)dir=pd}")
rep("const fw=new V3(Math.sin(H.face),0,Math.cos(H.face)),np=H.pos.clone().addScaledVector(fw,-2.2);if(cell(np.x,np.z)){","const np=backSpot(H);if(np){")
rep("if(e.flee>0){e.flee-=dt;mx=-dir.x;mz=-dir.z}","if(e.flee>0){e.flee-=dt;[mx,mz]=awayDir(e,dir)}")
rep("else if(d<4){mx=-dir.x;mz=-dir.z}","else if(d<4)[mx,mz]=awayDir(e,dir);")
rep("else{mx=-dir.z*e.str*.6;mz=dir.x*e.str*.6;if(Math.random()<dt*.5)e.str*=-1}}else if(d>D.rng*.7)","else{mx=-dir.z*e.str*.6;mz=dir.x*e.str*.6;if(Math.random()<dt*.5)e.str*=-1}}else if(d>D.rng*.7)")
# колонну обходят все и всегда: и летающие, и те, кто далеко. Сквозь куст в тесноте пройти можно, сквозь колонну нет
rep("function pushOut(p,r,vx,vz,dt){","function pushOut(p,r,vx,vz,dt,cl){")
rep("for(const o of solid){if(o[3]&&o[3].off)continue;const dx=p.x-o[0],dz=p.z-o[1],R=","for(const o of solid){if(o[3]&&o[3].off||cl&&!o[7])continue;const dx=p.x-o[0],dz=p.z-o[1],R=")
rep("if(!D.fly&&d<26){if(e.gst>0)e.gst-=dt;else{","if(!D.fly&&d<26||bl){if(e.gst>0||D.fly){e.gst=Math.max(0,(e.gst||0)-dt);pushOut(e.pos,.3,mx*sp,mz*sp,dt,1)}else{")
# упёрся и стоит: сразу обход по клеткам. Крупные держатся от стены на ширину тела
rep("if(bl){e.str*=-1;e.pt=null;if(e.st==='chase')e.blk=.8}","if(bl){e.str*=-1;e.pt=null;if(e.st==='chase')e.blk=.8;else if(e.st==='return'&&(e.rw=(e.rw||0)+dt)>.7){e.rw=0;e.home.copy(e.pos)}}if(e.st==='chase'&&d>D.rng+.3&&!(D.ranged&&see)&&!(e.flee>0)){if(e.sx==null||(e.pos.x-e.sx)**2+(e.pos.z-e.sz)**2>.3){e.sx=e.pos.x;e.sz=e.pos.z;e.sk=0}else if((e.sk+=dt)>.8){e.sk=0;e.blk=1.6;e.fa=0;e.gst=Math.max(e.gst||0,.5)}}else e.sk=0;")
rep("   if(e.st==='chase'&&d<12)e.o.rotation.y=Math.atan2(e.flee>0?-dir.x:dir.x,e.flee>0?-dir.z:dir.z);else if(mx||mz)","   if(e.st==='chase'&&d<26&&d>D.rng&&!e.wind)roomy(e.pos,bodyR(e),2.2*dt);\n   if(e.st==='chase'&&d<12){const fb=e.flee>0&&(mx||mz);e.o.rotation.y=lerpA(e.o.rotation.y,fb?Math.atan2(mx,mz):Math.atan2(dir.x,dir.z),dt*(e.wind?22:15))}else if(mx||mz)")
rep("else e.o.position.copy(e.pos);if(gh)e.o.position.y+=GH(e.pos.x,e.pos.z)});\n  for(let i=dying.length-1;","else e.o.position.copy(e.pos);if(gh)e.o.position.y+=GH(e.pos.x,e.pos.z)});if(CO.own)foesApart(dt);\n  for(let i=dying.length-1;")
# страж остаётся в зале
rep("if(walking){dir.normalize();b.pos.addScaledVector(dir,1.6*spd*dt)}}","if(walking){dir.normalize();const L0=Math.hypot(b.pos.x-wx(N/2),b.pos.z-wx(N/2));b.pos.addScaledVector(dir,1.6*spd*dt);if(bossIn(b.pos)&&L0>HALL-.05)walking=Math.abs(b.pos.x*dir.z-b.pos.z*dir.x)>L0*.35}}")
rep("if(own)b.pos.lerp(s.p,dt*1.2)}","if(own){b.pos.lerp(s.p,dt*1.2);bossIn(b.pos)}}")
rep("if(cell(tp.x,tp.z))b.pos.copy(tp);burst","if(cell(tp.x,tp.z)){b.pos.copy(tp);bossIn(b.pos)}burst")
# движения: наклон тела каждый кадр начинается с нуля, поэтому враг не заваливается после ударов. Выпад возвращается плавно
rep("Z=w&&wk>.65?(wk-.65)/.35:0,go=k=>e.o.position.addScaledVector(dir,k),look=","Z=w&&wk>.65?(wk-.65)/.35:0,go=k=>{gk=k},look=")
rep("function animFoe(e,dt,moving,wk,dir){const u=e.o.userData,bd=u.bd,K=u.k,","function animFoe(e,dt,moving,wk,dir){let gk=0;const u=e.o.userData,bd=u.bd,K=u.k,")
rep("ph=e.ph;e.o.position.copy(e.pos);\n","ph=e.ph;e.o.position.copy(e.pos);bd.rotation.set(0,bd.rotation.y,0);\n")
rep("else{sq=wk<.7?1-wk*.45:1.25;hop=wk<.7?0:.3;go(wk<.7?-.1*wk:.6*(1-wk)/.3)}}\n   e.o.position.y=hop*.45;const x=w&&D.bomb?sq:1/Math.sqrt(sq);bd.scale.set(x,sq,x);bd.rotation.z=st*sn(ph*.5)*.08;",
 "else{const a=Math.min(1,wk/.42),b=Math.max(0,(wk-.42)/.58);e.jl=.5;if(!b){hop=0;sq=1-.36*ease(a)+(a>.6?sn(T*60)*.012:0);go(-.07*ease(a));bd.rotation.x=.05*a}else{hop=1.5*sn(Math.min(1,b*1.04)*PI);sq=b<.7?lerp(.64,1.26,ease(b/.7)):lerp(1.26,.8,(b-.7)/.3);go(lerp(-.07,.86,b));bd.rotation.x=.42*sn(Math.min(1,b*1.15)*PI)}}}\n   else if(e.jl>0){if(e.jl===.5&&e.o.visible)burst(lvl,e.pos.clone().addScaledVector(e.gd||dir,.8).setY(.18),D.col,7,1.7,1.5,.09,.45);e.jl-=dt;const j=Math.max(0,e.jl)/.5;sq*=1-.34*j*Math.cos((1-j)*13);hop=Math.max(hop,.5*sn(Math.min(1,(1-j)*2.6)*PI))}\n   e.o.position.y=hop*.45;const x=w&&D.bomb?sq:1/Math.sqrt(sq);bd.scale.set(x,sq,x);bd.rotation.z=st*sn(ph*.5)*.08;")
rep("if(e.stun>0)bd.rotation.z+=sn(T*4+e.id)*.12;if(e.hit>0)bd.rotation.x-=e.hit*1.6;","if(w){e.gk=gk;e.gd=dir}else if(e.gk){e.gk*=Math.max(0,1-dt*10);if(Math.abs(e.gk)<.01)e.gk=0}if(e.gk)e.o.position.addScaledVector(e.gd||dir,e.gk);\n  if(e.stun>0)bd.rotation.z+=sn(T*4+e.id)*.12;if(e.hit>0)bd.rotation.x-=e.hit*(K==='hop'?.8:1.6);")
# склад во дворе сам замечает любую перемену: деньги после колодца, копилки и покупок меняются сразу
rep(" function renderStore(){const dm="," let STSG='',STT=0;const stSig=()=>{let t='';for(const k in S.store)t+=k[0]+S.store[k];return t+'|'+(S.dishes||[]).length+'|'+S.mail.length+'|'+S.stash.length+'|'+(S.food?S.food.n:'')};\n function storeSync(dt){if((STT-=dt)>0)return;STT=.2;if(stSig()!==STSG)renderStore()}\n function renderStore(){STSG=stSig();const dm=")
rep("houseFx(dt,T);if(homePet)petIdle(","houseFx(dt,T);storeSync(dt);if(homePet)petIdle(")
# питомец
cut(" function updCP(dt){"," function addCub(p,k){",rd('pet.js'))
rep("const q=(p||P.pos).clone().add(new V3(1,0,-1));if(!cell(q.x,q.z))q.copy(P.pos);o.position.copy(q);lvl.add(o);CP={o,p:q.clone(),lv:lvl,D,cd:0,rc:2,ph:0,at:0,tg:null}}","const q=(p||P.pos).clone().add(new V3(1,0,-1));if(blocked(q.x,q.z))q.copy(P.pos);unwall(q);o.position.copy(q);lvl.add(o);CP={o,p:q,pos:q,lv:lvl,D,cd:0,rc:2,ph:0,at:0,tg:null,sk:0,wt:0,tt:0,mt:0,ms:5.6}}")
cut("  if(P.pet){const pp=P.pet,tgt=","  dcullT-=dt;","  if(P.pet)updCub(dt);\n")
open(f,'w',encoding='utf-8').write(s);print('p8 ok',len(s))
