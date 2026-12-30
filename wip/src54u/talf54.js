 // ===== Таланты в бою =====
 // свои часы боя: стоят на паузе и не сбрасываются на новом этаже
 // временные усиления героя P.tb: сколько осталось, на сколько было, сила, сколько накоплено
 const tbOn=(k,t,v,n)=>{(P.tb||(P.tb={}))[k]={t,T:t,v:v==null?1:v,n:n||0}},tbOff=k=>{if(P.tb&&P.tb[k])P.tb[k].t=0};
 // накопление: каждый удар добавляет заряд, все они держатся, пока герой продолжает бить
 function stack(k,t,v,m){const b=P.tb&&P.tb[k],n=Math.min(m,(b&&b.t>0?b.n:0)+1);tbOn(k,t,v*n,n);return n}
 // новый поход или арена: всё временное снято
 function talReset(){P.tb={};P.shd=P.sht=P.shm=0;P.hot=null;P.lifeT=P.lastT=P.ambT=P.hidT=P.iceT=0;P.nb=P.nc=0;P.cx=[0,0,0,0,0];P.cq=[0,0,0,0,0];FLD=[];SNL=[];DOT.clear();STQ.clear();tnReset()}
 // ---- что сейчас бьёт: 'b' обычный удар, 's' умение SKI, 't' урон по времени от умения, '' побочный урон, который новых эффектов не вызывает ----
 let HK='',SKI=-1,FLD=[],SNL=[];
 function hk(k,i,f){const a=HK,b=SKI;HK=k;SKI=i;try{return f()}finally{HK=a;SKI=b}}
 const nearBoss=r=>!!(boss&&!boss.dead&&boss.hp>0&&boss.pos.distanceTo(P.pos)<r);
 const petBy=()=>!!(CP&&S.cpet&&CP.p.distanceTo(P.pos)<8);
 const nearTree=p=>trees.some(t=>t.t>.5&&t.p.distanceTo(p||P.pos)<4);
 // бард рядом: его «Общий танец» усиливает друзей
 const dance=()=>{let v=0;for(const H of CO.list)if(!H.dead&&H.dn>v&&H.pos.distanceTo(P.pos)<10)v=H.dn;return v};
 const sgOn=k=>!!(P.bf&&P.bf[k]&&P.bf[k][0]>0),sg3=()=>sgOn('atk')&&sgOn('def')&&sgOn('spd');
 // урон своего героя от временных усилений
 function atkT(){if(ANON)return 1;let m=1+(tbV('rage')+tbV('jolt')+tbV('shdw')+tbV('crs')+tbV('trans'))/100,q=tal('high');if(q&&P.hp>P.max*.7)m+=q/100;q=tal('petn');if(q&&petBy())m+=q/100;
  if(sgOn('atk'))m+=tal('bfa')/100;q=tal('apo');if(q&&sg3())m+=q/100;return m+dance()/100}
 // урон по герою. e: кто бьёт, у босса и его кругов врага нет
 function defT(e){if(ANON)return 1;let m=1,q=tal('pack');if(q){let n=nearBoss(6.5)?2:0;for(const f of foes)if(f.hp>0&&f.pos.distanceTo(P.pos)<4.5&&++n>3)break;m*=1-Math.min(4,n)*q/100}
  m*=1-Math.min(60,tbV('tdr'))/100;q=tal('grd');if(q&&FLD.some(f=>f.kind==='holy'&&f.own&&f.p.distanceTo(P.pos)<f.r+.4))m*=1-q/100;q=tal('trd');if(q&&nearTree())m*=1-q/100;q=tal('petn');if(q&&petBy())m*=1-q/100;
  const w=e||(F%10===0&&boss&&!boss.dead?boss:null);if(w){if(w.weakT>TT)m*=1-w.weakV/100;q=tal('wkp');if(q&&poisoned(w))m*=1-q/100}return m}
 // ---- урон по времени: доля удара складывается в запас и уходит из него раз в полсекунды ----
 const DOT=new Map(),DTC={fire:[0xff8a3a,'Горит'],poison:[0x6aff4a,'Отравлен'],blood:[0xd8302a,'Кровоточит'],holy:[0xffd870,'Опалён светом'],rot:[0xb04aff,'Порча'],choke:[0x8ad84a,'Корни душат']};
 const DTK={warrior:'blood',paladin:'holy',priest:'holy',mage:'fire',hunter:'poison',rogue:'poison',bard:'rot',druid:'choke'};
 const poisoned=e=>{const b=DOT.get(e);return!!(b&&b.L.poison&&b.L.poison.v>0)};
 function dot(e,k,v,t){if(!(v>0)||!e||e.hp<=0||e.dead||e.D&&e.D.tot)return;let m=DOT.get(e);if(!m)DOT.set(e,m={n:.5,L:{}});const b=m.L[k];if(b&&b.v>0){b.v+=v;b.t=Math.max(b.t,t||4)}else{m.L[k]={v,t:t||4};floater(e.pos.clone().add(new V3(0,e===boss?2.6:.5,0)),DTC[k][1],'')}}
 function dotTick(dt){for(const[e,m]of DOT){if(e.hp<=0||e.dead||(e!==boss&&!foes.includes(e))){DOT.delete(e);continue}for(const k in m.L)m.L[k].t-=dt;m.n-=dt;if(m.n>0)continue;m.n=.5;let x=0,n=0;const y=GH(e.pos.x,e.pos.z)+(e===boss?1.6:.7);
   for(const k in m.L){const b=m.L[k];if(!(b.v>0))continue;const q=b.t<=.5?b.v:b.v*Math.min(1,.5/(b.t+.5));b.v-=q;x+=q;n++;const p=new V3(e.pos.x+rnd(-.3,.3),y+rnd(-.2,.3),e.pos.z+rnd(-.3,.3)),c=DTC[k][0];if(k==='fire'||k==='holy')burst(lvl,p,c,4,.7,2.4,.11,.5,-1);else if(k==='blood')burst(lvl,p,c,4,1.2,1.6,.1,.5,9);else{burst(lvl,p,c,2,.6,1.2,.1,.6,-.5);puff(lvl,p,c,.3,.9,.5,.5)}if(b.v<1)delete m.L[k]}
   if(!n){DOT.delete(e);continue}if(x>0){floater(e.pos,Math.round(x),'');rawHit(e,x)}}}
 // урон без критов и новых эффектов
 function rawHit(e,x){if(e===boss){if(boss.dead)return;const q=shut()?x*.1:x;if(CO.own)bossTake(q);else{CO.hit(0,q,0);boss.hp=Math.max(1,boss.hp-q/CO.k())}return}if(e.hp<=0)return;if(CO.own){e.hp-=x/CO.k();e.hb=P}else{CO.hit(e.id,x,0);e.hp=Math.max(1,e.hp-x/CO.k())}if(e.hp<=0)killFoe(e)}
 // ---- состояния врагов: одинаково видны всем, кто на этаже ----
 const STK=['stun','slow','root','sund','weak','pull','taunt'],STQ=new Map();
 function stIn(A,k,e,t,v){if(!e||e.hp<=0||e.dead)return;const B0=e===boss;
  if(k==='stun'){if(B0)e.ctT=TT+t;else{e.stun=Math.max(e.stun||0,t);e.wind=0}}
  else if(k==='slow'){if(B0)e.ctT=TT+t;else e.slow=Math.max(e.slow||0,t)}
  else if(k==='root'){if(B0)e.ctT=e.rtT=TT+t;else e.root=Math.max(e.root||0,t)}
  else if(k==='sund'){e.sundV=Math.max(e.sundT>TT?e.sundV||0:0,v);e.sundT=TT+t}
  else if(k==='weak'){e.weakV=Math.max(e.weakT>TT?e.weakV||0:0,v);e.weakT=TT+t}
  else if(k==='pull'){if(!B0&&CO.own&&!(e.D.fly&&e.D.h>3)){const x=A.pos.x-e.pos.x,z=A.pos.z-e.pos.z,l=Math.hypot(x,z);if(l>1.7){e.kb.set(x/l,0,z/l).multiplyScalar((l-1.5)*10);e.dash=0;e.wind=0}}}
  else if(k==='taunt')tnIn(A,e,t)}
 function putSt(k,e,t,v){if(!e||e.D&&e.D.tot)return;stIn(P,k,e,t,v||0);if(!CO.list.length)return;const q=k+'|'+r2(t)+'|'+r2(v||0),L=STQ.get(q)||[];L.push(e===boss?0:e.id);STQ.set(q,L)}
 function stSend(){if(!STQ.size)return;for(const[q,L]of STQ){const[k,t,v]=q.split('|');for(let i=0;i<L.length;i+=40)CO.push('st',STK.indexOf(k),+t,+v,L.slice(i,i+40))}STQ.clear()}
 function stGot(p,a){const k=STK[num(a[2],0,STK.length-1)|0],t=num(a[3],0,10),v=num(a[4],0,60);for(const id of(Array.isArray(a[5])?a[5]:[]).slice(0,40)){const e=id===0?boss&&!boss.dead?boss:null:foes.find(x=>x.id===id);if(e)stIn(p,k,e,t,v)}}
 // знаки над врагом: разбитая броня, слабость
 function stFx(e,dt){if(e.sundT>TT&&Math.random()<dt*4)burst(lvl,new V3(e.pos.x+rnd(-.4,.4),GH(e.pos.x,e.pos.z)+(e===boss?2.6:1.1),e.pos.z+rnd(-.4,.4)),pick([0xffb060,0xd8dee8]),1,.8,1.2,.1,.5,6);if(e.weakT>TT&&Math.random()<dt*4)puff(lvl,new V3(e.pos.x+rnd(-.4,.4),GH(e.pos.x,e.pos.z)+(e===boss?3.4:(e.D.h||1.6)+.3),e.pos.z+rnd(-.3,.3)),0x7a8aff,.28,.08,.7,-1.5)}
 // ---- щит: принимает удары раньше здоровья ----
 const BUB=new Map();
 function shield(v,t,c){if(P.dead||ANON||!(v>0))return;const m=P.max*.6;P.shd=Math.min(m,(P.shd||0)+v);P.sht=Math.max(P.sht||0,t||8);P.shc=c||0xffe08a;floater(P.pos.clone().add(new V3(0,.4,0)),'Щит +'+Math.round(v),'heal');wave(P.pos,1.6,P.shc,.4);orbit(lvl,P,[P.shc,0xffffff],14,{k:1,r0:1.5,r1:.7,w:5,y0:.2,y1:1.9,life:.45,s:.16})}
 // пузырь щита вокруг героя A: у себя и у друзей
 function bubOne(A,on,c,q,dt){let B=BUB.get(A);if(!B){if(!on)return;const g=new THREE.IcosahedronGeometry(1,1);B=new THREE.Group();const a=new THREE.Mesh(g,fxAdd({color:0xffffff})),b=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));a.userData.keep=b.userData.keep=1;B.add(a,b);B.userData._cr=1e9;BUB.set(A,B)}
  if(B.parent!==lvl)lvl.add(B);B.visible=on;if(!on)return;const[a,b]=B.children,h=Math.max(0,(B.h||0)-dt*4);B.h=h;a.material.color.setHex(c);b.material.color.setHex(c);a.material.opacity=(.1+.05*Math.sin(TT*4)+h*.35)*q;b.material.opacity=(.16+h*.5)*q;B.position.set(A.pos.x,gyOf(A)+.95,A.pos.z);B.rotation.y+=dt*.5;B.scale.set(1.02+h*.1,1.18+h*.1,1.02+h*.1)}
 function bubTick(dt){if(P.shd>0&&(P.sht-=dt)<=0)P.shd=0;bubOne(P,P.shd>0&&!P.dead,P.shc,Math.min(1,P.sht/.6),dt);for(const H of CO.list)bubOne(H,!!H.sh&&!H.dead,H.sh,1,dt);for(const[A,B]of BUB)if(A!==P&&!CO.list.includes(A)){if(B.parent)B.parent.remove(B);BUB.delete(A)}}
 const over=v=>{const q=tal('over');if(q&&v>1){const r=P.max*q/100-(P.shd||0);if(r>1)shield(Math.min(v,r),8,0xfff0b0)}};
 // лечение своего героя: лишнее может стать щитом
 function healMe(v,quiet){if(P.dead||!(v>0))return 0;const a=Math.min(P.max-P.hp,v);P.hp+=a;if(!quiet&&a>=1)floater(P.pos,'+'+Math.round(a),'heal');if(v-a>1)over(v-a);return a}
 // друзья рядом: 0 лечение в процентах, 1 скорость, 2 лечение по времени, 3 друг скрылся в дыму, 4 плоды древа
 const alSend=(k,v,t)=>{if(CO.list.length)CO.push('al',k,r2(v),r2(t||0))};
 function alGot(p,a){const k=num(a[2],0,4)|0;if(k===3){p.hidT=TT+num(a[4],0,4);return}if(P.dead)return;if(k===4){if(P.pos.distanceTo(new V3(num(a[3],-70,70),0,num(a[4],-70,70)))<4.5)healMe(P.max*num(a[5],0,30)/100);return}if(p.pos.distanceTo(P.pos)>9)return;const v=num(a[3],0,60),t=num(a[4],0,12);if(k===0){healMe(P.max*v/100);burst(lvl,P.pos.clone().setY(gyOf(P)+.3),0x9bff8a,12,1.2,4,.1,1,-1)}else if(k===1)wing(v,t);else hotOn(v,t)}
 function wing(v,t){tbOn('wing',t,v);floater(P.pos.clone().add(new V3(0,.6,0)),'Крылья рассвета','crit');orbit(lvl,P,[0xfff2c0,0xffd870],16,{k:2,r0:.9,r1:.5,w:5,y0:.1,y1:1.5,life:.8,s:.2})}
 const hotOn=(v,t)=>{P.hot={v,t,n:.5}};
 // после каждого лечащего умения
 function onHeal(i){const c=C.id;let q=tal('hman');if(q)P.mp=Math.min(P.mmax,P.mp+P.mmax*q/100);q=tal('hr2');if(q)P.cd[2]=Math.max(0,P.cd[2]-q);
  if(i===1){q=tal('sh1');if(q)shield(P.max*q/100,8,c==='priest'?0xfff0b0:0xffd870);q=tal('wing');if(q){wing(q,4);alSend(1,q,4)}}
  if(i===3){q=tal('hot3');if(q)hotOn(q,6);q=tal('trans');if(q){tbOn('trans',7,q);floater(P.pos.clone().add(new V3(0,.8,0)),'Преображение','crit');pillar(P,1.1,3.6,0xffd870,.7,.8);orbit(lvl,P,[0xfff2c0,0xffc040],18,{k:0,fl:1,r0:.4,r1:1.2,w:7,y0:.1,y1:2.2,life:.9,s:.18})}}
  if(i===4){q=tal('dawn');if(q){hotOn(q,8);alSend(2,q,8)}
   q=tal('wrath');if(q)later(.25,()=>{if(P.dead)return;const c0=P.pos.clone();CO.push('fd',2,r2(c0.x),r2(c0.z),4.8,0);wrathFx(c0);hk('',-1,()=>hitRound(c0,4.8,baseD()*q/100))})}}
 function wrathFx(c){wave(c,5,0xffd870,.5);for(let k=0;k<7;k++){const a=k/7*PI*2,p=new V3(c.x+Math.cos(a)*(k?3.2:0),0,c.z+Math.sin(a)*(k?3.2:0));later(k*.04,()=>{pillar({pos:p},.7,4.6,0xffd870,.5,.9);sparks(lvl,p.clone().setY(GH(p.x,p.z)+.3),[0xffe08a,0xffffff],6,{sp:7,up:3,life:.4})})}sfx('slam');lightHit(0xffd870,1.8,.35);shake=Math.max(shake,.35)}
 // удар «в один раз»: от него считаются все доли в описаниях
 const baseD=()=>dmgBase()*mods().atk*gearMul();
 // ---- удар попал по врагу e: d уже посчитанный урон ----
 function onHit(e,d,crit){if(ANON||e.D&&e.D.tot)return;const i=SKI,B0=e===boss,al=e.hp>0;
  if(crit&&HK){let q=tal('cr3');if(q)P.cd[3]=Math.max(0,P.cd[3]-q);q=tal('crm');if(q)P.mp=Math.min(P.mmax,P.mp+P.mmax*q/100);q=tal('crs');if(q)stack('crs',4,q,5)}
  if(HK==='b'){const q=tal('dtb');if(q&&al)spread(e,DTK[C.id],d*q/100,4)}
  else if(HK==='s'){let q=tal('dt'+i);if(q&&al&&C.id!=='bard')spread(e,DTK[C.id],d*q/100,4);if(!al)return;
   q=tal('st'+i);if(q){putSt('stun',e,q);if(!B0)floater(e.pos.clone().add(new V3(0,.9,0)),C.id==='mage'?'Заморожен':C.id==='priest'?'Ослеплён':'Оглушён','')}
   q=tal('sl'+i);if(q)putSt('slow',e,q);q=tal('rt'+i);if(q){putSt('root',e,q);if(!B0)floater(e.pos.clone().add(new V3(0,.9,0)),'В капкане','')}
   if(i===3){q=tal('sund');if(q){putSt('sund',e,6,q);floater(e.pos.clone().add(new V3(0,B0?2.8:1,0)),'Латы разбиты','')}}
   if(i===2){q=tal('wk2');if(q)putSt('weak',e,6,q)}
   if(i===0){q=tal('hunt');if(q&&CP){e.huntT=TT+6;CP.tg=e;CP.back=0;CP.wt=0;wave(e.pos,1.4,0xffb04a,.4);floater(e.pos.clone().add(new V3(0,B0?2.8:1.1,0)),'Взять!','crit')}}}
  if(HK==='s'||HK==='t'){const q=tal('lfs');if(q&&!P.dead)P.hp=Math.min(P.max,P.hp+Math.min(P.max*.03,d*q/100))}}
 // яд охотника перекидывается на соседей
 function spread(e,k,v,t){dot(e,k,v,t);const q=k==='poison'?tal('spr'):0;if(q){let n=0;for(const o of foes)if(o!==e&&o.hp>0&&o.pos.distanceTo(e.pos)<3.2&&n++<4){dot(o,k,v*q/100,t);puff(lvl,e.pos.clone().lerp(o.pos,.5).setY(GH(e.pos.x,e.pos.z)+.7),0x6aff4a,.5,1.3,.5,.4)}}}
 // множитель удара, который зависит от того, чем бьём
 function kindM(e){if(!HK)return 1;let m=1;if(HK==='s'&&SKI===0&&e.hp/e.max<.334)m+=tal('fin0')/100;return m}
 // ---- обычный удар попал: один раз за взмах или выстрел, сколько бы врагов он ни задел ----
 function onBasic(L,p,d){if(ANON)return;const n=P.nb=(P.nb||0)+1;let q=tal('rage');if(q)stack('rage',5,q,8);if(tbV('frenzy'))healMe(P.max*.01,1);
  q=tal('hc4');if(q)P.cd[4]=Math.max(0,P.cd[4]-q);q=tal('hmb');if(q)P.mp=Math.min(P.mmax,P.mp+P.mmax*q/100);q=tal('hca');if(q)for(let k=0;k<5;k++)P.cd[k]=Math.max(0,P.cd[k]-q);
  q=tal('seal');if(q&&n%4===0){const c=p.clone().setY(0);wave(c,2.7,0xffd870,.35);pillar({pos:c},.8,3.2,0xffd870,.35,.8);sparks(lvl,c.clone().setY(GH(c.x,c.z)+.6),[0xffe08a,0xffffff],9,{sp:7,up:2,life:.35});healMe(P.max*.01,1);hk('',-1,()=>hitRound(c,2.6,d*q/100))}
  q=tal('ex3');if(q&&n%3===0){const c=p.clone().setY(0);wave(c,2.5,0xff7a2a,.32);puff(lvl,c.clone().setY(GH(c.x,c.z)+.8),0xff8a2a,.8,2.8,.3);burst(lvl,c.clone().setY(GH(c.x,c.z)+.7),pick([0xff5a1a,0xffa040,0xffe070]),12,3,3.4,.14,.6,-1);hk('',-1,()=>hitRound(c,2.5,d*q/100))}}
 // враг побеждён рядом с героем
 function onKill(e){if(ANON||P.dead)return;let q=tal('hchase');if(q){back(2);tbOn('wind',3,q)}if(tal('dnc')){back(2);P.nc=1;floater(P.pos.clone().add(new V3(0,.6,0)),'Танец смерти','crit')}
  q=tal('infc');if(q&&e.vuln>0){let n=0;for(const o of foes)if(o!==e&&o.hp>0&&!(o.vuln>1)&&!(o.D&&o.D.tot)&&o.pos.distanceTo(e.pos)<q+.5&&n++<6){hexOn(o,6);puff(lvl,e.pos.clone().lerp(o.pos,.5).setY(GH(e.pos.x,e.pos.z)+.8),0xb04aff,.5,1.4,.5,.4)}}
  q=tal('plag');if(q&&poisoned(e)){const c=e.pos.clone().setY(0),v=DOT.get(e).L.poison.v,d=baseD();later(.1,()=>{if(P.dead)return;impact('poison',c.clone().setY(GH(c.x,c.z)+.8),0x6aff4a);wave(c,3.3,0x6aff4a,.45);hk('',-1,()=>{for(const o of foes.slice())if(o.hp>0&&o.pos.distanceTo(c)<3.3){hurtFoe(o,d*q/100);dot(o,'poison',Math.max(v,d*.3),4)}if(nearBossAt(c,4))hurtBoss(d*q/100)})})}}
 const nearBossAt=(c,r)=>!!(boss&&!boss.dead&&boss.hp>0&&boss.pos.distanceTo(c)<r);
 // порча барда на враге: замедлен, уязвим, слаб
 function hexOn(e,t){putSt('slow',e,t);e.vuln=Math.max(e.vuln||0,t);if(e===boss)boss.vuln=Math.max(boss.vuln||0,t);const a=tal('dsv'),b=tal('wk3'),c=tal('dt3');if(a)putSt('sund',e,t,a);if(b)putSt('weak',e,t,b);if(c)dot(e,'rot',baseD()*c/100*t/8,t)}
 // ---- умения: сколько раз можно, перезарядка ----
 const ready=i=>P.cd[i]<=0||!!(P.cx&&P.cx[i]>0),chg=i=>tal('ch'+i)>0;
 function spend(i,v){if(!chg(i)){P.cd[i]=v;return}if(P.cd[i]<=0){P.cd[i]=v;P.cx[i]=1;P.cq[i]=0}else{P.cx[i]=0;P.cq[i]=v}}
 function back(i){if(chg(i)&&P.cq[i]>0){P.cq[i]=0;P.cx[i]=1;return}P.cd[i]=0}
 function cdTick(dt){for(let i=0;i<5;i++){if(!(P.cd[i]>0)&&!(P.cq&&P.cq[i]>0))continue;P.cd[i]-=dt;if(P.cd[i]<=0){if(P.cq&&P.cq[i]>0){P.cx[i]=1;P.cd[i]+=P.cq[i];P.cq[i]=0;if(P.cd[i]<0)P.cd[i]=0}else P.cd[i]=0}}}
 // ---- смертельный удар, который не убил ----
 function lifeSave(){if(ANON||P.lifeT>TT)return false;let q=tal('will');
  if(q){life(q);floater(P.pos,'Божья воля!','crit');wrathFx(P.pos.clone());for(const e of foes)if(e.hp>0&&e.pos.distanceTo(P.pos)<5)putSt('stun',e,2);return true}
  q=tal('iceb');if(q){life(q,2.1);P.iceT=TT+2;P.vel.set(0,0,0);P.hold=false;floater(P.pos,'Ледяная глыба!','crit');iceFx(P.pos.clone());CO.push('fd',3,r2(P.pos.x),r2(P.pos.z),2,2);for(const e of foes)if(e.hp>0&&e.pos.distanceTo(P.pos)<4)putSt('slow',e,3);return true}
  q=tal('angel');if(q){life(q);alSend(0,25,0);floater(P.pos,'Ангел-хранитель!','crit');pillar(P,1.3,5,0xfff0b0,.9,.9);orbit(lvl,P,[0xfff6d8,0xffd870],26,{k:0,fl:1,r0:.4,r1:1.8,w:6,y0:.1,y1:2.8,life:1.2,s:.2});return true}return false}
 function life(q,t){P.lifeT=TT+90;P.hp=P.max*q/100;P.inv=Math.max(P.inv,t||1.4);sfx('revive');shake=Math.max(shake,.3)}
 function iceFx(p){props('ice',9,2,(o,i,k,t)=>{const a=i/9*PI*2,r=i?.62:0,g=up1(t,.1),e=k>.94?1-(k-.94)/.06:1;o.position.set(p.x+Math.cos(a)*r,GH(p.x,p.z)-.05,p.z+Math.sin(a)*r);o.rotation.set(Math.sin(a)*(i?.16:0),a*2.3,-Math.cos(a)*(i?.16:0));o.scale.set(1.25,(i?1.25:1.7)*g*e+.001,1.25)});wave(p,2.4,0x9ae8ff,.4);burst(lvl,p.clone().setY(GH(p.x,p.z)+1),0xdff6ff,14,3,3.4,.15,.8,9);later(1.9,()=>{burst(lvl,p.clone().setY(GH(p.x,p.z)+1),0xbfeaff,26,4.5,4.5,.18,.9,12);wave(p,2.8,0xdff6ff,.35);sfx('slam',{v:.5})})}
 // последний рубеж воина
 function lastStand(){const q=tal('last');if(!q||P.hp<=0||P.hp>P.max/3||P.lastT>TT)return;P.lastT=TT+60;shield(P.max*q/100,10,0xff9a5a);floater(P.pos.clone().add(new V3(0,.9,0)),'Последний рубеж!','crit');sfx('slam',{v:.6})}
 // отбитый удар: искры на щите, а с талантом и ответ
 function blocked1(e){floater(P.pos.clone().add(new V3(0,.3,0)),'Отбито!','heal');sfx('hit',{crit:1});const s=e?e.pos.clone().sub(P.pos).setY(0).normalize():new V3(Math.sin(P.face),0,Math.cos(P.face)),p=P.pos.clone().addScaledVector(s,.6).setY(gyOf(P)+1);star(lvl,p,0xffe8b0,1.8,.16);sparks(lvl,p,[0xffe08a,0xffffff],10,{d:{x:s.x,y:.3,z:s.z},cone:.8,sp:9,life:.32});
  const q=tal('ripo');if(q&&e&&e.hp>0)later(.06,()=>{if(P.dead||e.hp<=0)return;P.face=Math.atan2(e.pos.x-P.pos.x,e.pos.z-P.pos.z);tqShow(P,tqAt(C.id,0,P.h.userData),.3,1,MC[C.id][1]);hk('',-1,()=>hurtFoe(e,baseD()*q/100));if(e.hp>0){putSt('stun',e,1);floater(e.pos.clone().add(new V3(0,.8,0)),'Оглушён','')}})}
 // враг ударил вплотную: шипы, лёд, корни
 function touched(e){if(!e||e.hp<=0||P.dead||ANON)return;let q=tal('thorn')+(sgOn('def')?tal('bft'):0);if(q)later(.02,()=>{if(e.hp>0&&!P.dead){burst(lvl,e.pos.clone().setY(GH(e.pos.x,e.pos.z)+1),0xffe08a,5,1.6,1.6,.09,.35);hk('',-1,()=>hurtFoe(e,baseD()*q/100))}});
  if(tal('frz')){putSt('slow',e,2);burst(lvl,e.pos.clone().setY(GH(e.pos.x,e.pos.z)+.8),0xbfeaff,6,1.4,1.8,.11,.5,7)}const r=tal('skr');if(r&&!(e.root>0)){putSt('root',e,r);rootAll([e],r)}}
 // ---- места, которые горят: освящённая земля и след метеора ----
 function addField(kind,p,r,t,d,own){const holy=kind==='holy',c=holy?0xffd870:0xff7a2a,m=flat(holy?runeTex('priest')[0]:fxT('glow'),c);p=p.clone().setY(0);stain(p,r*.95,holy?0x6a5a2a:0x3a1a10,t,0,0,.7);addFx(m,t,(o,k)=>{o.position.set(p.x,GH(p.x,p.z)+.075,p.z);o.scale.setScalar(r*Math.min(1,k*14));o.rotation.y=k*2;o.material.opacity=(holy?.55:.8)*(.8+.2*Math.sin(TT*6))*(k>.9?(1-k)/.1:1)});FLD.push({kind,p,r,t,k:.5,d,own,n:0})}
 function fldTick(dt){for(let i=FLD.length-1;i>=0;i--){const f=FLD[i],holy=f.kind==='holy';f.t-=dt;if(Math.random()<dt*(GFXT==='low'?7:16)){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*f.r,p=new V3(f.p.x+Math.cos(a)*r,0,f.p.z+Math.sin(a)*r);p.y=GH(p.x,p.z)+.1;if(holy)burst(lvl,p,pick([0xffe9a0,0xffd870]),1,.2,1.9,.1,.9,-1);else{puff(lvl,p.clone().setY(p.y+.2),pick([0xff5a1a,0xffa030]),.5,.15,.45,1.6);burst(lvl,p,pick([0xff7a2a,0xffc040]),1,.3,2.4,.12,.7,-1.4)}}
   if(f.own&&(f.k-=dt)<=0){f.k=.5;hk('',-1,()=>{for(const e of foes.slice())if(e.hp>0&&e.pos.distanceTo(f.p)<f.r+.3){const x=f.d*.5*tgM(e);floater(e.pos,Math.round(x),'');rawHit(e,x)}if(nearBossAt(f.p,f.r+1)){const x=f.d*.5*tgM(boss,1);floater(boss.pos.clone().add(new V3(0,1.6,0)),Math.round(x),'');rawHit(boss,x)}})}
   if(f.t<=0)FLD.splice(i,1)}}
 // ---- капкан, который остаётся после отскока ----
 function addSnare(p,d,own){const s={p:p.clone().setY(0),d,own,t:9,on:0,off:0};SNL.push(s);const y=GH(s.p.x,s.p.z)+.05,a0=rnd(0,6);burst(lvl,s.p.clone().setY(y+.1),dustC,6,1.6,1.4,.12,.4,5);props('jaw',2,9.2,(o,i,k,t)=>{const c=s.off?Math.min(1,(t-(s.ot==null?s.ot=t:s.ot))/.06):0,e=s.off?Math.max(0,1-(t-s.ot)/.4):up1(t,.12);o.position.set(s.p.x,y+c*.1,s.p.z);o.rotation.set(-c*1.35,a0+i*PI,0);o.scale.setScalar(1.15*e+.001)})}
 function snrTick(dt){for(let i=SNL.length-1;i>=0;i--){const s=SNL[i];s.t-=dt;s.on+=dt;if(s.t<=0){s.off=1;SNL.splice(i,1);continue}if(!s.own||s.on<.35)continue;if(!foes.some(e=>e.hp>0&&!e.D.fly&&e.pos.distanceTo(s.p)<1.15)&&!nearBossAt(s.p,2))continue;snap(s);CO.push('fd',5,r2(s.p.x),r2(s.p.z),2.6,0);SNL.splice(i,1);hk('',-1,()=>hitRound(s.p,2.6,s.d));for(const e of foes)if(e.hp>0&&e.pos.distanceTo(s.p)<2.6)putSt('slow',e,2)}}
 function snap(s){s.off=1;slamFx(s.p,2.4,0xff9a3a,.8);const y=GH(s.p.x,s.p.z);sparks(lvl,s.p.clone().setY(y+.4),[0xffe0a0,0xffffff,0xff9a3a],14,{sp:10,up:4,life:.45})}
 // то же самое у друга: только картинка
 function fdGot(p,a){const k=num(a[2],0,7)|0,q=new V3(num(a[3],-70,70),0,num(a[4],-70,70)),r=num(a[5],.5,8),t=num(a[6],0,9);if(k===0)addField('holy',q,r,t,0,0);else if(k===1)addField('fire',q,r,t,0,0);else if(k===2)wrathFx(q);else if(k===3)iceFx(q);else if(k===4)addSnare(q,0,0);else if(k===5){const s=SNL.find(s=>!s.own&&s.p.distanceTo(q)<1);if(s){snap(s);SNL.splice(SNL.indexOf(s),1)}else slamFx(q,2.4,0xff9a3a,.8)}else if(k===6)trailFx(q);else fruitFx(q)}
 // молния на месте, откуда исчез маг
 function trailFx(c){const y=GH(c.x,c.z);bolt3(new V3(c.x-1.4,y+8,c.z-2),new V3(c.x,y+.2,c.z),.16,0x7ab8ff);wave(c,2.8,0x7ab8ff,.35);sparks(lvl,c.clone().setY(y+.4),[0xbfe4ff,0xffffff],12,{sp:9,up:3,life:.4});lightHit(0x7ab8ff,1.2,.2)}
 // ---- раз в кадр ----
 function talTick(dt){if(P.tb)for(const k in P.tb)if(P.tb[k].t>0)P.tb[k].t-=dt;dotTick(dt);fldTick(dt);snrTick(dt);bubTick(dt);stSend();if(P.dead)return;
  if(P.hot){P.hot.t-=dt;P.hot.n-=dt;const v=P.max*P.hot.v/100*dt;healMe(v,1);if(P.hot.n<=0){P.hot.n=.5;burst(lvl,P.pos.clone().setY(gyOf(P)+.3),0x9bff8a,3,.6,2.4,.09,.8,-1)}if(P.hot.t<=0)P.hot=null}
  let q=tal('regp');if(q&&P.hp<P.max)P.hp=Math.min(P.max,P.hp+P.max*q/100*dt);q=tal('trm');if(q&&nearTree())P.mp=Math.min(P.mmax,P.mp+P.mmax*q/100*dt);q=tal('petr');if(q&&CP&&S.cpet.hp<S.cpet.max)S.cpet.hp=Math.min(S.cpet.max,S.cpet.hp+S.cpet.max*q/100*dt)}
