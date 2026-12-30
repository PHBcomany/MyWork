// ===== Женский облик: лицо, причёски и фигура. Суставы и приёмы общие, броня садится по фигуре =====
// чего героиня не выбирала, то берётся у класса
const HAIRF={warrior:[0x8a3a1e,'braid'],paladin:[0xd8b060,'long'],mage:[0x3a2416,'waves'],priest:[0xf0dca0,'bun'],hunter:[0xc85a2a,'braid'],bard:[0x5a3a20,'waves'],rogue:[0x221d22,'bob'],druid:[0x8a5a2e,'twin']};
const CLF={warrior:'Воительница',mage:'Волшебница',priest:'Жрица',hunter:'Охотница',druid:'Друидесса'};
// имя класса с учётом пола: для портрета, списка героев и подписи друга
const clsN=(c,a)=>a&&a.g==='f'&&CLF[c.id]||c.n;
// лицо поверх общего черепа: подбородок уже, ресницы длиннее, брови тоньше и выше
function hFaceF(v,o){const K=o.K,H=o.H,F=(x,y,c,u)=>hFr(v,x,y,c,u),two=(x,y,c,u)=>{F(x,y,c,u);F(-x-1,y,c,u)};
 for(let y=0;y<=3;y++)for(let x=-9;x<=8;x++)for(let z=-1;z<=8;z++)if(Math.abs(x+.5)>7.6-(4-y)*.75+(z<2?1.2:0))v.s(x,y,z,null);
 // прежние брови и рот закрываем кожей
 for(let i=0;i<4;i++)for(const y of[11,12])two(2+i,y,K.b);for(const x of[-2,-1,0,1])for(const y of[1,2])F(x,y,y===1?K.s:K.b);
 const br=hMix(H.d,K.s,.25);two(2,11,br);two(3,12,br);two(4,12,br);two(5,11,br);
 for(const x of[2,3,4,5,6])two(x,9,LASH);two(6,8,LASH);two(7,10,LASH);two(7,9,hMix(K.b,LASH,.55));two(6,10,hMix(K.b,LASH,.35));
 const ey=hMix(sd(o.ic,.8),0xc06a9a,.4);for(const x of[3,4,5])two(x,10,hMix(K.b,ey,.3));
 const lp=0xc8505e;for(const x of[-1,0]){F(x,1,lp);F(x,2,hMix(lp,K.s,.45))}two(1,1,hMix(lp,K.s,.55));
 for(const x of[5,6])two(x,3,hMix(K.b,0xf2646a,.42));two(5,4,hMix(K.b,0xf2646a,.2))}
// талия: два ряда по бокам сдвигаются внутрь, дыр не остаётся
function hWst(v){const L=[...v.m.values()].filter(q=>q[1]>=2&&q[1]<=5&&Math.abs(q[0]+.5)>2.6);L.sort((a,b)=>Math.abs(a[0]+.5)-Math.abs(b[0]+.5));for(const q of L)v.s(q[0],q[1],q[2],null);const n=y=>y===2||y===5?1:1.6;for(const[x,y,z,c]of L){const s=x<0?-1:1,X=x-s*(Math.abs(x+.5)>4.6?Math.round(n(y)):1);v.s(X,y,z,c)}return v}
// новые причёски: их может носить любой герой
function hHairF(v,o,st,tone,G){const H=o.H,RB=0xc8402e,two=f=>{for(const s of[-1,1])f(q=>s>0?q:-q,s)};
 if(st==='bob'){for(let y=-1;y<=10;y++)for(let x=-11;x<=10;x++)for(let z=-11;z<=4;z++){const s=Math.abs(x+.5);if(inS(x,y,z,.02)||z>-3&&s<7.5)continue;const w=10+(y<3?.6:0);if((s/w)**4+Math.abs((z+.5+2.8)/8)**3>1)continue;if(y===-1&&HN(x,1,z)<.4)continue;v.s(x,y,z,y<1?H.s:tone(x,y,z))}
  two(X=>LCK(v,[[X(1.5),17,4],[X(6),16,7.6],[X(9),11,6.8],[X(9.6),5,5.2],[X(8.8),0,5]],1.9,1.1,G()))}
 else if(st==='waves'){for(let y=-13;y<=10;y++){const q=Math.sin(y*.9)*.8,w=10+q-Math.max(0,-y-8)*.55,up=Math.max(0,y-1)/9;for(let x=-12;x<=11;x++)for(let z=-12;z<=-2;z++){const dx=(x+.5)/w,dz=(z+.5+6.2-up*1.4)/(4.3+q*.4-Math.max(0,-y-4)*.12-up*.3);if(dx**4+dz*dz>1||y>=0&&inS(x,y,z,.02))continue;if(y<-13+Math.floor(HN(x,5,2)*4))continue;v.s(x,y,z,y<-9?H.l:q>.5&&HN(x,y,3)>.5?H.l:tone(x,Math.min(y,11),z))}}
  two(X=>LCK(v,[[X(7.6),13,4],[X(10),9.5,5],[X(8.9),5.5,5.6],[X(10.5),1.5,5],[X(9),-2.5,4.8],[X(10),-7,3.8]],2,.9,G()));LCK(v,[[-3,17,3],[3,17,8],[8,13,8.4],[9.4,9,6.6]],2.2,.9,G());LCK(v,[[-3,17,3],[-7,15,7.6],[-9,11,6.8]],1.9,.9,G())}
 else if(st==='braid'){for(let i=0;i<9;i++){const y=7-i*2.3,z=-9.6-Math.sin(i/8*PI)*1.2,r=2.8-i*.15,q=i%2?1:-1;LCK(v,[[q*1.7,y+1.5,z+.4],[q*.3,y+.2,z-.5],[-q*1.4,y-1.3,z+.3]],r*.82,r*.66,(t,x,Y,Z)=>t>.8?H.d:t<.25?H.l:HN(x,Y,Z)<.2?H.s:H.b)}
  LAY(v,-15,-14,()=>[0,-9.4,1.9,1.9,2.2],RB);LCK(v,[[0,-15,-9.4],[.3,-17,-9.6],[-.4,-19,-9]],1.7,.6,H.l);two(X=>LCK(v,[[X(8),12,4.4],[X(9),7,5.4],[X(8.4),2,5]],1.2,.6,G()));LCK(v,[[2,17,4],[-4,16.5,8.2],[-8.4,12,7.8],[-9,8,6]],2,.8,G())}
 else if(st==='twin'){two((X,s)=>{LCK(v,[[X(7.4),12.6,-4.6],[X(10.6),13.6,-5.4],[X(13),9,-6],[X(13.2),2,-6],[X(11.8),-5,-5.4],[X(11.4),-9,-4.8]],2.4,1,(t,x,y,z)=>t>.13&&t<.22?RB:t>.86?H.l:HN(x,y>>2,z)<.25?H.s:H.b);LCK(v,[[X(.6),17,4],[X(5),16,8.2],[X(8.6),11,7.2],[X(8.8),5,5.6]],1.8,.8,G())})}
 else if(st==='bun'){for(let x=-6;x<=5;x++)for(let y=11;y<=24;y++)for(let z=-15;z<=-2;z++){const X=x+.5,Y=y+.5-17.4,Z=z+.5+8.4,r=Math.hypot(X,Y,Z);if(r>4.7||inS(x,y,z,.02))continue;const a=Math.atan2(Y,X)+r*.5+Z*.3,k=Math.sin(a*3);v.s(x,y,z,k>.55?H.l:k<-.5?H.s:H.b)}
  for(let i=0;i<40;i++){const a=i*PI/20,x=Math.floor(Math.cos(a)*4.1),z=Math.floor(-5.4+Math.sin(a)*2.2*.4-Math.cos(a*2)*.2),y=Math.floor(15+Math.sin(a)*3.2);if(!inS(x,y,z,.4))v.s(x,y,z,RB)}
  two(X=>LCK(v,[[X(8),12,4.6],[X(9.2),7,5.6],[X(8.6),2,5.2]],1.1,.5,G()));LCK(v,[[-2,17,4],[4,16.6,8],[8.4,12,7.2]],1.9,.8,G())}}
