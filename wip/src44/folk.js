// ===== Горожане v44: суставы и лица те же, что у героев, а одежда своя: жилеты, рубахи, платья, фартуки, шапки =====
const hShell=(v,o,y0,y1,f)=>{for(let x=-13;x<=12;x++)for(let y=y0;y<=y1;y++)for(let z=-13;z<=11;z++){if(inS(x,y,z,.02)||!inS(x,y,z,o,3.1))continue;const c=f(x,y,z,Math.abs(x+.5));if(c!=null)v.s(x,y,z,c)}};
const hHalf=(fb,z)=>fb>0?z<-1:z>0;
HZA.vest={ // жилет поверх рубашки
 chest(v,L){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),C=hCl(B,1,13);LAY(v,1,12,PF([[1,6,4.4],[5,6,4.4],[8,6.7,4.8],[11,6.6,4.6],[12,5.7,4.1]],3.2),(x,y,z)=>{const e=1.7+Math.max(0,y-7)*.55,s=Math.abs(x+.5);if(z>0&&s<e)return null;return y===1||z>0&&s<e+1?D.b:C(x,y,z)},1.7);for(const y of[3,5,7])hFr(v,2,y,G.l,1)}};
HZA.tunic={ // длинная рубаха с поясом
 chest(v,L){const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),BL=TN(0x4e3220),W=TN(L.w||0xe9e0cc);LAY(v,1,12,PF([[1,5.8,4.2],[4,5.7,4.2],[8,6.4,4.6],[11,6.4,4.4],[12,5.5,3.9]],3.2),hCl(B,0,13));
  for(let y=8;y<=12;y++){const e=(y-7.4)*.6;for(let x=-4;x<=3;x++){const s=Math.abs(x+.5);if(s<e)hFr(v,x,y,W.b);else if(s<e+1)hFr(v,x,y,D.b,1)}}LAY(v,0,1,PF([[0,6.3,4.6],[1,6.3,4.6]],3.2),(x,y)=>y?BL.l:BL.b);hSpan(v,-1,2,-2,1,1,(x,y)=>x===-2||x===1||y===-1||y===2?G.l:BL.d)},
 skirt(v,L,o,fb){const B=TN(L.base),D=TN(L.dk);LAY(v,-7,0,PF([[-7,7.5,6.1],[-3,6.6,5],[0,6,4.4]],2.8),(x,y,z)=>hHalf(fb,z)?null:y===-7?D.b:y===-6?D.l:HN(Math.round(Math.atan2(z,x)*5.5),1,4)<.3?B.s:B.b,1.7)},
 arm(v,L,o){const B=TN(L.base),D=TN(L.dk),n=o.P.ua;hArmU(v,o);LAY(v,-n+1,2,PF([[-n+1,2.9,2.9],[-1,3.2,3.2],[1,2.9,2.9],[2,2,2]]),(x,y,z)=>y===-n+1?D.b:hCl(B,-n,3)(x,y,z))}};
HZA.dress={ // платье: лиф со шнуровкой, юбка до земли, по желанию передник
 chest(v,L){const B=TN(L.base),D=TN(L.dk),W=TN(L.w||0xf2e9d8);LAY(v,1,12,PF([[1,5.2,3.8],[4,5.2,3.9],[8,6,4.5],[11,5.9,4.1],[12,5,3.6]],3.1),(x,y,z)=>y>9&&z>-1?W.b:hCl(B,0,13)(x,y,z));for(let y=2;y<=8;y++)for(let x=-2;x<=1;x++)hFr(v,x,y,y%2&&(x===-2||x===1)?D.d:(x+y)%2?W.s:W.b);
  for(let y=10;y<=12;y++)for(let x=-3;x<=2;x++)if(Math.abs(x+.5)<(y-8.6)*.9)hFr(v,x,y,TSK(L.sk||0xf0c8a4).b);LAY(v,0,1,PF([[0,5.7,4.2],[1,5.6,4.1]],3),(x,y)=>y?D.l:D.b)},
 skirt(v,L,o,fb){const B=TN(L.base),D=TN(L.dk),W=TN(L.w||0xf2e9d8),n=o.P.hip-3;LAY(v,-n,0,PF([[-n,9.4,8.4],[-n+5,8.4,7.4],[-5,7,5.6],[0,5.6,4.1]],2.5),(x,y,z)=>{if(hHalf(fb,z))return null;const k=HN(Math.round(Math.atan2(z,x)*5.5),1,4);return y===-n?W.s:y===-n+1?W.b:y===-n+3?D.b:k<.3?B.s:k>.8?B.l:B.b},1.7);
  if(L.ap&&fb>0){const A=TN(L.ap);for(let y=-n+4;y<=0;y++)for(let x=-5;x<=4;x++){const s=Math.abs(x+.5);if(s>3+Math.min(2,-y*.35))continue;hFr(v,x,y,y===-n+4||s>2.2+Math.min(2,-y*.35)?A.s:x%3===0?A.s:A.l,1)}}},
 arm(v,L,o){const B=TN(L.base),W=TN(L.w||0xf2e9d8),n=o.P.ua;hArmU(v,Object.assign({},o,{cs:L.w||0xf2e9d8}));for(let x=-5;x<=6;x++)for(let y=-3;y<=4;y++)for(let z=-5;z<=4;z++){const d=((x+.5-.3)/3.9)**2+((y+.5-.4)/3.5)**2+((z+.5)/3.9)**2;if(d>1||d<.4)continue;v.s(x,y,z,y===-3?W.b:hCl(B,-3,4)(x,y,z))}}};
HZA.apron={ // фартук: нагрудник, лямки, завязка за спиной
 chest(v,L){const A=TN(L.base),D=TN(L.dk),G=TN(L.tr);for(let y=1;y<=10;y++)for(let x=-5;x<=4;x++){const s=Math.abs(x+.5);if(s>(y>7?3.4:4.8))continue;hFr(v,x,y,y===10||s>(y>7?2.6:4)?D.b:HN(x,y,3)<.12?A.s:A.b,1)}for(const x of[-4,3])for(let y=10;y<=13;y++){hFr(v,x,y,D.b,1);hBk(v,x,y,D.b,1)}for(let i=0;i<9;i++){hBk(v,-4+i,12-i,D.b,1);hBk(v,3-i,12-i,D.b,1)}LAY(v,1,1,PF([[1,6,4.4]],3.2),D.b);hB(v,-2,0,-6,2,2,1,D.l);hB(v,1,-1,-6,2,2,1,D.b);for(const x of[-3,2])hFr(v,x,9,G.l,1)},
 skirt(v,L,o,fb){if(fb<0)return;const A=TN(L.base),D=TN(L.dk);LAY(v,-10,0,PF([[-10,7,6.2],[-4,6.7,5.4],[0,6,4.6]],2.9),(x,y,z)=>{const s=Math.abs(x+.5);if(z<1||s>5.6)return null;return y===-10||s>4.8?D.b:HN(x,y,z)<.12?A.s:A.b},1.7);if(L.pk)for(let y=-6;y<=-3;y++)for(let x=-3;x<=2;x++)hFr(v,x,y,y===-3?D.b:A.l,1)}};
// стража: латы, поверх накидка в цвет города с гербом
HZA.guard={arm:HZA.plate.arm,hand:HZA.plate.hand,leg:HZA.plate.leg,shin:HZA.plate.shin,boot:HZA.plate.boot,
 head(v,L){HZA.plate.head(v,L);const P=TN(L.pl||L.tb);LCK(v,[[0,19,5],[0,24.5,0],[0,24,-7],[0,17,-13],[0,9,-14]],1.6,1.1,(t,x,y,z)=>t>.9?P.h:HN(x,y,z)<.25?P.s:P.b);LCK(v,[[0,20,4],[0,26,-2],[0,25,-9],[0,18,-15]],1.3,.8,t=>t>.8?P.h:P.l)},
 chest(v,L,o){HZA.plate.chest(v,Object.assign({},L,{D:0}),o);const T=TN(L.tb),G=TN(L.tr);for(let y=1;y<=11;y++)for(let x=-4;x<=3;x++){const s=Math.abs(x+.5),e=s>3;hFr(v,x,y,e?G.b:s<1?T.l:T.b,1);hBk(v,x,y,e?G.b:T.b,1)}for(let y=4;y<=9;y++)for(let x=-3;x<=2;x++){const r=Math.abs(x+.5)+Math.abs(y+.5-7);if(r<=3)hFr(v,x,y,r>2?G.h:r<1.1?L.gem:G.b,0)}},
 skirt(v,L,o,fb){const T=TN(L.tb),G=TN(L.tr),z=fb>0?6:-7;for(let y=-10;y<=0;y++)for(let x=-4;x<=3;x++){const s=Math.abs(x+.5);if(y===-10&&s>2)continue;v.s(x,y,z,s>3||y===-10||y===-9&&s>2?G.b:s<1?T.l:HN(x,y,2)<.15?T.s:T.b)}}};
HZA.king={chest(v,L,o){HZA.cloth.chest(v,L,o);LAY(v,10,15,PF([[10,8.6,6.6],[12,8.3,6.8],[15,6.6,5.8,-.3]],2.6),(x,y,z)=>z>1&&Math.abs(x+.5)<2.2+(y-10)*.3?null:y===10?0xe9e2d6:HN(x>>1,y>>1,z>>1)<.16?0x2a2430:0xfaf5ea,2.6)},skirt:HZA.cloth.skirt,arm:HZA.cloth.arm,sleeve:HZA.cloth.sleeve};
// ---- шапки. cut: до какой высоты видны волосы ----
HZA.straw={cut:11,head(v,L){const S=TN(0xd6b45e),B=TN(L.base);for(let x=-15;x<=14;x++)for(let z=-15;z<=14;z++){const r=Math.hypot((x+.5)/13.4,(z+.5)/13);if(r>1)continue;const y=12+Math.round(Math.cos(Math.atan2(z,x)*2)*.7*r);if(inS(x,y,z,.02))continue;v.s(x,y,z,r>.93?S.d:Math.floor(r*13+HN(x,1,z)*.7)%2?S.b:S.l);v.s(x,y-1,z,S.s)}LAY(v,12,19,PF([[12,9.7,9.1],[16,9.2,8.6],[18,7.8,7.2],[19,5.8,5.2]],2.8),(x,y,z)=>y===13||y===14?(y===13?B.b:B.l):(y+Math.round(Math.atan2(z,x)*3))%3===0?S.s:S.b)}};
HZA.cap={cut:11,head(v,L){const B=TN(L.base),D=TN(L.dk);LAY(v,11,18,PF([[11,9.7,9.1],[13,10.6,10],[16,9.8,9.4],[18,6.8,6.4]],2.7),(x,y,z)=>y===11?D.b:HN(x>>1,y,z>>1)<.14?B.s:y>15?B.l:B.b);for(let x=-7;x<=6;x++)for(let z=8;z<=12;z++)if(Math.hypot((x+.5)/7.4,(z-7)/5.2)<=1)v.s(x,11,z,D.b).s(x,12,z,z<10?D.l:null);v.s(-1,19,-1,D.b).s(0,19,-1,D.b).s(-1,19,0,D.b).s(0,19,0,D.b)}};
HZA.chef={cut:11,head(v){const W=TN(0xf6f2ea);LAY(v,11,14,PF([[11,9.8,9.2],[14,9.8,9.2]],3),(x,y)=>y===11?W.s:W.b);LAY(v,15,23,PF([[15,10.2,9.6],[18,11.6,11],[21,11,10.4],[23,8,7.6]],2.5),(x,y,z)=>{const f=Math.round(Math.atan2(z,x)*4)%2;return y>21?W.l:f&&y<20?W.s:W.b})}};
HZA.scarf={cut:9,head(v,L){const B=TN(L.base),D=TN(L.dk);hShell(v,2.4,2,20,(x,y,z,s)=>{const e=11-Math.max(0,s-4.5)*1.9;if(z>1&&y<e||z>-2&&y<4||y<2+Math.max(0,-z-6)*.2)return null;return z>1&&y<e+1?D.b:(x+y*2+z)%7===0?D.l:B.b});LCK(v,[[0,4,-9],[0,2.4,-11.4]],2,1.5,B.s);LCK(v,[[0,2.4,-11],[-2.4,-.6,-12.4],[-3,-4,-11.6]],1.3,.8,B.b);LCK(v,[[0,2.4,-11],[2.2,-.8,-12.2],[2.4,-3.4,-11.4]],1.3,.8,B.l)}};
HZA.miner={cut:10,head(v,L){const B=TN(L.base),D=TN(L.dk);for(let x=-13;x<=12;x++)for(let z=-13;z<=12;z++){const r=Math.hypot((x+.5)/11.6,(z+.5)/11.4);if(r<=1&&!inS(x,11,z,.02))v.s(x,11,z,r>.9?D.b:D.l)}LAY(v,11,19,PF([[11,10,9.4],[15,9.6,9],[18,7.4,6.9],[19,5,4.6]],2.7),(x,y,z)=>x===-1||x===0?B.h:y===11?D.b:HN(x,y,z)<.1?B.s:B.b);LAY(v,13,16,()=>[0,9.6,2.2,1.6,2.2],0x4a4a54);hB(v,-1,14,11,2,2,1,0xfff0b0)}};
HZA.crown={cut:12,head(v,L){const G=TN(0xf0c050),V=TN(0x9a2436);LAY(v,12,17,PF([[12,8.8,8.3],[15,9.2,8.7],[17,7,6.6]],2.6),(x,y,z)=>HN(x,y,z)<.2?V.s:V.b);LAY(v,11,14,PF([[11,10,9.5],[14,10.4,9.9]],2.6),(x,y)=>y===14?G.l:y===11?G.s:G.b,1.4);for(let i=0;i<10;i++){const a=i/10*PI*2+PI/2,x=Math.cos(a)*9.8,z=Math.sin(a)*9.3;LCK(v,[[x,14.5,z],[x*1.03,18.2,z*1.03]],1.25,.5,t=>t>.7?G.h:G.b);if(i%2===0)LCK(v,[[x*1.03,12.6,z*1.03],[x*1.04,12.61,z*1.04]],1,1,i?0x4a8ae8:0xe0344a)}}};
// вещь горожанина: ключ нужен, чтобы одинаковая одежда не строилась заново
const FKT=(a,base,o)=>Object.assign({a,base,dk:sd(base,.6),tr:0xc89a48,gem:0xc8402e,D:0,k:`${a}|${base}|${o?Object.values(o).join():''}`},o);
const NPM=VM({roughness:.8});
// в руках: копьё, скипетр, книга, корзина, молоток, посох, фонарь, кружка, склянка
const FKH={
 spear(v,o){hRod(v,-22,29,hWD);for(const y of[-22,29])hRng(v,y,y+1,1.9,TN(0xb08a48));for(let y=31;y<=40;y++){const w=y<34?1+(y-31)*.7:3*(1-(y-34)/7);for(let x=-3;x<=2;x++)if(Math.abs(x+.5)<=w)v.s(x,y,0,Math.abs(x+.5)>w-1?0xf6fbff:0xaeb8c6).s(x,y,-1,0x8e98a8)}LCK(v,[[0,29,1.6],[.6,26,2.4],[.2,22.6,2.2]],1.2,.5,o.c||0x2f56b8)},
 scepter(v){hRod(v,-9,11,TN(0xe0a83a));hPom(v,-9.4,TN(0xe0a83a));LAY(v,11,13,y=>[0,0,2+(y-11)*.4,2+(y-11)*.4,2.2],0xf0c050);for(let x=-3;x<=2;x++)for(let y=13;y<=18;y++)for(let z=-3;z<=2;z++)if(Math.hypot(x+.5,y+.5-15.8,z+.5)<=2.5)v.s(x,y,z,HN(x,y,z)<.4?0xe0344a:0xc02038);LCK(v,[[0,18.4,0],[0,20.4,0]],1.1,.5,0xffe08a)},
 book(v,o){const C=TN(o.c||0x7a2e3a);for(const s of[-1,1])for(let i=0;i<6;i++)for(let y=-1;y<=6;y++){const x=s>0?i:-i-1,z=2+Math.round(i*.35);v.s(x,y,z,C.b);if(i<5&&y>-1&&y<6)v.s(x,y,z+1,(y%2&&i>0&&i<4)?0xb8a888:0xf2e8d0)}},
 basket(v,o){const T=TN(0xb08650);for(let y=-9;y<=-4;y++)LAY(v,y,y,()=>[0,2,5+(y+9)*.25,4+(y+9)*.2,2.4],(x,q,z)=>(x+q+z)%2?T.b:T.s,y>-9?1.4:0);LAY(v,-3,-3,()=>[0,2,6.6,5.4,2.4],T.l,1.6);for(let a=0;a<=180;a+=9){const r=a*PI/180;v.s(Math.floor(Math.cos(r)*5.6),Math.floor(-3+Math.sin(r)*4.6),2,T.d).s(Math.floor(Math.cos(r)*5.6),Math.floor(-3+Math.sin(r)*4.6),1,T.s)}(o.c||[0xd04a3a,0xe8b84a,0x7ab04a]).forEach((c,i,A)=>{for(let k=0;k<3;k++){const a=(i+k*A.length)/A.length/3*PI*2;LCK(v,[[Math.cos(a)*2.8,-4,2+Math.sin(a)*2.1],[Math.cos(a)*2.8,-2.8,2+Math.sin(a)*2.1]],1.3,1.1,c)}})},
 hammer(v){hRod(v,-5,9,hWD);for(let x=-4;x<=3;x++)for(let y=9;y<=13;y++)for(let z=-2;z<=1;z++)v.s(x,y,z,x===-4||x===3?0xd0d6e0:y===13?0xa0a8b6:0x868e9c)},
 staff(v,o,g){hRod(v,-20,18,TN(0x5a4060),[.3,.5]);LAY(v,18,20,y=>[0,0,1.8+(y-18)*.5,1.8+(y-18)*.5,2.2],0xe0a83a);hShard(g,[0,20,0],[0,1,0],9,2.2,o.c||0x9a6aff)},
 lantern(v,o,g){const T=TN(0x3a3230);hB(v,-1,-3,-1,2,3,2,T.b);LAY(v,-5,-4,y=>[0,0,2+(-4-y),2+(-4-y),2.6],T.l);for(const x of[-3,2])for(const z of[-3,2])hB(v,x,-10,z,1,5,1,T.b);LAY(v,-12,-11,()=>[0,0,3.4,3.4,3],T.b);for(let x=-2;x<=1;x++)for(let y=-10;y<=-6;y++)for(let z=-2;z<=1;z++)g.s(x,y,z,0xffc85a)},
 mug(v){const T=TN(0x9a6a3a);LAY(v,-3,3,()=>[0,3.4,2.7,2.7,2.3],(x,y,z)=>y===-2||y===2?0x9aa0aa:x%2?T.s:T.b);LAY(v,4,4,()=>[0,3.4,2.4,2.4,2.2],0xfff6e0);LCK(v,[[2.6,2,3.4],[4.4,1,3.4],[4.2,-1.4,3.4],[2.6,-2,3.4]],.7,.7,T.d)},
 flask(v,o,g){const c=o.c||0x7ae05a;for(let x=-3;x<=2;x++)for(let y=-3;y<=3;y++)for(let z=0;z<=5;z++)if(Math.hypot(x+.5,y+.5,z+.5-3)<=2.9)g.s(x,y,z,y>1?0xe8fff0:c);hB(v,-1,3,2,2,3,2,0xd8e8ea);hB(v,-1,6,2,2,1,2,0x9a6a3a)}};
const FKG={book:2,basket:3,mug:2,flask:2,lantern:1};
// o: E что надето, ap внешность, tool что в руках, cls класс с настоящим оружием
function npcModel(o){const c=CL.find(q=>q.id===o.cls)||CL[0],g=hero3(c,Object.assign({h:'short',hc:0x5a3a20,ec:0x4a6a8a,b:0,sk:APSK[0][0],brow:0,cs:0xe0d4ba,cp:0x5c4a38,cb:0x4a3222},o.ap),NPM),u=g.userData;h3Wear(u,o.E||{});
 if(o.cls){u.wk=o.wk|0;u.wr=o.wr|0;u.or=o.wr|0;weapon(c,u)}else u.cls='npc';
 if(o.tool){const v=VB(),gl=VB(),t=new THREE.Group();FKH[o.tool](v,{c:o.tc},gl);t.add(hMesh(hEdge(v,.08),NPM));if(gl.m.size)hGlow(t,gl,0xffffff,u);u.hR.add(t);u.prop=t;u.grip=FKG[o.tool]||1}
 const G=u.v3.hd.geometry;if(!G.boundingBox)G.computeBoundingBox();u.top=(H3.hip+H3.sh+2)*HZ+G.boundingBox.max.y*H3.hs;g.userData.dyn=1;sh(g);return g}
// ---- кто как одет ----
const FKW={sh:[0xe8dcc0,0xd8c8a0,0xc8d0d8,0xe6cfa8,0xb8c4a8],pn:[0x5c4a38,0x4a4a5a,0x5a3a2a,0x3f4a52,0x6a5a44],vs:[0x7a3a2e,0x3a5a7a,0x4a6a3a,0x6a4a7a,0x8a6a34,0x3f6a66],dr:[0x8a3f5a,0x3f6a8a,0x5a7a3f,0xb0763a,0x6a4a8a,0x3f7a72,0xa04a34],cp:[0x5a4a3a,0x3a5a6a,0x7a3a3a,0x4a5a3a,0x4a3f5a],hc:[0x221d22,0x3a2416,0x5a3a20,0x8a5a2e,0xd8b060,0x8a3a1e,0xc85a2a,0xd8d8d8]};
const fkAp=(h,b,o)=>Object.assign({h:pick(h),b:Math.random()<b?1:0,hc:pick(FKW.hc),ec:pick(APEC),sk:APSK[pick([0,0,0,1,1,1,2,2,3,4])][0],cs:pick(FKW.sh),cp:pick(FKW.pn),cb:pick([0x4a3222,0x5a3a24,0x3a2c28])},o);
const FKR={
 'Горожанин':()=>({ap:fkAp(['short','fringe'],.45),E:{chest:FKT('vest',pick(FKW.vs)),head:pick([null,null,FKT('straw',pick(FKW.vs)),FKT('cap',pick(FKW.cp))])},tool:pick([null,null,'basket'])}),
 'Горожанка':()=>({ap:fkAp(['long','tail','fringe'],0),E:{chest:FKT('dress',pick(FKW.dr)),head:pick([null,null,FKT('scarf',pick(FKW.vs)),FKT('straw',0xb84a5a)])},tool:pick([null,'basket'])}),
 'Прохожий':()=>({ap:fkAp(['short','fringe','bald'],.5),E:{chest:FKT('tunic',pick(FKW.vs)),back:pick([null,FKT('cape',pick(FKW.cp))])}}),
 'Ремесленник':()=>({ap:fkAp(['short','bald'],.7),E:{chest:FKT('apron',0x7a4e30,{pk:1}),head:pick([null,FKT('cap',pick(FKW.cp))])},tool:'hammer'}),
 'Подмастерье':()=>({ap:fkAp(['short','fringe'],0),E:{chest:FKT('vest',pick(FKW.vs)),head:FKT('cap',pick(FKW.cp))},tool:pick([null,'lantern'])}),
 'Путешественник':()=>({ap:fkAp(['short','tail'],.4),E:{chest:FKT('tunic',pick(FKW.cp)),back:FKT('cape',pick(FKW.cp)),head:FKT('leather',pick(FKW.cp))},tool:'lantern'}),
 'Служанка':()=>({ap:fkAp(['tail','fringe'],0),E:{chest:FKT('dress',pick([0x4a5a7a,0x5a4a6a,0x6a4a44]),{ap:0xf4efe4}),head:FKT('scarf',0xeee6d6)},tool:pick(['basket','mug'])}),
 'Писарь':()=>({ap:fkAp(['short','long'],.4),E:{chest:FKT('tunic',pick([0x3a3f5a,0x4a3a4a,0x3f4a3f])),head:FKT('cap',0x2e2c3e)},tool:'book'})};
const FKA=(h,b,hc,sk,o)=>Object.assign({h,b,hc,sk:APSK[sk][0],ec:0x4a6a8a,cs:0xe8dcc0,cp:0x5c4a38,cb:0x4a3222},o);
const fkPl=(base,tb,D)=>{const o={tb,dk:sd(tb,.62),D:D||0,gem:0x5aa8ff},E={};for(const s of['head','chest'])E[s]=FKT('guard',base,o);for(const s of['hands','legs','feet'])E[s]=FKT('plate',base,o);return E};
// торговцы, мастера, стража и те, кто раздаёт задания
const FKP={
 guard:{E:fkPl(0x8f9db4,0x2f56b8),tool:'spear',tc:0x2f56b8},
 rguard:{E:Object.assign(fkPl(0xc6ccd8,0xa8283a,1),{back:FKT('cape',0x8a2030)}),tool:'spear',tc:0xa8283a},
 captain:{ap:FKA('short',1,0x8a5a2e,1,{brow:1}),E:Object.assign(fkPl(0xa8b0c0,0xc89030,1),{head:null,back:FKT('cape',0x2f56b8,{D:1})}),tool:'spear',tc:0xc89030},
 auction:{ap:FKA('short',1,0x3a2416,0,{cs:0xf2e8d8}),E:{chest:FKT('tunic',0x2f3158,{tr:0xe0a83a}),head:FKT('cap',0x2f3158)},tool:'book',tc:0x7a2e3a},
 bank:{ap:FKA('short',0,0xd8d8d8,0,{cs:0xf4eee0,cp:0x2e3a38}),E:{chest:FKT('vest',0x2a5a48,{tr:0xe8b84a})},tool:'book',tc:0x2a5a48},
 tavern:{ap:FKA('bald',1,0x8a3a1e,1,{cs:0xd8b890}),E:{chest:FKT('apron',0xe8dcc4,{dk:0x9a7a4a,pk:1})},tool:'mug'},
 goods:{ap:FKA('tail',0,0x5a3a20,1),E:{chest:FKT('dress',0x4f7a3a,{ap:0xf0e8d4})}},
 flowers:{ap:FKA('long',0,0xd8b060,0),E:{chest:FKT('dress',0xc8647e,{w:0xfff2ec})},tool:'basket',tc:[0xf07aa0,0xffd860,0xffffff,0xb07af0]},
 grocer:{ap:FKA('short',1,0x8a5a2e,1),E:{chest:FKT('vest',0xa0622a),head:FKT('straw',0x4a6a3a)}},
 alch:{ap:FKA('long',1,0xe4e4ea,0),E:{chest:FKT('cloth',0x5a3f86,{D:1,tr:0xe0c684,gem:0x7ae05a})},tool:'flask',tc:0x7ae05a},
 ench:{ap:FKA('long',0,0x2a1f34,0,{ec:0x9a5ae0}),E:{chest:FKT('dress',0x4a3a92,{w:0xd8c8f4,tr:0xe0c684}),back:FKT('cape',0x2c2458,{D:1,gem:0x9a6aff,tr:0xe0c684})},tool:'staff',tc:0x9a6aff},
 healer:{ap:FKA('fringe',0,0x8a5a2e,0,{ec:0x3aa04a}),E:{chest:FKT('dress',0xd8e4dc,{dk:0x4a8a6a,ap:0xffffff,w:0xffffff}),head:FKT('scarf',0xe8efe8,{dk:0x4a8a6a})},tool:'flask',tc:0xe0506a},
 armor:{ap:FKA('short',1,0x3a2416,2,{brow:1,cs:0xa8794a}),E:{chest:FKT('apron',0x5e3f2a,{pk:1}),hands:FKT('leather',0x4a3a30)},tool:'hammer'},
 weapon:{ap:FKA('tail',0,0xc85a2a,1,{brow:1,cs:0xd8c4a0}),E:{chest:FKT('apron',0x4a3a3a,{pk:1}),hands:FKT('leather',0x5a4030)},tool:'hammer'},
 forge:{ap:FKA('bald',1,0x221d22,3,{brow:1,cs:0x7a5236}),E:{chest:FKT('apron',0x3f332c,{pk:1}),hands:FKT('leather',0x3a2e28)},tool:'hammer'},
 guild:{ap:FKA('short',1,0xd8d8d8,1),E:Object.assign(fkPl(0xb8bfcc,0x3f6a4a,1),{head:null,back:FKT('cape',0x3f6a4a,{D:1})}),tool:'book',tc:0x3f6a4a},
 fruit:{ap:FKA('tail',0,0x8a3a1e,1),E:{chest:FKT('dress',0xc87a2e,{ap:0xf4ead4}),head:FKT('scarf',0xb8402e)},tool:'basket'},
 seeds:{ap:FKA('short',1,0xd8b060,1),E:{chest:FKT('vest',0x4a7034),head:FKT('straw',0x8a3a2a)}},
 buyer:{ap:FKA('fringe',0,0x221d22,1),E:{chest:FKT('vest',0x5a4a6a),head:FKT('cap',0x3a2f46)},tool:'book',tc:0x3a4a6a},
 reag:{ap:FKA('long',1,0x6a7a4a,2),E:{chest:FKT('tunic',0x4a6a3a)},tool:'basket',tc:[0x6ab04a,0xb07af0,0x4ac0a0]},
 butcher:{ap:FKA('bald',1,0x5a3a20,1,{cs:0x9a4a3a,brow:1}),E:{chest:FKT('apron',0xe6d8c8,{dk:0x8a4a3a})}},
 ore:{ap:FKA('short',1,0xc85a2a,1,{cs:0x7a8a9a}),E:{chest:FKT('vest',0x6a5236),head:FKT('miner',0xd8a030)},tool:'hammer'},
 herbal:{ap:FKA('tail',0,0x3a2416,1),E:{chest:FKT('dress',0x3f7a66,{ap:0xe4ecd0})},tool:'basket',tc:[0x6ab04a,0x8ad05a,0xe8e07a]},
 miner:{ap:FKA('short',1,0x8a5a2e,2,{cs:0xb0a080}),E:{chest:FKT('apron',0x6a4e36,{pk:1}),head:FKT('miner',0xd8a030)},tool:'hammer'},
 cook:{ap:FKA('short',0,0x5a3a20,1,{cs:0xf6f2ea}),E:{chest:FKT('apron',0xf4efe4,{dk:0xc0483a}),head:FKT('chef',0xf6f2ea)}},
 scholar:{ap:FKA('tail',0,0x7a4a2e,0,{ec:0x3a8ad8}),E:{chest:FKT('cloth',0x3f5a8a,{D:1,tr:0xe0c684,gem:0x5aa8ff})},tool:'book',tc:0x7a2e3a},
 king:{ap:FKA('long',1,0xd8d8d8,0,{ec:0x3a8ad8}),E:{head:FKT('crown',0xf0c050),chest:FKT('king',0x34479a,{D:2,tr:0xe8b84a,dk:0x8a2232,gem:0xe0344a}),back:FKT('cape',0x8a2030,{D:2,tr:0xe8b84a,gem:0xffd860}),hands:FKT('cloth',0xf0e6d0,{tr:0xe8b84a,dk:0x34479a}),legs:FKT('cloth',0x34479a),feet:FKT('cloth',0x8a2030,{tr:0xe8b84a})},tool:'scepter'},
 hearth:{ap:FKA('long',0,0xc85a2a,0,{ec:0xd0a030}),E:{chest:FKT('dress',0xc64a2a,{dk:0x7a2418,tr:0xffc24a,w:0xffe6c0}),back:FKT('cape',0xe0983a,{D:1,tr:0xffd88a,gem:0xff7a2a,dk:0xa8501e})}}};
const folk=id=>{const q=FKP[id]||FKR[id]&&FKR[id]()||FKR['Горожанин']();return npcModel(q.ap?q:Object.assign({ap:fkAp(['short','fringe'],.3)},q))};
// наставники классов: полный наряд своего класса и редкое оружие в руках
const MCP={warrior:0,paladin:1,mage:1,priest:0,hunter:2,bard:0,rogue:0,druid:2},HKH={warrior:0,paladin:0,mage:1,priest:1,hunter:1,rogue:1,bard:1,druid:1};
const MAP2={mage:{h:'long',b:0,hc:0xe4e4f2},priest:{h:'long',b:0,hc:0xd8b060},hunter:{h:'tail',b:1,hc:0xb85a2a},rogue:{h:'fringe',b:0,hc:0x2a2230}};
const mentor=(id,o)=>{const E={};for(const s of['chest','hands','legs','feet','back'])E[s]=s==='back'?'cape|3|'+MCP[id]+'|1':id+'|3|0|1';if(HKH[id])E.head=id+'|3|0|1';const c=CL.find(q=>q.id===id),g=npcModel({cls:id,wk:0,wr:3,E,ap:h3App(c,o||MAP2[id])});g.userData.danger=1;return g};
