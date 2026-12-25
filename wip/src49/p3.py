# версия 49, часть 3: большая ёлка вместо фонтана, гирлянды, снегопад, снеговики
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
D='/tmp/qa/town/src49/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
rep("// ===== Столица Арвендел: кварталы, каналы, мосты, королевский замок =====",open(D+'fest.js',encoding='utf-8').read()+"// ===== Столица Арвендел: кварталы, каналы, мосты, королевский замок =====")
# --- ёлка стоит в чаше фонтана: статуи и струй зимой нет
rep("  oct(B,X,Z,.7,1.5,1.25,D1,0);ring8(B,X,Z,1.5,1.25,1.7,.85,L1,0);","  if(NYR){B.sn=0;nyTree(B,X,Z,ring8);B.sn=HBS}else{oct(B,X,Z,.7,1.5,1.25,D1,0);ring8(B,X,Z,1.5,1.25,1.7,.85,L1,0);")
rep("put(2.38+e*rnd(.1,.2),1.12,rnd(.16,.26),.04,rnd(.12,.2),0)}sc.add(jets);cC.push([X,Z,4.95]);","put(2.38+e*rnd(.1,.2),1.12,rnd(.16,.26),.04,rnd(.12,.2),0)}sc.add(jets)}cC.push([X,Z,4.95]);")
rep(" // ---- торговая площадь: фонтан со ступенями и статуей, восемь прилавков со своим товаром ----\n",
""" // ---- новогодняя ёлка: в чаше фонтана, со звездой, шарами и подарками ----
 const nyTree=(B,X,Z,ring8)=>{const y0=1.14,k=n=>1/(.7+.3*Math.min(1.3,n)/1.3);
  // чаша засыпана снегом
  ring8(B,X,Z,y0,3.97,y0+.02,.02,sd(SNR,1.02),4);for(let i=0;i<22;i++){const a=rnd(0,PI*2),r=rnd(1,3.5),w=rnd(.5,1.2);B.box(X+Math.sin(a)*r,y0+.05,Z+Math.cos(a)*r,w,rnd(.1,.22),w*rnd(.6,1),snC(.02),4,{m:31,ns:1,k:k(y0)})}
  const g=new THREE.Group(),hm=VM(),hi=new THREE.Mesh(nyCut(vgeo(nyFir(),NYS)),hm),hx=new THREE.Group();hi.receiveShadow=true;g.position.set(X,y0,Z);g.userData.dyn=1;g.add(hi,hx);NYT.forEach(q=>{const h=q[1]*NYS*1.05,m=new THREE.Mesh(new THREE.ConeGeometry(q[2]*NYS*.84,h,9),new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}));m.position.y=q[0]*NYS+h/2;m.castShadow=true;hx.add(m)});
  // шары на концах лап и между ними
  const L=[],BL=[],CB=[0xd8323c,0xf2b838,0x3f8fe0,0xe9eef6,0xd8323c,0xf2b838];NYT.forEach((q,t)=>{const[H0,H,R,n]=q;for(let i=0;i<n;i++){const a=(2*PI*i-H0)/n,e=nyE(q,0,a),z=Math.sin(a)*e;if(z>-R*.4)BL.push([Math.cos(a)*(e-.3)*NYS,(H0-1.9)*NYS,(z-.3*Math.sin(a))*NYS,.34-.025*t,CB[(i*2+t)%6]]);
    const b=a+PI/n,e2=nyE(q,4,b),z2=Math.sin(b)*e2;if(z2>-R*.2&&t<4)BL.push([Math.cos(b)*(e2+.7)*NYS,(H0+4.4)*NYS,Math.sin(b)*(e2+.7)*NYS,.29-.02*t,CB[(i*2+t+3)%6]])}
   // гирлянда обвивает каждый ярус
   const N=Math.round(R*NYS*2*PI/.36);for(let i=0;i<N;i++){const a=i/N*2*PI,e=nyE(q,2,a)+.55,z=Math.sin(a)*e;if(z>-R*.45)L.push([Math.cos(a)*e*NYS,(H0+2.3+.7*Math.cos(a*n+H0))*NYS,z*NYS,i+t*2,.105])}});
  {const im=new THREE.InstancedMesh(nyBall(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.34,metalness:.1}),BL.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new V3(),w=new V3(),c=new THREE.Color();BL.forEach((b,i)=>{im.setMatrixAt(i,m.compose(v.set(b[0],b[1],b[2]),q,w.set(b[3],b[3],b[3])));im.setColorAt(i,c.setHex(b[4]))});im.frustumCulled=false;hx.add(im)}
  hx.add(nyBulbs(L));NYH=halos(hx,[...L.filter((e,i)=>i%2===0).map(e=>[e[0],e[1],e[2],.85,sd(NYC[e[3]%5],.62)]),[0,(NYT[4][0]+NYT[4][1])*NYS+.5,.2,3.6,0xffc860]]);
  const st=new THREE.Mesh(vgeo(nyStar(),.085),new THREE.MeshStandardMaterial({vertexColors:true,emissive:0xffa820,emissiveIntensity:.35,roughness:.4}));st.position.set(0,(NYT[4][0]+NYT[4][1])*NYS+.5,0);st.rotation.x=-.3;st.castShadow=true;hx.add(st);
  sc.add(g);houses.push({o:{x:X,z:Z},g,hi,hx,W:5.4,D:5.4,hm,op:1,s:1,c:1,n:0,H:1.6,pit:2,keep:0,tw:1,y0:1.6,hold:0,r:2.7,ny:1});
  // подарки под нижними ветками
  const b=LB(B,X,Z,0);for(const[a,r,w,h,d,c,t]of[[-1.02,3.2,.72,.5,.6,0xc8323a,0xf6e2b0],[-.62,3.35,.6,.78,.6,0x2f62b0,0xf0d060],[-.28,3.1,.86,.46,.66,0x2f8a56,0xf4ead6],[.08,3.4,.56,.62,.56,0xe0a63a,0xb8323a],[.4,3.12,.8,.56,.62,0xf0ead8,0xc8323a],[.75,3.36,.62,.44,.6,0x7a4ab0,0xf6e2b0],[1.1,3.2,.66,.7,.6,0xc8323a,0xf0d060],[-1.42,3.3,.6,.52,.56,0xe0a63a,0x2f62b0],[1.46,3.3,.7,.46,.6,0x2f8a56,0xf0d060]])nyGift(b,Math.sin(a)*r,y0,Math.cos(a)*r,w,h,d,c,t);
  // нити огней от макушки к фонарям вокруг площади
  for(let i=0;i<8;i++){const a=i/8*PI*2+PI/8;nyLine(B,[X+Math.sin(a)*.4,y0+5.35,Z+Math.cos(a)*.4],[X+Math.sin(a)*16.5,3.36,Z+Math.cos(a)*16.5],1.15,i)}};
 // нить с цветными огоньками: провисает между двумя точками
 const nyLine=(B,p,q,sag,c0)=>{const l=Math.hypot(q[0]-p[0],q[2]-p[2]),n=Math.max(5,Math.round(l/1.05));let o=null;for(let k=0;k<=n;k++){const t=k/n,e=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t-Math.sin(t*PI)*sag,p[2]+(q[2]-p[2])*t];if(o){const u=[e[0]-o[0],0,e[2]-o[2]],m=Math.hypot(u[0],u[2])||1;B.beam(o,e,[-u[2]/m,0,u[0]/m],.03,.03,0x2a3a34,4)}if(k&&k<n)NYL.push([e[0],e[1]-.12,e[2],c0+k,.16]);o=e}};
 // ---- торговая площадь: фонтан со ступенями и статуей, восемь прилавков со своим товаром ----
""")
# гирлянды через улицы: от фонаря к фонарю
rep(" // ---- здания ----\n",""" if(NYR){[84,61,47.6,10.6,-3.4,-22,-35].forEach((z,i)=>nyLine(SB(0,z),[-4.2,3.36,z],[4.2,3.36,z],.62,i));[18,30,42,56].forEach((x,i)=>{for(const e of[-1,1])nyLine(SB(e*x,30),[e*x,3.36,26.6],[e*x,3.36,33.4],.5,i+(e>0?2:0))})}
 // ---- здания ----
""")
# нить нужна раньше, чем стоит её место в тексте: объявляем функцией
rep(" const nyLine=(B,p,q,sag,c0)=>{"," function nyLine(B,p,q,sag,c0){")
rep("if(k&&k<n)NYL.push([e[0],e[1]-.12,e[2],c0+k,.16]);o=e}};","if(k&&k<n)NYL.push([e[0],e[1]-.12,e[2],c0+k,.16]);o=e}}")
# тёплые огоньки по карнизам
rep("    if(!q.row&&g*K[2]>-.5&&GFXT!=='low')for(let r=A+.2;","    if(!q.row&&g*K[2]>-.5)for(let r=A+.25;r<Z-.1;r+=GFXT==='low'?.8:.52){const c=pt(r,g*(hw+ov+.1),y0-ov*s*.62-.06);B.box(c[0],c[1],c[2],.13,.17,.13,NYW,7,{m:Math.abs(K[2])>.5?17:21})}\n    if(!q.row&&g*K[2]>-.5&&GFXT!=='low')for(let r=A+.2;")
# фонари: еловый венок и красный бант
rep("B.box(x,3.1,z,.42,.09,.42,I,4).box(x,3.2,z,.24,.12,.24,I,4,{m:31})","if(NYR)B.box(x,2.5,z,.4,.13,.4,0x2c6a46,4).box(x,2.4,z+.21,.12,.16,.06,0xc8323a,4).box(x-.1,2.47,z+.21,.12,.1,.05,0xd8404a,4).box(x+.1,2.47,z+.21,.12,.1,.05,0xd8404a,4);B.box(x,3.1,z,.42,.09,.42,I,4).box(x,3.2,z,.24,.12,.24,I,4,{m:31})")
# сбор огней после стройки
rep("HBS=0;for(const k in CELLB)sc.add(CELLB[k].wmesh());if(NYR)snowUV(sc);","HBS=0;for(const k in CELLB)sc.add(CELLB[k].wmesh());if(NYR){snowUV(sc);sc.add(nyBulbs(NYL));SNF=nySnow(GFXT==='low'?240:GFXT==='mid'?440:760);sc.add(SNF)}")
rep("function follow(cam,off,k){const t=P.pos.clone().add(off);","// FOC: насколько взгляд камеры отведён от героя\nconst FOC={x:0,z:0};function follow(cam,off,k){const t=P.pos.clone().add(off);t.x+=FOC.x;t.z+=FOC.z;")
rep("mk('Рынок','stall','#b03a3a',0,7.5,30);","mk(NYR?'Новогодняя ёлка':'Рынок','stall','#b03a3a',0,NYR?9.3:7.5,30);")
rep("  onInv:()=>hud(),\n  update(dt){T+=dt;","  onInv:()=>hud(),leave(){FOC.x=FOC.z=0;nyNear=false;document.body.classList.remove('nytr')},\n  update(dt){T+=dt;")
rep("</style>","#ui-city .top{transition:opacity .45s}body.nytr #ui-city .top{opacity:0}\n</style>",1)
rep("let waterMap=null,cullT=0,","let waterMap=null,SNF=null,NYH=null,cullT=0,")
rep("G.push([5.6,1.5,78,5.5,0x9a62ff,1.3]);","G.push([5.6,1.5,78,5.5,0x9a62ff,1.3]);if(NYR){G.push([0,1,31.5,9.5,0xffb860,1.15],[0,1,33.5,5,0xff9a50,.5]);for(const e of NYL){const c=NYC[e[3]%5];G.push([e[0],0,e[2],2.3,c,.34]);H.push([e[0],e[1],e[2],.8,sd(c,.6)])}}")
# брызги фонтана зимой не летят, вместо них снегопад. У ёлки камера отходит назад, чтобы была видна звезда
rep("   if(Math.random()<dt*10)burst(sc,new V3(rnd(-.3,.3),5,30+rnd(-.3,.3)),0x9ad8ff,1,.8,2.6,.08,.7,6);if(Math.random()<dt*8){","   if(NYR)nyTick(dt);else if(Math.random()<dt*10)burst(sc,new V3(rnd(-.3,.3),5,30+rnd(-.3,.3)),0x9ad8ff,1,.8,2.6,.08,.7,6);if(!NYR&&Math.random()<dt*8){")
rep(" // дом закрывает обзор, если луч от камеры к герою,",""" // праздник каждый кадр: огоньки, снегопад и камера у ёлки
 let nyNear=false;function nyTick(dt){NYU.value=(NYU.value+dt)%3696;const u=SNF.material.uniforms,ins=houses.some(h=>h.ins&&h.op<.6)?0:.92;u.a.value+=(ins-u.a.value)*Math.min(1,dt*4);SNF.visible=u.a.value>.03;u.t.value=(u.t.value+dt)%7200;u.o.value.set(cam.position.x-24,0,cam.position.z-31);u.px.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360));{const k=sc.userData.dn&&sc.userData.dn.k||1;u.c.value.setRGB(.62+.38*k,.68+.32*k,.8+.2*k)}
  const x=P.pos.x,z=P.pos.z-30,q=Math.max(0,Math.min(1,(16-Math.hypot(x,z))/6))*Math.max(0,Math.min(1,(z+1)/4)),e=q*q*(3-2*q);off.y=14-.5*e;off.z=11+7*e;FOC.x=-x*.3*e;FOC.z=-Math.min(3.4,Math.max(0,z)*.4)*e;NYH.visible=sc.userData.hal.visible;NYH.material.color.copy(sc.userData.hal.material.color);if(e>.55!==nyNear){nyNear=e>.55;document.body.classList.toggle('nytr',nyNear)}}
 // дом закрывает обзор, если луч от камеры к герою,""")
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p3 ok',len(s))
