 // кого бить: ближайшего живого героя. Выбранного враг держится, пока другой не станет заметно ближе, обидчик притягивает сильнее
 function foeT(e){if(CO.list.length===0)return P;let b=null,bd=1e9;for(const H of CO.hs){if(H.dead)continue;let d=H.pos.distanceTo(e.pos);if(H===e.tg)d*=.75;if(H===e.hb)d*=.7;if(d<bd){bd=d;b=H}}return e.tg=b||P}
 // врага ведёт другой игрок: плавно двигаем его к присланному месту и показываем замах
 function showFoe(e,dt){const q=e.q,D=e.D;let moving=false,wk=0;
  if(q){const dx=q.x-e.pos.x,dz=q.z-e.pos.z,d=Math.hypot(dx,dz);if(d>5){if(D.blink)burst(lvl,e.pos.clone().setY(1),0x9ab0ff,16,2,2,.1,.6);e.pos.set(q.x,0,q.z);if(D.blink)burst(lvl,e.pos.clone().setY(1),0x9ab0ff,16,2,2,.1,.6)}else{const k=Math.min(1,dt*11);e.pos.x+=dx*k;e.pos.z+=dz*k;moving=d>.05}
   e.o.rotation.y=lerpA(e.o.rotation.y,q.r,Math.min(1,dt*11))}
  for(const k of['slow','vuln','root','stun','trap'])if(e[k]>0)e[k]-=dt;if(e.stun>0&&Math.random()<dt*2.5)floater(e.pos.clone().add(new V3(rnd(-.3,.3),.6,0)),'z','');
  if(e.tel>0){e.tel-=dt;e.hit=.05}if(e.wind>0){e.wind=Math.max(.001,e.wind-dt);wk=1-e.wind/D.wind}
  e.ph+=dt*(moving?9:3);if(e.o.visible||e.wind)animFoe(e,dt,moving,wk,new V3(Math.sin(e.o.rotation.y),0,Math.cos(e.o.rotation.y)));else e.o.position.copy(e.pos);if(gh)e.o.position.y+=GH(e.pos.x,e.pos.z)}
 // удар врага по моему герою
 function foeBite(e){if(e.pos.distanceTo(P.pos)<e.D.rng+.5){const ev=evade();if(ev)floater(P.pos,ev,'heal');else hurtP(e.dmg)}}
 function foeRam(e){const ev=evade();if(ev)floater(P.pos,ev,'heal');else{hurtP(e.dmg*1.5);P.vel.addScaledVector(P.pos.clone().sub(e.pos).setY(0).normalize(),8)}}
 function foeBlast(e){const D=e.D;for(let a=0;a<18;a++){const v=new V3(Math.cos(a/18*PI*2),0,Math.sin(a/18*PI*2));burst(lvl,e.pos.clone().addScaledVector(v,rnd(.4,D.aoe)).setY(.3),pick([0x8aff6a,0x6ad04a,0xc0ff9a]),1,.6,1.5,.16,.9,-.4)}
  if(e.pos.distanceTo(P.pos)<D.aoe){const ev=evade();if(ev)floater(P.pos,ev,'heal');else hurtP(e.dmg)}if(CP&&e.pos.distanceTo(CP.p)<D.aoe)hurtCP(e.dmg*.8);if(D.bomb){shake=Math.max(shake,.5);burst(lvl,e.pos.clone().setY(.6),0xff7a2a,30,4,5,.16,.8)}}
 function foeAttack(e,H){const D=e.D;
  if(D.ranged){sfx('eshot');eshot(e.pos.x,1.1,e.pos.z,(e.onPet&&CP?CP.p:H.pos).clone().sub(e.pos).setY(0).normalize(),7.5,e.dmg,2.4,D.shot||0xff7a2a);return}
  if(e.onPet&&CP&&!D.aoe){if(e.pos.distanceTo(CP.p)<D.rng+.6)hurtCP(e.dmg);return}
  if(D.aoe){CO.push('a',e.id);foeBlast(e);if(D.bomb){for(const o of foes.slice())if(o!==e&&o.pos.distanceTo(e.pos)<D.aoe)hurtFoe(o,e.dmg*.6);hurtFoe(e,(e.hp+1)*CO.k())}return}
  if(H===P)foeBite(e);else CO.push('a',e.id,H.peer);if(D.fly)e.flee=.8}
