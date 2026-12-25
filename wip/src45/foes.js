// ===== Враги в стиле нового героя: кубик 1/24, колени и локти, каждая часть из отдельных деталей =====
const FDK=0x2a2032;
// сечения вдоль тела зверя: q(z)=[cx,cy,полуширина,полувысота,степень]
function LAZ(v,z0,z1,q,f){for(let z=z0;z<=z1;z++){const[cx,cy,a,b,e=2.5]=q(z);if(a<=0||b<=0)continue;for(let x=Math.floor(cx-a)-1;x<=cx+a+1;x++)for(let y=Math.floor(cy-b)-1;y<=cy+b+1;y++){const X=Math.abs(x+.5-cx)/a,Y=(y+.5-cy)/b;if(X**e+Math.abs(Y)**e>1)continue;const c=typeof f==='function'?f(x,y,z,X,Y):f;if(c!=null)v.s(x,y,z,c)}}return v}
// таблица сечений вдоль z: [z,cy,полуширина,полувысота]
const PZ=(R,e=2.5)=>z=>{let i=0;while(i<R.length-2&&z>R[i+1][0])i++;const A=R[i],B=R[i+1]||A,k=B===A?0:Math.max(0,Math.min(1,(z-A[0])/(B[0]-A[0]))),l=j=>A[j]+(B[j]-A[j])*k;return[0,l(1),l(2),l(3),e]};
// части врага: v обычные кубики, g светящиеся. Для правой стороны рисунок зеркалится
const FPT=(R,s)=>(p,f,k,e)=>{const v=VB(),g=VB();f(v,g,k||1);for(const q of g.m.values())v.s(q[0],q[1],q[2],null);if(v.m.size){hEdge(v,e==null?.12:e);if(k<0)hMir(v,-1);const m=new THREE.Mesh(fgeo(v,s,.035),R.mat);m.castShadow=m.receiveShadow=true;p.add(m)}
 if(g.m.size){if(k<0)hMir(g,-1);p.add(new THREE.Mesh(fgeo(g,s,0),MGL))}return p};
// враг на двух ногах с коленями и локтями
function FBI(o){const R=RIG('bi',o.mo),s=o.s||HZ,{bd,u}=R,P=o.P,J=(p,x,y,z)=>R.j(p,x*s,y*s,(z||0)*s),dr=FPT(R,s);u.hip=P.hip*s;
 for(const k of[-1,1]){const S=k<0?'R':'L',l=u['l'+S]=J(bd,P.lx*k,P.hip,P.lz||0),n=u['k'+S]=J(l,0,-P.th,0),a=u['a'+S]=J(bd,P.ax*k,P.sh,P.az||0),e=u['e'+S]=J(a,0,-P.ua,0);dr(l,o.legU,k);dr(n,o.legS,k);dr(a,o.armU,k);dr(e,o.armF,k)}
 dr(bd,o.body);u.hd=J(bd,0,P.hy,P.hz||0);dr(u.hd,o.head);if(o.cape){u.cp=J(bd,0,P.cy,P.cz);dr(u.cp,o.cape)}if(o.extra)o.extra(R,s,J,dr);return R.g}
// клинок без гарды: рукоять, кольцо, лезвие с зазубринами
const FBL=(v,n,w,M,E,o)=>{const LT=TN(0x4a3020);for(let y=-4;y<=2;y++)hB(v,-1,y,-1,2,1,2,y&1?LT.b:LT.s);hB(v,-1,-5,-1,2,1,2,M.d);hB(v,-2,3,-1,3+(w>3?1:0),1,2,M.d);for(let y=4;y<4+n;y++){const t=(y-4)/n,W=t>.8?Math.max(1,Math.round(w*(1-t)*4.6)):w,b=(o&&o.bend||0)*t*t;for(let x=0;x<W;x++){const X=Math.round(x-w/2+b);if(x===W-1&&t<.8&&HN(y>>1,3,n)<.24)continue;v.s(X,y,0,x===0?M.s:x===W-1?M.h:HN(x,y>>1,5)<(o&&o.rust||0)?E:M.b)}}return v};

function skel2(){const B=TN(0xe6dcc2),CL=TN(0x96303a),IR=TN(0x7f8998),RS=0x9a5c36,LT=TN(0x5c3b26),GD=TN(0xd2a13c);
 const bn=(x,y,z)=>{const n=HN(x*2+1,y,z*3);return n<.1?B.s:n>.93?B.h:B.b},ir=(x,y,z)=>{const n=HN(x>>1,y>>1,z>>1);return n<.2?RS:n<.32?IR.s:n>.86?IR.l:IR.b},
  bone=(v,y0,y1,r)=>LAY(v,y0,y1,PF([[y0,r+.5,r+.5],[y0+1.6,r+.7,r+.7],[y0+3,r-.2,r-.2],[y1-2.6,r-.2,r-.2],[y1-1,r+.7,r+.7],[y1,r+.4,r+.4]],2),bn);
 return FBI({P:{hip:17,lx:3,th:8,sh:30.5,ax:7,ua:7,hy:32.6,hz:.6,cy:31,cz:-3.6},
  legU:v=>bone(v,-8,1,1.5),
  legS:(v,g,k)=>{LAY(v,-1,1,PF([[-1,2,2,.5],[0,2.3,2.3,.6],[1,1.9,1.9,.4]],2),bn);hB(v,-1,-7,0,2,6,2,bn);hB(v,1,-6,-2,1,5,1,B.s);LAY(v,-8,-7,PF([[-8,2.2,2.2],[-7,1.7,1.8]],2.4),bn);
   if(k>0){LAY(v,-9,-3,PF([[-9,2.7,3],[-3,2.9,3]],3),(x,y,z)=>y===-3?LT.l:HN(x,y,z)<.14?LT.d:LT.b);LAY(v,-9,-7,PF([[-9,2.7,4.4,1.3],[-7,2.5,3.4,.8]],3),(x,y,z)=>y===-9?LT.d:LT.b);v.s(1,-8,5,null)}
   else{hB(v,-2,-9,-2,4,2,5,bn);for(const x of[-2,0])hB(v,x,-9,3,1,1,3,B.b);hB(v,1,-9,3,1,1,2,B.b);hB(v,-1,-9,3,1,1,1,B.d)}},
  armU:(v,g,k)=>{bone(v,-7,1,1.3);if(k>0){LAY(v,-3,3,PF([[-3,4.1,4.2],[-1,4,4.1],[2,3,3.2],[3,1.6,1.8]],2.6),(x,y,z)=>y===-3?GD.b:ir(x,y,z),1.6);for(const z of[-3,2])v.s(3,-1,z,IR.h)}else LAY(v,-1,2,PF([[-1,3.1,3.2],[2,2.2,2.2]],2.4),(x,y,z)=>HN(x,y,z)<.2?LT.s:LT.b,1.4)},
  armF:(v,g,k)=>{LAY(v,-1,1,PF([[-1,1.7,1.7],[1,1.7,1.7]],2),bn);hB(v,-2,-6,-1,1,5,2,bn);hB(v,1,-6,-1,1,5,2,B.s);LAY(v,-7,-6,PF([[-7,2.2,1.7],[-6,1.9,1.5]],2.4),bn);if(k<0)LAY(v,-6,-3,PF([[-6,2.7,2.3],[-3,3,2.6]],2.6),(x,y,z)=>y===-3||y===-6?LT.l:LT.b);
   hB(v,-2,-9,-1,4,2,2,bn);for(let y=-9;y<=-7;y++)for(const x of[-2,1])v.s(x,y,1,y===-8?B.s:B.b);for(const x of[-1,0])v.s(x,-9,1,B.b).s(x,-7,1,B.s)},
  body:(v,g)=>{ // таз, позвоночник, рёбра вокруг тёмной груди
   LAY(v,15,19,PF([[15,2.2,1.9],[16,4,2.4],[18,5.3,2.7],[19,5,2.3]],2.3),bn);hB(v,-1,14,-1,2,2,2,B.s);for(const x of[-4,-3,2,3])hBk(v,x,17,B.d);
   for(let y=19;y<=32;y++)y&1?hB(v,-2,y,-3,4,1,3,B.b):hB(v,-1,y,-2,2,1,2,B.s);
   LAY(v,22,30,PF([[22,3.1,2.3,.3],[26,4.2,3,.4],[30,3.8,2.5,.2]],2.4),FDK);
   for(const[y,a,b,q]of[[21,4.1,3.2,2.6],[23,4.9,3.9,1.6],[25,5.4,4.3,0],[27,5.6,4.4,0],[29,5.3,4.1,0]])LAY(v,y,y,()=>[0,.4,a,b,2.5],(x,Y,z)=>z>1&&Math.abs(x+.5)<q?null:z<-2?B.s:bn(x,y,z),1.25);
   hB(v,-1,25,4,2,6,1,(x,y)=>y===25?B.s:B.l);LAY(v,30,31,PF([[30,6.2,2.2],[31,6.4,1.9]],2.6),bn);
   // уголёк в груди: он и держит кости вместе
   g.s(-2,26,3,0xff7a3a).s(1,26,3,0xff7a3a).s(-2,24,3,0xffa04a).s(1,24,3,0xffa04a).s(-3,24,3,0xd84a2a).s(2,24,3,0xd84a2a).s(-2,28,3,0xc83a24).s(1,28,3,0xc83a24);
   // пояс и рваная ткань
   LAY(v,19,20,PF([[19,5.7,3.3],[20,5.4,3.1]],2.6),(x,y)=>y===20?LT.l:LT.b,1.4);hPlq(v,-2,18,4,3,(x,y)=>(x===-2||x===1)&&(y===18||y===20)?GD.s:GD.l,1);
   for(let x=-3;x<=2;x++){const h=6+Math.floor(HN(x,4,2)*4);for(let y=0;y<h;y++){const Z=3+(y>3?1:0);v.s(x,18-y,Z,(x&1)?CL.s:y>h-2?CL.d:CL.b)}}
   for(let x=-3;x<=2;x++){const h=5+Math.floor(HN(x,9,2)*4);for(let y=0;y<h;y++)v.s(x,18-y,-4,(x&1)?CL.d:CL.s)}
   hB(v,4,15,1,2,4,3,(x,y)=>y===18?LT.h:LT.b);v.s(5,16,4,GD.b);
   // шарф
   LAY(v,30,33,PF([[30,5.9,4.6,.4],[31,6.2,4.9,.5],[33,4.7,4.1,.3]],2.5),(x,y,z)=>{const q=(y+Math.floor((x+40)/3))%3;return q===0?CL.s:y===33?CL.l:CL.b},1.9);LCK(v,[[3,31,5],[4,28,5.8],[3.4,24,5.4]],1.3,.8,(t,x,y)=>t>.8?CL.d:(x+y)%3?CL.b:CL.s)},
  cape:v=>{for(let x=-6;x<=5;x++){const e=Math.abs(x+.5),h=17+Math.floor(HN(x,2,7)*6)-(e>4?3:0);for(let y=0;y<h;y++){if(y>11&&HN(x>>1,y>>1,3)<.13)continue;const z=-1-Math.round(y*.12)-(((x+8)%4)<2?0:1);v.s(x,-y,z,y>h-3?CL.d:((x+8)%4)<2?CL.s:y<3?CL.l:CL.b)}}},
  head:(v,g)=>{const cr=(x,y,z,o)=>(Math.abs(x+.5)/(7+o))**2.7+(Math.abs(y+.5-8.6)/(6.1+o))**2.7+(Math.abs(z+.8)/(6.7+o))**2.7<=1;
   for(let x=-8;x<=7;x++)for(let y=2;y<=15;y++)for(let z=-8;z<=6;z++)if(cr(x,y,z,0))v.s(x,y,z,y<4?B.s:bn(x,y,z));
   LAY(v,1,5,PF([[1,4.4,3,2.6],[3,4.8,3.4,2.4],[5,5.6,4,2]],2.8),(x,y,z)=>y===1?B.s:B.b);                       // верхняя челюсть
   LAY(v,-3,-1,PF([[-3,3.2,2.4,2.8],[-2,4.1,3.2,2.2],[-1,4.5,3.8,1.8]],2.8),(x,y,z)=>y===-3?B.d:B.s);hB(v,-5,-1,-1,1,3,2,B.s);hB(v,4,-1,-1,1,3,2,B.s);LAY(v,0,0,()=>[0,2.2,4,3.2,2.8],FDK);
   for(let x=-4;x<=3;x++){hFr(v,x,1,(x&1)?B.h:B.d);hFr(v,x,-1,(x&1)?B.d:B.l)}                                          // зубы
   const pit=(x,y,c)=>{const z=hFr(v,x,y,FDK);if(z!=null){v.s(x,y,z,null).s(x,y,z-1,c||FDK)}return z};
   for(const s of[0,1]){const X=q=>s?q:-q-1;for(const[x,y]of[[1,6],[2,6],[3,6],[4,6],[1,7],[2,7],[3,7],[4,7],[5,7],[1,8],[2,8],[3,8],[4,8],[5,8],[2,9],[3,9],[4,9]])pit(X(x),y);
    let z=16;while(!v.has(X(3),7,z))z--;for(const[x,y,c]of[[2,7,0xff5a34],[3,7,0xff8a4a],[2,8,0xff8a4a],[3,8,0xffd08a]])g.s(X(x),y,z,c);
    for(const[x,y]of[[1,10],[2,10],[3,10],[4,10],[5,9]])hFr(v,X(x),y,B.l,1);for(const x of[4,5])hFr(v,X(x),5,B.l,1)}
   for(const x of[-1,0]){pit(x,4);pit(x,5)}hFr(v,-2,4,B.s);hFr(v,1,4,B.s);
   for(const[x,y]of[[3,14],[3,13],[2,12],[3,11],[4,12]])hFr(v,x,y,B.d);
   // ржавый шлем: справа пробит, один рог сломан
   for(let x=-10;x<=9;x++)for(let y=10;y<=17;y++)for(let z=-10;z<=8;z++){if(cr(x,y,z,.02))continue;const o=y<=11?2.1:1.15;if(!cr(x,y,z,o))continue;if(x>1&&x<6&&z>1&&y<15+(x&1))continue;v.s(x,y,z,y===10?IR.d:y===11?((x+z)%4===0?GD.l:IR.l):ir(x,y,z))}
   for(let z=-8;z<=6;z++)for(let y=18;y>11;y--)if(v.has(-1,y,z)){v.s(-1,y+1,z,IR.s);v.s(0,y+1,z,IR.l);break}
   const HR=(t,x,y,z)=>t>.8?0xf6eedc:t>.5?0xd8c8a4:HN(x,y,z)<.3?0x8a7658:0xa8946e;LCK(v,[[-8,12,-1],[-11,13.4,-1],[-13,17,-.4],[-12.4,21,.6]],2.1,.6,HR);LCK(v,[[7,12,-1],[10,13.2,-1],[11.6,15.4,-.6]],2.1,1.7,HR)},
  extra:(R,s,J,dr)=>{const h=J(R.u.eR,0,-8,.6),a=J(h,0,0,0);h.rotation.x=PI/2;a.rotation.y=PI/2-.7;dr(a,v=>FBL(v,18,4,TN(0xbcc6d2),0xb0744a,{rust:.16}),1,.1);
   const q=J(R.u.eL,2.6,-5,1.4);q.rotation.set(.9,.75,0);dr(q,v=>{const W=TN(0x8a5a34);for(let x=-9;x<=8;x++)for(let y=-9;y<=8;y++){const r=Math.hypot(x+.5,y+.5);if(r>8.4)continue;const z=r<3.2?1:r<6?0:-1;if(r>7){v.s(x,y,z,ir(x,y,3));v.s(x,y,z+1,(x*y)%5===0?IR.h:IR.b)}else{const p=((x+20)%4);v.s(x,y,z,p===0?W.d:HN(x>>1,y>>2,p)<.2?W.s:W.b);v.s(x,y,z-1,W.d)}}
    ELL(v,0,0,1.6,3,3,2.4,(x,y,z)=>z<1?null:(x+y)>1?IR.l:IR.b);for(const[x,y]of[[4,3],[5,2],[5,3],[-5,-3],[-4,-4]])v.s(x,y,1,null)},1,.1)}})}

function goblin2(){const K=TN(0x7db043),LT=TN(0x6e4a2c),LD=TN(0x46301f),CP=TN(0x8a4a2c),RD=TN(0xb83a30),IR=TN(0x8a93a0),GD=TN(0xe0b040),PN=TN(0x5c4a34),BG=TN(0xd8c49a),SK=TN(0xa07c4c);
 const sk=(x,y,z)=>{const n=HN(x,y,z);return n<.05?K.s:n>.96?K.l:K.b};
 return FBI({P:{hip:10,lx:2.8,th:5,sh:20.4,ax:6,ua:5.4,hy:21.4,hz:.8},
  legU:v=>{LAY(v,-5,1,PF([[-5,2.6,2.6],[-2,3,3.1],[1,2.8,3]],2.8),hCl(PN,-6,2));hB(v,-1,-4,2,3,3,1,(x,y)=>x===1&&y===-2?PN.d:RD.s)},
  legS:v=>{LAY(v,-3,0,PF([[-3,1.9,1.9],[0,2.2,2.3]],2.6),(x,y,z)=>y>-2?PN.s:sk(x,y,z));LAY(v,-5,-3,PF([[-5,2.8,3],[-3,2.6,2.8]],3),(x,y)=>y===-3?LD.l:LD.b);
   LAY(v,-5,-4,PF([[-5,2.9,4.8,1.6],[-4,2.6,4,1.2]],2.8),(x,y,z)=>y===-5?LD.d:LD.b);LCK(v,[[0,-3.6,5],[0,-3,7],[0,-1.4,7.8]],1.5,.7,(t)=>t>.8?GD.b:LD.l)},
  armU:(v,g,k)=>{LAY(v,-5,1,PF([[-5,1.7,1.7],[-2,2,2],[1,1.9,1.9]],2.4),sk);LAY(v,-1,2,PF([[-1,3,3.1],[1,2.9,3],[2,1.9,2]],2.6),(x,y,z)=>k>0?(y===-1?GD.b:HN(x>>1,y,z>>1)<.2?IR.s:IR.b):(y===-1?LT.d:LT.b),k>0?0:1.2);if(k>0)v.s(2,1,0,IR.h).s(2,1,-1,IR.h)},
  armF:(v,g,k)=>{LAY(v,-5,0,PF([[-5,1.7,1.7],[-2,2,2],[0,1.7,1.7]],2.4),sk);LAY(v,-5,-2,PF([[-5,2.2,2.2],[-2,2.5,2.5]],2.6),(x,y,z)=>k>0?((y+(x>>1)+20)%3===0?BG.s:BG.b):y===-2||y===-5?LT.l:LT.s);
   LAY(v,-9,-6,PF([[-9,2.2,2.4,.3],[-7.5,2.7,2.9,.3],[-6,2.1,2.2]],3),(x,y,z)=>y===-9?K.s:sk(x,y,z));for(const x of[-2,0,1])hFr(v,x,-8,K.s);hB(v,-4,-8,1,2,2,2,K.b)},
  body:(v,g)=>{LAY(v,9,12,PF([[9,4.7,3.6],[12,4.9,3.8]],3),hCl(PN,8,13));
   LAY(v,12,21,PF([[12,4.6,3.7,.2],[14,5,4.3,.5],[18,5,3.9,.2],[20,4.9,3.4],[21,3.4,2.8]],2.8),(x,y,z,dx)=>z>1&&Math.abs(x+.5)<1.2+(y-12)*.22?(y<15?K.l:sk(x,y,z)):y===12?LT.d:dx>.8&&z>-2?LT.s:LT.b);
   for(let y=13;y<=19;y++){const e=Math.floor(1.7+(y-12)*.22);for(const x of[e,-e-1])hFr(v,x,y,LT.h,1)}                   // край жилета со строчкой
   hFr(v,-1,14,K.d);hB(v,-1,17,4,2,1,1,K.s);
   LAY(v,11,12,PF([[11,5.7,4.7,.2],[12,5.8,4.8,.2]],3),(x,y)=>y===12?LD.l:LD.b);hPlq(v,-2,10,4,4,(x,y)=>(x===-2||x===1)&&(y===10||y===13)?GD.s:y>11?GD.h:GD.l,1);
   for(const[x,w]of[[3,3],[-6,3]])hB(v,x,8,3,w,4,3,(X,y)=>y===11?LT.h:y===10?LT.l:SK.b);v.s(4,10,6,GD.b).s(-5,10,6,GD.b);
   for(let x=-4;x<=3;x++){const h=3+Math.floor(HN(x,3,9)*3);for(let y=0;y<h;y++){v.s(x,10-y,4,y>h-2?RD.d:(x&1)?RD.s:RD.b);v.s(x,10-y,-5,y>h-2?LT.d:(x&1)?LT.s:LT.b)}}
   // мешок с добычей за спиной
   ELL(v,.6,16.6,-7.4,5,5.4,4,(x,y,z)=>{const n=HN(x>>1,y>>1,z>>1);return y<13?SK.s:n<.16?SK.s:n>.9?SK.l:SK.b});LAY(v,21,22,PF([[21,1.9,1.6,-7.2],[22,2.8,2.3,-7.2]],2.2,.6),(x,y)=>y===21?RD.b:SK.l);hB(v,-2,14,-12,4,3,1,(x,y)=>(x+y)&1?CP.b:CP.s);
   g.s(0,23,-8,0xffd45a).s(1,23,-7,0xffe48a).s(2,23,-8,0xffc83a)},
  head:(v,g)=>{const hd=(x,y,z,o)=>{const a=(7.6+o)*(y<4?1-.06*(4-y):1);return(Math.abs(x+.5)/a)**2.9+(Math.abs(y+.5-5.6)/(5.7+o))**2.9+(Math.abs(z+.5)/(6.4+o))**2.9<=1};
   for(let x=-9;x<=8;x++)for(let y=0;y<=12;y++)for(let z=-8;z<=7;z++)if(hd(x,y,z,0))v.s(x,y,z,y<2?K.s:sk(x,y,z));
   const F=(x,y,c,o)=>hFr(v,x,y,c,o),two=(x,y,c,o)=>{F(x,y,c,o);F(-x-1,y,c,o)};
   // широкая ухмылка с клыками
   for(let x=-5;x<=4;x++){const y=Math.abs(x+.5)>3.6?3:2;F(x,y,0x3a1418);F(x,y-1,Math.abs(x+.5)>3.6?K.s:(x&1)?0xf2ead2:0xd8cba6)}F(-5,4,K.d);F(4,4,K.d);two(3,3,0xfaf4e0,1);two(3,2,0xfaf4e0,1);
   // глаза: жёлтые, зрачок щёлкой, злые брови
   for(const[x,y]of[[1,5],[2,5],[3,5],[4,5],[1,6],[2,6],[3,6],[4,6],[5,6],[2,7],[3,7],[4,7],[5,7]])two(x,y,0x2c2a18);
   let z=16;while(!v.has(3,6,z))z--;for(const s of[0,1]){const X=q=>s?q:-q-1;for(const[x,y,c]of[[2,5,0xffc23a],[3,5,0xffb02a],[2,6,0xffe45a],[4,6,0xffe45a],[3,7,0xfff08a],[4,7,0xfff08a],[4,5,0xffb02a]])g.s(X(x),y,z,c);v.s(X(3),6,z,0x1c1014);v.s(X(2),7,z,0x2c2a18)}
   for(const[x,y]of[[0,7],[1,8],[2,8],[3,9],[4,9],[5,9],[6,8]])two(x,y,K.d,1);for(const x of[5,6])two(x,4,hMix(K.b,0xd86a3a,.3));
   LCK(v,[[0,6,6],[0,5.6,8.4],[0,4,10.4],[0,2.6,10.6]],1.6,1.5,(t,x,y,Z)=>t>.7?hMix(K.b,0xd86a3a,.34):t<.2?K.b:K.l);v.s(-1,2,11,K.d).s(0,2,11,K.d);v.s(1,4,11,K.d);
   // уши: длинные, с прорезью и кольцом
   for(const s of[-1,1]){const X=q=>s>0?q:-q-1;for(let i=0;i<=12;i++){const t=i/12,h=t<.25?2+t*7:3.8*(1-t)/.75,cy=5.4+t*4.4;for(let y=Math.round(cy-h*.55);y<=Math.round(cy+h*.5);y++){const e=y===Math.round(cy-h*.55)||y===Math.round(cy+h*.5)||i===12;if(s>0&&i===8&&y>cy)continue;v.s(X(6+i),y,-1-Math.round(t*3),K.b);v.s(X(6+i),y,-Math.round(t*3),e||t>.78?K.l:hMix(K.b,0xd87a5a,.5))}}}
   v.s(11,4,-1,GD.b).s(11,3,-1,GD.l).s(12,3,-1,GD.b);
   // кожаная шапка с полями, лентой и пером
   for(let x=-11;x<=10;x++)for(let y=9;y<=17;y++)for(let Z=-10;Z<=10;Z++){if(y===9||y===10){const q=(Math.abs(x+.5)/10)**2.4+(Math.abs(Z)/9.6)**2.4;if(q<=1&&!hd(x,y,Z,-.9)&&y===(Math.abs(x+.5)>7.6?10:9))v.s(x,y,Z,q>.8?CP.l:CP.s);continue}const r=y<15?0:(y-14)*1.5,q=(Math.abs(x+.5+(y-10)*.12)/(7.9-r-(y-10)*.24))**2.6+(Math.abs(Z+.5+(y-10)*.2)/(6.9-r-(y-10)*.2))**2.6;if(q<=1)v.s(x,y,Z,y===10||y===11?(y===11?RD.l:RD.b):HN(x>>1,y>>1,Z>>1)<.17?CP.s:y>15?CP.l:CP.b)}
   for(let y=12;y<=16;y++)hFr(v,3,y,(y&1)?CP.h:CP.d);hPlq(v,-3,10,3,3,(x,y)=>x===-2&&y===11?0x5a4418:GD.l,1);
   LCK(v,[[7,11,-1],[9.4,14,-2.4],[10,18,-5.4],[8,21,-9]],1.1,.8,(t,x,y)=>t>.82?0xf6e4a0:(x+y)&1?RD.l:RD.b,.8)},
  extra:(R,s,J,dr)=>{const h=J(R.u.eR,0,-7.5,.8),a=J(h,0,0,0);h.rotation.x=PI/2;a.rotation.y=PI/2-.7;dr(a,v=>FBL(v,13,4,TN(0xdce4ec),0xaab4c0,{bend:2.4,rust:.08}),1,.1)}})}

// оболочка меха поверх тела: задний край идёт ровными зубцами. zz число зубцов по кругу, dl их длина
const FFR=(v,z0,z1,q,o,zz,dl,f)=>LAZ(v,z0-dl,z1,z=>{const p=q(z);return[p[0],p[1],p[2]+o,p[3]+o,p[4]]},(x,y,z,X,Y)=>{const p=q(z),a=Math.atan2(x+.5-p[0],y+.5-p[1])/PI,t=Math.abs(((a*zz/2+40.5)%1)*2-1);return z<z0-dl*(1-t)?null:f(x,y,z,X,Y)});
function wolf2(c=0x747080,dk=0x454254,lt=0xc9c2bc,eye=0xffc02e,X={}){const XP=X.pet,F=TN(c),D=TN(dk),L=TN(lt),R=RIG('beast'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s);u.legs4=[];
 // три тона без ряби: спина тёмная, бока основные, брюхо светлое, граница чуть неровная
 const fur=(x,y,z,X,Y)=>{const w=Y+(HN(x>>1,3,z>>1)-.5)*.22;return w>.6?D.b:w>.42?D.l:w<-.5?L.b:w<-.32?L.s:HN(x>>1,y>>1,z>>2)<.14?F.s:F.b},
  pl=(T,n=.12)=>(x,y,z)=>HN(x>>1,y>>1,z>>1)<n?T.s:T.b,
  B=PZ([[-13,16.4,2.6,2.6],[-11,16,4,4],[-8,15.2,4.8,4.9],[-4,15.2,4.3,4.2],[0,15.2,4.7,4.9],[4,15,5.4,5.8],[8,15.8,5,5.6],[11,18,4.2,4.8]]);
 dr(bd,(v,g)=>{LAZ(v,-13,11,B,fur);
  FFR(v,3,11,B,1.15,14,5,(x,y,z,X,Y)=>Y>.5?(z<1?D.s:D.b):Y<-.42?(z<2?L.s:L.b):z<1?F.s:F.l);if(!XP)FFR(v,7,12,B,2,12,4,(x,y,z,X,Y)=>Y>.42?D.b:Y<-.3?L.l:z<5?F.b:F.l);
  // хребет: ровный ряд зубцов
  for(let i=0;i<5;i++){const z=1-i*3,y=Math.round(20.4-i*.3);hB(v,-1,y,z-3,2,1,4,D.s);hB(v,-1,y+1,z-3,2,1,2,D.b)}
  // нагрудник тремя прядями вниз
  for(const[x,w,h]of[[-1,2,5],[-4,3,3],[1,3,3]])for(let j=0;j<h;j++)hB(v,x+(j>h-2&&w>2?(x<0?1:0):0),11-j,8-(j>>1),j>h-2&&w>2?w-1:w,1,3,j>h-2?L.s:L.b);
  X.b&&X.b(v,g)},1,.07);
 const h=u.hd=J(bd,0,21.4,10.4);
 dr(h,(v,g)=>{const H=PZ([[-3,-1.6,4,4.6],[0,.6,5.4,5.2],[3,1.4,5.6,5],[5,1.2,5.2,4.5],[7,.6,4,3.4]],2.9);LAZ(v,-3,7,H,fur);
  FFR(v,1,4,H,1.2,12,4,(x,y,z,X,Y)=>Y>.5?D.b:Y<-.1?(z<0?L.s:L.b):z<0?F.b:F.l);
  // морда: короткая, светлая снизу, линия рта и два клыка
  LAZ(v,6,12,PZ([[6,-.4,3.4,2.9],[9,-.7,2.8,2.4],[12,-.8,2.3,1.9]],3),(x,y,z,X,Y)=>Y>.35?F.b:Y>-.25?F.l:L.b);LAZ(v,5,10,PZ([[5,-3.3,2.7,1.1],[10,-3.1,1.9,.9]],3),(x,y,z)=>L.s);
  for(let z=7;z<=12;z++)for(const k of[0,1])for(let x=5;x>1;x--)if(v.has(k?x:-x-1,-2,z)){v.s(k?x:-x-1,-2,z,0x33181f);break}for(const x of[-2,-1,0,1])hFr(v,x,-2,0x33181f);
  if(XP){hB(v,-1,-3,11,2,1,3,0xe07a86);hB(v,-1,-6,13,2,3,1,0xf09aa2)}else for(const x of[-3,2])v.s(x,-2,11,0xfbf5e4).s(x,-3,11,0xefe6cc);
  hB(v,-2,0,12,4,2,2,0x1c1822);hB(v,-1,1,13,2,1,1,0x4a4658);v.s(-2,0,13,0x0e0b12).s(1,0,13,0x0e0b12);
  // глаза под тёмными бровями
  for(const k of[0,1]){const X=q=>k?q:-q-1;if(XP)for(let x=1;x<6;x++)for(let y=2;y<7;y++)hFr(v,X(x),y,y>5?F.b:F.l);else for(const[x,y]of[[1,3],[2,3],[3,3],[4,3],[1,4],[2,4],[3,4],[4,4],[5,4],[3,5],[4,5],[5,5]])hFr(v,X(x),y,0x1b1520);
   for(const[x,y,q]of XP?[[2,3,0x5a341e],[3,3,0x5a341e],[2,4,0x1c100c],[3,4,0x1c100c],[2,5,0xffffff],[3,5,0x1c100c]]:[[2,3,sd(eye,.86)],[3,3,eye],[2,4,eye],[3,4,hMix(eye,0xffffff,.6)],[4,4,eye]]){let z=16;while(!v.has(X(x),y,z))z--;(XP?v:g).s(X(x),y,z,q)}
   if(!XP)for(const[x,y]of[[1,5],[2,5],[3,6],[4,6],[5,6],[1,4]])hFr(v,X(x),y,D.s,1);
   // уши: широкий треугольник, внутри розовое
   if(XP){for(let j=0;j<8;j++){const w=[3,4,4,4,4,4,3,2][j];hB(v,k?4:-5,6,-2,1,1,3,D.b);for(let i=0;i<w;i++)for(let q=0;q<2;q++)v.s(X(5+q),6-j,-3+i,q?D.b:i===0||j>6?D.s:D.l)}}else for(let j=0;j<7;j++){const w=[5,5,4,4,3,2,1][j],x0=[1,1,2,2,3,3,4][j];for(let i=0;i<w;i++){v.s(X(x0+i),5+j,0,i>0&&i<w-1&&j<5?hMix(lt,0xd0827c,.62):D.b);v.s(X(x0+i),5+j,-1,D.s);if(j<3)v.s(X(x0+i),5+j,-2,D.s)}}}
  hB(v,-1,6,0,2,1,4,D.b);X.h&&X.h(v,g)},1,.07);
 // лапы: передние прямые, задние с изломом
 const paw=(v,y,z)=>{LAY(v,y,y+1,q=>[0,z+.9,2.7,3.3-(q-y)*.5,3],(x,Y,Z)=>Y===y?D.b:F.l);for(const x of[-1,0])v.s(x,y+1,Math.floor(z+3.4),null);for(const x of[-2,1])v.s(x,y,Math.floor(z+4.2),0x2a2630)},
  fl=v=>{LAY(v,-5,2,PF([[-5,2.2,2.3],[-1,2.9,3.4],[2,2.3,2.9]],2.6),pl(F));LAY(v,-12,-5,PF([[-12,1.8,1.9],[-8,1.8,1.9],[-5,2.1,2.2]],2.8),(x,y,z)=>y<-9?D.l:y===-9&&(x&1)?D.l:F.b);for(let j=0;j<4;j++)hB(v,-1,-5-j,-3+(j>>1),2,1,2,j>2?L.s:L.b);paw(v,-13,0)},
  bl=v=>{LAY(v,-5,3,q=>[0,.4+q*.1,3-(q<-3?.5:0),4.3-(q<-1?(-1-q)*.42:0),2.5],pl(F));LAY(v,-8,-5,q=>[0,-1.4+(q+5)*.5,2.1,2.3,2.6],F.b);LAY(v,-12,-8,q=>[0,-2.6+(-8-q)*.5,1.8,1.9,2.8],(x,y)=>y<-9?D.l:F.b);paw(v,-13,-.4)};
 for(const[x,z]of[[3.7,6.4],[-3.7,6.4],[3.3,-8.4],[-3.3,-8.4]]){const l=J(bd,x,13,z);dr(l,(v,g)=>{(z>0?fl:bl)(v);X.l&&X.l(v,g)},x<0?-1:1,.07);u.legs4.push(l)}
 const t=u.tail=J(bd,0,17.4,-12.4),TL=PZ([[-16,3.4,1,1],[-13,2,2.4,2.4],[-9,.2,3.3,3.3],[-5,-.6,2.7,2.7],[-1,0,1.7,1.8],[2,0,1.5,1.6]],2.4);
 dr(t,(v,g)=>{LAZ(v,-16,2,TL,(x,y,z,X,Y)=>z<-12+((x&1)?1:0)?L.b:Y>.3?D.b:Y<-.4?F.l:F.b);FFR(v,-7,-4,TL,.9,10,3,(x,y,z,X,Y)=>Y>.2?D.b:F.b);X.t&&X.t(v,g)},1,.07);t.rotation.x=.55;u.fire=X.fire||0;return R.g}
// пёс-питомец: та же порода, висячие уши, тёплые глаза, ошейник с жетоном
function hdog(){const C=TN(0xc03a3a),G=TN(0xe0b040);return wolf2(0xb39874,0x7e6248,0xefe4d0,0,{pet:1,b:v=>{LAZ(v,9,10,()=>[0,17,6.7,7.2,2.6],(x,y,z,X,Y)=>Y>.5?C.l:Y<-.5?C.s:C.b);hB(v,-2,8,11,4,3,1,G.b);hB(v,-2,10,11,4,1,1,G.h)}})}
