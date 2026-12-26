// ===== Двор зимой =====
// снег на скате крыши: o середина конька, d вниз по скату, n наружу, lu длина вдоль конька, ld длина ската. Верх лежит пластом, край рваный
function snPitch(B,o,d,n,lu,ld,k){k=k||1;const up=[-d[0],-d[1],-d[2]],u=[up[1]*n[2]-up[2]*n[1],up[2]*n[0]-up[0]*n[2],up[0]*n[1]-up[1]*n[0]],c0=sd(SNR,1+rnd(-.015,.015)),ph=rnd(0,6),th=.05+.1*k,hi=ld*.58,lo=.1+.12*k,s0=B.sn;B.sn=0;
 const lay=(a,w,p,q,t,f)=>{const m=[0,1,2].map(i=>o[i]+u[i]*(a+w/2)+d[i]*(p+q)/2+n[i]*t/2);B.ob(m,u,up,n,w,q-p,t,sd(c0,1+rnd(-.007,.007)),8,{m:f||1|4|8|32,a0:.95,a1:1.02})},A=-lu/2-.03,Z=lu/2+.03;
 lay(A,Z-A,-.02,hi,th);for(let i=0,m=Math.round(lu*hi/4);i<m;i++){const w=rnd(.7,1.8)*k,b=rnd(.4,.9)*k,e=rnd(.1,Math.max(.15,hi-b-.05));lay(rnd(A+.1,Math.max(A+.2,Z-w-.1)),w,e,Math.min(hi,e+b),th+rnd(.02,.04),1|32)}
 for(let r=A;r<Z-.01;){let w=rnd(.28,.7)*(.5+.5*k);if(Z-r-w<.26)w=Z-r;const x=r+w/2,t=Math.min(ld-lo*.4,Math.max(hi+.06,ld-lo-(ld-hi)*(.36+.3*Math.sin(x*1.1/k+ph)+.16*Math.sin(x*2.7/k+ph*2)+rnd(-.12,.12))));lay(r,w,hi-.01,t,th);lay(r,w,t-.01,Math.min(ld,t+rnd(.08,.18)),th*.55);r+=w}B.sn=s0}
// снег на украшениях двора: ложится только на самый верхний кубик каждого столбика. k: какая доля под снегом, y: от какой высоты
const NYSN={gazebo:[1,20],swing:[.8,20],hedge:[.9,4],topi:[.9,6],rose:[.75,20],appl:[.85,14],cher:[.8,14],lamp:[1,20],toro:[1,8],barr:[.8,5],elka:[.42,6],flag:[1,49],pond:[.75,2],bsh:[.88,3],lst:[.8,2],lmu:[.8,2],well:[1,16],hayb:[.85,5],wcart:[.7,5],brls:[.9,6],sgn:[1,8]};
function nyDecor(k,v,h,g){const q=NYSN[k];if(!q)return;const T=new Map(),K=(x,z)=>(x+500)*1000+z+500;[v,h,g].forEach((L,i)=>{for(const p of L.m.values()){const e=T.get(K(p[0],p[2]));if(!e||p[1]>e[1])T.set(K(p[0],p[2]),[p[0],p[1],p[2],i,p])}});
 for(const e of T.values()){const[x,y,z,i,p]=e;if(y<q[1]||i===2||i&&k==='pond'||HN(x>>1,y,z>>1)>q[0])continue;let n=0,lo=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const w=T.get(K(x+a,z+b));if(!w||w[1]<y-2)lo++;else if(Math.abs(w[1]-y)<2)n++}
  const c=[0xb9cadb,0xb0c3d4,0xc3d2e0][HN(x,y,z)*3|0];if(lo>1&&HN(z,y,x)<.5)continue;if(n>2&&lo<2||i)v.s(x,y+1,z,c);else p[3]=c}}
// кустик из-под снега с ягодами: вместо цветов. Цвета подобраны под снежную подкраску
const nyTwig=()=>{const v=VB(),W=0xffffff,G=0x4a9060,Q=0x3d7c50,B=0xff4048;v.b(-3,0,-2,7,1,5,W).b(-2,0,-3,5,1,7,W).b(-2,1,-1,4,1,3,W);v.b(-2,1,-2,5,2,3,Q).b(-1,2,-2,3,2,4,G).b(1,2,-1,2,1,3,G).b(-1,4,-1,2,1,2,Q);v.b(-1,4,-2,2,1,1,W).b(2,3,-1,1,1,2,W).b(-2,3,-1,1,1,1,W);v.s(-1,3,2,B).s(1,3,2,B).s(2,2,2,B).s(-2,2,1,B).s(0,5,-1,B).s(0,2,2,Q).s(1,4,0,B);return vgeoM(v,1/16)};
// снег мягкий: боковые грани ступенек освещены почти как верх, без тёмных полос
const nySoft=(g,k)=>{const n=g.attributes.normal;for(let i=0;i<n.count;i++){const x=n.getX(i),y=n.getY(i)+k,z=n.getZ(i),l=Math.hypot(x,y,z)||1;n.setXYZ(i,x/l,y/l,z/l)}return g};
// ёлочка-росток в снегу: вместо грибов
function nyLit(v,bi){const q=GFXT==='high'?1:.5,N=8,G=[0x2f5f42,0x386c4a,0x28533a],n=bi?3:4,w=q<1?1:2;for(let a=-4;a<4;a++)for(let b=-4;b<4;b++)if(Math.hypot(a+.5,b+.5)<(3.6+HN(a+9,1,b+9))*q)v.s(a,0,b,SNR);hB(v,-w>>1,1,-w>>1,w,w,w,0x5a4030);let y=w===1?1:2;const h=w===1?2:4;
 for(let t=0;t<n;t++){const R=(1.7+(n-t)*1.15)*q+(q<1?.45:0);for(let k=0;k<h;k++){const r=R*(1-k*(w===1?.4:.21));for(let a=-N;a<N;a++)for(let b=-N;b<N;b++){const d=Math.hypot(a+.5,b+.5);if(d<=r+.35*q*Math.sin(Math.atan2(b+.5,a+.5)*5+t*2))v.s(a,y+k,b,k?G[2]:G[t&1])}}y+=w===1?1:3}hB(v,-w>>1,y+(w===1?1:0),-w>>1,w,w,w,G[1])}
// сугроб у стены: повыше к стене, сходит на нет к двору
function nyDrift(w,d,h,q){const v=VB(),K=GFXT==='high'?8:5;w=Math.round(w*K/8);d=Math.round(d*K/8);h*=K/8;for(let x=0;x<w;x++)for(let z=0;z<d;z++){const a=(x+.5)/w*2-1,b=(z+.5)/d,H=Math.round(h*Math.pow(1-a*a,.75)*Math.pow(1-b,1.2)*(.85+.24*Math.sin(x*3.36/K+q)+.13*Math.sin(x*7.6/K+z*4.8/K+q*2))+HN(x+q*31,z,3)*.55);if(H>0)v.b(x-(w>>1),0,z,1,H,1,hMix(SNC,SNR,Math.min(1,.35+H/h*.65)))}return nySoft(vgeoM(v,1/K),1.5)}
// куча убранного снега с лопатой
function nyPile(sh){const v=VB();for(let x=-7;x<7;x++)for(let z=-6;z<6;z++){const d=Math.hypot((x+.5)/7,(z+.5)/6),H=Math.round(6*Math.pow(Math.max(0,1-d*d),.8)*(.85+.3*HN(x>>1,z>>1,sh?5:8)));if(H>0)v.b(x,0,z,1,H,1,hMix(SNC,SNR,.4+H*.1))}
 if(sh){v.b(-2,2,2,5,5,1,0x8a5a34).b(-2,2,3,5,1,1,0x9aa6b4).b(-1,3,3,3,3,1,0xa06a3e).b(0,7,2,1,8,1,0x9a6a3e).b(-1,15,2,3,1,1,0x7a4a2a).s(-1,14,2,0x7a4a2a).s(1,14,2,0x7a4a2a)}return nySoft(vgeoM(v,1/12),1.2)}
// пятна снега вдоль краёв площадки: X и Z до края от середины, y высота, n сколько
const nyRim=(b,X,Z,y,n)=>{for(let i=0;i<n*2;i++){const e=i%4,w=rnd(.25,.85),d=rnd(.13,.4);if(e<2)b(rnd(-X+w/2,X-w/2),y+i*.0011,(e?1:-1)*(Z-d/2),w,.03,d,snC(.03),8,31);else b((e>2?1:-1)*(X-d/2),y+i*.0011,rnd(-Z+w/2,Z-w/2),d,.03,w,snC(.03),8,31)}};
