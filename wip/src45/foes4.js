// оболочка меха вокруг тела по высоте: нижний край идёт ровными зубцами
const FUY=(v,y0,y1,q,o,zz,dl,f,t=1.7)=>LAY(v,y0-dl,y1,y=>{const p=q(y);return[p[0],p[1],p[2]+o,p[3]+o,p[4]]},(x,y,z,dx,dz)=>{const p=q(y),a=Math.atan2(z+.5-p[1],x+.5-p[0])/PI,k=Math.abs(((a*zz/2+40.5)%1)*2-1);return y<y0-dl*(1-k)?null:f(x,y,z,dx,dz)},t);
const SRF=(v,x,y,z)=>!v.has(x+1,y,z)||!v.has(x-1,y,z)||!v.has(x,y+1,z)||!v.has(x,y-1,z)||!v.has(x,y,z+1)||!v.has(x,y,z-1);
// огонь: от белого у корня к красному на кончике
const FLM=t=>t<.22?0xfff6c4:t<.5?0xffd860:t<.78?0xff9a34:0xff5f24;
// трещины с жаром по поверхности
const CRK=(v,g,pl,w,f,c0=0xffd860,c1=0xff7a26)=>{const L=[];for(const[x,y,z]of v.m.values()){if(f&&!f(x,y,z)||!SRF(v,x,y,z))continue;const d=pl(x,y,z)[0];if(d<w)L.push([x,y,z,d<w*.45?c0:c1])}for(const q of L)g.s(...q)};

// Снежный тролль: шуба в три яруса, синее лицо, рога, сосульки
function yeti2(){const W=TN(0xe9f1fa),SK=TN(0x6c9ccc),H=TN(0x66728c),LT=TN(0x7c5636),IC=TN(0xa8e4ff),GD=TN(0xd8b468),fur=(x,y,z)=>{const n=HN(x>>1,y>>2,z>>1);return n<.09?hMix(W.b,W.s,.55):n>.9?W.h:W.b},lo=(x,y,z)=>HN(x>>1,y>>1,z>>1)<.3?W.d:W.s,B=PF([[9,7.4,5.8],[13,9.4,7.4,.3],[19,10.4,8,.4],[25,10.6,7.4],[29,8.2,6],[31,5,4]],2.5);
 return FBI({s:1/20,P:{hip:12,lx:4.7,th:5,sh:27.6,ax:11,ua:9,hy:28,hz:1.8},
  legU:v=>{LAY(v,-5,2,PF([[-5,3.7,3.9],[2,4,4.4]],2.4),lo);FUY(v,-3,2,PF([[-5,3.7,3.9],[2,4,4.4]],2.4),.9,9,3,fur)},
  legS:v=>{LAY(v,-5,1,PF([[-5,3.6,3.8],[1,3.6,3.8]],2.4),lo);FUY(v,-2,1,PF([[-5,3.6,3.8],[1,3.7,3.9]],2.4),.9,9,3,fur);LAY(v,-7,-5,PF([[-7,4.4,6.4,1.8],[-5,3.6,5,1.2]],2.8),(x,y)=>y===-7?SK.s:SK.b);for(const x of[-4,-2,0,2])hB(v,x,-7,8,1,2,2,0xf6f2e4)},
  armU:v=>{const q=PF([[-9,3.3,3.4],[-3,4,4.1],[1,4,4.2],[3,2.6,2.8]],2.4);LAY(v,-9,3,q,lo);FUY(v,-6,-1,q,.8,10,4,fur);FUY(v,-1,3,q,1.4,10,4,(x,y,z)=>y>1?W.l:W.b)},
  armF:v=>{const q=PF([[-10,4.1,4.2],[-5,4.4,4.5],[1,3.4,3.5]],2.4);LAY(v,-9,1,q,lo);FUY(v,-6,1,q,.7,10,4,fur);LAY(v,-15,-9,PF([[-15,3.9,4.5,.5],[-12,4.5,4.9,.4],[-9,3.3,3.5]],2.8),(x,y)=>y<-14?SK.s:y>-11?SK.l:SK.b);for(const z of[-3,0,3]){hB(v,-3,-17,z,2,3,2,SK.s);hB(v,-3,-19,z,1,2,1,0xf6f2e4)}for(const[x,z,h]of[[3,-3,5],[4,0,7],[3,3,4]])for(let i=0;i<h;i++)v.s(x,-5-i,z,i>h-3?IC.h:IC.b)},
  body:(v,g)=>{LAY(v,9,31,B,lo);FUY(v,13,17,B,1,16,5,(x,y,z)=>HN(x>>1,y>>1,z>>1)<.3?W.s:W.b);FUY(v,19,24,B,1.3,16,5,fur);FUY(v,25,30,B,1.6,16,5,(x,y,z)=>y>28?W.l:fur(x,y,z));
   for(let x=-6;x<=5;x++)for(let y=11;y<=22;y++){const q=((x+.5)/5.6)**2+((y+.5-16.6)/5.6)**2;if(q<1){for(let z=16;z>6;z--)v.s(x,y,z,null);hFr(v,x,y,q>.72?SK.s:y%4===0&&Math.abs(x+.5)<4?SK.s:SK.b)}}
   LAY(v,9,11,PF([[9,9,7.2,.2],[11,10,8,.2]],2.5),(x,y)=>y===11?LT.l:LT.b,1.6);for(let x=-6;x<=5;x++){const h=5+Math.floor(HN(x>>1,1,2)*5)-(Math.abs(x+.5)>4?2:0);for(let y=0;y<h;y++){v.s(x,9-y,8,y>h-2?LT.d:(x&3)===0?LT.s:LT.b);v.s(x,9-y,-8,y>h-2?LT.d:LT.s)}}hPlq(v,-3,8,6,4,(x,y)=>(x===-3||x===2)&&(y===8||y===11)?null:x===-3||x===2||y===11?GD.s:GD.l,1);
   for(const[x,y,z,L,r]of[[-9,28,-3,8,2.2],[-6,30,-5,6,1.8],[8,28,-4,7,2],[5,30,-6,5,1.6]])CRY(v,x,y,z,x*.05,1,-.5,L,r,(q,t)=>t>.84?0xf4feff:hMix(0x4aaee8,0xc8f4ff,Math.max(0,Math.min(1,(q-.55)*1.3))))},
  head:(v,g)=>{const hd=(x,y,z,o)=>(Math.abs(x+.5)/(6.7+o))**2.7+(Math.abs(y-5)/(6.4+o))**2.7+(Math.abs(z+.5)/(6+o))**2.7<=1;for(let x=-9;x<=8;x++)for(let y=-3;y<=13;y++)for(let z=-8;z<=8;z++){if(hd(x,y,z,-.6)){v.s(x,y,z,z>1?SK.b:lo(x,y,z));continue}if(hd(x,y,z,1)&&!(z>1&&Math.abs(x+.5)<4.8&&y>-1&&y<9))v.s(x,y,z,y>9?W.l:fur(x,y,z))}
   const F=(x,y,c,o)=>hFr(v,x,y,c,o),two=(x,y,c,o)=>{F(x,y,c,o);F(-x-1,y,c,o)};
   for(let x=-5;x<=4;x++)F(x,7,SK.s,1),F(x,8,W.b,2),F(x,9,W.l,2);for(const[x,y]of[[1,5],[2,5],[3,5],[1,6],[2,6],[3,6],[4,6]])two(x,y,0x1a2a40);GEY(v,g,[[2,5,0x4ad8ff],[3,5,0x9af0ff],[2,6,0xe8fdff],[3,6,0x7ae8ff]]);
   hB(v,-1,3,6,2,3,1,SK.l);hB(v,-2,3,6,4,1,1,SK.s);for(let x=-4;x<=3;x++){F(x,1,0x1c2438);if(Math.abs(x+.5)<3)F(x,2,0x1c2438);F(x,0,SK.s,1)}for(const x of[-4,3])hB(v,x,1,7,1,3,1,0xfffaf0);for(const x of[-2,1])F(x,2,0xf4ead4);
   for(let x=-5;x<=4;x++){const h=[2,4,3,5,6,6,5,3,4,2][x+5];for(let y=0;y<h;y++)v.s(x,-1-y,5-(y>>2),y>h-2?W.s:W.b).s(x,-1-y,4-(y>>2),W.s)}
   for(const k of[-1,1]){LCK(v,[[6*k,8,-.6],[9.6*k,9,0],[11.6*k,13,1.4],[10*k,17.4,3]],2.4,.7,(t,x,y,z)=>t>.82?0xe8eef6:(Math.floor(t*13)%3)===0?H.s:t>.5?H.l:H.b);const X=q=>k>0?q:-q-1;hB(v,X(7),3,-1,1,3,2,SK.b).s(X(8),4,-1,SK.l)}
   LCK(v,[[0,11,2],[0,14,0],[0,14,-5]],2.4,1,(t)=>t>.7?W.b:W.l)},
  extra:R=>{R.u.el=[-.32,-.32]}})}

// Лавовая гончая: волчий костяк, шкура в трещинах, грива и хвост горят
function hound2(){const pl=PLT(SPH(24,2),0,15.5,-1,6.4,6.4,13),ph=PLT(SPH(12,6),0,1,1,5.6,5.6,6),HR=TN(0x4a3a40);
 return wolf2(0x60403a,0x38242a,0x8a5040,0xffe46a,{fire:1,b:(v,g)=>{CRK(v,g,pl,.075,(x,y)=>y>9);for(const[z,y,h]of[[9,21,7],[5.5,21,6.4],[2,21,5.6],[-1.6,20.6,5],[-5,20,4.4],[-8.4,19.6,4]])LCK(g,[[0,y-1.6,z],[.4,y+h*.4,z-1.4],[0,y+h,z-4.6]],1.9,.6,FLM)},
  h:(v,g)=>{CRK(v,g,ph,.09,(x,y,z)=>y>1&&z<4);LCK(g,[[0,5,1],[0,9,-1.6],[0,11,-5.6]],2.1,.6,FLM);for(const k of[-1,1])LCK(v,[[4.4*k,5.4,.6],[7.6*k,6.6,-1],[8.4*k,10,-2.6],[6.6*k,12.8,-3]],1.6,.7,(t)=>t>.82?0xffb45a:(Math.floor(t*11)%3)===0?HR.s:HR.l);for(let x=-2;x<=1;x++)for(let z=13;z>5;z--)if(v.has(x,-2,z)&&!v.has(x,-2,z+1)){g.s(x,-2,z,0xff8a2a);break}},
  l:(v,g)=>{for(const q of[...v.m.values()])if(q[1]<-9&&q[1]>-13&&SRF(v,q[0],q[1],q[2])&&HN(q[0],q[1],q[2])<.3)g.s(q[0],q[1],q[2],0xff7a26)},
  t:(v,g)=>{for(const q of[...v.m.values()])if(q[2]<-9)v.s(q[0],q[1],q[2],null);LCK(g,[[0,0,-7],[0,1.4,-11],[0,5,-15.4]],3,.8,FLM);LCK(g,[[0,0,-6],[0,-2,-10],[0,-1,-13]],2,.6,FLM)}})}

// Мумия фараона: бинты витками, полосатый платок, золотой ворот, скарабей на груди
function mummy2(){const B=TN(0xe2d4aa),D=TN(0xa8946a),GD=TN(0xe8b43a),BL=TN(0x2f6ec4),RD=TN(0xc4483a),GL=0x7affa8,
  wr=(x,y,z)=>{const q=y+Math.round((x-z)*.22+HN((y+60)>>2,1,2)*1.4),t=((q%3)+3)%3;return t===0?D.b:HN(x>>2,q/3|0,z>>2)<.12?D.l:t===1?B.b:B.l},st=(x,y,z)=>((y+Math.round(Math.abs(x+.5)*.4)+30)%4)<2?GD.b:BL.b,tail=(v,P,n)=>LCK(v,P,1.1,.9,(t,x,y)=>(y&3)===0?D.b:B.b);
 return FBI({P:{hip:15,lx:3,th:7,sh:27.8,ax:7.2,ua:6.4,hy:29.6,hz:.6},
  legU:v=>LAY(v,-7,1,PF([[-7,2.4,2.5],[1,3,3.2]],2.5),wr),
  legS:(v,g,k)=>{LAY(v,-7,1,PF([[-7,2.3,2.4],[-3,2.7,2.9],[1,2.4,2.5]],2.5),wr);LAY(v,-8,-7,PF([[-8,2.7,4.4,1.3],[-7,2.4,3.4,.8]],2.7),(x,y,z)=>z>2&&y===-8?D.b:wr(x,y,z));if(k>0)tail(v,[[2.6,-4,0],[4,-6,-1],[5,-8,-1.6]])},
  armU:v=>{LAY(v,-7,2,PF([[-7,2,2.1],[-2,2.5,2.6],[1,2.5,2.6],[2,1.8,1.9]],2.4),wr);LAY(v,-3,-1,PF([[-3,3,3.1],[-1,3,3.1]],2.5),(x,y)=>y===-2?BL.l:GD.l,1.4)},
  armF:(v,g,k)=>{LAY(v,-7,1,PF([[-7,2.1,2.2],[-3,2.4,2.5],[1,2,2.1]],2.4),wr);LAY(v,-10,-7,PF([[-10,1.9,2.4,.3],[-8,2.5,2.7,.2],[-7,2.1,2.2]],2.8),(x,y,z)=>y<-9?0x6a5440:wr(x,y,z));for(const z of[-1,1,2])hB(v,-1,-12,z-1,2,2,1,0x6a5440);tail(v,k>0?[[0,-6,2],[1,-9,4],[.4,-13,4.6]]:[[0,-5,-2],[1,-8,-3.6],[.6,-11.6,-4]])},
  body:(v,g)=>{LAY(v,14,28,PF([[14,5,3.8],[18,5,3.8,.1],[23,5.8,4.2,.3],[27,5.9,3.8],[28,4.6,3.2]],2.6),wr);
   // дыра в бинтах, под ней рёбра
   for(let x=2;x<=4;x++)for(let y=18;y<=22;y++)hFr(v,x,y,y&1?0x3a2a24:0xd8c49a);
   LAY(v,15,16,PF([[15,5.8,4.6],[16,5.8,4.6]],2.6),(x,y)=>y===16?GD.l:GD.b,1.4);hPlq(v,-2,14,4,4,(x,y)=>(x===-2||x===1)&&(y===14||y===17)?null:GD.l,1);for(let y=3;y<14;y++)for(let x=-2;x<=1;x++){const e=x===-2||x===1;v.s(x,y,4,y<5?GD.b:e?GD.b:(y%4)===0?RD.b:BL.b)}for(let y=6;y<14;y++)for(const x of[-5,-4,3,4])if(y>7+(x&1)*2)v.s(x,y,3,wr(x,y,3));
   // широкий ворот из бусин
   LAY(v,24,28,q=>[0,.2,7.4-(q-24)*.35,5.6-(q-24)*.3,2.4],(x,y,z)=>{const r=Math.hypot(x+.5,(z+.5)*1.25);const q=Math.floor((28-y)*1.1+Math.max(0,r-5)*.2);return q%3===0?GD.b:q%3===1?(Math.round(Math.atan2(z,x)*6)&1?BL.b:BL.l):RD.b},2.2);
   hPlq(v,-3,19,6,5,(x,y)=>(x===-3||x===2)&&(y===19||y===23)?null:x===-3||x===2||y===23?GD.l:null,1);for(const[x,y,c]of[[-2,20,0x4ae08a],[-1,20,0x7affa8],[0,20,0x7affa8],[1,20,0x4ae08a],[-2,21,0x7affa8],[-1,21,0xd8ffe4],[0,21,0xb8ffd0],[1,21,0x7affa8],[-1,22,0x4ae08a],[0,22,0x4ae08a],[-1,19,0x4ae08a],[0,19,0x4ae08a]]){let z=16;while(z>0&&!v.has(x,y,z))z--;g.s(x,y,z+1,c)}
   tail(v,[[-4,17,-4],[-5,12,-6],[-3.6,7,-6.6]]);tail(v,[[4.4,16,-3],[6,12,-4.4],[5.4,8,-4]])},
  head:(v,g)=>{for(let x=-7;x<=6;x++)for(let y=0;y<=12;y++)for(let z=-6;z<=6;z++)if((Math.abs(x+.5)/6.6)**2.9+(Math.abs(y-5.8)/6.2)**2.9+(Math.abs(z+.5)/5.9)**2.9<=1)v.s(x,y,z,wr(x,y+1,z));
   const F=(x,y,c,o)=>hFr(v,x,y,c,o);for(const k of[0,1]){const X=q=>k?q:-q-1;for(const[x,y]of[[1,5],[2,5],[3,5],[4,5],[1,6],[2,6],[3,6],[4,6],[2,7],[3,7],[4,7]])F(X(x),y,0x2a1c1c)}GEY(v,g,[[2,5,0x4af08a],[3,5,0x7affa8],[2,6,0xe8fff0],[3,6,0x9affc0],[3,7,0x7affa8]]);
   for(let x=-3;x<=2;x++)F(x,2,0x3a2822);F(-2,3,0x3a2822);F(1,2,0xf4e8cc);F(-2,2,0xf4e8cc);
   // платок: полосы, крылья до плеч, хвост сзади
   for(let x=-10;x<=9;x++)for(let y=-6;y<=15;y++)for(let z=-8;z<=5;z++){const X=Math.abs(x+.5),cap=(X/8.1)**2.6+(Math.abs(y-7)/7.6)**2.6+(Math.abs(z+1)/7.4)**2.6<=1,wing=y<9&&X>5.6&&X<8.4+(8-y)*.13&&z>-4&&z<3.4-(8-y)*.1,back=y<9&&z<-4&&z>-8+(y<0?-y*.3:0)&&X<7-(y<0?-y*.3:0);if(!(cap&&y>8&&z<5.2)&&!wing&&!back&&!(cap&&z<1&&y>3))continue;if(v.has(x,y,z)&&z>0)continue;v.s(x,y,z,st(x,y,z))}
   for(let x=-7;x<=6;x++)for(const y of[9,10]){let z=8;while(z>0&&!v.has(x,y,z))z--;v.s(x,y,z+1,y===10?GD.l:GD.b)}
   LCK(v,[[0,10,6.4],[0,12.4,8.6],[0,15,7.4],[0,16,9]],1.35,1.1,(t)=>t>.7?GD.h:GD.b);v.s(-1,16,10,0xd83a2a).s(0,16,10,0xd83a2a);LCK(v,[[0,0,5],[0,-3,6],[0,-6,7]],1.2,1,(t,x,y)=>y&1?BL.b:GD.b)},
  extra:R=>{R.u.fw=1.15;R.u.el=[-.12,-.2]}})}

// Упырь: сутулый, рёбра наружу, когти до земли, обрывок цепи
function ghoul2(){const S=TN(0x92aa8c),D=TN(0x5d7362),RG=TN(0x5a4650),BN=TN(0xeee4c8),IR=TN(0x7e8698),H=TN(0x3c443e),FL=TN(0xb04a48),sk=(x,y,z)=>{const n=HN(x>>1,y>>1,z>>1);return n<.12?S.s:n>.92?S.l:S.b};
 return FBI({P:{hip:12,lx:2.9,th:5.6,sh:21.6,ax:6.9,ua:8,hy:21.4,hz:3.4},
  legU:v=>{LAY(v,-6,1,PF([[-6,2.1,2.2],[1,2.8,3]],2.5),(x,y,z)=>y<-4+((x+z)&1)?S.b:hCl(RG,-6,2)(x,y,z))},
  legS:v=>{LAY(v,-5,1,PF([[-5,1.7,1.8],[-2,2.2,2.4],[1,1.9,2]],2.3),sk);LAY(v,-7,-5,PF([[-7,2.4,4.6,1.5],[-5,1.9,2.8,.5]],2.6),(x,y)=>y===-7?D.b:S.b);for(const x of[-2,0,1])hB(v,x,-7,6,1,1,2,BN.b)},
  armU:v=>{LAY(v,-8,2,PF([[-8,1.7,1.8],[-3,2.2,2.3],[1,2.4,2.5],[2,1.6,1.7]],2.3),sk);for(const y of[-5,-2])v.s(1,y,1,FL.b).s(1,y-1,1,FL.s)},
  armF:(v,g,k)=>{LAY(v,-9,1,PF([[-9,1.6,1.7],[-4,2.1,2.2],[1,1.7,1.8]],2.3),sk);for(const y of[-3,-2,-1])v.s(2,y+0,-1,RG.b);LAY(v,-12,-9,PF([[-12,2,2.6,.4],[-10,2.4,2.8,.3],[-9,1.9,2]],2.6),D.b);for(const[x,z]of[[-1,2],[-1,0],[-1,-2],[1,2]]){hB(v,x,-14,z,1,3,1,D.b);LCK(v,[[x+.5,-14,z+.5],[x+.5,-15.8,z+1.2],[x+.5,-17.4,z+2.8]],.85,.6,(t)=>t>.6?BN.h:BN.b)}
   if(k<0){LAY(v,-8,-6,PF([[-8,2.7,2.8],[-6,2.7,2.8]],2.6),(x,y)=>y===-7?IR.b:IR.l,1.3);for(let i=0;i<4;i++)hB(v,2+(i>>1),-9-i*2,(i&1)-1,1,2,1,i&1?IR.l:IR.s)}},
  body:(v,g)=>{LAY(v,11,15,PF([[11,4.4,3.4],[15,3.9,3.1]],2.6),hCl(RG,10,16));LAY(v,15,23,PF([[15,3.5,2.9],[18,4.9,4,.4],[21,5.6,4.1,.2],[23,4.2,3.2]],2.5),sk);
   // рёбра и впалый живот
   for(const y of[17,19,21])for(let x=-4;x<=3;x++)if(Math.abs(x+.5)>.9)hFr(v,x,y,y===21?S.l:S.h);for(const y of[16,18,20])for(let x=-4;x<=3;x++)hFr(v,x,y,D.b);for(let y=16;y<=21;y++)for(const x of[-1,0])hFr(v,x,y,S.s);
   for(let y=13;y<=24;y+=2)hB(v,-1,y,y<17?-5:-6,2,1,2,BN.b);for(const[x,y]of[[2,18],[3,18],[3,17],[2,17],[3,19]])hFr(v,x,y,FL.b);v.s(3,18,4,BN.b);
   LAY(v,11,12,PF([[11,4.9,3.9],[12,4.9,3.9]],2.6),(x,y)=>y===12?0x8a6a48:0x6a4e34,1.3);for(let x=-5;x<=4;x++){const h=2+Math.floor(HN(x,2,6)*5);for(let y=0;y<h;y++){v.s(x,10-y,3,y>h-2?RG.d:x&1?RG.s:RG.b);v.s(x,10-y,-4,y>h-2?RG.d:RG.s)}}
   for(let i=0;i<9;i++)hFr(v,-5+i,22-Math.round(i*1.05),RG.l,1);for(let i=0;i<9;i++)hBk(v,-5+i,22-Math.round(i*1.05),RG.b,1)},
  head:(v,g)=>{for(let x=-7;x<=6;x++)for(let y=2;y<=12;y++)for(let z=-6;z<=5;z++)if((Math.abs(x+.5)/6.4)**2.5+(Math.abs(y-7)/5.4)**2.5+(Math.abs(z+.5)/6)**2.5<=1)v.s(x,y,z,sk(x,y,z));
   // отвисшая челюсть, язык, кривые зубы
   LAY(v,-3,-1,PF([[-3,3,2.6,2.2],[-1,4.2,3.6,1.6]],2.7),(x,y)=>y===-3?D.b:S.s);LAY(v,0,3,PF([[0,3.6,3.2,1],[3,4.6,3.8,1]],2.7),0x3a1418);for(let x=-4;x<=3;x++){if(x&1)hFr(v,x,0,BN.b);else hFr(v,x,3,BN.b),hFr(v,x,2,BN.s)}for(const x of[-4,3])hFr(v,x,1,BN.h),hFr(v,x,0,BN.b);LCK(v,[[0,.6,3.4],[.4,-1,6],[1,-4,6.4]],1.3,.9,(t)=>t>.6?0xe07a80:0xc85a64);
   const F=(x,y,c,o)=>hFr(v,x,y,c,o),two=(x,y,c,o)=>{F(x,y,c,o);F(-x-1,y,c,o)};for(const[x,y]of[[1,6],[2,6],[3,6],[4,6],[1,7],[2,7],[3,7],[4,7],[5,7],[1,8],[2,8],[3,8],[4,8],[5,8],[2,5],[3,5]])two(x,y,0x2a221e);GEY(v,g,[[2,6,0xffc82a],[3,6,0xffe25a],[2,7,0xfff8b0],[3,7,0xffe25a],[4,7,0xffc82a]]);
   for(const[x,y]of[[1,9],[2,9],[3,10],[4,10],[5,10]])two(x,y,S.d,1);for(const x of[-1,0])F(x,5,0x2a221e),F(x,4,D.b);for(const[x,y]of[[-3,11],[-4,10],[2,12],[3,11]])hFr(v,x,y,D.l);
   for(const k of[-1,1])for(let i=0;i<=6;i++){const t=i/6,h=2.8*(1-t*.8),cy=6.6+t*2.6;for(let y=Math.round(cy-h*.6);y<=Math.round(cy+h*.6);y++){const X=k>0?6+i:-7-i;if(k>0&&i===5&&y<9)continue;v.s(X,y,-1-Math.round(t*2),S.b).s(X,y,-Math.round(t*2),t>.7?S.l:0xc08a80)}}
   for(const[x,z,h]of[[-3,-1,6],[1,-3,8],[3,0,5],[-1,-5,9],[-4,-4,7]])LCK(v,[[x,11,z],[x*1.2,13,z-1.6],[x*1.5,12.4-h*.2,z-5],[x*1.6,12-h,z-6]],.95,.6,(t)=>t>.6?H.l:H.b)},
  extra:R=>{R.u.hunch=.3;R.u.fw=.35;R.u.el=[-1.1,-1]}})}
