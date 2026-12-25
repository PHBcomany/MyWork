// ---- головные уборы: у каждого класса свой, силуэт читается издалека ----
const hShl=(v,o,e,y0,y1,f)=>{for(let x=-14;x<=13;x++)for(let y=y0;y<=y1;y++)for(let z=-14;z<=12;z++){if(inS(x,y,z,.02))continue;if(!inS(x,Math.max(0,y),z,o,e))continue;const c=f(x,y,z,Math.abs(x+.5));if(c!=null)v.s(x,y,z,c)}};
// рог или крыло с двух сторон: X(q) отражает координату
const hTwo=f=>{for(const s of[-1,1])f(q=>s>0?q:-q,s)};
{const P0=HZA.plate.head,C0=HZA.cloth.head,L0=HZA.leather.head;
 // воин: рога из шлема, чем лучше вещь, тем они больше. Паладин: золотые крылья
 HZA.plate.head=(v,L)=>{if(L.c!=='warrior')return P0(v,L);P0(v,Object.assign({},L,{D:L.D>=3?3:Math.min(1,L.D),wn:0}));const G=TN(L.tr),k=.72+.14*Math.min(3,L.D);
  hTwo(X=>{LCK(v,[[X(8.6),12.4,.4],[X(9.8),12.6,.4]],2.5,2.3,(t,x,y,z)=>HN(x,y,z)<.3?G.s:G.b);LCK(v,[[X(10),12.6,.4],[X(10+3.4*k),13.6,.2],[X(10+5.4*k),13+6*k,1],[X(10+4.4*k),13+11*k,3]],2,.35,t=>t>.8?0xfffaf0:t>.55?0xf0e4c8:(t*18|0)%3?0xd8c49c:0xb89c70)})};
 HZA.cloth.head=(v,L)=>{if(L.c!=='priest')return C0(v,L); // жрец: мягкий капюшон с золотой каймой, за головой сияющий обруч
  const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);
  hShl(v,2.2,3,-4,19,(x,y,z,s)=>{const w=7.2-Math.max(0,y-8)*.62;if(z>1&&s<w&&y<13.5)return null;if(y<0&&(z>-1||s>8.6+y*.25))return null;const rim=z>1&&s<w+1.3&&y<15;return rim?(y>12?G.l:G.b):y<-2?G.b:Math.abs(x+.5)<1&&y>13?G.b:HN(x>>1,y>>1,z>>1)<.12?B.s:y>14?B.l:B.b});
  LCK(v,[[0,17,-4],[0,18.6,-9],[0,16.5,-12]],2.6,1,(t,x,y,z)=>t>.82?G.l:B.b);
  hPlq(v,-2,11,4,4,(x,y)=>x===-2||x===1||y===11||y===14?(y===11?G.b:G.h):L.D>=1?(y===13?hMix(L.gem,0xffffff,.2):L.gem):D.b);
  if(L.D>=1){const R=9.6+L.D*.7,z=-10.4;for(let a=0;a<360;a+=4){const r=a*PI/180,x=Math.cos(r)*R,y=11+Math.sin(r)*R;if(y<4.5)continue;LCK(v,[[x,y,z],[x,y,z+.01]],1,1,a%45<8?G.h:G.b)}if(L.D>=2)for(let i=0;i<7;i++){const r=(i*30)*PI/180;LCK(v,[[Math.cos(r)*(R+.6),11+Math.sin(r)*(R+.6),z],[Math.cos(r)*(R+3.4-(i%2)*1.2),11+Math.sin(r)*(R+3.4-(i%2)*1.2),z]],1.1,.4,t=>t>.5?G.h:G.l)}}};
 HZA.leather.head=(v,L)=>{const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);
  if(L.c==='rogue'){ // глубокий капюшон и повязка до глаз
   hShl(v,2.4,2.7,-3,21,(x,y,z,s)=>{const w=6.8-Math.max(0,y-8)*.8;if(z>1&&s<w&&y<12.5)return null;if(y<0&&(s>9+y||z>5))return null;const rim=z>1&&s<w+1.3&&y<14.5;return rim?(y>11?D.b:D.s):y<2?D.b:HN(x>>1,y,z>>1)<.14?B.s:y>15?B.l:B.b});
   for(let x=-6;x<=5;x++){const s=Math.abs(x+.5),n=Math.round(3.4-s*s*.09);for(let k=1;k<=n;k++)for(let y=12-(k>1?1:0);y<=14-(k>>1);y++)v.s(x,y,7+k,y===12-(k>1?1:0)?D.b:k===n?B.l:B.b)}
   LCK(v,[[0,15,-8],[0,16,-12.5],[0,12.4,-16]],3.6,.9,(t,x,y,z)=>t>.86?D.b:y<12?B.s:B.b);
   for(let y=0;y<=4;y++)for(let x=-8;x<=7;x++){const s=Math.abs(x+.5);if(y===4&&s>1.6&&s<4)continue;hFr(v,x,y,y===4||y===3&&s>4?D.l:y===0?D.s:(x+y*2+40)%7===0?D.s:D.b,s<6?1:0)}
   if(L.D>=1)hTwo(X=>{for(const y of[6,9])v.s(X(1)>0?9:-10,y,2,G.h)});if(L.D>=2)hSpan(v,13,14,-1,0,1,L.gem);return}
  if(L.c==='druid'){ // венок из лозы и оленьи рога, волосы открыты
   LAY(v,11,13,PF([[11,9.9,9.3],[13,9.9,9.3]],2.8),(x,y,z)=>{const a=Math.atan2(z,x)*6;return(Math.floor(a+y*.9)%2)?0x7a5430:0x5c3d22},2);
   for(let i=0;i<18;i++){const a=i/18*PI*2+.18,x=Math.cos(a)*10.3,z=Math.sin(a)*9.7,k=HN(i,3,5),s=i%2?1:-1,l=2+k*1.4;if(Math.abs(x)<3.4&&z>0)continue;hLeaf(v,x,11.4+k*.8,z,-Math.sin(a)*l*s+Math.cos(a)*.8,3+k*1.2,Math.cos(a)*l*s+Math.sin(a)*.8,k<.35?0x86b548:k<.7?0x5f9a3c:0x467a34,Math.abs(z)>Math.abs(x)?0:2)}
   const A=t=>t>.86?0xfff6e2:t<.14?0x6e4c30:(t*22|0)%4?0xb08a5c:0x94704a,q=.8+.1*Math.min(3,L.D);
   hTwo(X=>{const W=(p,r0,r1)=>LCK(v,p.map(([x,y,z])=>[X(x),y,z]),r0,r1,A);W([[7,14.5,-1],[9+q*2,18,-2.4],[9+q*4.6,18+q*7,-2],[8+q*3.4,18+q*12,0]],1.35,.45);W([[9+q*2.6,20,-2.2],[9+q*6.6,20+q*3,.6]],.95,.35);W([[9+q*4.4,18+q*6,-2],[9+q*8,18+q*9.6,-2.6]],.9,.35);if(L.D>=1)W([[9+q*4.4,18+q*8,-1.6],[6.4+q*2,18+q*10.4,-3.6]],.85,.35)});
   if(L.D>=1){hPlq(v,-2,10,4,4,(x,y)=>x===-2||x===1||y===10||y===13?(y===13?G.h:G.b):y===12?hMix(L.gem,0xffffff,.2):L.gem)}return}
  if(L.c==='bard'){ // берет набок и длинное перо
   LAY(v,11,12,PF([[11,9.7,9.1],[12,9.9,9.3]],2.8),(x,y)=>y===11?G.s:G.b);
   for(let y=13;y<=19;y++){const t=(y-13)/6,a=(12.6-t*t*6.4),cx=1.6+t*2.2;LAY(v,y,y,()=>[cx,-.8-t,a,a*.94,2.4],(x,q,z)=>q===13?B.s:HN(x>>1,q,z>>1)<.13?B.s:q>17?B.l:B.b)}
   LCK(v,[[4,19.4,-2],[4.4,21,-2.4]],.9,.8,D.b);
   LCK(v,[[11.4,16,2.6],[15,19.6,0],[15.6,24,-6],[12,26.6,-12.6]],1.9,.7,(t,x,y,z)=>t>.86?0xffffff:t<.1?G.h:HN(x,y,z)<.3?0xf0b83a:HN(x,y,z)>.8?0xfff0b0:0xffd860,1.5);
   if(L.D>=1)LCK(v,[[12.4,15,1.6],[16.4,16.6,-2.4],[17.6,19.6,-8.4]],1.4,.5,(t,x,y,z)=>t>.8?0xfff6e4:HN(x,y,z)<.3?0xc23a5c:0xe0527c,1.5);
   LCK(v,[[13,14.6,3.2],[13.01,14.6,3.21]],1.9,1.9,(t,x,y,z)=>L.D>=1&&x>=14?L.gem:G.l);return}
  L0(v,L)}}
// волосы под убором: берет и венок оставляют их на виду
HZA.leather.cuts={bard:10,druid:99};HZA.cloth.cuts={priest:-1};
