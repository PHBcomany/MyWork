//@prd
,
  // некромант: осколок кости, рука из-под земли, призрачный череп, летящая душа
  nbone:[()=>vgeo(VB().b(-1,0,-1,2,8,2,(x,y,z)=>(x+y+z)&1?0xe8dfc8:0xcdc2a2).b(-2,7,-1,1,2,2,0xf6efdd).b(1,7,-1,1,2,2,0xe0d6bc).b(-2,-1,-1,1,2,2,0xe0d6bc).b(1,-1,-1,1,2,2,0xf6efdd),1/15).translate(0,-.26,0),()=>VMS,34,1],
  nhand:[()=>{const v=VB(),a=0xe8dfc8,b=0xcabf9f,k=0x9a8f72,l=0xf6efdd;v.b(-2,0,0,1,8,1,a).b(1,0,0,1,8,1,b).s(-2,3,0,k).s(1,5,0,k).b(-2,8,-1,4,1,2,b).b(-3,9,-1,6,3,2,(x,y)=>y===11?l:(x+y)&1?a:b);for(const[x,h]of[[-3,4],[-1,5],[1,4]])v.b(x,12,-1,1,h,1,a).s(x,13,-1,k).b(x,11+h,0,1,1,2,l);v.b(2,12,-1,1,3,1,b).b(3,9,0,1,3,1,a).b(4,11,0,1,2,1,l);return vgeo(v,1/12)},()=>VMS,18,1],
  nskull:[()=>{const v=VB(),T=TN(0x8af0c4);hSkl(4,(x,y,z,c)=>v.s(x,y-4,z,c===hBNK?0x0d2b22:c),T);return vgeo(v,1/10,.03)},()=>unlit(),20],
  nsoul:[()=>{const v=VB();for(let z=-9;z<=3;z++){const r=z>1?1.5:z>-3?2.2:2.2+(z+3)*.32,o=Math.round(Math.sin(z*.8)*(z<-2?.9:0));for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)if(Math.hypot(x+.5,y+.5)<=r)v.s(x+o,y,z,z>0?0xc8ffe8:z>-4?0x5ce0ac:z>-7?0x2a9a78:0x14584a)}for(const x of[-2,1])v.b(x,0,1,1,1,3,0x06120e);return vgeo(v,1/14,0)},()=>fxAdd({vertexColors:true}),20]
//@fn
 // ---- некромант ----
 const NSG=0x5cf5b8,NSD=0x2f8f7a,NSW=0xd8ffee,NBC=0xe8dfc8,NSM=[0x12302c,0x1f4f46,NSD];
 // земля трескается, из неё лезут костяные руки, с ними летит грунт. L: [x, z, размер, задержка]
 function handsFx(L,dur){const Q=L.map(q=>({x:q[0],z:q[1],s:q[2],t:q[3]||0,a:rnd(0,6.28),r:rnd(-.22,.22),p:rnd(0,6)}));
  props('nhand',Q.length,dur,(o,i,k,t)=>{const q=Q[i],g=up1(t-q.t,.2),e=k>.72?1-ease((k-.72)/.28):1,w=Math.sin(t*9+q.p);o.position.set(q.x,GH(q.x,q.z)-1.15*q.s*(1-g*e)-.08,q.z);o.rotation.set(q.r+w*.12,q.a+Math.sin(t*3+q.p)*.4,w*.1);o.scale.setScalar(q.s*(t<q.t?.001:1))});
  for(const q of Q)later(q.t,()=>{const v=new V3(q.x,GH(q.x,q.z)+.1,q.z);burst(lvl,v,gCol(),4,1.8,4.2,.15,.6,13);puff(lvl,v,NSD,.4,1.5,.4,.6)})}
 // души врагов летят в грудь героя A
 function soulsFx(L,A){const Q=L.slice(0,14).map((e,i)=>({x:e.pos.x,z:e.pos.z,y:GH(e.pos.x,e.pos.z)+(e===boss?2:.9),t:i*.035,s:rnd(-1,1),h:rnd(.9,1.7)}));if(!Q.length)return;const T0=.52,v=new V3(),w=new V3(),at=(q,g,o)=>{const x=A.pos.x,z=A.pos.z,dx=x-q.x,dz=z-q.z,b=Math.sin(g*PI);return o.set(q.x+dx*g-dz*.22*q.s*b,lerp(q.y,gyOf(A)+1.1,g)+b*q.h,q.z+dz*g+dx*.22*q.s*b)};
  props('nsoul',Q.length,T0+Q.length*.035+.05,(o,i,k,t)=>{const q=Q[i],g=Math.max(0,Math.min(1,(t-q.t)/T0)),e=g*g*.6+g*.4;at(q,e,v);at(q,Math.min(1,e+.04),w);o.position.copy(v);const dx=w.x-v.x,dy=w.y-v.y,dz=w.z-v.z;o.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)||.001),Math.atan2(dx,dz),0);o.scale.setScalar(g<=0||g>=1?.001:(1.15-.55*g)*Math.min(1,g*8));if(g>0&&g<1&&Math.random()<.35)burst(lvl,v,pick([NSG,NSW]),1,.2,.4,.07,.4,-.3)});
  Q.forEach(q=>later(q.t+T0,()=>{puff(lvl,new V3(A.pos.x,gyOf(A)+1.1,A.pos.z),NSG,.3,1.2,.2)}))}
 // призрачный череп: падает сверху и уходит в землю посреди круга
 function skullFx(c,T0,hold,s){const y=GH(c.x,c.z);return props('nskull',1,T0+hold,(o,i,k,t)=>{const a=Math.min(1,t/T0),b=Math.max(0,(t-T0)/hold);o.position.set(c.x,y+(b?lerp(.55*s,-.75*s,b*b):lerp(4.8,.55*s,a*a)),c.z);o.rotation.set(-.9+.1*a+b*.35,(1-a)*1.6,0);const q=b?1+.16*Math.sin(Math.min(1,b*3)*PI):1;o.scale.set(s*(.45+.55*a)*q,s*(.45+.55*a)/q,s*(.45+.55*a)*q)})}
 // знак смерти: маленький череп висит над каждым помеченным. Всех рисует одна пачка, пока есть хоть один
 let MKP=null;const MKL=[],mkLive=e=>AN?!e.dead&&e.mkN>T&&(e.q.vuln>0||e.mkN>T+5.4):(e.mkV||0)>TT;
 function marksOn(){if(MKP&&fx.includes(MKP))return;MKL.length=0;const E=MKP=props('nskull',20,1e6,(o,i,k,t)=>{
   if(!i){MKL.length=0;for(const e of AN?AN.F:foes)if(mkLive(e)||e.mkG>.04){MKL.push(e);if(MKL.length>18)break}if(!AN&&boss&&!boss.dead&&(mkLive(boss)||boss.mkG>.04))MKL.push(boss);if(!MKL.length&&t>.2&&E)E.t=1e6}
   const q=MKL[i];if(!q){o.scale.setScalar(.001);return}const B0=q===boss,on=mkLive(q),left=AN?q.mkN-T:(q.mkV||0)-TT,h=AN?3.15+(q.A.y||0):B0?4.6:(q.D?(q.D.h||1.6)*(q.sc||1):1.7)+.5;q.mkG=(q.mkG||0)+((on?1:0)-(q.mkG||0))*.16;o.position.set(q.pos.x,GH(q.pos.x,q.pos.z)+h+Math.sin(TT*2.6+i)*.07+(q.D&&q.D.fly?.4:0),q.pos.z);o.rotation.set(-.82,Math.sin(TT*1.5+i)*.35,0);o.scale.setScalar(Math.max(.001,(B0?1:.5)*q.mkG*(left<1.5?.8+.2*Math.sin(TT*14):1)))})}
 // кто стоит в круге метки
 function markAt(c,R0){const L=[];for(const e of foes)if(e.hp>0&&!(e.D&&e.D.tot)&&Math.hypot(e.pos.x-c.x,e.pos.z-c.z)<=R0+.3)L.push(e);if(boss&&!boss.dead&&boss.hp>0&&Math.hypot(boss.pos.x-c.x,boss.pos.z-c.z)<=R0+1.4)L.push(boss);return L}
 function markSee(L,t){for(const e of L){e.mkV=Math.max(e.mkV||0,TT+t);const y=GH(e.pos.x,e.pos.z),b=e===boss;puff(lvl,new V3(e.pos.x,y+(b?2.6:1),e.pos.z),NSG,.4,b?3:1.7,.35);burst(lvl,new V3(e.pos.x,y+(b?2:1),e.pos.z),pick([NSG,NSD]),7,1.2,1.8,.1,.7,-.6)}if(L.length)marksOn();return L}
//@skf
,
 necro:[
  // костяное копьё: души стекаются в ладонь, толчок выбрасывает осколки
  (A,c,h)=>{charge(A,[NSG,NSW],12,h);later(h,()=>{const p=off3(A,0,1.15,.85);star(lvl,p,NSW,2,.15);puff(lvl,p,NSG,.4,1.8,.22);burst(lvl,p,NBC,7,2.4,2.6,.12,.5,10);sparks(lvl,p,[NSG,0xffffff],9,{d:{x:sinA(A),y:.05,z:cosA(A)},cone:.4,sp:11,life:.26});lance(A,{r:2.6,c:NSG,b:1,w:.8,d:.22});lightHit(NSG,.9,.18)})},
  // скелет встаёт: круг черепов, рука из-под земли, столб душ
  (A,c,h)=>{runeAt(c,1.5,h+.8,NSG,0xd8d0b8,'necro',.95);later(h*.35,()=>handsFx([[c.x+.35,c.z+.2,.95,0],[c.x-.4,c.z-.1,.8,.08]],.95));later(h,()=>{pillar({pos:c},.7,2.7,NSG,.55,.6);wave(c,2,NSG,.45);stain(c,1.3,0x1c4a40,1.6);orbit(lvl,{pos:c,y:0,gh:GH(c.x,c.z)},[NSG,NSW],12,{k:2,r0:.9,r1:.3,w:6,y0:.1,y1:2.2,life:.7,s:.22});lightHit(NSG,1.1,.3)})},
  // метка: череп падает на круг, по земле идёт тёмная волна
  (A,c,h)=>{const R0=3.2*SKZ,T={pos:c,y:0,gh:GH(c.x,c.z)};runeAt(c,R0,h+1,NSG,0xb8f0d8,'necro');orbit(lvl,T,[NSG,NSD],18,{k:2,r0:R0,r1:.5,w:3.4,y0:.2,y1:1.4,life:h+.1,s:.2});skullFx(c,h,.7,1.5*Math.sqrt(SKZ));
   later(h,()=>{wave(c,R0*1.05,NSG,.5);later(.1,()=>wave(c,R0*.85,NSD,.6));stain(c,R0*.9,0x143a32,1.5,0,0,.6);for(let i=0;i<7;i++){const a=i/7*PI*2;puff(lvl,new V3(c.x+Math.cos(a)*R0*.6,GH(c.x,c.z)+.4,c.z+Math.sin(a)*R0*.6),pick(NSM),.7,2.4,rnd(.5,.8),.7)}lightHit(NSG,1.1,.3)})},
  // жатва: коса идёт кругом, души срезанных летят к герою
  (A,c,h)=>{const Z=SKZ;ghost(A,NSG,.35,.35);later(h*.45,()=>{swipe(A,{a0:-2.4,a1:3.9,r:3.5*Z,w:1.9*Z,full:1,y:.7,c:NSG,d:.4});swipe(A,{a0:-2.1,a1:4.1,r:2.7*Z,w:1.1*Z,full:1,y:.85,c:0xbfffe4,d:.44,o:.75})});
   later(h,()=>{const p=A.pos.clone();wave(p,3.7*Z,NSG,.45);stain(p,3.2*Z,0x1f6a58,1.1,'scorch',1,.45);ringBurst(lvl,off3(A,0,.1,0),dustC,16,.8,5,1.2,.14,.5,4);orbit(lvl,{pos:p,y:A.y,gh:A.gh},[NSG,NSW,NSD],22,{k:0,fl:1,r0:1.4,r1:3.6*Z,w:5,y0:.3,y1:1.2,life:.55,s:.2});const ow=AN&&AN.F.find(e=>e.A===A),L=ow?anEn(ow).filter(e=>e.pos.distanceTo(p)<=3.4*Z):inR(p,3.4*Z);if(!AN&&boss&&!boss.dead&&boss.pos.distanceTo(p)<3.4*Z+1.2)L.push(boss);soulsFx(L,A);lightHit(NSG,1.3,.3)})},
  // армия: зал дрожит, руки лезут из земли кольцом, черепа взлетают вихрем
  (A,c,h)=>{const p=A.pos.clone();charge(A,[NSG,NSW],20,h);runeAt(p,4.3,h+1.3,NSG,0xd8d0b8,'necro');smoke(p,NSM,8,2.4,.8);
   later(h,()=>{slamFx(p,3.2,NSG,1.1);wave(p,5.2,NSG,.6);later(.13,()=>wave(p,4.5,NSD,.7));pillar({pos:p},1.6,5.6,NSG,.85,.65);const L=[];for(let i=0;i<14;i++){const a=i*2.4+rnd(-.2,.2),r=1.3+Math.sqrt(i/14)*2.9,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(!blocked(x,z))L.push([x,z,rnd(.75,1.15),r*.05])}handsFx(L,1.5);
    props('nskull',7,1.5,(o,i,k,t)=>{const a=i/7*PI*2+t*3.2,r=1.1+k*2.6,g=Math.min(1,t*6)*Math.min(1,(1-k)*2.5);o.position.set(p.x+Math.cos(a)*r,gyOf(A)+.4+k*3.6+Math.sin(t*5+i)*.12,p.z+Math.sin(a)*r);o.rotation.set(-.75,Math.sin(t*4+i)*.45,Math.sin(t*6+i*2)*.15);o.scale.setScalar(.72*g+.001)});
    for(let i=0;i<6;i++){const a=i/6*PI*2;puff(lvl,new V3(p.x+Math.cos(a)*2,gyOf(A)+.4,p.z+Math.sin(a)*2),pick(NSM),1,3,rnd(.6,.9),1)}lightHit(NSG,2,.5);shake=Math.max(shake,A===P?.6:.25)})}]
//@proj
 if(kind==='bone'){ori=1;const v=VB(),T=TN(0xe4dabf);for(let z=-13;z<=11;z++){const t=z>5?Math.max(.6,(12-z)*.42):z%5===0?1.9:1.35;for(let x=-2;x<=1;x++)for(let y=-2;y<=1;y++)if(Math.hypot(x+.5,y+.5)<=t)v.s(x,y,z,z>8?0xffffff:z>5?T.h:(z+20)%5===0?T.h:(x+y+z)&1?T.b:T.s)}for(const[z,s]of[[-10,1],[-5,-1],[0,1]]){v.b(s>0?2:-3,-1,z,1,1,2,T.l).b(s>0?3:-4,-1,z-2,1,1,2,T.b).b(-1,s>0?2:-3,z+2,1,1,2,T.l).b(-1,s>0?3:-4,z,1,1,2,T.b)}g.add(vprop(v,1/14));
  const o=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,1.9),addM(NSG));o.material.opacity=.34;g.add(o);const q=new THREE.Mesh(new THREE.OctahedronGeometry(.2,0),addM(0x9affd8));q.scale.z=2.2;q.position.z=.8;g.add(q);tail(g,NSG,3);g.userData.ori=ori;g.userData.kind=kind;return g}
 if(kind==='reap'){ori=1;const v=VB();for(let i=-34;i<=34;i++){const a=i/34*1.32,w=Math.round(2.6*Math.cos(a)+.2);for(let k=0;k<=w;k++){const r=8-k*.9,x=Math.round(Math.sin(a)*r),z=Math.round(Math.cos(a)*r*.82)-4;v.s(x,0,z,k===0?0xe8fff6:k<w?0x7affd0:0x2fb890)}}const m=vprop(v,size/2.05,G(0x8affd4,1.7));m.rotation.z=.22;g.add(m);const o=new THREE.Mesh(new THREE.OctahedronGeometry(size*1.5,0),addM(col));o.material.opacity=.55;o.scale.set(2.1,.5,1);o.position.z=.1;g.add(o);tail(g,NSG,size>.2?2.3:1.5);g.userData.ori=ori;g.userData.kind=kind;return g}
//@fly
else if(K==='bone'){burst(lvl,pp,pick([NSG,NSW,NSD]),1,.4,.3,.08,.45,-.2);if(Math.random()<.35)puff(lvl,pp,NSD,.3,.9,.3,.2)}else if(K==='reap'){if(Math.random()<.7)burst(lvl,pp,pick([NSG,NSW]),1,.3,.3,.07,.35,-.3)}
//@imp
else if(K==='bone'){burst(lvl,p,NBC,10,3,3.6,.14,.7,12);puff(lvl,p,NSD,.6,2,.4,.4);wave(p,1.5,NSG,.3)}else if(K==='reap'){burst(lvl,p,pick(cs),6,1.6,2.2,.1,.6,-.8);puff(lvl,p,NSD,.4,1.5,.4,.5)}
//@snd
,
 necro:[
  // кость свистит и входит с хрустом
  h=>{tone(196,'sine',.06,.26,.12,392);wh(0,500,3000,h+.1,.5,2);bits(h-.02,.14,6,1400,2600,.5,6);noise('bandpass',1900,4,.001,.06,.7,null,h);tone(330,'triangle',.003,.22,.16,165,h);bump(h,.45)},
  // земля расступается, кости собираются
  h=>{quake(h*.45,.6);rise(0,98,196,h+.1,.14,'triangle');bits(h*.5,.6,12,1300,2600,.42,7);chord(h,[196,233,294],.05,.8,.08);noise('bandpass',520,2,.2,.5,.2,1500,h*.6)},
  // шёпот и два падающих тона
  h=>{tone(622,'sine',.05,.6,.1,311,h*.3);tone(659,'triangle',.05,.6,.05,330,h*.3);noise('bandpass',1400,3,.3,.7,.25,500,h*.4);bump(h,.55);chord(h,[233,277,349],.02,.8,.06,'triangle')},
  // свист косы по кругу и стон душ
  h=>{wh(0,240,2600,h+.1,.7,1.5);slice(h,.9);wh(h+.06,2400,500,.5,.3,1.6);chord(h+.05,[440,523,659],.05,.8,.07);noise('bandpass',700,2,.1,.7,.2,2400,h);bump(h,.7)},
  // удар в землю, рокот и хруст сотни костей
  h=>{rise(0,73,147,h,.2,'triangle');boom(h,1);quake(h,1);bits(h+.05,.9,16,1200,2600,.38,7);chord(h,[98,147,196,233],.04,1.3,.08,'triangle');noise('bandpass',380,1.4,.2,.9,.25,1200,h)}]
