// ----- то, что собирают: жилы, травы, эссенция -----
const ORC={copper:[0xc8743a,0xf2a468,0x4fae8c],iron:[0x66728c,0xbccadd,0xa8552e],mithril:[0x3aa8d8,0x9aeeff,0xf0ffff],frost:[0x7ab8e8,0xcfefff,0xffffff]};
// жила в камне: полосы цвета руды на поверхности и самородки, которые из неё торчат
const pVein=(v,g,r,P,k)=>{const a=r()*6,b=r()*6;for(const q of v.m.values()){const[x,y,z]=q;if(y>0&&(!v.has(x,y+1,z)||!v.has(x,y,z+1)||!v.has(x+1,y,z)||!v.has(x-1,y,z)||!v.has(x,y,z-1))){const n=Math.abs(Math.sin(x*.42+y*.36+a+Math.sin(z*.5+y*.22+b)*1.5));if(n<k)(g||v).s(x,y,z,n<k*.45?P[1]:HN(x,y,z)<.16?P[2]:P[0])}}};
const pNug=(v,x,y,z,R,r,P)=>{const T={b:P[0],l:hMix(P[0],P[1],.55),h:P[1],s:sd(P[0],.72)};GLB(v,x,y,z,R,R*.9,R,7,r,T,{y0:-9,f:(c,X,Y,Z,a,l)=>l<.3&&HN(X,Y,Z)<.3?P[2]:c})};
const pOre=(P,cry)=>(v,h,g,r,bi)=>{const T=pRock(bi,.92);GLB(v,0,3,0,8.4,7,7.4,12,r,T,{snow:bi===2});GLB(v,7,1.4,3.6,4.2,3.6,3.8,9,r,T);GLB(v,-6.6,1.2,3.4,3.8,3.2,3.4,8,r,T);
 pVein(v,cry?h:null,r,P,cry?.16:.2);
 if(cry)for(let i=0;i<7;i++){const a=i*2.4+r()*.6,q=.3+(i%3)*.3,x=Math.cos(a)*q*7,z=Math.sin(a)*q*6;CRY(h,x,4.5-q*2,z,Math.cos(a)*q*1.3,1,Math.sin(a)*q*1.3+.1,7+r()*4,1.5+r()*.8,(k,t)=>hMix(P[0],t>.8?P[2]:P[1],Math.max(0,Math.min(1,(k-.6)*1.3+t*.3))))}
 else for(let i=0;i<8;i++){const a=i*2.4+r()*.5,q=.35+(i%3)*.27,x=Math.cos(a)*q*8,z=Math.sin(a)*q*7;let y=14;while(y>0&&!v.has(Math.round(x),y,Math.round(z)))y--;if(y>1)pNug(v,x,y,z+.4,1.8+r()*.9,r,P)}
 pDust(v,r,11,4,T);for(let i=0;i<4;i++){const a=r()*6.283;hB(v,Math.round(Math.cos(a)*10),0,Math.round(Math.sin(a)*9),2,1,2,P[i&1])}};
const pGem=(v,cx,cy,cz,R,up,dn,f)=>{for(let y=-dn;y<up;y++){const k=R*(y<0?1+(y+.5)/dn:1-(y+.5)/up)+.35;for(let x=Math.floor(-k-1);x<=k+1;x++)for(let z=Math.floor(-k-1);z<=k+1;z++){const X=Math.abs(x+.5),Z=Math.abs(z+.5);if(Math.max(X,Z,(X+Z)*.74)>k)continue;const a=Math.atan2(z+.5,x+.5)+.4,q=CRF[Math.floor((a+Math.PI)/(Math.PI/3))%6];v.s(cx+x,cy+y,cz+z,f(q*(y<0?.84:1.04),y/up))}}};
Object.assign(PROP,{
 copper:{n:2,f:pOre(ORC.copper)},iron:{n:2,f:pOre(ORC.iron)},mithril:{n:2,f:pOre(ORC.mithril,1)},frost:{n:2,f:pOre(ORC.frost,1)},
 // мята: стебли с парами листьев, сверху светятся голубые кисти
 mint:{n:2,f(v,h,g,r){const T=TN(0x46a066);for(let i=0;i<6;i++){const a=i*1.05+r()*.4,d=i?3+r()*2.4:0,x=Math.cos(a)*d,z=Math.sin(a)*d,H=i?7+r()*4:12;LCK(v,[[x,0,z],[x+Math.cos(a)*1,H*.6,z+Math.sin(a)],[x+Math.cos(a)*1.4,H,z+Math.sin(a)*1.4]],.7,.6,0x3a7a52);
  for(let q=0;q<4;q++){const y=1.5+q*(H-3)/4,L=4.4-q*.8,b=a+q*1.57+.4;for(const s of[0,Math.PI])pLeaf(v,x+Math.cos(a)*y/H,y,z+Math.sin(a)*y/H,b+s,L,1.2,1.5-q*.15,T,0x9fe6b0)}
  const X=Math.round(x+Math.cos(a)*1.4-.5),Z=Math.round(z+Math.sin(a)*1.4-.5),Y=Math.round(H);hB(h,X,Y,Z,2,3,2,(q,y)=>y>Y+1?0xe8f4ff:0x9ac8ff);h.s(X,Y+3,Z,0xf4faff)}}},
 // огнекорень: витой корень и листья-язычки пламени
 fire:{n:2,f(v,h,g,r){const W=TN(0x7a2e22),k=(t,x,y,z)=>HN(x,y>>1,z)<.3?W.s:x>0?W.l:W.b;LCK(v,[[-1,0,0],[1.6,4,1],[-1,8,0],[.6,11,.4]],3,1.7,k);for(let i=0;i<5;i++){const a=i*1.26+r()*.5;LCK(v,[[0,3,0],[Math.cos(a)*5,2.6,Math.sin(a)*5],[Math.cos(a)*8,-.4,Math.sin(a)*7]],1.7,.7,k)}
  for(const q of[...v.m.values()]){const[x,y,z]=q;if(Math.abs(Math.sin(x*.7+y*.8+Math.sin(z*.8)*1.3))<.16&&(!v.has(x,y,z+1)||!v.has(x+1,y,z)||!v.has(x-1,y,z)))g.s(x,y,z,0xff8a2a)}
  for(let i=0;i<7;i++){const a=i*.9+r()*.3,l=i%2?.55:1,H=(5+r()*3)*(i?1:1.3),X=Math.cos(a)*1.4,Z=Math.sin(a)*1.4;LCK(h,[[.6+X,10,.4+Z],[.6+X*3.4*l,10+H*.55,.4+Z*3.4*l],[.6+X*2.7*l,10+H,.4+Z*2.7*l]],1.6,.5,t=>t<.3?0xd8401e:t<.65?0xff7a2a:t<.88?0xffb040:0xffe890)}
  for(let i=0;i<3;i++){const a=i*2.1+.8;ELL(g,Math.cos(a)*6,2.6,Math.sin(a)*5.4,1.9,1.9,1.9,(x,y)=>y>2?0xffe49a:0xff9a3a)}}},
 // споры: тонкие ножки со светящимися шарами
 spore:{n:2,l:[0x7affd0,.7,.5,2.4],f(v,h,g,r){const S=TN(0x3a7a72);for(let i=0;i<8;i++){const a=i*2.4+r()*.4,d=i?2.4+(i%3)*2:0,x=Math.cos(a)*d,z=Math.sin(a)*d,H=i?5+r()*7:14,R=i?1.7+r()*1.1:3,b=r()-.5;LCK(v,[[x,0,z],[x+b*2,H*.6,z],[x+b*3,H,z]],.9,.7,t=>t>.7?S.h:S.b);const X=x+b*3,Y=H+R*.7;ELL(h,X,Y,z,R,R,R,(p,y,q,n)=>y>Y+R*.3?0xd8fff0:y>Y-R*.4?0x7affd0:0x2fc49a);if(i<4)hB(g,Math.round(X-.5),Math.round(Y),Math.round(z+R-1),1,1,1,0xffffff)}
  ELL(v,0,0,0,7,1.5,6,(x,y,z)=>y<0||HN(x,1,z)<.3?null:[0x2f6a60,0x3a8074,0x25564e][(x+z&3)%3])}},
 // эссенция: гранёный кристалл парит над каменным кругом. Круг стоит, кристалл отдельно
 essB:{n:1,f(v,h,g,r,bi){const T=pRock(bi,1.1);for(let x=-9;x<9;x++)for(let z=-9;z<9;z++){const d=Math.hypot(x+.5,z+.5);if(d>8.6)continue;const a=Math.atan2(z+.5,x+.5);if(d>6.2){if(Math.floor((a+3.2)*1.6)%2&&d>7.6)continue;hB(v,x,0,z,1,d<7.9?2:1,1,(X,y)=>y?T.l:T.b)}else if(d<5.8&&d>4.6)g.s(x,0,z,0xb27aff);else v.s(x,0,z,HN(x>>1,1,z>>1)<.4?T.s:T.b)}for(let i=0;i<4;i++){const a=i*1.57+.78;CRY(h,Math.cos(a)*7,1,Math.sin(a)*7,Math.cos(a)*.3,1,Math.sin(a)*.3,5,1.3,(k,t)=>hMix(0x7a3ae0,0xe8d0ff,Math.min(1,t*.6+(k-.7)*.8)))}}},
 essT:{n:1,s:1/18,f(v,h,g){const c=(k,t)=>hMix(0x6a2ad8,0xf2e4ff,Math.max(0,Math.min(1,(k-.62)*1.45+Math.max(0,t)*.3)));pGem(h,0,0,0,5.4,11,9,c);for(const q of h.m.values())if(q[2]>=2&&q[1]>-3&&q[1]<4&&Math.abs(q[0]+.5)<2.2)g.s(q[0],q[1],q[2],q[1]>0?0xffffff:0xe2c8ff);for(let i=0;i<3;i++){const a=i*2.094+.4;pGem(h,Math.round(Math.cos(a)*9),-1,Math.round(Math.sin(a)*9),1.7,5,4,c)}}},
 // угольки: чаша из обожжённого камня и жаркие угли над ней
 cinB:{n:1,f(v,h,g,r){const T=TN(0x4a3a40);for(let x=-8;x<8;x++)for(let z=-8;z<8;z++){const d=Math.hypot(x+.5,z+.5);if(d>7.6)continue;const H=d>5.4?3+(HN(x>>1,2,z>>1)<.4?1:0):1;for(let y=0;y<H;y++)v.s(x,y,z,y===H-1?(d>5.4?T.l:T.d):T.b);if(d<5.2&&HN(x,3,z)<.6)g.s(x,1,z,HN(x,4,z)<.4?0xffc04a:0xff6a1e)}}},
 cinT:{n:1,s:1/18,f(v,h,g,r){const T={b:0x3a2a2c,l:0x54403e,h:0x74564c,s:0x241a1e};for(const[x,y,z,R]of[[0,0,0,4.6],[4.4,3,1.4,2.8],[-4,2.6,-1,2.6],[1,-4.4,2.4,2.2]]){GLB(v,x,y,z,R,R*.9,R,9,r,T,{y0:-20});for(const q of[...v.m.values()]){const[X,Y,Z]=q;if(Math.hypot(X+.5-x,Y+.5-y,Z+.5-z)>R+1)continue;if(Math.abs(Math.sin(X*.8+Y*.7+Math.sin(Z*.9+Y*.4)*1.4))<.36&&(!v.has(X,Y+1,Z)||!v.has(X,Y,Z+1)||!v.has(X+1,Y,Z)||!v.has(X-1,Y,Z)||!v.has(X,Y-1,Z)))g.s(X,Y,Z,HN(X,Y,Z)<.4?0xffe08a:0xff7a2a)}}}},
 // ловушка: плита с девятью гнёздами и шипы, которые из них выходят
 trapB:{n:2,f(v,h,g,r,bi){const T=TN(0x4a4652),M=PIR;for(let x=-13;x<13;x++)for(let z=-13;z<13;z++){const X=Math.min(x+13,12-x),Z=Math.min(z+13,12-z),e=Math.min(X,Z);if(X+Z<2)continue;const hx=((x+13)%8),hz=((z+13)%8),hole=x>-12&&x<12&&z>-12&&z<12&&[-8,0,8].some(a=>[-8,0,8].some(b=>Math.max(Math.abs(x+.5-a),Math.abs(z+.5-b))<2)),rim=!hole&&[-8,0,8].some(a=>[-8,0,8].some(b=>Math.max(Math.abs(x+.5-a),Math.abs(z+.5-b))<3));
   if(hole){v.s(x,-1,z,0x120c14);continue}v.s(x,0,z,rim?M.d:e<1?T.s:e<2?T.l:HN(x>>1,1,z>>1)<.12?0x6a3a2e:HN(x,2,z)<.1?T.s:T.b);if(e>=1&&!rim&&(e<2||HN(x>>2,3,z>>2)<.0))v.s(x,1,z,T.h)}for(const a of[-12,10])for(const b of[-12,10])hB(v,a,1,b,2,1,2,M.h)}},
 trapS:{n:1,f(v){for(const a of[-8,0,8])for(const b of[-8,0,8])for(let y=0;y<10;y++){const w=y<3?4:y<6?3:y<9?2:1,o=w>2?-2:-1;for(let x=0;x<w;x++)for(let z=0;z<w;z++){if(w>2&&x>0&&x<w-1&&z>0&&z<w-1)continue;v.s(a+o+x,y,b+o+z,y>8?0xffffff:y<2&&HN(a+x,y,b+z)<.55?0x7a3a2e:x===0?0x7f8a9c:z===w-1?(y>5?0xeaf0f7:0xc3ccd8):x===w-1?0xa8b2c0:0x98a2b2)}}}},
 // портал: каменный круг на ступенях, внутри кружит вихрь. 0: бирюзовый, из подземелья домой, 1: сиреневый, в столице
 gate:{n:2,f(v,h,g,r,bi,i){const T=TN(i?0x675c68:0x6a6880),A=TN(i?0x54495a:0x565470),C0=i?[0xa06aff,0xf0e2ff]:[0x4ae0d0,0xd8fffa],K=i?[0x5a24c0,0xf0e2ff]:[0x1fa090,0xd8fffa],cy=22,R=17,q=(x,y,z)=>HN(x>>2,y>>2,z)<.28?T.s:T.b;
  for(let y=0;y<3;y++){const w=20-y*3,d=11-y*2;for(let x=-w;x<w;x++)for(let z=-d;z<d;z++){if(Math.min(x+w,w-1-x)+Math.min(z+d,d-1-z)<2)continue;if(y<2&&Math.abs(x+.5)<w-3&&Math.abs(z+.5)<d-2)continue;v.s(x,y,z,z===d-1||x===-w||x===w-1?(y===0?A.s:A.b):HN(x>>2,y,z>>2)<.3?T.b:T.l)}}
  for(let x=-24;x<24;x++)for(let y=3;y<cy+24;y++){const X=x+.5,Y=y+.5-cy,d=Math.hypot(X,Y);if(d<R-3.6||d>R+1.4)continue;const a=(Math.atan2(Y,X)+6.2832)%6.2832,s=a/(6.2832/16),e=Math.abs(s-Math.round(s)),key=Math.round(s)%4===0;if(e<.05&&d>R-2.2)continue;const D=key?4:3;for(let z=-D;z<D;z++)v.s(x,y,z,d>R+.4?T.h:d<R-2.6?T.l:z===D-1?q(x,y,z):T.s);
   const m=Math.abs(s-Math.floor(s)-.5);if(m<.17&&d>R-2&&d<R-.2){g.s(x,y,3,C0[0]);if(m<.07)g.s(x,y,3,C0[1])}}
  // замковые камни: кристалл сверху и по бокам
  CRY(h,0,cy+R+1,0,0,1,0,9,2.4,(k,t)=>hMix(K[0],K[1],Math.max(0,Math.min(1,(k-.7)*1.4+t*.4))));for(const s of[1,-1]){hB(v,s>0?R+1:-R-4,cy-3,-3,3,6,6,(x,y)=>y>cy+1?T.h:T.b);CRY(h,s*(R+3.4),cy+2.5,0,s*.6,1,0,6,1.7,(k,t)=>hMix(K[0],K[1],Math.max(0,Math.min(1,(k-.7)*1.4+t*.4))))
   hB(v,s>0?13:-17,3,3,4,7,4,(x,y,z)=>y===9?T.h:q(x,y,z));hB(g,s>0?14:-16,10,4,2,3,2,(x,y)=>y>11?C0[1]:C0[0])}}},
 // спуск: проём в полу со ступенями, каменный бортик и два столбика с фонарями
 stairs:{n:1,cut:(n,x,y,z)=>n[1]<-.5||y<-.01&&(n[0]>.5&&x>.74||n[0]<-.5&&x<-.74||n[2]<-.5&&z<-.9),f(v,h,g,r,bi){const T=pRock(bi,1.1),A=pRock(bi,.82),W=11,q=k=>Math.max(0,Math.min(1,k)),dk=(c,y)=>hMix(c,0x070410,q(-y/24)),wm=(c,k)=>hMix(c,0xff9a3e,q(k));
  // бортики по бокам, порог спереди
  for(const s of[-16,W])for(let z=-12;z<16;z++)for(let x=s;x<s+5;x++){const j=Math.floor((z+16)/6),e=(z+16)%6===0,H=3-(HN(j,s,1)<.3?1:0);for(let y=0;y<H;y++)v.s(x,y,z,e?T.s:y===H-1?(x===s||x===s+4?T.h:T.l):T.b)}
  for(let x=-W;x<W;x++)v.s(x,0,15,(x+20)%7===0?T.s:T.h);
  // стены проёма темнеют вниз
  for(let y=-16;y<0;y++){const b=(y+40)>>2,s=(y+40)%4===0;for(let z=-12;z<16;z++)for(const x of[-W-1,W])v.s(x,y,z,wm(dk(s||(z+40+b*3)%8===0?A.s:A.b,y),(-y-6)/40*(z<0?1:.3)))}
  // семь ступеней: край каждой светлее, нижние освещены из прохода
  for(let i=0;i<7;i++){const z1=14-i*4,y=-1-i*2,k=(i-2)/11;for(let x=-W;x<W;x++)for(let z=Math.max(-12,z1-3);z<=z1;z++){const c=z===z1?T.h:HN(x>>2,i,2)<.3?T.s:HN(x>>1,i,z>>1)<.3?T.l:T.b;v.s(x,y,z,wm(dk(c,y*1.1),k*(1-Math.abs(x+.5)/W*.5)));if(z===z1||i===6)for(let d=1;d<3;d++)v.s(x,y-d,z,wm(dk(A.s,y*1.3),k*.6))}}
  // арка: столбы, свод и тёмный проход
  for(let x=-16;x<16;x++)for(let y=-16;y<20;y++){const X=x+.5,d=Math.hypot(X,Math.max(0,y-1)),door=Math.abs(X)<8&&d<8.4,top=16+(Math.abs(X)<6?2:0)+(Math.abs(X)>13?-2:0);if(y>=top||y<0&&Math.abs(X)>W+1)continue;
   if(door){const k=q((y+16)/17);h.s(x,y,-16,hMix(0xffb654,0x150a14,Math.pow(k,.7)+Math.abs(X)/8*.22));for(const z of[-15,-14,-13])if(Math.abs(X)>7||d>7.4)v.s(x,y,z,wm(dk(A.b,y-4),.5-k*.4));continue}
   const ring=y>=0&&d<11&&d>=8.4||y<0&&Math.abs(X)<10,s=ring?Math.floor(Math.atan2(y-1,X)*4.2)%2===0:((y+40)%5===0||(x+40+((y+40)/5|0)*4)%9===0);for(let z=-16;z<-12;z++)v.s(x,y,z,y===top-1?T.h:z<-13?T.s:y<0?dk(s?A.s:A.b,y):ring?(s?T.l:T.b):s?T.s:T.b);if(ring&&y>=0)v.s(x,y,-12,s?T.h:T.l)}
  for(const s of[-16,13])hB(v,s,0,-12,3,13,1,(x,y)=>y===12?T.h:y%5===0?T.s:T.l);
  hB(v,-3,11,-12,6,7,2,(x,y)=>y===17?T.h:T.b);hB(g,-1,13,-10,2,3,1,(x,y)=>y>14?0xfff0b0:0xffb04a);
  // столбики с фонарями у входа
  for(const s of[-16,12]){hB(v,s,0,12,4,9,4,(x,y,z)=>y===8?T.h:y%4===0?T.s:T.b);hB(v,s-1,9,11,6,1,6,T.l);hB(g,s+1,10,13,2,3,2,(x,y)=>y>11?0xfff0b0:0xffb04a);for(const[a,b]of[[0,0],[3,0],[0,3],[3,3]])hB(v,s+a,10,12+b,1,4,1,PIR.b);hB(v,s-1,14,11,6,1,6,PIR.l);hB(v,s,15,12,4,1,4,PIR.b)}}},
 // сундук босса: доски, кованые полосы, замок с камнем. Крышка отдельно, она открывается
 chestB:{n:1,f(v,h,g){const W=PWD,M=PGO,pl=(x,y,z)=>y%4===0?W.d:HN(x>>2,y>>2,z>>1)<.35?W.s:HN(x>>1,y,z>>1)<.2?W.l:W.b;for(let x=-12;x<12;x++)for(let y=0;y<10;y++)for(let z=-8;z<8;z++){const wall=x<-10||x>9||z<-6||z>5||y<2;if(!wall)continue;v.s(x,y,z,pl(x,y,z))}
  for(const s of[-12,-1.5,10]){const x0=Math.floor(s);if(x0===-2)continue;for(let y=0;y<10;y++)for(let x=x0;x<x0+2;x++){v.s(x,y,8,y>7?M.h:M.b);v.s(x,y,-9,M.s)}}for(let x=-12;x<12;x++){v.s(x,0,8,M.s);v.s(x,9,8,M.l);v.s(x,9,-9,M.b)}for(const x of[-13,12])for(let z=-8;z<8;z++){v.s(x,0,z,M.s);v.s(x,9,z,M.b);if(z<-6||z>5)hB(v,x,1,z,1,8,1,M.l)}
  // золото внутри
  for(let x=-10;x<10;x++)for(let z=-6;z<6;z++){const y=6+Math.round(1.6*Math.cos(x*.22)*Math.cos(z*.3)+HN(x>>1,1,z>>1)*1.2);hB(v,x,2,z,1,y-2,1,PGO.s);h.s(x,y,z,HN(x,2,z)<.25?0xfff2b0:HN(x,3,z)<.3?0xe0a03a:0xffd05a)}
  for(const[x,z,c]of[[-6,2,0xff5a6a],[4,3,0x6ad0ff],[7,-2,0x8aff9a],[-2,-3,0xd08aff]])hB(g,x,8,z,2,2,2,c);
  hB(v,-2,5,8,4,5,2,(x,y)=>y===9?M.h:M.l)}},
 chestL:{n:1,f(v,h,g){const W=PWD,M=PGO;for(let x=-12;x<12;x++)for(let z=0;z<16;z++){const H=Math.round(6.4*Math.sqrt(Math.max(0,1-((z-7.5)/8.6)**2)));for(let y=0;y<H;y++){if(y<H-2&&x>-11&&x<10&&z>1&&z<14)continue;v.s(x,y,z,z%5===0?W.d:HN(x>>2,1,z>>1)<.35?W.s:y>4?W.l:W.b)}for(const s of[-12,10])if(x>=s&&x<s+2)v.s(x,H,z,z>9?M.h:M.b);if(x===-12||x===11)v.s(x,0,z,M.b)}for(let x=-12;x<12;x++){hB(v,x,0,16,1,2,1,M.b)}hB(v,-3,-2,16,6,5,2,(x,y)=>y>1?M.h:M.b);hB(g,-1,-1,18,2,2,1,(x,y)=>y?0xffd0e0:0xff4a7a)}},
 // язычок пламени для факелов и жаровен: цвет задаёт подземелье
 flame:{n:1,s:1/22,f(v,h,g,r,bi){const C=[[0xe8501e,0xff9a2e,0xffe08a],[0x1fae90,0x5affd0,0xe8fff6],[0x4a9ae0,0x9ad8ff,0xf6fcff]][bi===1?1:bi===2||bi===7?2:0];ELL(h,0,2.4,0,2.9,2.8,2.9,(x,y,z,q)=>q>.5?C[0]:C[1]);LCK(g,[[0,1.4,0],[.5,5,.3],[-.5,8,0],[.4,10.5,.2]],2.5,.5,t=>t<.34?C[2]:t<.72?C[1]:C[0]);LCK(g,[[1.6,2,.6],[2.3,4.6,.4],[1.8,6.6,.2]],1.1,.45,t=>t<.5?C[1]:C[0]);LCK(g,[[-1.7,2,-.4],[-2.2,4,0]],1,.45,t=>t<.5?C[1]:C[0])}},
 // гриб-светильник на стене грота
 wlamp:{n:1,s:1/18,f(v,h,g,r){const T=TN(0xd9cfc0),P=SHC[0];LCK(v,[[0,0,0],[0,1.5,4],[0,6,6.4]],1.9,1.5,(t,x)=>x>0?T.l:T.b);pCap(h,h,g,0,6,6,5.4,4,P,r);LCK(v,[[-3,-3,0],[-4,-2,3],[-4.4,1,4.4]],1.1,.9,T.b);pCap(h,h,g,-5,1,4,2.6,2,P,r);LCK(v,[[4,-2,0],[5,-1,2.4],[5,1.4,3.2]],1,.8,T.b);pCap(h,h,g,5,1,3,2.2,2,P,r)}},
 // лист кувшинки с вырезом, на некоторых цветок
 lily:{n:3,f(v,h,g,r,bi,i){const T=TN(0x3f8a4a),R=5.4;for(let x=-6;x<6;x++)for(let z=-6;z<6;z++){const d=Math.hypot(x+.5,z+.5),a=Math.atan2(z+.5,x+.5);if(d>R||Math.abs(a-.8)<.32&&d>1)continue;v.s(x,0,z,d>R-1?T.s:Math.abs(Math.sin(a*2.5+.9))<.16&&d>1.6?T.h:T.b)}if(i<2){for(let q=0;q<7;q++){const a=q*.9;pLeaf(v,-1,1,-1,a,2.6,1.6,1,{b:0xffb0d0,l:0xffd0e4,h:0xfff0f6,s:0xe080b0})}hB(h,-2,2,-2,2,2,2,0xffe08a)}}}
});
// вихрь портала: спираль из крупных точек, два слоя крутятся навстречу. 0: бирюзовый, 1: сиреневый
const VTX=[0,1].map(v=>{const n=40,cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d');for(let i=0;i<n;i++)for(let j=0;j<n;j++){const X=i+.5-n/2,Y=j+.5-n/2,d=Math.hypot(X,Y)/(n/2);if(d>1)continue;const a=Math.atan2(Y,X),w=Math.sin(a*3+d*9)*.5+.5,k=Math.max(0,1-d)*.75+w*.5*(1-d*.35),q=Math.round(Math.min(1,k)*5)/5,e=d>.93?.4:1,C=v?[.26+q*.74,q*q*.95+.04,.62+q*.38]:[q*q+.02,.35+q*.65,.45+q*.55];x.fillStyle=`rgba(${C.map(c=>Math.round(255*Math.min(1,c))).join()},${((.42+q*.5)*e).toFixed(2)})`;x.fillRect(i,j,1,1)}const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;return t});
function gateMesh(i,c1,c2){const g=new THREE.Group(),m=new THREE.Mesh(propG('gate',0,i),PRM),sp=new THREE.Group(),d=(c,o,z,k)=>{const q=new THREE.Mesh(new THREE.CircleGeometry(.9*k,24),new THREE.MeshBasicMaterial({map:VTX[i],color:c,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false,fog:false}));q.position.z=z;return q},b=d(c1,.95,-.02,1),f=d(c2,.55,.05,.86);f.scale.x=-1;m.userData.keep=1;m.castShadow=m.receiveShadow=true;sp.position.y=22/16;sp.add(b,f);g.add(m,sp);g.userData.spin=b;g.userData.spin2=f;return g}
