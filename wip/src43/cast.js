 // точка, куда целится игрок: курсор на компьютере, ближайший враг впереди на телефоне
 function aimPt(r,def){if(!isTouch()&&P.aim){const d=new V3(P.aim.x-P.pos.x,0,P.aim.z-P.pos.z),L=d.length();return P.pos.clone().setY(0).addScaledVector(d,L>r?r/L:1)}const a=aim(r,true);if(a.t)return a.t.pos.clone().setY(0);P.face=a.a;return ahead(P,def).setY(0)}
 // все, кого герой задел по дороге от p до q, и все рядом с концом пути
 function hitPath(p,q,w,r,dmg){const dx=q.x-p.x,dz=q.z-p.z,L2=dx*dx+dz*dz||1,near=(e,x)=>{const k=Math.max(0,Math.min(1,((e.pos.x-p.x)*dx+(e.pos.z-p.z)*dz)/L2));return Math.hypot(e.pos.x-p.x-dx*k,e.pos.z-p.z-dz*k)<w+x||Math.hypot(e.pos.x-q.x,e.pos.z-q.z)<r+x};let n=0;for(const e of foes.slice())if(e.hp>0&&near(e,0)){n++;hurtFoe(e,dmg*rnd(.9,1.1))}if(boss&&boss.hp>0&&near(boss,1.2)){n++;hurtBoss(dmg*rnd(.9,1.1))}return n}
 function hitRound(c,r,dmg){let n=0;for(const e of foes.slice())if(e.hp>0&&Math.hypot(e.pos.x-c.x,e.pos.z-c.z)<=r){n++;hurtFoe(e,dmg*rnd(.9,1.1))}if(boss&&boss.hp>0&&Math.hypot(boss.pos.x-c.x,boss.pos.z-c.z)<=r+1.2){n++;hurtBoss(dmg*rnd(.9,1.1))}return n}
 function cast(i){if(paused||P.dead||cur!==views.dungeon||P.cd[i]>0)return;const s=C.sk[i],t=s[3],cost=skCost(s);if((P.mp||0)<cost){floater(P.pos,'Нет маны','hurt');return}P.mp-=cost;sfx('c_'+C.id,{i});
  const m=mods(),dmg=dmgBase()*(+s[4]||1)*m.atk*gearMul(),col=fxCol(),big=s[4]>2,h=SKTM[C.id][i][2],met=C.id==='mage'&&i===3,p0=P.pos.clone();P.gather=null;P.cd[i]=s[2]*(1-tal('cdr')/100);P.slam=null;P.airAt=0;
  let c1=p0.clone(),ai=null;if(t==='root'&&!big||t==='thorns'||met){c1=aimPt(9.5,4.5);const dx=c1.x-p0.x,dz=c1.z-p0.z;if(Math.hypot(dx,dz)>.3)P.face=Math.atan2(dx,dz)}
  else if(!['heal','buff','debuff','tree','root'].includes(t)){ai=aim(t==='bolt'?14:t==='vine'?5:12,t==='bolt'||t==='vine');P.face=ai.a}
  else if(t==='tree'){c1=ahead(P,1.2).setY(0);if(!cell(c1.x,c1.z))c1.copy(p0)}
  const f0=P.face;P.lock=Math.max(P.lock,h+.16);P.acd=Math.max(P.acd,h+.1);skFx(P,i,c1);CO.push('ca',i,r2(f0),r2(c1.x),r2(c1.z));
  const at=f=>later(h,()=>{if(P.dead)return;f()}),sk=v=>{shake=Math.max(shake,v)};
  if(t==='arc')at(()=>{Object.assign(HD,{on:1,s:1,u:0,c:MC[C.id][0],hv:1,p:0});if(hitArea(3,.05,dmg).length)hitstop=Math.max(hitstop,.05);HD.on=0;sk(.25)});
  if(t==='nova')at(()=>{const r=big?4.5:3.4;if(met)hitRound(c1,4,dmg);else hitRound(P.pos,r,dmg);sk(big?.6:.3)});
  if(t==='bolt'){const K=boltK(C.id,i);at(()=>{const f=P.face;P.face=ai.a;K==='chain'?chainLightning(ai.t,dmg):K==='beam'?lightBeam(dmg):shoot(ai.t,dmg,col,.26,K==='ice'?20:K==='arrow'||K==='poison'||K==='dagger'?19:15,K);P.face=f})}
  if(t==='heal'){if(P.curse>0){P.curse=0;floater(P.pos,'Проклятие снято','heal')}const a=Math.min(P.max-P.hp,P.max*.3*s[4]);P.hp+=a;floater(P.pos,'+'+Math.round(a),'heal');if(S.cpet)healCP(S.cpet.max*.3*s[4])}
  if(t==='root'){const R0=big?7:3.2,dur=big?2.5:3;at(()=>{const L=[];if(big)c1.copy(P.pos);for(const e of foes.slice()){if(e.hp<=0||e.pos.distanceTo(c1)>R0)continue;e.root=dur;aggro(e,P);hurtFoe(e,dmg);if(e.hp>0)L.push(e)}rootAll(L,dur);if(boss&&!boss.dead&&boss.pos.distanceTo(c1)<R0+1.5){floater(boss.pos.clone().add(new V3(0,2.5,0)),'Корни','');hurtBoss(dmg)}sk(big?.5:.2)})}
  if(t==='vine')at(()=>{Object.assign(HD,{on:1,s:-1,u:0,c:0x7ad04a,hv:1,p:0});hitArea(4.8,.08,dmg);HD.on=0});
  if(t==='tree')at(()=>addTree(c1));
  if(t==='thorns')at(()=>addThorns(c1,dmg,0));
  if(t==='buff'){P.bf=P.bf||{};P.bf[s[4]]=buffV(s[4]);if(s[4]==='spd')P.dcd=0;floater(P.pos.clone().add(new V3(0,.8,0)),s[0],'crit');if(CP)orbit(lvl,{pos:CP.p,y:0,gh:GH(CP.p.x,CP.p.z)},{atk:0xff6a3a,def:0x6ab0ff,spd:0x7aff9a}[s[4]],14,{k:2,r0:.9,r1:.3,w:4,y0:.1,y1:1.6,life:.9,s:.28})}
  if(t==='debuff')at(()=>{const n=debuffOn(P,s[4]);if(!n)floater(P.pos.clone().add(new V3(0,1,0)),'Рядом нет врагов','')});
  if(t==='dash'){const dx=Math.sin(f0),dz=Math.cos(f0);let L=0;while(L<5&&!blocked(p0.x+dx*(L+.25),p0.z+dz*(L+.25)))L+=.25;
   if(C.id==='mage'){P.inv=Math.max(P.inv,.25);blinkFx(P,p0);P.pos.x+=dx*L;P.pos.z+=dz*L;blinkFx(P,P.pos)}
   else{const T=C.id==='hunter'?.44:h;P.inv=Math.max(P.inv,T+.08);if(L>.1){P.ln=T;P.vel.set(dx*L/T,0,dz*L/T)}if(C.id==='hunter'){P.vy=6.2;P.y=Math.max(P.y,.02);P.pre=0}else at(()=>{hitPath(p0,P.pos,1.2,2.4,dmg);sk(.25)})}}}
