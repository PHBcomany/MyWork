 // ---- удары. Показ приёма одинаков у своего героя и у друга, урон считает только тот, кто бьёт ----
 const ahead=(A,L)=>A.pos.clone().add(new V3(Math.sin(A.face)*L,0,Math.cos(A.face)*L));
 function tqShow(A,id,d,Rr,col){const q=TQ[id],u=A.h&&A.h.userData;if(!q||!u)return;tqGo(u,id,d,col);const k=d/q.d;
  for(const w of q.sw||[])later(w.t*d,()=>swipe(A,Object.assign({},w,{r:w.r*Rr,w:w.w&&w.w*Rr,c:col,d:w.d*Math.min(1.35,k)})));for(const w of q.ln||[])later(w.t*d,()=>lance(A,Object.assign({},w,{r:w.r*Rr,c:col})));
  if(q.slam)later(q.slam[0]*d,()=>slamFx(ahead(A,.7),q.slam[1]*Rr,col,A===P?1:.7));if(q.snd==='sw_s')later(.3*d,()=>ringBurst(lvl,A.pos.clone().setY(gyOf(A)+.08),0x9a8c78,10,.6,3.6,1,.11,.45,4))}
 // ближайший враг впереди: до него и делается шаг
 function foeAhead(r){let b=0,bd=r;const s=Math.sin(P.face),c=Math.cos(P.face);for(const e of boss&&boss.hp>0?[...foes,boss]:foes){const dx=e.pos.x-P.pos.x,dz=e.pos.z-P.pos.z,l=Math.hypot(dx,dz)||1,d=l-(e===boss?1:0);if(d<bd&&(dx*s+dz*c)/l>.55){bd=d;b=1}}return b?bd:0}
 function step(L,v){if(L<=.05||P.dead)return;P.ln=L/v;P.vel.set(Math.sin(P.face)*v,0,Math.cos(P.face)*v)}
 // урон приёма равен времени, которое он занимает: быстрые серии и тяжёлые удары одинаково сильны
 const DPM=2.593;
 function strike(id,dmg,Rr,col,sp,crit,wt){const q=TQ[id],u=P.h.userData,d=q.d*sp,mul=q.d*DPM*(q.m||1);P.acd=d*.97;P.lock=Math.max(.3,d*.75);tqShow(P,id,d,Rr,col);CO.push('at',0,q.i,r2(P.face),r2(Rr),col,0,r2(d));sfx(q.snd||'swing',{w:u.wk|0});
  if(q.mv)later(q.mv[0]*d,()=>{const t=foeAhead(5),L=t?Math.max(0,Math.min(q.mv[2],t-1.25)):q.mv[2]*.55;step(L,Math.max(2,L/((q.mv[1]-q.mv[0])*d)))});
  else if(id==='lunge')later(.2*d,()=>{const t=foeAhead(6);step(t?Math.max(.15,Math.min(3,t-1.35)):1.7,13)});
  // удар после уклона возвращает к врагу одним скачком
  else if(id==='rise')later(.05*d,()=>{const t=foeAhead(6);if(t>1.6)step(Math.min(3.4,t-1.4),15)});
  else if(!q.ex&&P.mv<.15){const t=foeAhead(3.8);if(t>1.75)later(.12*d,()=>step(Math.min(1.2,t-1.45),7.5))}
  for(const h of q.hit)later(h.t*d,()=>{if(P.dead)return;Object.assign(HD,{on:1,s:h.s||0,u:h.u||0,c:col,hv:h.hv||0,p:h.p||0});FCR=crit||0;const H=hitArea(h.r*Rr,h.dot,dmg*mul*h.k),any=H.length||boss&&boss.hp>0&&inArc(boss.pos,h.r*Rr+1.2,h.dot);HD.on=0;FCR=0;
   for(const e of H){wProc(e,dmg,mul*h.k);if(e.kb)e.kb.multiplyScalar(h.hv>1?1.9:h.hv?1.5:1);if(e.hp<=0)continue;if(q.fin&&wt.stun){e.stun=Math.max(e.stun||0,.9);if(!CO.own)CO.hit(e.id,0,2);floater(e.pos,'Оглушён','')}else if(h.st&&CO.own){e.wind=0;e.cd=Math.max(e.cd,.6)}if(h.hv&&h.u>0)e.sq=.3}
   if(any){shake=Math.max(shake,h.hv>1?.4:h.hv?.24:.1);if(h.hv)hitstop=Math.max(hitstop,h.hv>1?.075:.05);if(q.fin)floater(P.pos,q.id==='airDn'?'С высоты!':'Комбо!','crit')}})}
 const hitCol=wr=>wr>=2?RTRIM[wr]:(MC[C.id]||[C.col])[0];
 function attack(){if(paused||P.dead||P.acd>0||cur!==views.dungeon||P.dodge>0)return;const mel=C.ba==='melee',u=P.h.userData,wt=wkT(),sp=wt.sp||1,wr=(S.eq.weapon&&S.eq.weapon.r)|0,now=P.ctime||0,gap=now-(u.lastAt==null?-9:u.lastAt),air=P.y>.15&&!(P.pre>0),rip=now<(P.rip||0);if(air&&P.airAt)return;
  const ai=aim(mel?(rip?6:3.8):12,!mel),dmg=dmgBase()*.75*mods().atk*gearMul()*(wt.dm||1);P.face=ai.a;P.gather=null;u.lastAt=now;P.rip=0;if(rip){floater(P.pos.clone().add(new V3(0,.5,0)),'Финт!','crit');sfx('feint')}
  if(mel){const col=hitCol(wr),Rr=(wt.r||1)*(1+tal('aoep')/100);
   // в воздухе: замах держится, пока герой не приземлится, удар приходит в землю
   if(air){P.airAt=1;P.slam={dmg,Rr,col,sp,crit:rip?1:0};P.vy=Math.max(P.vy,2.4);P.lock=.8;P.acd=.15;tqGo(u,'airUp',0,col);CO.push('at',0,TQ.airUp.i,r2(P.face),1,col,0,.18);sfx('swing');return}
   if(rip)return strike('rise',dmg,Rr,col,sp,1,wt);if(P.mv>.7&&gap>.9)return strike('lunge',dmg,Rr,col,sp,0,wt);
   u.cmb=u.cmb==null?0:gap>1.35+.4*sp?Math.ceil(u.cmb/5+.001)*5:u.cmb+1;return strike(tqAt(C.id,u.cmb,u),dmg,Rr,col,sp,0,wt)}
  const hun=C.id==='hunter';let id;if(air){P.airAt=1;P.vy=Math.max(P.vy,3);id=hun?'bowA':'stA'}else{u.rc=u.rc==null?0:gap>1.35+.4*sp?Math.ceil(u.rc/3+.001)*3:u.rc+1;id=tqAt(C.id,u.rc,u)}
  const q=TQ[id],em=q.em?1:0,d=q.d*sp,K=BASEK[C.id]||'orb',sz=.13*(wt.big?1.4:1)*(em?1.5:1),col=wr>=2&&!em?RTRIM[wr]:fxCol(),spd=(K==='wave'?13:18)*(wt.big?.9:1)*(em&&hun?1.35:1),mul=q.d*(em?2.51:1.86);P.acd=d*.97;P.lock=d*.8;sfx('shoot',{c:C.id,em});CO.push('at',1,q.i,r2(P.face),r2(sz),col,spd,r2(d));
  shotShow(P,id,d,col,(a,k)=>{if(P.dead)return;const f0=P.face;P.face=f0+a;shoot(a?null:ai.t,dmg*mul*k,col,sz,spd,K);P.face=f0;const sh=shots[shots.length-1];if(sh){sh.pr=mul*k;sh.b=dmg;sh.emp=em;sh.cr=rip?1:0}})}
 // выстрел: поза, круг рун у сильного, вспышка у руки. fire(угол, доля урона)
 function shotShow(A,id,d,col,fire){const q=TQ[id],u=A.h&&A.h.userData;if(!q||!u)return;tqGo(u,id,d,col);if(q.em)magicCircle(A.pos.clone(),1.15,d*.95,false,A===P?null:A);
  later(q.rel*d,()=>{const p=ahead(A,.65).setY(gyOf(A)+1.2),cs=MC[A.C?A.C.id:C.id]||[col];puff(lvl,p,cs[0],.35,q.em?1.7:1,.16);sparks(lvl,p,[cs[0],0xffffff],q.em?10:5,{d:{x:Math.sin(A.face),y:.1,z:Math.cos(A.face)},cone:.6,sp:q.em?9:6,life:.26});if(q.em){lightHit(cs[0],1.2,.18);shake=Math.max(shake,A===P?.12:0)}
   if(q.ex)for(const a of[-.24,0,.24])fire(a,.62);else fire(0,1)})}
