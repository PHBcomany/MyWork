 // ---- голова соперника: кого бить, где стоять, чем ударить и когда увернуться ----
 function anLos(a,b){const dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1;for(const o of obst){const t=((o[0]-a.x)*dx+(o[1]-a.z)*dz)/L;if(t<=0||t>=L)continue;if(Math.abs((o[0]-a.x)*dz-(o[1]-a.z)*dx)/L<o[2]+.12)return false}return true}
 function anPick(f){let b=null,bs=1e9;for(const e of anEn(f)){const d=f.pos.distanceTo(e.pos);let s=d+(e.hp/e.max)*(2+3*f.sk)-(e===f.tg?1.6:0)-(e===f.hot?1.4:0)-(e.q.vuln>0?1:0)+(e.q.sleep>0?5:0);if(f.mel)s+=anAl(f).filter(o=>o!==f&&o.tg===e).length*.9;if(!f.mel&&!anLos(f.pos,e.pos))s+=2.5;if(e.C.id==='priest'||e.C.id==='druid')s-=1.2*f.sk;if(s<bs){bs=s;b=e}}f.tg=b}
 // место, где удобнее всего накрыть врагов кругом радиуса r
 function anSpot(f,r,rng){let b=null,bn=0;for(const e of anEn(f)){if(e.pos.distanceTo(f.pos)>rng)continue;let n=0;for(const o of anEn(f))if(o.pos.distanceTo(e.pos)<r)n+=o.q.sleep>0?.2:1;if(e===f.tg)n+=.5;if(n>bn){bn=n;b=e}}if(!b)return null;const k=.55*f.sk,v=b.A.vel;return{x:b.pos.x+v.x*k,z:b.pos.z+v.z*k,n:bn}}
 function anSkill(f){const tg=f.tg,C=f.C,d=tg?f.pos.distanceTo(tg.pos):99,los=tg&&anLos(f.pos,tg.pos),E=anEn(f),M=anAl(f),near=r=>E.reduce((n,e)=>n+(e.pos.distanceTo(f.pos)<r?1:0),0),lost=E.length&&M.length?M.filter(m=>m.pos.distanceTo(f.pos)<8).reduce((n,m)=>n+1-m.hp/m.max,0):0,hp=f.hp/f.max,L=[];
  C.sk.forEach((s,i)=>{if(f.ac[i]>0||f.mp<skCost(s))return;const t=s[3],big=s[4]>2;let w=0,p=null;
   if(t==='arc'){if(d<2.8)w=3+(+s[4])}
   else if(t==='nova'){if(C.id==='mage'&&i===3){p=anSpot(f,3.6,9.4);if(p)w=2.5+p.n*1.4}else{const n=near(big?4.1:3.1);if(n)w=1.5+n*1.5+(+s[4])*.4}}
   else if(t==='bolt'){if(d<12.5&&los)w=2.4+(+s[4])*.7}
   else if(t==='vine'){if(d<4.4)w=4}
   else if(t==='heal'){const need=lost*(M.length>1?.8:1.1);if(need>.32+.12*(big?1:0)||hp<.45)w=3+need*5+(hp<.35?4:0)}
   else if(t==='tree'){if(d<11&&(lost>.25||hp<.75))w=5}
   else if(t==='root'){if(big){const n=near(6);if(n)w=2+n*1.6}else{p=anSpot(f,2.9,9.4);if(p&&d<9)w=3+p.n}}
   else if(t==='thorns'){p=anSpot(f,3,9.4);if(p)w=2.6+p.n}
   else if(t==='buff'){const has=f.bf[s[4]]&&f.bf[s[4]][0]>2;if(d<(f.mel?7:12)&&!has)w=s[4]==='atk'?5:s[4]==='def'?hp<.8?5.5:3:3.2}
   else if(t==='debuff'){const n=near(s[4]==='sleep'?5.4:6.4);if(n)w=s[4]==='sleep'?E.length>1||hp<.6?3+n:2.4:3.4+n*.6}
   else if(t==='dash'){if(f.q.root>0)return;if(C.id==='mage'||C.id==='hunter'){const m=E.find(e=>e.mel&&e.pos.distanceTo(f.pos)<2.7);if(m){const a=Math.atan2(f.pos.x-m.pos.x,f.pos.z-m.pos.z)+rnd(-.5,.5);let ax=f.pos.x+Math.sin(a)*5,az=f.pos.z+Math.cos(a)*5;if(Math.hypot(ax,az)>AN.R-1){ax*=.35;az*=.35}p={x:ax,z:az};w=4+3*f.sk}}else if(tg&&d>2.6&&d<6.4&&los){p=tg.pos;w=d>3.4?6:2.5}}
   if(w>0)L.push([w*rnd(1-.5*(1-f.sk),1+.5*(1-f.sk)),i,p])});
  if(!L.length)return 0;L.sort((a,b)=>b[0]-a[0]);const q=L[0];anCast(f,q[1],tg,q[2]);return 1}
 function anThink(f,dt){const A=f.A,tg0=f.tg;f.tt-=dt;if(!tg0||tg0.dead||f.tt<=0){f.tt=rnd(.9,2);anPick(f)}const tg=f.tg;f.w.x=f.w.z=0;if(!tg)return;
  const dx=tg.pos.x-A.pos.x,dz=tg.pos.z-A.pos.z,d=Math.hypot(dx,dz)||1,nx=dx/d,nz=dz/d,rr=Math.hypot(A.pos.x,A.pos.z);f.sdT-=dt;if(f.sdT<=0){f.sdT=rnd(.8,2.2);if(Math.random()<.55)f.sd*=-1}
  let x=0,z=0;const los=anLos(A.pos,tg.pos);
  if(f.mel){const a=f.i*2.4,k=Math.min(1,Math.max(0,(d-1.2)/3)),ox=Math.sin(a)*1.1*k,oz=Math.cos(a)*1.1*k;if(d>1.75){const X=tg.pos.x+ox-A.pos.x,Z=tg.pos.z+oz-A.pos.z,l=Math.hypot(X,Z)||1;x=X/l;z=Z/l}else{x=-nz*f.sd*.38;z=nx*f.sd*.38;if(d<1){x-=nx*.4;z-=nz*.4}}}
  else{const far=f.C.id==='bard'||f.C.id==='druid'?8.2:9.4,cl=4.6+f.sk*1.4,thr=tg.mel||d<3?cl:3.4;if(d>far||!los){x=nx;z=nz;if(!los){x=nx*.5-nz*f.sd;z=nz*.5+nx*f.sd}}else if(d<thr){x=-nx*.95-nz*f.sd*.45;z=-nz*.95+nx*f.sd*.45}else{x=-nz*f.sd*.7;z=nx*f.sd*.7}
   if(rr>AN.R-3){const k=(rr-(AN.R-3))/2.4*1.5,s=(-A.pos.z*nx+A.pos.x*nz)*f.sd>0?1:-1;x+=-A.pos.x/rr*k-A.pos.z/rr*.5*f.sd;z+=-A.pos.z/rr*k+A.pos.x/rr*.5*f.sd}}
  // столбы обходим стороной
  // сторона обхода запоминается: иначе боец топчется перед столбом. Не сдвинулся за полсекунды: пробует другую
  f.stT=(f.stT||0)-dt;if(f.stT<=0){if(f.st0&&f.stW>.3&&Math.hypot(A.pos.x-f.st0[0],A.pos.z-f.st0[1])<.3){f.avS=-(f.avS||1);f.avT=T+1.2;f.sd*=-1}f.stT=.55;f.st0=[A.pos.x,A.pos.z];f.stW=0}
  for(const o of obst){const ex=o[0]-A.pos.x,ez=o[1]-A.pos.z,l=Math.hypot(ex,ez)||1;if(l<2.1&&(ex*x+ez*z)/l>.25){if(f.av!==o||!(f.avT>T)){f.avS=ex*z-ez*x>0?1:-1;f.av=o}f.avT=Math.max(f.avT||0,T+.45);const s=f.avS;x+=-ez/l*-s*.9;z+=ex/l*-s*.9;x-=ex/l*.35;z-=ez/l*.35}}
  const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}f.w.x=x;f.w.z=z;if(d>(f.mel?2.2:0)&&!(f.q.stun>0||f.q.root>0||A.dodge>0))f.stW+=dt*Math.min(1,l)
  // уклон: от замеченного удара или от летящего снаряда
  if(f.wn){f.wn.t-=dt;if(f.wn.t<=0){const w=f.wn;f.wn=null;if(!(f.q.stun>0||f.q.root>0)&&f.dg<=0){const a=Math.atan2(A.pos.x-w.x,A.pos.z-w.z)+(f.mel?rnd(-.5,.5):f.sd*rnd(.9,1.5));let X=Math.sin(a),Z=Math.cos(a);if(rr>AN.R-2.5&&X*A.pos.x+Z*A.pos.z>0){X=-X;Z=-Z}anDodge(f,X,Z)}}}
  f.th-=dt;if(f.th>0)return;f.th=rnd(.1,.18)+(1-f.sk)*rnd(.05,.3);
  if(f.gc<=0&&f.lk<=.05&&anSkill(f))return;
  if(f.acd<=0&&f.lk<=.12&&!(tg.q.sleep>0&&AN.n>1)){if(f.mel){const run=Math.hypot(A.vel.x,A.vel.z)>3.4;if(d<2.25)anStrike(f,tqAt(f.C.id,f.cmb++,A.h.userData));else if(run&&d>2.6&&d<4.4&&Math.random()<.3+.4*f.sk&&los){f.cmb=0;anStrike(f,'lunge')}}else if(d<11.5&&los)anShot(f)}}
 // ---- движение и поза бойца, которым управляет не этот игрок ----
 function anGo(f,dt){const A=f.A,h=A.h,u=h.userData;if(f.dead){f.dt+=dt;h.rotation.x=Math.max(-PI/2,h.rotation.x-dt*5);h.position.set(A.pos.x,.15-Math.max(0,f.dt-3)*.25,A.pos.z);h.visible=f.dt<5.4;return}
  const hold=f.q.root>0||f.q.stun>0;
  if(A.dodge>0){A.dodge-=dt;if(A.dodge<=0)A.vel.multiplyScalar(.35)}else if(A.ln>0){A.ln-=dt;if(A.ln<=0)A.vel.multiplyScalar(.25)}
  else{const sp=hold||AN.st!=='go'?0:5.6*anSpd(f)*(f.q.slow>0?.55:1)*(f.lk>0?f.mel?.8:.5:1),k=Math.min(1,dt*(hold?20:13));A.vel.x+=(f.w.x*sp-A.vel.x)*k;A.vel.z+=(f.w.z*sp-A.vel.z)*k}
  const x0=A.pos.x,z0=A.pos.z;A.pos.x+=(A.vel.x+f.kb.x)*dt;A.pos.z+=(A.vel.z+f.kb.z)*dt;f.kb.multiplyScalar(Math.max(0,1-dt*9));if(!(A.y>.7))pushOut(A.pos,.26,A.vel.x,A.vel.z,dt);anClamp(A.pos);
  if(A.y>0||A.vy>0){A.vy-=28*dt;A.y+=A.vy*dt;if(A.y<=0){A.y=0;A.vy=0;u.land=u.ld=.17;u.lw=.5}}
  const v=Math.hypot(A.pos.x-x0,A.pos.z-z0)/Math.max(dt,.001);
  if(f.lk<=0&&A.dodge<=0&&v>.7&&!hold){let a=Math.atan2(A.vel.x,A.vel.z);A.face=lerpA(A.face,a,Math.min(1,dt*12))}
  h.position.set(A.pos.x,A.y,A.pos.z);h.rotation.y=A.face;u.air=A.y>.12?1:0;u.vy=A.vy;u.pre=0;u.danger=1;u.roll=A.dodge>0?1:0;
  if(A.dodge>0){const k=Math.min(1,1-Math.max(0,A.dodge)/.3),th=ease(k)*2*PI,pv=.85,o=-pv*Math.sin(th);h.rotation.x=th;h.position.y+=pv-pv*Math.cos(th);h.position.x+=Math.sin(A.face)*o;h.position.z+=Math.cos(A.face)*o;u.air=1}else h.rotation.x=0;
  if(f.q.stun>0&&!(f.q.sleep>0))h.rotation.z=Math.sin(T*13+f.i)*.05;else h.rotation.z=f.q.sleep>0?Math.sin(T*2+f.i)*.09:0;
  anPose(f,h,dt,f.q.stun>0?0:Math.min(1.3,v/5.6)>.08?Math.min(1.3,v/5.6):0)}
 // бойцы не стоят друг в друге
 function anApart(dt){const L=AN.F.filter(f=>!f.dead);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.pos.x-a.pos.x,dz=b.pos.z-a.pos.z,d=Math.hypot(dx,dz);if(d>.95||d<1e-4)continue;const k=(.95-d)/d*Math.min(.5,dt*6);if(!a.me&&!a.far){a.pos.x-=dx*k;a.pos.z-=dz*k}if(!b.me&&!b.far){b.pos.x+=dx*k;b.pos.z+=dz*k}}}
 function anTimers(f,dt){const q=f.q;for(const k in q)if(q[k]>0){q[k]-=dt;if(q[k]<=0){q[k]=0;if(k==='stun')q.sleep=0}}if(q.vuln>0)vulnFx(f,dt);
  if(!f.me){f.lk-=dt;f.acd-=dt;f.gc=(f.gc||0)-dt;f.dg-=dt;f.inv=Math.max(0,f.inv-dt);f.ac=f.ac.map(v=>Math.max(0,v-dt));f.mp=Math.min(f.mm,f.mp+dt*(5+f.C.st[2]*.4));for(const k in f.bf)if(f.bf[k][0]>0)f.bf[k][0]-=dt}
  const rg=f.me?mods().regen:f.m.regen;if(rg&&!f.dead&&AN.st==='go')f.hp=Math.min(f.max,f.hp+f.max*.0011*rg*dt)}
 // ---- снаряды обеих сторон ----
 function anShots(dt){for(let i=shots.length-1;i>=0;i--){const s=shots[i],f=s.f||s.A&&AN.F.find(e=>e.A===s.A)||AN.ME,sp=s.m.position;s.life-=dt;if(s.t&&!s.t.dead&&s.t.hp>0){const w=s.t.pos.clone().setY(1).sub(sp).setY(0).normalize();s.dir.lerp(w,Math.min(1,dt*(s.f?1.1+1.6*f.sk:3.5))).normalize()}shotFly(s,dt);
   let hit=false;const R1=s.m.userData.kind==='wave'?1.1:.78;for(const e of anEn(f)){if(e.A.y>.9||Math.hypot(e.pos.x-sp.x,e.pos.z-sp.z)>R1)continue;hit=true;if(!s.vis){if(s.f)anHit(f,e,s.u*rnd(.95,1.05));else{FCR=s.cr||0;anOwn(e,s.dmg);FCR=0}}if(s.emp&&anNearCam(e.pos))shockwave(e.pos,1.6,s.col,.3);if(anNearCam(sp))impact(s.m.userData.kind,sp.clone(),s.col);break}
   if(!hit&&!s.wd){for(const e of anEn(f))if(e.bot&&!e.far&&e.dg<=0&&e.pos.distanceTo(sp)<4&&!e.wn){s.wd=1;const v=e.pos.clone().sub(sp).setY(0).normalize();if(v.dot(s.dir)>.94&&Math.random()<.05+.35*e.sk)e.wn={t:.02,x:sp.x,z:sp.z}}}
   if(hit||s.life<=0||anBlk(sp.x,sp.z)){if(anNearCam(sp))burst(lvl,sp.clone(),s.col,6,2,2,.08,.35);lvl.remove(s.m);shots.splice(i,1)}}}
 // ---- деревья и заросли обеих сторон ----
 function anDruid(dt){for(let i=trees.length-1;i>=0;i--){const t=trees[i],f=t.f||AN.ME;t.t-=dt;const k=Math.min(1,(10-t.t)/.6);t.o.scale.setScalar(ease(k)*(t.t<.6?t.t/.6:1)+.01);t.ring.material.opacity=.45+Math.sin(TC*5)*.15;t.ring.rotation.y+=dt*.4;for(const e of anAl(f))if(!e.far&&e.pos.distanceTo(t.p)<4){anHeal(e,e.max*.04*ANHL*Math.max(.35,1-AN.tt/100)*dt,f,1);if(Math.random()<dt*4&&anNearCam(e.pos))burst(lvl,e.pos.clone().setY(.4),0x9aff6a,2,.5,2,.08,.8,-1)}
   if(t.t<=0){lvl.remove(t.o);trees.splice(i,1)}}
  for(let i=thz.length-1;i>=0;i--){const z=thz[i],f=z.f||AN.ME,u=z.f?z.u:z.dmg/(dmgBase()*gearMul());z.t-=dt;z.tick-=dt;if(z.tick<=0){z.tick=.5;const L=anEn(f).filter(e=>e.pos.distanceTo(z.p)<3.5),c=anCut(L.length);for(const e of L)if(!e.far){anHit(f,e,u*c,{dot:1});e.q.slow=Math.max(e.q.slow,.8)}}if(z.t<=0)thz.splice(i,1)}}
 // ---- полоски здоровья, круги команд и имена ----
 let ANB=null;const anQ=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.atan2(14,9.5),0,0));
 function anBars(){if(!ANB){const g=new THREE.PlaneGeometry(1,1),m=new THREE.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false}),b=new THREE.InstancedMesh(g,m,64),rg=new THREE.RingGeometry(.5,.64,24);rg.rotateX(-PI/2);const r=new THREE.InstancedMesh(rg,new THREE.MeshBasicMaterial({transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),20);const c=new THREE.Color(1,1,1);for(let i=0;i<64;i++)b.setColorAt(i,c);for(let i=0;i<20;i++)r.setColorAt(i,c);b.renderOrder=12;r.renderOrder=2;b.frustumCulled=r.frustumCulled=false;ANB={b,r,m4:new THREE.Matrix4(),v:new V3(),s:new V3(),c:new THREE.Color(),q0:new THREE.Quaternion()}}
  const{b,r,m4,v,s,c,q0}=ANB;if(b.parent!==sc){sc.add(b);sc.add(r)}b.visible=r.visible=true;let n=0,k=0;const put=(x,y,z,w,h,col)=>{m4.compose(v.set(x,y,z),anQ,s.set(w,h,1));b.setMatrixAt(n,m4);b.setColorAt(n++,c.setHex(col))};
  for(const f of AN.F){if(f.dead)continue;const x=f.pos.x,z=f.pos.z,y=2.42+f.A.y,W=AN.n>5?.95:1.15,p=Math.max(0,Math.min(1,f.hp/f.max)),mine=f.tm===AN.ME.tm,col=f.me?0x7ee05a:mine?0x58b0f0:0xe8483a;f.hs=f.hs==null||f.hs<p?p:Math.max(p,f.hs-.012);
   if(!f.me){put(x,y,z,W+.08,.2,0x100c14);if(f.hs>p+.004)put(x-W/2+W*(p+f.hs)/2,y,z+.001,W*(f.hs-p),.12,0xf6e2a8);if(p>0)put(x-W/2+W*p/2,y,z+.002,W*p,.12,col)}
   m4.compose(v.set(x,.05,z),q0,s.set(1,1,1));r.setMatrixAt(k,m4);r.setColorAt(k++,c.setHex(f.me?0x9dff70:mine?0x4f9cff:0xff5040));if(f.lb)f.lb.visible=!f.dead}
  b.count=n;r.count=k;b.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=r.instanceColor.needsUpdate=true}
 function anLabel(f){const cv=document.createElement('canvas');cv.width=256;cv.height=48;const g=cv.getContext&&cv.getContext('2d');if(!g)return;g.font='bold 27px system-ui,sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(f.nm,128,34,250);g.fillStyle=f.tm===AN.ME.tm?'#bfe0ff':'#ffc4b4';g.fillText(f.nm,128,34,250);const t=new THREE.CanvasTexture(cv);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,fog:false}));s.scale.set(2.1,.39,1);s.position.y=2.78;s.renderOrder=11;s.userData.lab=1;f.A.h.add(s);f.lb=s}
