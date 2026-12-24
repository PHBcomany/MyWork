 // цель босса: ближайший живой герой, меняется не чаще раза в четыре секунды
 function bossT(b,dt){if(CO.list.length===0)return b.tg=P;b.tgT=(b.tgT||0)-dt;if(b.tg&&!b.tg.dead&&b.tgT>0&&CO.hs.includes(b.tg))return b.tg;b.tgT=4;
  let r=null,bd=1e9;for(const H of CO.hs){if(H.dead)continue;const d=H.pos.distanceTo(b.pos)*(Math.random()<.3?.6:1);if(d<bd){bd=d;r=H}}return b.tg=r||P}
 // что происходит в конце каста, у каждого игрока со своим героем
 const CF={pulse(b){const g=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:0xff7a2a,transparent:true,opacity:.9,side:THREE.DoubleSide}));g.rotation.x=-PI/2;g.position.copy(b.pos).setY(.3);lvl.add(g);fx.push({m:g,t:0,d:.5,f:(o,k)=>{o.scale.setScalar(.5+k*7.5);o.material.opacity=.9*(1-k)}});
   shake=.7;if(b.pos.distanceTo(P.pos)<7.5){const ev=evade();if(ev)floater(P.pos,ev,'heal');else hurtP((18+F)*(b.rage?3:1))}},
  storm(b){shake=1;for(let i=0;i<30;i++){const a=i/30*PI*2;burst(lvl,b.pos.clone().add(new V3(Math.cos(a)*rnd(1,9),.3,Math.sin(a)*rnd(1,9))),b.bk.lv,2,2,4,.14,.8)}const ev=P.inv>0;if(ev)floater(P.pos,'Уклонение','heal');else hurtP((30+F*1.5)*(b.rage?3:1)*1.4)},none(){}};
 function bossSlam(p){const r=new THREE.Mesh(new THREE.CircleGeometry(3,32),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.25}));r.rotation.x=-PI/2;r.position.copy(p).setY(.05);lvl.add(r);if(boss.sl)lvl.remove(boss.sl.m);boss.sl={t:0,p:p.clone(),m:r};if(CO.own)CO.push('sl',r2(p.x),r2(p.z))}
 function bossSwipe(a){const b=boss,cn=new THREE.Mesh(new THREE.CircleGeometry(5.2,24,0,PI*.62),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));
  cn.rotation.x=-PI/2;cn.rotation.z=a-PI/2-PI*.31;cn.position.copy(b.pos).setY(.06);lvl.add(cn);if(b.sw)lvl.remove(b.sw.m);b.sw={t:0,a,m:cn};if(CO.own)CO.push('sw',r2(a))}
 function updBoss(dt){const b=boss,u=b.o.userData,own=CO.own,H=own?bossT(b,dt):P,dM=b.pos.distanceTo(P.pos),d=own?b.pos.distanceTo(H.pos):dM,hd=H.dead;if(d<16)b.agg=1;const dg=b.agg?Math.min(d,13.9):d,dir=H.pos.clone().sub(b.pos);dir.y=0;b.ph+=dt;
  const hk=b.hp/b.max,ph=own?Math.max(b.phase||1,hk<.3?3:hk<.7?2:1):b.q?b.q.ph:b.phase||1,BR=b.rage?3:1;
  if(own)bossMech(b,dt,d,ph,H);
  if(ph!==b.phase){b.phase=ph;$('#bph').textContent=`· фаза ${ph}`;if(ph>1){shake=.9;b.cast=null;$('#bcast').classList.remove('on');b.sl&&(lvl.remove(b.sl.m),b.sl=null);burst(lvl,b.pos.clone().setY(2),0xff5a2a,40,5,6,.18,1.2);
    if(ph===2){toast(`Фаза 2 (70%): ${b.bk.addN.toLowerCase()} лечат босса, сбивайте «${b.bk.storm}» уроном!`);if(own)for(let k=0;k<3;k++){const a=k/3*PI*2,p=b.pos.clone().add(new V3(Math.cos(a)*4.5,0,Math.sin(a)*4.5));if(cell(p.x,p.z))addFoe(k?pick(B.mobs):b.bk.add,p,true)}}
    else toast('Фаза 3 (30%): камнепад и Обвал свода, ищите зелёный круг!')}}
  const spd=(ph===3?1.45:1)*(b.rage?1.6:1),busy=b.sl||b.sw||b.cast||b.stun>0;let walking=false;
  if(own){if(!hd&&dg<16&&!busy)b.o.rotation.y=lerpA(b.o.rotation.y,Math.atan2(dir.x,dir.z),dt*6);walking=!hd&&dg<16&&d>2.6&&!busy;if(walking){dir.normalize();b.pos.addScaledVector(dir,1.6*spd*dt)}}
  else if(b.q){const dx=b.q.x-b.pos.x,dz=b.q.z-b.pos.z,L=Math.hypot(dx,dz);if(b.en>0)b.en=Math.max(0,b.en-dt);bossTxt(b,ph);if(L>3.5){burst(lvl,b.pos.clone().setY(1.5),0xb05aff,30,3,3,.12,.7);b.pos.set(b.q.x,0,b.q.z);burst(lvl,b.pos.clone().setY(1.5),0xb05aff,30,3,3,.12,.7);shake=.6}else{const k=Math.min(1,dt*9);b.pos.x+=dx*k;b.pos.z+=dz*k;walking=L>.05&&!busy}b.o.rotation.y=lerpA(b.o.rotation.y,b.q.r,Math.min(1,dt*8));if(b.stun>0)b.stun-=dt}
  if(walking){const st=Math.sin(b.ph*5*spd);u.bd.rotation.z=st*.06;if(Math.abs(st)>.98&&!b.st){b.st=1;shake=Math.max(shake,.12);burst(lvl,b.pos.clone().setY(.1),0x5a5462,4,1.5,1.5,.12,.5)}if(Math.abs(st)<.9)b.st=0}else u.bd.rotation.z*=.9;
  b.o.position.copy(b.pos);u.bd.position.y=Math.sin(T*2)*.05;u.core.material.emissiveIntensity=(ph>1?3:2)+Math.sin(T*(ph>1?10:6))*.8;
  let aL=walking?Math.sin(b.ph*5)*.4:0,aR=-aL,lean=walking?.08:0;const wk2=walking?Math.sin(b.ph*5*spd):0;
  if(own){b.rk=(b.rk==null?2:b.rk)-dt;if(b.agg&&d>7.5&&b.rk<=0&&!busy&&!hd){b.rk=ph===3?1.6:2.4;bossThrow(dir.clone().setY(0).normalize(),(10+F*.6)*BR)}}
  if(b.thr>0){b.thr-=dt;aR=-2.4*Math.sin(Math.min(1,b.thr/.45)*PI);lean=-.1}
  // аура жара во 2 и 3 фазе
  b.aura.visible=ph>1;if(ph>1){b.aura.position.copy(b.pos).setY(.07);b.aura.rotation.z+=dt;b.aura.material.opacity=.25+Math.sin(T*5)*.08;if(Math.random()<dt*15){const a=rnd(0,PI*2),r=rnd(.5,3);burst(lvl,b.pos.clone().add(new V3(Math.cos(a)*r,.1,Math.sin(a)*r)),0xff6a2a,1,.2,2,.08,.6,-1)}
   if(!P.dead&&dM<3.1&&P.y<.3){b.at-=dt;if(b.at<=0){b.at=.5;hurtP(3+F*.25,'lava')}}}
  if(own){
   // пульс жара: кастуется, надо прыгнуть или сделать рывок
   b.pc-=dt;if(b.pc<=0&&!busy&&!hd&&dg<14){b.pc=ph===3?7:10;castB('Пульс жара: прыгайте!',1.5,'pulse')}
   // огненные лужи под героем
   b.pl-=dt;if(ph>1&&b.pl<=0&&!b.cast){b.pl=ph===3?6:8;for(let k=0;k<3;k++){const p=H.pos.clone().add(new V3(rnd(-2.5,2.5),0,rnd(-2.5,2.5)));if(cell(p.x,p.z))addZone(p,1.5,1.1,'pool',4+F*.3,6)}}
   // камнепад
   b.rf-=dt;if(ph===3&&b.rf<=0){b.rf=4;for(const q of CO.hs)if(!q.dead)addZone(q.pos.clone(),1.4,1.2,'rock',16+F);for(let k=0;k<5;k++){const p=b.pos.clone().add(new V3(rnd(-9,9),0,rnd(-9,9)));if(cell(p.x,p.z))addZone(p,1.4,1.2,'rock',16+F)}}}
  if(b.cast){const c=b.cast;c.t+=dt;const k=Math.min(1,c.t/c.d);aL=aR=-2.6*ease(Math.min(1,k*1.5));u.bd.position.y+=.25*k;$('#bcast i').style.width=k*100+'%';if(Math.random()<dt*20)burst(lvl,b.pos.clone().setY(2.6),0xff8a3a,1,1,2,.1,.5,-1);if(c.t>=c.d){b.cast=null;$('#bcast').classList.remove('on');CF[c.f](b)}}
  if(own){b.cd-=dt;if(b.cd<=0&&!busy&&!hd&&dg<14)bossSlam(H.pos)}
  if(b.sl){const s=b.sl;s.t+=dt*spd;const k=Math.min(1,s.t/1.3);s.m.material.opacity=.15+k*.45;s.m.scale.setScalar(.6+.4*k);
   if(k<.75){aL=aR=-2.8*ease(k/.75);lean=-.22*ease(k/.75);u.bd.position.y+=.6*ease(k/.75);if(own)b.pos.lerp(s.p,dt*1.2)}else{const e=(k-.75)/.25;aL=aR=lerp(-2.8,.5,e);lean=lerp(-.22,.35,e);u.bd.position.y+=.6*(1-e)}
   if(s.t>1.3){if(P.pos.distanceTo(s.p)<3){const ev=evade();if(ev)floater(P.pos,ev,'heal');else hurtP((26+F)*BR)}shake=1;hitstop=.08;for(let a=0;a<24;a++){const v=new V3(Math.cos(a/24*PI*2),0,Math.sin(a/24*PI*2));burst(lvl,s.p.clone().addScaledVector(v,rnd(.5,2.8)).setY(.2),pick([0x5a5462,0xff7a3a]),1,1,4,.18,.8)}lvl.remove(s.m);b.sl=null;b.cd=ph===3?2.4:3.2}}
  if(own&&!b.sl&&!b.sw&&!b.cast&&!(b.stun>0)&&d<4.6&&!hd){b.mcd=(b.mcd||0)-dt;if(b.mcd<=0)bossSwipe(b.o.rotation.y)}
  if(b.sw){b.sw.t+=dt*spd;const k=b.sw.t/1.1;b.sw.m.material.opacity=.15+.4*Math.min(1,k);aR=k<.7?-1.8*ease(k/.7):lerp(-1.8,.8,Math.min(1,(k-.7)/.3));lean=k<.7?-.12:.2;u.aR.rotation.z=k<.7?-.8*k:-.56;
   if(k>=1){const v=P.pos.clone().sub(b.pos),da=Math.abs(((Math.atan2(v.x,v.z)-b.sw.a+PI*5)%(PI*2))-PI);
    if(v.length()<5.4&&da<PI*.31){const ev=evade();if(ev)floater(P.pos,ev,'heal');else hurtP((20+F)*BR)}shake=Math.max(shake,.5);burst(lvl,b.pos.clone().add(new V3(Math.sin(b.sw.a)*3,.3,Math.cos(b.sw.a)*3)),0xff6a2a,18,4,3,.12,.6);lvl.remove(b.sw.m);b.sw=null;b.mcd=ph===1?2.2:1.6;u.aR.rotation.z=0}}
  const km=Math.min(1,dt*13);u.aL.rotation.x+=(aL-u.aL.rotation.x)*km;u.aR.rotation.x+=(aR-u.aR.rotation.x)*km;u.bd.rotation.x+=(lean-u.bd.rotation.x)*km*.7;
  if(u.lL){u.lL.rotation.x+=(wk2*.55-u.lL.rotation.x)*km;u.lR.rotation.x+=(-wk2*.55-u.lR.rotation.x)*km}if(u.hd){const ht=b.cast?-.35:b.sl?.15:Math.sin(T*1.3)*.05;u.hd.rotation.x+=(ht-u.hd.rotation.x)*km;u.hd.rotation.y+=(Math.sin(T*.7)*.15-u.hd.rotation.y)*km*.3}
  if(b.fl>0){b.fl-=dt;flash(b.mats,0xffffff,Math.max(0,b.fl)/.15*1.2);if(b.fl<=0)flash(b.mats,0,0)}
  return dM<14}
 function bossThrow(dv,dmg){const b=boss;b.thr=.45;sfx('rock');eshot(b.pos.x,2.2,b.pos.z,dv,11,dmg,3.2,b.bk.core,1);burst(lvl,b.pos.clone().setY(2.6),b.bk.core,10,2,2,.1,.5)}
 // вражеский снаряд: летит у всех игроков одинаково, попадание каждый проверяет для своего героя
 function eshot(x,y,z,dir,sp,dmg,life,col,big){const m=big?vprop(VB().b(-2,-2,-2,4,4,4,0),.12,G(col,2.2)):vprop(VB().b(-1,-1,-1,3,3,3,0),.1,G(col,2.6));m.position.set(x,y,z);lvl.add(m);eshots.push({m,dir,sp,dmg,life});if(CO.own)CO.push('s',r2(x),y,r2(z),r2(dir.x),r2(dir.z),sp,r2(dmg),life,col,big?1:0)}
