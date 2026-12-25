// ===== Герой: крупная голова, ясное лицо, броня из отдельных деталей. Кубик 1/24, части держатся на тех же суставах =====
const HZ=1/24;
const hMix=(a,b,k)=>{const f=s=>Math.max(0,Math.min(255,Math.round((a>>s&255)*(1-k)+(b>>s&255)*k)));return f(16)<<16|f(8)<<8|f(0)};
// тона материала: свет теплее, тень холоднее
const TN=c=>({b:c,l:hMix(sd(c,1.1),0xfff0d0,.1),h:hMix(sd(c,1.24),0xfff0d0,.26),s:hMix(sd(c,.84),0x34285a,.1),d:hMix(sd(c,.62),0x261c48,.2)});
const TSK=c=>({b:c,l:hMix(c,0xfff4e6,.3),h:hMix(c,0xffffff,.45),s:hMix(sd(c,.92),0xd0583e,.12),d:hMix(sd(c,.8),0xa8402e,.18)});
const hTon=(T,y0,y1)=>(x,y,z)=>{const t=(y-y0)/Math.max(1,y1-y0),n=HN(x*3+1,y,z*5);return t>.82?(n<.12?T.h:T.l):t<.18?(n<.15?T.d:T.s):n<.05?T.s:n>.95?T.l:T.b};
// слой за слоем: у каждой высоты своё сечение [cx,cz,полуширина,полуглубина,степень]; t: толщина стенки, 0 значит сплошное
function LAY(v,y0,y1,q,f,t){for(let y=y0;y<=y1;y++){const[cx,cz,a,b,e=3]=q(y);if(a<=0||b<=0)continue;for(let x=Math.floor(cx-a)-1;x<=cx+a+1;x++)for(let z=Math.floor(cz-b)-1;z<=cz+b+1;z++){const X=Math.abs(x+.5-cx),Z=Math.abs(z+.5-cz);if((X/a)**e+(Z/b)**e>1)continue;if(t&&a>t&&b>t&&(X/(a-t))**e+(Z/(b-t))**e<=1)continue;const c=typeof f==='function'?f(x,y,z,X/a,Z/b):f;if(c!=null)v.s(x,y,z,c)}}return v}
// таблица сечений [y,полуширина,полуглубина,cz], между строками плавно
const PF=(R,e=3,cx=0)=>y=>{let i=0;while(i<R.length-2&&y>R[i+1][0])i++;const A=R[i],B=R[i+1]||A,k=B===A?0:Math.max(0,Math.min(1,(y-A[0])/(B[0]-A[0])));return[cx,(A[3]||0)+((B[3]||0)-(A[3]||0))*k,A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k,e]};
// прядь, перо, рог: шары вдоль плавной линии P от корня к кончику
function LCK(v,P,r0,r1,f,flat){const n=P.length-1,at=(t,k)=>{const q=Math.min(n-1,Math.floor(t)),u=t-q,p=i=>P[Math.max(0,Math.min(n,i))][k],a=p(q-1),b=p(q),c=p(q+1),d=p(q+2);return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)};let L=0;for(let i=0;i<n;i++)L+=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1],P[i+1][2]-P[i][2]);const N=Math.max(2,Math.ceil(L*1.6));
 for(let i=0;i<=N;i++){const t=i/N,cx=at(t*n,0),cy=at(t*n,1),cz=at(t*n,2),r=r0+(r1-r0)*t,R=Math.ceil(r)+1;for(let x=Math.floor(cx-R);x<=cx+R;x++)for(let y=Math.floor(cy-R);y<=cy+R;y++)for(let z=Math.floor(cz-R);z<=cz+R;z++){const dx=x+.5-cx,dy=y+.5-cy,dz=(z+.5-cz)*(flat||1);if(dx*dx+dy*dy+dz*dz<=r*r){const c=typeof f==='function'?f(t,x,y,z):f;if(c!=null)v.s(x,y,z,c)}}if(r<.9){const x=Math.floor(cx),y=Math.floor(cy),z=Math.floor(cz),c=typeof f==='function'?f(t,x,y,z):f;if(c!=null)v.s(x,y,z,c)}}return v}
const hB=(v,x0,y0,z0,w,h,d,f)=>{for(let x=x0;x<x0+w;x++)for(let y=y0;y<y0+h;y++)for(let z=z0;z<z0+d;z++){const c=typeof f==='function'?f(x,y,z):f;if(c!=null)v.s(x,y,z,c)}return v};
// ближайший к зрителю кубик: рисунок ложится на поверхность, а не висит в воздухе
const hFr=(v,x,y,c,out)=>{for(let z=16;z>=-2;z--)if(v.has(x,y,z)){v.s(x,y,z+(out||0),c);return z}return null};
const hBk=(v,x,y,c,out)=>{for(let z=-16;z<=2;z++)if(v.has(x,y,z)){v.s(x,y,z-(out||0),c);return z}return null};
// верхние грани чуть светлее, нижние чуть темнее: рёбра читаются и сверху
function hEdge(v,k=.13){const L=[];for(const q of v.m.values()){const u=v.has(q[0],q[1]+1,q[2]),d=v.has(q[0],q[1]-1,q[2]);if(!u)L.push([q,hMix(q[3],0xfff4dc,k)]);else if(!d)L.push([q,hMix(q[3],0x1c1438,k)])}for(const[q,c]of L)q[3]=c;return v}
const hMir=(v,sg)=>{if(sg>0)return v;const L=[...v.m.values()];v.m.clear();for(const[x,y,z,c]of L)v.s(-x-1,y,z,c);return v};
const hMesh=(v,mat)=>{const m=new THREE.Mesh(vgeo(v,HZ,.035),mat||VMS);m.castShadow=m.receiveShadow=true;return m};

// ---- голова ----
// череп: коробка с мягкими углами, к подбородку уже; o раздувает её для волос и шлемов
const SKC=7.9;
function inS(x,y,z,o,e=4){const Y=y+.5-SKC,a=(8+o)*(y<4?1-.05*(4-y):1),dx=Math.abs(x+.5)/a,dy=Math.abs(Y)/(7.9+o),dz=Math.abs(z+.5)/(7.3+o);return dx**e+dy**e+dz**e<=1}
const LASH=0x2a1a26;
function hFace(v,o){const K=o.K,IC=o.ic,H=o.H;
 for(let x=-9;x<=8;x++)for(let y=0;y<=15;y++)for(let z=-8;z<=7;z++)if(inS(x,y,z,0))v.s(x,y,z,y<=1?K.s:K.b);
 // уши
 for(const s of[-1,1])for(let y=4;y<=7;y++)for(let z=-1;z<=1;z++)if(!(y===4&&z===1)&&!(y===7&&z===1)){const x=s>0?8:-9;v.s(x,y,z,z===0&&y>4&&y<7?K.s:K.b)}
 const F=(x,y,c,u)=>hFr(v,x,y,c,u),two=(x,y,c,u)=>{F(x,y,c,u);F(-x-1,y,c,u)};
 // глаза: верхнее веко, радужка светлеет книзу, один блик с одной стороны
 const D=hMix(sd(IC,.5),0x1a1030,.35),M=IC,L=hMix(sd(IC,1.3),0xffffff,.18),W=0xfbf6f2,W2=0xe4dadf;
 for(const x of[2,3,4,5])two(x,9,LASH);two(6,8,LASH);two(5,8,hMix(W2,LASH,.35));
 for(const x of[2,3,4])two(x,8,D);
 two(2,7,D);two(3,7,0x120c1c);two(4,7,D);two(5,7,W);
 two(2,6,M);two(3,6,0x1a1226);two(4,6,M);two(5,6,W);
 two(2,5,L);two(3,5,L);two(4,5,L);two(5,5,hMix(K.s,W2,.45));
 F(2,8,0xffffff);F(-5,8,0xffffff);F(2,7,0xffffff);F(-5,7,0xffffff);F(4,5,hMix(L,0xffffff,.5));F(-3,5,hMix(L,0xffffff,.5));
 for(const x of[2,3,4])two(x,4,K.s);
 // брови: у воинов сведены, у остальных спокойные
 const bw=o.brow||0;for(let i=0;i<4;i++)two(2+i,11+(bw>0?(i>1?1:0):bw<0?(i<1?1:0):(i===3?0:0)),H.d);
 // нос, рот, румянец
 F(-1,4,K.l,1);F(0,4,K.l,1);F(-1,3,K.s);F(0,3,K.s);
 const lp=hMix(sd(K.b,.66),0x9a3430,.4);for(const x of[-1,0])F(x,1,lp);two(1,2,hMix(K.s,lp,.8));F(-1,0,K.s);F(0,0,K.s);
 for(const x of[5,6])two(x,3,hMix(K.b,0xf0705a,.34));two(6,4,hMix(K.b,0xf0705a,.2));
}
// волосы: шапка поверх черепа, рваная чёлка в два слоя, пряди
function hHair(v,o){const H=o.H,st=o.sty;if(st==='bald')return;
 // блик рваный, светлые пряди до него не доходят: иначе сзади на голове получается крест
 const tone=(x,y,z)=>{const a=Math.atan2(z+.5,x+.5),bk=z<-3,k=bk?HN(x,3,1):HN(Math.round(a*5),3,1),r=Math.hypot(x+.5,z+.5);if(y>=11&&y<=13&&r>5.4){const q=HN(Math.round(a*4),9,2);if(q>.3&&y>=(q>.66?11:12))return y===13?H.h:H.l}if(y>13)return k<.3?H.s:H.b;return k<.22?H.d:k<.4?H.s:k>.86&&!bk&&y<8?H.l:H.b};
 const long=st==='long',tail=st==='tail',nape=long?-1:tail?2:1;
 for(let x=-12;x<=11;x++)for(let y=nape;y<=20;y++)for(let z=-11;z<=9;z++){if(inS(x,y,z,.02))continue;const a=HN(x>>1,y>>2,z>>1),th=y>12?1.9+a*.8:1.35+a*.7;if(!inS(x,y,z,th,3.2))continue;
  if(z>5)continue;                                       // лицо открыто, чёлку рисуем отдельно
  if(z>1&&y<10&&!(z<4&&y>6))continue;                    // виски
  if(z>-3&&y<4+(z>-1?3:0)&&!long)continue;               // затылок короче у висков
  if(y<nape+Math.floor(HN(x,2,z>>1)*2.4))continue;
  v.s(x,y,z,tone(x,y,z))}
 // чёлка: нижний край для каждого столбца
 const cut={short:[4,6,9,10,11,10,9,10,12,11,10,9,10,11,10,9,6,5],fringe:[2,3,5,6,7,7,8,9,10,11,11,10,11,12,11,10,8,5],long:[1,3,7,9,10,11,12,12,13,13,12,12,11,10,9,7,3,1],tail:[3,5,9,10,11,11,10,11,12,12,11,10,11,11,10,9,5,3]}[st]||[];
 for(let i=0;i<18;i++){const x=i-9,yb=cut[i];for(let y=yb;y<=18;y++){for(let z=4;z<=9;z++){if(inS(x,y,z,.02))continue;const o2=y>12?2.2:1.2;if(!inS(x,y,z,o2,3.2))continue;v.s(x,y,z,tone(x,y,z))}}
  // верхний слой чёлки короче и чуть впереди
  if(i>1&&i<16)for(let y=yb+3;y<=16;y++)for(let z=9;z>=5;z--)if(v.has(x,y,z)){if(HN(i>>1,7,2)<.62)v.s(x,y,z+1,y<yb+5?H.s:y>=12&&y<=13?H.h:H.b);break}}
 const G=(a,b)=>(t,x,y,z)=>t>.85?(b||H.l):t<.2?H.s:HN(x,y>>1,z)<.2?H.s:(a||H.b);
 if(st==='short'){ // вихры на макушке
  LCK(v,[[-3,16,0],[-4.5,19,-1],[-7,20,-3]],2.6,.7,G());LCK(v,[[1,16.5,1],[1.5,20,0],[.4,22.4,-3.6]],2.7,.5,G());LCK(v,[[4,16,-1],[6.5,18.5,-2],[8.5,19,-5]],2.5,.7,G());LCK(v,[[0,15,-5],[0,18,-8],[-1,18.5,-11]],2.6,.7,G());LCK(v,[[-4,13,-6],[-6,14,-9],[-8,13.5,-11]],2.3,.6,G());LCK(v,[[4,12,-6],[6,13,-9],[8,12,-11]],2.3,.6,G())}
 if(st==='fringe'){LCK(v,[[-1,17,5],[-5,15.5,8.6],[-8,10,8.4],[-8.6,4,6.5]],2.3,.8,G());LCK(v,[[2,17,4],[6,16,7.6],[8.6,11,7]],2.1,.7,G());LCK(v,[[0,16.5,-4],[1,19,-7],[4,18,-10]],2.4,.6,G());LCK(v,[[-4,15,-5],[-6,16.5,-8],[-7,14,-11]],2.2,.6,G())}
 if(long){for(let y=-10;y<=10;y++)for(let x=-10;x<=9;x++)for(let z=-11;z<=-2;z++){const w=9.7-Math.max(0,-y-3)*.28,dx=(x+.5)/w,up=Math.max(0,y-1)/9,zc=-6+up*1.4,dz=(z+.5-zc)/(3.9-Math.max(0,-y)*.1-up*.2);if(dx*dx*dx*dx+dz*dz>1)continue;if(y>=0&&inS(x,y,z,.02))continue;if(y<-10+Math.floor(HN(x,5,2)*4))continue;v.s(x,y,z,y<-6?H.l:tone(x,Math.min(y,11),z))}
  for(const s of[-1,1]){const X=q=>s>0?q:-q;LCK(v,[[X(8.2),12,3.5],[X(9.4),7,4.6],[X(9),1,4.4],[X(8.2),-5,4]],1.7,.9,G())}
  LCK(v,[[0,17,3],[-5,16,8],[-8.4,11,7.6]],2,.9,G());LCK(v,[[0,17,3],[5,16,8],[8.2,11,7.6]],2,.9,G())}
 if(tail){LCK(v,[[0,13,-8],[0,16,-12],[1,13,-15.5],[2,6,-16],[1,-1,-14]],2.4,1,(t,x,y,z)=>t<.16?0xc8402e:t>.8?H.l:HN(x,y>>2,z)<.25?H.s:H.b);LCK(v,[[1,17,4],[6,15.5,8],[8.8,9,6.8],[8.8,4,5.4]],1.8,.7,G());LCK(v,[[-1,17,4],[-5,16,8],[-8.6,11,7]],1.9,.7,G())}
}
function hBeard(v,o){const H=o.H;for(let x=-9;x<=8;x++)for(let y=-3;y<=5;y++)for(let z=-1;z<=9;z++){if(inS(x,y,z,.02))continue;const s=Math.abs(x+.5);if(!inS(x,Math.max(y,0),z,1.25,3.4))continue;if(y<0&&(s>5+y*1.2||z<3))continue;const top=s>6.6?6:s>3?2:s>2?3:1;if(y>top)continue;if(z<2&&y>5)continue;if(y>=1&&s<2)continue;v.s(x,y,z,y<=-1?H.s:HN(x,y,z)<.25?H.d:H.b)}for(const x of[-3,-2,1,2])hFr(v,x,3,H.b,1);for(const x of[-4,3])hFr(v,x,2,H.b,1)}

// ---- тело без брони ----
const HZP={a:{hip:19,th:9,sh:11,ax:8.3,ua:6,hs:1},b:{hip:23,th:11,sh:12,ax:8.2,ua:7,hs:.86}};
const hMet=T=>(x,y,z,dx=0)=>{const n=HN(x,y*2,z);return dx<.22?(n<.25?T.h:T.l):dx<.55?(n<.1?T.l:T.b):dx<.86?(n<.15?T.d:T.s):T.b};
const hCl=(T,y0,y1)=>(x,y,z,dx=0)=>{const t=(y-y0)/Math.max(1,y1-y0),f=((x+Math.round(z*.6))%4+4)%4;return f===0&&t<.7?T.s:t>.85?T.l:t<.12?T.s:T.b};
const hSpan=(v,y0,y1,x0,x1,out,f)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=typeof f==='function'?f(x,y):f;if(c!=null)hFr(v,x,y,c,out)}};
function hBody(v,o){const SH=TN(o.cs||0xe6d6b4),PN=TN(o.cp||0x6b5038),BL=TN(0x4e3220),GD=TN(0xd8a83e),K=o.K;
 LAY(v,-3,0,PF([[-3,5.6,3.7],[0,5.7,3.9]],3.4),hTon(PN,-3,1));
 LAY(v,1,12,PF([[1,5.5,3.8],[4,5.5,3.9],[8,6.1,4.2],[11,6.1,4],[12,5.2,3.5]],3.4),hCl(SH,1,12));
 LAY(v,12,14,PF([[12,2.9,2.7],[14,2.6,2.4]]),K.s);
 for(let y=8;y<=12;y++)for(let x=-4;x<=3;x++){const e=(y-7.4)*.72;if(Math.abs(x+.5)<e)hFr(v,x,y,K.b);else if(Math.abs(x+.5)<e+1.1)hFr(v,x,y,SH.h,1)}
 for(const y of[4,6])hFr(v,-1,y,BL.b,0);
 LAY(v,0,1,PF([[0,6.1,4.3],[1,6.1,4.3]],3.4),(x,y)=>y?BL.l:BL.b);hSpan(v,-1,2,-2,1,1,(x,y)=>x===-2||x===1||y===-1||y===2?GD.l:BL.d);
 hB(v,4,-4,2,3,4,3,(x,y)=>y===-1?BL.l:BL.b);hFr(v,5,-2,GD.b)}
function hArmU(v,o){const SH=TN(o.cs||0xe6d6b4),K=o.K,n=o.P.ua;LAY(v,-n-1,-n+1,PF([[-n-1,2.1,2.1],[0,2.2,2.2]]),K.b);
 LAY(v,-n+1,2,PF([[-n+1,2.7,2.7],[-1,3,3],[1,2.7,2.7],[2,1.9,1.9]]),hCl(SH,-n,3));LAY(v,-n,-n+1,PF([[-n,3.2,3.2],[0,3.2,3.2]]),SH.l)}
function hFist(v,T,y=-8){LAY(v,y-1,y+2,PF([[y-1,2,2.2,.2],[y,2.6,2.7,.2],[y+2,2.4,2.4]],3.4),hTon(T,y-2,y+4));hB(v,-3,y+1,2,2,2,1,T.b);for(const x of[-1,1])hFr(v,x,y-1,T.s)}
function hArmF(v,o){const K=o.K;LAY(v,-6,0,PF([[-6,2.05,2.05],[-2,2.35,2.35],[0,2.1,2.1]]),hTon(K,-8,3));hFist(v,K)}
function hLegU(v,o){const PN=TN(o.cp||0x6b5038),n=o.P.th;LAY(v,-n,1,PF([[-n,2.8,2.9],[-2,3.15,3.4],[1,2.9,3.2]],3.2),hTon(PN,-n-3,3))}
function hShoe(v,T,o){o=o||{};const w=o.w||0,y=o.y||-10; // стопа с носком и подошвой
 LAY(v,y,y+3,q=>[0,1.1+(o.l||0)*.5-(q-y)*.35,3.1+w-(q===y+3?.3:0),4.5+w+(o.l||0)-(q-y)*.55,3],(x,q,z)=>q===y?T.d:q===y+3?T.l:z>3?T.l:T.b)}
function hLegS(v,o){const PN=TN(o.cp||0x6b5038),BT=TN(o.cb||0x5c3b24);LAY(v,-6,0,PF([[-6,2.6,2.7],[0,2.8,2.9]],3.2),hTon(PN,-8,4));LAY(v,-8,-4,PF([[-8,2.8,2.9],[-4,3,3.1]],3.2),hTon(BT,-9,-3));LAY(v,-4,-3,PF([[-4,3.5,3.6],[-3,3.5,3.6]],3.2),(x,y)=>y===-3?BT.h:BT.l);hShoe(v,BT);hSpan(v,-6,-6,-3,2,0,BT.d)}

// накладка: плоская пластинка перед самым выпуклым местом, за ней не видно просвета
const hPlq=(v,x0,y0,w,h,f,out=1)=>{let Z=-99;const A=[];for(let x=x0;x<x0+w;x++)for(let y=y0;y<y0+h;y++){const c=f(x,y);if(c==null)continue;let z=16;while(z>-3&&!v.has(x,y,z))z--;A.push([x,y,z,c]);Z=Math.max(Z,z)}for(const[x,y,z,c]of A)for(let q=z;q<=Z+out;q++)v.s(x,y,q,c)};
// камень вытянутой огранки в оправе: 2 на 4 внутри, сверху светлее. Без перекрестий
const hGem=(v,y0,G,c)=>{const e=(x,y)=>y===y0-3||y===y0+2,s=x=>x===-2||x===1;hPlq(v,-2,y0-3,4,6,(x,y)=>e(x,y)&&s(x)?null:e(x,y)||s(x)?(y>y0?G.h:G.l):G.d,0);hPlq(v,-1,y0-2,2,4,(x,y)=>y===y0+1?hMix(c,0xffffff,.34):y===y0-2?sd(c,.72):c)};
// ---- броня: латы ----
const HZA={},hPl=L=>TN(hMix(L.base,0xb4c0d2,.24)),
 // ремни, сапоги и перчатки у кожаной брони другого тона, чем куртка
 hST=L=>TN(((L.base>>8)&255)>(L.base>>16)?0x6e4728:(L.base>>16)>0x6e?0x46301e:0x3c2a1a);
HZA.plate={
 head(v,L){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),M=hMet(B);
  for(let x=-13;x<=12;x++)for(let y=-1;y<=20;y++)for(let z=-12;z<=11;z++){const s=Math.abs(x+.5);if(inS(x,y,z,.02))continue;if(!inS(x,y,z,2.1,3))continue;
   if(z>2&&y<11&&s<(y>=3?7:8))continue;if(y<1&&z>-4)continue;                     // лицо открыто
   if(z>4&&y<4)continue;
   const c=y>=10&&y<=11?(y===11?G.l:G.b):z>1&&y<10&&s>=7?(y<5?B.s:B.b):M(x,y,z,s/10);v.s(x,y,z,c)}
  // щёки шлема и гребень
  for(const s of[-1,1])for(let y=2;y<=9;y++)for(let z=3;z<=6-(y<5?5-y:0);z++){const x=s>0?8:-9;v.s(x,y,z,y===2||z===6?G.b:B.b)}
  for(let z=-11;z<=8;z++)for(let y=20;y>8;y--)if(v.has(0,y,z)){v.s(-1,y+1,z,G.b).s(0,y+1,z,G.l);if(L.D>=1&&z<5&&z>-11)v.s(-1,y+2,z,G.s).s(0,y+2,z,G.b);break}
  for(let y=5;y<=9;y++){hFr(v,-1,y,y<6?null:G.b,y<6?0:1);hFr(v,0,y,y<6?null:G.b,y<6?0:1)}
  if(L.D>=3){const P=TN(L.gem);LCK(v,[[0,19,5],[0,24.5,0],[0,24,-7],[0,17,-13],[0,8,-14]],1.5,1.1,(t,x,y,z)=>t>.9?P.h:HN(x,y,z)<.25?P.s:P.b);LCK(v,[[0,20,4],[0,26,-2],[0,25,-9],[0,18,-15.5]],1.3,.8,(t)=>t>.8?P.h:P.l)}
  if(L.D>=2)for(const s of[-1,1]){const X=q=>s>0?q:-q-1;for(let i=0;i<3;i++)LCK(v,[[X(10)+.5,8+i*2,0-i],[X(12)+.5,11+i*2.4,-3-i],[X(12.4)+.5,14+i*2.6,-7-i]],1.1,.5,(t)=>t>.6?G.h:G.b)}
  if(L.D>=3){hB(v,-1,11,9,2,2,2,L.gem)}},
 chest(v,L,o){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),BL=TN(0x4a2f1e),M=hMet(B);
  LAY(v,1,5,y=>[0,.1,5.7+(y%2?.75:.2),4.2+(y%2?.75:.2),3.2],(x,y,z,dx)=>y%2?M(x,y,z,dx):D.b);
  LAY(v,5,12,PF([[5,6.1,4.6,.3],[7,6.7,5.4,.5],[9,7,5.6,.4],[11,6.8,5],[12,5.6,4.2]],3),M);
  for(let y=6;y<=11;y++){hFr(v,-1,y,B.h,1);hFr(v,0,y,B.l,1)}
  for(let x=-7;x<=6;x++){const y=5+(Math.abs(x+.5)<3?-1:0);hFr(v,x,y,G.b,1);hBk(v,x,y,G.b,1)}
  LAY(v,12,14,PF([[12,4.6,4.1],[13,4.7,4.2],[14,5.1,4.6]],2.8),(x,y,z)=>y===14?G.l:B.b,1.7);
  LAY(v,-1,0,PF([[-1,6.5,4.7],[0,6.5,4.7]],3.2),(x,y)=>y?BL.l:BL.b);hSpan(v,-2,1,-3,2,1,(x,y)=>x===-3||x===2||y===-2||y===1?G.l:D.d);
  // набедренные пластины
  for(const s of[-1,1])for(let y=-6;y<=-2;y++)for(let x=0;x<6;x++){const X=s>0?x+1:-x-2,e=y===-6||x===0||x===5;if(y===-6&&(x===0||x===5))continue;const c=y===-6||y===-5&&(x===0||x===5)?G.b:e?B.s:y>-4?B.l:B.b;v.s(X,y,5,c);v.s(X,y,-6,c);if(!e&&y>-6)v.s(X,y,4,B.s)}
  for(const s of[-1,1])for(let y=-6;y<=-2;y++)for(let z=-3;z<=2;z++){const X=s>0?6:-7,e=y===-6||z===-3||z===2;if(y===-6&&(z===-3||z===2))continue;v.s(X,y,z,y===-6||y===-5&&e?G.b:e?B.s:B.b)}
  if(L.D>=1)hGem(v,9,G,L.D>=2?L.gem:D.b)
 },
 arm(v,L,o){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),n=o.P.ua,M=hMet(B);
  LAY(v,-n-1,1,PF([[-n-1,2.5,2.5],[1,2.7,2.7]]),(x,y,z)=>(y+20)%2?D.b:D.d);
  const dome=(cy,rx,ry,rz,y0,cx,E)=>{for(let x=-6;x<=8;x++)for(let y=y0;y<=cy+ry;y++)for(let z=-7;z<=6;z++){const d=((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2+((z+.5)/rz)**2;if(d>1||d<.45)continue;v.s(x,y,z,y===y0?E:M(x,y,z,Math.abs(z+.5)/rz))}};
  dome(-4,4.2,3.4,4.3,-5,.5,D.b);dome(-1.6,4.8,4,5,-3,.8,D.b);dome(.6,5.4,4.8,5.6,0,.9,G.b);
  for(let z=-5;z<=4;z++)for(let y=6;y>0;y--)if(v.has(1,y,z)){v.s(1,y+1,z,G.l).s(2,y+1,z,G.b);break}
  if(L.D>=3){LCK(v,[[4,3,0],[6.6,6,0],[7.4,10,0]],1.5,.4,G.l)}if(L.D>=2)hB(v,6,1,-1,1,2,2,L.gem)},
 hand(v,L){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),M=hMet(B);LAY(v,-6,-1,PF([[-6,2.6,2.6],[-3,2.9,2.9],[-1,3.5,3.5]]),M);LAY(v,-1,0,PF([[-1,3.8,3.8],[0,3.9,3.9]]),(x,y)=>y?G.l:G.b,1.4);hFist(v,B);LAY(v,-7,-7,PF([[-7,2.9,2.9]]),G.b);for(let z=-2;z<=1;z++)v.s(2,-8,z,z%2?D.b:B.h);if(L.D>=2)v.s(3,-3,-1,L.gem).s(3,-3,0,L.gem)},
 leg(v,L,o){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),n=o.P.th,M=hMet(B);LAY(v,-n,1,PF([[-n,2.8,2.9],[1,3,3.2]],3.2),D.b);LAY(v,-n+2,0,PF([[-n+2,3.2,3.4],[0,3.5,3.9]],3),(x,y,z,dx)=>y===-n+2?G.b:M(x,y,z,dx))},
 shin(v,L,o){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),M=hMet(B);LAY(v,-6,0,PF([[-6,2.7,2.8],[0,2.8,2.9]],3.2),D.b);LAY(v,-1,2,PF([[-1,2.6,2,1.6],[0,3.1,2.4,1.8],[1,3,2.3,1.8],[2,2.3,1.8,1.6]],2.6),(x,y,z,dx)=>y===2?G.l:M(x,y,z,dx))},
 boot(v,L,o){const B=hPl(L),D=TN(L.dk),G=TN(L.tr),M=hMet(B);LAY(v,-9,-3,PF([[-9,3,3.2],[-5,3.1,3.2],[-3,3.6,3.7]],3),M);LAY(v,-3,-2,PF([[-3,3.9,4],[-2,3.9,4]],3),(x,y)=>y===-2?G.l:G.b,1.3);for(let y=-7;y<=-3;y++)hFr(v,-1,y,B.h,1),hFr(v,0,y,B.h,1);hShoe(v,B,{w:.35,l:.4});for(const z of[2,4])for(let x=-4;x<=3;x++)for(let y=-6;y>=-10;y--)if(v.has(x,y,z)){v.s(x,y,z,D.b);break}}
};
// ---- броня: кожа ----
const FURC=(x,y,z)=>{const n=HN(x,y,z);return n<.25?0xb9a184:n<.7?0xd8c6a6:0xefe3cb};
HZA.leather={
 head(v,L){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);
  for(let x=-13;x<=12;x++)for(let y=-3;y<=21;y++)for(let z=-13;z<=10;z++){const s=Math.abs(x+.5);if(inS(x,y,z,.02))continue;if(!inS(x,Math.max(0,y),z-(y>8?-.4:0),2.5,2.8))continue;
   const open=s<6.6-Math.max(0,y-8)*.75&&y<13;if(z>1&&open)continue;if(y<0&&(s>9+y||z>5))continue;
   const rim=z>1&&s<8-Math.max(0,y-8)*.75&&y<14.5,k=HN(x>>1,y,z>>1);v.s(x,y,z,rim?(z>5||y>11?G.b:G.s):y>15?B.l:y<3?B.s:k<.1?B.s:B.b)}
  for(let z=-12;z<=6;z++)for(let y=20;y>6;y--)if(v.has(0,y,z)){v.s(0,y,z,D.b).s(-1,y,z,D.b);break}
  LCK(v,[[0,14,-9],[0,16,-13],[0,13,-17]],3.6,1,(t,x,y,z)=>t>.8?B.l:y<12?B.s:B.b);
  if(L.D>=1){const s=1;LCK(v,[[8.5,11,-2],[11,17,-5],[11.5,22,-10]],1.3,.6,(t,x,y,z)=>t>.75?0xfff6e4:t<.15?G.b:HN(x,y>>1,1)<.3?0xc23a2c:0xe0523c,1);LCK(v,[[8.5,10,-3],[12,14,-8],[13,17,-13]],1.1,.5,t=>t>.7?0xfff6e4:0xe9dcc0,1)}
  if(L.D>=2)hB(v,8,9,-3,2,3,3,(x,y,z)=>y===10&&z===-2?L.gem:G.l)},
 chest(v,L,o){const B=TN(L.base),D=hST(L),G=TN(L.tr);
  LAY(v,1,12,PF([[1,6,4.3],[4,5.9,4.3],[8,6.6,4.8],[11,6.5,4.6],[12,5.6,4]],3.2),(x,y,z,dx)=>{const s=Math.abs(x+.5);if(z>1&&s<1.6+Math.max(0,y-6)*.45)return null;return s>4&&s<5?B.s:y<3?B.s:y>9?B.l:B.b});
  for(let y=1;y<=12;y++){const e=Math.ceil(1.6+Math.max(0,y-6)*.45);for(const x of[e,-e-1])hFr(v,x,y,D.b)}
  for(const y of[3,5,7]){for(let x=-2;x<=1;x++)hFr(v,x,y,G.b,1)}
  LAY(v,11,15,PF([[11,6.4,4.9],[13,6.3,5.2,-.4],[15,6.6,5.4,-.8]],2.6),(x,y,z)=>z>1&&Math.abs(x+.5)<2.6?null:FURC(x,y,z),2.4);
  for(let y=1;y<=12;y++){const c=Math.round(4.6-(12-y)*.85);for(let x=c-1;x<=c+1;x++){hFr(v,x,y,x===c?D.l:D.b,1);hBk(v,x,y,D.b,1)}}hSpan(v,6,9,-2,1,1,(x,y)=>(x===-2||x===1||y===6||y===9)?G.l:D.d);
  LAY(v,-1,1,PF([[-1,6.6,4.8],[1,6.4,4.7]],3.2),(x,y)=>y===0?D.l:D.b);hSpan(v,-2,2,-3,2,1,(x,y)=>x===-3||x===2||y===-2||y===2?G.l:D.d);
  for(let i=0;i<5;i++){const x0=-7+i*3;for(let y=-6+(i%2);y<=-2;y++)for(let x=x0;x<x0+2+(i===2?0:0);x++){const c=y===-6+(i%2)?D.l:(x===x0?B.b:B.s);v.s(x,y,5,c);v.s(x,y,-6,c)}}
  for(const s of[-1,1])for(let y=-6;y<=-2;y++)for(let z=-3;z<=2;z++)v.s(s>0?6:-7,y,z,y===-6?D.l:z%2?B.b:B.s);
  hB(v,-9,-5,-1,3,4,4,(x,y,z)=>y===-2?D.l:x===-9&&y===-3&&(z===0||z===1)?G.l:D.b);hB(v,6,-4,-3,2,3,3,(x,y)=>y===-2?D.l:D.b)},
 arm(v,L,o,sg){const B=TN(L.base),D=hST(L),G=TN(L.tr),SH=TN(0xd8caa8),n=o.P.ua;LAY(v,-n-1,2,PF([[-n-1,2.5,2.5],[-2,3,3],[1,2.7,2.7],[2,1.9,1.9]]),hCl(SH,-n,3));LAY(v,-n,-n+1,PF([[-n,2.9,2.9]]),D.b);
  const R=sg>0?3:1;for(let i=0;i<R;i++){const y0=1-i*2.2,rx=4.6-i*.25;for(let x=-5;x<=7;x++)for(let y=Math.floor(y0-1.4);y<=y0+3.6;y++)for(let z=-6;z<=5;z++){const d=((x+.5-.6)/rx)**2+((y+.5-y0+.6)/3.8)**2+((z+.5)/(rx+.1))**2;if(d>1||d<.5)continue;if(i&&y>=Math.floor(y0+.8))continue;v.s(x,y,z,y===Math.floor(y0-1.4)?(i===R-1?G.s:D.b):i===0&&y>2?B.l:B.b)}}
  if(sg>0)for(let z=-3;z<=2;z++)for(let y=6;y>0;y--)if(v.has(2,y,z)){v.s(2,y+1,z,FURC(2,y,z)).s(1,y+1,z,FURC(1,y,z)).s(3,y,z,FURC(3,y,z));break}},
 hand(v,L){const B=hST(L),D=TN(sd(B.b,.72)),G=TN(L.tr);LAY(v,-6,-1,PF([[-6,2.5,2.5],[-3,2.8,2.8],[-1,3.1,3.1]]),(x,y,z)=>y===-4?D.b:y<-4?B.s:B.b);LAY(v,-1,0,PF([[-1,3.4,3.4]]),(x,y)=>y?B.h:B.l,1.4);hFr(v,-1,-4,G.l,1);hFr(v,0,-4,G.l,1);LAY(v,-8,-6,PF([[-8,2.7,2.8,.2],[-6,2.5,2.6]],3.4),D.b)},
 leg(v,L,o,sg){const B=TN(L.dk),D=hST(L),G=TN(L.tr),n=o.P.th;LAY(v,-n,1,PF([[-n,2.8,2.9],[-2,3.2,3.4],[1,3,3.2]],3.2),hTon(B,-n-2,3));LAY(v,-5,-4,PF([[-5,3.4,3.6]],3.2),(x,y)=>y===-4?D.l:D.b);if(sg>0){hB(v,3,-7,-2,2,4,4,(x,y,z)=>y===-4?B.h:B.s);v.s(5,-5,0,G.l).s(5,-5,-1,G.l)}else hSpan(v,-5,-4,-1,0,1,G.l)},
 shin(v,L,o){const B=TN(L.dk),D=hST(L),G=TN(L.tr);LAY(v,-6,0,PF([[-6,2.7,2.8],[0,2.8,2.9]],3.2),hTon(B,-8,2));LAY(v,-1,2,PF([[-1,2.4,1.8,1.6],[1,2.8,2.1,1.6],[2,2.1,1.6,1.6]],2.6),(x,y)=>y===2?D.l:D.b)},
 boot(v,L,o){const D=hST(L),B=D,G=TN(L.tr);LAY(v,-9,-2,PF([[-9,2.9,3],[-5,3,3.1],[-2,3.2,3.3]],3),(x,y,z)=>y===-6?D.d:D.b);LAY(v,-3,-1,PF([[-3,4,4],[-1,3.7,3.8]],3),(x,y)=>y===-1?B.h:y===-3?B.s:B.l,1.3);hShoe(v,D,{w:.15});hSpan(v,-7,-5,-1,0,1,G.l);for(let x=-3;x<=2;x++)hFr(v,x,-6,x===-1||x===0?G.b:D.d,x===-1||x===0?1:0)}
};
// ---- броня: ткань ----
HZA.cloth={
 head(v,L){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);
  // широкополая шляпа: поля чуть волной, тулья ведёт назад и загибается
  for(let x=-15;x<=14;x++)for(let z=-15;z<=14;z++){const r=Math.hypot((x+.5)/13.6,(z+.5+.6)/12.8);if(r>1)continue;const w=Math.round(Math.cos(Math.atan2(z,x)*2)*1.1*r-.2),y=13+w;if(inS(x,y,z,.02))continue;v.s(x,y,z,r>.93?G.b:r>.72?B.b:B.s);if(r<=.93)v.s(x,y-1,z,D.b)}
  const C=q=>{const t=(q-14)/17;return[t*t*3.4,-t*t*7.2,9.3-t*8.6-(t>.35?0:0),8.9-t*8.2,2.6]};
  LAY(v,14,30,C,(x,y,z,dx)=>{const w=HN(Math.round(Math.atan2(z,x)*4),y>>2,2);return y<=16?(y===14||y===16?G.l:G.b):w<.24?B.s:w>.84?B.l:y>25?B.l:B.b});
  LCK(v,[[3.2,30,-7],[4.6,32,-9],[8,31.5,-10.5],[9.5,28,-10.5]],1.8,.9,(t)=>t>.6?B.l:B.b);LCK(v,[[9.5,27.5,-10.5],[9.6,25,-10.5]],1.4,1.2,G.h);
  hSpan(v,14,17,-2,1,1,(x,y)=>x===-2||x===1||y===14||y===17?((x===-2||x===1)&&(y===14||y===17)?G.l:G.h):L.D>=1?L.gem:G.d);
  if(L.D>=2)for(const[a,h]of[[.9,19],[2.4,21],[4.2,18],[5.4,22]]){const q=C(h),x=Math.round(q[0]+Math.cos(a)*q[2]*.96-.5),z=Math.round(q[1]+Math.sin(a)*q[3]*.96-.5);for(const[i,j]of[[0,0],[0,1],[0,-1]])v.s(x,h+j,z,G.h)}},
 chest(v,L,o){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),W=TN(0xe9e2d2);
  LAY(v,1,12,PF([[1,5.8,4.1],[4,5.8,4.2],[8,6.4,4.6],[11,6.4,4.4],[12,5.6,3.9]],3.2),hCl(B,0,13));
  for(let y=5;y<=12;y++){const e=Math.max(0,(y-4)*.62);for(let x=-6;x<=5;x++){const s=Math.abs(x+.5);if(s<e)hFr(v,x,y,s<.6&&y<11?G.b:y<8?W.s:W.b);else if(s<e+1)hFr(v,x,y,G.l,1);else if(s<e+2)hFr(v,x,y,D.b,1)}}
  LAY(v,12,16,PF([[12,5.4,4.6],[14,6.2,5.4,-.5],[16,7,6,-1]],2.6),(x,y,z)=>z>0&&Math.abs(x+.5)<4+(y-12)*.5?null:y===16?G.l:y>13?B.b:B.s,1.6);
  LAY(v,-1,3,PF([[-1,6.5,4.7],[1,6.2,4.6],[3,6.2,4.6]],3),(x,y)=>y===-1||y===3?G.b:(x+y)%4===0?D.l:D.b);
  hSpan(v,0,3,-2,1,1,(x,y)=>x===-2||x===1||y===0||y===3?((x===-2||x===1)&&(y===0||y===3)?G.b:G.l):L.D>=1?L.gem:D.d);
  if(L.D>=2)for(const s of[-1,1])for(const y of[7,10])hFr(v,s>0?4:-5,y,G.h,1)},
 skirt(v,L,o,fb){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),n=o.P.hip-4;
  LAY(v,-n,0,PF([[-n,9.2,8],[-n+4,8.1,6.9],[-4,6.6,5],[0,6,4.3]],2.7),(x,y,z,dx,dz)=>{if(fb>0?z<-1:z>0)return null;const s=Math.abs(x+.5),a=Math.round(Math.atan2(z,x)*5.5),k=HN(a,1,4);
   if(fb>0&&s<2.6&&z>0){if(s>1.6)return G.b;return y<=-n+1?G.b:(y+40)%6===0&&s<1?G.l:D.b}
   if(y<=-n+1)return y===-n?G.b:G.l;if(y===-n+3)return D.b;return k<.3?B.s:k>.8?B.l:y>-4?B.s:B.b},1.7)},
 arm(v,L,o){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),n=o.P.ua;LAY(v,-n-1,3,PF([[-n-1,2.7,2.7],[-3,3.2,3.2],[0,4,4],[2,3.4,3.4],[3,2.1,2.1]]),hCl(B,-n,3));LAY(v,-3,-2,PF([[-3,3.8,3.8]]),G.b,1.5);if(L.D>=1){for(let x=-6;x<=8;x++)for(let y=0;y<=5;y++)for(let z=-6;z<=5;z++){const d=((x+.5-.6)/4.9)**2+((y+.5)/4.6)**2+((z+.5)/4.9)**2;if(d>1||d<.55)continue;v.s(x,y,z,y===0?G.b:D.b)}}if(L.D>=2)hB(v,5,1,-1,1,2,2,L.gem)},
 sleeve(v,L){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);LAY(v,-6,0,PF([[-6,4.5,4.9,-.5],[-3,3.4,3.7,-.2],[0,2.8,2.8]],2.8),(x,y,z)=>y===-6?G.b:y===-5?G.l:hCl(B,-6,1)(x,y,z),1.3)},
 hand(v,L){const D=TN(L.dk),G=TN(L.tr);LAY(v,-6,-3,PF([[-6,2.3,2.3],[-3,2.5,2.5]]),(x,y)=>y===-4?G.b:D.b);hFist(v,D);if(L.D>=1){v.s(2,-8,0,L.gem).s(2,-8,-1,L.gem)}},
 leg(v,L,o){const B=TN(L.dk),n=o.P.th;LAY(v,-n,1,PF([[-n,3,3.1],[-4,3.3,3.5],[1,3,3.2]],3),hCl(B,-n,2))},
 shin(v,L,o){const B=TN(L.dk),G=TN(L.tr);LAY(v,-6,0,PF([[-6,2.6,2.7],[-2,3.1,3.2],[0,2.9,3]],3),hCl(B,-7,1));LAY(v,-6,-6,PF([[-6,3,3.1]]),G.b)},
 boot(v,L,o){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);LAY(v,-9,-5,PF([[-9,2.7,2.8],[-5,2.9,3]],3),D.b);LAY(v,-5,-4,PF([[-5,3.3,3.4]],3),(x,y)=>y===-4?G.l:G.b);hShoe(v,B,{});LCK(v,[[0,-8.6,5],[0,-8,7],[0,-6,7.6]],1.2,.6,G.b)}
};
// плащ: складки, кайма, знак посередине; полосы делит сборка
function hCape(v,L,n){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);for(let y=-n;y<=0;y++){const t=-y/n,w=6.4+t*3.4-(y===-n?1:0);for(let x=-Math.ceil(w);x<w;x++){const s=Math.abs(x+.5);if(s>w)continue;const zc=-Math.round(.6*Math.cos(x*1.15)*t+t*.6)+(s>w-2?1:0),f=((x%3)+3)%3;const e=y<=-n+1||s>w-1;for(let q=0;q<2;q++)v.s(x,y,zc-q,e?(y===-n?G.b:G.s):y<=-n+3?D.b:f===0?B.s:f===1&&t<.8?B.l:B.b)}}
 if(L.D>=1)for(let y=-12;y<=-5;y++)for(let x=-4;x<=3;x++){const r=Math.abs(x+.5)+Math.abs(y+8.5);if(r<=4.01)hBk(v,x,y,r>3.01?G.l:r<=1.01?(L.D>=2?L.gem:G.h):D.b,0)}
 for(const s of[-1,1])hB(v,s>0?4:-6,0,-1,2,2,3,G.l)}
