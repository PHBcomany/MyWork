 // ===== Боссы: повадки, появление и гибель =====
 // плащ, пламя, крылья, кольцо и челюсть живут поверх общих ударов
 function bossPose(b,u,dt,walk,ph){const K=b.bk.k,s=Math.sin,bd=u.bd,act=b.cast||b.sl||b.sw||b.roar>0?1:0,q=b.mv=(b.mv||0)+((walk?1:0)-(b.mv||0))*Math.min(1,dt*5),A=b.ak=(b.ak||0)+(act-(b.ak||0))*Math.min(1,dt*7),J=b.j0||(b.j0={a:u.aL.position.y,h:u.hd.position.y}),near=b.pos.distanceTo(P.pos)<17,ch=n=>near&&Math.random()<dt*n,
   pt=(x,y,z,c,sp,up,sz,l,g)=>{const r=b.o.rotation.y,C=Math.cos(r),S=s(r);burst(lvl,new V3(b.pos.x+x*C+z*S,y,b.pos.z-x*S+z*C),c,1,sp,up,sz,l,g)};
  if(u.fy)bd.position.y+=u.fy+s(T*1.3)*.13;
  if(u.cp)u.cp.rotation.x=.1+.34*q+s(T*1.7)*.05+.16*A;
  if(u.tl){u.tl.rotation.x=.34*q-.2*A+s(T*1.4)*.07;u.tl.rotation.z=s(T*.9)*.08}
  if(u.bl){u.bl.rotation.z=s(T*.9)*.05;u.bl.rotation.x=.3*q;u.bl.scale.setScalar(1+s(T*1.6)*.04+.22*A)}
  if(u.fl){u.fl.scale.set(1+s(T*13)*.05,1+s(T*11)*.07+s(T*17.3)*.06+.3*A+(ph>1?.2:0),1+s(T*9)*.05);u.fl.rotation.x=-.25*q}
  if(u.jw){const o=act?.42:Math.max(0,s(T*2.1)-.75)*.5+q*.12*Math.abs(s(T*9));u.jw.rotation.x+=(o-u.jw.rotation.x)*Math.min(1,dt*14)}
  if(u.rg)u.rg.rotation.z+=dt*(.35+1.9*A+(ph>1?.5:0));
  if(K==='spore'){const k=1+s(T*2.1)*.018+(1-A)*q*Math.abs(s(b.ph*5))*.05;bd.scale.set(2-k,k,2-k);bd.rotation.z+=(q*s(b.ph*5)*.12-bd.rotation.z)*Math.min(1,dt*8);u.hd.rotation.z=s(T*1.1)*.05;if(ch(5))pt(rnd(-1.3,1.3),rnd(1.6,2.9),rnd(-1.2,1),pick([0x9aff6a,0xffb0d0]),.3,.25,.07,1.6,-.12)}
  else if(K==='crystal'){u.aL.position.y=J.a+s(T*1.6)*.09;u.aR.position.y=J.a+s(T*1.6+1.7)*.09;u.hd.position.y=J.h+s(T*1.9+.6)*.07;bd.rotation.y=s(T*.5)*.06;if(ch(4))pt(rnd(-1.6,1.6),rnd(.6,3.2),rnd(-1,1),pick([0x8af0ff,0xff8ac8]),.1,.3,.06,1,-.1)}
  else if(K==='shadow'){u.aL.position.y=J.a+s(T*1.5)*.04;u.aR.position.y=J.a+s(T*1.5+1.2)*.04;if(ch(6))pt(rnd(-.8,.8),rnd(.1,.7),rnd(-.7,.5),0x9a5aff,.2,.5,.08,.9,-.4)}
  else if(K==='fire'){if(ch(7+6*A))pt(rnd(-.6,.6),3.7,-.2,pick([0xff8a3a,0xffc05a]),.3,1.5,.07,.7,-.8)}
  else if(K==='ice'){if(ch(5))pt(rnd(-1.4,1.4),rnd(.4,2.6),rnd(-.8,1),0xd8f4ff,.25,-.1,.06,1.1,.1)}
  else if(K==='root'){u.hd.rotation.z=s(T*.8)*.04;if(ch(2.5))pt(rnd(-1.6,1.6),rnd(3.2,4.6),rnd(-.4,1),pick([0x86c04c,0xb8dc62,0xe8b84a]),.5,.1,.08,1.8,.18);if(ch(1.5))pt(rnd(-1.6,1.6),rnd(1.4,3.4),rnd(0,1.2),0xffe88a,.2,.2,.05,1.4,-.05)}
  else if(K==='bone'){if(ch(4))pt(rnd(-.35,.35),rnd(1.9,2.7),.4,0x7affa0,.15,.7,.06,.8,-.5)}
  else if(ch(1.2))pt(1.35,3.6,0,0x86c04c,.4,.1,.07,1.6,.2)}
 // первая встреча: имя на экране, рёв и удар по земле
 function bossIntro(b){b.int=1;const el=$('#bintro');el.innerHTML=`<i></i><b>${b.nm}</b><span>${b.bk.t}</span><i></i>`;el.style.setProperty('--bc','#'+b.bk.core.toString(16).padStart(6,'0'));el.classList.remove('on');void el.offsetWidth;el.classList.add('on');if(b.hp>=b.max*.97&&!b.sl&&!b.sw&&!b.cast){b.roar=1.7;sfx('roar',{k:b.bk.k})}}
 function bossRing(b,n,r,c){for(let i=0;i<n;i++){const a=i/n*PI*2;burst(lvl,b.pos.clone().add(new V3(Math.cos(a)*r,.2,Math.sin(a)*r)),i%2?c:0x7a7480,1,2.2,2,.13,.7)}}
 function bossRoar(b,dt){b.roar-=dt;const k=1-Math.max(0,b.roar)/1.7;if(k<.7){const e=ease(Math.min(1,k*2.6));if(k>.2){shake=Math.max(shake,.22);if(Math.random()<dt*26){const a=rnd(0,PI*2);burst(lvl,b.pos.clone().add(new V3(Math.cos(a)*1.6,.15,Math.sin(a)*1.6)),b.bk.core,1,1.5,2.4,.1,.7,-.3)}}return[-2.3*e,-.2*e]}
  if(!b.rd){b.rd=1;shake=.8;sfx('rock');bossRing(b,24,1.7,b.bk.core)}return[lerp(-2.3,.35,Math.min(1,(k-.7)/.14)),.16]}
 // гибель: глыбы рассыпаются, гриб лопается, владыка гаснет, тень тает, корни уходят в землю, кристалл разлетается
 function bossDie(b,dt){b.dy-=dt;const u=b.o.userData,K=b.bk.k,bd=u.bd,D=1.9,t=D-Math.max(0,b.dy),q=t/D,cl=(a,e)=>Math.min(1,Math.max(0,(t-a)/(e-a))),en=K==='shadow'?1:1-cl(1.62,1.9)*.999,at=(n,f)=>{if(t>=n&&!b['f'+n]){b['f'+n]=1;f()}},pf=(y,c,n,sp,up,sz,l,g)=>burst(lvl,b.pos.clone().setY(y),c,n,sp,up,sz,l,g);
  b.o.scale.setScalar(en);flash(b.mats,0xffffff,Math.max(0,1-t*4));u.gw.value=Math.max(.12,1.7*(1-q*1.25));
  if(!b.d0){b.d0={y:bd.position.y};for(const k of['hd','aL','aR','lL','lR','cp','rg'])if(u[k])b.d0[k]=[u[k].position.clone(),u[k].rotation.clone()]}
  const mv=(k,a,L,x,y,z,rx,ry,rz)=>{if(!u[k])return;const[p,r]=b.d0[k],f=cl(a,a+L),g=f*f,h=f>=1?Math.sin(cl(a+L,a+L+.25)*PI)*.12:0;u[k].position.set(lerp(p.x,x,f),lerp(p.y,y,g)+h,lerp(p.z,z,f));u[k].rotation.set(lerp(r.x,rx,f),lerp(r.y,ry,f),lerp(r.z,rz,f))},Y0=b.d0.y;
  if(K==='stone'||K==='ice'||K==='bone'||K==='crystal'){const c=[b.bk.st2,b.bk.core],w=K==='crystal';if(t<.25)bd.position.x=Math.sin(t*70)*.05;
   mv('aL',.2,.45,2.15,1.4,.45,-PI/2,.5,0);mv('aR',.34,.45,-2.15,1.4,.45,-PI/2,-.6,0);mv('lL',.36,.4,.95,1.35,.1,-PI/2,.35,0);mv('lR',.36,.4,-.95,1.35,.1,-PI/2,-.35,0);mv('cp',.4,.5,0,2,-.8,.9,0,0);mv('rg',.25,.6,0,1.3,-1.9,-PI/2,0,1);mv('hd',.55,.5,.4,w?1.75:1.35,1.75,1.3,.5,.3);
   bd.position.y=lerp(Y0,w?-.65:-1,cl(.36,.76)**2);bd.rotation.x=lerp(bd.rotation.x,.14,dt*4);
   at(.65,()=>{shake=.8;sfx('rock');pf(.3,c[0],18,4,3,.16,.9)});at(.78,()=>{shake=.9;pf(.4,c[0],26,5,4,.2,1.1);pf(.8,c[1],14,3,4,.12,1,-.2)});at(1.05,()=>{shake=.5;sfx('thud')});at(1.6,()=>{pf(.6,c[1],24,4,4,.14,1);pf(.5,w?0xff8ac8:c[0],22,4,5,.18,1)})}
  else if(K==='spore'){const e=ease(cl(0,.6)),f=cl(.6,.85),k=1+Math.sin(t*34)*.02*(1-f);bd.scale.set(lerp((1+.2*e)*k,1.5,f),lerp(1+.14*e,.16,f),lerp((1+.2*e)*k,1.5,f));u.hd.rotation.z=Math.sin(t*22)*.08*(1-f);at(.62,()=>{shake=.9;sfx('rock');for(const c of[0x9aff6a,0xffb0d0,0xd2416c])pf(1.6,c,24,5,4,.17,1.5,.1)})}
  else if(K==='fire'){const f=ease(cl(.1,.7)),g=1-.72*cl(.5,1.5);bd.position.y=lerp(Y0,-1.1,f);bd.rotation.x=.3*f;for(const k of['lL','lR'])u[k].rotation.x=1.35*f;u.hd.rotation.x=.6*f;for(const k of['aL','aR'])u[k].rotation.x=lerp(b.d0[k][1].x,-.35,f);u.fl.scale.setScalar(Math.max(.02,1.2-cl(.2,1.2)*1.2));for(const m of b.mats)m.color.setRGB(g,g*.97,g*.94);if(Math.random()<dt*30)pf(rnd(.6,2.6),pick([0xff8a3a,0x5a5254,0x3a3436]),1,1.2,1.6,.1,1.1,-.4);at(.7,()=>{shake=.8;sfx('rock');pf(.2,0x5a4a4c,22,4,2,.17,.9)});at(1.6,()=>{pf(1,0x4a4446,30,3,3,.18,1.3,-.1);pf(1,0xff8a3a,16,3,4,.1,1.1,-.5)})}
  else if(K==='shadow'){const f=cl(.25,1.8);bd.position.y=Y0+f*1.1;b.o.scale.set(Math.max(.001,1-f),1+f*.9,Math.max(.001,1-f));b.o.rotation.y+=dt*f*9;u.gw.value=1.2+f*.8;if(u.bl)u.bl.scale.setScalar(1.2+f*.6);if(Math.random()<dt*44)pf(rnd(.3,3.4),pick([0xb05aff,0x5a3a9a,0xe0c0ff]),1,1,1.6,.11,1,-.6);at(1.7,()=>{shake=.6;pf(2.2,0xc98aff,34,5,3,.14,1.1,-.1)})}
  else{const f=ease(cl(0,.5)),g=cl(.45,1.75),a=1-.4*g;for(const k of['aL','aR']){u[k].rotation.x=lerp(b.d0[k][1].x,-2.5,f);u[k].rotation.z=(k==='aL'?-.4:.4)*f}u.hd.rotation.x=-.35*f;bd.position.y=lerp(Y0,-4,g*g);bd.position.x=Math.sin(t*46)*.03;for(const m of b.mats)m.color.setRGB(a,a*.92,a*.8);if(Math.random()<dt*40)burst(lvl,b.pos.clone().add(new V3(rnd(-1.6,1.6),rnd(.6,3.2)*(1-g*.7),rnd(-1,1))),pick([0x86c04c,0xb8dc62,0xe8b84a,0x6a4a2e]),1,1.6,1.4,.1,1.4,.15);if(Math.random()<dt*24){const r=rnd(0,PI*2);burst(lvl,b.pos.clone().add(new V3(Math.cos(r)*1.4,.1,Math.sin(r)*1.4)),0x5a4230,1,1,2.4,.14,.7)}shake=Math.max(shake,.16);at(.5,()=>sfx('rock'))}}
 // чем бьёт босс: глыба, метеор, череп, споровый шар и клинок падают сверху, лёд, корни и кристаллы вырастают из пола
 const HZG={},hazMesh=K=>{const h=HAZ[K]||HAZ.stone,G=HZG[K]||(HZG[K]=vgeo(h.f(VB()),1/10)),m=new THREE.Mesh(G,h.gl?MGL:VMS);m.castShadow=!h.gl;m.receiveShadow=!h.gl;m.userData.keep=1;m.rotation.y=rnd(0,PI*2);return m};
 function hazUp(p,K,r){const m=hazMesh(K),k0=.55+r*.42;m.position.copy(p).setY(-.05);m.scale.set(k0,.05,k0);lvl.add(m);fx.push({m,t:0,d:.85,f:(o,k)=>{o.scale.y=k0*Math.max(.02,k<.12?ease(k/.12)*1.12:k<.2?lerp(1.12,1,(k-.12)/.08):k<.62?1:1-ease((k-.62)/.38))}})}
