// ===== Сундуки подземелий: 0 деревянный, 1 окованный, 2 золотой. Крышка отдельно, петли сзади. bi: порода подземелья =====
const FCW=(bi,i)=>TN(i===2?0x93303f:i?hMix(BWD[bi],0x3a2a20,.45):BWD[bi]),FCM=(bi,i)=>TN(i===2?0xe8b03e:i?0xa2acbe:BIR[bi]),FCB=[[[-8,2],[6,2]],[[-10,2],[-5,1],[4,1],[8,2]],[[-10,3],[7,3]]];
// короб: доски, кованые полосы, кромка. Y приподнимает его над полом: у мимика под ним лапы
function fcBase(v,bi,i,Y){const W=FCW(bi,i),M=FCM(bi,i),pl=(u,y,w)=>y===2||y===5?W.d:HN(u>>2,y>>1,w)<.3?W.s:HN(u>>1,y,w)<.2?W.l:W.b;
 for(let x=-10;x<10;x++)for(let y=0;y<8;y++)for(let z=-7;z<7;z++)if(x<-8||x>7||z<-5||z>4||y<2)v.s(x,Y+y,z,x===-10||x===9?pl(z+20,y,1):pl(x+20,y,2));
 for(const[x0,w]of FCB[i])for(let y=0;y<8;y++)for(let x=x0;x<x0+w;x++){v.s(x,Y+y,7,i&&(y===1||y===4)&&x===x0?M.h:y>5?M.l:x===x0?M.l:M.b);v.s(x,Y+y,-8,M.s)}
 if(i){for(let x=-10;x<10;x++){v.s(x,Y,7,M.s);v.s(x,Y+7,7,M.h);v.s(x,Y+7,-8,M.b)}
  for(const x of[-11,10]){for(let z=-7;z<7;z++){v.s(x,Y,z,M.s);v.s(x,Y+7,z,M.l);if(z<-5||z>4)hB(v,x,Y+1,z,1,6,1,M.b)}hB(v,x<0?-12:11,Y+4,-2,1,1,4,M.l);v.s(x,Y+4,-2,M.b);v.s(x,Y+4,1,M.b)}}
 else for(let x=-10;x<10;x++){v.s(x,Y+7,6,W.l);if(x<-8||x>7)for(let z=-7;z<7;z++)v.s(x,Y+7,z,W.l)}
 // золотой: накладной ромб с камнем и ножки
 if(i===2){for(let a=-3;a<3;a++)for(let b=0;b<6;b++){const d=Math.abs(a+.5)+Math.abs(b-2.5);if(d<3.4)v.s(a,Y+b,7,d>2.2?M.l:M.b)}for(const x of[-10,7])for(const z of[-7,5])hB(v,x,Y-1,z,3,1,2,M.s)}}
// крышка: петля в точке z=0
function fcLid(v,bi,i){const W=FCW(bi,i),M=FCM(bi,i),HT=z=>Math.round(5.7*Math.sqrt(Math.max(0,1-((z-6.5)/7.5)**2)));
 for(let x=-10;x<10;x++)for(let z=0;z<14;z++){const H=HT(z);for(let y=0;y<H;y++){if(y<H-2&&x>-9&&x<8&&z>1&&z<12)continue;v.s(x,y,z,z%4===3?W.d:HN((x+20)>>2,1,z>>1)<.3?W.s:y>4?W.l:W.b)}}
 for(const[x0,w]of FCB[i])for(let x=x0;x<x0+w;x++)for(let z=0;z<14;z++){const H=HT(z);v.s(x,H,z,z>8?M.h:z>3?M.l:M.b);if(z===13)for(let y=0;y<H;y++)v.s(x,y,14,M.b)}
 for(let x=-10;x<10;x++)v.s(x,0,14,i?M.l:W.l);if(i)for(const x of[-11,10])for(let z=0;z<14;z++)v.s(x,0,z,M.b)}
Object.assign(PROP,{
 fchB:{n:3,f(v,h,g,r,bi,i){fcBase(v,bi,i,i===2?1:0);const Y=i===2?1:0;
  // внутри: у простого холст и несколько монет, у окованного горка, у золотого горка с камнями
  for(let x=-8;x<8;x++)for(let z=-5;z<5;z++){const k=Math.cos((x+.5)*.2)*Math.cos((z+.5)*.3),y=(i?4:3)+Math.round(k*(i===2?2.4:1.7)+HN(x>>1,1,z>>1)*.9);hB(v,x,Y+2,z,1,y-2,1,i?PGO.s:0x5a4632);const c=i||HN(x,7,z)<.34;(c?h:v).s(x,Y+y,z,!c?((x+z)&1?0x9a7a52:0x8a6a46):HN(x,2,z)<.25?0xfff2b0:HN(x,3,z)<.3?0xe0a03a:0xffd05a)}
  if(i===2)for(const[x,z,c]of[[-6,1,0xff5a6a],[3,2,0x6ad0ff],[6,-3,0x8aff9a],[-2,-2,0xd08aff]])hB(g,x,Y+6,z,2,2,2,c)}},
 fchL:{n:3,f(v,h,g,r,bi,i){fcLid(v,bi,i);const K=TN(i===1?0xe0b04a:i===2?0xf2c65a:BIR[bi]);
  if(i<2){hB(v,-2,-3,15,4,5,1,(x,y)=>y===1?K.h:y===-3?K.s:K.l);hB(v,-1,-2,16,2,2,1,0x1a1420)}
  else{hB(v,-3,-3,15,6,6,1,(x,y)=>(x===-3||x===2)&&(y===-3||y===2)?null:y>1?K.h:y<-2?K.s:K.l);hB(g,-1,-1,16,2,2,1,(x,y)=>y?0xffe0ea:0xff4a72)}}},
 // горка монет для сокровищницы: круглые монеты лежат слоями, сверху кубок или камни
 gpile:{n:2,sc:[.9,1.2],l:[0xffc860,.4,.7,2.2],f(v,h,g,r,bi,i){const RX=i?11:9.5,RZ=i?8.5:7.5,HM=i?7.4:5.6,Y=(x,z)=>{const d=Math.hypot((x+.5)/RX,(z+.5)/RZ);return d>1?0:Math.max(1,Math.round(Math.pow(1-d,.8)*HM+HN(x>>1,4,z>>1)*.9))};
  for(let x=-12;x<12;x++)for(let z=-9;z<9;z++){const H=Y(x,z);if(H>1)hB(v,x,0,z,1,H-1,1,(a,y)=>y%2?0xb87420:0xd8922e)}
  // монета: восьмиугольник 4×4, светлая середина, тёмный край
  const co=(x,z,y,t)=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){const e=(a===0||a===3)+(b===0||b===3);if(e===2)continue;h.s(x+a,y,z+b,e?(b===3||a===0?PGO.l:0xc88428):t?0xfff0a8:0xffd85e)}};
  const C=[];for(let k=0;k<64;k++){const a=k*2.399,q=Math.sqrt(k/64)*1.08;C.push([Math.round(Math.cos(a)*q*RX-2),Math.round(Math.sin(a)*q*RZ-2)])}C.reverse();C.forEach(([x,z],k)=>co(x,z,Y(x+1,z+1),k%3===0));
  for(const[a,q]of[[.4,1.28],[2.3,1.2],[3.6,1.34],[5.2,1.25]])co(Math.round(Math.cos(a)*q*RX-2),Math.round(Math.sin(a)*q*RZ-2),0,1);
  const gem=(x,z,c,L)=>{const y=Y(x,z)+1;hB(g,x,y,z,3,1,3,c);hB(g,x,y+1,z,2,1,2,L)};gem(-6,2,0x4ab0ff,0xc8ecff);gem(4,3,0xff4a62,0xffc0c8);if(!i)gem(-1,-3,0x5ad87a,0xccffd8);
  if(i){const y=Y(0,-1)+1;hB(h,-2,y,-3,4,1,4,PGO.b);hB(h,-1,y+1,-2,2,2,2,PGO.l);for(let a=-3;a<3;a++)for(let b=-4;b<2;b++)for(let t=0;t<4;t++){const e=Math.max(Math.abs(a+.5),Math.abs(b+1.5));if(t===0?e<2.2:e>2&&!(Math.abs(a+.5)>2&&Math.abs(b+1.5)>2))h.s(a,y+3+t,b,t===3?0xfff2b0:b===1?PGO.l:PGO.b)}hB(v,-2,y+4,-3,4,2,4,0x7a1430);hB(g,-1,y+5,2,2,1,1,0xff4a72)}}},
 // стена с трещинами: i стадия. Трещины одни и те же, но с каждым ударом длиннее, шире, и камни выпадают один за другим
 swall:{n:3,l:[0xffc26a,1,.8,2.6],f(v,h,g,r,bi,i){const T=pRock(bi,.86),D=0x08060c,S=new Map();let q=9173+bi*131;const R=()=>(q=q*16807%2147483647)/2147483647,put=(x,y,w,l)=>{for(let a=0;a<w;a++){const k=(x+a)+','+y;if(x+a<-16||x+a>15||y<1||y>30)return;S.set(k,l||S.get(k)||0)}};
  // трещина ломаная: короткие отрезки то в одну, то в другую сторону, от неё отходят ветки
  const run=(x,y,a,n,w,br)=>{let s=R()<.5?1:-1;for(let k=0;k<n;){const m=3+(R()*3|0),b=a+s*(.3+R()*.45);s=-s;for(let j=0;j<m&&k<n;j++,k++){x+=Math.cos(b);y+=Math.sin(b);put(Math.round(x),Math.round(y),w&&k<n*.6?2:1,Math.hypot(x,y-14)<3+i*3.4&&R()<.85?1:0)}if(br&&R()<.62)run(x,y,a+s*(.75+R()*.4),n*.42,0,0)}};
  const A=[.5,2.55,-1.2,1.5,-2.35,-.35,3.4];A.forEach((a,k)=>{const n=[13,14,12,14,11,12,12][k]*(.72+i*.17),z=q+k*7919;run(0,14,a,n,i>0?1:0,1);q=z%2147483647});
  for(const[k,l]of S){const[x,y]=k.split(',').map(Number);if(l)g.s(x,y,0,HN(x,y,1)<.35?0xfff0b8:0xffb648);else v.s(x,y,0,D)}
  for(const k of S.keys()){const[x,y]=k.split(',').map(Number);if(!S.has((x-1)+','+(y-1))&&y>1&&HN(x,y,5)<.5&&!S.has(x+','+(y-1)))v.s(x,y-1,0,T.l)}
  // камни кладки: пока держатся, торчат из стены, потом на их месте дыра, из которой светит
  [[-10,16,8,5,1],[3,7,9,5,2],[1,19,7,4,9]].forEach(([x,y,w,t,n])=>{if(i>=n){for(let a=0;a<w;a++)for(let b=0;b<t;b++){const e=a===0||b===0||a===w-1||b===t-1;(e?v:g).s(x+a,y+b,0,e?D:HN(a,b,2)<.4?0xffe49a:0xffa83a);if(e)g.m&&0}}
   else{const z=1+(n>2?0:i);hB(v,x-1,y-1,0,w+2,t+2,1,D);hB(v,x,y,0,w,t,z+1,(a,b,c)=>c<z?T.s:b===t-1?T.h:b===0?T.s:HN(x+a>>1,y+b>>1,7)<.3?T.d:HN(x+a,y+b,9)<.2?T.l:T.b)}});
  // выпавшие камни у подножия
  for(let k=0;k<4+i*3;k++){const x=-10+k*20/(4+i*3)+R()*4,s=1.2+R()*1.5;GLB(v,x,s*.5,1.8+R()*4,s*1.25,s*.9,s,8,r,T)}}}
});
for(const[k,q]of Object.entries({fchB:.62}))PROP[k].cr=q;
// ===== Мимик: тот же окованный сундук, только с зубами, глазами, языком и лапами =====
function mimic(bi){const R=RIG('mim'),s=1/16,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),F=TN(0xb8385a),BN=TN(0xf2e6ca),LG=TN(hMix(BWD[bi],0x3a2230,.55));
 // зуб: сужается к острию, k: вверх или вниз
 const th=(v,x,y,z,h,k,w)=>{for(let j=0;j<h;j++){const q=j<h*.55?w:1;hB(v,x+(k>0||q===w?0:w-1),y+j*k,z,q,1,j<2?2:1,j>h-2?0xfffdf4:j?BN.l:BN.s)}};
 dr(bd,v=>{fcBase(v,bi,1,3);for(let x=-8;x<8;x++)for(let z=-5;z<5;z++)v.s(x,6,z,HN(x>>1,1,z>>1)<.35?0x54142c:0x3a0f22);for(let x=-8;x<8;x++)for(const z of[-5,4])hB(v,x,7,z,1,3,1,0x6a1c36);for(const x of[-8,7])for(let z=-5;z<5;z++)hB(v,x,7,z,1,3,1,0x6a1c36);
  for(const[x,h]of[[-8,5],[-5,3],[-2,2],[1,3],[4,2],[6,5]])th(v,x,11,5,h,1,2);for(const z of[-3,1])for(const x of[-9,8])th(v,x,11,z,3,1,1)},1,.1);
 const L=u.lid=J(bd,0,11,-7);dr(L,(v,g)=>{fcLid(v,bi,1);for(let x=-8;x<8;x++)for(let z=2;z<12;z++)v.s(x,Math.max(0,Math.round(5.7*Math.sqrt(Math.max(0,1-((z-6.5)/7.5)**2)))-3),z,HN(x>>1,2,z>>1)<.3?0x54142c:0x7a2240);
  for(const[x,h]of[[-7,4],[-4,3],[-1,4],[2,3],[5,4]])th(v,x,-1,11,h,-1,2);for(const z of[3,7])for(const x of[-8,7])th(v,x,-1,z,3,-1,1);
  // глаза под сдвинутыми бровями
  for(const k of[0,1]){const X=x=>k?x:-x-1;for(let x=2;x<8;x++)for(let y=1;y<6;y++){const e=Math.hypot((x-4.6)/2.9,(y-2.9)/2.3);if(e>1.08)continue;if(e>.8)v.s(X(x),y,14,0x2a1218).s(X(x),y,15,0x2a1218);else if(x===4&&y>1&&y<5)v.s(X(x),y,15,0x1a0a10);else g.s(X(x),y,15,y>3?0xfff4b0:x>5?0xffb02a:0xffd84a)}for(const[x,y]of[[1,4],[2,4],[2,5],[3,5],[4,6],[5,6],[6,7],[7,7]])hB(v,X(x),y,14,1,1,3,0xa2acbe)}},1,.1);
 // язык из двух частей
 const t1=u.tg=J(bd,0,8,2);dr(t1,v=>{for(let z=0;z<8;z++)hB(v,-3,0,z,6,2,1,(x,y)=>y?(x===-1||x===0?F.s:x<0?F.h:F.l):F.d)},1,.1);
 const t2=u.tg2=J(t1,0,1,7.5);dr(t2,v=>{for(let z=0;z<9;z++){const w=z>7?1:z>5?2:3;hB(v,-w,-1,z,w*2,2,1,(x,y)=>y===0?(x===-1||x===0?F.s:x<0?F.h:F.l):F.d)}},1,.1);
 // четыре когтистые лапы
 u.L=[];for(const z of[4.4,-4.4])for(const x of[-7,7]){const a=J(R.g,x,3.6,z);dr(a,v=>{ELL(v,0,-1,0,2.7,2.6,2.7,(X,y,Z)=>y>0?LG.b:X<0?LG.l:LG.s);hB(v,-3,-4,-1,6,2,5,(X,y,Z)=>y>-4?LG.l:LG.b);for(const k of[-3,-1,1])hB(v,k,-4,4,2,1,2,(X,y,Z)=>Z>4?0xfffdf4:BN.b)},1,.1);u.L.push(a)}
 return R.g}
