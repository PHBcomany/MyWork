//@model
// ---- скелет, которого поднимает некромант: зелёный огонь в груди и глазницах, рваный шарф, костяной тесак и щит из рёбер. HV: вид головы (0 трещина с огнём, 1 старая каска, 2 гребень из огня души). Великан (G0) с рогами и дубиной ----
function necMin(G0,HV){const B=TN(G0?0xd9ceb0:0xe4dabf),CL=TN(G0?0x3a3350:0x2c5f5a),LT=TN(0x4a3630),S1=0x5cf5b8,S2=0xc8ffe8,IR=TN(0x6f7a80),
 bn=(x,y,z)=>{const n=HN(x*2+1,y,z*3);return n<.1?B.s:n>.92?B.h:B.b},ct=(x,y,z)=>{const n=HN(x>>1,y>>1,z>>1);return n<.2?CL.d:n>.84?CL.l:(x+y)&1?CL.b:CL.s},
 bone=(v,y0,y1,r)=>LAY(v,y0,y1,PF([[y0,r+.5,r+.5],[y0+1.6,r+.7,r+.7],[y0+3,r-.2,r-.2],[y1-2.6,r-.2,r-.2],[y1-1,r+.7,r+.7],[y1,r+.4,r+.4]],2),bn);
 return FBI({s:G0?HZ*1.42:HZ*.94,P:{hip:16,lx:3,th:8,sh:28.5,ax:G0?7.6:6.6,ua:7,hy:30.4,hz:.7,cy:30,cz:-3},
  legU:v=>bone(v,-8,1,1.5),
  legS:(v,g,k)=>{LAY(v,-1,1,PF([[-1,2,2,.5],[0,2.3,2.3,.6],[1,1.9,1.9,.4]],2),bn);hB(v,-1,-6,0,2,5,2,bn);LAY(v,-5,-2,PF([[-5,2.3,2.3,.9],[-2,2.5,2.5,.7]],2.4),(x,y,z)=>(y+x+40)%3===0?CL.d:CL.b,1.1);hB(v,-2,-8,-2,4,2,5,bn);for(const x of[-2,0])hB(v,x,-8,3,1,1,2,B.b);hB(v,1,-8,3,1,1,1,B.s)},
  armU:(v,g,k)=>{bone(v,-7,1,1.3);if(G0||k<0){LAY(v,-2,3,PF([[-2,3.9,3.9],[0,3.8,3.8],[2,2.8,2.9],[3,1.5,1.6]],2.6),(x,y,z)=>y===-2?B.s:HN(x>>1,y,z>>1)<.16?B.s:B.l,1.5);for(const z of[-2,1])v.s(3,0,z,B.h);if(G0)LCK(v,[[2.6,2,0],[4.4,4.4,0],[4.6,7,0]],1.2,.5,t=>t>.7?B.h:B.b)}else LAY(v,-2,2,PF([[-2,3,3],[2,2.3,2.3]],2.4),ct,1.4)},
  armF:(v,g,k)=>{LAY(v,-1,1,PF([[-1,1.7,1.7],[1,1.7,1.7]],2),bn);hB(v,-2,-6,-1,1,5,2,bn);hB(v,1,-6,-1,1,5,2,B.s);LAY(v,-7,-6,PF([[-7,2.2,1.7],[-6,1.9,1.5]],2.4),bn);LAY(v,-5,-3,PF([[-5,2.5,2.2],[-3,2.8,2.5]],2.6),(x,y,z)=>y===-4?CL.d:CL.b);
   hB(v,-2,-9,-1,4,2,2,bn);for(let y=-9;y<=-7;y++)for(const x of[-2,1])v.s(x,y,1,y===-8?B.s:B.b);for(const x of[-1,0])v.s(x,-9,1,B.b).s(x,-7,1,B.s)},
  body:(v,g)=>{LAY(v,14,18,PF([[14,2.2,1.9],[15,4,2.4],[17,5.2,2.7],[18,4.8,2.3]],2.3),bn);for(const x of[-4,-3,2,3])hBk(v,x,16,B.d);
   for(let y=18;y<=30;y++)y&1?hB(v,-2,y,-3,4,1,3,B.b):hB(v,-1,y,-2,2,1,2,B.s);
   LAY(v,20,28,PF([[20,2.8,2.1,.3],[24,3.9,2.8,.4],[28,3.5,2.3,.2]],2.4),0x12241f);
   for(const[y,a,b,q]of[[19,4,3.1,2.6],[21,4.8,3.8,1.6],[23,5.3,4.2,0],[25,5.5,4.3,0],[27,5.2,4,0]])LAY(v,y,y,()=>[0,.4,a,b,2.5],(x,Y,z)=>z>1&&Math.abs(x+.5)<q?null:z<-2?B.s:bn(x,y,z),1.25);
   hB(v,-1,23,4,2,6,1,(x,y)=>y===23?B.s:B.l);LAY(v,28,29,PF([[28,6,2.2],[29,6.2,1.9]],2.6),bn);
   // огонь души между рёбрами
   for(const[x,y]of[[-3,24],[2,24],[-2,24],[1,24],[-3,22],[2,22],[-2,22],[1,22],[-3,26],[2,26],[-2,26],[1,26]])g.s(x,y,3,y===24?S2:S1);
   LAY(v,18,19,PF([[18,5.5,3.2],[19,5.2,3]],2.6),(x,y)=>y===19?LT.l:LT.b,1.4);hPlq(v,-2,17,4,3,(x,y)=>(x===-2||x===1)&&(y===17||y===19)?B.d:B.l,1);
   for(let x=-4;x<=3;x++){const e=x<-2||x>1?2:0,h=6-e+Math.floor(HN(x,4,2)*4);for(let y=0;y<h;y++){const Z=3+(y>3?1:0);v.s(x,17-y,Z,y>h-2?CL.d:(x&1)?CL.s:CL.b)}}
   for(let x=-4;x<=3;x++){const h=6+Math.floor(HN(x,9,2)*4);for(let y=0;y<h;y++)v.s(x,17-y,-4,y>h-2?CL.d:(x&1)?CL.d:CL.s)}
   // толстый рваный шарф: сверху он виден вокруг черепа, конец лежит на груди
   LAY(v,28,32,PF([[28,7,5.4,.2],[29.4,8.5,6.9,.2],[31,8.3,6.7,0],[32,6.6,5.4,-.3]],2.5),(x,y,z)=>y>29&&z>3||HN(x>>1,y,z>>1)<.06?null:ct(x,y,z),2.1);if(!G0)for(let y=0;y<9;y++)for(let x=0;x<3;x++)if(y<8||x!==1)v.s(-5+x+(y>4?-1:0),28-y,y<3?6:5,y>6?CL.d:x?CL.b:CL.l)},
  cape:v=>{for(let x=-6;x<=5;x++){const e=Math.abs(x+.5),h=14+Math.floor(HN(x,2,7)*6)-(e>4?3:0);for(let y=0;y<h;y++){if(y>9&&HN(x>>1,y>>1,3)<.14)continue;const z=-1-Math.round(y*.12)-(((x+8)%4)<2?0:1);v.s(x,-y,z,y>h-3?CL.d:((x+8)%4)<2?CL.s:y<3?CL.l:CL.b)}}},
  head:(v,g)=>{const cr=(x,y,z,o)=>(Math.abs(x+.5)/(7+o))**2.7+(Math.abs(y+.5-8.4)/(5.9+o))**2.7+(Math.abs(z+.8)/(6.7+o))**2.7<=1;
   for(let x=-8;x<=7;x++)for(let y=2;y<=15;y++)for(let z=-8;z<=6;z++)if(cr(x,y,z,0))v.s(x,y,z,y<4?B.s:bn(x,y,z));
   LAY(v,1,5,PF([[1,4.4,3,2.6],[3,4.8,3.4,2.4],[5,5.6,4,2]],2.8),(x,y,z)=>y===1?B.s:B.b);LAY(v,-3,-1,PF([[-3,3.2,2.4,2.8],[-2,4.1,3.2,2.2],[-1,4.5,3.8,1.8]],2.8),(x,y,z)=>y===-3?B.d:B.s);hB(v,-5,-1,-1,1,3,2,B.s);hB(v,4,-1,-1,1,3,2,B.s);LAY(v,0,0,()=>[0,2.2,4,3.2,2.8],0x12241f);
   for(let x=-4;x<=3;x++){hFr(v,x,1,(x&1)?B.h:B.d);hFr(v,x,-1,(x&1)?B.d:B.l)}
   const pit=(x,y)=>{const z=hFr(v,x,y,0x12241f);if(z!=null){v.s(x,y,z,null).s(x,y,z-1,0x12241f)}return z};
   for(const s of[0,1]){const X=q=>s?q:-q-1;for(const[x,y]of[[1,6],[2,6],[3,6],[4,6],[1,7],[2,7],[3,7],[4,7],[5,7],[1,8],[2,8],[3,8],[4,8],[5,8],[2,9],[3,9],[4,9]])pit(X(x),y);let z=16;while(!v.has(X(3),7,z))z--;for(const[x,y,c]of[[2,7,S1],[3,7,S2],[4,7,S1],[2,8,S1],[3,8,S2],[3,6,S1]])g.s(X(x),y,z,c);for(const x of[4,5])hFr(v,X(x),5,B.l,1)}
   for(const x of[-1,0]){pit(x,4);pit(x,5)}
   if(G0){ // рога и железный обруч
    for(let x=-10;x<=9;x++)for(let y=10;y<=13;y++)for(let z=-10;z<=8;z++)if(!cr(x,y,z,.02)&&cr(x,y,z,1.3))v.s(x,y,z,y===10||y===13?IR.d:(x*3+z)%5===0?IR.h:IR.b);
    const HR=(t,x,y,z)=>t>.8?B.h:t>.5?B.b:HN(x,y,z)<.3?0x7a6a50:0x94805e;LCK(v,[[-8,12,-1],[-12,13.4,-1],[-15,17.5,-.4],[-14,22.5,.8]],2.3,.6,HR);LCK(v,[[7,12,-1],[11,13.4,-1],[14,17.5,-.4],[13,22.5,.8]],2.3,.6,HR)}
   else{const top=(x,z)=>{let y=19;while(y>0&&!v.has(x,y,z))y--;return y},fire=(x,z,c)=>{const y=top(x,z);v.s(x,y,z,null).s(x,y-1,z,0x12241f);g.s(x,y,z,c||S1)};
    if(HV===1){ // каска с пробоиной: сквозь неё виден череп
     const hole=(x,z)=>x>=0&&x<=5-(z&1)&&z>=-3&&z<=3-(x>>1);for(let x=-11;x<=10;x++)for(let y=8;y<=17;y++)for(let z=-11;z<=10;z++){if(cr(x,y,z,.02))continue;if(y<=9){if(cr(x,9,z,y===9?2.9:2.2)&&!(HN(x>>1,5,z>>1)<.1&&y===8))v.s(x,y,z,y===8?IR.d:(x*3+z*5)%7===0?IR.h:IR.s);continue}if(!cr(x,y,z,1.15)||y>11&&hole(x,z))continue;v.s(x,y,z,HN(x>>1,y>>1,z>>1)<.14?0x7a5a48:y>14?IR.l:((x+12)%5===0&&y<12)?IR.h:IR.b)}
     for(const[x,z]of[[1,2],[2,1],[2,0],[3,-1]])fire(x,z)}
    else if(HV===2){ // гребень: огонь души вырывается из темени
     for(let z=-6;z<=4;z++){const h=Math.round(3.4+2.2*Math.sin((z+6)/10*PI)+(z&1?1:-.6));for(const x of[-1,0]){const y=top(x,z);v.s(x,y,z,0x12241f);for(let q=1;q<=h-(x?0:1);q++)g.s(x,y+q,z-Math.round(q*.3),q<2?S2:q>h-2?0x2fae86:S1)}}}
    else for(const[x,z,c]of[[-2,5],[-2,4],[-1,3],[-1,2,S2],[0,1,S2],[0,0],[1,-1],[1,-2,S2],[2,-3],[2,-4],[1,1],[2,1],[3,2],[-1,-2],[-2,-3],[-3,-3]])fire(x,z,c)}},
  extra:(R,s,J,dr)=>{const h=J(R.u.eR,0,-8,.6),a=J(h,0,0,0);h.rotation.x=PI/2;
   if(G0){dr(a,(v,g)=>{ // дубина: бедро исполина, окованное железом
     for(let y=-7;y<=20;y++)LAY(v,y,y,()=>[0,0,y>12?2.6+(y-12)*.28:1.7,y>12?2.6+(y-12)*.28:1.7,2.4],(x,q,z)=>HN(x,q,z)<.14?B.s:B.b);LAY(v,20,25,PF([[20,4.6,4.4],[22,5.4,5],[25,3.4,3.2]],2.4),(x,y,z)=>HN(x>>1,y>>1,z>>1)<.18?B.s:B.l);
     for(const y of[-6,5,15])LAY(v,y,y+1,()=>[0,0,y>12?4.2:2.5,y>12?4.2:2.5,2.6],y===5?LT.b:IR.b);for(let k=0;k<6;k++){const A=k*PI/3;LCK(v,[[Math.cos(A)*4,22+(k&1?1:-1),Math.sin(A)*4],[Math.cos(A)*8,22.6+(k&1?1:-1),Math.sin(A)*8]],1.2,.4,t=>t>.6?IR.h:IR.b)}},1,.1);return}
   a.rotation.y=PI/2-.7;
   dr(a,(v,g)=>{ // тесак: половина челюсти чудища, по кромке бежит огонь
     for(let y=-4;y<=2;y++)hB(v,-1,y,-1,2,1,2,y&1?LT.b:LT.s);hB(v,-1,-5,-1,2,1,2,B.d);hB(v,-2,3,-1,4,1,2,B.d);
     for(let y=4;y<24;y++){const t=(y-4)/19,w=t>.72?Math.max(1,Math.round(5*(1-t)*3.4)):4+(t>.3?1:0),b=-5.2*t*t;for(let x=0;x<w;x++){const X=Math.round(x-2+b);v.s(X,y,0,x===0?B.d:HN(x,y,4)<.14?B.s:B.b);if(x>0&&x<w-1)v.s(X,y,-1,B.s);if(x===w-1){g.s(X,y,0,y%4===1?S2:S1);if(y%4===1&&t<.85)g.s(X+1,y,0,S1)}}}},1,.1);
   const q=J(R.u.eL,2.8,-5,1.2);q.rotation.set(.5,1.1,0);dr(q,(v,g)=>{ // щит: рёбра на круглой доске
     for(let x=-8;x<=7;x++)for(let y=-8;y<=7;y++){const r=Math.hypot(x+.5,y+.5);if(r>7.6)continue;const p=((x+20)%4),z=r<3?1:0;v.s(x,y,z-1,LT.d);if(r>6.2){v.s(x,y,0,B.s).s(x,y,1,HN(x,y,7)<.2?B.s:B.l)}else v.s(x,y,z,p===0?LT.d:HN(x>>1,y>>2,p)<.25?LT.s:LT.b)}
     hSkl(3,(x,y,z,c,e)=>{v.s(x,y-3,z+2,c);if(e)g.s(x,y-3,z+2,S1)},B)},1,.1)}})}
//@core
 // ===== Скелеты некроманта: встают из земли, дерутся рядом с героем, враги отвлекаются на них =====
 const NK=[],NKM=new Set(),NKD={agile:1,h:2.15,col:0xe0d6be,loot:[]},NKG={charger:1,h:3.2,col:0xe0d6be,loot:[]},NKW=.42,NKZ=new V3();let nkR=0,NKP=null,nkMs=1,nkMt=0;
 const nkCap=()=>3+(tal('skn')?1:0),nkMax=()=>P.max*.4*(1+tal('skhp')/100),nkLife=()=>20+tal('skt');
 // запись скелета: своего или друга. Двигается теми же движениями, что и враги на двух ногах
 const nkMob=(big,k)=>mob(big?'nkB':'nk'+k%3,()=>necMin(big?1:0,k%3));
 function nkWarm(){for(let i=0;i<3;i++)nkMob(0,i);if(tal('skg'))nkMob(1,0)}
 function nkRec(big,p,k,rise){const o=nkMob(big,k),D=big?NKG:NKD,q=NKP||(NKP=new THREE.PlaneGeometry(1,.1)),bar=new THREE.Group(),bb=new THREE.Mesh(q,new THREE.MeshBasicMaterial({color:0x08201a})),bf=new THREE.Mesh(q,new THREE.MeshBasicMaterial({color:0x4ae0a0})),rg=flat(fxT('ring'),NSG);bb.userData.keep=bf.userData.keep=1;bf.position.z=.001;bar.add(bb,bf);bar.visible=false;bar.scale.setScalar(big?1.2:.8);
  const m={nk:1,t:'nk',o,D,big:big?1:0,k,id:900+k*7,sc:1,p:p.clone().setY(0),hp:1,max:1,ph:rnd(0,6),mats:mats(o),kb:new V3(),bar,bf,rg,wind:0,wd:.34,hit:0,sq:0,mv:0,up:rise?.85:0,cd:.3,tt:0,wt:0,lv:lvl};m.pos=m.p;m.dv=new V3(0,0,1);o.position.copy(m.p);lvl.add(o,bar,rg);if(rise)nkOut(m.p,big);return m}
 // земля лопается, скелет лезет наружу
 function nkOut(p,big){const y=GH(p.x,p.z);stain(p,big?1.7:1,0x1a3a32,1.7);for(let i=0;i<3;i++)later(i*.14,()=>{burst(lvl,new V3(p.x+rnd(-.3,.3),y+.1,p.z+rnd(-.3,.3)),i&1?NBC:gCol(),6,1.8,4,.15,.6,13);puff(lvl,new V3(p.x,y+.3,p.z),NSD,.5,big?2.4:1.7,.4,.6)});orbit(lvl,{pos:p.clone(),y:0,gh:y},[NSG,NSW],8,{k:2,r0:big?1.2:.8,r1:.3,w:6,y0:.1,y1:2,life:.7,s:.18});sfx('bones',{v:.7})}
 // показ за кадр: поза, подъём из земли, полоса здоровья, круг под ногами
 function nkShow(m,dt,go,dir,rage){let wk=0;if(m.wind>0){m.wind=Math.max(0,m.wind-dt);wk=1-m.wind/m.wd}const up=m.up>0;if(up)m.up-=dt;m.ph+=dt*(go?rage?12:9.5:3);animFoe(m,dt,go&&!up,up?0:wk,dir);const y=GH(m.p.x,m.p.z);m.gy=(m.gy==null?y:m.gy)+(y-(m.gy==null?y:m.gy))*Math.min(1,dt*14);let d=0;
  if(up){const g=ease(Math.min(1,(1-Math.max(0,m.up)/.85)*1.1));d=-(m.big?3:2.1)*(1-g);const u=m.o.userData;u.aL.rotation.x=u.aR.rotation.x=-2.6*(1-g*g);u.bd.rotation.z=Math.sin(T*22)*.07*(1-g);if(Math.random()<dt*26)burst(lvl,new V3(m.p.x+rnd(-.35,.35),y+.08,m.p.z+rnd(-.35,.35)),gCol(),1,1.2,2.4,.13,.5,11)}
  m.o.position.y+=m.gy+d;m.bar.position.y+=y;m.rg.position.set(m.p.x,y+.05,m.p.z);m.rg.scale.setScalar((m.big?1:.66)*(rage?1.15+.08*Math.sin(T*9):1));m.rg.material.opacity=(rage?.85:.4)*(m.life!=null&&m.life<3?.35+.65*Math.abs(Math.sin(T*6)):1);
  if(m.o.visible&&Math.random()<dt*(rage?9:1.6)){const p=new V3(m.p.x+rnd(-.25,.25),y+(m.big?2.4:1.6),m.p.z+rnd(-.2,.2));rage?puff(lvl,p,pick([NSG,NSD]),.3,.08,.6,1.4):burst(lvl,p,NSG,1,.2,.7,.07,.7,-.6)}}
 // рассыпался: кости разлетаются, полоса и круг уходят
 function nkFall(m){if(m.lv!==lvl)return;lvl.remove(m.bar);lvl.remove(m.rg);if(AN)lvl.remove(m.o);else{m.dy=.7;m.hit=0;dying.push(m)}const p=m.p,y=GH(p.x,p.z),n=m.big?12:7,Q=[];for(let i=0;i<n;i++)Q.push({a:rnd(0,6.28),v:rnd(1.2,3.2),u:rnd(3.4,6),s:rnd(.6,1)*(m.big?1.4:1),r:rnd(-9,9),h:rnd(.5,1.5)});
  props('nbone',n,1.25,(o,i,k,t)=>{const q=Q[i],T0=Math.min(t,(q.u+Math.sqrt(q.u*q.u+30*q.h))/15);let h=q.h+q.u*T0-7.5*T0*T0;h=Math.max(.06,h);o.position.set(p.x+Math.cos(q.a)*q.v*T0,y+h,p.z+Math.sin(q.a)*q.v*T0);o.rotation.set(q.r*T0,q.a,PI/2*Math.min(1,T0*2)+q.r*.6*T0);o.scale.setScalar(q.s*(k>.75?(1-k)/.25:1)+.001)});
  puff(lvl,new V3(p.x,y+.9,p.z),NSG,.5,m.big?2.6:1.7,.3);burst(lvl,new V3(p.x,y+1,p.z),NSG,8,1.4,2.2,.1,.8,-.8);if(p.distanceTo(P.pos)<18)sfx('bones',{v:.6})}
 // свободное место рядом с точкой c
 function nkSpot(c,a,r){for(const w of[0,.7,-.7,1.5,-1.5,2.4,-2.4,PI]){const x=c.x+Math.sin(a+w)*r,z=c.z+Math.cos(a+w)*r;if(cell(x,z)&&!blocked(x,z)&&!inProp(x,z,.25))return new V3(x,0,z)}return new V3(c.x,0,c.z)}
 // поднять скелета. Мест нет: у самого старого срок и здоровье начинаются заново, и 6 с он бьёт вдвое чаще
 function nkRaise(p,big,cap,life){const L=NK.filter(m=>!!m.big===!!big);cap=big?1:cap||nkCap();life=life||nkLife();
  if(L.length>=cap){const m=L.sort((a,b)=>a.life-b.life)[0];m.life=Math.max(m.life,life);m.hp=m.max;m.rt=TT+6;puff(lvl,m.p.clone().setY(GH(m.p.x,m.p.z)+1),NSG,.5,1.9,.35);orbit(lvl,{pos:m.p,y:0,gh:GH(m.p.x,m.p.z)},[NSG,NSW],10,{k:2,r0:.8,r1:.3,w:6,y0:.1,y1:2,life:.6,s:.2});return m}
  let k=0;while(NK.some(m=>m.k===k))k++;if(k>7)return null;const m=nkRec(big,p,k,1);m.max=m.hp=nkMax()*(big?3:1);m.life=life;m.tt=k*.07;m.o.rotation.y=P.face;NK.push(m);return m}
 function nkArmy(){const n=nkCap()+1,c=P.pos.clone();nkR=TT+10;for(const m of NK){m.life=Math.max(m.life,nkLife());m.hp=m.max}for(let i=NK.filter(m=>!m.big).length;i<n;i++)later(i*.05,()=>{if(!P.dead)nkRaise(nkSpot(c,P.face+PI/4+i/n*PI*2,1.9),0,n)});if(tal('skg'))nkRaise(nkSpot(c,P.face,2.3),1);floater(c.clone().add(new V3(0,.8,0)),'Армия мёртвых!','crit')}
 function nkDie(m){const i=NK.indexOf(m);if(i<0)return;NK.splice(i,1);nkFall(m);const q=ANON?0:tal('skx');if(q&&!P.dead){const c=m.p.clone();nkBoom(c);CO.push('fd',8,r2(c.x),r2(c.z),2.6,0);hk('',-1,()=>hitRound(c,m.big?3.6:2.6,baseD()*q/100))}}
 function nkBoom(c){const y=GH(c.x,c.z);wave(c,2.9,NSG,.4);puff(lvl,new V3(c.x,y+.7,c.z),NSG,.7,2.8,.28);rings('nbone',c,[[1.5,7,0,1.1],[2.3,8,.05,.9]],.6,{mv:.25,thin:1,hold:.5});sparks(lvl,new V3(c.x,y+.6,c.z),[NSG,0xffffff,NBC],14,{sp:9,up:3,life:.4});sfx('slam',{v:.45})}
 // удар по скелету: одним ударом не падает
 function nkHurt(m,d){if(!m||!(m.hp>0)||m.up>0||!(d>0))return;m.hp-=Math.min(d*.5,m.max*.5);m.hit=.18;burst(lvl,new V3(m.p.x+rnd(-.2,.2),GH(m.p.x,m.p.z)+1.1,m.p.z+rnd(-.2,.2)),NBC,4,1.8,2.2,.1,.5,10);if(m.hp<=0)nkDie(m)}
 const nkArea=(x,z,r,d,fly)=>{for(const m of NK.slice())if(Math.hypot(m.p.x-x,m.p.z-z)<r)nkHurt(m,d)};
 // кого бить: того, кого бьёт хозяин, потом помеченных и ближних
 function nkFoe(m){let b=null,bd=1e9;for(const e of foes){if(e.hp<=0||e.npt>T||e.D&&e.D.fly&&e.D.h>3)continue;const d1=e.pos.distanceTo(m.p),d2=e.pos.distanceTo(P.pos),h=e===P.lh;if(d2>13||!(h||e.st==='chase'&&d1<11||d2<5.5))continue;const q=d1+d2*.35-(h?5:0)-((e.mkV||0)>TT?2.5:0);if(q<bd&&(los(m.p,e.pos,1)||los(P.pos,e.pos,1))){bd=q;b=e}}
  const B0=boss&&!boss.dead&&boss.hp>0&&boss.pos.distanceTo(P.pos)<13?boss:null;return B0&&(!b||P.lh===boss&&b!==P.lh)?B0:b}
 function nkHit(m,e){if(!e||e.hp<=0||e.dead)return;const B0=e===boss;if(e.pos.distanceTo(m.p)>(B0?3.9:2.7)+(m.big?.6:0))return;const one=(e,k)=>{const b=e===boss;let x=baseD()*NKW*k*(1+tal('skd')/100)*tgM(e,b?1:0)*rnd(.9,1.1);if(b)x*=boss.bdr||1;else{if(e.D.armor)x*=1-e.D.armor;aggro(e,P);e.hit=.16}if(e.vuln>0)x*=1.3;const y=GH(e.pos.x,e.pos.z),p=new V3(lerp(e.pos.x,m.p.x,.3),y+(b?1.6:.9),lerp(e.pos.z,m.p.z,.3));star(lvl,p,NSW,m.big?1.7:1,.12);sparks(lvl,p,[NSG,NBC],m.big?9:4,{sp:6,life:.28,up:1});floater(e.pos,Math.round(x),'nk');if(b&&boss.fl!=null)boss.fl=Math.max(boss.fl||0,.08);rawHit(e,x)};
  if(m.big){const c=e.pos.clone();shockwave(c,2.2,NSG,.35);shake=Math.max(shake,.14);for(const o of foes.slice())if(o!==e&&o.hp>0&&o.pos.distanceTo(c)<2.1)one(o,1.6);one(e,3)}else one(e,1);if(m.p.distanceTo(P.pos)<15)sfx('hit',{v:.4})}
 // место в строю: полукругом за спиной хозяина
 function nkPost(m,i,n){const a=P.face+PI+(n>1?(i-(n-1)/2)*.75:.5),r=1.75+(m.big?.5:0),x=P.pos.x+Math.sin(a)*r,z=P.pos.z+Math.cos(a)*r;return!blocked(x,z)&&!inProp(x,z,.2)&&los(P.pos,NKZ.set(x,0,z),1)?(m.pv||(m.pv=new V3())).set(x,0,z):P.pos}
 function nkTick(dt){if(NK.length&&(nkMt-=dt)<=0){nkMt=.6;nkMs=Math.max(1,mods().spd*.92)}
  for(let i=NK.length-1;i>=0;i--){const m=NK[i];if(!m)continue;if(m.lv!==lvl){const q=nkRec(m.big,nkSpot(P.pos,P.face+PI+(i-(NK.length-1)/2)*.9,1.8),m.k,1);q.max=m.max;q.hp=m.hp;q.life=Math.max(m.life,6);q.tt=i*.07;q.o.rotation.y=P.face;NK[i]=q;continue}m.life-=dt;if(m.life<=0||P.dead){nkDie(m);continue}
   const rage=nkR>TT||m.rt>TT;if(m.up>0){nkShow(m,dt,false,m.dv,rage);continue}
   m.cd-=dt*(rage?2:1);const dp=Math.hypot(P.pos.x-m.p.x,P.pos.z-m.p.z);if(dp>14)m.back=1;else if(dp<5)m.back=0;let tg=m.tg;if(tg&&!(tg.hp>0&&(tg===boss?!boss.dead:foes.includes(tg))&&tg.pos.distanceTo(P.pos)<14))tg=null;
   if((m.tt-=dt)<=0){m.tt=.35;const b=nkFoe(m);if(b&&b!==tg&&(!tg||b===P.lh||b.pos.distanceTo(m.p)+1.2<tg.pos.distanceTo(m.p)))tg=b}if(m.back)tg=null;if(tg!==m.tg){m.tg=tg;m.wt=0}
   let ds=0,fc=null;const sp=(m.big?4.4:5.3)*(rage?1.25:1)*nkMs;
   if(tg){const far=tg.pos.distanceTo(m.p),rc=tg===boss?(m.big?3.2:2.7):(m.big?1.8:1.25)+Math.max(0,bodyR(tg)-.5);if(far>rc&&!(m.wind>0)){ds=petStep(m,tg.pos,tg,sp,dt);if(m.wy!=null&&ds>.003)fc=m.wy;if((m.wt+=dt)>5){tg.npt=T+5;m.tg=null;m.wt=0}}else{m.wt=0;if(m.cd<=0&&!(m.wind>0)){m.cd=m.big?1.6:1.1;m.wd=m.wind=(m.big?.5:.34)*(rage?.65:1);m.ht=tg}}if(fc==null)fc=Math.atan2(tg.pos.x-m.p.x,tg.pos.z-m.p.z)}
   else{const q=nkPost(m,i,NK.length),l=Math.hypot(q.x-m.p.x,q.z-m.p.z),hv=Math.hypot(P.vel.x,P.vel.z);m.fol=l>1.1||hv>1.4&&l>.5?1:l<.35||hv<.7&&l<.6?0:m.fol;if(m.fol){ds=petStep(m,dp>5?P.pos:q,P,dp>7?sp*1.6:dp>3.4?sp*1.15:Math.max(2.4,Math.min(sp,hv*1.05)),dt);if(m.wy!=null&&ds>.003)fc=m.wy}else fc=P.face;m.lost=dp>9&&(m.sk>1||dp>18)?(m.lost||0)+dt:0;if(dp>32||m.lost>3.5){m.p.copy(nkSpot(P.pos,P.face+PI,1.8));m.lost=0;m.up=.6;nkOut(m.p,m.big)}}
   // не стоят друг в друге
   for(const o of NK)if(o!==m){const x=m.p.x-o.p.x,z=m.p.z-o.p.z,l=Math.hypot(x,z)||.01,w=m.big||o.big?1.15:.78;if(l<w){const s=(w-l)*Math.min(1,dt*7)*.5;slide(m.p,x/l*s,z/l*s)}}
   if(fc!=null)m.o.rotation.y=lerpA(m.o.rotation.y,fc,Math.min(1,dt*12));const w0=m.wind;nkShow(m,dt,ds>.004,m.dv.set(Math.sin(m.o.rotation.y),0,Math.cos(m.o.rotation.y)),rage);if(w0>0&&!(m.wind>0))nkHit(m,m.ht)}
  nkMates(dt)}
 // скелеты друга: здесь только их вид, удары считает хозяин
 function nkMates(dt){for(const H of CO.list){const L=H.dead?[]:H.mn||[],M=H.nks||(H.nks=[]);for(let i=M.length-1;i>=0;i--){const m=M[i];if(m.lv!==lvl){M.splice(i,1);NKM.delete(m)}else if(!L.some(a=>a[0]===m.k&&(a[4]&4?1:0)===m.big)){M.splice(i,1);NKM.delete(m);nkFall(m)}}
   for(const a of L){let m=M.find(q=>q.k===a[0]);if(!m){m=nkRec(a[4]&4?1:0,NKZ.set(a[1],0,a[2]),a[0],a[4]&2);m.o.rotation.y=a[3];M.push(m);NKM.add(m)}const x=a[1]-m.p.x,z=a[2]-m.p.z,l=Math.hypot(x,z),k=l>6?1:Math.min(1,dt*11);m.p.x+=x*k;m.p.z+=z*k;m.o.rotation.y=lerpA(m.o.rotation.y,a[3],Math.min(1,dt*11));m.max=100;m.hp=Math.max(1,a[5]);if(a[4]&1&&!m.at)m.wind=m.wd=m.big?.5:.34;m.at=a[4]&1;nkShow(m,dt,l>.05&&!(m.wind>0),m.dv.set(Math.sin(m.o.rotation.y),0,Math.cos(m.o.rotation.y)),a[4]&8)}}
  for(const m of NKM)if(m.lv!==lvl)NKM.delete(m);else if(!CO.list.some(H=>H.nks&&H.nks.includes(m))){NKM.delete(m);nkFall(m)}}
 // что видят друзья: номер, место, поворот, что делает, здоровье
 const nkSnap=()=>NK.map(m=>[m.k,r2(m.p.x),r2(m.p.z),r2(Math.atan2(Math.sin(m.o.rotation.y),Math.cos(m.o.rotation.y))),(m.wind>0?1:0)|(m.up>0?2:0)|(m.big?4:0)|(nkR>TT||m.rt>TT?8:0),Math.max(1,Math.round(m.hp/m.max*100))]);
 // ближайший скелет, на которого отвлёкся враг e, пока гонится за H: охотнее всего на того, кто его бьёт. a: питомец, которого он уже выбрал
 function nkFor(e,H,a){const o=H===P,L=o?NK:H.nks||[],old=e.nk;e.nk=null;if(!L.length||e.st!=='chase'||e.tnT>TT||e.taunt>0)return a;let b=null,bd=a?a.distanceTo(e.pos):e.pos.distanceTo(H.pos)-.5;for(const m of L){if(m.hp<=0||m.up>0)continue;const l=m.p.distanceTo(e.pos),d=l*(m===old?.8:1)*(m.big?.75:1)*((o?m.tg===e:l<2.2)?.5:1);if(d<bd){bd=d;b=m}}if(!b)return a;e.onPet=o?1:2;e.ptH=H;e.nk=b;return b.p}
 // ---- метка смерти: сильнее урон по врагу, слабее он сам. Погибшие под меткой встают скелетами ----
 function markIn(c,R0,t){const L=markAt(c,R0);for(const e of L)markOn(e,t);markSee(L,t);if(!L.length)floater(c.clone().add(new V3(0,.6,0)),'Никого','');return L}
 function markOn(e,t){const q=tal('mkt');e.mkT=TT+t;putSt('sund',e,t,20+tal('mkdm'));putSt('weak',e,t,15+tal('mkw'));if(e!==boss)aggro(e,P);if(q)dot(e,'soul',baseD()*q/100*t/8,t)}
 // помеченный погиб
 function markDie(e){if((e.mkT||0)<=TT||P.dead||e.D&&e.D.tot)return;const c=e.pos.clone().setY(0),q=tal('mks');soulsFx([e],P);later(.35,()=>{if(!P.dead)nkRaise(nkSpot(c,0,0),0,nkCap()+1,14)});if(q){const L=foes.filter(o=>o!==e&&o.hp>0&&!((o.mkT||0)>TT)&&!(o.D&&o.D.tot)&&o.pos.distanceTo(c)<4.5).slice(0,5);if(L.length){for(const o of L){markOn(o,q);puff(lvl,c.clone().lerp(o.pos,.5).setY(GH(c.x,c.z)+.9),NSG,.5,1.4,.5,.4)}markSee(L,q);CO.push('fd',9,r2(c.x),r2(c.z),4.5,r2(q))}}}
 // жатва: души лечат, с талантом складываются в щит
 function reapHeal(n){if(!(n>0)||P.dead)return;const k=Math.min(8,n);healMe(P.max*.04*k);const q=tal('hsh');if(q)shield(P.max*q/100*k,8,NSG)}
