 function addPortal(p){const g=gateMesh(0,0x3fd8c8,0x9affee);g.position.copy(p);lvl.add(g);solid.push([p.x-1,p.z,.36],[p.x+1,p.z,.36]);
  const l=tl[5];l.visible=true;l.userData.fix=1;l.userData.s=null;l.color.setHex(0x4ae0d0);l.position.set(p.x,1.6,p.z+1.1);l.intensity=1.8;LTS.push({x:p.x,z:p.z+.6,y:1.4,c:0x4ae0d0,k:1.6,r:5.5,g:4});
  inter.push({p,r:1.9,label:'Портал в город (добыча сохранится)',act(){portalHome()},o:g})}
 // ступени уходят вниз от того края, к которому можно подойти
 function stairsAt(k){const m=propM('stairs'),p=cpos(k),op=(a,b)=>grid[k+b*N+a]&&!(lava&&lava[k+b*N+a])&&!(water&&water[k+b*N+a]);m.rotation.y=op(0,1)?0:op(1,0)?PI/2:op(-1,0)?-PI/2:PI;m.position.copy(p);m.castShadow=false;lvl.add(m);obst.push([p.x,p.z,1.02]);
  const c=Math.cos(m.rotation.y),s=Math.sin(m.rotation.y);for(const x of[-.87,.87])LTS.push({x:p.x+x*c+.87*s,z:p.z-x*s+.87*c,y:.85,c:0xffb04a,k:1.5,r:4.6,g:1.5});LTS.push({x:p.x-s*.6,z:p.z-c*.6,y:.2,c:0xffa040,k:1.1,r:3});return m}
 const addNode=(t,p)=>SV(1000+nodes.length,()=>addNode0(t,p));
 function addNode0(t,p){const g=new THREE.Group(),r=RES[t],k=r[2],n=nodes.length;
  if(PROP[t]){const m=propM(t,n);g.add(m);m.scale.setScalar(rnd(.95,1.15));m.rotation.y=rnd(-.6,.6);const D=PROP[t];if(D.l)LTS.push({x:p.x,z:p.z,y:D.l[1],c:D.l[0],k:D.l[2],r:D.l[3]})}
  else{const c=t==='cinder',b=propM(c?'cinB':'essB'),q=propM(c?'cinT':'essT');q.position.y=1;b.castShadow=false;g.add(b,q);LTS.push({x:p.x,z:p.z,y:.9,c:r[1],k:.9,r:3.2,g:2.2});g.userData.float=q}
  g.position.copy(p);lvl.add(g);
  const it={p,r:1.6,o:g,t,label:`Собрать: ${r[0]}`,act(){if(!it.off){const need=k==='mine'?'mine':k==='herb'?'herb':null;if(need&&!hasProf(need)){profNeed(need);return}P.gather={it,t:0,d:1.1,chip:0};P.face=Math.atan2(p.x-P.pos.x,p.z-P.pos.z)}}};nodes.push(it);inter.push(it)}
 // сундук босса: крышка на петлях, при открытии бьёт фонтан монет
 function bossChest(x,z){const ch=new THREE.Group(),lid=new THREE.Group(),l=propM('chestL');l.position.z=0;lid.position.set(0,10/16,-.5);lid.add(l);ch.add(propM('chestB'),lid);ch.position.set(x,0,z);lvl.add(ch);
  ch.userData.open=()=>{sfx('coin');const w=ch.position,o=new THREE.Object3D();fx.push({m:o,t:0,d:.55,f:(q,k)=>{lid.rotation.x=-1.95*(1-(1-k)**3)+Math.sin(k*PI)*.12},e(){}});for(let i=0;i<5;i++)later(.12+i*.13,()=>burst(lvl,w.clone().setY(.75),i&1?0xffe9a0:0xffc83a,9,1.6,5.6,.09,1.1,9));burst(lvl,w.clone().setY(.8),0xfff2c0,14,2.4,2.4,.07,.7,-.4)};return ch}
