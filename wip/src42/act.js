 // ---- удары и умения. A: кто бьёт, свой герой или друг. Урон считает только тот, кто бьёт, у остальных это картинка ----
 const boltK=(id,i)=>({mage:i===0?'ice':'chain',priest:i===0?'light':'beam',hunter:i===4?'poison':'arrow',paladin:'hammer',rogue:'dagger'}[id]||'orb');
 const buffV=k=>[(k==='spd'?8:10)*1.15,k==='def'?.65:1.35];
 function novaFx(A,r,col){const g=new THREE.Mesh(new THREE.RingGeometry(.85,1,16),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:THREE.DoubleSide})),c0=A.pos.clone().setY(.3);g.rotation.x=-PI/2;
  addFx(g,.45,(o,k)=>{o.position.copy(c0);o.scale.setScalar(.2+ease(k)*r);o.material.opacity=.9*(1-k)});for(let a=0;a<16;a++){const v=new V3(Math.cos(a/16*PI*2),0,Math.sin(a/16*PI*2));burst(lvl,A.pos.clone().addScaledVector(v,1).setY(.4),col,1,r*2,2,.14,.5,2)}}
 function healFx(A){const g=cyl(.9,.9,3,new THREE.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.35}),4);addFx(g,.7,(o,k)=>{o.position.copy(A.pos).setY(1.5);o.material.opacity=.35*(1-k);o.scale.set(1-k*.5,1,1-k*.5);o.rotation.y+=.05});burst(lvl,A.pos.clone().setY(.3),0x9bff8a,16,1.2,4,.1,1,-1)}
 function buffFx(A,kind){const bc={atk:0xff6a3a,def:0x6ab0ff,spd:0x7aff9a}[kind];
  for(let k=0;k<3;k++)later(k*.12,()=>{const g=new THREE.Mesh(new THREE.TorusGeometry(.7,.05,6,32),new THREE.MeshBasicMaterial({color:bc,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));g.rotation.x=-PI/2;addFx(g,.7,(o,kk)=>{o.position.copy(A.pos).setY(.2+kk*2.2);o.scale.setScalar(1.3-kk*.6);o.material.opacity=.9*(1-kk)})});
  burst(lvl,A.pos.clone().setY(.3),bc,22,1.4,3.5,.1,.9,-1.2);if(A===P&&CP)burst(lvl,CP.p.clone().setY(.5),bc,12,1,2,.08,.7,-1)}
 function debuffFx(A,kind){const R0=kind==='sleep'?6:7,dc=kind==='sleep'?0x9a8aff:0xd04aff;
  for(let w=0;w<3;w++)later(w*.15,()=>{const g=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:dc,transparent:true,opacity:.8,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));g.rotation.x=-PI/2;addFx(g,.6,(o,kk)=>{o.position.copy(A.pos).setY(.15);o.scale.setScalar(.3+ease(kk)*R0);o.material.opacity=.8*(1-kk)})})}
 function addTree(p){const o=new THREE.Group(),tm=new THREE.Mesh(treeGeo(1),VMS);tm.scale.setScalar(.5);o.add(tm);const ring=new THREE.Mesh(new THREE.RingGeometry(3.8,4,48),new THREE.MeshBasicMaterial({color:0x9aff6a,transparent:true,opacity:.5,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));ring.rotation.x=-PI/2;ring.position.y=.07;o.add(ring);
  o.position.copy(p).setY(GH(p.x,p.z));o.scale.setScalar(.01);lvl.add(o);trees.push({o,p,t:10,tm,ring});floater(p.clone().add(new V3(0,2,0)),'Древо жизни','heal');burst(lvl,p.clone().setY(.3),0x9aff6a,24,2,3,.1,.9,-1)}
 function addThorns(c0,dmg,vis){const g=new THREE.Group();
  for(let k=0;k<26;k++){const a=rnd(0,PI*2),r=Math.sqrt(Math.random())*3.3,t=vprop(VB().b(0,0,0,1,6,1,0x3e5a22).b(0,2,1,1,3,1,0x4a6a2a).s(1,1,0,0x5a8a3a).s(-1,3,0,0x5a8a3a).s(1,4,1,0xc8b890).s(-1,2,1,0xc8b890).s(0,6,0,0xd04a3a).s(0,5,-1,0xc8b890).s(1,5,0,0x6ac03a),1/10);t.position.set(Math.cos(a)*r,-.3,Math.sin(a)*r);t.rotation.set(rnd(-.4,.4),rnd(0,6),rnd(-.4,.4));t.scale.setScalar(rnd(.8,1.6));g.add(t)}
  const fl=new THREE.Mesh(new THREE.CircleGeometry(3.5,32),new THREE.MeshBasicMaterial({color:0x3a6a22,transparent:true,opacity:.35,depthWrite:false}));fl.rotation.x=-PI/2;fl.position.y=.05;g.add(fl);{const rg=new THREE.Mesh(new THREE.RingGeometry(3.35,3.5,48),new THREE.MeshBasicMaterial({color:0xd04a3a,transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}));rg.rotation.x=-PI/2;rg.position.y=.07;g.add(rg)}g.position.copy(c0).setY(GH(c0.x,c0.z));lvl.add(g);floater(c0.clone().add(new V3(0,1,0)),'Колючие заросли','');thz.push({g,p:c0,t:6,tick:0,dmg,vis})}
 function attack(){if(paused||P.dead||P.acd>0||cur!==views.dungeon||P.dodge>0)return;const mel=C.ba==='melee',ai=aim(mel?3.5:12,!mel),wt=wkT(),wr=(S.eq.weapon&&S.eq.weapon.r)|0;P.face=ai.a;P.lock=.3;P.acd=(mel?.45:.55)*(wt.sp||1);sfx(mel?'swing':'shoot');P.gather=null;
  const dmg=dmgBase()*.75*mods().atk*gearMul()*(wt.dm||1),u=P.h.userData,now=P.ctime||0;if(now-(u.lastAt||-9)>1.25)u.cmb=2;u.lastAt=now;
  if(mel){u.cmb=((u.cmb||0)+1)%3;u.alt=u.cmb;u.sw=.34;const fin=u.alt===2,Rr=(wt.r||1)*(1+tal('aoep')/100),sc=wr>=2?RTRIM[wr]:(fin?0xffe0a0:0xfff0d0);CO.push('at',0,u.alt,r2(P.face),r2(Rr),sc,fin&&(wt.spin||C.id==='rogue')?1:0);
   later(.1*(wt.sp||1),()=>{slash(fin?.42:.3,(fin?2.6:2.2)*Rr,sc);if(fin&&wt.spin){u.spin=.4;slash(.5,2.8*Rr,sc)}else if(fin&&C.id==='rogue')u.spin=.4;
    const H=hitArea((fin?2.8:2.4)*Rr,fin&&wt.spin?-1.01:(fin?.1:.3),dmg*(fin?1.5:1));
    H.forEach(e=>{wProc(e,dmg);if(fin&&wt.stun&&e.hp>0){e.stun=Math.max(e.stun||0,.9);if(!CO.own)CO.hit(e.id,0,2);floater(e.pos,'Оглушён','')}if(fin&&e.kb)e.kb.multiplyScalar(1.6)});
    if(fin){shake=Math.max(shake,.22);shockwave(P.pos,2.6*Rr,sc,.4);burst(lvl,P.pos.clone().setY(.15),0xb8a890,10,3,1.2,.09,.45);if(H.length)floater(P.pos,'Комбо!','crit')}})}
  else{const hun=C.id==='hunter';u.cs=hun?.5:.32;u.csD=u.cs;u.rc=((u.rc||0)+1)%3;const emp=u.rc===0,K=BASEK[C.id]||'orb',sz=.13*(wt.big?1.4:1)*(emp?1.5:1),col=wr>=2&&!emp?RTRIM[wr]:fxCol(),spd=(K==='wave'?13:18)*(wt.big?.9:1);CO.push('at',1,emp?1:0,r2(P.face),r2(sz),col,spd);
   if(emp)magicCircle(P.pos.clone(),1,.5,false);
   later(hun?.29:.08,()=>{shoot(ai.t,dmg*(emp?1.5:1),col,sz,spd,K);const sh=shots[shots.length-1];if(sh){sh.pr=1;sh.emp=emp}if(emp)burst(lvl,P.pos.clone().setY(1.2),fxCol(),10,2.5,2,.08,.35)})}}
 function cast(i){if(paused||P.dead||cur!==views.dungeon||P.cd[i]>0)return;const s=C.sk[i],t=s[3],cost=skCost(s);if((P.mp||0)<cost){floater(P.pos,'Нет маны','hurt');return}P.mp-=cost;sfx('c_'+C.id,{i});if(C.id==='druid')leafSwirl();
  const m=mods(),dmg=dmgBase()*(+s[4]||1)*m.atk*gearMul(),col=fxCol(),u=P.h.userData,fw=L=>P.pos.clone().add(new V3(Math.sin(P.face)*L,0,Math.cos(P.face)*L));P.gather=null;castRune(col,['heal','buff','debuff','nova','tree','root','thorns'].includes(t)||s[2]>=10);
  P.cd[i]=s[2]*(1-tal('cdr')/100);const ai=aim(12);let c1=P.pos.clone();if(!['heal','buff','debuff','tree','root'].includes(t)){P.face=ai.a;P.lock=.35}
  if(t==='arc'){u.alt=1;u.sw=.34;later(.1,()=>{slash(.45,2.8,col);hitArea(3,.05,dmg);shake=Math.max(shake,.25)})}
  if(t==='nova'){u.hi=.5;later(.25,()=>{const r=s[4]>2?4.5:3.4;novaFx(P,r,col);hitArea(r,null,dmg);shake=Math.max(shake,s[4]>2?.6:.3)})}
  if(t==='bolt'){u.cs=.32;const a2=aim(14,true);P.face=a2.a;const K=boltK(C.id,i);later(.1,()=>K==='chain'?chainLightning(a2.t,dmg):K==='beam'?lightBeam(dmg):shoot(a2.t,dmg,col,.26,K==='ice'?20:15,K))}
  if(t==='heal'){u.hi=.5;if(P.curse>0){P.curse=0;floater(P.pos,'Проклятие снято','heal')}const a=Math.min(P.max-P.hp,P.max*.3*s[4]);P.hp+=a;floater(P.pos,'+'+Math.round(a),'heal');if(S.cpet)healCP(S.cpet.max*.3*s[4]);healFx(P)}
  if(t==='root'){u.hi=.5;const big=s[4]>2,a2=aim(12,true),c0=big?P.pos.clone():(a2.t?a2.t.pos.clone():fw(5)),R0=big?7:3.2,dur=big?2.5:3;c1=c0;
   rootsFx(c0,R0,big?26:12);for(const e of foes.slice()){if(e.hp<=0||e.pos.distanceTo(c0)>R0)continue;e.root=dur;aggro(e,P);hurtFoe(e,dmg);rootOn(e,dur)}if(boss&&!boss.dead&&boss.pos.distanceTo(c0)<R0+1.5){floater(boss.pos.clone().add(new V3(0,2.5,0)),'Корни','');hurtBoss(dmg)}shake=Math.max(shake,big?.5:.2)}
  if(t==='vine'){u.cs=.32;const a2=aim(5,true);P.face=a2.a;later(.1,()=>{slash(.4,4.6,0x7ad04a);vineWhip(P.face);for(let k=0;k<3;k++){const a=P.face+(k/2-.5)*1.1;later(.12+k*.05,()=>rootSpike(P.pos.clone().add(new V3(Math.sin(a)*3.6,0,Math.cos(a)*3.6)),.5,.8))}hitArea(4.8,.08,dmg)})}
  if(t==='tree'){u.hi=.5;const p=fw(1.2);if(!cell(p.x,p.z))p.copy(P.pos);c1=p;addTree(p)}
  if(t==='thorns'){u.hi=.5;const a2=aim(10,true);c1=a2.t?a2.t.pos.clone():fw(4);addThorns(c1,dmg,0)}
  if(t==='buff'){u.hi=.5;P.bf=P.bf||{};P.bf[s[4]]=buffV(s[4]);if(s[4]==='spd')P.dcd=0;floater(P.pos.clone().add(new V3(0,.8,0)),s[0],'crit');buffFx(P,s[4])}
  if(t==='debuff'){u.hi=.5;const n=debuffOn(P,s[4]);debuffFx(P,s[4]);if(!n)floater(P.pos.clone().add(new V3(0,1,0)),'Рядом нет врагов','')}
  CO.push('ca',i,r2(P.face),r2(c1.x),r2(c1.z));
  if(t==='dash'){const dx=Math.sin(P.face),dz=Math.cos(P.face);P.inv=Math.max(P.inv,.25);for(let k=0;k<20;k++){const nx=P.pos.x+dx*.25,nz=P.pos.z+dz*.25;if(blocked(nx,nz))break;burst(lvl,P.pos.clone().setY(rnd(.3,1.5)),col,1,.3,.5,.12,.4,0);P.pos.x=nx;P.pos.z=nz}
   u.sw=.34;if(s[4]>.8)hitArea(2.4,null,dmg)}}
