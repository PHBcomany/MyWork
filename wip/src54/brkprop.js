// ===== Разбиваемые предметы: ящики, бочки, кувшины, мешки и находки своего подземелья. bi: порода и погода подземелья, i: вариант =====
const BWD=[0x8f6538,0x7c6a55,0x97775a,0x574038,0x74614c,0x54456f,0x7f5d35,0xa98d6c],BIR=[0x5c6272,0x5c6a6a,0x6c7c90,0x3a3640,0x5e5a58,0xb8904a,0x5e6258,0x6a7a96],
 BCL=[[0xb4643c,0xf0d8a4],[0x2f8f86,0xc8fff0],[0x7a94b4,0xf0f8ff],[0x7a4238,0xffb060],[0xc2a878,0x5a4632],[0x40305e,0xe0b04a],[0x5d8a4e,0xf0e6b8],[0xdfe6f2,0x3f6fc0]];
// тело вращения: R(y) радиус, f(x,y,z,d,r,a) цвет
const bRev=(v,x0,y0,z0,H,R,f)=>{for(let y=0;y<H;y++){const r=R(y);for(let x=-Math.ceil(r);x<r;x++)for(let z=-Math.ceil(r);z<r;z++){const d=Math.hypot(x+.5,z+.5);if(d>r)continue;const c=f(x,y,z,d,r,Math.atan2(z+.5,x+.5));if(c!=null)v.s(x0+x,y0+y,z0+z,c)}}return v};
// погода подземелья на готовом предмете: снег, мох, сажа с искрами, наросты кристаллов, светящиеся грибы
function bWeather(v,h,g,r,bi,o={}){const top=(x,z)=>{for(let y=24;y>=0;y--)if(v.has(x,y,z))return y;return-1},q=o.w||7;
 if(bi===2){for(let x=-q;x<q;x++)for(let z=-q;z<q;z++){const y=top(x,z);if(y<4||HN(x>>1,3,z>>1)<.16)continue;v.s(x,y+1,z,HN(x,1,z)<.3?0xe2effb:0xf6fbff);if(HN(x>>1,7,z>>1)>.62&&top(x-1,z)>3&&top(x+1,z)>3)v.s(x,y+2,z,0xffffff)}for(let k=0;k<5;k++){const x=Math.round(-q+1+r()*(q*2-3));let z=q+1;while(z>-q&&!v.has(x,8,z))z--;const L=1+(r()*3|0);if(z>-q)for(let y=0;y<L;y++)h.s(x,8-y,z+1,y===L-1?0xf0faff:0xc4e6fc)}}
 else if(bi===6){for(let x=-q;x<q;x++)for(let z=-q;z<q;z++){const y=top(x,z);if(y>3&&HN(x>>1,5,z>>1)<.44)v.s(x,y,z,PMS[(x+z&3)%3])}for(let k=0;k<3;k++){const x=Math.round(-q+2+r()*(q*2-5)),L=3+(r()*4|0);let z=q+1;while(z>-q&&!v.has(x,8,z))z--;if(z>-q)for(let y=0;y<L;y++)if(v.has(x,9-y,z))v.s(x,9-y,z+1,PMS[y%3])}}
 else if(bi===3){for(const p of v.m.values()){if(p[1]<3&&HN(p[0],p[1],p[2])<.4)p[3]=sd(p[3],.62)}for(let k=0;k<5;k++){const a=r()*6.283,x=Math.round(Math.cos(a)*q),z=Math.round(Math.abs(Math.sin(a))*q);if(!v.has(x,0,z))g.s(x,0,z,k&1?0xffb04a:0xff6a1e)}}
 else if(bi===7){const P=CRC[r()<.5?'c':'p'],x=(r()<.5?-1:1)*(q-1);for(const[a,b,L]of[[0,.3,5],[.5,.5,3.6],[-.4,.6,3]])CRY(h,x,0,q-1,a,1,b,L,1.2,(k,t)=>hMix(P[0],P[t>.7?2:1],Math.max(0,Math.min(1,(k-.6)*1.4+t*.3))))}
 else if(bi===1){const P=SHC[r()*3|0],S=TN(0xd9cfc0),x=(r()<.5?-1:1)*(q-1);for(const[a,b,H,R]of[[0,q-1,3,2],[x>0?-3:3,q,2,1.7]]){hB(v,x+a,0,b,1,H,1,S.b);pCap(h,h,g,x+a,H,b,R,2,P,r)}}}
Object.assign(PROP,{
 // ящик: рама из бруса, утопленные доски, одна косая планка. 0 простой, 1 окованный, 2 открытый с товаром
 box:{n:3,sc:[.94,1.06],br:'wood',f(v,h,g,r,bi,i){const W=TN(BWD[bi]),M=TN(BIR[bi]),N=i===1?13:12,a=-(N>>1),H=i===2?9:N-1,E=2;
  for(let x=0;x<N;x++)for(let y=0;y<H;y++)for(let z=0;z<N;z++){const ex=x<E||x>=N-E,ey=y<E||y>=H-E,ez=z<E||z>=N-E,o=(x===0||x===N-1)+(y===H-1||y===0)+(z===0||z===N-1);if(!o&&!(x===1||x===N-2||z===1||z===N-2||y===H-2))continue;
   const n=ex+ey+ez,side=y>=E&&y<H-E;let c;if(i===2&&y>=H-2&&!ex&&!ez)continue;
   if(n>1){if(o<1)continue;c=y===H-1?W.h:ey?W.l:HN(x>>1,y>>2,z>>1)<.3?W.b:W.l;if(i===1&&(y<3||y>=H-3)&&ex&&ez)c=(x===0||x===N-1)&&(z===0||z===N-1)?M.h:(y===1||y===H-2)?M.l:M.b}
   else if(side){const u=ex?z:x,t=y-E,q=u-E,L=N-E*2,dg=Math.abs(q/(L-1)-t/(H-E*2-1))*L<1.5;if(o&&!dg)continue;c=dg&&o?W.l:[W.b,W.s,W.b,W.d][(q>>1)%4];if(!o&&q%2===1&&HN(q,y>>2,ex?1:2)<.2)c=W.s}
   else{const q=z>>1;c=y===H-1?[W.l,W.b,W.l,W.s][q%4]:W.d;if(y===H-1&&(x+q*5)%7===0)c=W.s}
   v.s(x+a,y,z+a,c)}
  if(i===1)for(const z of[0,N-1])for(const x of[N>>1])hB(v,x+a-1,H-4,z+a+(z?1:-1),3,3,1,(X,Y)=>Y===H-2?M.h:M.l);
  if(i===2){const S=TN(0xd9b45c);for(let x=E;x<N-E;x++)for(let z=E;z<N-E;z++)hB(v,x+a,H-3,z+a,1,1+(HN(x,1,z)*2|0),1,HN(x,2,z)<.3?S.s:HN(x,3,z)<.4?S.h:S.l);
   const B=bi===3||bi===5?0xb0402e:0x3f8a5e;for(const[x,z,k]of[[-3,-2,0],[2,-3,1]]){const T=TN(k?0x8a5a2e:B);bRev(v,x,H-3,z,6,y=>y<4?1.9:1.1,(X,y,Z)=>y===5?0xd8b888:X<-1?T.s:Z>0?T.l:T.b)}for(const[x,z]of[[-2,3],[1,1],[3,3]]){const c=TN(bi===2?0x9ac8e8:0xc8382e);ELL(v,x,H-.6,z,1.7,1.7,1.7,(X,Y)=>Y>H?c.h:c.b)}}
  bWeather(v,h,g,r,bi,{w:7})}},
 // бочка: клёпки, три обруча, утопленное дно. У второй сбоку кран
 brl:{n:2,sc:[.92,1.04],br:'wood',f(v,h,g,r,bi,i){const W=TN(hMix(BWD[bi],0x7a4a26,.3)),M=TN(BIR[bi]),H=15,R=y=>4.5+1.35*Math.sin((y+.5)/H*Math.PI);
  bRev(v,0,0,0,H,y=>R(y)+(y===2||y===7||y===12?.55:0),(x,y,z,d,k,a)=>{const s=Math.floor((a+Math.PI)/6.2832*16),rim=d>k-1.25;if(y===H-1&&!rim)return null;if(y===H-2&&!rim)return(z>>1)&1?W.s:W.b;if(y===2||y===7||y===12)return x<-k*.45?M.s:z>k*.35?(s%5===0?M.h:M.l):M.b;if(y===H-1)return s&1?W.l:W.h;const q=HN(s,3,bi);return x<-k*.55?W.s:q<.3?W.s:q<.68?W.b:W.l});
  if(i){hB(v,-1,4,6,2,2,1,0xd8a848);hB(v,-1,5,7,2,1,1,0xf0cc70);v.s(-1,3,7,0xc08a38);v.s(0,3,7,0xc08a38)}bWeather(v,h,g,r,bi,{w:6})}},
 // кувшин: амфора с ручками, пузатый горшок с крышкой, высокая урна с верёвкой
 jar:{n:3,sc:[.92,1.08],br:'clay',f(v,h,g,r,bi,i){const[c0,c1]=BCL[bi],T=TN(c0),Z=TN(c1),P=[[2.6,3.2,4.1,4.9,5.3,5.4,5.2,4.6,3.7,2.7,2.1,2,2.4,3],[3,4.2,5.2,5.7,5.8,5.6,5,4.1,3.6],[2.8,3.4,4.1,4.7,5,5.1,5,4.6,3.9,3.1,2.6,2.6,3.2]][i],B=[4,3,4][i];
  bRev(v,0,0,0,P.length,y=>P[y],(x,y,z,d,k,a)=>{const n=P.length;if(i!==1&&y>n-3&&d<k-1.15)return y===n-2?0x241a22:null;const u=Math.floor((a+Math.PI)/6.2832*18),l=x*-.5+z*.62;if(y===B||y===B+3&&i!==1)return l>1?Z.h:Z.b;if(y===B+1||y===B+2&&i!==1)return(u+(y-B))%3===0?Z.b:l>1.6?T.l:T.s;if(y===n-1)return T.h;return l>2.4?T.h:l>.8?T.l:l<-2.4?T.s:T.b});
  if(i===0)for(const s of[-1,1])LCK(v,[[s*2.4,11.4,0],[s*5.4,10.6,0],[s*5.2,7,0]],.95,.8,(t,x,y)=>y>9?T.h:T.l);
  if(i===1){bRev(v,0,9,0,3,y=>[4.2,3.4,1.9][y],(x,y,z)=>y===0?Z.b:z>0?T.l:T.b);bRev(v,0,12,0,2,()=>1.3,(x,y)=>y?Z.h:Z.b)}
  if(i===2){for(let k=0;k<22;k++){const a=k/22*6.283,x=Math.round(Math.cos(a)*2.9-.5),z=Math.round(Math.sin(a)*2.9-.5);v.s(x,10,z,k&1?0xd9b878:0xb08a4c)}LCK(v,[[1,10,3],[2,7,4.6],[1.6,5,5.2]],.7,.6,0xc8a262)}
  if(bi===3||bi===5)for(let k=0;k<9;k++){const a=k*.7+.3,y=B+1,x=Math.round(Math.cos(a)*(P[y]-.4)-.5),z=Math.round(Math.sin(a)*(P[y]-.4)-.5);if(v.has(x,y,z)&&k%3!==1)g.s(x,y,z,bi===5?0xc07aff:0xff8a3a)}bWeather(v,h,g,r,bi,{w:6})}},
 // мешок: складки ткани, верёвка, заплатка. Второй стоит рядом с малым и просыпал зерно
 sck:{n:2,sc:[.95,1.1],br:'cloth',f(v,h,g,r,bi,i){const T=TN(bi===2?0xb8c4d0:bi===5?0x8a7aa8:0xc0a06a),K=TN(0x7a5a34),one=(X,Z,S)=>{const H=Math.round(9*S);for(let y=0;y<H;y++){const t=y/H,k=S*(t<.12?4.9+t*8:t<.7?5.9-Math.abs(t-.36)*1.2:5.5-(t-.7)*11);for(let x=-Math.ceil(k);x<k;x++)for(let z=-Math.ceil(k*.9);z<k*.9;z++){const d=Math.hypot(x+.5,(z+.5)/.9);if(d>k)continue;const a=Math.atan2(z+.5,x+.5),f=Math.sin(a*7+t*1.4);v.s(X+x,y,Z+z,f>.62?T.h:f>.05?T.l:f<-.7?T.s:T.b)}}
   bRev(v,X,H,Z,1,()=>2.1*S+.3,()=>K.b);v.s(X+Math.round(2*S),H-1,Z+Math.round(1.6*S),K.l);v.s(X+Math.round(2*S),H-2,Z+Math.round(2*S),K.s);bRev(v,X,H+1,Z,2,y=>(y?2.9:2)*S+.2,(x,y,z,d,k)=>y&&d<k-1.2?0x5a452c:(x+z)&1?T.l:T.h)};
  one(i?-2:0,0,1);hB(v,i?-1:1,3,5,3,3,1,(x,y)=>(x+y)&1?0xa8794a:0x946638);if(i){one(5,3,.62);for(let k=0;k<11;k++){const a=k*2.4,d=Math.sqrt(k)*1.1;hB(v,Math.round(1+Math.cos(a)*d*1.4),0,Math.round(7+Math.sin(a)*d*.7),1,k<4?2:1,1,k%3?0xe8c25a:0xf6dc8a)}}bWeather(v,h,g,r,bi,{w:6})}},
 // ледяная глыба: внутри виднеются монеты и меч
 iceb:{n:2,sc:[.95,1.12],br:'ice',l:[0x9ad8ff,.6,.5,2.4],f(v,h,g,r,bi,i){const T={h:0xf4fcff,l:0xcdeaff,b:0xa4d2f4,s:0x78aede};GLB(h,0,5,0,6.6,6.6,5.8,9,r,T,{f:(c,x,y,z,a)=>{const q=Math.hypot(x+1,(y-4)*.9,z-1);if(q<3.4&&HN(x,y,z)<.7)return HN(x,y+3,z)<.35?0xfff0a8:0xf0b93a;return a>.9&&HN(x>>1,y>>1,z>>1)<.18?0xffffff:c}});if(i){GLB(h,6,2,2,3.4,3.4,3,8,r,T);LCK(v,[[-5,8,2],[-1.4,13.4,1]],.8,.7,(t)=>t>.6?0x7a5030:0xc8d4e0)}for(const q of[[-6,4],[4,5],[0,6]])hB(v,q[0],0,q[1],3,1,2,0xeef8ff)}},
 // гриб-дождевик: светящиеся трещины, лопается облаком спор
 pod:{n:3,sc:[.9,1.15],br:'spore',l:[0x5affd0,.4,.6,2.4],pal:SHC,f(v,h,g,r,bi,i){const P=SHC[i%3],T=TN(0xe4dccb),ball=(X,Z,R)=>{ELL(v,X,R*.86,Z,R,R*.92,R,(x,y,z)=>{const a=Math.atan2(z+.5-Z,x+.5-X),n=Math.abs(Math.sin(a*2.5+Math.sin(y*.8+X)*.7));if(y>R*.55&&n<.17){g.s(x,y,z,P[1]);return null}const l=(y-R*.8)/R*.8+(z-Z)/R*.45-(x-X)/R*.25;return HN(x,y,z)<.1?hMix(T.b,P[1],.35):l>.62?T.h:l>.2?T.l:l>-.35?T.b:T.s});hB(g,X-1,Math.round(R*1.76)-1,Z-1,2,1,2,P[2])};
  ball(0,0,5.6);ball(6,3,3.4);if(i!==1)ball(-5,4,3);for(let k=0;k<6;k++){const a=k*1.05;hB(v,Math.round(Math.cos(a)*6-1),0,Math.round(Math.sin(a)*5-1),2,1,2,[0x2f7a68,0x3a9078][k&1])}}},
 // жеода: каменный шар с трещиной, из неё светят кристаллы
 geo:{n:3,sc:[.92,1.12],br:'stone',l:[0,.4,.6,2.6],pal:[CRC.c,CRC.p,CRC.v],f(v,h,g,r,bi,i){const T=pRock(bi,1.05),P=[CRC.c,CRC.p,CRC.v][i%3],a0=.5+i*.9,nx=Math.cos(a0)*.5,nz=Math.sin(a0)*.4;GLB(v,0,5.2,0,6.4,6,6,14,r,T);for(const q of[...v.m.values()]){const[x,y,z]=q,s=(x+.5)*nx+(y-5)*.8+(z+.5)*nz+Math.sin((x-z)*.7)*.6;if(Math.abs(s)<.95){const o=!v.has(x+1,y,z)||!v.has(x-1,y,z)||!v.has(x,y,z+1)||!v.has(x,y+1,z);if(o)g.s(x,y,z,HN(x,y,z)<.3?P[2]:P[1])}}for(const[a,b,L]of[[.6,.7,4],[-.5,.8,3.4],[.1,1,4.6]])CRY(h,a*3,5,2.6,a,.2,b,L,1.1,(k,t)=>hMix(P[0],P[t>.7?2:1],Math.max(0,Math.min(1,(k-.5)*1.4+t*.3))));pDust(v,r,6,3,T)}},
 // рунный сосуд: тёмная ваза, кольцо горящих знаков, сияние из горлышка
 rvas:{n:2,sc:[.92,1.08],br:'clay',l:[0xb07aff,.6,.7,2.6],f(v,h,g,r,bi,i){const T=TN(0x46366a),G=TN(0xd8a848),P=i?[2.4,2.6,3.4,4.4,5.2,5.6,5.6,5.2,4.4,3.4,2.6,2.4,2.8,3.4]:[3.2,3.8,4.4,4.8,5,5,4.8,4.4,3.8,3.2,2.8,3.2,3.8];bRev(v,0,0,0,P.length,y=>P[y],(x,y,z,d,k,a)=>{const n=P.length;if(y>n-3&&d<k-1.15){if(y===n-2)g.s(x,y,z,0x9a5cf0);return null}const u=Math.floor((a+Math.PI)/6.2832*20),l=x*-.5+z*.62;if(y===0||y===n-1)return G.l;if(y===3||y===8)return l>1?G.h:G.b;if(y>4&&y<8&&d>k-1.1&&[[1,0,1],[1,1,0],[0,1,1],[0,0,0]][u%4][y-5]&&u%5!==4){g.s(x,y,z,y===6?0xe0c0ff:0xb478ff);return null}return l>2.2?T.h:l>.8?T.l:l<-2.4?T.d:T.b})}},
 // пороховая бочка: красные клёпки, знак огня, тлеющий фитиль
 bomb:{n:1,sc:[.96,1.02],br:'boom',l:[0xff8a3a,1,.5,2.2],f(v,h,g,r,bi){const W=TN(0xb23a2c),M=TN(0x3c3a46),H=12,R=y=>4.2+1.2*Math.sin((y+.5)/H*Math.PI);bRev(v,0,0,0,H,y=>R(y)+(y===1||y===10?.5:0),(x,y,z,d,k,a)=>{const s=Math.floor((a+Math.PI)/6.2832*14),rim=d>k-1.2;if(y===H-1&&!rim)return null;if(y===H-2&&!rim)return(z>>1)&1?0x8a6238:0x9c7244;if(y===1||y===10)return z>k*.35?M.l:M.b;if(y>2&&y<9&&z>0&&Math.abs(x+.5)<3.2)return y===3||y===8?0xe8d8b0:0xf4e8c6;if(y===H-1)return W.h;const q=HN(s,2,1);return x<-k*.55?W.s:q<.35?W.b:W.l});
  // язык пламени на светлой табличке
  for(const[x,y]of[[-1,3],[0,3],[-2,4],[-1,4],[0,4],[1,4],[-1,5],[0,5],[-1,6],[0,6],[0,7]]){let z=7;while(z>0&&!v.has(x,y,z))z--;v.s(x,y,z,y>5?0xf0a030:0xd8421e)}
  LCK(v,[[0,10,0],[.6,13,.4],[2.2,14.4,1]],.75,.6,(t)=>(t*9|0)&1?0xd8c090:0xa88a58);g.s(2,15,1,0xfff0b0);g.s(1,15,1,0xffb04a);g.s(2,14,1,0xff8a2a);g.s(2,15,0,0xff9a3a)}},
 // что остаётся на полу
 dbwood:{n:2,f(v,h,g,r,bi){const W=TN(BWD[bi]),M=TN(BIR[bi]);for(let k=0;k<8;k++){const a=r()*6.283,d=1.5+r()*5,x=Math.cos(a)*d,z=Math.sin(a)*d*.8,q=r()*3.14,L=2.4+r()*2.6;LCK(v,[[x-Math.cos(q)*L,.4,z-Math.sin(q)*L],[x+Math.cos(q)*L,.4+(r()<.3?1.4:0),z+Math.sin(q)*L]],.95,.85,(t,X,y)=>k%3===0?W.s:k%3===1?W.b:t>.9?W.h:W.l)}for(let k=0;k<3;k++)v.s(Math.round((r()-.5)*9),0,Math.round((r()-.5)*7),M.l)}},
 dbclay:{n:2,f(v,h,g,r,bi){const[c0,c1]=BCL[bi],T=TN(c0);for(let k=0;k<11;k++){const a=k*2.4,d=1+Math.sqrt(k)*1.7,x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d*.85),w=1+(r()*3|0);hB(v,x,0,z,w,1,1+(r()*2|0),k%4===0?c1:k&1?T.l:T.b);if(r()<.4)v.s(x,1,z,T.h)}}},
 dbcloth:{n:2,f(v,h,g,r,bi){const T=TN(0xc0a06a);ELL(v,0,0,0,5,1.5,4,(x,y,z)=>y<0||HN(x>>1,1,z>>1)<.2?null:(x+z)&1?T.b:T.l);for(let k=0;k<16;k++){const a=k*2.4,d=1.6+Math.sqrt(k)*1.3;hB(v,Math.round(Math.cos(a)*d),0,Math.round(Math.sin(a)*d*.8),1,k<6?2:1,1,k%3?0xe8c25a:0xf6dc8a)}}},
 dbice:{n:2,f(v,h,g,r,bi){for(let k=0;k<10;k++){const a=k*2.4,d=1+Math.sqrt(k)*1.8,w=1+(r()*2|0);hB(h,Math.round(Math.cos(a)*d),0,Math.round(Math.sin(a)*d*.85),w,1+(r()<.35?1:0),w,k%3===0?0xf4fcff:k%3===1?0xcdeaff:0xa4d2f4)}}},
 dbspore:{n:2,f(v,h,g,r,bi,i){const P=SHC[i%3];ELL(v,0,0,0,5.4,1.3,4.6,(x,y,z,q)=>y<0||q<.35||HN(x>>1,2,z>>1)<.3?null:(x+z)&1?0xe4dccb:0xcfc4ae);for(let k=0;k<8;k++){const a=k*2.4,d=1+Math.sqrt(k)*2;g.s(Math.round(Math.cos(a)*d),0,Math.round(Math.sin(a)*d*.85),k&1?P[1]:P[2])}}},
 dbstone:{n:2,f(v,h,g,r,bi){const T=pRock(bi,1.05),P=CRC.c;for(let k=0;k<6;k++){const a=k*2.4,d=1.5+Math.sqrt(k)*2;GLB(v,Math.cos(a)*d,.6,Math.sin(a)*d*.85,1.4+r()*.9,1.2+r()*.6,1.4+r()*.7,7,r,T)}for(let k=0;k<4;k++)g.s(Math.round((r()-.5)*10),0,Math.round((r()-.5)*8),k&1?P[1]:P[2])}},
 // летящие куски
 pcwood:{n:2,f(v,h,g,r,bi,i){const W=TN(BWD[bi]);hB(v,-4,0,-1,i?6:8,1,2,(x,y,z)=>x===-4||x===(i?1:3)?W.h:z?W.l:W.b)}},
 pcclay:{n:2,f(v,h,g,r,bi,i){const[c0,c1]=BCL[bi],T=TN(c0);for(let x=-2;x<3;x++)for(let y=0;y<4;y++)if(!(x===2&&y>1||x===-2&&y===0))v.s(x,y,Math.abs(x)>1?0:1,y===2&&i?c1:y>2?T.h:T.b)}},
 pcice:{n:2,f(v,h,g,r,bi,i){hB(h,-1,0,-1,2,i?4:3,2,(x,y)=>y>1?0xf4fcff:0xa4d2f4);h.s(1,0,0,0xcdeaff)}},
 pcstone:{n:2,f(v,h,g,r,bi,i){GLB(v,0,1.6,0,2,1.8,1.9,7,r,pRock(bi,1.05));if(i)g.s(0,3,1,CRC.c[1])}},
 pcspore:{n:2,f(v,h,g,r,bi,i){const T=TN(0xe4dccb);hB(v,-2,0,-1,4,1,3,(x,y,z)=>(x+z)&1?T.b:T.l);v.s(1,1,0,T.h)}},
 pccloth:{n:2,f(v,h,g,r,bi,i){const T=TN(0xc0a06a);if(i)hB(v,0,0,0,1,1,1,0xf6dc8a);else hB(v,-2,0,-2,4,1,3,(x,y,z)=>(x+z)&1?T.b:T.l)}},
 // монета и капли силы
 coin:{n:1,s:1/24,f(v,h,g){const G=TN(0xeab53a);for(let x=-4;x<4;x++)for(let y=0;y<8;y++){const d=Math.hypot(x+.5,y-3.5);if(d>3.9)continue;for(let z=-1;z<1;z++)h.s(x,y,z,d>2.9?(z?G.b:G.s):y>4?0xfff0a8:G.l)}for(const z of[-1,0])for(const[x,y]of[[-1,2],[0,2],[-1,3],[0,3],[-1,4],[0,4],[-1,5],[0,5]])h.s(x,y,z,0xc88a24)}},
 orbh:{n:1,s:1/24,f(v,h,g){ELL(g,0,3.4,0,3.4,3.4,3.4,(x,y,z)=>y>4&&x<0?0xffd0d0:y>2?0xff5a5a:0xc82838)}},
 orbm:{n:1,s:1/24,f(v,h,g){ELL(g,0,3.4,0,3.4,3.4,3.4,(x,y,z)=>y>4&&x<0?0xdcecff:y>2?0x5a9aff:0x2a50c8)}}
});
for(const[k,q]of Object.entries({box:.46,brl:.4,jar:.36,sck:.38,iceb:.44,pod:.42,geo:.42,rvas:.36,bomb:.36}))PROP[k].cr=q;
