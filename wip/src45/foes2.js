// ножки насекомых: по n с каждой стороны, у каждой свой угол и своя фаза шага
const BUGL=(R,n,x,y,z0,dz,sp,lv,s)=>{const legs=R.u.legs=[];for(const k of[1,-1])for(let i=0;i<n;i++){const q=R.j(R.bd,k*x*s,y*s,(z0-i*dz)*s);R.m(q,k>0?lv:mirX(lv),s);q.rotation.y=(i-(n-1)/2)*sp*k;q.userData.b=q.rotation.y;q.userData.ph=i*1.6+(k>0?0:PI);legs.push(q)}};
// точки, ровно разложенные по шару, и плиты между ними: [расстояние до шва, номер плиты]
const SPH=(n,q=1)=>Array.from({length:n},(_,i)=>{const y=1-(i+.5)*2/n,r=Math.sqrt(1-y*y),a=i*2.39996+q*1.7+HN(i,q,3)*.9;return[Math.cos(a)*r,y+(HN(i,q,7)-.5)*.2,Math.sin(a)*r]});
const PLT=(P,cx,cy,cz,rx,ry,rz)=>(x,y,z)=>{let X=(x+.5-cx)/rx,Y=(y+.5-cy)/ry,Z=(z+.5-cz)/rz;const l=Math.hypot(X,Y,Z)||1;X/=l;Y/=l;Z/=l;let a=9,b=9,k=0;P.forEach((p,i)=>{const d=Math.hypot(X-p[0],Y-p[1],Z-p[2]);if(d<a){b=a;a=d;k=i}else if(d<b)b=d});return[b-a,k]};
// светящийся глаз: точки [x,y,цвет] ложатся на поверхность с обеих сторон лица
const GEY=(v,g,L,zm=16)=>{for(const[x,y,c]of L)for(const X of[x,-x-1]){let z=zm;while(z>-6&&!v.has(X,y,z))z--;if(z>-6)g.s(X,y,z,c)}};
const TWO=(v,L,out,zm=16)=>{for(const[x,y,c]of L)for(const X of[x,-x-1]){let z=zm;while(z>-6&&!v.has(X,y,z))z--;if(z>-6)v.s(X,y,z+(out||0),c)}};
// перепонка крыла веером от сустава: концы пальцев [угол, длина], между ними края выгнуты внутрь
const FAN=(v,F,M,B,sc=3)=>{const m=Math.ceil(Math.max(...F.map(f=>f[1])))+1;for(let x=-m;x<=m;x++)for(let z=-m;z<=m;z++){const X=x+.5,Z=z+.5,r=Math.hypot(X,Z);let a=Math.atan2(-Z,X);if(a<-PI/2)a+=PI*2;for(let i=0;i<F.length-1;i++){const[a0,l0]=F[i],[a1,l1]=F[i+1];if(a<Math.min(a0,a1)||a>Math.max(a0,a1))continue;const t=(a-a0)/(a1-a0),L=l0+(l1-l0)*t-sc*Math.sin(PI*t);if(r>L)continue;v.s(x,0,z,r>L-1.3?M.l:t>.3&&t<.7?M.b:M.s)}
 for(const[q,l]of F){const d=Math.abs(Math.sin(a-q))*r;if(d<.62&&r<l+.4&&Math.cos(a-q)>0){v.s(x,0,z,r>l-2?B.l:B.b)}}}return v};

// слизень: прозрачное желе, внутри ядро и проглоченные вещи. Взрывной покрыт корой, под ней жар
function slime2(col,bomb){const R=RIG('hop',{transparent:true,opacity:bomb?.98:.66,roughness:.2}),s=HZ,T=TN(col),O=VM({roughness:.3}),bd=R.bd,put=(v,m,na)=>{const G=vgeo(v,s,na?0:.03,na),q=new THREE.Mesh(G,m);if(m!==MGL)q.castShadow=q.receiveShadow=true;bd.add(q);return G};
 const PR=y=>13.4*Math.pow(Math.max(0,1-Math.pow(Math.max(0,y-1)/19.6,2.5)),.46),J=VB(),F=VB(),G=VB(),C=VB(),K0=VB(),pl=PLT(SPH(20,3),0,7,0,13,14,13);
 for(let y=0;y<=20;y++)for(let x=-16;x<16;x++)for(let z=-16;z<16;z++){const a=Math.atan2(z+.5,x+.5),r=Math.hypot(x+.5,z+.5),R0=PR(y)*(1+(y<4?(4-y)*.018:0)*Math.sin(a*5+1));if(r>R0)continue;
  if(bomb){if(r<R0-1.6&&y<18)continue;const q=z>0?((x+.5)/7.8)**2+((y-9)/5.6)**2:9;let[d,k]=pl(x,y,z);if(q<1.32){d=q<1?1:.02;k=3}if(d<.082)G.s(x,y,z,d<.04?0xffd66a:0xff8a2a);J.s(x,y,z,d<.082?0:HN(k,1,2)<.3?0x5a3634:HN(x>>1,y>>1,z>>1)<.2?0x34201f:0x45292a)}
  else J.s(x,y,z,y===0?T.d:hMix(T.s,T.l,Math.min(1,y/16)))}
 const fr=(x,y)=>{let z=16;while(z>-3&&!J.has(x,y,z))z--;return z},f2=(L,V)=>{for(const[x,y,c]of L)for(const X of[x,-x-1])V.s(X,y,fr(X,y),c)};
 if(!bomb){ // завиток на макушке, капли рядом
  LCK(J,[[0,18.6,0],[.4,21.6,0],[-1.6,24.4,-.4],[-4,23.6,-.8]],3.4,1,T.l);for(const[x,z,r]of[[16,5,2.2],[-15,-9,2.2],[9,-16,1.5]]){LAY(J,0,0,()=>[x,z,r,r,2],T.s);if(r>2)hB(J,x-1,1,z-1,2,1,2,T.l)}
  ELL(K0,0,8,-2,5.2,4.6,5.2,(x,y,z)=>y>9?hMix(col,0xffffff,.62):hMix(col,0xffffff,.36));for(const[x,y,z,w]of[[-8,12,-2,2],[6,14,-3,2],[-3,16,-2,1],[8,6,2,1],[-9,6,-4,2],[4,17,1,1],[-6,15,2,1]])hB(K0,x,y,z,w,w,w,hMix(col,0xffffff,.7));
  const BN=TN(0xf8eed6),GD=TN(0xf4c444);LCK(C,[[-7,4,4],[-3,6.4,6.4],[1.4,8.6,5.4]],1.2,1.2,()=>BN.b);for(const[x,y,z]of[[-9,3,2],[-7,2,3],[1,9,4],[2,7,4]])hB(C,x,y,z,2,2,2,BN.l);LAY(C,3,3,()=>[6,3.4,3,3,2],GD.l);LAY(C,2,2,()=>[6,3.4,3,3,2],GD.s);LAY(C,14,14,()=>[-4,-1.4,2.5,2.5,2],GD.l);LAY(C,13,13,()=>[-4,-1.4,2.5,2.5,2],GD.s);
  // лицо: большие тёмные глаза с бликом, хмурые брови, рот с клыком
  const E=0x1a1422,E2=hMix(col,0x1a1422,.6);f2([[3,8,E2],[4,8,E2],[2,9,E],[3,9,E],[4,9,E],[5,9,E2],[2,10,E],[3,10,E],[4,10,E],[5,10,E],[2,11,E],[3,11,E],[4,11,E],[5,11,E],[3,12,E],[4,12,E],[5,12,E]],F);
  for(const[x,y]of[[2,11],[3,11],[2,10],[-5,11],[-4,11],[-5,10]])F.s(x,y,fr(x,y),0xffffff);for(const[x,y]of[[4,9],[-3,9]])F.s(x,y,fr(x,y),hMix(col,0xffffff,.45));
  for(const k of[0,1]){const L=[[1,12],[2,12],[2,13],[3,13],[4,13],[4,14],[5,14]].map(([x,y])=>[k?x:-x-1,y]),Z=Math.max(...L.map(q=>fr(q[0],q[1])));for(const[x,y]of L)for(let z=fr(x,y);z<=Z+1;z++)F.s(x,y,z,y>13?T.s:T.d)}
  for(let x=-3;x<=2;x++)F.s(x,6,fr(x,6),0x3a1626);for(let x=-2;x<=1;x++)F.s(x,5,fr(x,5),x===-2?0x3a1626:0xd8586a);for(const x of[-3,2])F.s(x,6,fr(x,6),0xfffbf0).s(x,5,fr(x,5),0xfffbf0);f2([[6,7,hMix(col,0xff9ab0,.55)],[7,7,hMix(col,0xff9ab0,.55)]],F);
  // мягкий блик слева сверху
  for(let y=12;y<=16;y++)for(const q of J.m.values())if(q[1]===y&&!J.has(q[0]-1,y,q[2]+1)){const a=Math.atan2(q[2]+.5,q[0]+.5);if(a>2.2+(16-y)*.09&&a<2.75+(16-y)*.05)q[3]=hMix(col,0xffffff,.62)}}
 else{ // злые глаза-щели, зубастая пасть и фитиль
  f2([[2,9,0xffc23a],[3,9,0xffe88a],[4,9,0xffc23a],[2,10,0xffe88a],[3,10,0xfff6c8],[4,10,0xffe88a],[5,10,0xffc23a],[4,11,0xffe88a],[5,11,0xffd24a]],G);f2([[1,11,0x241416],[2,11,0x241416],[3,12,0x241416],[4,12,0x241416],[5,13,0x241416],[6,13,0x241416],[3,11,0x241416]],J);for(const[x,y]of[[1,11],[2,12],[3,12],[4,13],[5,13]])for(const X of[x,-x-1])J.s(X,y,fr(X,y)+1,0x2a181a);
  for(let x=-5;x<=4;x++){const e=Math.abs(x+.5)>3.6?1:0;G.s(x,6+e,fr(x,6+e),0xffd86a);if(!e)G.s(x,5,fr(x,5),0xffa03a)}for(const x of[-4,-2,1,3])J.s(x,6,fr(x,6)+1,0x2a181a);for(const x of[-3,0,2])J.s(x,5,fr(x,5)+1,0x2a181a);
  for(const[a,y,q]of[[.9,17,3],[3.5,16,3.4],[5,15,3.2],[2.6,2.6,3]]){const r=PR(y)-1;ELL(J,Math.cos(a)*r,y,Math.sin(a)*r,q,q*.8,q,(x,Y,z)=>HN(x,Y,z)<.25?0x5a3634:0x34201f)}
  const RP=TN(0xb8935a);LAY(C,20,22,PF([[20,3.6,3.6],[22,2.8,2.8]],2.4),(x,y)=>y===20?0x54505e:y===22?0x8c8898:0x6e6a7a);LCK(C,[[0,22,0],[.6,25,0],[3,27,.4],[5.4,26.4,1]],1.25,.95,(t,x,y,z)=>(x+y+z)&1?RP.b:RP.s);
  ELL(G,6.6,26.4,1.2,2.2,2.2,2.2,(x,y,z,q)=>q<.35?0xfffbe0:0xffd24a);for(const[x,y,z]of[[9,27,1],[7,29,1],[5,28,3],[8,25,3],[6,24,-1]])G.s(x,y,z,0xffa03a)}
 for(const V of[F,G])for(const q of V.m.values())J.s(q[0],q[1],q[2],null);if(bomb)hEdge(J,.1);if(K0.m.size)put(K0,MGL,1);if(C.m.size)put(hEdge(C),O);
 const g=put(J,R.mat,!bomb);if(!bomb){const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<n.length;i+=3){let x=p[i]/s,y=(p[i+1]/s-5)*.8,z=p[i+2]/s;const l=Math.hypot(x,y,z)||1;x=n[i]*.35+x/l;y=n[i+1]*.35+y/l;z=n[i+2]*.35+z/l;const q=Math.hypot(x,y,z)||1;n[i]=x/q;n[i+1]=y/q;n[i+2]=z/q}}
 if(F.m.size)put(F,O);if(G.m.size)put(G,MGL);return R.g}

function bat2(){const R=RIG('fly'),s=HZ,{u,bd}=R,F=TN(0x6b5790),D=TN(0x43365c),L=TN(0xcdb2c0),M=TN(0xb0506e),J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),PK=0xe898a4;
 dr(bd,(v,g)=>{ELL(v,0,5.6,0,7.4,7,6.7,(x,y,z)=>HN(x>>1,y>>1,z>>1)<.13?(y>9?F.b:F.s):y>9?F.l:y<1?D.b:F.b);
  // светлая мордочка и воротник прядями
  for(let x=-4;x<=3;x++)for(let y=1;y<=6;y++){const q=((x+.5)/4.2)**2+((y+.5-3.6)/3)**2;if(q<1)hFr(v,x,y,q>.7?L.s:L.b)}
  for(const[x,w,h]of[[-4,3,3],[1,3,3],[-1,2,4]])for(let j=0;j<h;j++)hB(v,x+(j>h-2&&w>2?1:0),1-j,3-(j>>1),j>h-2&&w>2?1:w,1,2,j>h-2?L.s:L.b);
  ELL(v,0,3.4,6,2.4,1.6,2.1,L.l);hB(v,-1,4,7,2,1,1,0x5a2a3c);for(const x of[-2,-1,0,1])hFr(v,x,2,0x4a1c2c);for(const x of[-2,1])v.s(x,1,6,0xfffbf0).s(x,0,6,0xf0e6d0);
  const E=0x2a1c34;TWO(v,[[1,7,E],[1,8,E],[2,6,E],[3,5,E],[4,5,E],[5,6,E],[6,7,E],[6,8,E],[5,9,E],[2,9,E],[3,10,E],[4,10,E],[2,7,E],[2,8,E],[3,6,E],[4,6,E],[3,7,E],[4,7,E],[5,7,E],[3,8,E],[4,8,E],[5,8,E],[3,9,E],[4,9,E]]);GEY(v,g,[[2,7,0xffa02a],[3,6,0xffa02a],[4,6,0xffa02a],[4,7,0xffcf4a],[5,7,0xffb83a],[2,8,0xffcf4a],[3,8,0xfff6c0],[4,8,0xffe06a],[5,8,0xffcf4a],[3,9,0xfff0a0],[4,9,0xffe06a]]);
  TWO(v,[[1,9,D.b],[2,10,D.b],[3,11,D.b],[4,11,D.b],[5,10,D.b]],1);
  // уши: большие, внутри розовые, у левого надорван край
  for(const k of[0,1])for(let j=0;j<11;j++){const w=[6,6,6,6,5,5,4,4,3,2,1][j],x0=[1,1,2,2,3,3,4,4,5,6,7][j];for(let i=0;i<w;i++){if(!k&&j>5&&j<8&&i===w-1)continue;const X=k?x0+i:-x0-i-1;v.s(X,11+j,0,i>0&&i<w-1&&j<8?hMix(PK,F.b,j*.05):i===w-1?F.l:F.b);v.s(X,11+j,-1,F.s);if(j<5)v.s(X,11+j,-2,D.b)}}
  LCK(v,[[0,12,1],[0,14.5,0],[1,16,-2]],1.5,.6,F.l);for(const k of[-1,1]){const x=k<0?-4:2;hB(v,x,-3,1,2,3,2,D.l);for(const e of[0,1])v.s(x+e,-4,2,0xe8dcc8).s(x+e,-3,3,D.b)}});
 const w1=v=>{for(let x=0;x<13;x++){const d=10+x*.2-2.8*Math.sin(PI*x/12);for(let z=0;z<d;z++)v.s(x,0,-z,z>d-1.6?M.l:(x>3&&x<9)?M.b:M.s)}for(let x=0;x<13;x++)hB(v,x,0,0,1,2,2,x&1?D.l:D.b);for(let i=0;i<=11;i++)v.s(Math.round(12-i*.62),0,-i,D.b)},
  w2=v=>{FAN(v,[[PI/2,12.6],[1.06,14.4],[.56,15.4],[.04,17]],M,D,3.2);for(let i=0;i<4;i++)v.s(0,1+(i>>1),1+i,i>1?0xf0e6d0:D.l).s(-1,1+(i>>1),1+i,i>1?0xd8ccb8:D.l)};
 for(const k of[1,-1]){const a=J(bd,k*5.4,8,-.5),b=J(a,k*12,0,0);dr(a,w1,k,.08);dr(b,w2,k,.08);u[k>0?'wL':'wR']=a;u[k>0?'wL2':'wR2']=b}return R.g}

function spider2(){const R=RIG('bug'),s=HZ,{bd}=R,dr=FPT(R,s),B=TN(0x54446e),D=TN(0x352a4c),O=TN(0xe4643a);
 dr(bd,(v,g)=>{const n=(x,y,z)=>HN(x>>1,y>>1,z>>1);
  // брюшко: тёмный низ, по спине три рыжих угла остриём вперёд
  ELL(v,0,11,-11.6,8.8,8.3,10.2,(x,y,z)=>{const X=Math.abs(x+.5),t=z+11.6-X*.85+20,q=((t%5.4)+5.4)%5.4;return y>11&&X<6.6-Math.abs(z+12)*.28&&q<2.1&&z<-4&&z>-20?(q<.8?O.l:O.b):y<6?D.s:n(x,y,z)<.15?B.s:y>16?B.l:B.b});
  for(const[x,z]of[[-6,-10],[5,-10],[-7,-14],[6,-14],[-5,-18],[4,-18],[-2,-20],[1,-20],[-4,-7],[3,-7]]){let y=22;while(y>4&&!v.has(x,y,z))y--;v.s(x,y+1,z,D.b).s(x,y+1,z-1,D.b).s(x,y+2,z-2,B.l)}
  for(const x of[-2,1])hB(v,x,8,-23,1,2,2,D.b);
  // головогрудь со щитком
  LAZ(v,-4,2,PZ([[-4,8,2.4,2.4],[-1,8,4.6,3.8],[2,7.8,6.1,4.9]],2.4),(x,y,z,X,Y)=>Y<-.3?D.b:B.s);LAZ(v,2,9,PZ([[2,7.8,6.2,5],[5,7.6,5.8,4.8],[9,7.2,4.3,3.9]],2.5),(x,y,z,X,Y)=>Y<-.35?D.b:Y>.55?(Math.abs(x+.5)<1.2?B.h:B.l):n(x,y,z)<.14?B.s:B.b);
  // челюсти и клыки
  for(const k of[0,1]){const X=q=>k?q:-q-1;for(let x=1;x<4;x++)for(let y=2;y<7;y++)for(let z=8;z<11;z++){if(x===3&&(y===2||z===10))continue;v.s(X(x),y,z,y>5?O.l:x===1?O.s:O.b)}v.s(X(1),1,9,0xf8eed8).s(X(1),1,10,0xf8eed8).s(X(2),1,9,0xe0d2b4).s(X(1),0,9,0xfffaf0).s(X(2),0,9,0xf0e4cc).s(X(1),-1,9,0xfffaf0);LCK(v,[[X(4)+.5,6,7],[X(6)+.5,6.5,10],[X(6)+.5,3,12.6]],1.2,.7,(t)=>t>.75?O.b:t>.4?B.l:B.s)}
  // глаза: два больших и четыре малых
  TWO(v,[[0,7,D.d],[1,7,D.d],[2,7,D.d],[3,7,D.d],[0,8,D.d],[3,8,D.d],[0,9,D.d],[3,9,D.d],[0,10,D.d],[1,10,D.d],[2,10,D.d],[3,10,D.d],[4,8,D.d],[4,10,D.d],[5,9,D.d]]);GEY(v,g,[[1,8,0xff3a2a],[2,8,0xff5a3a],[1,9,0xff6a4a],[2,9,0xffc0a0],[4,9,0xff5a3a],[1,11,0xff6a4a]])},1,.1);
 const l=hEdge(LCK(VB(),[[0,0,0],[5.4,6.6,0],[9.4,8.4,0],[13,2.6,0],[16.6,-7.2,0]],1.75,.75,(t,x,y)=>t>.93?0x1e1828:t<.1?D.b:(t>.36&&t<.5)?O.b:(t>.68&&t<.78)?O.s:y>6?B.l:t>.5?B.s:B.b),.13);BUGL(R,4,4.4,7.4,6.4,3.4,.44,l,s);return R.g}

function shroom2(){const R=RIG('shroom'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),W=TN(0xf0e0bd),C=TN(0xd23f3a),P=TN(0xfcf2dc),M=TN(0x6f9c40),TL=[0x7affc8,0xb0ffe0],
  RC=PF([[16,17,17],[17,17.9,17.9],[20,17.7,17.7],[23,16.2,16.2],[26,13.6,13.6],[29,9.8,9.8],[31,6.4,6.4],[32,3.4,3.4]],2);
 dr(bd,(v,g)=>{LAY(v,-1,19,PF([[-1,7.4,7],[1,9.2,8.8],[6,9.2,8.7],[12,7.6,7.2],[19,6.4,6.2]],2.2),(x,y,z)=>{const a=Math.round(Math.atan2(z+.5,x+.5)*7);return y<1?W.d:((a%4)+4)%4===0?W.s:HN(x>>1,y>>1,z>>1)>.9?W.l:W.b});
  // юбка под шляпкой с волнистым краем
  for(let x=-13;x<13;x++)for(let z=-13;z<13;z++){const a=Math.atan2(z+.5,x+.5),r=Math.hypot(x+.5,z+.5),e=10.6+Math.sin(a*9)*.9;if(r<6.6||r>e)continue;const y=15-Math.floor(Math.max(0,r-7)*.62);v.s(x,y,z,r>e-1.2?C.l:P.b);if(r>e-1.2)v.s(x,y-1,z,C.s)}
  // шляпка: загнутый край, снизу пластинки
  for(let y=16;y<=32;y++){const r0=RC(y)[2];for(let x=-18;x<18;x++)for(let z=-18;z<18;z++){const r=Math.hypot(x+.5,z+.5);if(r>r0||y<18&&r<15.2)continue;const a=Math.atan2(z+.5,x+.5);if(y===18&&r<15.2){v.s(x,y,z,(Math.floor((a+PI)*13)&1)?W.s:W.d);continue}v.s(x,y,z,y<=16?C.d:y===17?C.s:y>28?C.l:HN(x>>2,y>>1,z>>2)<.2?C.s:HN(x>>2,y>>1,z>>2)>.84?C.l:C.b)}}
  // бородавки на шляпке
  for(const[a,y,r]of[[1.35,24,3.3],[.35,21,2.5],[2.5,21.5,2.7],[3.6,25,3.1],[4.7,22,3],[5.6,25.5,2.8],[1.9,29.5,2.4],[4.2,30,2.6],[.75,28,1.9],[1.75,19.6,1.8],[3,19.6,1.7],[5.2,19.4,1.7],[.9,19.4,1.6]]){const q=RC(y)[2]-r*.35;ELL(v,Math.cos(a)*q,y,Math.sin(a)*q,r,r*.8,r,(x,Y,z)=>v.has(x,Y,z)||Math.hypot(x+.5,z+.5)>RC(Math.min(32,Y))[2]-1.4?(Y>y+r*.25?P.l:Y<y-r*.35?P.s:P.b):null)}
  // мох и светящиеся грибки на макушке
  const mn=(x,y,z,h,r)=>{hB(v,x-1,y,z-1,2,h,2,W.l);ELL(g,x,y+h,z,r,r*.75,r,(X,Y,Z)=>Y<y+h?null:Y>y+h+r*.35?TL[1]:TL[0])};mn(-9,27,-3,5,3.2);mn(-4,29,-8,4,2.4);mn(10,25,-6,5,2.6);
  for(let x=-16;x<0;x++)for(let z=-14;z<2;z++)if(HN(x>>1,2,z>>1)<.5)for(let y=32;y>21;y--)if(v.has(x,y,z)){if(Math.hypot(x+9,z+5)<5.4)v.s(x,y,z,HN(x,y,z)<.3?M.l:M.b);break}
  for(let i=0;i<9;i++){const a=i*.7+.4,x=Math.floor(Math.cos(a)*(12+i%3)),z=Math.floor(Math.sin(a)*(12+i%3));g.s(x,17,z,0x9affa0);if(i%2)g.s(x,16,z,0x7aff8a)}
  // лицо на ножке
  const E=0x2c1a20;TWO(v,[[2,7,E],[3,7,E],[4,7,E],[1,8,E],[2,8,E],[3,8,E],[4,8,E],[5,8,E],[1,9,E],[2,9,E],[3,9,E],[4,9,E],[5,9,E],[2,10,E],[3,10,E],[4,10,E],[5,10,E],[4,11,E],[5,11,E]]);GEY(v,g,[[2,8,0xffb43a],[3,8,0xffd65a],[4,8,0xffb43a],[2,9,0xffd65a],[3,9,0xfff6b0],[4,9,0xffd65a],[3,10,0xffe27a],[4,10,0xffd65a]]);
  TWO(v,[[0,9,W.d],[1,10,W.d],[2,11,W.d],[3,12,W.d],[4,12,W.d],[5,12,W.d]],1);TWO(v,[[6,6,0xf0a890],[5,6,0xf0a890],[5,5,0xe8a088]]);
  for(let x=-4;x<=3;x++){hFr(v,x,4,E);if(Math.abs(x+.5)<3)hFr(v,x,3,x&1?E:0x8a3038)}for(const x of[-3,2])hFr(v,x,4,0xfffaf0,1);for(const x of[-2,1])hFr(v,x,3,0xfffaf0);
  hB(v,-9,-1,3,3,2,3,M.b);hB(v,6,-1,-6,3,3,3,M.s);v.s(-8,1,5,M.l).s(7,2,-5,M.l)},1,.1);
 for(const k of[1,-1]){const a=J(bd,k*8.2,10,1.2);dr(a,v=>{LAY(v,-7,1,PF([[-7,2.3,2.4],[-4,2.1,2.2],[1,2.3,2.4]],2.3),(x,y)=>y<-5?W.l:W.b);LAY(v,-9,-7,PF([[-9,1.9,2.4,.3],[-7,2.7,3,.2]],2.4),W.l);for(const z of[-2,0,2])hB(v,-1,-11,z,2,2,1,W.b);ELL(v,2.4,-5,3,1.8,1.8,1.6,W.l)},k);a.rotation.z=k*.5;u[k>0?'aL':'aR']=a;
  const f=J(R.g,k*4.4,4,0);dr(f,v=>{LAY(v,-4,0,PF([[-4,3.7,5,.9],[-2,3.4,4.4,.6],[0,2.8,3.2]],2.5),(x,y,z)=>y===-4?W.d:y>-1?W.b:W.s);for(const x of[-3,-1,1])v.s(x,-3,5,W.l).s(x+1,-4,5,W.d)},k);u[k>0?'fL':'fR']=f}bd.position.y=.14;return R.g}

function imp2(){const R=RIG('imp'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),S=TN(0xdc4632),D=TN(0x8c2430),B=TN(0xf4a662),H=TN(0x46323a),GD=TN(0xe6b444),CL=TN(0x54304a),M=TN(0x9c2a34),
  sk=(x,y,z)=>{const n=HN(x,y,z);return n<.05?S.s:n>.95?S.l:S.b},FL=t=>t<.25?0xfff4b8:t<.55?0xffd05a:t<.8?0xff9a3a:0xff6a2a;
 dr(bd,(v,g)=>{LAY(v,7,19,PF([[7,4.2,3.4],[9,5.1,4.3,.3],[12,5.3,4.6,.5],[15,4.9,4],[18,4.4,3.4],[19,3,2.6]],2.6),(x,y,z)=>z>1&&Math.abs(x+.5)<3.2-(y>14?(y-14)*.6:0)&&y>8?(y%3===0?B.s:y>13?B.l:B.b):sk(x,y,z));
  LAY(v,8,9,PF([[8,5.6,4.7,.2],[9,5.7,4.8,.2]],2.6),(x,y)=>y===9?H.l:H.b,1.4);hPlq(v,-2,7,4,4,(x,y)=>(x===-2||x===1)&&(y===7||y===10)?null:y>8?GD.l:GD.b,1);g.s(-1,8,7,0xff9a3a).s(0,8,7,0xffc05a).s(-1,9,7,0xffc05a).s(0,9,7,0xffe08a);
  for(let x=-3;x<=2;x++){const h=4+Math.floor(HN(x,3,1)*3);for(let y=0;y<h;y++){v.s(x,7-y,4,y>h-2?CL.d:x&1?CL.s:CL.b);v.s(x,7-y,-5,y>h-2?CL.d:CL.s)}}
  // шипы вдоль спины
  for(const y of[11,14,17])hB(v,-1,y,-6,2,2,2,D.b),v.s(-1,y+1,-7,D.l).s(0,y+1,-7,D.l);
  // ожерелье из клыков
  LAY(v,18,18,PF([[18,4.9,4]],2.6),H.b,1.3);for(const x of[-3,-1,1])hB(v,x,16,4,1,2,1,(X,y)=>y===16?0xfff8e8:0xe8dcc0)});
 const h=u.hd=J(bd,0,19,.4);dr(h,(v,g)=>{const hd=(x,y,z,o)=>{const a=(7.7+o)*(y<4?1-.07*(4-y):1);return(Math.abs(x+.5)/a)**2.8+(Math.abs(y+.5-5.8)/(5.9+o))**2.8+(Math.abs(z+.5)/(6.5+o))**2.8<=1};
  for(let x=-9;x<=8;x++)for(let y=0;y<=12;y++)for(let z=-8;z<=7;z++)if(hd(x,y,z,0))v.s(x,y,z,y<2?S.s:sk(x,y,z));
  // глаза с щелью, тяжёлые брови, ухмылка до ушей
  const E=0x2a0f16;TWO(v,[[1,5,E],[2,4,E],[3,4,E],[4,4,E],[5,5,E],[1,6,E],[2,5,E],[3,5,E],[4,5,E],[5,6,E],[2,6,E],[3,6,E],[4,6,E],[3,7,E],[4,7,E],[5,7,E],[6,7,E],[2,7,E]]);GEY(v,g,[[2,5,0xffc83a],[4,5,0xffc83a],[2,6,0xffe66a],[4,6,0xffe66a],[3,4,0xffa82a],[4,7,0xfff4a8],[5,7,0xffe66a],[5,6,0xffc83a]]);
  TWO(v,[[1,7,D.b],[2,8,D.b],[3,8,D.b],[4,9,D.b],[5,9,D.b],[6,9,D.s],[3,9,D.b]],1);TWO(v,[[0,4,S.l]],1);hFr(v,-1,3,D.s,1);hFr(v,0,3,D.s,1);
  for(let x=-5;x<=4;x++){const o=Math.abs(x+.5)>3.6?1:0;hFr(v,x,1+o,E);hFr(v,x,2+o,x&1?0xfffaf0:0xe8dcc0)}for(const x of[-5,4])hFr(v,x,3,D.s);for(const x of[-3,2])hFr(v,x,1,0xfffaf0,1);
  hB(v,-1,-2,4,2,2,2,S.s);v.s(-1,-3,5,H.b).s(0,-3,5,H.b);
  // рога с раскалёнными кончиками, уши, пламя вместо волос
  for(const k of[-1,1]){LCK(v,[[4.6*k,10.6,1.6],[7.6*k,13.6,1.4],[8.8*k,17.4,.4],[6.6*k,21,0]],2.1,.75,(t,x,y,z)=>t>.84?null:((Math.floor(t*12))%3===0)?H.s:t>.6?H.l:H.b);LCK(g,[[4.6*k,10.6,1.6],[7.6*k,13.6,1.4],[8.8*k,17.4,.4],[6.6*k,21,0]],2.1,.75,t=>t>.84?(t>.93?0xffe08a:0xff9a4a):null);
   for(let i=0;i<=8;i++){const t=i/8,H2=3.4*(1-t*.85),cy=6+t*3.4;for(let y=Math.round(cy-H2*.6);y<=Math.round(cy+H2*.6);y++){const X=k>0?7+i:-8-i;v.s(X,y,-1-Math.round(t*2),S.b);v.s(X,y,-Math.round(t*2),t>.75||y===Math.round(cy+H2*.6)?S.l:0xf08a62)}}}
  v.s(-13,6,-1,GD.b).s(-13,5,-1,GD.l);
  LCK(g,[[0,11,2],[0,15,1.4],[.6,19,-2],[0,22.4,-3]],2.7,.6,FL);LCK(g,[[-2.4,11,-1],[-3.4,14.6,-2.4],[-2.6,18,-5]],2.1,.6,FL);LCK(g,[[2.4,11,-1],[3.4,14,-2.6],[4,16.6,-6]],2.1,.6,FL);LCK(g,[[0,10.6,-4],[0,13.4,-7],[-.6,14.6,-10]],2.1,.6,FL)});
 const lg=v=>{LAY(v,-5,1,PF([[-5,1.9,2,.3],[-2,2.6,2.9,.2],[1,2.4,2.6]],2.4),sk);LAY(v,-8,-5,PF([[-8,1.5,1.6,-1.2],[-5,1.8,1.9,.2]],2.4),D.l);LAY(v,-10,-8,PF([[-10,2.2,2.7,-.4],[-8,1.9,2,-.9]],2.6),(x,y)=>y===-10?H.d:H.b);for(let q=-10;q<=-9;q++)v.s(-1,q,1,null).s(0,q,2,null)},
  am=v=>{LAY(v,-7,1,PF([[-7,1.6,1.6],[-2,2.1,2.1],[1,2,2]],2.3),sk);LAY(v,-10,-7,PF([[-10,2.1,2.1],[-7,2.3,2.3]],2.5),(x,y)=>y===-10||y===-7?GD.l:GD.b);LAY(v,-13,-11,PF([[-13,1.9,2.3,.2],[-11,2.2,2.4]],2.6),sk);for(const z of[-2,0,2])v.s(-1,-14,z,H.b).s(0,-14,z,H.b).s(-1,-15,z,H.l)};
 const w=v=>{const yT=x=>x<8?8.4*Math.sin(x/8*PI/2):8.4-(x-8)*.62,N=[[0,-3],[5,-7],[10.5,-5],[16,3.2]],yB=x=>{let i=0;while(i<2&&x>N[i+1][0])i++;const t=(x-N[i][0])/(N[i+1][0]-N[i][0]);return N[i][1]+(N[i+1][1]-N[i][1])*t+2.4*Math.sin(PI*t)};
   for(let x=0;x<=16;x++)for(let y=Math.round(yB(x));y<=Math.round(yT(x));y++)v.s(x,y,0,y-yB(x)<1.4?hMix(M.b,0xff8a4a,.45):x%5<1?M.s:M.b);
   for(let x=0;x<=16;x++)hB(v,x,Math.round(yT(x)),0,1,1,2,H.b),v.s(x,Math.round(yT(x))-1,1,x<8?H.b:H.s);for(const[a,b]of N.slice(1,3))for(let i=0;i<=16;i++){const t=i/16;v.s(Math.round(8+(a-8)*t),Math.round(8+(b-8)*t),1,H.b)}v.s(8,10,1,0xf0e4cc).s(8,9,1,H.l)};
 for(const k of[1,-1]){const l=J(bd,k*2.9,7.6,0);dr(l,lg,k);u[k>0?'lL':'lR']=l;const a=J(bd,k*6.3,17,.2);dr(a,am,k);u[k>0?'aL':'aR']=a;const q=J(bd,k*2.4,13.6,-4);dr(q,w,k,.08);u[k>0?'wL':'wR']=q}
 u.tail=J(bd,0,9,-4);dr(u.tail,(v,g)=>{LCK(v,[[0,0,0],[0,-1.4,-4],[0,0,-8.4],[0,5,-10.6]],1.4,.95,(t,x,y,z)=>HN(x,y,z)<.1?S.s:S.b);for(let j=0;j<6;j++){const q=[1,3,3,2,1,0][j];hB(v,-q-1,5+j,-12,q*2+2,1,2,j<2?H.b:H.l)}g.s(-1,11,-12,0xffb04a).s(0,11,-12,0xffb04a)});
 u.fb=J(u.aR,0,-16.4,.6);dr(u.fb,(v,g)=>{ELL(g,0,0,0,4.9,4.9,4.9,(x,y,z,q)=>q<.3?0xfff8d0:HN(x>>1,y>>1,z>>1)<.35?0xffc850:0xff9a38);for(const[x,z,h]of[[0,0,4],[-3,1,2],[2,-3,3],[2,2,2]])for(let i=0;i<h;i++)g.s(x,4+i,z,i>h-2?0xff6a2a:0xffb040).s(x-1,4+i,z,i>h-2?0xff6a2a:0xffb040)});return R.g}
