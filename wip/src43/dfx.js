 // ---- эффекты удара: взмах, выпад, вспышка, волна по земле ----
 const SWL=[],HD={on:0,s:0,u:0,c:0xffffff,hv:0,p:0},PLB=new THREE.Color(0xffc890),PLF={t:0,d:.16,k:0,c:new THREE.Color()},gyOf=A=>(A.gh||0)+(A.y||0);let FCR=0;
 // свет у героя на миг берёт цвет удара
 function lightHit(col,k,d){if(GFXT==='low'&&k<1)return;PLF.c.setHex(col);PLF.k=FXOC.value>.9?k*.45:k;PLF.t=PLF.d=d||.16}
 function fxWarm(){pbTo(sc);while(SWL.length<4){const m=swNew();SWL.push(m);sc.add(m)}
  // по одной сетке каждого вида, которым рисуются эффекты: кольцо, пятно, клин, снаряд, полоса здоровья, след клинка
  if(!SWL.w){const t=trNew().m,A=t.geometry.attributes.position.array,C=t.geometry.attributes.color.array;for(let i=0;i<9;i++)A[i]=[-1,-1,0,-1,0,0,-1,1,0][i],A[9+i]=[1,-1,0,1,0,0,1,1,0][i];C.fill(.5,0,18);t.geometry.setDrawRange(0,12);
   SWL.w=[flat(fxT('ring'),0xffffff),flat(fxT('crack'),0xffffff,0),new THREE.Mesh(lanceGeo(),fxAdd({vertexColors:true})),new THREE.Mesh(PGEO,fxAdd({color:0xffffff})),new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x220a0a})),t];for(const m of SWL.w){m.visible=false;m.userData.keep=1;m.frustumCulled=false;sc.add(m)}}}
 function swipe(A,o){let m=SWL.find(q=>!q.visible);if(!m){if(SWL.length>11)return;m=swNew();SWL.push(m);sc.add(m)}const U=m.material.uniforms,y=o.y==null?.9:o.y;U.uS.value.set(o.r,o.w||o.r*.46,o.a0,o.a1);U.uF.value=o.full?1:0;U.uC.value.setHex(o.c);U.uK.value.setHex(o.k||0xffffff);U.uN.value=Math.max(6,Math.round(Math.abs(o.a1-o.a0)*o.r/.15));U.uA.value=o.o||1;U.uT.value=0;U.uV.value=-1;m.rotation.set(o.pitch||0,A.face+(o.yaw||0),o.roll||0,'YXZ');
  const put=()=>m.position.set(A.pos.x,gyOf(A)+y,A.pos.z);put();m.visible=true;fx.push({m,t:0,d:o.d||.27,f:(q,k)=>{put();U.uT.value=1.93*(1-Math.pow(1-k,1.7))},e:()=>{m.visible=false}})}
 function slash(w,r,col,A){A=A||P;if(!A.h)return;const a=PI*w*1.15,s=(A.sl=!A.sl)?1:-1;swipe(A,{a0:-a*s,a1:a*s,r,c:col,roll:s*.12});swipe(A,{a0:-a*.8*s,a1:a*.8*s,r:r*.72,c:col,roll:-s*.1,o:.6,d:.32})}
 function lance(A,o){const m=new THREE.Mesh(lanceGeo(),fxAdd({vertexColors:true,color:o.c})),w=(o.w||1)*(o.b?.46:.3);m.userData.keep=1;addFx(m,o.d||.24,(q,k)=>{const g=k<.35?ease(k/.35):1,s=Math.sin(A.face),c=Math.cos(A.face),x=o.x||0;q.position.set(A.pos.x+c*x+s*.3,gyOf(A)+.95,A.pos.z-s*x+c*.3);q.rotation.y=A.face;q.scale.set(w*(1-k*.75),w*(1-k*.75),(o.r-.3)*g);q.material.opacity=k<.35?1:1-(k-.35)/.65});
  if(o.b)for(let i=0;i<2;i++)later(.05+i*.05,()=>{const r=new THREE.Mesh(RGT||(RGT=new THREE.RingGeometry(.78,1,26)),fxAdd({color:o.c})),d=o.r*(.45+i*.3),s=Math.sin(A.face),c=Math.cos(A.face),p=new V3(A.pos.x+s*d,gyOf(A)+.95,A.pos.z+c*d);r.userData.keep=1;addFx(r,.22,(q,k)=>{q.position.copy(p);q.rotation.y=A.face;q.scale.setScalar(.2+k*(.75-i*.2));q.material.opacity=.8*(1-k)})})}
 let RGT=null;
 const gCol=()=>sd(pick(B.floor),1.55);
 // кольцо по земле
 function wave(p,R,col,dur,o){const m=flat(fxT('ring'),col),y=GH(p.x,p.z)+.07;m.position.copy(p);const x=p.x,z=p.z;addFx(m,dur||.38,(q,k)=>{const e=1-Math.pow(1-k,3);q.position.set(x,y,z);q.scale.setScalar(.25+R*1.08*e);q.material.opacity=(o||1)*(1-k)*(1-k*.4)})}
 function shockwave(pos,R,col,dur){wave(pos,R,col,dur);puff(lvl,new V3(pos.x,GH(pos.x,pos.z)+.3,pos.z),col,.5,R*.9,.2)}
 // удар в землю: трещины, волна, камни, пыль
 function slamFx(p,R,col,k){k=k||1;const x=p.x,z=p.z,y=GH(x,z)+.05,a=rnd(0,6),ck=flat(fxT('crack'),0xffffff,0),ch=flat(fxT('crackHot'),col);ck.rotation.y=ch.rotation.y=a;addFx(ck,1.7,(o,q)=>{o.position.set(x,y,z);o.scale.setScalar(R*.82*Math.min(1,.45+q*14));o.material.opacity=.9*(q>.55?(1-q)/.45:1)});addFx(ch,.42,(o,q)=>{o.position.set(x,y+.02,z);o.scale.setScalar(R*.82*Math.min(1,.45+q*4));o.material.opacity=(1-q)*(1-q)});
  wave(p,R*1.12,col,.42);const v=new V3(x,y+.12,z);puff(lvl,v.clone().setY(y+.5),col,1,R*1.7,.2);ringBurst(lvl,v,0x9a8c78,16*k,.5,R*1.7,1.5,.15,.55,3);burst(lvl,v,gCol(),10*k,3.2,6.5,.2,.85,15);sparks(lvl,v,[col,0xffffff],10*k,{sp:9,life:.4,up:3});lightHit(col,.8*k,.24);shake=Math.max(shake,.32*k)}
 // вспышка в точке касания, искры летят по ходу клинка
 function hitFx(e,crit,d){const h=e.D?Math.min(1.5,(e.D.h||1.6)*.52):1.7,r=e.D?.42:1.1,dx=e.pos.x-P.pos.x,dz=e.pos.z-P.pos.z,l=Math.hypot(dx,dz)||1,nx=dx/l,nz=dz/l,p=new V3(e.pos.x-nx*r,GH(e.pos.x,e.pos.z)+h+rnd(-.12,.12),e.pos.z-nz*r),c=HD.on?HD.c:0xffe0a0,cf=Math.cos(P.face),sf=Math.sin(P.face),s=HD.on?HD.s:0;
  star(lvl,p,crit?0xffd84a:0xfff4dc,crit?2.5:1.45,crit?.2:.13);puff(lvl,p,crit?0xffa030:c,.4,crit?2.1:1.25,crit?.26:.18);sparks(lvl,p,crit?[0xffe070,0xffffff,0xff9a30]:[c,0xfff2d0],crit?14:7,{d:{x:nx*(HD.p?1.5:.7)+cf*s,y:.18+(HD.on?HD.u*.7:0),z:nz*(HD.p?1.5:.7)-sf*s},cone:HD.p?.35:.55,sp:crit?12:9,life:crit?.42:.3});
  burst(lvl,p,e.D?e.D.col:0xff8a3a,crit?6:3,2.6,2.8,.1,.5);if(crit)lightHit(0xffc050,1.1,.14)}
 const PJC={};
 // снаряд собирается один раз, дальше берутся копии с общими сетками
 function projMesh(col,size,kind,id){const k=[col,(+size).toFixed(3),kind,id].join();let q=PJC[k];if(!q){const g=projMake(col,size,kind,id),d=g.userData;if(d.rg)d.rg.name='rg';if(d.spin)d.spin.name='sp';g.userData={};g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=false;m.userData={keep:1}}});q=PJC[k]={g,d:{ori:d.ori,kind:d.kind,grow:d.grow}}}
  const b=q.g.clone();b.userData=Object.assign({},q.d,{rg:b.getObjectByName('rg'),spin:b.getObjectByName('sp')});return b}
