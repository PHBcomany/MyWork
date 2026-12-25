// ===== Уход с места: по ступеням герой сходит вниз, в портал его втягивает вихрь, из портала он выходит. В это время ему ничего не грозит =====
// k: stairs или gate, c: середина спуска или портала, A: с какой стороны вход, y: высота вихря, r: откуда шагать
function leaveBy(k,c,A,fn,y,r){if(P.step||P.dead||!P.h)return;const dx=P.pos.x-c.x,dz=P.pos.z-c.z,r0=Math.hypot(dx,dz),a0=r0>.05?Math.atan2(dx,dz):A,r1=r||1.35;let da=A-a0;while(da>PI)da-=2*PI;while(da<-PI)da+=2*PI;
 P.hold=false;P.gather=null;P.dodge=0;P.ln=0;P.pre=0;P.slam=null;if(P.h.userData.tq)P.h.userData.tq=null;P.step={k,x:c.x,z:c.z,A,fn,y:y||.5,t:0,a0,da,r0,r1,a:Math.max(.08,(Math.abs(da)*1.5+Math.abs(r0-r1))/6.4),b:k==='stairs'?.95:.6,n:0,sc:1}}
function arriveBy(c,A,y,r){P.step={k:'out',x:c.x,z:c.z,A,y,t:0,a:0,b:.5,r1:r,n:0,sc:.08};P.pos.set(c.x,0,c.z);P.face=A;P.y=y}
// портал рядом с героем: в столице и во дворе. Тогда перед дорогой герой входит в вихрь
function gateNear(){const g=cur&&cur.gate;return g&&!P.dead&&!P.step&&Math.hypot(P.pos.x-g[0],P.pos.z-g[1])<4.8?g:null}
// время настоящее, а не игровое: на слабом устройстве, где кадров мало, уход не растягивается
function stepTick(dt){const s=P.step,put=(r,a)=>{P.pos.x=s.x+Math.sin(a)*r;P.pos.z=s.z+Math.cos(a)*r};const nw=performance.now();dt=Math.max(dt,Math.min(.2,(nw-(s.nw||nw))/1000));s.nw=nw;s.t+=dt;P.vel.set(0,0,0);P.vy=0;P.inv=Math.max(P.inv,.6);P.lock=0;P.acd=Math.max(P.acd,.2);
 if(s.t<s.a){const q=s.t/s.a,e=q*q*(3-2*q),x=P.pos.x,z=P.pos.z;put(s.r0+(s.r1-s.r0)*e,s.a0+s.da*e);if(Math.hypot(P.pos.x-x,P.pos.z-z)>.002)P.face=lerpA(P.face,Math.atan2(P.pos.x-x,P.pos.z-z),dt*16);return P.mv=.85}
 const q=Math.min(1,(s.t-s.a)/s.b),go=()=>{if(s.go)return;s.go=1;setTimeout(()=>{if(P.step===s)s.fn()},0)};
 if(s.k==='out'){const e=ease(q);put(s.r1*e,s.A);P.face=s.A;P.y=s.y*(1-q)*(1+q*1.2);s.sc=Math.min(1,.08+q*1.9);if(!s.n){s.n=1;sfx('warp');burst(cur.sc,new V3(s.x,s.y+.8,s.z),0xd8c0ff,14,2.6,2.2,.08,.6,1)}if(q>=1){P.y=0;P.step=null}return P.mv=.5}
 if(s.k==='stairs'){const r=s.r1-(s.r1+.42)*q;put(r,s.A);P.y=r>.92?0:-Math.min(.84,.06+(.92-r)*.55);P.face=lerpA(P.face,s.A+PI,dt*14);if(q*6>s.n){s.n++;sfx('stone')}if(q>.62)go()}
 else{const r=s.r1*(1-ease(q));put(r,s.A);P.y=s.y*q*(2-q);P.face=q<.3?lerpA(P.face,s.A+PI,dt*14):P.face+dt*22*q;s.sc=q<.35?1:Math.max(.04,1-(q-.35)/.6);if(!s.n){s.n=1;sfx('warp')}if(Math.random()<dt*50){const a=rnd(0,PI*2);burst(cur.sc,new V3(s.x+Math.cos(a)*.8,s.y+.8+Math.sin(a)*.8,s.z),s.c||0x9ff4ff,1,.3,.3,.08,.45,0)}
  if(q>.97&&s.n<2){s.n=2;burst(cur.sc,new V3(s.x,s.y+.8,s.z),s.c||0x9ff4ff,18,3,2.4,.08,.6,.6);go()}}
 // дорога не открылась (например, игра занята загрузкой): герой возвращается ко входу, застрять нельзя
 if(s.t>s.a+s.b+3){put(s.r1,s.A);P.y=0;P.step=null}
 return P.mv=s.k==='stairs'?.55:.3}
