 // ---- у ёлки: Дед Мороз, Снегурочка, мешок и шкатулка. По городу: семь потерянных шаров и снеговики ----
 if(NYR){const put=(v,s,x,y,z,r)=>{const m=vmesh(v,PRM,s);m.position.set(x,y,z);m.rotation.y=r||0;sc.add(m);return m},
   one=(id,x,z,f,nm,sz,r,act)=>{const n=addN(folk(id),new V3(x,.2,z),f,'ny');n.name=nm;n.m.userData.sz=sz;n.mk1=mkMark('!');n.mk1.position.set(-.1,(n.m.userData.top||2)+.35,0);n.mk1.visible=false;n.m.add(n.mk1);cC.push([x,z,.42]);inter.push({npc:n,p:n.m.position,r,label:'Поговорить: '+nm,act});return n};
  NYO.fr=one('frost',0,35.2,0,'Дед Мороз',1.12,2.6,()=>nyFrost());NYO.sg=one('snow',1.6,34.95,.15,'Снегурочка',1,1.9,()=>nySnegur());
  put(nySack(),1/18,-1.42,.2,34.95,.3);cC.push([-1.42,35,.5]);
  // шкатулка стоит на ящике, ёлочка на диске кружится, пока играет музыка
  {const x=-2.95,z=34.4,r=-.55,m=put(nyBox(),1/20,x,.2,z,r),d=vmesh(nyDisc(),PRM,1/20);d.position.set(0,11/20,.05);d.userData.dyn=1;m.userData.dyn=1;m.add(d);NYO.disc=d;NYO.bx=new V3(x,.2,z);cC.push([x,z,.6]);const it={p:new V3(x,0,z),r:1.75,act(){nyBoxGo()}};Object.defineProperty(it,'label',{get(){return NYO.box>0?'Музыкальная шкатулка: остановить':'Музыкальная шкатулка: завести'}});inter.push(it)}
  NYB.forEach((b,i)=>{const g=new THREE.Group(),q=nyPart(i),m=new THREE.Mesh(q.g,q.m);m.castShadow=true;g.userData.dyn=1;g.position.set(b[2],.95,b[3]);g.add(m);sc.add(g);NYO.orb.push({g,m,x:b[2],z:b[3],c:b[1],t:i*.7})});
  for(const[x,z,r,c]of NYM){const m=new THREE.Mesh(decG('snow',c,0),PRM);m.castShadow=m.receiveShadow=true;m.position.set(x,0,z);m.rotation.y=r;sc.add(m);cC.push([x,z,.55]);NYO.men.push([x,z])}}
