 // ---- умение своего героя. go(k): само действие, k меньше единицы у повторного удара от таланта ----
 let SKZ=1;
 function cast(i){if(paused||P.dead||P.step||P.iceT>TT||(ANON?!anCan():cur!==views.dungeon)||!ready(i))return;const s=C.sk[i],t=s[3],cost=skCost(s);if((P.mp||0)<cost){floater(P.pos,'Нет маны','hurt');return}P.mp-=cost;sfx('c_'+C.id,{i,h:SKTM[C.id][i][2]});
  const id=C.id,m=mods(),base=dmgBase()*m.atk*gearMul(),dmg=base*(+s[4]||1)*(1+tal('p'+i)/100),col=fxCol(),big=s[4]>2,h=SKTM[id][i][2],met=id==='mage'&&i===3,p0=P.pos.clone(),Z=t==='thorns'?tal('hedge')?1.33:1:1+tal('z'+i)/100,ec=tal('ec'+i);let q;P.gather=null;spend(i,s[2]*(1-Math.min(ANON?10:50,tal('cdr'))/100)*(1-Math.min(50,tal('c'+i))/100));P.slam=null;P.airAt=0;
  let c1=p0.clone(),ai=null;if(t==='root'&&!big||t==='thorns'||met){c1=aimPt(9.5,4.5);const dx=c1.x-p0.x,dz=c1.z-p0.z;if(Math.hypot(dx,dz)>.3)P.face=Math.atan2(dx,dz)}
  else if(!['heal','buff','debuff','tree','root'].includes(t)){ai=aim(t==='bolt'?14:t==='vine'?5*Z:12,t==='bolt'||t==='vine');P.face=ai.a}
  else if(t==='tree'){c1=ahead(P,1.2).setY(0);if(!cell(c1.x,c1.z)||trees.some(q=>q.p.distanceTo(c1)<1))c1.copy(p0)}
  const f0=P.face,trT=t==='tree'?10+tal('trt'):0,trH=t==='tree'?1+tal('trh')/100:0;P.lock=Math.max(P.lock,h+.16);P.acd=Math.max(P.acd,h+.1);SKZ=Z;skFx(P,i,c1);SKZ=1;{const a=['ca',i,r2(f0),r2(c1.x),r2(c1.z)];if(trT)a.push(r2(trT),r2(trH));else if(t==='thorns'&&Z>1)a.push(9,Z);CO.push(...a)}
  const at=(f,d)=>later(h+(d||0),()=>{if(P.dead||anOff())return;hk('s',i,f)}),sk=v=>{shake=Math.max(shake,v)},
   // второй раз то же самое: вид повторяется целиком, урон меньше
   twice=f=>{if(ec)at(()=>{const c=met||t==='root'&&!big?c1:P.pos.clone();try{SKZ=Z;SKF[id][i](P,c,.05)}catch(e){}SKZ=1;sfx('c_'+id,{i,h:.05,v:.7});CO.push('ce',i,r2(P.face),r2(c.x),r2(c.z));f(ec/100)},.4)};
  if(t==='arc'){const go=k=>{Object.assign(HD,{on:1,s:1,u:0,c:MC[id][0],hv:1,p:0});if(hitArea(3*Z,.05,dmg*k).length)hitstop=Math.max(hitstop,.05);HD.on=0;sk(.25)};at(()=>go(1));twice(go)}
  if(t==='nova'){const go=k=>{if(met)hitRound(c1,4*Z,dmg*k);else hitRound(P.pos,(big?4.5:3.4)*Z,dmg*k);sk(big?.6:.3)};
   // воин стягивает врагов ещё до вихря
   q=i===2?tal('pull'):0;if(q){let n=0;for(const e of foes)if(e.hp>0&&!(e.D&&e.D.tot)&&e.pos.distanceTo(P.pos)<q){n++;putSt('pull',e,.1);putSt('slow',e,2)}if(n){for(const[a,r]of[[0,q],[.1,q*.75]])later(a,()=>orbit(lvl,P,[0xb0a08c,0xff7a3a],22,{k:1,r0:r,r1:.6,w:5,y0:.1,y1:.7,life:.4,s:.17}));sfx('dash')}}
   at(()=>{go(1);
    if((q=tal('hl2'))&&i===2){healMe(P.max*q/100);alSend(0,q,0)}
    if((q=tal('fd2'))&&i===2){const p=P.pos.clone();addField('holy',p,3.4,5,base*q/100,1);CO.push('fd',0,r2(p.x),r2(p.z),3.4,5)}
    if((q=tal('fd3'))&&met){addField('fire',c1,3.1*Z,5,dmg*q/100,1);CO.push('fd',1,r2(c1.x),r2(c1.z),r2(3.1*Z),5)}
    if(i===4&&tal('frenzy')){tbOn('frenzy',8);aura(P,[0xff4a2a,0xffa040],3,24)}
    if(i===1&&tal('pack1')&&CP){tbOn('pack1',8);floater(CP.p.clone().add(new V3(0,.9,0)),'Зов стаи!','crit');orbit(lvl,{pos:CP.p,y:0,gh:GH(CP.p.x,CP.p.z)},[0xff8a3a,0xffd070],16,{k:2,r0:1,r1:.3,w:5,y0:.1,y1:1.5,life:.9,s:.24})}});twice(go);
   const sq=met?tal('star3'):0;if(sq)for(let k=0;k<2;k++){const a=rnd(0,6.28),n=foes.filter(e=>e.hp>0&&e.pos.distanceTo(c1)<6&&e.pos.distanceTo(c1)>1.5),c=n.length?pick(n).pos.clone().setY(0):c1.clone().add(new V3(Math.cos(a+k*PI)*2.4,0,Math.sin(a+k*PI)*2.4));at(()=>{CO.push('ce',i,r2(P.face),r2(c.x),r2(c.z));meteorFx(c,.5,.75);later(.5,()=>{if(!P.dead)hk('s',i,()=>hitRound(c,2.9*Z,dmg*sq/100))})},.1+k*.3)}}
  if(t==='bolt'){const K=boltK(id,i),V=K==='ice'?20:K==='arrow'||K==='poison'||K==='dagger'?19:15,rt=tal('ret'+i),o={pc:tal('pc'+i)||rt?1:0,rt:rt/100,rico:i===3?tal('rico')/100:0};if(rt)o.life=.62;
   const go=k=>{const f=P.face;P.face=ai.a;if(K==='chain'){chainLightning(ai.t,dmg*k,4+tal('hop'));if((q=tal('free4'))&&Math.random()*100<q){back(i);floater(P.pos.clone().add(new V3(0,.6,0)),'Сердце бури!','crit');lightHit(0x7ab8ff,1.4,.25)}}else if(K==='beam')lightBeam(dmg*k);else{shoot(ai.t,dmg*k,col,.26,V,K,null,o);if(q=tal('fan'+i))for(const a of[-.24,.24]){P.face=ai.a+a;shoot(null,dmg*k*q/100,col,.2,V,K,null,{pc:o.pc})}}P.face=f};at(()=>go(1));if(K==='beam')twice(go)}
  if(t==='heal'){if(P.curse>0){P.curse=0;floater(P.pos,'Проклятие снято','heal')}if(AN){const a=Math.min(P.max-P.hp,P.max*.3*s[4]*anHL(s));P.hp+=a;AN.ME.s.heal+=a;floater(P.pos,'+'+Math.round(a),'heal')}else{healMe(P.max*.3*s[4]*(1+(tal('healp')+tal('p'+i))/100));onHeal(i);if(S.cpet)healCP(S.cpet.max*.3*s[4])}}
  if(t==='root'){const R0=(big?7:3.2)*Z,dur=AN?ANCC.root[0]:(big?2.5:3)+tal('rtd'),far=dur>3||Z>1||big&&dur>2.5,go=k=>{const L=[];if(big)c1.copy(P.pos);for(const e of foes.slice()){if(e.hp<=0||e.pos.distanceTo(c1)>R0)continue;if(far&&!AN)putSt('root',e,dur);else e.root=dur;aggro(e,P);hurtFoe(e,dmg*k);if(e.hp>0)L.push(e)}rootAll(L,dur);if(boss&&!boss.dead&&boss.pos.distanceTo(c1)<R0+1.5){boss.ctT=boss.rtT=TT+dur;floater(boss.pos.clone().add(new V3(0,2.5,0)),'Корни','');hurtBoss(dmg*k)}sk(big?.5:.2)};at(()=>go(1));twice(go)}
  if(t==='vine'){const w=tal('wild');if(w)later(h*.4+.06,()=>vineWhip({pos:P.pos,get face(){return P.face+PI},get y(){return P.y},get gh(){return P.gh}},Z));at(()=>{Object.assign(HD,{on:1,s:-1,u:0,c:0x7ad04a,hv:1,p:0});hitArea(4.8*Z,w?null:.08,dmg);HD.on=0})}
  if(t==='tree')at(()=>addTree(c1,trT,trH,1));
  if(t==='thorns')at(()=>addThorns(c1,dmg,0,Z,Z>1?9:6));
  if(t==='buff'){const bl=tal('bfl'),on=(k,v0)=>{const v=buffV(k);v[0]=(v0||v[0])+bl;if(!(P.bf[k]&&P.bf[k][0]>v[0]))P.bf[k]=v};P.bf=P.bf||{};on(s[4]);if(s[4]==='spd')P.dcd=0;floater(P.pos.clone().add(new V3(0,.8,0)),s[0],'crit');if(CP)orbit(lvl,{pos:CP.p,y:0,gh:GH(CP.p.x,CP.p.z)},{atk:0xff6a3a,def:0x6ab0ff,spd:0x7aff9a}[s[4]],14,{k:2,r0:.9,r1:.3,w:4,y0:.1,y1:1.6,life:.9,s:.28});
   if((q=tal('grand'))&&s[4]==='atk'){on('def',q);on('spd',q);floater(P.pos.clone().add(new V3(0,1.2,0)),'Великий знак!','crit');for(const k of[1,2])later(k*.16,()=>{try{SKF.bard[k](P,c1,.2)}catch(e){}})}
   if((q=tal('bfh'))&&s[4]==='spd'){healMe(P.max*q/100);P.mp=Math.min(P.mmax,P.mp+P.mmax*q/100)}}
  if(t==='debuff')at(()=>{const n=debuffOn(P,s[4]);if(!n)floater(P.pos.clone().add(new V3(0,1,0)),'Рядом нет врагов','');if(ANON)return;const R0=s[4]==='sleep'?6:7,L=foes.filter(e=>e.hp>0&&!(e.D&&e.D.tot)&&e.pos.distanceTo(P.pos)<=R0);
   if(s[4]==='dis'){if(tal('dsv')||tal('wk3')||tal('dt3')){for(const e of L)hexOn(e,8);if(nearBossAt(P.pos,R0+2))hexOn(boss,8)}}
   else{const T0=3.5*1.15+(tal('deep')?1:0);for(const e of L){e.slpT=TT+T0;if(tal('deep'))putSt('stun',e,T0);if(q=tal('nmare'))dot(e,'rot',base*q/100,T0)}}});
  if(t==='dash'){const dx=Math.sin(f0),dz=Math.cos(f0);let L=0;while(L<5&&!blocked(p0.x+dx*(L+.25),p0.z+dz*(L+.25)))L+=.25;
   if(id==='mage'){P.inv=Math.max(P.inv,.25);blinkFx(P,p0);P.pos.x+=dx*L;P.pos.z+=dz*L;blinkFx(P,P.pos);if(q=tal('jolt'))tbOn('jolt',5,q);const tr=tal('trl');if(tr){CO.push('fd',6,r2(p0.x),r2(p0.z),2.8,0);later(.08,()=>{if(P.dead)return;trailFx(p0);hk('',-1,()=>hitRound(p0,2.8,base*tr/100))})}}
   else{const T=id==='hunter'?.44:h;P.inv=Math.max(P.inv,T+.08);if(L>.1){P.ln=T;P.vel.set(dx*L/T,0,dz*L/T)}
    if(id==='hunter'){P.vy=6.2;P.y=Math.max(P.y,.02);P.pre=0;if(q=tal('leap')){addSnare(p0,base*q/100,1);CO.push('fd',4,r2(p0.x),r2(p0.z),2.6,0)}}
    else at(()=>{hitPath(p0,P.pos,1.2,2.4,dmg);sk(.25);if(id==='rogue'){if(q=tal('shdw'))tbOn('shdw',3,q);if(q=tal('smk')){P.hidT=TT+q;CO.push('al',3,0,r2(q));smoke(P.pos,[0x2a1450,0x3a3444,0x5a2aa0],12,.7);floater(P.pos.clone().add(new V3(0,.7,0)),'Скрыт','heal')}}})}}
  if(AN)anMine(i)}
