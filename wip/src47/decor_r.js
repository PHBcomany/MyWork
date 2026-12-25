 // ----- вещи, которые стоят во дворе с самого начала -----
 // колодец: кладка кольцом, вода, ворот с верёвкой и ведром, навес из черепицы, вокруг плиты
 well:{hv:1,f(v,h,g,r){const N0=15,ang=(a,n,o)=>(a+3.1416)/(6.2832/n)+(o||0);
  dCyl(v,0,0,0,1,18.4,(x,y,z,d,k,a)=>{const q=ang(a,N0),i=Math.floor(q);return d<10||d>15+HN(i,1,1)*3||q-i<.1&&d>12?null:HN(i,2,1)<.3?DS.l:HN(x,1,z)<.1?DSD.l:DS.b});
  dCyl(v,0,0,0,13,y=>y<2?12.4:y>10?12.6:11.4,(x,y,z,d,k,a)=>{if(d<8)return y===8?(HN(x>>1,1,z>>1)<.22?DWT[1]:HN(x,2,z)<.06?DWT[2]:DWT[0]):null;const w=y>>2,q=ang(a,13,(w&1)*.5),i=Math.floor(q),e=q-i;
   if(y>10)return e<.1&&d>9?DSD.b:HN(i,w,3)<.4?DS.l:DS.h;if(y%4===3||e<.11)return DSD.s;return y<4&&HN(x>>1,y>>1,z>>1)<.22?DLV[HN(x,y,z)<.5?0:1]:HN(i,w,1)<.3?DS.l:HN(i,w,2)<.25?DSD.b:DS.b});
  for(const s of[-12,10]){hB(v,s,12,-2,2,21,3,(x,y,z)=>y===12||y===24?DI.b:z>-1?DK.l:HN(x,y>>2,1)<.3?DK.s:DK.b);hB(v,s,31,-9,2,2,18,dPz(DK));hB(v,s,33,-1,2,7,2,DK.b);for(const k of[-1,1])for(let q=0;q<5;q++)hB(v,s,26+q,k>0?2+q:-4-q,2,2,1,DK.s)}
  for(let x=-10;x<10;x++){const R=Math.abs(x+.5)<3.6?2.6:1.7;for(let y=-3;y<3;y++)for(let z=-3;z<3;z++)if(Math.hypot(y+.5,z+.5)<=R)v.s(x,25+y,z,R>2?(x&1?0xb89e6a:0xe0cc98):x%5===0?DW.s:DW.b)}
  hB(v,12,24,-1,3,2,2,DI.l);hB(v,14,20,-1,1,5,2,DI.b);hB(v,15,20,-1,4,2,2,DW.h);
  hB(v,-1,20,-1,2,3,2,(x,y)=>y&1?0xd8c48e:0xb89e6a);dCyl(v,0,0,14,20,y=>2.7+(y-14)*.2,(x,y,z,d,k,a)=>d<k-1.4&&y>15?(y===18?DWT[1]:null):y===16?DI.l:dStv(DW,1.7)(x,y,z,d,k,a));for(const s of[-4,3])hB(v,s,19,-1,1,2,2,DI.l);hB(v,-4,21,-1,8,1,2,DI.b);
  for(let i=0;i<13;i++){const y=42-Math.round(i*.7),q=Math.floor(i/3);for(let x=-16;x<16;x++){const j=Math.floor((x+60+(q&1)*3)/6),c0=(x+60+(q&1)*3)%6===0?0x7e3c2c:HN(j,q,5)<.3?0xb8604a:HN(j,q,9)<.28?0x9a4a38:0xaa5642,c=i%3===2?sd(c0,.8):c0;for(const z of[i,-i-1]){v.s(x,y,z,c);v.s(x,y-1,z,x===-16||x===15?DK.b:sd(c0,.6))}}}
  hB(v,-17,43,-1,34,1,2,0x7a3a2a);for(const s of[-18,16])hB(v,s,42,-1,2,3,2,DG.b);
  for(const[x,z,i]of[[-15,8,0],[-13,11,4],[14,9,1],[12,-12,6],[-14,-9,3]]){v.s(x,1,z,DLV[1]);v.s(x,2,z,DLV[2]);v.s(x+1,1,z,DLV[0]);dFl(v,x,3,z,DFL[i])}}},
 // сено: три тюка с верёвками, рассыпанная солома, сверху спит кот
 hayb:{f(v,h,g,r){const P=[0xd9b048,0xc99c38,0xe8c565,0xb3862c,0xf2d98a],bl=(X,Y,Z,W,H,D)=>{hB(v,X,Y,Z,W,H,D,(x,y,z)=>{const e=(x===X||x===X+W-1)+(y===Y||y===Y+H-1)+(z===Z||z===Z+D-1);return e>2||e>1&&HN(x,y,z)<.45?null:x===X+4||x===X+W-5?((y+z)&1?0x8a5a2e:0x6e4522):P[HN(y===Y+H-1?x>>1:x>>2,y,z)*4.9|0]});for(let i=0;i<12;i++)hB(v,X+1+(r()*(W-3)|0),Y+1+(r()*(H-2)|0),i&1?Z-1:Z+D,2,1,1,P[i%5])};
  bl(-8,0,-15,17,9,14);bl(-8,0,0,17,9,14);bl(-7,9,-8,16,8,13);for(let i=0;i<26;i++){const x=Math.round(-13+r()*26),z=Math.round(-20+r()*40);if(!v.has(x,0,z)&&!v.has(x+1,0,z))hB(v,x,0,z,i%3?2:1,1,i%3?1:2,P[i%5])}
  // серый полосатый кот: спина буханкой, белые грудка и лапы, хвост обвит вокруг, спит
  const K=0x9494a6,KL=0xacacbe,KD=0x5a5a6e,WH=0xf6f1e8,PK=0xf0a0a8;hB(v,-7,17,-5,10,5,7,(x,y,z)=>{const e=(x===-7||x===2)+(y===21)+(z===-5||z===1);return e>1&&(y===21||HN(x,y,z)<.6)?null:(x+20)%3===0&&(y>18||HN(x,y,z)<.5)?KD:y===21?KL:y===17?WH:K});
  hB(v,1,18,-1,7,5,5,(x,y,z)=>{const e=(x===1||x===7)+(y===18||y===22)+(z===-1||z===3);return e>2?null:z===3&&y<20&&x>1&&x<7?WH:y===22&&z<2&&x%2===0?KD:y===22?KL:K});for(const x of[1,6]){hB(v,x,23,1,2,1,2,(a,b,z)=>z===2?PK:K);v.s(x===1?1:7,24,1,K)}for(const x of[2,3,5,6])v.s(x,20,4,0x3a3a4a);v.s(4,19,4,PK);hB(v,2,17,1,5,1,4,WH);
  for(let q=0;q<9;q++)hB(v,-8+q,17,q<2?0+q:2,1,2,2,q>6?WH:q%3===0?KD:K)}},
 // телега: дощатый кузов, колёса с семью спицами, оглобли, внутри тыквы, мешок и сено
 wcart:{hv:1,f(v,h,g,r){hB(v,-17,9,-9,34,2,18,(x,y,z)=>y===9?DK.b:(z+20)%4===0?DK.l:dPx(DW)(x,y,z));for(const z of[-10,9]){hB(v,-17,9,z,34,2,1,DK.s);for(const y of[11,14])hB(v,-17,y,z,34,2,1,dPx(y>12?DW:TN(0x8a5c36)));for(const x of[-17,-6,5,15])hB(v,x,9,z<0?z-1:z+1,2,8,1,DK.l)}
  for(const x of[-18,17]){for(const y of[11,14])hB(v,x,y,-9,1,2,18,dPz(y>12?DW:TN(0x8a5c36)));for(const z of[-8,-1,6])hB(v,x<0?x-1:x+1,9,z,1,8,2,DK.l)}
  for(const z of[-14,12])for(let a=-9;a<9;a++)for(let b=-9;b<9;b++){const d=Math.hypot(a+.5,b+.5),q=Math.abs(((Math.atan2(b+.5,a+.5)+6.2832)/(6.2832/7))%1-.5);if(d>8.8||d<6.8&&d>2.6&&q<.34)continue;hB(v,2+a,9+b,z,1,1,2,d>7.8?DI.l:d>6.8?DK.l:d<2.6?DG.b:DW.b)}hB(v,1,8,-12,2,2,24,DI.b);
  for(const z of[-8,6])for(let q=0;q<22;q++)hB(v,-20-q,Math.round(10-q*q*.018),z,1,2,2,q%9===4?DI.l:HN(q>>2,z,1)<.3?DW.l:DW.b);hB(v,-41,2,-6,2,2,12,DK.l);hB(v,-14,0,-2,2,9,4,DK.b);hB(v,-15,0,-3,4,1,6,DK.s);
  const pk=(X,Y,Z,R)=>{ELL(v,X,Y,Z,R,R*.84,R,(x,y,z)=>{const i=Math.floor((Math.atan2(z+.5-Z,x+.5-X)+3.15)*1.75);return i&1?(y>Y+R*.3?0xf0a040:0xe6862a):(y>Y+R*.3?0xe08a30:0xcc6c1e)});hB(v,Math.round(X)-1,Math.round(Y+R*.8),Math.round(Z)-1,2,2,2,(x,y)=>y&1?0x5a7a34:0x7a9a48)};pk(-11,15,-3,5.4);pk(-10,14.4,5,4.2);pk(-2.6,14.6,-4,4.4);
  ELL(v,4,15.4,4,5,6.2,4.6,(x,y,z)=>y<11?null:HN(x>>1,y>>2,z>>1)<.3?0xb89c6c:HN(x,y,z)<.12?0xa88a5a:0xcbb080);hB(v,2,20,2,4,2,4,0x8a5a2e);hB(v,1,22,1,6,2,6,(x,y,z)=>(x===1||x===6)&&(z===1||z===6)?null:0xd8c094);
  const P=[0xd9b048,0xc99c38,0xe8c565,0xb3862c,0xf2d98a];ELL(v,11,12,-2,6,5,7,(x,y,z,q)=>y<11||x>16||q>.7&&HN(x,y,z)<.3?null:P[HN(x>>1,y,z)*4.9|0]);for(let i=0;i<9;i++)hB(v,-14+(r()*28|0),0,-16+(r()*32|0),2,1,1,P[i%5])}},
 // бочки у стены: две внизу, бочонок сверху
 brls:{f(v,h,g,r){const br=(X,Z,Y,R,H)=>dCyl(v,X,Z,Y,Y+H,y=>R*.86+Math.sin((y-Y+.5)/H*3.14)*R*.18,(x,y,z,d,k,a)=>{const q=y-Y;return q===2||q===H-3?DI.l:q===H-1?(d>k-1.4?DW.h:(z+40)%3===0?DK.b:DW.s):q===H-2&&d<k-1.4?DK.b:dStv(DW,2)(x,y,z,d,k,a)});br(0,-6,0,5.6,14);br(0,6,0,5.6,14);br(0,0,14,4.8,11);hB(v,4,17,-1,2,2,2,DG.b);hB(v,5,16,-1,1,1,1,DI.b);
  hB(v,-3,14,8,3,4,3,(x,y,z)=>y===17&&x===-2&&z===9?0x5a3a22:0xc8703a);dDust(v,r,11,6,[DSD.b,DLV[0],DLV[1]])}},
 // знамя на стене: полотно в цвет героя, золотая кайма, пламя очага
 wban:{f(v,h,g,r,c){const T=TN(c),K=sd(c,.42),E=['...#....','..##....','..###...','.####.#.','.#######','########','###oo###','##oooo##','.#oooo#.','..#oo#..'];hB(v,-9,22,0,18,2,2,(x,y)=>y>22?DW.h:DW.b);for(const s of[-11,9])hB(v,s,22,0,2,2,2,DG.b);
  const at=(x,y)=>{const q=E[16-y];return q?q[x+4]:null};for(let x=-7;x<7;x++)for(let y=0;y<22;y++){const lo=Math.round(5.4-Math.abs(x+.5)*.85);if(y<lo)continue;const z=y>18?1:Math.sin(y*.42)>.2?1:0,m=at(x,y);let c1;if(m==='#')c1=0xf0bc50;else if(m==='o')c1=0xfff2c8;else if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>/[#o]/.test(at(x+a,y+b)||'')))c1=K;else c1=x===-7||x===6||y===lo||y===19?DG.b:y>19?T.d:HN(x>>1,y>>2,1)<.22?T.s:(x+20)%5===0?T.l:T.b;v.s(x,y,z,c1);if(z)v.s(x,y,0,K)}}},
