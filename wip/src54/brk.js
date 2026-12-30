 // ===== Разбиваемые предметы: ящики, бочки, кувшины, мешки и находки своего подземелья =====
 // запись: id, k вид, i вариант, x z место, r радиус, hp сколько ударов держит, m сетка, so твёрдость, lt свет, off разбит, pos для прицела
 let brks=[],bkF=0;const BROK=new Map(),BKS=[['box','brl','bomb','box','sck'],['pod','sck','pod','jar'],['iceb','box','iceb','brl'],['brl','bomb','jar','box'],['jar','sck','jar','box'],['rvas','box','rvas','jar'],['jar','brl','sck','box'],['geo','rvas','geo','box']],
  // вид: сколько ударов держит, чем разлетается, что остаётся на полу, звук, сколько золота против обычного
  BKD={box:[1,'pcwood','dbwood','bwood',1],brl:[1,'pcwood','dbwood','bwood',1],bomb:[2,'pcwood','','boom',0],jar:[1,'pcclay','dbclay','bclay',.9],rvas:[1,'pcclay','dbclay','bclay',1.5],sck:[1,'pccloth','dbcloth','bcloth',.7],iceb:[2,'pcice','dbice','bice',1.6],pod:[1,'pcspore','dbspore','bspore',.8],geo:[2,'pcstone','dbstone','bstone',1.5],swall:[3,'pcstone','','bstone',0]};
 const brkCol=b=>b.k==='swall'?sd(B.wall[1],1.3):b.k==='iceb'?0xcdeaff:b.k==='geo'?0x8a92a8:b.k==='pod'?0xe4dccb:b.k==='sck'?0xc0a06a:b.k==='jar'||b.k==='rvas'?0xb4744c:0x9a7a50;
 // предмет встаёт на пол. Готовый список номеров одинаков у всех, кто в этом походе
 const addBrk=(...a)=>SV(6000+brks.length,()=>addBrk0(...a));
 function addBrk0(k,i,x,z,s,rot){const D=PROP[k],r=(D.cr||.95)*s,y=GH(x,z),m=propM(k,i),b={id:0,k,i,x,z,y,r,s,rot,hp:BKD[k][0],m,off:0,wb:0,pos:new V3(x,0,z),brk:1};m.position.set(x,y,z);m.rotation.y=rot;m.scale.setScalar(s);lvl.add(m);if(D.cr){b.so=[x,z,r,b,m,null,0];solid.push(b.so)}else m.castShadow=false;
  if(D.l){const c=D.l[0]||D.pal[i%D.pal.length][1];b.lt={x,z:z+.2,y:D.l[1]*s,c,k:D.l[2],r:D.l[3]};if(b.so)b.so[5]=b.lt;LTS.push(b.lt)}brks.push(b);return b}
 function placeBrk(L,edge,f){if(f%10===0)return;const set=BKS[BIO.indexOf(B)],ks=new Set(nodes.concat(traps).map(n=>ci(n.p.z)*N+ci(n.p.x))),used=new Set();
  const bad=k=>used.has(k)||dcell.has(k)||ks.has(k)||k===L.far||obst.some(o=>Math.hypot(wx(k%N)-o[0],wx(k/N|0)-o[1])<o[2]+1.1)||inter.some(o=>!o.t&&o.p&&Math.hypot(wx(k%N)-o.p.x,wx(k/N|0)-o.p.z)<(o.ch?2.1:3));
  const op=(k,a,b)=>grid[k+b*N+a]?1:0,ok=(x,z,r)=>cell(x-r,z-r)&&cell(x+r,z-r)&&cell(x-r,z+r)&&cell(x+r,z+r)&&!onLava({x,z})&&Math.abs(GH(x,z)-GH(x+r,z))<.05&&Math.abs(GH(x,z)-GH(x-r,z))<.05&&!solid.some(o=>Math.hypot(o[0]-x,o[1]-z)<o[2]+r+.05)&&!nodes.some(n=>Math.hypot(n.p.x-x,n.p.z-z)<r+.95)&&!traps.some(t=>Math.abs(t.p.x-x)<1+r&&Math.abs(t.p.z-z)<1+r);
  const need=brks.length+20+Math.min(8,f/4|0);let bombs=0,n=0;
  // сначала углы гротов, потом любые места у стен: по две-три штуки рядом
  const room=new Set();for(const r of L.rooms)for(const k of r.ks)room.add(k);const w=k=>(room.has(k)?0:1)+(op(k,1,0)+op(k,-1,0)+op(k,0,1)+op(k,0,-1)<3?0:.7)+Math.random()*1.5,E=edge.filter(k=>!bad(k)).map(k=>[w(k),k]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
  for(const k of E){if(brks.length>=need)break;if(bad(k)||[...used].some(q=>Math.abs(q%N-k%N)+Math.abs((q/N|0)-(k/N|0))<4))continue;
   const p=cpos(k),dx=op(k,-1,0)-op(k,1,0),dz=op(k,0,-1)-op(k,0,1);if(!dx&&!dz)continue;used.add(k);const m=1+(Math.random()<.68?1:0)+(Math.random()<.32?1:0),kd=set[(n++)%set.length];let last=null;
   for(let j=0;j<m;j++){let q=j&&Math.random()<.45?pick(set):kd;if(q==='bomb'&&(j||bombs>=3||L.dist[k]<9))q=set[0];const s=rnd(PROP[q].sc[0],PROP[q].sc[1]),r=PROP[q].cr*s,i=Math.random()*PROP[q].n|0,rot=(q==='box'?0:rnd(-.8,.8))-dx*.3+rnd(-.22,.22);
    for(let t=0;t<9;t++){let x,z;if(!last){x=p.x+dx*(1-r-rnd(.04,.16))+(dx?0:rnd(-.5,.5));z=p.z+dz*(1-r-rnd(.04,.16))+(dz?0:rnd(-.5,.5))}else{const a=rnd(0,6.283),d=last.r+r+rnd(.05,.16);x=last.x+Math.cos(a)*d;z=last.z+Math.sin(a)*d;if(t<7&&(x-p.x)*dx+(z-p.z)*dz<-.25)continue}
     if(!ok(x,z,r))continue;last=addBrk(q,i,x,z,s,rot);if(q==='bomb')bombs++;break}if(!last)break}}}
 // предметы, которые закрыли проход, этаж уже убрал сам. Остальным даём номера и вспоминаем разбитые раньше
 const numBrk=()=>{brks=brks.filter(b=>!b.so||solid.includes(b.so));brks.forEach((b,i)=>b.id=i)};
 const brkMask=()=>{let s='';for(let i=0;i<brks.length;i+=4){let v=0;for(let j=0;j<4;j++)if(brks[i+j]&&brks[i+j].off)v|=1<<j;s+=v.toString(16)}return s},brkApply=s=>{s=String(s||'');for(const b of brks)if(!b.off&&parseInt(s[b.id>>2]||'0',16)>>(b.id&3)&1)smash(b,0,1)};
 // соседи узнают, что место освободилось, и герой обходит их уже с этой стороны
 function reRing(b){for(const o of solid){if(o[3]&&o[3].off||Math.hypot(o[0]-b.x,o[1]-b.z)>o[2]+b.r+1.1)continue;o[6]=ringOf(o)}}
 let reLt=0;
 // удар по предметам. test говорит, достал ли удар, w сила. Ответ: сколько задело
 function hitBrk(test,w,from){let n=0;for(const b of brks)if(!b.off&&!b.hid&&test(b)){n++;bumpBrk(b,w||1,from)}return n+hitMim(test)}
 const nearB=(b,x,z,r)=>Math.hypot(b.x-x,b.z-z)<=r+b.r,segB=(b,a,c,r)=>{const dx=c.x-a.x,dz=c.z-a.z,k=Math.max(0,Math.min(1,((b.x-a.x)*dx+(b.z-a.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(b.x-a.x-dx*k,b.z-a.z-dz*k)<=r+b.r};
 function bumpBrk(b,w,from){if(b.off)return;const f=from||P.pos,L=Math.hypot(b.x-f.x,b.z-f.z)||1;b.dx=(b.x-f.x)/L;b.dz=(b.z-f.z)/L;if(b.k==='bomb'&&!(b.fz>0)&&w<9){b.hp=1;fuse(b,1);CO.push('bk',b.id,1);return}b.hp-=w;CO.push('bk',b.id,Math.max(0,b.hp));if(b.hp<=0)smash(b,1);else crackB(b)}
 // держится: качается, летит крошка
 function crackB(b){if(b.k==='swall'){const i=Math.min(2,3-b.hp);b.m.geometry=propG('swall',BIO.indexOf(B),i);puff(lvl,new V3(b.x,1.2,b.z+.2),0xb0a498,.5,2,.6,.3)}else b.wb=.3;const p=new V3(b.x,b.y+.5,b.z),c=brkCol(b);sfx(BKD[b.k][3],{s:1});sparks(lvl,p,[c,0xffffff],6,{sp:5,life:.3,up:1.5});burst(lvl,p,c,6,2.2,3,.12,.6,11);chips(BKD[b.k][1],b,4,3.4);shake=Math.max(shake,.12)}
 // фитиль горит секунду, круг на полу показывает, где опасно. own: взорвёт тот, кто поджёг
 function fuse(b,own){if(b.fz>0||b.off)return;b.fz=1.05;b.fo=own;sfx('fuse');const m=flat(fxT('ring'),0xff5a2a),d=flat(fxT('ring'),0xffc060);for(const q of[m,d]){q.position.set(b.x,b.y+.06,b.z);lvl.add(q)}
  fx.push({m,t:0,d:1.7,f:(q,k)=>{const t=Math.min(1,k*1.7/1.05),v=b.off?0:1;m.scale.setScalar(BOOMR);m.material.opacity=v*(.35+.3*Math.sin(t*t*44));d.scale.setScalar(.2+BOOMR*t);d.material.opacity=v*.5;if(b.off||k>=.99)m.visible=d.visible=false},e:()=>{lvl.remove(m);lvl.remove(d)}})}
 const BOOMR=3.3;
 function boomB(b,me){const p=new V3(b.x,b.y+.6,b.z);sfx('boom');shake=Math.max(shake,.75);hitstop=Math.max(hitstop,.05);lightHit(0xff9a3a,2.4,.35);star(lvl,p,0xfff2c8,5.2,.2);puff(lvl,p,0xffb040,1.2,5.4,.3);puff(lvl,p,0xff5a1a,.9,4.2,.42);
  for(let i=0;i<9;i++){const a=i*.7+rnd(0,.5),r=rnd(.4,1.9);puff(lvl,new V3(b.x+Math.cos(a)*r,b.y+rnd(.3,1.5),b.z+Math.sin(a)*r),pick([0x4a4040,0x6a5a52,0x8a4a2a]),.6,rnd(1.6,2.8),rnd(.6,1.15),rnd(.5,1.4))}
  sparks(lvl,p,[0xffe070,0xff8a2a,0xffffff],22,{sp:13,life:.5,up:5});burst(lvl,p,0xff8a2a,18,6,7,.17,.9,10);burst(lvl,p,0x3a3030,10,4,6,.2,1,12);wave(p,BOOMR*1.05,0xffb060,.4);stain(p,2.5,0xffffff,9,'scorch',0,.9);chips('pcwood',b,12,8);
  const d=Math.hypot(P.pos.x-b.x,P.pos.z-b.z);if(!P.dead&&d<BOOMR-.2&&P.y<.9&&hurtP(9+F*1.1)){P.vel.x+=(P.pos.x-b.x)/(d||1)*11;P.vel.z+=(P.pos.z-b.z)/(d||1)*11}if(CP&&S.cpet&&Math.hypot(CP.p.x-b.x,CP.p.z-b.z)<BOOMR-.2)hurtCP(7+F*.8);
  if(!me)return;let n=0;for(const e of foes.slice()){if(e.hp<=0||Math.hypot(e.pos.x-b.x,e.pos.z-b.z)>BOOMR)continue;n++;NCR=1;hurtFoe(e,e.max*(e.el?.2:.46));NCR=0;if(CO.own&&e.hp>0)e.kb.copy(e.pos).sub(b.pos).setY(0).normalize().multiplyScalar(9)}
  if(n>2)feat('boom3');hitMim(q=>nearB(q,b.x,b.z,BOOMR-.5));for(const q of brks)if(q!==b&&!q.off&&!q.hid&&nearB(q,b.x,b.z,BOOMR-.5)){const t=.06+Math.hypot(q.x-b.x,q.z-b.z)*.05;later(t,()=>{if(q.k==='bomb'&&!q.off){q.fz=Math.min(q.fz>0?q.fz:9,.18);q.fo=1;q.hp=1;CO.push('bk',q.id,1)}else bumpBrk(q,9,b.pos)})}}
 // разбит. me: разбил наш герой, он и сообщает друзьям. quiet: разбили без нас, просто убираем
 function smash(b,me,quiet){if(b.off)return;const D=BKD[b.k];b.off=1;b.hp=0;b.fz=0;lvl.remove(b.m);if(b.so)reRing(b);if(b.lt){const i=LTS.indexOf(b.lt);if(i>=0)LTS.splice(i,1);b.lt=null;if(!quiet)reLt=.12}
  if(b.sec){openSec(b.sec,quiet,me);return}if(D[2]){const d=propM(D[2],b.i);d.castShadow=false;d.position.set(b.x,b.y+.004,b.z);d.rotation.y=b.rot+1;d.scale.setScalar(b.s*rnd(.95,1.15));lvl.add(d)}if(quiet)return;
  if(b.k==='bomb')boomB(b,me);else{const p=new V3(b.x,b.y+.45,b.z),c=brkCol(b),wd=b.k==='box'||b.k==='brl';sfx(D[3]);shake=Math.max(shake,.16);hitstop=Math.max(hitstop,me?.022:0);chips(D[1],b,wd?9:8,5.4);star(lvl,p,0xfff0d0,1.3,.12);puff(lvl,p,b.k==='pod'?PROP.pod.pal[b.i%3][1]:sd(c,1.15),.45,2,.34,.3);burst(lvl,p,c,9,3,4.4,.13,.75,12);
   if(b.k==='pod'){const q=PROP.pod.pal[b.i%3];for(let i=0;i<7;i++)puff(lvl,new V3(b.x+rnd(-.7,.7),b.y+rnd(.2,1.1),b.z+rnd(-.7,.7)),pick([q[1],q[2]]),.35,rnd(.9,1.5),rnd(.6,1.2),rnd(.4,1));burst(lvl,p,q[2],14,1.6,2.6,.08,1.4,-.35)}
   else if(b.k==='geo')sparks(lvl,p,[0xffffff,PROP.geo.pal[b.i%3][1]],14,{sp:8,life:.5,up:3});else if(b.k==='iceb')sparks(lvl,p,[0xffffff,0x9ad8ff],12,{sp:7,life:.4,up:2.5});else if(b.k==='rvas'){burst(lvl,p,0xb478ff,14,1.8,3,.1,1.1,-.5);puff(lvl,p,0xb478ff,.4,1.8,.4)}
   if(wd||b.k==='sck')puff(lvl,p,0xb8a080,.5,2.3,.5,.4)}
  if(!P.dead&&Math.hypot(P.pos.x-b.x,P.pos.z-b.z)<15)lootBrk(b,D);progEv('brk',b.k,1)}
 const bagAdd=(k,n,p)=>{S.bag[k]=(S.bag[k]||0)+n;if(p)floater(p,`+${n} ${rname(k)}`,'loot');qProg('gather',k,n);renderBag()};
 // добыча у каждого героя своя. Чем нужнее здоровье и мана, тем чаще выпадают капли
 function lootBrk(b,D){if(b.k==='bomb')return;const p=b.pos.clone().setY(b.y),q=Math.random,m=D[4],hp=P.hp/P.max,mp=(P.mp||0)/(P.mmax||100);let any=0;
  if(q()<.4){coins(b,Math.max(1,Math.round((rnd(.8,2.2)+F*.2)*m*RMX())));any=1}
  if(q()<(hp<.7?.34:.07)){orbs('orbh',b,hp<.4?2:1);any=1}if(q()<(mp<.6?.3:.05)){orbs('orbm',b,1);any=1}
  const rk={geo:.42,pod:.36,iceb:.3,rvas:.24}[b.k]||.1;if(q()<rk){const R0=b.k==='geo'?['mithril','frost','ess']:b.k==='pod'?['spore','spore','mint']:b.k==='iceb'?['frost','frost','iron']:b.k==='rvas'?['ess']:B.res;bagAdd(pick(R0),1,p);any=1}
  if(b.k==='sck'&&q()<.4){bagAdd(q()<.5?'seed_'+pick(Object.keys(PLANTS)):pick(['wheat','potato','carrot','radish']),1,p);any=1}else if((b.k==='brl'||b.k==='box')&&q()<.13){bagAdd(pick(['meat','apple','potato','egg']),1,p);any=1}else if(b.k==='jar'&&q()<.05){bagAdd('potion',1,p);any=1}
  if(q()<.012+F*.0004){const it=lootItem(F,F*.01);if(addItem(it,1)){floater(p.add(new V3(0,.6,0)),it.n,'loot');burst(lvl,b.pos.clone().setY(1),parseInt(RAR[it.r][1].slice(1),16),14,1.5,4,.1,.9,-1);toast(`Находка: ${it.n} (${RAR[it.r][0].toLowerCase()}, ур. ${it.l})`);renderBag()}}
  return any}
 // ---- куски, монеты и капли силы: по одной пачке на вид, сколько бы их ни летело ----
 const PCS={},_pm=new THREE.Matrix4(),_pq=new THREE.Quaternion(),_pe=new THREE.Euler(),_pp=new V3(),_ps=new V3();
 function pcOf(k){const key=k+'|'+BIO.indexOf(B);let q=PCS[key];if(!q){const m=new THREE.InstancedMesh(propG(k,BIO.indexOf(B),0),PRMI,k==='coin'?48:40);m.frustumCulled=false;m.castShadow=m.receiveShadow=false;m.visible=false;m.count=0;m.userData.keep=1;m.userData._cr=1e9;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);fxRoot().add(m);q=PCS[key]={k,m,L:[]}}return q}
 function pcAdd(k,o){const q=pcOf(k);if(q.L.length>=q.m.instanceMatrix.count)q.L.shift();q.L.push(o)}
 // куски летят от удара, отскакивают от пола и стен, лежат и пропадают
 function chips(k,b,n,sp){if(GFXT==='low')n=Math.ceil(n*.6);const ax=b.dx||0,az=b.dz||0;for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(.35,1)*sp;pcAdd(k,{x:b.x+rnd(-.25,.25),y:b.y+rnd(.25,.8),z:b.z+rnd(-.25,.25),vx:Math.cos(a)*v*.6+ax*v*.55,vy:rnd(2.2,5.4)*Math.min(1.5,sp/5),vz:Math.sin(a)*v*.6+az*v*.55,rx:rnd(0,6),ry:rnd(0,6),wx:rnd(-13,13),wy:rnd(-13,13),s:rnd(.7,1.25),t:rnd(1.1,2.1),g:0})}}
 // монеты и капли сначала выскакивают, потом летят к герою. Золото уже посчитано: если уйти раньше, оно не пропадёт
 function coins(b,n,mx){const c=Math.min(mx||7,Math.max(1,Math.ceil(n/2)));const G={n:c,sum:n};for(let i=0;i<c;i++){const a=rnd(0,6.283),v=rnd(1,2.6);pcAdd('coin',{x:b.x,y:b.y+.5,z:b.z,vx:Math.cos(a)*v,vy:rnd(4,6.4),vz:Math.sin(a)*v,rx:0,ry:rnd(0,6),wx:0,wy:rnd(7,12),s:rnd(.95,1.15),t:9,g:.5+i*.045,G,c:1})}bkF+=n}
 function orbs(k,b,n){for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(.8,1.8);pcAdd(k,{x:b.x,y:b.y+.5,z:b.z,vx:Math.cos(a)*v,vy:rnd(3.6,5),vz:Math.sin(a)*v,rx:0,ry:0,wx:0,wy:3,s:1.25,t:9,g:.62+i*.1,c:k==='orbh'?2:3})}}
 function pcTake(o){const p=P.pos.clone();if(o.c===1){sfx('cn1');if(--o.G.n<=0){bkF=Math.max(0,bkF-o.G.sum);S.bag.gold=(S.bag.gold||0)+o.G.sum;floater(p,`+${o.G.sum} золота`,'loot');renderBag()}}
  else if(o.c===2){const a=Math.min(P.max-P.hp,P.max*.09);P.hp+=a;sfx('orbh');if(a>=1)floater(p,'+'+Math.round(a),'heal');burst(lvl,p.setY((P.gh||0)+1),0xff6a6a,8,1.4,2.4,.09,.6,-.6)}else{const a=Math.min((P.mmax||100)-P.mp,(P.mmax||100)*.16);P.mp+=a;sfx('orbh',{m:1});burst(lvl,p.setY((P.gh||0)+1),0x6aa8ff,8,1.4,2.4,.09,.6,-.6)}}
 function updChips(dt){const px=P.pos.x,py=(P.gh||0)+P.y+.9,pz=P.pos.z;for(const key in PCS){const q=PCS[key],L=q.L,m=q.m;if(!L.length){if(m.visible)m.visible=false;continue}
   for(let i=L.length-1;i>=0;i--){const o=L[i];o.t-=dt;if(o.g>0&&!P.dead&&(o.g-=dt)<=0)o.f=1;
    if(o.f){if(P.dead){o.f=0;o.g=.4;continue}const dx=px-o.x,dy=py-o.y,dz=pz-o.z,d=Math.hypot(dx,dy,dz)||1;o.sp=Math.min(24,(o.sp||3)+dt*34);const st=Math.min(d,o.sp*dt);o.x+=dx/d*st;o.y+=dy/d*st;o.z+=dz/d*st;o.ry+=dt*12;if(d-st<.35){pcTake(o);L.splice(i,1)}continue}
    if(o.t<=0){L.splice(i,1);continue}o.vy-=15*dt;const nx=o.x+o.vx*dt,nz=o.z+o.vz*dt;if(cell(nx,nz)||water&&water[ci(nz)*N+ci(nx)]){o.x=nx;o.z=nz}else{o.vx*=-.4;o.vz*=-.4}o.y+=o.vy*dt;const fl=GH(o.x,o.z)+(o.c?.16:.05);
    if(o.y<fl&&o.vy<0){o.y=fl;if(o.vy<-2.2){o.vy*=-.36;o.vx*=.55;o.vz*=.55;o.wx*=.5;o.wy*=.6}else{o.vy=0;const k=Math.max(0,1-dt*9);o.vx*=k;o.vz*=k;o.wx*=k;if(!o.c){o.wy*=k;o.rx+=(Math.round(o.rx/PI)*PI-o.rx)*Math.min(1,dt*12)}}}
    o.rx+=o.wx*dt;o.ry+=o.wy*dt}
   const n=L.length;for(let i=0;i<n;i++){const o=L[i],s=o.s*(o.c?1:Math.min(1,o.t*3.2));_pm.compose(_pp.set(o.x,o.y,o.z),_pq.setFromEuler(_pe.set(o.rx,o.ry,0,'YXZ')),_ps.setScalar(Math.max(.001,s)));m.setMatrixAt(i,_pm)}m.count=n;m.visible=n>0;m.instanceMatrix.updateRange.count=n*16;m.instanceMatrix.needsUpdate=true}}
 const clearPcs=()=>{if(bkF>0&&S&&S.bag)S.bag.gold=(S.bag.gold||0)+bkF;bkF=0;for(const k in PCS){PCS[k].L.length=0;PCS[k].m.visible=false}};
 // каждый кадр: фитили, качание, перекат сквозь лёгкие предметы, свет после разбитых
 let brkT=0;function updBrk(dt){if(P.dodge>0&&P.y<.6&&!P.dead)hitBrk(b=>BKD[b.k][0]===1&&nearB(b,P.pos.x,P.pos.z,.42),1,{x:P.pos.x-P.vel.x,z:P.pos.z-P.vel.z});
  for(const b of brks){if(b.off)continue;if(b.wb>0){b.wb-=dt;const k=Math.max(0,b.wb)/.3;b.m.rotation.z=Math.sin(b.wb*52)*.13*k;b.m.scale.setScalar(b.s*(1+Math.sin(b.wb*40)*.05*k));if(b.wb<=0){b.m.rotation.z=0;b.m.scale.setScalar(b.s)}}
   if(b.fz>0){b.fz-=dt;const t=1-b.fz/1.05;b.m.scale.setScalar(b.s*(1+Math.sin(t*t*60)*.045+t*.07));if(Math.random()<dt*46)sparks(lvl,new V3(b.x+.12,b.y+.98*b.s,b.z+.06),[0xffe070,0xff8a2a,0xffffff],2,{sp:3.4,life:.24,up:2.4});if(Math.random()<dt*14)puff(lvl,new V3(b.x,b.y+1.05,b.z),0x8a8078,.16,.6,.5,1.1);
    // поджёг друг: ждём его слово, но не дольше полусекунды
    if(b.fz<=0){if(b.fo){CO.push('bk',b.id,0);b.hp=0;smash(b,1)}else b.fw=.6}}else if(b.fw>0&&(b.fw-=dt)<=0){b.fw=0;CO.push('bk',b.id,0);smash(b,1)}}
  if(reLt>0&&(reLt-=dt)<=0){reLt=0;try{bakeLight();tlT=0}catch(e){}}
  brkT-=dt;if(brkT<=0&&!P.dead){brkT=.4;for(const b of brks)if(!b.off&&!b.hid&&!b.sec&&Math.hypot(b.x-P.pos.x,b.z-P.pos.z)<3.2){if(b.k==='bomb')tip1('bomb','Красная бочка с порохом взрывается через секунду после удара. Ударьте и отойдите, а врагов подманите ближе');else tip1('brk',isTouch()?'Ящики, кувшины и мешки можно разбить ударом или уклоном. Внутри золото, еда и ресурсы':'Ящики, кувшины и мешки можно разбить ударом или рывком. Внутри золото, еда и ресурсы');break}}}
 // ближайший предмет в сторону взгляда: телефон целится в него, когда врагов рядом нет
 function nearBrk(r,fa){let q=null,bs=1e9;for(const b of brks){if(b.off||b.hid||b.k==='bomb'&&b.fz>0)continue;const dx=b.x-P.pos.x,dz=b.z-P.pos.z,d=Math.hypot(dx,dz)-b.r;if(d>r)continue;const df=Math.abs(((Math.atan2(dx,dz)-fa+PI*3)%(PI*2))-PI);if(df>1.5&&d>1.1)continue;const s=d+df*1.6;if(s<bs&&los(P.pos,b.pos,1)){bs=s;q=b}}return q}
