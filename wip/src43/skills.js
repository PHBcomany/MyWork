 // ===== Умения: у каждого своя поза и свой эффект =====
 // поза, её длительность и миг, когда умение срабатывает, в секундах
 const SKD={
  warrior:[['kCleave',.5,.18],['kCharge',.46,.2],['kWhirl',.8,.25],['kSunder',.62,.26],['kRage',.95,.3]],
  paladin:[['kHammer',.6,.25],['kDawn',.8,.18],['kConsec',.7,.25],['kJudge',.42,.13],['kSunsh',1.05,.34]],
  mage:[['st1',.32,.13],['kFrost',.66,.25],['kBlink',.34,0],['kMeteor',1,.58],['kChain',.46,.15]],
  priest:[['st1',.32,.13],['kHeal',.75,.2],['kFrost',.66,.25],['kRenew',.95,.3],['kSunbeam',.8,.22]],
  hunter:[['bow3',.46,.28],['kVolley',.66,.24],['kLeap',.5,0],['kTrap',.76,.42],['bow1',.46,.26]],
  bard:[['kPower',.85,.3],['kStone',.85,.32],['kWind',.85,.1],['kBreak',.7,.26],['kSleep',1,.3]],
  rogue:[['cross',.42,.18],['dspin',.56,.2],['kShadow',.4,.16],['kThrow',.36,.12],['kVenom',.66,.28]],
  druid:[['kPlant',.66,.21],['kWhip',.54,.18],['kTree',.95,.4],['kThorn',.62,.22],['kWrath',1.05,.46]]};
 // ---- предметы эффектов: сколько бы их ни вылетело, это один вызов рисования на пачку ----
 const FPL={},_o3=new THREE.Object3D(),_cw=new THREE.Color();let FXR=null;_o3.rotation.order='YXZ';
 const unlit=o=>new THREE.MeshBasicMaterial(Object.assign({vertexColors:true},o||{})),sp3=(R,f)=>{const v=VB();for(let x=-R;x<=R;x++)for(let y=-R;y<=R;y++)for(let z=-R;z<=R;z++){const c=f(x,y,z,Math.hypot(x,y,z));if(c!=null)v.s(x,y,z,c)}return v};
 const coneGeo=(n,r,k0,k1)=>{const p=[],c=[];for(let i=0;i<n;i++){const a=i/n*PI*2,b=(i+1)/n*PI*2;for(const[u,y]of[[a,0],[b,0],[b,1],[a,0],[b,1],[a,1]]){p.push(Math.cos(u)*r,y,Math.sin(u)*r);const v=y?k1:k0;c.push(v,v,v)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g};
 // вид: [сетка, материал, сколько штук в пачке, тень]
 const PRD={
  ice:[()=>{const v=VB();for(let y=0;y<14;y++){const r=y<3?1.6+y*.3:2.5*(1-(y-3)/11)+.2;for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)if(Math.abs(x)+Math.abs(z)<=r)v.s(x,y,z,[0xdff6ff,0xa8e4ff,0x7accf4,0xf6feff][(x*7+y*3+z*5)&3])}return vgeo(v,1/9)},()=>VM({roughness:.25,emissive:0x2a78b8,emissiveIntensity:.55}),44,1],
  rock:[()=>{const v=VB();for(let y=0;y<11;y++){const r=3.4*(1-y/11)+.3;for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const n=((x*5+y*11+z*7)&7)/7;if(Math.hypot(x+y*.16,z)<=r-n*.7)v.s(x,y,z,y<2&&n>.4?0xff9a3a:[0x7a6a5e,0x92806f,0x655850,0xa8947e][(x*3+y*5+z)&3])}}return vgeo(v,1/10)},()=>VMS,14,1],
  meteor:[()=>vgeo(sp3(6,(x,y,z,d)=>{const n=Math.sin(x*1.7+y*.6)+Math.sin(y*1.9+z)+Math.sin(z*1.6-x*.7);if(d>5.6+n*.35)return null;const a=Math.abs(n);return a<.35?0xffe070:a<.7?0xff8a2a:a<1?0xd8421a:[0x3a2824,0x4a332c,0x2c1f1e][(x+y*3+z*5)&1]}),1/9),()=>unlit(),4],
  shield:[()=>{const v=VB(),W=[3,4,4,4,4,4,3,2,1];W.forEach((w,i)=>{for(let x=-w;x<w;x++){const e=i===0||x===-w||x===w-1||i===8;v.s(x,8-i,0,e?0xc8902c:(x+i)&1?0x4a2e0a:0x583810)}});v.b(-1,4,1,2,2,1,0xffe0a0).b(-2,3,0,4,4,1,0x8a5a1a);return vgeo(v,1/9,0).translate(0,-.5,0)},()=>fxAdd({vertexColors:true,opacity:.95}),16],
  slab:[()=>{const v=VB();v.b(-3,0,-1,6,9,2,(x,y,z)=>[0x8a8c94,0x9a9ca4,0x787a84,0xa6a8b0][(x*3+y*5+z*7)&3]);for(const[x,y]of[[-3,8],[2,0],[2,8],[-3,0],[1,8]])for(const z of[-1,0])v.s(x,y,z,null);v.b(-1,3,1,2,3,1,0x6ab0ff);return vgeo(v,1/11).translate(0,-.4,0)},()=>VMS,16,1],
  arrow:[()=>vgeo(VB().b(0,0,-7,1,1,11,0x8a6a42).b(-1,0,4,3,1,1,0xd8dee8).s(0,0,5,0xf4f8ff).b(-1,0,-7,1,1,2,0xe8e0d0).b(1,0,-7,1,1,2,0xe8e0d0).b(0,1,-7,1,1,2,0xc03a2a),1/13),()=>VMS,36],
  knife:[()=>vgeo(VB().b(0,0,-4,1,1,3,0x3a2a30).s(0,0,-1,0xb8903a).b(0,0,0,1,1,4,0xe4e8f0).s(0,0,4,0xffffff).b(0,-1,0,1,1,3,0xa8aeba),1/12),()=>VMS,32],
  ham:[()=>{const v=VB();v.b(-1,0,-1,2,13,2,0x4a2c08).b(-5,13,-3,10,6,6,(x,y,z)=>{const e=(x<1||x>8)+(y<1||y>4)+(z<1||z>4);return e>1?0xe0a040:x<2||x>7?0x9a6418:0x5a380c}).b(-1,15,3,2,2,1,0xffe8b0);return vgeo(v,1/8,0)},()=>fxAdd({vertexColors:true,side:THREE.FrontSide}),2],
  jaw:[()=>{const v=VB();for(let i=0;i<=16;i++){const a=i/16*PI,x=Math.round(Math.cos(a)*7),z=Math.round(Math.sin(a)*7);v.b(x,0,z,1,2,1,0x8a8f9a);if(i%2===0)v.b(x,2,z,1,2,1,0xe0e6f0)}return vgeo(v,1/13)},()=>VMS,8,1],
  chev:[()=>vgeo(VB().b(-4,0,0,2,2,1,0xffffff).b(-3,1,0,2,2,1,0xffffff).b(-2,2,0,2,2,1,0xffffff).b(-1,3,0,2,2,1,0xffffff).b(0,2,0,2,2,1,0xffffff).b(1,1,0,2,2,1,0xffffff).b(2,0,0,2,2,1,0xffffff),1/14,0),()=>fxAdd(),40],
  blade:[()=>coneGeo(6,.14,1,0),()=>fxAdd({vertexColors:true}),40],
  vine:[()=>vgeo(VB().b(-1,-1,-3,2,2,6,(x,y,z)=>z%3?0x5aa03a:0x3e7a2a).b(1,0,-1,2,1,2,0x8ad84a).s(-2,1,1,0x7ac43a).s(0,1,2,0xd8c890),1/9),()=>VMS,44,1],
  thorn:[()=>{const v=VB(),arc=(ax,c0,c1,W,H,o)=>{for(let t=-W;t<=W;t++){const y=Math.round(Math.cos(t/W*PI/2)*H),y2=Math.round(Math.cos((Math.min(W,Math.abs(t)+1))/W*PI/2)*H),pt=(d,yy,c,q)=>ax?v.s(o+(q||0),yy,d,c):v.s(d,yy,o+(q||0),c);for(let yy=Math.min(y,y2);yy<=y;yy++){pt(t,yy,yy===y?c1:c0);if(Math.abs(t)>W*.55)pt(t,yy,c0,1)}if(t%3===0&&Math.abs(t)<W)pt(t,y+1,0xe8d8a8);if(t%4===2)pt(t,Math.max(1,y-1),0xe8d8a8,-1)}};arc(0,0x2f5524,0x4f8434,6,7,0);arc(1,0x274a20,0x427430,5,5,-2);v.b(-1,8,-1,2,2,2,(x,y)=>y?0xe8604a:0xb43a34).b(2,7,0,2,1,1,0x8acc4a).b(-4,6,0,2,1,1,0x8acc4a);return vgeo(v,1/10,.03)},()=>VMS,34,1],
  root0:[()=>rootGeo(0),()=>VMS,28,1],root1:[()=>rootGeo(3),()=>VMS,28,1]};
 const fxRoot=()=>{if(!FXR){FXR=new THREE.Group();sc.add(FXR)}return FXR};
 function propNew(key){const D=PRD[key],L=FPL[key]||(FPL[key]=[]);if(L.length>3)return null;const m=new THREE.InstancedMesh(L[0]?L[0].geometry:D[0](),L[0]?L[0].material:D[1](),D[2]);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(D[2]*3).fill(1),3);m.frustumCulled=false;m.castShadow=!!D[3];m.receiveShadow=!!D[3];m.visible=false;m.userData.keep=1;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(!D[3])m.renderOrder=4;L.push(m);fxRoot().add(m);return m}
 // f(предмет, номер, доля времени, секунды) ставит каждый предмет на этот кадр
 function props(key,n,dur,f,end,col){let m=(FPL[key]||[]).find(q=>!q.visible);if(!m&&!(m=propNew(key)))return null;n=m.count=Math.min(n,PRD[key][2]);m.visible=true;const C=m.instanceColor.array;_cw.setHex(col==null?0xffffff:col);for(let i=0;i<n;i++)_cw.toArray(C,i*3);m.instanceColor.needsUpdate=true;
  const e={m,t:0,d:dur,f:(q,k)=>{for(let i=0;i<n;i++){_o3.position.set(0,0,0);_o3.rotation.set(0,0,0);_o3.scale.set(1,1,1);f(_o3,i,k,k*dur);_o3.updateMatrix();q.setMatrixAt(i,_o3.matrix)}q.instanceMatrix.needsUpdate=true},e:()=>{m.visible=false;if(end)end()}};fx.push(e);return e}
 const up1=(t,a)=>ease(Math.max(0,Math.min(1,t/a))),sinA=A=>Math.sin(A.face),cosA=A=>Math.cos(A.face),off3=(A,x,y,z)=>new V3(A.pos.x+cosA(A)*x+sinA(A)*z,gyOf(A)+y,A.pos.z-sinA(A)*x+cosA(A)*z);
 // столб света: внизу ярко, кверху гаснет
 let PLG=null;function pillar(A,R,H,col,dur,o){const m=new THREE.Mesh(PLG||(PLG=coneGeo(14,1,1,0)),fxAdd({vertexColors:true,color:col})),p=A.pos;m.userData.keep=1;addFx(m,dur,(q,k)=>{const w=k<.2?ease(k/.2):1-(k-.2)/.8*.75;q.position.set(p.x,(A.y!=null?gyOf(A):GH(p.x,p.z))+.04,p.z);q.scale.set(R*w,H*Math.min(1,k*6),R*w);q.rotation.y=k*2;q.material.opacity=(o||.55)*(1-k*k)})}
 // круг рун на земле
 function runeAt(at,R0,dur,c1,c2,cls,op){const T=runeTex(cls),g=new THREE.Group(),a=flat(T[0],c1),b=flat(T[1],c2);g.add(a,b);b.position.y=.015;lvl.add(g);fx.push({m:g,t:0,d:dur,f:(o,k)=>{o.position.set(at.x,GH(at.x,at.z)+.07,at.z);a.scale.setScalar(R0*ease(Math.min(1,k/.2))+.01);b.scale.setScalar(R0*ease(Math.max(0,Math.min(1,(k-.06)/.22)))+.01);a.rotation.y=k*dur*1.3;b.rotation.y=-k*dur*2;const q=(op||1)*(k>.6?1-(k-.6)/.4:1);a.material.opacity=q;b.material.opacity=q*.9}})}
 // светлый круг поднимается вдоль тела
 function halo(A,R,col,dur,y0,y1){const m=flat(fxT('ring'),col);addFx(m,dur,(q,k)=>{q.position.set(A.pos.x,gyOf(A)+y0+(y1-y0)*ease(k),A.pos.z);q.scale.setScalar(R*(1-k*.35));q.material.opacity=.9*Math.sin(Math.min(1,k*1.05)*PI)})}
 // пятно на земле: копоть, яд, иней
 function stain(p,R,col,dur,tex,add,op){const m=flat(fxT(tex||'scorch'),col,add?1:0),x=p.x,z=p.z,y=GH(x,z)+.045,a=rnd(0,6);m.rotation.y=a;addFx(m,dur,(q,k)=>{q.position.set(x,y,z);q.scale.setScalar(R*Math.min(1,.4+k*dur*7));q.material.opacity=(op||(add?.7:.85))*(k>.55?(1-k)/.45:1)})}
 // отпечаток героя: остаётся на месте рывка и тает
 function ghost(A,col,dur,op){if(GFXT==='low'||!A.h)return;const mat=fxAdd({color:col,opacity:op||.5,depthWrite:false,side:THREE.FrontSide}),g=new THREE.Group();A.h.updateMatrixWorld(true);A.h.traverse(m=>{if(!m.isMesh||!m.visible||m.isInstancedMesh||m.material.premultipliedAlpha||m.material.blending===THREE.AdditiveBlending)return;let q=m;while(q&&q!==A.h){if(!q.visible)return;q=q.parent}const c=new THREE.Mesh(m.geometry,mat);c.matrixAutoUpdate=false;c.matrix.copy(m.matrixWorld);c.userData.keep=1;g.add(c)});g.userData._cr=1e9;lvl.add(g);fx.push({m:g,t:0,d:dur||.35,f:(o,k)=>{mat.opacity=(op||.5)*(1-k)*(1-k)}})}
 const smoke=(p,cs,n,r,y)=>{for(let i=0;i<n;i++)puff(lvl,new V3(p.x+rnd(-r,r),GH(p.x,p.z)+rnd(.15,y||1.5),p.z+rnd(-r,r)),pick(cs),.35,rnd(.9,1.6),rnd(.3,.55),rnd(.3,1.2))};
 const leaves=[0x6ac03a,0x8ad84a,0x4a8a2a,0xb0e85a],dustC=0x9a8c78;
 // ветер бьёт в лицо, пока герой мчится
 function rush(A,T,cs){for(let t=0;t<T;t+=.028)later(t,()=>{const p=off3(A,rnd(-.5,.5),rnd(.25,1.6),rnd(-.2,.5));sparks(lvl,p,cs,2,{d:{x:-sinA(A),y:.02,z:-cosA(A)},cone:.12,sp:11,len:.085,life:.26,gr:0});if(Math.random()<.6)burst(lvl,off3(A,rnd(-.3,.3),.08,-.2),dustC,1,1,1.2,.13,.4,4)})}
 // полумесяц летит вперёд от взмаха
 function crescent(A,o){const f=A.face,p=A.pos.clone(),y=gyOf(A)+(o.y||.85);let m=SWL.find(q=>!q.visible);if(!m){if(SWL.length>11)return;m=swNew();SWL.push(m);sc.add(m)}const U=m.material.uniforms;U.uS.value.set(o.r,o.r*.34,-1.15,1.15);U.uF.value=0;U.uC.value.setHex(o.c);U.uK.value.setHex(0xffffff);U.uN.value=22;U.uA.value=1;U.uT.value=1;U.uV.value=1;m.rotation.set(0,f,o.roll||0,'YXZ');m.visible=true;fx.push({m,t:0,d:o.d||.34,f:(q,k)=>{const L=o.sp*o.d*(1-(1-k)*(1-k))-o.r*.45;q.position.set(p.x+Math.sin(f)*L,y,p.z+Math.cos(f)*L);U.uV.value=1-k*k},e:()=>{m.visible=false}})}
 // камни встают из трещины
 function fissure(A,col,n,L0){const f=A.face,p=A.pos.clone(),s=Math.sin(f),c=Math.cos(f),R=[];for(let i=0;i<n;i++){const d=1.3+i*L0/n,w=(i%2?1:-1)*rnd(.12,.42);R.push({x:p.x+s*d+c*w,z:p.z+c*d-s*w,a:rnd(0,6),t:rnd(-.4,.4),k:rnd(1.15,1.7)*(1+i/n*.3),t0:i*.026})}
  props('rock',n,1.15,(o,i,k,t)=>{const r=R[i],g=up1(t-r.t0,.09),q=k>.72?1-(k-.72)/.28:1;o.position.set(r.x,GH(r.x,r.z)-.12-(1-q)*.7,r.z);o.rotation.set(r.t*.5,r.a,r.t*.6);o.scale.set(r.k,r.k*g*1.1+.001,r.k)});
  R.forEach(r=>later(r.t0,()=>{const v=new V3(r.x,GH(r.x,r.z)+.15,r.z);burst(lvl,v,gCol(),3,2.2,4.5,.15,.6,14);sparks(lvl,v,[col,0xffe0a0],2,{sp:6,up:4,life:.35})}))}
 // шипы и столбики кольцами
 function rings(key,at,L,dur,o){const Q=[];o=o||{};for(const[r,n,t0,s]of L){const a0=rnd(0,6);for(let i=0;i<n;i++){const a=a0+(i+rnd(-.25,.25))/n*PI*2,q=r*rnd(.92,1.08);Q.push({a,r:q,t0:t0+rnd(0,.03),s:s*rnd(.8,1.2),x:at.x+Math.sin(a)*q,z:at.z+Math.cos(a)*q,sp:rnd(0,6)})}}
  props(key,Q.length,dur,(p,i,k,t)=>{const q=Q[i],g=up1(t-q.t0,o.in||.08),e=k>(o.hold||.7)?1-(k-(o.hold||.7))/(1-(o.hold||.7)):1,m=o.mv?q.r*(o.mv+(1-o.mv)*ease(k)):q.r,x=o.mv?at.x+Math.sin(q.a)*m:q.x,z=o.mv?at.z+Math.cos(q.a)*m:q.z;p.position.set(x,GH(x,z)-(o.sink?(1-e)*.6:.05),z);p.rotation.set(o.tilt||0,q.a,0);p.scale.set(q.s*(o.thin?e:1),q.s*(o.h||1)*g*(o.sink?1:e)+.001,q.s*(o.thin?e:1))},null,o.col)}
 // купол из щитов вокруг героя
 function dome(A,n,dur,col,R){props('shield',n,dur,(p,i,k,t)=>{const a=i/n*PI*2+t*2.6,g=up1(t,.18),e=k>.75?(k-.75)/.25:0,r=(R||1.15)*(1.7-.7*g)+e*1.4,x=A.pos.x+Math.sin(a)*r,z=A.pos.z+Math.cos(a)*r;p.position.set(x,gyOf(A)+.95+e*.5,z);p.rotation.set(-.12,a,0);p.scale.setScalar((g*(1-e)+.001)*1.15)},null,col)}
 // снаряды веером во все стороны: стрелы втыкаются в пол, кинжалы гаснут на лету
 function fan(A,key,n,R,o){const p=A.pos.clone(),y0=gyOf(A)+1,Q=[];for(let i=0;i<n;i++)Q.push({a:i/n*PI*2+rnd(-.08,.08),r:R*rnd(.86,1.1),t:rnd(0,.05)});props(key,n,o.d,(q,i,k,t)=>{const s=Q[i],g=Math.max(0,Math.min(1,(t-s.t)/o.fly)),r=.45+(s.r-.45)*(o.stick?g:1-(1-g)*(1-g)),x=p.x+Math.sin(s.a)*r,z=p.z+Math.cos(s.a)*r,y=o.stick?y0*(1-g*g)+.12+GH(x,z)*g:y0-.15;q.position.set(x,y,z);q.rotation.set(o.stick?.15+g*.75:0,s.a,o.spin?t*o.spin:0);const e=k>.7?1-(k-.7)/.3:1;q.scale.setScalar((o.s||1)*(t<s.t?.001:e+.001))})}
 // значки-галочки: вверх это усиление, вниз ослабление
 function marks(L,col,down,dur){if(!L.length)return;const n=Math.min(L.length*3,40);props('chev',n,dur||.9,(p,i,k)=>{const e=L[i/3|0],j=i%3,x=(e.pos||e).x,z=(e.pos||e).z,h=e.D?(e.D.h||1.6)+.7:e===boss?4.2:2.3,q=Math.max(0,Math.min(1,k*1.5-j*.16)),v=Math.sin(q*PI);p.position.set(x,GH(x,z)+h+(down?.9-q*1.3:-1.2+q*1.6)-j*.02,z+.1);p.rotation.set(-.5,0,down?PI:0);p.scale.setScalar(v*(e===boss?1.7:1)+.001)},null,col)}
 // луч: раструб света с белой сердцевиной
 let BMG=null;function beamFx(a,b){const d=b.clone().sub(a),L=d.length();if(!(L>.1))return;d.normalize();if(!BMG){BMG=coneGeo(8,1,1,1);BMG.rotateX(PI/2)}const cs=[[0xffffff,.13],[0xffd870,.34],[0xff9a30,.75]],g=new THREE.Group();for(const[c,w]of cs){const m=new THREE.Mesh(BMG,fxAdd({color:c}));m.userData={keep:1,w};g.add(m)}g.position.copy(a);g.lookAt(b);g.userData._cr=1e9;lvl.add(g);
  fx.push({m:g,t:0,d:.55,f:(o,k)=>{const w=k<.12?k/.12:1-(k-.12)/.88,j=1+Math.sin(k*90)*.12;o.children.forEach((m,i)=>{m.scale.set(m.userData.w*w*j+.001,m.userData.w*w*j+.001,L);m.material.opacity=[1,.6,.28][i]*w})}});
  star(lvl,a,0xfff2b0,2.2,.2);puff(lvl,a,0xffc040,.8,2.6,.4);for(let i=0;i<4;i++)later(i*.05,()=>{star(lvl,b,0xfff2c0,1.8,.16);sparks(lvl,b,[0xffd870,0xffffff,0xff9a30],7,{sp:9,up:2,life:.4})});const n=Math.min(9,L/1.3|0);for(let i=1;i<=n;i++){const p=a.clone().addScaledVector(d,i*L/(n+1));later(i*.018,()=>{sparks(lvl,p,[0xfff2b0,0xffd870],3,{sp:4,up:1.5,life:.45,gr:-2});puff(lvl,p,0xffb040,.5,1.1,.35,.6)})}
  for(let i=1;i<L;i+=2.2)wave(a.clone().addScaledVector(d,i),1.1,0xffb040,.35,.5)}
 // ---- друид ----
 function rootsFx(c,R0,n){const y=GH(c.x,c.z),big=R0>5;wave(c,R0,0x9aff6a,.6);stain(c,R0*.95,0x2a4a16,1.9,0,0,big?.45:.8);slamFx(c,Math.min(R0*.6,3.4),0x8ad84a,big?1:.6);
  const m=big?16:8,Q=[{x:c.x,z:c.z,s:big?1.5:1.15,t:0,a:0,rx:0,rz:0}];for(let k=0;k<m;k++){const a=k/m*PI*2+rnd(-.2,.2),r=(big&&k%2?.52:.9)*R0*rnd(.9,1.05);Q.push({x:c.x+Math.cos(a)*r,z:c.z+Math.sin(a)*r,s:rnd(.75,1)*(big?1.2:1),t:.03+r/R0*.22,a:rnd(0,6),rx:Math.sin(a)*-.34,rz:Math.cos(a)*.34})}
  for(const j of[0,1]){const L=Q.filter((q,i)=>i%2===j);props('root'+j,L.length,2,(o,i,k,t)=>{const q=L[i],g=up1(t-q.t,.16),e=k>.84?1-(k-.84)/.16:1;o.position.set(q.x,GH(q.x,q.z)-.15,q.z);o.rotation.set(q.rx,q.a+t*.25,q.rz);o.scale.set(q.s,q.s*g*e+.001,q.s)})}
  Q.forEach(q=>later(q.t,()=>{const v=new V3(q.x,GH(q.x,q.z)+.15,q.z);burst(lvl,v,0x6a5a3a,3,1.8,3.4,.14,.6,11);burst(lvl,v,pick(leaves),2,1,2.6,.09,.8,-.4)}))}
 // корни держат всех схваченных: две пачки на всю толпу
 function rootAll(L,dur){L=L.slice(0,12);if(!L.length)return;for(const j of[0,1])props('root'+j,L.length*2,dur,(o,i,k,t)=>{const e=L[i>>1],a=(i&1)*PI+j*PI/2+.4,x=e.pos.x+Math.cos(a)*.62,z=e.pos.z+Math.sin(a)*.62,g=up1(t,.22)*(k>.86?(1-k)/.14:1)*(e.hp>0?1:0),w=1+Math.sin(t*9+i)*.04;o.position.set(x,GH(x,z)-.1,z);o.rotation.set(Math.sin(a)*.6,-a,-Math.cos(a)*.6);o.scale.set(.5*w,.58*g+.001,.5*w)});
  for(const e of L){floater(e.pos.clone().add(new V3(0,1.2,0)),'Оплетён','heal');wave(e.pos,1.1,0x9aff6a,.5)}}
 // лоза хлещет слева направо и тянет за собой хвост
 function vineWhip(A){const N=16;props('vine',N,.46,(o,i,k)=>{const sw=1.25-ease(Math.min(1,k*1.25))*2.6,q=i/(N-1),r=.55+q*4.1*Math.min(1,k*5),a=A.face+sw+q*q*(1-k)*.9,y=gyOf(A)+1.05-q*.55+Math.sin(q*7-k*10)*.14,e=k>.78?1-(k-.78)/.22:1;o.position.set(A.pos.x+Math.sin(a)*r,y,A.pos.z+Math.cos(a)*r);o.rotation.set(Math.sin(q*6-k*9)*.25,a-.55*q*(1-k),0);const s=(1.25-q*.75)*e+.001;o.scale.set(s,s,1.05*e+.001)})}
 function leafSwirl(A){orbit(lvl,A,leaves,18,{k:0,fl:1,r0:.35,r1:1.15,w:9,y0:.1,y1:2.1,life:.75,s:.17})}
 let TRG=null;function addTree(p){const o=new THREE.Group(),tm=new THREE.Mesh(TRG||(TRG=treeGeo(1)),VMS);tm.userData.keep=1;tm.castShadow=true;tm.scale.setScalar(.5);o.add(tm);const ring=flat(runeTex('druid')[0],0x9aff6a);ring.scale.setScalar(4);ring.position.y=.07;o.add(ring);
  o.position.copy(p).setY(GH(p.x,p.z));o.scale.setScalar(.01);lvl.add(o);trees.push({o,p,t:10,tm,ring});floater(p.clone().add(new V3(0,2,0)),'Древо жизни','heal');const T={pos:p};pillar(T,1,4,0x9aff6a,.9);wave(p,4.2,0x9aff6a,.6);orbit(lvl,T,leaves,30,{k:0,fl:1,r0:.3,r1:2.4,w:8,y0:.1,y1:3,life:1.1,s:.19});burst(lvl,p.clone().setY(GH(p.x,p.z)+.2),0x6a4a2a,14,2.6,5,.17,.8,13)}
 function addThorns(c0,dmg,vis){const N=22,Q=[];for(let i=0;i<N;i++){const a=i*2.4+rnd(-.2,.2),r=Math.sqrt((i+.5)/N)*3.2;Q.push({x:c0.x+Math.cos(a)*r,z:c0.z+Math.sin(a)*r,a:rnd(0,6),rx:rnd(-.18,.18),rz:rnd(-.18,.18),s:rnd(.85,1.3),t:r*.05})}
  props('thorn',N,6,(o,i,k,t)=>{const q=Q[i],g=up1(t-q.t,.14),e=t>5.6?1-(t-5.6)/.4:1,b=1+.1*Math.max(0,Math.sin(t*4*PI+i))*(t%.5<.16?1:0);o.position.set(q.x,GH(q.x,q.z)-.1,q.z);o.rotation.set(q.rx+Math.sin(t*3+i)*.04,q.a,q.rz);o.scale.set(q.s,q.s*g*e*b+.001,q.s)});
  stain(c0,3.6,0x4a7a2a,6);wave(c0,3.6,0x8ad84a,.5);const rg=flat(runeTex('druid')[0],0xc0563a);addFx(rg,6,(o,k)=>{o.position.set(c0.x,GH(c0.x,c0.z)+.07,c0.z);o.scale.setScalar(3.5*Math.min(1,k*20));o.rotation.y=k*3;o.material.opacity=.5*(k>.93?(1-k)/.07:1)});
  for(let i=0;i<7;i++)later(i*.02,()=>{const q=Q[i*3];burst(lvl,new V3(q.x,GH(q.x,q.z)+.15,q.z),pick([0x6a5a3a,...leaves]),3,1.8,3.4,.13,.6,10)});floater(c0.clone().add(new V3(0,1,0)),'Колючие заросли','');thz.push({p:c0,t:6,tick:0,dmg,vis})}
 // маг исчезает в столбе света и выходит из такого же
 function blinkFx(A,p){const T={pos:p.clone()},y=GH(p.x,p.z);pillar(T,.55,3.4,0x8a7aff,.35,.9);wave(p,1.5,0xb06aff,.3);puff(lvl,p.clone().setY(y+1),0x6ab0ff,1,2.6,.25);orbit(lvl,T,[0x8a5aff,0x6ab0ff,0xe0d0ff],16,{k:1,r0:1.3,r1:.1,w:7,y0:.2,y1:1.8,life:.32});burst(lvl,p.clone().setY(y+1),0xb08aff,10,2.6,2.6,.12,.5,2)}
 // огненный камень падает по косой и оставляет хвост
 function meteorFx(c,h){const T=.44,y=GH(c.x,c.z),a=c.clone().add(new V3(-3.4,8.6,-4.2)),b=new V3(c.x,y+.35,c.z),p=new V3();runeAt(c,3.5,h+.25,0xff7a2a,0xffb040,'mage',.8);
  const lw=flat(fxT('glow'),0xff5a1a);addFx(lw,h,(o,k)=>{o.position.set(c.x,y+.06,c.z);o.scale.setScalar(1+k*2.6);o.material.opacity=k*k*.8});
  later(h-T,()=>{let n=0;props('meteor',1,T,(o,i,k,t)=>{const q=k*k*.55+k*.45;p.copy(a).lerp(b,q);o.position.copy(p);o.rotation.set(t*7,t*3,0);o.scale.setScalar(1.05);if(++n%2)return;puff(lvl,p,0xff6a1a,1.5,.4,.34);puff(lvl,p,0xffc040,.9,.2,.22);burst(lvl,p,pick([0xff5a1a,0xffa040,0xffe070]),3,1.4,1.2,.2,.5,-1.5);sparks(lvl,p,[0xffc060,0xff7a2a],3,{sp:5,life:.4,gr:2})})});
  later(h,()=>{slamFx(c,3.9,0xff7a2a,1.9);stain(c,2.9,0xffffff,2.6);wave(c,4.4,0xffd070,.32);pillar({pos:c},1.7,4.2,0xff7a2a,.45,.8);const v=new V3(c.x,y+.5,c.z);for(let i=0;i<7;i++){const w=i/7*PI*2;puff(lvl,new V3(c.x+Math.cos(w)*1.3,y+.5,c.z+Math.sin(w)*1.3),i%2?0xff5a1a:0xffa030,1.2,3.2,rnd(.35,.55),1.6)}burst(lvl,v,0xffa040,22,4.4,7,.24,.9,11);burst(lvl,v,0x3a2824,14,4,8,.26,1,15);sparks(lvl,v,[0xffe070,0xff7a2a,0xffffff],22,{sp:13,up:4,life:.6});
   for(let i=0;i<14;i++)later(rnd(.1,1.5),()=>{const w=rnd(0,6.28),r=rnd(.2,2.6);burst(lvl,new V3(c.x+Math.cos(w)*r,y+.1,c.z+Math.sin(w)*r),pick([0xff7a2a,0xffc040]),1,.3,1.8,.11,.9,-1.2)});lightHit(0xff8a3a,2.2,.42);shake=Math.max(shake,.75)})}
 // капкан: лежит раскрытым, захлопывается и взрывается
 function trapFx(A,h){const p=ahead(A,.95),y=GH(p.x,p.z)+.05,t0=.2;later(t0,()=>{burst(lvl,p.clone().setY(y+.1),dustC,6,1.6,1.4,.12,.4,5);props('jaw',2,h-t0+.34,(o,i,k,t)=>{const c=Math.max(0,Math.min(1,(t-(h-t0)+.05)/.05)),e=k>.8?1-(k-.8)/.2:1;o.position.set(p.x,y+c*.1,p.z);o.rotation.set(-c*1.35,A.face+i*PI,0);o.scale.setScalar(1.25*up1(t,.08)*e+.001)})});
  runeAt(p,1.6,h+.2,0xff9a3a,0x7aff6a,'hunter',.7);later(h,()=>{slamFx(p,3.3,0xff9a3a,1.1);for(let i=0;i<5;i++)puff(lvl,new V3(p.x+rnd(-.8,.8),y+rnd(.3,1),p.z+rnd(-.8,.8)),pick([0xff7a2a,0xffc050,0x8a8a7a]),.8,2.4,rnd(.3,.5),1.4);sparks(lvl,p.clone().setY(y+.4),[0xffe0a0,0xffffff,0xff9a3a],18,{sp:12,up:4,life:.5});burst(lvl,p.clone().setY(y+.3),0xaab0ba,10,4,6.5,.13,.8,14);shake=Math.max(shake,.45)})}
 // звёздная пыль и туман сна
 const drift=(A,cs,n,R,T,y)=>{for(let i=0;i<n;i++)later(rnd(0,T*.5),()=>orbit(lvl,{pos:A.pos.clone(),y:A.y,gh:A.gh},pick(cs),1,{k:2,r0:.4,r1:R*rnd(.4,1),w:rnd(1.2,2.6),y0:rnd(.4,1.2),y1:rnd(.6,y||2),life:T*rnd(.6,1),s:rnd(.16,.34)}))};
 const aura=(A,cs,T,n)=>{for(let i=0;i<n;i++)later(i/n*T,()=>{const a=rnd(0,6.28),r=rnd(.3,.75),p=new V3(A.pos.x+Math.cos(a)*r,gyOf(A)+rnd(.05,.5),A.pos.z+Math.sin(a)*r);puff(lvl,p,pick(cs),.42,.08,.6,rnd(1.6,2.8));if(i%3===0)burst(lvl,p,pick(cs),1,.3,2.4,.1,.7,-1.4)})};
 const charge=(A,cs,n,T)=>orbit(lvl,A,cs,n,{k:1,r0:1.7,r1:.12,w:5,y0:.3,y1:1.2,life:T});
 const inR=(c,r)=>foes.filter(e=>e.hp>0&&e.pos.distanceTo(c)<=r);
 const RD=0xff4a2a,OR=0xffa040,GD=0xffc040,GL2=0xffe9a0,PU=0x9a4aff,PK=0xff4a8a,GN=0x6aff4a;
 // f(кто, куда, миг срабатывания)
 const SKF={
 warrior:[
  // широкий взмах, за ним летит полумесяц
  (A,c,h)=>{later(h*.5,()=>{swipe(A,{a0:-1.75,a1:1.7,r:3.1,w:1.5,roll:.06,c:RD,d:.32});swipe(A,{a0:-1.6,a1:1.6,r:2.5,w:.8,roll:.1,y:.6,c:OR,d:.36,o:.7})});later(h,()=>{crescent(A,{r:2.5,c:RD,sp:11,d:.36});crescent(A,{r:1.9,c:OR,sp:9,d:.32,y:.55});ringBurst(lvl,off3(A,0,.1,.4),dustC,10,.6,4,1.2,.13,.45,4);lightHit(RD,1,.2)})},
  // рывок плечом вперёд, в конце удар
  (A,c,h)=>{ringBurst(lvl,off3(A,0,.08,0),dustC,14,.3,4.4,1.6,.16,.5,4);ghost(A,RD,.3,.35);rush(A,h+.05,[RD,OR,0xffffff]);later(h*.5,()=>ghost(A,OR,.28,.3));later(h,()=>{const p=ahead(A,.8);slamFx(p,2.3,RD,.7);star(lvl,off3(A,0,1.1,.9),0xffe0a0,2.8,.2);crescent(A,{r:1.6,c:OR,sp:7,d:.26})})},
  // два оборота, три кольца на разной высоте
  (A,c,h)=>{for(const[t,y,r,o]of[[.05,.5,3.2,1],[.17,1,3.5,1],[.32,.7,3.4,.85],[.46,1.3,2.8,.6]])later(t,()=>swipe(A,{a0:-1.3,a1:5.1,r,w:1.15,full:1,y,c:t>.2?OR:RD,d:.4,o}));orbit(lvl,A,[0xb0a08c,RD,OR],26,{k:0,r0:.9,r1:3.4,w:9,y0:.05,y1:1.5,life:.75,s:.15});for(const t of[.05,.3])later(t,()=>orbit(lvl,A,[0xffffff,OR],14,{k:1,r0:1.2,r1:3.1,w:8,y0:.4,y1:1.2,life:.4}));later(h,()=>{ringBurst(lvl,off3(A,0,.08,0),dustC,18,1,5.5,1.4,.15,.5,4);lightHit(OR,1,.24)})},
  // удар сверху, трещина бежит вперёд и поднимает камни
  (A,c,h)=>{later(h*.55,()=>swipe(A,{a0:2,a1:-.5,roll:PI/2,r:2.9,c:OR,d:.24}));later(h,()=>{slamFx(ahead(A,.9),2.6,OR,1.1);fissure(A,OR,8,2.6);star(lvl,off3(A,0,.4,1.4),0xffe0a0,2.6,.18)})},
  // рёв: сила стягивается к герою и бьёт волной, потом он ещё горит
  (A,c,h)=>{charge(A,[RD,OR],22,h);runeAt(A.pos,1.9,1.1,RD,OR,'warrior');later(h,()=>{slamFx(A.pos,4,RD,1.5);wave(A.pos,4.7,OR,.5);later(.12,()=>wave(A.pos,4.7,RD,.45));pillar(A,1.6,4.6,RD,.6,.7);orbit(lvl,A,[RD,OR,0xffe070],34,{k:0,r0:.6,r1:4.2,w:4,y0:.2,y1:2.4,life:.7,s:.19});sparks(lvl,off3(A,0,1,0),[0xffe070,RD],20,{sp:12,up:3,life:.5});lightHit(RD,2,.4);aura(A,[RD,OR,0xffe070],1.6,26)})}],
 paladin:[
  // над героем встаёт огромный молот света и падает вместе с его ударом
  (A,c,h)=>{props('ham',1,h+.24,(o,i,k,t)=>{const q=Math.min(1,t/h),th=-1.05+2.85*q*q*q,e=t>h?1-(t-h)/.24:1;o.position.set(A.pos.x,gyOf(A)+1.05,A.pos.z);o.rotation.set(th,A.face,0);o.scale.setScalar(.95*up1(t,.1)*(.4+.6*e))},null,0xffffff);later(h*.6,()=>swipe(A,{a0:2,a1:-.5,roll:PI/2,r:3,c:GD,d:.24}));later(h,()=>{const p=ahead(A,1.9);slamFx(p,2.6,GD,1.1);pillar({pos:p},.9,3,GD,.4,.7);sparks(lvl,p.clone().setY(gyOf(A)+.3),[GL2,0xffffff,GD],14,{sp:10,up:4,life:.5})})},
  // щиты света кружат вокруг и смыкаются
  (A,c,h)=>{dome(A,5,.95,0xffffff);later(h,()=>{pillar(A,.9,3.2,GD,.7,.5);wave(A.pos,1.9,GD,.45);halo(A,1.2,GL2,.7,.1,2.1);orbit(lvl,A,[GL2,0x9bff8a,GD],18,{k:2,r0:.9,r1:.35,w:4,y0:.1,y1:2.4,life:.95,s:.3});lightHit(GD,1,.4)})},
  // молот в землю: круг освящённой земли и столбы света
  (A,c,h)=>{later(h,()=>{const p=A.pos.clone();slamFx(p,2.2,GD,.8);runeAt(p,3.5,1.25,GD,0xffe9a0,'paladin');rings('blade',p,[[1.3,7,0,1.1],[2.3,11,.06,1.2],[3.2,15,.12,1.1]],.9,{h:1.9,thin:1,hold:.3,in:.1,col:GD});wave(p,3.7,GL2,.5);for(let i=0;i<14;i++)later(rnd(0,.8),()=>{const a=rnd(0,6.28),r=rnd(.3,3.2);puff(lvl,new V3(p.x+Math.cos(a)*r,GH(p.x,p.z)+.1,p.z+Math.sin(a)*r),pick([GD,GL2]),.3,.06,.8,rnd(1.6,3))});lightHit(GD,1.8,.4)})},
  // бросок молота
  (A,c,h)=>{later(h,()=>{const p=off3(A,-.2,1.3,.7);star(lvl,p,GL2,1.9,.16);puff(lvl,p,GD,.5,1.7,.22);sparks(lvl,p,[GD,0xffffff],9,{d:{x:sinA(A),y:.1,z:cosA(A)},cone:.5,sp:9,life:.3});lightHit(GD,.9,.18)})},
  // солнце встаёт над героем
  (A,c,h)=>{charge(A,[GD,GL2],16,h);dome(A,7,1.25,0xffffff,1.35);later(h,()=>{pillar(A,1.5,7,GD,.95,.38);pillar(A,.7,7,GL2,.7,.2);puff(lvl,off3(A,0,3.1,-.4),0xc88a30,1,3.2,.8,.2);star(lvl,off3(A,0,3.1,-.4),0xffd890,2.7,.34);wave(A.pos,4,GD,.6);later(.12,()=>wave(A.pos,3,GL2,.5));halo(A,1.6,GL2,.9,.1,2.6);later(.2,()=>halo(A,1.4,GD,.8,.1,2.6));orbit(lvl,A,[GL2,0x9bff8a,GD,0xffffff],30,{k:2,r0:1.5,r1:.3,w:4.5,y0:.1,y1:3,life:1.2,s:.34});runeAt(A.pos,2.2,1.2,GD,GL2,'paladin',.8);lightHit(GD,2,.7)})}],
 mage:[
  // ледяное копьё
  (A,c,h)=>{orbit(lvl,A,[0xbfeaff,0x6ad0ff,0xffffff],10,{k:0,r0:.9,r1:.4,w:6,y0:.6,y1:1.4,life:.3,s:.1});later(h,()=>{const p=off3(A,-.15,1.25,.8);star(lvl,p,0xdff6ff,1.7,.15);puff(lvl,p,0x6ad0ff,.5,1.6,.24);burst(lvl,p,0xdff6ff,6,2,2,.1,.5,8)})},
  // посох в землю: кругами встают ледяные шипы
  (A,c,h)=>{later(h,()=>{const p=A.pos.clone(),y=GH(p.x,p.z);rings('ice',p,[[1.25,7,0,.75],[2.2,11,.05,1],[3.2,16,.1,1.15]],1.05,{tilt:.42,sink:1,hold:.72});wave(p,3.8,0x9ae0ff,.42);wave(p,2.8,0xbfeaff,.3,.7);stain(p,3.6,0x3a7aa0,1.3,'ring',1);for(let i=0;i<10;i++){const a=i/10*PI*2;puff(lvl,new V3(p.x+Math.cos(a)*2,y+.35,p.z+Math.sin(a)*2),0x8acfff,.8,2.2,rnd(.5,.8),.5)}ringBurst(lvl,p.clone().setY(y+.2),[0xffffff,0xbfeaff,0x6ad0ff],26,.6,6,3.4,.14,.7,8);lightHit(0x7accff,1.6,.35);later(.74,()=>{for(const r of[1.25,2.2,3.2])ringBurst(lvl,p.clone().setY(y+.6),[0xdff6ff,0x9ae0ff],9,r,1.4,2.6,.15,.6,11)})})},
  (A,c,h)=>{},
  (A,c,h)=>{charge(A,[0xff7a2a,0xffc040],18,h*.6);meteorFx(c,h)},
  // разряды у руки и посоха
  (A,c,h)=>{orbit(lvl,A,[0x7ab8ff,0xffffff],12,{k:1,r0:1,r1:.15,w:7,y0:.6,y1:1.4,life:h+.05});later(h*.5,()=>{const p=off3(A,.2,1.3,.5);for(let i=0;i<2;i++)zap(p,p.clone().add(new V3(rnd(-.9,.9),rnd(.1,.9),rnd(-.9,.9))),.05,0x7ab8ff,.16)});later(h,()=>{const p=off3(A,.15,1.3,.7);star(lvl,p,0xdff0ff,2.2,.18);puff(lvl,p,0x5a9aff,.7,2.2,.26);lightHit(0x7ab8ff,1.8,.22)})}],
 priest:[
  (A,c,h)=>{later(h,()=>{const p=off3(A,-.15,1.25,.8);star(lvl,p,0xfff6d8,1.8,.16);puff(lvl,p,GD,.5,1.7,.25);wave(A.pos,1.2,GD,.3,.7);sparks(lvl,p,[GL2,0xffffff],8,{d:{x:sinA(A),y:.1,z:cosA(A)},cone:.5,sp:8,life:.3})})},
  (A,c,h)=>{runeAt(A.pos,1.5,.9,GD,0x9bff8a,'priest',.8);later(h,()=>{pillar(A,.95,3.6,GL2,.8,.5);halo(A,1.2,0x9bff8a,.8,.1,2.2);orbit(lvl,A,[0x9bff8a,GL2,0xffffff],22,{k:2,r0:1,r1:.3,w:4,y0:.1,y1:2.5,life:1,s:.3});lightHit(GL2,1,.4)})},
  // стена света расходится кругом
  (A,c,h)=>{later(h,()=>{const p=A.pos.clone();runeAt(p,3.4,1,GD,0xe8b860,'priest',.85);rings('blade',p,[[3.3,24,0,1.25]],.6,{h:1.7,thin:1,mv:.18,hold:.45,in:.06,col:GD});later(.12,()=>rings('blade',p,[[3,18,0,1]],.55,{h:1.3,thin:1,mv:.15,hold:.4,in:.06,col:0xffffff}));wave(p,3.8,GD,.55);wave(p,3.4,0xffffff,.4);pillar(A,1.1,4,GL2,.55,.6);sparks(lvl,off3(A,0,.8,0),[GL2,GD,0xffffff],16,{sp:9,up:2.5,life:.5,gr:3});lightHit(GD,1.8,.4)})},
  // две ленты света обвивают героя снизу вверх
  (A,c,h)=>{later(h*.5,()=>{for(const a of[0,PI])for(let i=0;i<14;i++)later(i*.022,()=>orbit(lvl,A,i%3?0x9bff8a:0xffffff,1,{k:1,ph:a,r0:1.15,r1:.55,w:11,y0:.1,y1:2.7,life:.7,len:.06}))});later(h,()=>{pillar(A,1.2,4.2,0x9bff8a,.95,.4);pillar(A,.6,4.2,0xffffff,.7,.4);wave(A.pos,2.6,0x9bff8a,.55);halo(A,1.4,GL2,.9,.1,2.4);later(.18,()=>halo(A,1.2,0x9bff8a,.8,.1,2.4));orbit(lvl,A,[0xffd0e0,0xffffff,0x9bff8a,GL2],26,{k:0,fl:1,r0:1.4,r1:.5,w:5,y0:2.6,y1:.2,life:1.2,s:.15});lightHit(0xb0ffa0,1.2,.6)})},
  // маленькое солнце над посохом
  (A,c,h)=>{charge(A,[GD,0xffffff],18,h);puff(lvl,off3(A,-.4,2.2,.2),GL2,.3,2.2,h+.1);star(lvl,off3(A,-.4,2.2,.2),0xfff6d8,2,h);later(h,()=>{wave(A.pos,1.8,GD,.35);lightHit(GD,2,.45)})}],
 hunter:[
  (A,c,h)=>{charge(A,[0x7aff6a,0xffffff],14,h);later(h,()=>{lance(A,{r:3.2,c:0x9aff8a,b:1,d:.26});star(lvl,off3(A,0,1.25,.8),0xeaffd8,2,.16);ringBurst(lvl,off3(A,0,.08,-.1),dustC,8,.3,3,1,.12,.4,4);lightHit(0x7aff6a,.9,.18)})},
  // разворот, и стрелы летят во все стороны
  (A,c,h)=>{later(h,()=>{fan(A,'arrow',18,3.7,{d:1.05,fly:.2,stick:1,s:1.15});swipe(A,{a0:-1.3,a1:5.1,r:3.1,w:1.1,full:1,y:.95,c:0x7aff6a,d:.36});wave(A.pos,3.7,0x7aff6a,.4);orbit(lvl,A,[0x7aff6a,0xffffff],16,{k:1,r0:.6,r1:3.3,w:3,y0:1,y1:.6,life:.28});lightHit(0x7aff6a,1.1,.22);later(.2,()=>ringBurst(lvl,off3(A,0,.1,0),dustC,16,3.5,.8,1.6,.12,.4,6))})},
  // прыжок с оборотом, листья взлетают из-под ног
  (A,c,h)=>{orbit(lvl,{pos:A.pos.clone(),y:0,gh:A.gh},leaves,16,{k:0,fl:1,r0:.2,r1:1.5,w:5,y0:.1,y1:1.4,life:.6,s:.16});ringBurst(lvl,off3(A,0,.08,0),dustC,12,.3,3.8,1.4,.14,.45,4);swipe(A,{a0:-1.3,a1:5.1,r:1.3,w:.5,full:1,y:.7,c:0x7aff6a,d:.4,o:.7});rush(A,.34,[0x9aff8a,0xffffff]);later(.44,()=>ringBurst(lvl,off3(A,0,.08,0),dustC,12,.3,3.2,1.2,.13,.4,4))},
  (A,c,h)=>trapFx(A,h),
  (A,c,h)=>{charge(A,[GN,0xd8ffb0],14,h);later(h,()=>{star(lvl,off3(A,0,1.25,.8),0xd8ffb0,1.8,.16);puff(lvl,off3(A,0,1.25,.8),0x3ac02a,.5,1.8,.3);lightHit(GN,.9,.2)})}],
 bard:[
  // сила: алые галочки поднимаются, герой горит
  (A,c,h)=>{charge(A,[RD,OR],16,h);later(h,()=>{runeAt(A.pos,2,1.1,RD,OR,'bard');marks([A,off3(A,.9,0,0),off3(A,-.9,0,0)],RD,0,1);pillar(A,1.1,3.8,RD,.7,.55);wave(A.pos,2.6,OR,.45);orbit(lvl,A,[RD,OR,0xffe070],24,{k:1,r0:1.3,r1:.5,w:8,y0:.1,y1:2.5,life:.8});aura(A,[RD,OR],1.5,20);lightHit(RD,1.4,.4)})},
  // камень: плиты слетаются и встают стеной
  (A,c,h)=>{props('slab',8,1.15,(o,i,k,t)=>{const q=Math.min(1,t/h),g=q*q,e=k>.74?1-(k-.74)/.26:1,a=i/8*PI*2+(1-g)*2.2+t*.3,r=2.9-2.05*g+(t>h&&t<h+.1?Math.sin((t-h)/.1*PI)*-.12:0);o.position.set(A.pos.x+Math.sin(a)*r,gyOf(A)+(i%2?1.25:.6)-(1-q)*.9,A.pos.z+Math.cos(a)*r);o.rotation.set((1-q)*1.2,a,(1-q)*(i%2?1:-1));o.scale.setScalar(up1(t,.12)*e*.95+.001)});later(h,()=>{sfx('thud');wave(A.pos,2.2,0x6ab0ff,.4);ringBurst(lvl,off3(A,0,.9,0),[0x9a9ca4,0x6ab0ff],18,.8,3.4,2.2,.13,.55,9);star(lvl,off3(A,0,1.2,.6),0xbfe0ff,2.2,.18);marks([A],0x6ab0ff,0,.9);lightHit(0x6ab0ff,1.2,.3);shake=Math.max(shake,A===P?.18:0)})},
  // ветер: спирали у ног и листья
  (A,c,h)=>{for(const[t,y,r]of[[0,.25,1.5],[.14,.7,1.75],[.28,1.2,1.5]])later(t,()=>swipe(A,{a0:-1.3,a1:5.1,r,w:.55,full:1,y,c:0x7affc0,d:.42,o:.8}));for(const a of[0,2.1,4.2])for(let i=0;i<9;i++)later(i*.03,()=>orbit(lvl,A,i%2?0x7aff9a:0xffffff,1,{k:1,ph:a,r0:1.6,r1:.7,w:12,y0:.05,y1:2.2,life:.7,len:.06}));orbit(lvl,A,leaves,14,{k:0,fl:1,r0:.6,r1:1.9,w:9,y0:.1,y1:2,life:.9,s:.16});ringBurst(lvl,off3(A,0,.08,0),dustC,14,.4,4.4,1,.13,.45,3);marks([A],0x7aff9a,0,.9)},
  // надлом: волна вниз и наружу, над врагами падают лиловые галочки
  (A,c,h)=>{charge(A,[0xd04aff,PK],16,h);later(h,()=>{const p=A.pos.clone();slamFx(p,2.4,0xd04aff,.7);for(const[t,r,k]of[[0,7,0xd04aff],[.12,6,0x8a2ad0],[.24,7,PK]])later(t,()=>wave(p,r,k,.55));orbit(lvl,{pos:p,y:0,gh:A.gh},[0xd04aff,PK,0xf0c0ff],26,{k:1,r0:.8,r1:6.4,w:2.2,y0:.4,y1:.5,life:.5});marks([...inR(p,7),...(boss&&!boss.dead&&boss.pos.distanceTo(p)<9?[boss]:[])],0xe06aff,1,1.1);lightHit(0xd04aff,1.5,.35)})},
  // сон: звёздная пыль расходится по кругу
  (A,c,h)=>{runeAt(A.pos.clone(),2.2,1.3,0x9a8aff,0xbfe0ff,'bard',.8);drift(A,[0x9a8aff,0xbfd0ff,0xffffff,0xd0a0ff],34,5.6,1.5);later(h,()=>{const p=A.pos.clone();for(const[t,r,k]of[[0,6,0x9a8aff],[.2,5.4,0x6a8aff],[.4,6,0xd0b0ff]])later(t,()=>wave(p,r,k,.8,.8));for(const e of inR(p,6))for(let i=0;i<3;i++)later(i*.1,()=>puff(lvl,new V3(e.pos.x+rnd(-.5,.5),GH(e.pos.x,e.pos.z)+rnd(.6,1.5),e.pos.z+rnd(-.5,.5)),pick([0x7a6ae0,0x9ab0ff]),.6,1.7,.7,.4));lightHit(0x8a8aff,1,.5)})}],
 rogue:[
  // тень остаётся сзади, два клинка сходятся крестом света
  (A,c,h)=>{ghost(A,PU,.4,.5);smoke(A.pos,[0x3a1a6a,PU],4,.4);later(h*.6,()=>{swipe(A,{a0:-1.6,a1:1.3,roll:-.75,r:2.7,w:1.1,c:PU,d:.3});swipe(A,{a0:1.6,a1:-1.3,roll:.75,r:2.7,w:1.1,c:PK,d:.3})});later(h,()=>{lance(A,{r:3,x:-.15,c:PU,w:.8});lance(A,{r:3,x:.15,c:PK,w:.8});lightHit(PU,.9,.18)})},
  // веер кинжалов
  (A,c,h)=>{later(h,()=>{fan(A,'knife',18,3.8,{d:.42,fly:.32,spin:22,s:1.35});for(const[t,r,k]of[[0,2.9,PU],[.1,3.4,PK]])later(t,()=>swipe(A,{a0:-1.3+t*20,a1:5.1+t*20,r,w:.95,full:1,y:.85+t*3,c:k,d:.36}));orbit(lvl,A,[0xffffff,0xd0a0ff],18,{k:1,r0:.7,r1:3.4,w:3.4,y0:1,y1:.8,life:.3});lightHit(PU,1,.22)})},
  // шаг в тень: дым, отпечатки, росчерк сквозь врагов
  (A,c,h)=>{smoke(A.pos,[0x2a1450,0x5a2aa0,PU],7,.45);for(const t of[0,.05,.1,.15])later(t,()=>ghost(A,t>.08?PK:PU,.34,.5-t*1.6));rush(A,h,[PU,PK]);later(h,()=>{smoke(A.pos,[0x2a1450,PU],5,.5);swipe(A,{a0:-1.7,a1:1.5,r:2.6,w:1.1,c:PU,d:.28});swipe(A,{a0:1.7,a1:-1.5,r:2.4,w:.9,y:1.2,c:PK,d:.3});lightHit(PU,.9,.2)})},
  (A,c,h)=>{later(h,()=>{const p=off3(A,-.15,1.3,.7);star(lvl,p,0xf0e0ff,1.5,.13);sparks(lvl,p,[PU,0xffffff],7,{d:{x:sinA(A),y:.05,z:cosA(A)},cone:.4,sp:10,life:.25})})},
  // оба кинжала вонзают яд: зелёная лужа и пузыри
  (A,c,h)=>{orbit(lvl,A,[GN,0x3ac02a],12,{k:0,r0:1,r1:.3,w:7,y0:.3,y1:1.6,life:h,s:.12});later(h*.6,()=>{swipe(A,{a0:-1.5,a1:1.3,roll:-.8,r:2.7,w:1.2,c:GN,d:.3});swipe(A,{a0:1.5,a1:-1.3,roll:.8,r:2.7,w:1.2,c:0x3ac02a,d:.3})});later(h,()=>{const p=ahead(A,1),y=GH(p.x,p.z);slamFx(p,2.6,GN,.8);stain(p,2.1,0x6aff3a,1.8,'scorch',1);for(let i=0;i<5;i++)puff(lvl,new V3(p.x+rnd(-1.2,1.2),y+rnd(.3,.9),p.z+rnd(-1.2,1.2)),pick([0x2a8a1a,0x4ad02a]),.8,2.4,rnd(.5,.9),.7);burst(lvl,p.clone().setY(y+.3),GN,14,3,5,.15,.7,11);for(let i=0;i<12;i++)later(rnd(.1,1.4),()=>burst(lvl,new V3(p.x+rnd(-1.4,1.4),y+.08,p.z+rnd(-1.4,1.4)),pick([GN,0xb0ff8a]),1,.1,1.6,.11,.6,-.6));lightHit(GN,1.2,.3)})}],
 druid:[
  (A,c,h)=>{leafSwirl(A);runeAt(c,3.2,h+.7,0x7ad04a,0xd8ff9a,'druid',.8);later(h,()=>rootsFx(c,3.2))},
  (A,c,h)=>{later(h*.4,()=>vineWhip(A));later(h*.7,()=>{swipe(A,{a0:1.35,a1:-1.4,r:4.7,w:1.5,y:.7,c:0x7ad04a,d:.34});orbit(lvl,{pos:A.pos.clone(),y:A.y,gh:A.gh},leaves,18,{k:0,fl:1,r0:1.5,r1:4.6,w:-2.4,y0:.8,y1:.6,life:.5,s:.16,ph:A.face-1.2,arc:2.4})});later(h,()=>{const f=A.face,q=[];for(let k=0;k<6;k++){const a=f+(k/5-.5)*1.5;q.push({x:A.pos.x+Math.sin(a)*3.7,z:A.pos.z+Math.cos(a)*3.7,a:rnd(0,6),s:rnd(.6,.85),t:k*.02})}props('root0',6,.85,(o,i,k,t)=>{const r=q[i];o.position.set(r.x,GH(r.x,r.z)-.1,r.z);o.rotation.set(0,r.a,0);o.scale.set(r.s,r.s*up1(t-r.t,.1)*(k>.7?(1-k)/.3:1)+.001,r.s)});for(const r of q)burst(lvl,new V3(r.x,GH(r.x,r.z)+.15,r.z),pick([0x6a5a3a,...leaves]),4,2,3.6,.14,.6,11);lightHit(0x7ad04a,.9,.2)})},
  (A,c,h)=>{orbit(lvl,{pos:c,y:0,gh:GH(c.x,c.z)},[0x9aff6a,0xd8ff9a],16,{k:2,r0:1.6,r1:.1,w:5,y0:.2,y1:.2,life:h+.05,s:.3})},
  (A,c,h)=>{leafSwirl(A);runeAt(c,3.4,h+.4,0x7ad04a,0xc0563a,'druid',.8)},
  // гнев леса: вихрь листьев на весь зал
  (A,c,h)=>{charge(A,[0x7ad04a,0xd8ff9a],20,h);leafSwirl(A);later(h,()=>{rootsFx(A.pos.clone(),7);later(.15,()=>wave(A.pos,7.3,0xb8e87a,.55,.6));pillar(A,1.5,5,0x7ad04a,.6,.6);for(let i=0;i<3;i++)later(i*.12,()=>orbit(lvl,{pos:A.pos.clone(),y:0,gh:A.gh},leaves,22,{k:0,fl:1,r0:1,r1:6.6,w:4,y0:.3,y1:2.6,life:1.2,s:.2}));lightHit(0x7ad04a,1.9,.45);shake=Math.max(shake,A===P?.6:.25)})}]};
 const skFx=(A,i,c)=>{const id=(A.C||C).id,K=SKD[id][i],u=A.h&&A.h.userData;if(u)tqGo(u,K[0],K[1],MC[id][0]);try{SKF[id][i](A,c,K[2])}catch(e){console.warn('умение',id,i,e)}};
