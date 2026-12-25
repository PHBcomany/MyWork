// ===== Новогодние наряды: шапка героя, шуба Деда Мороза, кокошник Снегурочки =====
const NFUR=(x,y,z)=>{const n=HN(x,y,z);return n<.2?0xc6d4e4:n<.58?0xe4ecf5:0xf8fbfe},
 // узор зубцами по кругу: a шаг по кругу, y высота от середины узора
 nyRm=(a,y,T)=>{const k=((a%8)+8)%8,d=y-Math.abs(k-4)+2;return d===0?T.h:d===1?T.b:null},nyAt=(x,z)=>Math.round(Math.atan2(z+.5,x+.5)*9);
// шапка героя: меховая опушка, мягкий колпак валится набок, на конце помпон
HZA.ny={cut:11,head(v,L){const B=TN(L.base);
 const C=q=>{const t=(q-14)/12;return[t*t*5.4,-t*t*4.4,9.6-t*6.2,9.1-t*5.9,2.4]};
 LAY(v,14,26,C,(x,y,z)=>{const[cx,cz]=C(y),k=Math.sin(Math.atan2(z+.5-cz,x+.5-cx)*3+y*.55);return k>.8?B.l:k<-.72?B.s:y>24?B.l:B.b});
 LCK(v,[[5.2,25.4,-4.2],[8.4,27.4,-5.4],[11.6,25.4,-6.4],[13,20.8,-6.4]],3.1,2.1,(t,x,y,z)=>y>26?B.l:HN(x>>1,y>>1,z>>1)<.25?B.s:B.b);
 LAY(v,11,14,PF([[11,10.2,9.6],[12,11,10.4],[13,11,10.4],[14,10.2,9.6]],2.7),NFUR);
 LCK(v,[[13.2,17.4,-6.4],[13.2,17.42,-6.4]],3.4,3.4,NFUR)}};
// шуба: мех по краям, зубцы по подолу, широкий кушак. sh: на сколько кубиков она не достаёт до земли
HZA.frost={
 chest(v,L){const B=TN(L.base),G=TN(L.tr);LAY(v,1,12,PF([[1,6.4,4.8],[4,6.4,4.8],[8,7.2,5.2],[11,7.1,5],[12,6,4.3]],3),hCl(B,0,13));
  for(let y=2;y<=11;y++)for(let x=-1;x<=0;x++)hFr(v,x,y,NFUR(x,y,1),1);
  LAY(v,10,15,PF([[10,7.9,6],[12,8.2,6.4],[15,6.8,5.9,-.3]],2.5),NFUR,2.6);LAY(v,0,2,PF([[0,7,5.4],[2,6.8,5.2]],3),(x,y)=>y===1?G.l:G.b)},
 skirt(v,L,o,fb){const B=TN(L.base),G=TN(L.tr),W=TN(L.w||0xcfe2f6),n=o.P.hip-(L.sh||2),k0=Math.min(1,n/21);
  LAY(v,-n,0,PF([[-n,7.4+3*k0,6+3.2*k0],[-n+5,7.1+2.1*k0,5.7+2.3*k0],[-5,7.6,6.1],[0,6.5,4.9]],2.5),(x,y,z)=>{if(hHalf(fb,z))return null;const a=nyAt(x,z),d=y+n;if(d<=2)return NFUR(x,y,z);if(fb>0&&z>0&&Math.abs(x+.5)<1.6)return NFUR(x,y,z);
   const q=nyRm(a,d-6,W);if(q)return q;if(d===3||d===10)return W.s;const k=HN(a>>1,1,4);return k<.26?B.s:k>.82?B.l:B.b},1.7);
  // концы кушака
  if(fb>0)for(const[x0,m]of[[3,8],[5,6]])for(let y=-m;y<=0;y++)for(let x=x0;x<x0+2;x++)hFr(v,x,y,y<-m+2?G.h:x===x0?G.b:G.l,1)},
 arm(v,L,o){const B=TN(L.base),n=o.P.ua;LAY(v,-n-1,3,PF([[-n-1,3,3],[-3,3.5,3.5],[0,4.1,4.1],[2,3.5,3.5],[3,2.2,2.2]]),hCl(B,-n,3))},
 sleeve(v,L){const B=TN(L.base),W=TN(L.w||0xcfe2f6);LAY(v,-6,0,PF([[-6,4.2,4.4,-.2],[-4,4,4.2,-.2],[-3,3.5,3.6],[0,3,3]],2.8),(x,y,z)=>y<=-5?NFUR(x,y,z):y===-4?W.s:hCl(B,-6,1)(x,y,z),1.4)}};
HZA.mitt={hand(v,L){const B=TN(L.base);LAY(v,-6,-3,PF([[-6,2.5,2.5],[-3,2.5,2.5]]),B.s);hFist(v,B);LAY(v,-9,-6,PF([[-9,2.7,2.9,.2],[-7,3,3.2,.2],[-6,2.8,2.9]],3),(x,y,z)=>HN(x,y,z)<.14?B.s:y>-7?B.l:B.b)}};
HZA.valen={boot(v,L){const B=TN(L.base);LAY(v,-9,-1,PF([[-9,3.2,3.4],[-4,3.3,3.5],[-1,3.7,3.9]],3),(x,y,z)=>HN(x>>1,y>>1,z>>1)<.2?B.s:B.b);hShoe(v,B,{w:.35,l:.3})}};
// боярская шапка, а ниже борода до пояса, усы и белые брови
HZA.frosth={cut:12,head(v,L){const B=TN(L.base),W=TN(L.w||0xcfe2f6),F=(x,y,z)=>{const k=HN(Math.round(x*.8),y>>3,2);return k<.3?0xbccbdc:k>.78?0xffffff:0xe9f0f7};
 LAY(v,-15,6,PF([[-15,1.5,1.4,10.6],[-11,4.6,2.6,10.1],[-6,7,3.5,9],[-1,8.2,4.3,7],[3,9,4.7,4.6],[6,9.2,3.6,2.6]],2.4),(x,y,z)=>{if(inS(x,y,z,.02))return null;const s=Math.abs(x+.5);if(y>=1&&s<4.6+(y-1)*.9)return null;if(y<-15+Math.floor(HN(x>>1,5,2)*5))return null;return F(x,y,z)});
 for(const s of[-1,1]){const X=q=>s>0?q:-q-.02;LCK(v,[[X(.6),2.5,8.8],[X(3.2),2,9.8],[X(6),.2,9.4],[X(8.2),-2.4,8.2]],1.9,.9,(t,x,y,z)=>HN(x,y,3)<.25?0xd6e1ed:0xffffff);LCK(v,[[X(1.8),10.7,8],[X(4),11.6,8],[X(6.4),10.5,7]],1.15,.95,0xf2f6fb)}
 LAY(v,17,25,PF([[17,10,9.4],[20,9.7,9.1],[23,7.6,7.2],[25,4.8,4.5]],2.5),(x,y,z)=>nyRm(nyAt(x,z),y-20,W)||(y===17?W.s:HN(x>>1,y>>1,z>>1)<.15?B.s:y>22?B.l:B.b));
 LAY(v,12,16,PF([[12,10.6,10],[14,11.5,10.9],[16,10.6,10]],2.6),NFUR);LCK(v,[[0,26.6,0],[0,26.62,0]],3.3,3.3,NFUR)}};
// кокошник с жемчугом по краю и коса через плечо
HZA.kok={cut:30,head(v,L){const B=TN(L.base),W=TN(L.w||0xe2eefb),H=TN(L.hr||0xe4c070);
 for(let x=-15;x<=14;x++)for(let y=12;y<=30;y++){const X=Math.abs(x+.5),Y=y+.5-12,R=12.6+3.2*Math.max(0,1-X/6),r=Math.hypot(X,Y*.96);if(r>R)continue;const e=R-r,a=Math.round(Math.atan2(Y,X)*8),g=X+Math.abs(Y-7);for(let z=6;z<=8;z++)v.s(x,y,z,e<1.3?(a%2?0xffffff:0xb8d0ec):e<2.3?W.s:g<2.6?0x9fe4ff:g<4.6?W.h:Math.floor(Y-X*.7+20)%5===0&&g>5.6?W.b:HN(x,y,1)<.2?B.s:B.b);for(let z=9;z<=13;z++)v.s(x,y,z,null)}
 LAY(v,11,13,PF([[11,9.8,9.2],[13,10.1,9.5]],2.8),NFUR,1.8);
 LCK(v,[[2.4,6,-8.4],[7.6,2,-6.6],[10.6,-4,-1],[9.4,-10,4.4],[8,-17,6]],2.5,1.5,(t,x,y,z)=>t>.9?0xe04a58:t>.84?0xf0707c:(y+(Math.abs(x+z)>>1))%3===0?H.s:HN(x,y,z)<.2?H.h:H.b)}};
FKH.frost=(v,o,g)=>{hRod(v,-23,19,TN(0xbccfe4));for(let y=-21;y<=17;y++){const a=y*.5;v.s(Math.floor(Math.cos(a)*1.9),y,Math.floor(Math.sin(a)*1.9),0x4f8fd8)}LAY(v,19,22,y=>[0,0,1.7+(y-19)*.6,1.7+(y-19)*.6,2.2],0xe8f2fc);for(const[x,l,r]of[[-.62,8,1.8],[.62,8,1.8],[0,15,3]])hShard(g,[x*2.4,21,0],[x,.8,0],l,r,x?0x7ac4ff:0xc4ecff)};
FKP.frost={ap:FKA('long',0,0xeef3f9,0,{ec:0x3a8ad8,cs:0x2a5fb0,cp:0x24406a,cb:0xe8eef5}),E:{head:FKT('frosth',0x2c62ba,{w:0xd4e6f8}),chest:FKT('frost',0x2a5ab2,{tr:0xc8323a,w:0xd4e6f8}),hands:FKT('mitt',0xc8323a),feet:FKT('valen',0xe6ecf3)},tool:'frost'};
FKP.snow={ap:FKA('long',0,0xe4c070,0,{ec:0x3a8ad8,cp:0x6a8ab8}),E:{head:FKT('kok',0x4f92de,{w:0xe6f1fc,hr:0xe4c070}),chest:FKT('frost',0x6eaae6,{tr:0x3f7fd0,w:0xf4f9ff,sh:9}),hands:FKT('mitt',0xeaf1f8),feet:FKT('valen',0xeaf1f8)}};
