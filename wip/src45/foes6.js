// Лесная оса: пушистый ворот, большие глаза, полосатое брюшко с жалом, четыре прозрачных крыла
function wasp2(){const R=RIG('fly'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),Y=TN(0xf6be34),K=TN(0x33251e),F=TN(0xb87a30),O=TN(0xe88a2a);
 dr(bd,(v,g)=>{LAZ(v,-20,-3,PZ([[-20,2,1,1],[-17,2.6,3.2,3],[-12,4.4,5.2,5],[-7,5.6,5,4.8],[-3,6.6,2.6,2.6]],2.3),(x,y,z,X,Yy)=>{const t=((z+Math.round(Math.abs(x+.5)*.3)+40)%5);return t<2?K.b:Yy>.5?Y.l:Yy<-.45?O.b:Y.b});
  LCK(v,[[0,2.4,-19],[0,.6,-21.4],[0,-1.8,-22.6]],1,.6,(t)=>t>.5?0xfff4dc:K.b);
  // грудка с мехом и голова
  ELL(v,0,7,0,5,4.8,4.8,(x,y,z)=>HN(x>>1,y>>1,z>>1)<.2?F.s:y>9?F.l:F.b);for(const[a,b]of[[.3,8],[1,9],[2.1,9],[2.8,8],[-.4,6],[3.5,6],[1.57,10]])LCK(v,[[Math.cos(a)*4,7+Math.sin(a)*3.6,1],[Math.cos(a)*5.6,7+Math.sin(a)*5,-1.4]],1.3,.7,F.h);
  ELL(v,0,6.8,7,5.2,4.8,4.2,(x,y,z)=>y>8&&Math.abs(x+.5)<2?K.l:y<4?O.s:Y.b);
  for(const k of[-1,1])ELL(g,4*k,7.6,7.8,2.7,3.4,3,(x,y,z)=>((x+y+z)&1)?0xe0402a:y>8?0xff8a5a:0xf0583a);for(const k of[0,1]){const X=q=>k?q:-q-1;g.s(X(4),9,10,0xffe0c8).s(X(4),10,10,0xffc8a8);LCK(v,[[X(1)+.5,10,9],[X(2)+.5,13,11],[X(4)+.5,14,14]],.8,.7,(t)=>t>.8?O.l:K.b);hB(v,X(1),2,10,1,2,2,K.b).s(X(0),2,12,K.l)}TWO(v,[[1,5,K.b],[0,4,K.b],[1,4,K.b]]);
  // злые брови над глазами
  for(const k of[-1,1])LCK(v,[[1.6*k,9.4,11],[4*k,11.4,10.4],[6*k,12,8]],.9,.8,K.b);
  // лапки поджаты
  for(const k of[-1,1])for(const[z,q]of[[3,2.4],[0,.4],[-3,-2.4]])LCK(v,[[3*k,4,z],[6*k,2.6,z+q*.4],[5.6*k,-.6,z+q],[4.4*k,-3.6,z+q*1.3]],.95,.65,(t)=>t>.42&&t<.58?Y.b:t>.86?K.d:K.b)});
 const wm=VM({transparent:true,opacity:.62,roughness:.25}),wing=v=>{const W=(n,x0,x1,z0,wd,c)=>{for(let x=x0;x<=x1;x++){const t=(x-x0)/(x1-x0),w=wd*Math.pow(Math.sin(Math.min(1,.1+t*.95)*PI*.86),.7);for(let z=0;z<w;z++){const e=z===0||z>w-1.4||x>=x1-1,r=(z+Math.round(t*4))%4===0;v.s(x,n,Math.round(z0-t*c-z),e?0x6a8aa0:r?0xa8cfe4:0xe2f4ff)}}};W(0,0,19,2,7.4,4);W(-1,0,12,-5,5.4,4.4)};
 for(const k of[1,-1]){const a=J(bd,k*2.6,11,.6),v=VB();wing(v);R.m(a,k>0?v:mirX(v),s,wm);u[k>0?'wL':'wR']=a}u.fast=1;return R.g}

// Колючник: круглый кактус с рёбрами, иглами рядами, цветком и парой отростков
function thorn2(){const R=RIG('hop'),s=HZ,{bd}=R,dr=FPT(R,s),C=TN(0x55a84e),D=TN(0x2f7038),N=TN(0xfaf0c8),P=TN(0xf0649e),Y=0xffe27a;
 dr(bd,(v,g)=>{const RR=(a,y)=>(10.6*Math.pow(Math.max(0,1-Math.pow(Math.abs(y-9.6)/10.6,2.2)),.47))*(1+.07*Math.cos(a*9));
  for(let y=0;y<=19;y++)for(let x=-13;x<13;x++)for(let z=-13;z<13;z++){const a=Math.atan2(z+.5,x+.5),r=Math.hypot(x+.5,z+.5),q=RR(a,y);if(r>q)continue;const c=Math.cos(a*9);v.s(x,y,z,y<2?D.s:c<-.35?D.b:c>.55?(y>14?C.h:C.l):HN(x>>1,y>>1,z>>1)<.1?C.s:C.b)}
  // иглы сидят на гребнях рёбер
  for(let i=0;i<9;i++)for(const y of[4,8,12,16]){const a=i*PI*2/9,yy=y+(i&1?1.5:0),r=RR(a,yy);if(Math.sin(a)>.55&&yy>3&&yy<14.5&&Math.abs(Math.cos(a))<.8)continue;const c=Math.cos(a),q=Math.sin(a);LCK(v,[[c*(r-1),yy,q*(r-1)],[c*(r+1.8),yy+.6,q*(r+1.8)],[c*(r+4),yy+1.6,q*(r+4)]],.95,.6,(t)=>t>.72?0xe0705a:t>.3?N.l:N.b)}
  // отростки-руки
  for(const[k,y,h]of[[-1,8,8],[1,6,6]]){LCK(v,[[9*k,y,0],[14*k,y-.4,.4],[16*k,y+h*.4,.6],[15.4*k,y+h,.4]],2.1,1.9,(t,x,Y0,z)=>((x+z+40)%3)===0?D.l:t>.8?C.l:C.b);for(const[a,b]of[[18*k,y+1.6],[17.6*k,y+h-1.4],[15.4*k,y+h+2.4]])LCK(v,[[a-1.4*k,b,.6],[a+.6*k,b+.8,.6]],.8,.6,N.l)}
  // цветок: шесть лепестков в два ряда
  for(let i=0;i<6;i++){const a=i*PI/3+.3;LCK(v,[[Math.cos(a)*1.4,19,Math.sin(a)*1.4],[Math.cos(a)*4.6,20.6,Math.sin(a)*4.6],[Math.cos(a)*7,20,Math.sin(a)*7]],1.7,1.3,(t)=>t>.75?P.h:t>.4?P.l:P.b)}for(let i=0;i<6;i++){const a=i*PI/3+.82;LCK(v,[[Math.cos(a),20,Math.sin(a)],[Math.cos(a)*3.4,22.6,Math.sin(a)*3.4]],1.4,1,(t)=>t>.6?P.h:P.l)}ELL(g,0,21.4,0,2.3,1.9,2.3,(x,y)=>y>21?0xfff6c0:Y);
  // лицо
  const E=0x1c3018,F=(x,y,c,o)=>hFr(v,x,y,c,o);TWO(v,[[2,7,E],[3,7,E],[4,7,E],[1,8,E],[2,8,E],[3,8,E],[4,8,E],[5,8,E],[1,9,E],[2,9,E],[3,9,E],[4,9,E],[5,9,E],[6,9,E],[1,10,E],[2,10,E],[3,10,E],[4,10,E],[5,10,E],[6,10,E],[3,11,E],[4,11,E],[5,11,E],[6,11,E]]);GEY(v,g,[[2,8,0xffa82a],[3,8,0xffc83a],[4,8,0xffa82a],[2,9,0xffd24a],[3,9,0xfff8b8],[4,9,0xffe67a],[5,9,0xffc83a],[2,10,0xffd24a],[3,10,0xfff8b8],[4,10,0xffe67a],[5,10,0xffc83a],[4,11,0xffc83a],[5,11,0xffb03a]]);
  TWO(v,[[0,10,D.d],[1,11,D.d],[2,11,D.d],[3,12,D.d],[4,12,D.d],[5,12,D.d],[6,13,D.d]],1);
  for(let x=-5;x<=4;x++){const e=Math.abs(x+.5)>3.6?1:0;F(x,5+e,E);if(!e){F(x,4,x&1?E:0xb0484a);if((x&1)===0)F(x,5,0xfaf4dc)}}for(const x of[-3,2])F(x,4,0xfaf4dc);
  // корешки
  for(const[a,l]of[[.6,4],[2.5,4.4],[3.9,4],[5.4,4.4],[1.57,3.4]])LCK(v,[[Math.cos(a)*8,1,Math.sin(a)*8],[Math.cos(a)*(8+l*.7),.6,Math.sin(a)*(8+l*.7)],[Math.cos(a)*(8+l),.2,Math.sin(a)*(8+l)]],1.7,.8,(t)=>t>.6?0x7a5a38:0x8f6c44)},1,.1);return R.g}

// Кристальный страж: каменные глыбы, из швов светит кристалл, на плечах и кулаках друзы
function crysg2(){const C=TN(0x7088b4),D=TN(0x3e5078),IC=TN(0x7adcff),GL=0x8af0ff,rk=(x,y,z)=>{const n=HN(x>>2,y>>1,z>>2),m=HN(x,y,z);return m<.05?D.l:n<.2?C.s:n>.82?C.l:C.b},bl=(v,x,y,z,w,h,d,r=1,f=rk)=>RBX(v,x,y,z,w,h,d,f,r),cr=(v,x,y,z,a,b,c,L,r)=>CRY(v,x,y,z,a,b,c,L,r,(q,t)=>t>.82?0xf4feff:hMix(0x3a9ad8,0xc8f6ff,Math.max(0,Math.min(1,(q-.55)*1.3))));
 return FBI({s:1/20,P:{hip:12,lx:4.9,th:5,sh:27.6,ax:11.8,ua:9,hy:28.4,hz:1.2},
  legU:v=>{bl(v,-4,-5,-4,8,7,8,2)},
  legS:v=>{bl(v,-4,-4,-4,8,5,8,1,(x,y,z)=>y===-4?D.b:rk(x,y,z));bl(v,-5,-7,-5,10,4,12,1,(x,y,z)=>y===-7?D.s:y===-4?C.l:rk(x,y,z));hB(v,-5,-5,-5,10,1,12,(x,y,z)=>v.has(x,y,z)?D.b:null);cr(v,3.4,-2,3,.5,.8,.5,6,1.5)},
  armU:v=>{bl(v,-4,-8,-4,8,8,8,2);bl(v,-5,-2,-5,10,7,10,2,(x,y,z)=>y===-2?D.b:rk(x,y,z));cr(v,2,3,-1,.5,1,-.3,10,2.3);cr(v,4,1,2,.9,.8,.3,7,1.7);cr(v,-1,4,-3,-.1,1,-.6,7,1.7)},
  armF:(v,g)=>{bl(v,-4,-4,-4,8,5,8,1);bl(v,-6,-14,-6,12,10,12,2,(x,y,z)=>y===-14||y===-5?D.l:y===-9?D.b:rk(x,y,z));for(const x of[-4,-1,2])hB(v,x,-14,5,2,3,1,D.b);cr(v,5,-7,1,1,.35,.2,7,2);cr(v,5,-10,-2,1,-.1,-.4,6,1.6);for(let i=0;i<7;i++)g.s(-2+(i>>1),-13+i,6,i&1?GL:0xd8fbff);CRK(v,g,PLT(SPH(9,4),0,-9.5,0,6,5,6),.05,(x,y)=>y>-14&&y<-5,0xd8fbff,0x5ad4f8)},
  body:(v,g)=>{bl(v,-6,9,-5,12,5,10,1,(x,y,z)=>y===9||y===13?D.b:rk(x,y,z));bl(v,-7,13,-5,14,6,11,2);bl(v,-10,18,-7,20,11,14,3);bl(v,-6,28,-5,12,3,10,1,(x,y,z)=>y===28?D.b:C.l);
   for(const x of[-9,1])bl(v,x,19,6,8,8,2,1,(X,y,z)=>y===19?D.l:rk(X,y,z));bl(v,-5,14,5,4,4,1,0);bl(v,1,14,5,4,4,1,0);
   // сердце-кристалл в груди и жар в швах
   for(let x=-4;x<=3;x++)for(let y=17;y<=27;y++){const q=Math.abs(x+.5)/3.4+Math.abs(y-22)/5.4;if(q>1.25)continue;let z=16;while(z>0&&!v.has(x,y,z))z--;for(let i=z;i>6;i--)v.s(x,y,i,null);if(q>1)v.s(x,y,8,D.d);else g.s(x,y,q<.35?9:8,q<.2?0xffffff:x<0?(y>21?0xc8f8ff:0x8aeaff):(y>21?0x9af2ff:0x5ac8f4))}
   CRK(v,g,PLT(SPH(16,7),0,20,0,10,9,7),.055,(x,y,z)=>y>13&&y<28&&!(z>5&&Math.abs(x)<6),0xd8fbff,0x5ad4f8);
   for(const q of[[-6,27,-6,-.4,1,-.5,13,2.8],[-1,28,-7,0,1,-.7,15,3.2],[5,27,-6,.4,1,-.6,12,2.7],[-4,22,-7,-.4,.6,-1,9,2.2],[4,21,-7,.4,.5,-1,8,2.1],[1,17,-6,.1,.4,-1,7,1.9]])cr(v,...q)},
  head:(v,g)=>{bl(v,-5,0,-5,10,9,10,2);bl(v,-6,7,-5,12,2,11,1,(x,y,z)=>y===8?C.l:D.l);bl(v,-4,-2,-2,8,3,7,1,(x,y,z)=>D.b);hB(v,-5,3,4,10,3,1,D.d);
   for(let x=-4;x<=3;x++){const k=Math.abs(x+.5);if(k<.9)continue;g.s(x,4,5,k<1.6||k>3?0x5ad0f4:0xe8fdff);if(k>1.6)g.s(x,5,5,k>3?0x8af0ff:0xc8f8ff)}hB(v,-1,1,5,2,5,1,C.l);hB(v,-4,6,5,3,1,1,C.s);hB(v,1,6,5,3,1,1,C.s);
   cr(v,-3,8,-1,-.4,1,-.2,7,1.7);cr(v,0,8,-2,.05,1,-.3,10,2.1);cr(v,3,8,-1,.45,1,-.15,6,1.6)},
  extra:R=>{R.u.el=[-.3,-.3]}})}

// Кристальный краулер: краб с друзой на панцире, клешни с зубцами, глаза на стебельках
function crawler2(){const R=RIG('bug'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),C=TN(0x3f93c0),D=TN(0x28527c),L=TN(0xb8e8f8),cr=(v,x,y,z,a,b,c,L2,r)=>CRY(v,x,y,z,a,b,c,L2,r,(q,t)=>t>.84?0xffffff:hMix(0x4ab4f0,0xdffcff,Math.max(0,Math.min(1,(q-.55)*1.3))));
 dr(bd,(v,g)=>{ELL(v,0,7,-1,11.4,5.8,9.6,(x,y,z,q)=>y<5?(y<3?D.d:D.b):y===5?L.s:HN(x>>1,y>>1,z>>1)<.14?C.s:y>10?C.l:C.b);
  // край панциря зубцами, бляшки
  for(let i=0;i<13;i++){const a=i/12*PI*1.5-PI*.25+PI,x=Math.cos(a)*11.2,z=-1+Math.sin(a)*9.4;LCK(v,[[x*.94,6.4,z*.94],[x*1.14,7,z*1.14]],1.3,.7,(t)=>t>.6?L.b:C.l)}for(const[x,z]of[[-6,3],[5,3],[-8,-2],[7,-2]]){let y=16;while(y>4&&!v.has(x,y,z))y--;hB(v,x-1,y+1,z-1,2,1,2,L.b)}
  for(const q of[[0,10,-3,0,1,-.12,14,3],[-4,10,-4,-.5,1,-.2,10,2.3],[4,10,-3.4,.55,1,-.1,9,2.2],[-2,10,1,-.25,1,.3,7,1.8],[3,9.6,2,.35,1,.35,6,1.6],[-6.4,9,-1,-.9,.9,.1,6,1.6],[6.4,9,-6,.8,.9,-.5,6,1.6],[-1,10,-8,-.1,1,-.8,8,1.9]])cr(v,...q);for(const q of[...v.m.values()])if(q[1]>15&&q[3]===0xffffff)g.s(q[0],q[1],q[2],0xf0feff);
  // мордочка
  for(let x=-4;x<=3;x++){hFr(v,x,5,D.d);if(Math.abs(x+.5)<3)hFr(v,x,4,x&1?0xdff6ff:D.d)}for(const k of[-1,1]){LCK(v,[[3.2*k,8.6,7],[3.8*k,11,8.6],[4*k,13,9]],1.1,1,C.l);ELL(v,4*k,14,9,2.2,2.2,2.2,D.b);for(const[x,y]of[[0,0],[-1,0],[0,-1],[-1,-1]])g.s(4*k+x,14+y,11,y?0x5adcff:0xe8fdff);LCK(v,[[1.6*k,4,9],[2.6*k,2.6,11]],.9,.7,L.s)}},1,.1);
 const claw=v=>{LCK(v,[[0,0,0],[3,.4,3.6],[2.4,1,7]],2.2,2,(t)=>t<.2?D.b:C.s);LAZ(v,6,13,PZ([[6,1,2.4,2.4],[9,1.4,4.2,4],[13,1,3.6,3.2]],2.4),(x,y,z,X,Y)=>Y>.4?C.l:Y<-.4?D.l:C.b);LCK(v,[[2.4,1.6,12],[4,2,16],[1.8,2,20]],2,.8,(t)=>t>.74?0xf4feff:t>.4?L.b:C.l);LCK(v,[[-2,0,12],[-3.4,.2,15.4],[-.8,.6,18.6]],1.6,.8,(t)=>t>.74?0xf4feff:t>.4?L.s:C.b);for(const z of[13,15])v.s(1,1,z,0xf4feff);cr(v,1,4,9,.2,1,-.2,5,1.4)};
 for(const k of[1,-1]){const a=J(bd,k*8,6,6.4);dr(a,claw,k,.1);a.rotation.y=k*.25;u[k>0?'aL':'aR']=a}
 const l=hEdge(LCK(VB(),[[0,0,0],[4.4,3,0],[7.4,2.4,0],[10.4,-6.2,0]],1.8,.8,(t,x,y)=>t>.88?0xe8fbff:t>.45&&t<.6?L.s:t>.6?D.l:C.s),.13);BUGL(R,3,8.6,6,2.6,4.2,.45,l,s);return R.g}

// Призма: гранёный самоцвет с огнём внутри, вокруг кружат осколки
function prism2(){const mo={transparent:true,opacity:.8,roughness:.12},R=RIG('float',mo),s=HZ,{bd,u}=R,dr=FPT(R,s),O=VM({roughness:.25}),GD=TN(0xe8c060);
 // сначала то, что внутри: сердце света
 dr(bd,(v,g)=>ELL(g,0,0,0,3.4,6.4,3.4,(x,y,z,q)=>q<.3?0xffffff:0x9af2ff));
 // грань определяет сектор: у каждой свой тон и своя нормаль, поэтому камень блестит плоскостями
 const HX=6,face=(x,z)=>((Math.floor((Math.atan2(z,x)+PI)/(PI*2/HX))%HX)+HX)%HX,v=VB(),ap=9.2,H=[17,14];
 for(let y=-17;y<=16;y++){const t=Math.abs(y+.5)/(y<0?H[0]:H[1]+2.4),r=ap*Math.min(1,(1-t)*1.32);if(r<=.3)continue;for(let x=-11;x<11;x++)for(let z=-11;z<11;z++){const f=face(x+.5,z+.5),a=(f+.5)*(PI*2/HX)-PI,d=(x+.5)*Math.cos(a)+(z+.5)*Math.sin(a);if(d>r*.87)continue;const q=[1.1,.82,.98,.7,.9,1.2][f];v.s(x,y,z,hMix(hMix(0x2f86cc,0xc4f6ff,Math.max(0,Math.min(1,(q-.6)*1.5))),0xffffff,y>9?.3:y>5?.12:0))}}
 const G=vgeo(v,s,.01,1),n=G.attributes.normal.array,p=G.attributes.position.array;for(let i=0;i<n.length;i+=3){const x=p[i]/s,y=p[i+1]/s,z=p[i+2]/s,a=(face(x-n[i]*.5,z-n[i+2]*.5)+.5)*(PI*2/HX)-PI,up=y>5?.75:y<-4?-.7:0;let X=Math.cos(a)+n[i]*.25,Y=up+n[i+1]*.25,Z=Math.sin(a)+n[i+2]*.25;const l=Math.hypot(X,Y,Z)||1;n[i]=X/l;n[i+1]=Y/l;n[i+2]=Z/l}
 const m=new THREE.Mesh(G,R.mat);m.castShadow=m.receiveShadow=true;bd.add(m);
 // золотой обод и злые глаза
 const o=VB(),g=VB();for(let x=-12;x<12;x++)for(let z=-12;z<12;z++)for(const y of[-4,-5]){const f=face(x+.5,z+.5),a=(f+.5)*(PI*2/HX)-PI,d=(x+.5)*Math.cos(a)+(z+.5)*Math.sin(a);if(d>8.9||d<7.6)continue;o.s(x,y,z,y===-4?GD.l:GD.b)}for(let i=0;i<HX;i++){const a=(i+.5)*(PI*2/HX)-PI,x=Math.round(Math.cos(a)*8.6-.5),z=Math.round(Math.sin(a)*8.6-.5);hB(o,x-1,-6,z-1,3,4,3,(X,y)=>y===-3?GD.h:y===-6?GD.s:GD.b)}
 const fr=(x,y)=>{let z=14;while(z>-3&&!v.has(x,y,z))z--;return z};for(const k of[0,1]){const X=q=>k?q:-q-1;for(const[x,y,c]of[[1,1,0x9af4ff],[2,1,0xffffff],[3,2,0xffffff],[2,2,0xffffff],[4,3,0xe0fcff],[3,3,0xe0fcff],[4,2,0x9af4ff],[5,3,0x9af4ff]])g.s(X(x),y,fr(X(x),y)+1,c);for(const[x,y]of[[1,2],[1,3],[2,3],[2,4],[3,4],[4,4],[5,4],[1,0],[2,0],[3,1],[4,1],[5,2],[0,1]])o.s(X(x),y,fr(X(x),y)+1,0x1c4a78)}
 const put=(w,mt)=>{const q=new THREE.Mesh(vgeo(w,s,.02),mt);if(mt!==MGL)q.castShadow=q.receiveShadow=true;bd.add(q)};put(hEdge(o),O);put(g,MGL);
 // осколки кружат на своём суставе
 u.sp=R.j(bd,0,0,0);const w=VB(),h=VB();for(const[a,y,L,r]of[[0,0,11,2.3],[1.7,5,8,1.8],[3.1,-3,10,2.1],[4.7,3,9,1.9]]){const x=Math.cos(a)*15.4,z=Math.sin(a)*15.4;CRY(w,x,y,z,Math.cos(a)*.15,1,Math.sin(a)*.15,L*.62,r,(q,t)=>t>.8?0xffffff:hMix(0x4ab4f0,0xdffcff,Math.max(0,Math.min(1,(q-.55)*1.3))));CRY(w,x,y,z,Math.cos(a)*-.1,-1,Math.sin(a)*-.1,L*.45,r,(q)=>hMix(0x3a9ad8,0xb8f0ff,Math.max(0,Math.min(1,(q-.55)*1.3))))}
 const q=new THREE.Mesh(vgeo(w,s,.02,1),O);q.castShadow=q.receiveShadow=true;u.sp.add(q);for(const[a,y]of[[.85,2],[2.4,-2],[3.9,5],[5.5,-1]]){const x=Math.round(Math.cos(a)*14),z=Math.round(Math.sin(a)*14);hB(h,x,y,z,2,2,2,0x9af4ff)}u.sp.add(new THREE.Mesh(vgeo(h,s,0),MGL));u.fy=1.2;return R.g}
