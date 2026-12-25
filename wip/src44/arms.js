// ===== Оружие v44: один масштаб с героем, без гарды и крестовин. Кайма золотая, камни и руны цвета редкости =====
const hWD=TN(0x7a4e2c),hLTH=TN(0x4e3020),hWHT=TN(0xf0e6cc),HWHT=0xf6fbff;
const hGrip=(v,y0,y1,T)=>{T=T||hLTH;for(let y=y0;y<=y1;y++)for(let x=-1;x<=0;x++)for(let z=-1;z<=0;z++)v.s(x,y,z,((x+y+z)%3+3)%3?T.b:T.h)};
const hPom=(v,y,T,r)=>{if((r||1.7)<1.55)return LCK(v,[[0,y,0],[0,y-1.2,0]],r,r*.76,T.b);const t=Math.floor(y)+1;hB(v,-2,t-2,-2,4,3,4,(x,q)=>q===t?T.l:q===t-1?T.b:T.s);hB(v,-1,t-3,-1,2,1,2,T.s)};
const hRng=(v,y0,y1,r,T)=>LAY(v,y0,y1,()=>[0,0,r,r,2.2],(x,y)=>y===y1?T.h:y===y0?T.s:T.b);
// светящееся: у каждого кубика своя яркость, цвет не выгорает в белое. Свой цвет кубика важнее общего
function hGlow(par,g,c,u){if(!g.m.size)return null;for(const q of g.m.values()){const b=q[3]||c,n=HN(q[0],q[1],q[2]),top=!g.has(q[0],q[1]+1,q[2]),big=g.has(q[0],q[1]-1,q[2])&&g.has(q[0],q[1]-2,q[2]);q[3]=top||n>.8?hMix(b,0xffffff,big?.5:.16):n<.3?sd(b,.84):hMix(b,0xffffff,.12)}
 const mt=new THREE.MeshBasicMaterial({vertexColors:true}),m=new THREE.Mesh(vgeo(g,HZ,.02),mt),p=u.orb;par.add(m);u.orb={set emissiveIntensity(v){mt.color.setScalar(.8+.11*v);if(p)p.emissiveIntensity=v}};return m}
// древко: дерево с жилкой, может чуть гулять
const hRod=(v,y0,y1,T,w)=>{for(let y=y0;y<=y1;y++){const x=w?Math.round(Math.sin(y*w[0])*w[1])-1:-1;for(let i=0;i<2;i++)for(let z=-1;z<=0;z++)v.s(x+i,y,z,HN(x+i,y>>1,z)<.25?T.s:i&&!z?T.l:T.b)}};
// кристалл: гранёное веретено от точки p в сторону d
const hShard=(g,p,d,l,r,c)=>{const m=Math.hypot(d[0],d[1],d[2]);for(let i=0;i<=l*1.5;i++){const t=i/(l*1.5),w=r*(t<.35?.62+t*1.08:(1-t)/.65),X=p[0]+d[0]/m*l*t,Y=p[1]+d[1]/m*l*t,Z=p[2]+d[2]/m*l*t,q=Math.ceil(w)+1;for(let x=Math.floor(X-q);x<=X+q;x++)for(let z=Math.floor(Z-q);z<=Z+q;z++)if(Math.abs(x+.5-X)+Math.abs(z+.5-Z)<=w+.35)g.s(x,Math.floor(Y),z,c||0)}};
// листик: две строчки кубиков наискось, к кончику одна. ax: в какую сторону он широкий (0 вбок, 1 вверх, 2 вглубь)
const hLeaf=(v,x,y,z,dx,dy,dz,c,ax)=>{const T=TN(c||0x5f9a3c),n=Math.max(4,Math.round(Math.hypot(dx,dy,dz)*1.7));if(ax==null)ax=Math.abs(dx)>Math.abs(dy)?1:0;
 for(let i=0;i<=n;i++){const t=i/n,X=Math.floor(x+dx*t),Y=Math.floor(y+dy*t+Math.sin(t*PI)*.6),Z=Math.floor(z+dz*t);v.s(X,Y,Z,t>.7?T.l:t<.2?T.s:T.b);if(t>.12&&t<.8)v.s(X+(ax===0),Y+(ax===1),Z+(ax===2),t>.5?T.h:T.l)}};
// щиты: круглый у воина, каплей у паладина. Камень в середине показывает редкость щита
function hShield(kind,OR){const q=VB(),GD=TN(OR?0xe0a83a:0xb98a48),ST=TN(0xb8c2ce),gm=OR?RTRIM[OR]:kind?0x5ab0ff:0xc8402e,put=(x,y,z,c)=>{q.s(x,y,z,c);if(!q.has(x,y,z-1))q.s(x,y,z-1,hWD.d)};
 if(!kind){const C1=TN(0x9c2f28),R=9.6;for(let x=-10;x<=9;x++)for(let y=-10;y<=9;y++){const r=Math.hypot(x+.5,y+.5);if(r>R)continue;const z=Math.round(2.6*(1-(r/R)**2)),a=Math.atan2(y+.5,x+.5),pl=((x%4)+4)%4===0,c=r>R-1.5?ST.b:r>R-2.4?ST.d:r<3.1?GD.b:r>5.6&&r<6.7?GD.b:pl?C1.d:r<5.7?C1.b:C1.s;put(x,y,z,c);if(r>R-1.5)q.s(x,y,z+1,Math.round(a*4)%2?ST.h:ST.l);if(r<3.1)q.s(x,y,z+1,r<1.6?GD.h:GD.l);if(x>=-2&&x<2&&y>=-2&&y<2)q.s(x,y,4,GD.b).s(x,y,5,OR?(x+y<-2?sd(gm,.82):x+y>0?hMix(gm,0xffffff,.3):gm):x+y>0?GD.h:GD.l)}}
 else{const E=TN(0xf2ecdf),B=TN(0x3f62a8);for(let y=-13;y<=9;y++){const w=y>=2?8.4-Math.max(0,y-7)*1.1:8.4*(1-((2-y)/15.6)**1.7);for(let x=-9;x<=8;x++){const s=Math.abs(x+.5);if(s>w)continue;const z=Math.round(2.4*(1-(s/9)**2)-Math.max(0,-y-6)*.12),ed=s>w-1.35||y===9||y<=-12,r=Math.hypot(x+.5,(y+1.5)),a=Math.atan2(y+1.5,x+.5);
    // солнце без креста: диск и двенадцать лучей-точек вокруг
    const ray=r>4.1&&r<6.2&&Math.abs(((a/(PI/6))%1+1)%1-.5)<.27;put(x,y,z,ed?GD.b:s>w-2.4?B.b:ray?GD.l:(y+x)%7===0?E.s:E.b);if(ed)q.s(x,y,z+1,y>0?GD.l:GD.b);if(r<3)q.s(x,y,z+1,r<1.5?gm:GD.l);if(r<1.5)q.s(x,y,z+2,OR?hMix(gm,0xffffff,.35):GD.h)}}}
 return hMesh(hEdge(q,.08))}
function hBowMk(u,B,L,T,o){const v=VB(),k=L/21,e=o.e||1;LCK(v,[[0,-L,1.6*e],[0,-L*.93,-1.2*e],[0,-L*.71,-.2*e],[0,-L*.43,3.4],[0,-L*.14,5.6],[0,L*.14,5.6],[0,L*.43,3.4],[0,L*.71,-.2*e],[0,L*.93,-1.2*e],[0,L,1.6*e]],1.25,1.25,(t,x,y,z)=>{const a=Math.abs(y+.5)/k;return a<3.2?((y+z)%3?hLTH.b:hLTH.h):a>18.5?o.tip:a>17?o.G.b:a>4&&a<6?o.G.l:HN(1,y,z)<.25?T.s:z>4?T.l:T.b});
 if(o.leaf)for(const s of[-1,1])hLeaf(v,0,s*7*k,5.6,0,s*5*k,1.2,o.leaf);for(const s of[-1,1])v.s(-1,s>0?Math.round(5*k):-Math.round(5*k)-1,6,o.gem).s(0,s>0?Math.round(5*k):-Math.round(5*k)-1,6,o.gem);
 if(o.gl)for(const s of[-1,1])for(let i=0;i<3;i++){const y=Math.round(s*(8+i*2.6)*k);for(let z=7;z>-4;z--)if(v.has(0,y,z)){o.gl.s(0,y,z,0).s(-1,y,z,0);v.s(0,y,z,null).s(-1,y,z,null);break}}
 B.add(hMesh(hEdge(v,.08)));const zs=1.5*e*HZ,g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,L*HZ,zs),new THREE.Vector3(0,0,zs),new THREE.Vector3(0,-L*HZ,zs)]),ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xf4eede}));ln.userData.ol=1;B.add(ln);u.bowS={ln,bm:B,L,rest:new THREE.Vector3(0,0,zs)}}
const HGEM={warrior:0xc8402e,paladin:0x5ab0ff,rogue:0x9a4ae0,mage:0x3f9cff,priest:0xffd870,hunter:0x7ad04a,bard:0x6af0e0,druid:0x8af05a};
const HARM={
 warrior(o){const{v,gl,K,ST,GD,gem,W,u}=o;W.rotation.set(PI/2,-PI/2,0);
  if(K===2){ // секира: длинное древко, полумесяц с золотой дугой
   hRod(v,-10,27,hWD);hGrip(v,-8,-1);hGrip(v,8,12);hPom(v,-10.4,GD);LAY(v,14,25,()=>[0,0,2.3,2.2,3],(x,y)=>y===14||y===25?GD.b:y===15||y===24?GD.l:ST.d);
   for(let y=8;y<=31;y++){const h=y-19.5,q=1-(h/12)**2;if(q<=0)continue;const a=Math.abs(h),xe=Math.round(1.6+8.8*Math.sqrt(q)),xi=a<4.6?1:Math.round(1+(a-4.6)*1.02);for(let x=xi;x<=xe;x++){const r=Math.hypot(x-1,h*.82),c=x===xe?HWHT:x===xe-1?ST.h:x===xi&&a>4.5?ST.d:Math.abs(r-6)<.55?GD.b:r<5.4?ST.s:ST.b;v.s(x,y,0,c);if(x<xe)v.s(x,y,-1,c);if(x<5&&a<3.6)v.s(x,y,1,x===4?ST.s:ST.b).s(x,y,-2,ST.s)}}
   for(let i=0;i<5;i++)for(let y=17+(i>>1);y<=21-(i>>1);y++)for(let z=-1;z<=0;z++)v.s(-2-i,y,z,i>3?HWHT:i>1?ST.l:ST.b);
   for(const y of[19,20])gl.s(2,y,2,gem).s(3,y,2,gem).s(2,y,-3,gem).s(3,y,-3,gem);if(o.R>2)for(const y of[14,16,23,25])gl.s(4,y,1,0).s(4,y,-2,0)}
  else if(K===1){ // сабля: узкая и лёгкая, спинка тёмная, лезвие уходит дугой назад
   hGrip(v,-5,1);LCK(v,[[0,-6,0],[-1.4,-7.4,0],[-3,-7.2,0]],1.4,.9,GD.b);hRng(v,2,3,2,GD);
   for(let y=4;y<=28;y++){const t=(y-4)/24,sp=Math.round(-1-5.4*t*t),w=t<.72?2.6+.7*t:Math.max(.4,3.1*(1-(t-.72)/.3)),e=Math.round(sp+w);for(let x=sp;x<=e;x++){const c=x===e?HWHT:x===sp?ST.d:x===e-1?ST.h:ST.b;v.s(x,y,0,c);if(x<e||t<.2)v.s(x,y,-1,c)}}
   for(const y of[5,6])v.s(-1,y,1,GD.l).s(0,y,1,GD.b);gl.s(-1,3,2,gem).s(0,3,2,gem).s(-1,3,-3,gem).s(0,3,-3,gem);if(o.R>2)for(const y of[9,12,15,18]){const x=Math.round(-1-5.4*((y-4)/24)**2)+1;gl.s(x,y,0,0).s(x,y,-1,0)}}
  else{ // широкий клинок
   hGrip(v,-4,2);hPom(v,-5.4,GD);LAY(v,3,4,y=>[0,0,3.3-(y-3)*.5,2.1,2],(x,y)=>y===3?GD.b:GD.l);
   for(let y=5;y<=27;y++){const t=(y-5)/22,sp=-2+Math.round(1.5*Math.sin(t*2.4)-(t>.8?(t-.8)*2:0)),w=t<.78?3.4+1.6*Math.sin(t*2.6):Math.max(1,5*(1-(t-.78)/.24)),e=Math.round(sp+w);for(let x=sp;x<=e;x++){const c=x===e?HWHT:x===e-1?ST.h:x===sp?ST.d:x===sp+1&&t<.7&&t>.06?ST.s:ST.b;v.s(x,y,0,c);if(x<e)v.s(x,y,-1,c)}}
   gl.s(-1,4,2,gem).s(0,4,2,gem).s(-1,4,-3,gem).s(0,4,-3,gem);if(o.R>2)for(const y of[8,9,12,13,16,17]){const t=(y-5)/22,x=-2+Math.round(1.5*Math.sin(t*2.4))+1;gl.s(x,y,0,0).s(x,y,-1,0)}else for(const y of[7,9,11])v.s(0,y,1,GD.l).s(0,y,-2,GD.l)}
  o.shield(0)},
 paladin(o){const{v,gl,K,ST,GD,gem,W}=o;W.rotation.set(PI/2,PI/2,0);
  if(K===2){ // клинок света: прямой, с золотым долом
   hGrip(v,-5,2,TN(0x3f5488));hPom(v,-6.4,GD,1.9);LAY(v,3,5,y=>[0,0,3-(y-3)*.35,2.3,2.2],(x,y)=>y===5?GD.h:GD.b);
   for(let y=6;y<=31;y++){const t=(y-6)/25,w=t<.84?2.8-.5*t:2.4*(1-(t-.84)/.18);for(let x=-3;x<=2;x++){const s=Math.abs(x+.5);if(s>w)continue;const c=s>w-1?HWHT:s<1&&t<.66?(y%4===0?GD.h:GD.b):ST.l;v.s(x,y,0,c).s(x,y,-1,c)}}
   for(const z of[2,-3])gl.s(-1,4,z,gem).s(0,4,z,gem);if(o.R>2)for(const y of[9,10,13,14,17,18])for(const z of[0,-1])gl.s(-1,y,z,0).s(0,y,z,0)}
  else if(K===1){ // булава: шесть рёбер вокруг стального шара
   hRod(v,-6,12,hWD);hGrip(v,-5,1);hPom(v,-6.4,GD);hRng(v,3,3,1.9,GD);LAY(v,10,12,y=>[0,0,1.9+(y-10)*.5,1.9+(y-10)*.5,2.2],(x,y)=>y===12?GD.l:GD.b);
   for(let x=-5;x<=4;x++)for(let y=11;y<=21;y++)for(let z=-5;z<=4;z++)if(Math.hypot(x+.5,y+.5-16.5,z+.5)<=3.7)v.s(x,y,z,ST.d);
   for(let k=0;k<6;k++){const a=k*PI/3+PI/6;for(let y=12;y<=21;y++){const p=5.7*(1-((y-16.5)/7.4)**2)+.5;for(let r=2.5;r<=p;r+=.5){const q=[Math.floor(Math.cos(a)*r),y,Math.floor(Math.sin(a)*r)];v.s(q[0],q[1],q[2],r>p-.6?ST.h:r>p-1.6?GD.b:ST.b)}}}
   hB(v,-3,21,-3,6,1,6,GD.b);hB(v,-2,22,-2,4,2,4,(x,y)=>y===23?GD.l:GD.b);for(let x=-1;x<=0;x++)for(let z=-1;z<=0;z++)gl.s(x,24,z,gem).s(x,25,z,gem);if(o.R>2)for(let k=0;k<6;k++){const a=k*PI/3;gl.s(Math.floor(Math.cos(a)*3.9),16,Math.floor(Math.sin(a)*3.9),0).s(Math.floor(Math.cos(a)*3.9),17,Math.floor(Math.sin(a)*3.9),0)}}
  else{ // боевой молот: стальной боёк в золотых обручах, в середине круглый камень
   hRod(v,-7,14,hWD);hGrip(v,-5,1);hPom(v,-7.4,GD);hRng(v,3,3,1.9,GD);hRng(v,10,13,2.1,GD);
   for(let x=-8;x<=7;x++)for(let y=13;y<=22;y++)for(let z=-5;z<=4;z++){const s=Math.abs(x+.5),b=Math.abs(y+.5-18),d=Math.abs(z+.5),q=s>6?0:s>4.6?.5:-.5;if(b>4.5+q||d>4+q||b+d>7.1+q*1.5)continue;if(s<4&&b<3&&d<2.6)continue;v.s(x,y,z,s>7?ST.h:s>6?ST.l:s>4.6?GD.b:s<1.1&&(b>3.6||d>3.1)?GD.s:b>3.4?ST.l:HN(x,y,z)<.12?ST.s:ST.b)}
   for(const z of[4,-5])for(let x=-3;x<=2;x++)for(let y=15;y<=20;y++){const r=Math.hypot(x+.5,y+.5-18);if(r<1.5)gl.s(x,y,z>0?z:z,gem);else if(r<2.9)v.s(x,y,z,GD.l)}
   hB(v,-2,23,-2,4,1,4,GD.b);hB(v,-1,24,-1,2,1,2,GD.h);if(o.R>2)for(const s of[-1,1])for(const y of[16,17,18,19])gl.s(s>0?5:-6,y,4,0).s(s>0?5:-6,y,-5,0)}
  o.shield(1)},
 rogue(o){const{K,ST,GD,gem,W,u,G}=o,T=TN(0x3a2a40),D=TN(hMix(ST.b,0x8088a4,.45)),mk=(v,gl)=>{
   if(K===1){ // серп: лезвие полумесяцем, острая внутренняя сторона
    hGrip(v,-5,2,T);hPom(v,-6,GD,1.4);for(let x=-3;x<=12;x++)for(let y=3;y<=18;y++){const A=Math.hypot(x+.5-5,y+.5-10.5),B=Math.hypot(x+.5-6.5,y+.5-9.2);if(A>6.6||B<5.8||x+y<3)continue;const c=B<6.8?HWHT:A>5.8?D.d:D.b;v.s(x,y,0,c);if(B>=6.8)v.s(x,y,-1,c)}
    LAY(v,2,4,()=>[-.4,0,1.9,1.7,2.2],GD.b);gl.s(-1,3,1,gem).s(-1,3,-2,gem);if(o.R>2)for(const[x,y]of[[-1,8],[-1,11],[1,14],[4,16]])gl.s(x,y,0,0).s(x,y,-1,0)}
   else if(K===2){ // игла: гранёное жало
    hGrip(v,-4,1,T);hPom(v,-5,GD,1.4);hRng(v,2,3,2,GD);for(let y=4;y<=21;y++)for(let x=-1;x<=0;x++)for(let z=-1;z<=0;z++){if(y>14&&x<0||y>18&&z<0)continue;v.s(x,y,z,y>19?HWHT:x===0&&z===0?D.h:x<0&&z<0?D.d:D.b)}
    gl.s(-1,3,1,gem).s(0,3,1,gem).s(-1,3,-2,gem).s(0,3,-2,gem);if(o.R>2)for(const y of[6,9,12])gl.s(0,y,0,0).s(-1,y,-1,0)}
   else{ // кинжал: клинок с дугой вперёд
    hGrip(v,-4,1,T);hPom(v,-5,GD,1.5);hRng(v,2,2,2.1,GD);for(let y=3;y<=17;y++){const t=(y-3)/14,sp=Math.round(-2+3.2*t*t),w=3.1*(1-t**2.2)+.25,e=Math.round(sp+w);for(let x=sp;x<=e;x++){const c=x===e?HWHT:x===sp?D.d:x===e-1?D.h:D.b;v.s(x,y,0,c);if(x<e)v.s(x,y,-1,c)}}
    gl.s(-1,4,1,gem).s(0,4,1,gem).s(-1,4,-2,gem).s(0,4,-2,gem);if(o.R>2)for(const y of[7,9,11]){const x=Math.round(-2+3.2*((y-3)/14)**2)+1;gl.s(x,y,0,0).s(x,y,-1,0)}}return v};
  W.rotation.set(PI/2,PI/2,0);mk(o.v,o.gl);const g=VB(),M=new THREE.Group();M.add(hMesh(hEdge(mk(VB(),g),.06)));hGlow(M,g,gem,u);M.rotation.set(PI/2,PI/2,0);G.hL.add(M);u.OH=[M]},
 mage(o){const{v,gl,K,GD,gem}=o;
  if(K===1){const T=TN(0x4a3560);hRod(v,-6,11,T);hGrip(v,-3,3,TN(0x5a2a4a));hPom(v,-6.4,GD,1.5);for(let y=4;y<=10;y++){const a=y*1.05;v.s(Math.floor(Math.cos(a)*1.7),y,Math.floor(Math.sin(a)*1.7),GD.l)}LAY(v,11,12,()=>[0,0,2,2,2.2],GD.b);
   for(let k=0;k<3;k++){const a=k*PI*2/3+.5,q=(r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];LCK(v,[q(1.6,12),q(3.1,14.5),q(2.9,17.5),q(1.7,20)],.95,.45,t=>t>.7?GD.h:GD.b)}hShard(gl,[0,12.4,0],[0,1,0],8,2.1,0xa06bff)}
  else if(K===2){const T=TN(0x39425e),S2=TN(0xaebcd4);hRod(v,-15,18,T);hGrip(v,-3,3,TN(0x2a2f48));for(const y of[-15,-6,8,14])hRng(v,y,y,1.9,S2);LAY(v,17,20,y=>[0,0,1.8+(y-17)*.55,1.8+(y-17)*.55,2.2],(x,y,z)=>HN(x,y,z)<.3?S2.b:T.b);
   hShard(gl,[0,19,0],[0,1,0],15,2.5,0x58c8ff);for(const[a,l,t]of[[.4,8,.75],[2.5,9,.62],[4.4,7,.85]])hShard(gl,[Math.cos(a)*1.4,19.4,Math.sin(a)*1.4],[Math.cos(a)*t,1,Math.sin(a)*t],l,1.6,0x7ad8ff)}
  else{hRod(v,-15,20,hWD,[.32,.55]);for(const y of[-15,-14,-6,8,18])hRng(v,y,y,1.9,GD);hGrip(v,-3,3);
   for(let a=-215;a<=35;a+=4){const r=a*PI/180,t=Math.abs(a+90)/125,cx=Math.cos(r)*5.4,cy=25+Math.sin(r)*5.2,w=1.5-t*.9;LCK(v,[[cx,cy,0],[cx,cy,.01]],w,w,t>.8?GD.h:t>.4?GD.l:GD.b)}hB(v,-2,19,-2,4,2,4,(x,y)=>y===20?GD.l:GD.b);hB(v,-1,21,-1,2,1,2,GD.h);
   for(let x=-2;x<=1;x++)for(let y=22;y<=29;y++)for(let z=-2;z<=1;z++){if(Math.abs(y+.5-26)<3||Math.max(Math.abs(x+.5),Math.abs(z+.5))<1)gl.s(x,y,z,0x3f9cff)}}
  o.staff()},
 priest(o){const{v,gl,K,GD}=o;
  if(K===1){hRod(v,-6,11,hWHT);hGrip(v,-3,3,TN(0xb8863a));hPom(v,-6.4,GD,1.6);for(const y of[4,9])hRng(v,y,y,1.8,GD);LAY(v,11,13,y=>[0,0,1.8+(y-11)*.5,1.8+(y-11)*.5,2.2],(x,y)=>y===13?GD.h:GD.b);
   for(let k=0;k<5;k++){const a=k*PI*.4,q=(r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];LCK(v,[q(2.4,13.5),q(3.3,16),q(2.5,18.6)],.9,.45,t=>t>.6?GD.h:GD.b)}for(let x=-3;x<=2;x++)for(let y=13;y<=18;y++)for(let z=-3;z<=2;z++)if(Math.hypot(x+.5,y+.5-16,z+.5)<=2.62)gl.s(x,y,z,0xffd870)}
  else if(K===2){hRod(v,-15,17,hWHT);hGrip(v,-3,3,TN(0xb8863a));for(const y of[-15,-6,8,14])hRng(v,y,y,1.9,GD);LAY(v,16,18,()=>[0,0,2,1.8,2.2],GD.b);const cy=26;
   for(let x=-10;x<=9;x++)for(let y=16;y<=36;y++){const r=Math.hypot(x+.5,y+.5-cy),a=Math.atan2(y+.5-cy,x+.5)+PI,k=a/(PI/6),f=Math.abs(k-Math.round(k)),lg=Math.round(k)%2?8.6:7.1;if(r<3.1)for(let z=-1;z<=0;z++)gl.s(x,y,z,r<2.2?0xffe9a0:0xffc850);else if(r<5.1)for(let z=-1;z<=0;z++)v.s(x,y,z,r<3.9?GD.s:r<4.6?GD.b:GD.l);else if(r<lg&&f*PI/6*r<.95*(lg-r)/(lg-5)+.25)for(let z=-1;z<=0;z++)v.s(x,y,z,r>lg-1.4?0xfff0c0:GD.l)}}
  else{hRod(v,-15,18,hWHT);hGrip(v,-3,3,TN(0xb8863a));for(const y of[-15,-6,8,14])hRng(v,y,y,1.9,GD);LAY(v,17,19,y=>[0,0,2.1-(y-17)*.2,1.9,2.2],GD.b);const cy=26;
   // светлый шар в кольце, два крыла раскрываются вверх
   for(let a=0;a<360;a+=6){const r=a*PI/180,x=Math.cos(r)*4.5,y=cy+Math.sin(r)*4.5;LCK(v,[[x,y,0],[x,y,.01]],.95,.95,a>40&&a<140?GD.h:a>200&&a<340?GD.s:GD.b)}
   for(let x=-3;x<=2;x++)for(let y=22;y<=29;y++)for(let z=-3;z<=2;z++)if(Math.hypot(x+.5,y+.5-cy,z+.5)<=2.62)gl.s(x,y,z,0xffdc82);
   for(const s of[-1,1])for(let i=0;i<3;i++)LCK(v,[[s*1.6,19+i*.4,0],[s*(6.6-i*.4),20+i*2.1,-.2],[s*(9.6-i*1.5),26+i*2.3,-.6]],1.15,.45,t=>t>.82?GD.l:t<.18?GD.b:i%2?0xefe4c8:0xfffaf0)}
  o.staff()},
 hunter(o){const{K,GD,gem,W,u,G,v,gl}=o,B=new THREE.Group(),r=o.R>2?gl:null;
  if(K===1)hBowMk(u,B,27,TN(0x4a3428),{G:TN(0xb6c0ce),tip:0xe8eef4,gem,gl:r});else if(K===2)hBowMk(u,B,15,TN(0x8a3a28),{G:GD,tip:0xf0e2c0,gem,e:1.7,gl:r});else hBowMk(u,B,21,TN(0x6a4226),{G:GD,tip:0xf0e2c0,gem,leaf:0x4f8a34,gl:r});
  if(r){hGlow(B,gl,RTRIM[o.R],u);gl.m.clear()}u.bz=5.2*HZ;B.position.z=-u.bz;G.hL.add(B);u.OH=[B];
  const F=[[0xc8402e,0xf0e8d8],[0x3f6ab8,0xf0e8d8],[0xe0b040,0x3a3434]][K]||[0xc8402e,0xf0e8d8],ST=o.ST;for(let y=-5;y<=14;y++)v.s(0,y,0,0xa9814e);v.s(0,15,0,ST.l).s(0,16,0,ST.h).s(0,17,0,0xffffff).s(-1,15,0,ST.b).s(1,15,0,ST.b).s(-1,14,0,ST.s).s(1,14,0,ST.s);for(let y=-5;y<=-2;y++)v.s(-1,y,0,F[0]).s(1,y,0,F[0]);for(const x of[-1,1])v.s(x,-6,0,F[1]);W.rotation.x=PI/2;
  // колчан за спиной
  if(u.v3){const k=VB(),Q=TN(0x6a4226);LAY(k,-9,4,PF([[-9,2.2,1.9],[4,2.9,2.5]]),(x,y,z)=>y===4||y===3?GD.b:y===-9||y===-3?hLTH.d:HN(x,y,z)<.12?Q.s:Q.b);for(const[x,z,h,c]of[[-1,0,8,F[0]],[0,-1,9,F[1]],[1,0,7,F[0]],[0,1,8,F[0]],[-2,-1,7,F[1]]]){k.s(x,5,z,0xa9814e);for(let y=6;y<=h;y++)k.s(x,y,z,c).s(x,y,z-1,sd(c,.8))}
   const q=new THREE.Group();q.add(hMesh(hEdge(k,.08)));u.quiv=q;if(u.cz==null)u.cz=-5.4;hSlg(u,q,HQUI)}},
 bard(o){const{K,u,G,GD}=o,c=[0x6af0e0,0xff8a3a,0xb07bff][K]||0x6af0e0;u.spn=[];
  // руки свободны: вокруг каждой кисти кружит кольцо чар
  for(const[h,s]of[[G.hR,1],[G.hL,-1]]){const g=VB(),N=26;for(let i=0;i<N;i++){const a=i/N*PI*2;if(i%13===6)continue;g.s(Math.floor(Math.cos(a)*4.4),0,Math.floor(Math.sin(a)*4.4),i%2?c:sd(c,.8))}
   for(let k=0;k<3;k++){const a=k*PI*2/3,x=Math.cos(a)*4.4,z=Math.sin(a)*4.4;if(K===1)LCK(g,[[x,0,z],[x*1.05,2,z*1.05],[x*.8,4.4,z*.8]],1.05,.35,t=>t>.6?0xffd860:c);else if(K===2){for(const[i,j]of[[0,1],[.6,2],[0,3],[.7,4]])g.s(Math.floor(x*(1+i*.14)),j,Math.floor(z*(1+i*.14)),0xd8c0ff)}else{const X=Math.floor(x),Z=Math.floor(z);g.s(X,1,Z,c).s(X,2,Z,c).s(X,3,Z,c).s(X+1,3,Z,0xc8fff8).s(X-1,0,Z,c).s(X-1,1,Z,c)}}
   const m=new THREE.Group();hGlow(m,g,c,u);m.position.y=-.4*HZ;m.rotation.set(.16,s*.6,s*.12);m.userData.w=s*(K===2?2.6:1.5);h.add(m);u.spn.push(m)}},
 druid(o){const{v,gl,K,GD}=o,T=TN(0x6e4a2c);
  if(K===1){hRod(v,-6,8,T,[.5,.4]);hGrip(v,-3,3,TN(0x4a5a2a));LCK(v,[[0,7,0],[-2.6,11,0],[-3.4,16.5,.6]],1.25,.5,(t,x,y,z)=>HN(x,y,z)<.3?T.s:T.b);LCK(v,[[0,7,0],[2.4,10.5,.6],[4.8,14,0]],1.15,.5,(t,x,y,z)=>HN(x,y,z)<.3?T.s:T.b);
   for(const[x,y,z,a,b,c]of[[-3,13,.5,-4,1.6,.4],[-3.4,16.5,.6,-1,4.4,0],[-2.8,14,.4,2.6,2.8,.6],[4.8,14,0,3.4,2.4,0],[3.6,12,.4,1,3.8,.8],[2,10,.4,3.6,-.6,.8],[-1.4,9,0,-3.6,.2,-.6]])hLeaf(v,x,y,z,a,b,c);for(let x=-3;x<=2;x++)for(let y=9;y<=14;y++)for(let z=-3;z<=2;z++)if(Math.hypot(x+.5,y+.5-12,z+.5)<=2.62)gl.s(x,y,z,0xa8ff70)}
  else if(K===2){ // тотем совы
   LAY(v,-14,10,()=>[0,0,1.75,1.75,2.4],(x,y,z)=>HN(x,y>>1,z)<.25?T.s:T.b);hGrip(v,-3,3,TN(0x8a3a28));for(const y of[-14,-7,8])hRng(v,y,y,2.2,TN(0x3f8a86));const Y=TN(0x8a6238);
   LAY(v,11,25,PF([[11,3.4,3.1],[14,4.4,3.9],[21,4.6,4],[25,3.7,3.3]],3.2),(x,y,z,dx,dz)=>y===11||y===25?0x3f8a86:y===12||y===24?0xc8502e:z>2&&y>=13&&y<=16?((x+y)%2?Y.h:Y.l):Math.abs(x+.5)>3.4?((y%3)?Y.s:Y.d):HN(x,y,z)<.16?Y.s:Y.b);
   for(const s of[-1,1]){const X=x=>s>0?x:-x-1;for(let x=0;x<=3;x++)for(let y=18;y<=21;y++)hFr(v,X(x),y,Y.h,0);for(let x=1;x<=2;x++)for(let y=19;y<=20;y++){hFr(v,X(x),y,0x241a14);for(let z=6;z>0;z--)if(v.has(X(x),y,z)){gl.s(X(x),y,z,x===1&&y===19?0:0xa8ff70);v.s(X(x),y,z,null);break}}for(let x=1;x<=4;x++)hFr(v,X(x),22+(x>2?1:0),Y.d,1);LCK(v,[[s*3.2,25,0],[s*4.6,27.5,-.4],[s*5.6,30,-1]],1.4,.4,t=>t>.7?Y.h:Y.b);
     for(let i=0;i<2;i++)LCK(v,[[s*(3.4-i*1.4),11,1.6],[s*(4.2-i*1.4),8.4,2],[s*(4.4-i*1.4),5.6,2]],.4,.95,t=>t>.75?0xfaf2e0:i?0xc8502e:0x3f8a86,1.6)}
   for(let y=17;y<=19;y++)for(let x=-1;x<=0;x++)hFr(v,x,y,GD.b,y===17?1:y===18?1:0);hFr(v,-1,16,GD.s,1)}
  else{for(let y=-15;y<=17;y++){const x=Math.round(Math.sin(y*.36)*.95)-1;for(let i=0;i<2;i++)for(let z=-1;z<=0;z++)v.s(x+i,y,z,HN(x+i,y>>1,z)<.28?T.d:i&&!z?T.l:T.b);if(y%6===2)v.s(x+(y%4?2:-1),y,0,T.s);if((y+20)%7<2)v.s(x,y,1,0x6aa03e).s(x+1,y,1,0x82b84e)}hGrip(v,-3,3,TN(0x4a5a2a));
   for(let k=0;k<3;k++){const a=k*PI*2/3+.3,q=(r,y,d)=>[Math.cos(a+d)*r,y,Math.sin(a+d)*r];LCK(v,[[0,16,0],q(3.6,19.4,0),q(4.1,24,.7),q(2.4,28.6,1.5),q(.7,30.4,2.1)],1.25,.5,(t,x,y,z)=>HN(x,y,z)<.3?T.s:t>.7?T.l:T.b)}
   for(let x=-2;x<=1;x++)for(let y=20;y<=27;y++)for(let z=-2;z<=1;z++)if(Math.abs(y+.5-24)<3||Math.max(Math.abs(x+.5),Math.abs(z+.5))<1)gl.s(x,y,z,0x86ef52);for(const[x,y,z,a,b,c]of[[3.4,19,1,3.8,1.4,.8],[-3.4,20,-1,-3.6,2,-.6],[-1,16,1.6,-3,-1,2],[1,30,-.6,2.6,2.4,-.4],[.6,6,1,3,1.6,1]])hLeaf(v,x,y,z,a,b,c)}
  o.staff()}};
function weapon(c,u){const f=HARM[c.id];if(!f)return;const R=Math.min(4,u.wr|0),W=new THREE.Group(),o={R,K:u.wk|0,u,G:u,W,v:VB(),gl:VB(),ST:TN([0xbcc5d1,0xc6cfdb,0xc9d5e8,0xd3d3ee,0xeadfcd][R]),GD:TN(R?0xe0a83a:0xb98a48),gem:R?RTRIM[R]:HGEM[c.id]};
 // посох стоит у руки чуть наклонно, дальше его держит прямо анимация
 o.staff=()=>{if(R)for(const y of[7])for(const[x,z]of[[-1,1],[0,1],[-1,-2],[0,-2]])o.gl.s(x,y,z,o.gem);if(R>2)for(const y of[10,12,-5,-8])for(const[x,z]of[[0,1],[-1,-2]])if(o.v.has(x,y,z>0?0:-1))o.gl.s(x,y,z>0?0:-1,o.gem),o.v.s(x,y,z>0?0:-1,null);W.rotation.set(.22,0,.26);W.position.set(-1*HZ,-HZ,1.4*HZ)};
 o.shield=k=>{const S=new THREE.Group();S.add(hShield(k,Math.min(4,u.or|0)));S.rotation.y=PI/2-.3;S.position.set(4.6*HZ,1.5*HZ,HZ);u.hL.add(S);u.OH=[S]};
 f(o);if(o.v.m.size){for(const q of o.gl.m.values())o.v.s(q[0],q[1],q[2],null);W.add(hMesh(hEdge(o.v,.06)))}hGlow(W,o.gl,R>2?RTRIM[R]:o.gem,u);u.hR.add(W);u.W=W}
function rebuildWeapon(u,wk,wr,or){if(!u||!u.hL||!u.hR||!u.cls)return;const c=CL.find(x=>x.id===u.cls);if(!c)return;if(u.sheath)sheathe(u,false);
 for(const h of[u.hL,u.hR])for(const m of h.children.slice()){h.remove(m);m.traverse(q=>{if(q.geometry)q.geometry.dispose()})}
 if(u.quiv){u.quiv.parent.remove(u.quiv);u.quiv.traverse(q=>{if(q.geometry)q.geometry.dispose()})}Object.assign(u,{quiv:null,spn:null,bowS:null,bz:null,W:null,OH:null,hold:null,sheath:undefined,orb:null,wk,wr,or});weapon(c,u);}
