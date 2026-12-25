// ---- оружие в том же масштабе, без крестовин ----
const hSTL=TN(0xc9d2de),hWD=TN(0x7a4e2c),hGLD=TN(0xe0a83a),hLTH=TN(0x4e3020);
const hGrip=(v,y0,y1)=>{for(let y=y0;y<=y1;y++)for(let x=-1;x<=0;x++)for(let z=-1;z<=0;z++)v.s(x,y,z,((x+y+z)%3+3)%3?hLTH.b:hLTH.h)};
// светящийся камень: грани разной яркости, цвет не выгорает в белое
function hGlow(par,g,c,u){for(const q of g.m.values()){const n=HN(q[0],q[1],q[2]),top=!g.has(q[0],q[1]+1,q[2]);q[3]=top||n>.8?hMix(c,0xffffff,.62):n<.3?sd(c,.82):hMix(c,0xffffff,.16)}const mt=new THREE.MeshBasicMaterial({vertexColors:true}),m=new THREE.Mesh(vgeo(g,HZ,.02),mt);par.add(m);u.orb={set emissiveIntensity(v){mt.color.setScalar(.8+.11*v)}};return m}
const HZW={
 warrior(u,G,o){const v=VB();hGrip(v,-4,2);LCK(v,[[0,-5.4,0],[0,-6.6,0]],1.7,1.3,hGLD.b);LAY(v,3,4,y=>[0,0,3.3-(y-3)*.5,2.1,2],(x,y)=>y===3?hGLD.b:hGLD.l);
  // широкий клинок: обух тёмный, дол, светлая кромка дугой
  for(let y=5;y<=27;y++){const t=(y-5)/22,sp=-2+Math.round(1.5*Math.sin(t*2.4)-(t>.8?(t-.8)*2:0)),w=t<.78?3.4+1.6*Math.sin(t*2.6):Math.max(1,5*(1-(t-.78)/.24)),e=Math.round(sp+w);for(let x=sp;x<=e;x++){const c=x===e?0xf6fbff:x===e-1?hSTL.h:x===sp?hSTL.d:x===sp+1&&t<.7&&t>.06?hSTL.s:hSTL.b;v.s(x,y,0,c);if(x<e)v.s(x,y,-1,c)}}
  for(const y of[7,9,11])v.s(0,y,1,hGLD.l);
  const W=new THREE.Group();W.add(hMesh(v));W.rotation.set(PI/2,-PI/2,0);G.hR.add(W);u.W=W;
  // круглый щит: доски, стальной обод с заклёпками, умбон
  const q=VB(),R=9.6,C1=TN(o.shield||0x9c2f28),C2=TN(o.shield2||0xe4d3a8);for(let x=-10;x<=9;x++)for(let y=-10;y<=9;y++){const r=Math.hypot(x+.5,y+.5);if(r>R)continue;const z=Math.round(2.6*(1-(r/R)**2)),a=Math.atan2(y+.5,x+.5),k=Math.floor((a/PI*180+360+r*7)/45)%2;const c=r>R-1.5?hSTL.b:r>R-2.4?hSTL.d:r<3.1?hGLD.b:r>5.6&&r<6.7?hGLD.b:r<5.7?(((x%4)+4)%4===0?C1.s:C1.b):(((x%4)+4)%4===0?C1.d:C1.s);v0(q,x,y,z,c);if(r>R-1.5)v0(q,x,y,z+1,(Math.round(a*4)%2)?hSTL.h:hSTL.l);if(r<3.1)v0(q,x,y,z+1,r<1.6?hGLD.h:hGLD.l);if(r<1.7)v0(q,x,y,z+2,hGLD.h)}
  function v0(q,x,y,z,c){q.s(x,y,z,c).s(x,y,z-1,hWD.d)}
  const S=new THREE.Group();S.add(hMesh(q));S.rotation.y=PI/2-.3;S.position.set(4.6*HZ,1.5*HZ,1*HZ);G.hL.add(S);u.OH=[S]},
 mage(u,G,o){const v=VB();for(let y=-15;y<=20;y++){const x=Math.round(Math.sin(y*.32)*.55)-1;for(let i=0;i<2;i++)for(let z=-1;z<=0;z++)v.s(x+i,y,z,HN(x+i,y>>1,z)<.25?hWD.d:i&&!z?hWD.l:hWD.b)}
  for(const y of[-15,-14,-6,8,18])LAY(v,y,y,PF([[y,1.9,1.9]]),y===-14?hGLD.h:hGLD.b);hGrip(v,-3,3);
  for(let a=-215;a<=35;a+=4){const r=a*PI/180,t=Math.abs(a+90)/125,cx=Math.cos(r)*5.4,cy=25+Math.sin(r)*5.2,w=1.5-t*.9;LCK(v,[[cx,cy,0],[cx,cy,.01]],w,w,t>.8?hGLD.h:t>.4?hGLD.l:hGLD.b)}
  LCK(v,[[0,20,0],[0,21,0]],2.2,1.6,hGLD.b);
  const g=VB();for(let x=-3;x<=2;x++)for(let y=21;y<=30;y++)for(let z=-3;z<=2;z++)if(Math.abs(x+.5)*1.35+Math.abs(z+.5)*1.35+Math.abs(y+.5-26)*.72<=3.35)g.s(x,y,z,0);
  const W=new THREE.Group();W.add(hMesh(v));hGlow(W,g,0x3f9cff,u);W.rotation.set(.22,0,.14);W.position.set(-.4*HZ,-1*HZ,1.4*HZ);G.hR.add(W);u.W=W},
 hunter(u,G,o){const v=VB(),W2=TN(0x6a4226),V=TN(0x4f7a34);LCK(v,[[0,-21,1.6],[0,-19.5,-1.2],[0,-15,-.2],[0,-9,3.4],[0,-3,5.6],[0,3,5.6],[0,9,3.4],[0,15,-.2],[0,19.5,-1.2],[0,21,1.6]],1.25,1.25,(t,x,y,z)=>{const a=Math.abs(y+.5);return a<3?((y+z)%3?hLTH.b:hLTH.h):a>18.5?0xf0e2c0:a>17?hGLD.b:a>4&&a<6?hGLD.l:HN(1,y,z)<.25?W2.s:z>4?W2.l:W2.b});
  for(const s of[-1,1]){LCK(v,[[0,s*7,5.4],[0,s*10,6.4],[0,s*12.5,5]],.9,.4,V.b)}
  const B=new THREE.Group();B.add(hMesh(v));B.position.z=-2.6*HZ;G.hL.add(B);u.OH=[B];
  const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,21*HZ,1.4*HZ),new THREE.Vector3(0,0,1.4*HZ),new THREE.Vector3(0,-21*HZ,1.4*HZ)]),ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xf4eede}));ln.userData.ol=1;B.add(ln);u.bowS={ln,bm:B,L:21,rest:new THREE.Vector3(0,0,1.4*HZ)};
  const ar=VB();for(let y=-5;y<=14;y++)ar.s(0,y,0,0xa9814e);ar.s(0,15,0,hSTL.l).s(0,16,0,hSTL.h).s(0,17,0,0xffffff).s(-1,15,0,hSTL.b).s(1,15,0,hSTL.b).s(0,15,1,hSTL.b).s(0,15,-1,hSTL.b);for(let y=-5;y<=-2;y++){ar.s(-1,y,0,0xc8402e).s(1,y,0,0xc8402e).s(0,y,1,0xf0e8d8).s(0,y,-1,0xf0e8d8)}
  const A=new THREE.Group();A.add(hMesh(ar));A.rotation.x=PI/2;G.hR.add(A);u.W=A;
  // колчан за спиной
  const k=VB();LAY(k,-9,4,PF([[-9,2.2,1.9],[4,2.9,2.5]]),(x,y,z,dx)=>y===4||y===3?hGLD.b:y===-9||y===-3?hLTH.d:HN(x,y,z)<.12?W2.s:W2.b);for(const[x,z,h,c]of[[-1,0,8,0xc8402e],[0,-1,9,0xf0e8d8],[1,0,7,0x4f9a44],[0,1,8,0xc8402e],[-2,-1,7,0xf0e8d8]]){k.s(x,5,z,0xa9814e);for(let y=6;y<=h;y++)k.s(x,y,z,c).s(x,y,z-1,sd(c,.8))}
  const K=new THREE.Group();K.add(hMesh(k));K.position.set(-2.2*HZ,7*HZ,-7*HZ);K.rotation.z=.5;G.bd.add(K);u.quiv=K}
};
// ---- сборка ----
function hero2(c,E,ap,o){o=o||{};const P=HZP[o.p||'a'],K=TSK(ap.sk),ho={K,H:TN(ap.hc),ic:ap.ec,sty:ap.h,brow:ap.brow||0,P};
 const g=new THREE.Group(),root=new THREE.Group(),up=new THREE.Group(),mat=VM({roughness:.78}),u={up,upY:P.hip*HZ,s:HZ};g.add(root);up.position.y=u.upY;root.add(up);
 const put=(par,x,y,z,v)=>{const q=grp(x*HZ,y*HZ,z*HZ);if(v&&v.m.size){hEdge(v);q.add(hMesh(v,mat));q.userData.vox=v}par.add(q);return q},mk=f=>{const v=VB();f(v);return v};
 const A=s=>E[s]?HZA[E[s].a]:null,CH=A('chest'),HD=A('head'),HN2=A('hands'),LG=A('legs'),FT=A('feet'),robe=CH&&CH.skirt;
 for(const sg of[-1,1]){const S=sg<0?'R':'L';
  const T=put(root,3.35*sg,P.hip,0,hMir(mk(v=>LG?LG.leg(v,E.legs,ho,sg):hLegU(v,ho)),sg));
  const N=put(T,0,-P.th,0,hMir(mk(v=>{if(LG)LG.shin(v,E.legs,ho,sg);else hLegS(v,ho);if(FT)FT.boot(v,E.feet,ho,sg);else if(LG)hLegB(v,ho)}),sg));u['l'+S]=T;u['k'+S]=N;
  if(o.p==='b')N.children.forEach(m=>{m.scale.y=(P.hip-P.th)/10});
  const U=put(up,P.ax*sg,P.sh,0,hMir(mk(v=>{if(CH&&CH.arm)CH.arm(v,E.chest,ho,sg);else hArmU(v,ho)}),sg));
  const F=put(U,0,-P.ua,0,hMir(mk(v=>{hArmF(v,ho);if(CH&&CH.sleeve)CH.sleeve(v,E.chest,ho,sg);if(HN2)HN2.hand(v,E.hands,ho,sg)}),sg));u['a'+S]=U;u['e'+S]=F;
  const H=grp(0,-7.6*HZ,0);F.add(H);u['h'+S]=H}
 u.bd=put(up,0,0,0,mk(v=>{hBody(v,ho);if(CH)CH.chest(v,E.chest,ho)}));if(o.p==='b')u.bd.children.forEach(m=>{m.scale.y=12.6/12});
 u.hd=put(up,0,P.sh+2,.4,mk(v=>{hFace(v,ho);if(!HD)hHair(v,ho);else hUnder(v,ho,E.head);if(ap.b)hBeard(v,ho);if(HD)HD.head(v,E.head,ho)}));u.hd.scale.setScalar(P.hs);
 if(robe){u.skF=put(up,0,0,0,mk(v=>CH.skirt(v,E.chest,ho,1)));u.skB=put(up,0,0,0,mk(v=>CH.skirt(v,E.chest,ho,-1)))}
 if(E.back){const v=VB(),n=P.hip+P.sh-7;hCape(v,E.back,n);hEdge(v,.08);const seg=Math.ceil((n+1)/4),B=[0,1,2,3].map(()=>VB());for(const[x,y,z,cc]of v.m.values()){const i=Math.max(0,Math.min(3,Math.floor(-y/seg)));B[i].s(x,y+i*seg,z,cc)}const G0=grp(0,(P.sh+1)*HZ,-(CH?6.2:4.6)*HZ);up.add(G0);u.capeS=[];let par=G0;B.forEach((b,i)=>{const q=grp(0,i?-seg*HZ:0,0);if(b.m.size)q.add(hMesh(b,mat));par.add(q);u.capeS.push(q);par=q});u.cape=u.capeS[0];u.ca=[0,0,0,0];u.cv=[0,0,0,0]}
 Object.assign(u,{t:0,run:0,sw:0,cs:0,hi:0,fl:0,air:0,land:0,mats:[mat],cls:c.id,naked:true,root,rb:0});g.userData=u;if(HZW[c.id]&&o.weapon!==false)HZW[c.id](u,Object.assign({G},u),o);return g}
// под шлемом и капюшоном видна только чёлка и длинные волосы сзади
function hUnder(v,o,L){const w=VB();hHair(w,o);for(const[x,y,z,c]of w.m.values()){if(L.a==='cloth'){if(y>13)continue}else if(L.a==='plate'){if(z<5||y>10||y<6)continue}else if(z<3||y>13)continue;v.s(x,y,z,c)}}
function hLegB(v,o){const w=VB();hLegS(w,o);for(const[x,y,z,c]of w.m.values())if(y<=-3)v.s(x,y,z,c)}
