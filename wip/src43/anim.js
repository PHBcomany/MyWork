 // движения врагов идут по виду модели (u.k). st это плавный переход от покоя к бегу, A замах, Z удар
 const blow=p=>p<=0?0:p<.6?-2.5*ease(p/.6):lerp(-2.5,.6,Math.min(1,(p-.6)/.4));
 function animFoe(e,dt,moving,wk,dir){const u=e.o.userData,bd=u.bd,K=u.k,D=e.D,w=e.wind>0,sn=Math.sin,ph=e.ph;e.o.position.copy(e.pos);
  const st=e.mv=(e.mv||0)+((moving?1:0)-(e.mv||0))*Math.min(1,dt*9),id=1-st,A=w?ease(Math.min(1,wk/.65)):0,Z=w&&wk>.65?(wk-.65)/.35:0,go=k=>e.o.position.addScaledVector(dir,k),look=id*sn(T*.6+e.id*1.7)*.4;
  if(K==='hop'){let hop=st*Math.abs(sn(ph)),sq=lerp(1+sn(ph)*.05,.78+.34*hop,st);
   if(w){if(D.ranged){hop=0;sq=1+.22*A-.4*Z;go(-.12*A+.2*Z)}else if(D.bomb){hop=0;sq=1+sn(T*34)*.05+wk*.28}else{sq=wk<.7?1-wk*.45:1.25;hop=wk<.7?0:.3;go(wk<.7?-.1*wk:.6*(1-wk)/.3)}}
   e.o.position.y=hop*.45;const x=w&&D.bomb?sq:1/Math.sqrt(sq);bd.scale.set(x,sq,x);bd.rotation.z=st*sn(ph*.5)*.08;
   if(D.bomb){if(w){flash(e.mats,0xffb060,wk*(.5+.5*sn(T*(14+wk*26))));e.fw=1}else if(e.fw){e.fw=0;flash(e.mats,0,0)}}}
  else if(K==='fly'){const q=e.wt=(e.wt==null?ph:e.wt)+dt*(moving||w?21:13);
   if(u.fast){const f=sn(q*3.2)*.5+.32;u.wL.rotation.z=f;u.wR.rotation.z=-f;bd.position.y=lerp(1.25+sn(ph*.9)*.12,.75,w?ease(wk):0);bd.rotation.x=w?lerp(.35*A,-.85,Z):.08+.2*st;if(Z)go(.45*Z)}
   else{const f=sn(q)*.8+.12,h=sn(q-1)*.75-.1;u.wL.rotation.z=f;u.wR.rotation.z=-f;u.wL2.rotation.z=h;u.wR2.rotation.z=-h;bd.position.y=lerp(1.25+sn(ph*.7)*.14-f*.07,.65,w?ease(wk):0);bd.rotation.x=w?-.35*A+.85*Z:.25*st;if(Z)go(.5*Z)}
   bd.rotation.z=sn(ph*.45)*.1}
  else if(K==='bug'){const q=ph*1.6;for(const l of u.legs){const p=q+l.userData.ph,k=l.position.x>0?1:-1;l.rotation.y=l.userData.b+st*sn(p)*.36;l.rotation.z=k*(st*Math.max(0,Math.cos(p))*.32+(w&&l.position.z>.1?.55*A*(1-Z):0))}
   bd.position.y=st*Math.abs(sn(q))*.04+id*sn(ph*.8)*.012;bd.rotation.x=w?lerp(-.42*A,.2,Z):0;bd.rotation.z=st*sn(q*.5)*.04;if(Z)go(.5*Z);
   if(u.aL){const c=w?lerp(.8*A,-.4,Z):.1+sn(ph*.9)*.12;u.aL.rotation.y=.25+c;u.aR.rotation.y=-.25-c}}
  else if(K==='shroom'){const s=sn(ph)*st;bd.rotation.z=s*.13;u.fL.rotation.x=s*.65;u.fR.rotation.x=-s*.65;const sq=w?(wk<.8?1-.3*ease(wk/.8):1.18):1+sn(ph*.5)*.03;bd.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
   u.aL.rotation.z=.45+s*.3+(w?1.9*A:0);u.aR.rotation.z=-.45+s*.3-(w?1.9*A:0);if(w&&Math.random()<dt*20)burst(lvl,e.pos.clone().setY(1.4),0x8aff6a,1,.4,.6,.08,.5,-.3)}
  else if(K==='beast'){const q=ph*1.35,L=u.legs4;
   if(u.hopy){const a=sn(ph*.9),h=st*Math.max(0,a),b=st*Math.max(0,-a);bd.position.y=h*.5;L[0].rotation.x=L[1].rotation.x=-.8*h+.15*b;L[2].rotation.x=L[3].rotation.x=1.05*h;bd.rotation.x=w?-.32*A+.45*Z:-.22*h+.1*b;const g=w?1+.16*A-.2*Z:1+id*sn(ph)*.025-.1*b;bd.scale.set(2-g>1.1?1.1:1+(g-1)*1.2,g,1+(g-1)*.6);if(w)go(-.1*A+.25*Z)}
   else{const a=.85*st,y=sn(q+.9);L[0].rotation.x=sn(q)*a;L[1].rotation.x=sn(q-.55)*a;L[2].rotation.x=sn(q+2.5)*a;L[3].rotation.x=sn(q+1.95)*a;bd.position.y=st*(.05+.05*sn(q-.4));bd.rotation.x=w?lerp(.2*A,-.26,Z):st*y*.09;
    if(u.hd){u.hd.rotation.x=w?lerp(-.28*A,.4,Z):-st*y*.1+id*(.05+sn(ph*.5)*.06);u.hd.rotation.y=look}u.tail.rotation.x=-.4+st*.5;u.tail.rotation.y=sn(ph*1.2)*.35;if(w)go(wk<.65?-.18*A:lerp(-.18,.75,Z));if(u.fire&&e.o.visible&&Math.random()<dt*7)burst(lvl,e.pos.clone().setY(.95),pick([0xff7a22,0xffb040]),1,.35,1.2,.07,.5,-.8)}}
  else if(K==='ghost'){bd.position.y=.32+sn(ph*.6)*.14;bd.rotation.x=.18*st+(w?lerp(-.22*A,.32,Z):0);bd.rotation.z=sn(ph*.45)*.06;u.tl.rotation.x=.4*st+sn(ph*.9)*.12;u.tl.rotation.z=sn(ph*.7+1)*.12;const a=w?lerp(-2.4*A,-.4,Z):-.5-.35*st+sn(ph*.8)*.14;u.aL.rotation.x=a;u.aR.rotation.x=a+(w?0:sn(ph*.8+2)*.1);u.hd.rotation.y=look;if(Z)go(.35*Z)}
  else if(K==='float'){const r=e.rt=(e.rt||0)+dt*(w?3+10*wk:1.1+st);bd.position.y=u.fy+sn(ph*.6)*.14;bd.rotation.x=.14*st+(w?-.2*A+.35*Z:0);if(w)go(-.18*A+.3*Z);if(u.sp){u.sp.rotation.y=r;u.sp.scale.setScalar(w?1+.28*A-.5*Z:1)}
   if(u.tt){u.tt.forEach((t,i)=>{t.rotation.x=.35*st+sn(ph*.9+i*1.3)*.24+(w?-.6*A+.7*Z:0);t.rotation.z=Math.cos(ph*.7+i*1.7)*.2});bd.scale.setScalar(w?1+.14*A-.14*Z:1);bd.rotation.y=look}}
  else if(K==='imp'){const q=e.wt=(e.wt==null?ph:e.wt)+dt*(moving?15:10),f=sn(q);u.wL.rotation.y=.4+f*.5;u.wR.rotation.y=-.4-f*.5;bd.position.y=.38+sn(ph*.8)*.1-f*.03;bd.rotation.x=.15*st+(w?-.2*A+.4*Z:0);u.lL.rotation.x=.3*st+sn(ph*.9)*.22;u.lR.rotation.x=.3*st+sn(ph*.9+1.6)*.22;u.aL.rotation.x=-.25+sn(ph*.7)*.15;
   u.aR.rotation.x=w?lerp(-2.6*A,.3,Z):-.5+sn(ph*.7+1)*.1;u.fb.scale.setScalar(w?.65+wk*.85:.6+sn(T*9+e.id)*.06);u.tail.rotation.y=sn(ph*1.3)*.5;u.hd.rotation.y=look;if(e.o.visible&&Math.random()<dt*6){const c=Math.cos(e.o.rotation.y),z=sn(e.o.rotation.y);burst(lvl,e.pos.clone().add(new V3(-.32*c+.2*z,.75,.32*z+.2*c)),0xffa040,1,.2,1,.06,.5,-.5)}}
  else if(K==='bi'){const t=e.t,s=sn(ph)*st,hv=D.charger,fw=u.fw||0;u.lL.rotation.x=s*.62;u.lR.rotation.x=-s*.62;bd.position.y=-u.hip*(1-Math.cos(s*.62))+id*sn(ph*.9)*.01;bd.rotation.y=s*.08;bd.rotation.z=hv?s*.07:0;
   let a=-s*.55-fw+id*sn(ph*.5+e.id)*.05,b=s*.55-fw-id*sn(ph*.5+e.id)*.05,l=(u.hunch||0)+st*(D.agile?.13:.05),y=0;if(fw>1){a+=sn(ph*.6)*.1;b+=sn(ph*.6+1.4)*.1}
   if(w){if(t==='shaman'){b=lerp(-1.9*A,-1.1,Z);a=-1.5*A;l+=-.12*A+.25*Z}else if(t==='ghoul'||t==='shade'){b=blow(Math.min(1,wk/.7));a=blow((wk-.3)/.7);y=.3*sn(wk*PI*2);l+=.12*A;go(.35*Z)}else if(hv||fw>1){a=b=blow(wk)*1.05;l+=lerp(-.2*A,.34,Z);go(.25*Z)}else{b=blow(wk);a=.45*A;y=lerp(-.38*A,.32,Z);l+=.14*Z;go(.3*Z)}}
   u.aL.rotation.x=a;u.aR.rotation.x=b;bd.rotation.x=l;bd.rotation.y+=y;u.hd.rotation.y=look-y*.7;u.hd.rotation.x=-l*.6+(hv?st*.08:0);if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07)}
  if(e.stun>0)bd.rotation.z+=sn(T*4+e.id)*.12;if(e.hit>0)bd.rotation.x-=e.hit*1.6;
  {if(!u.smL){u.smL=[];const ad=q=>{if(q&&q.isObject3D&&!q.userData.raw)u.smL.push(q)};for(const k in u){const q=u[k];if(k!=='smL')Array.isArray(q)?q.forEach(ad):ad(q)}}const SM=Math.min(1,dt*(w?20:13));for(const n of u.smL){const r=n.rotation,q=n.userData.sr||(n.userData.sr=[r.x,r.y,r.z,n.position.y]);q[0]+=(r.x-q[0])*SM;q[1]+=(r.y-q[1])*SM;q[2]+=(r.z-q[2])*SM;q[3]+=(n.position.y-q[3])*SM;r.set(q[0],q[1],q[2]);n.position.y=q[3]}}
  if(e.hit>0){e.hit-=dt;flash(e.mats,0xffffff,Math.max(0,e.hit)/.18*1.4);if(e.hit<=0)flash(e.mats,0,0)}
  if(e.sq>0){e.sq-=dt;const k=1+Math.max(0,e.sq)*1.4;e.o.scale.set(k*e.sc,e.sc/k,k*e.sc)}else e.o.scale.setScalar(e.sc);
  e.bar.visible=e.hp<e.max;e.bar.position.copy(e.pos).setY(e.D.h*e.sc);e.bar.quaternion.copy(cam.quaternion);e.bf.scale.x=Math.max(.001,e.hp/e.max);e.bf.position.x=-(1-e.bf.scale.x)/2}
 // гибель тоже своя у каждого вида: падает на спину, переворачивается, расплющивается или тает
 function dieFoe(e,dt){e.dy-=dt;const u=e.o.userData,bd=u.bd,K=u.k,q=1-Math.max(0,e.dy)/.7,f=ease(Math.min(1,q*1.7)),en=q>.75?1-(q-.75)/.25:1,s=e.sc*Math.max(.001,en);flash(e.mats,0xffffff,Math.max(0,1-q*3.5));
  if(K==='bi'||K==='imp'){bd.rotation.x=-PI/2*f;bd.position.y=.18*f;u.aL.rotation.z=1.1*f;u.aR.rotation.z=-1.1*f;e.o.scale.setScalar(s)}
  else if(K==='bug'){bd.rotation.z=PI*f;bd.position.y=.62*f+sn1(f)*.5;for(const l of u.legs)l.rotation.z=(l.position.x>0?1:-1)*(.5*f+Math.sin(T*26+l.userData.ph)*.2*(1-q));e.o.scale.setScalar(s)}
  else if(K==='beast'){bd.rotation.z=(u.hopy?PI:PI/2)*f;bd.position.y=(u.hopy?.8:.24)*f+sn1(f)*.2;u.legs4.forEach((l,i)=>l.rotation.x=(i<2?-.4:.5)*f);e.o.scale.setScalar(s)}
  else if(K==='fly'||K==='float'){bd.position.y=Math.max(.15,bd.position.y-dt*(1+q*7));bd.rotation.z+=dt*9*(1-q);e.o.scale.setScalar(s)}
  else if(K==='ghost'){bd.position.y+=dt*1.6;e.o.scale.set(e.sc*(1-.5*q),e.sc*(1+q),e.sc*(1-.5*q));for(const m of e.mats)m.opacity=1-q}
  else e.o.scale.set(s*(1+f*.8),e.sc*Math.max(.02,1-f),s*(1+f*.8));
  return e.dy<=0}
 const sn1=f=>Math.sin(f*PI);
