 // ===== Боевой питомец: идёт у ноги, обходит стены, дерётся рядом с героем и возвращается к нему пешком =====
 // место у ноги: чуть позади и сбоку, с той стороны, где питомец уже идёт. Если там стена, то с другой стороны
 function heel(c){const s=Math.sin(P.face),o=Math.cos(P.face),k=(c.p.x-P.pos.x)*o-(c.p.z-P.pos.z)*s;if(!c.side||Math.abs(k)>.7)c.side=k<0?-1:1;
  for(const[a,b]of[[c.side*1.05,1.05],[-c.side*1.05,1.05],[0,1.5]]){const q=c.hl||(c.hl=new V3());q.set(P.pos.x+o*a-s*b,0,P.pos.z-s*a-o*b);if(!blocked(q.x,q.z)&&!inProp(q.x,q.z,.25)&&los(P.pos,q,1))return q}return P.pos}
 // шаг к точке g: по прямой, если дорога открыта, иначе по клеткам в обход стен к герою или врагу H. Ответ: сколько прошёл
 function petStep(c,g,H,v,dt){const p=c.p;let x=g.x-p.x,z=g.z-p.z;const L=Math.hypot(x,z);if(L<.05)return 0;x/=L;z/=L;if(c.blk>0)c.blk-=dt;unwall(p);
  if(c.blk>0||!los(p,g)){const d=pathDir(c,H);if(d){x=d.x;z=d.z}}
  const s=Math.min(v*dt,L),X=p.x,Z=p.z;if(slide(p,x*s,z*s))c.blk=.6;if(!(c.gst>0)){if(pushOut(p,.2,x*v,z*v,dt))c.blk=.6}else{c.gst-=dt;pushOut(p,.2,x*v,z*v,dt,1)}
  // стоит на месте, хотя должен идти: сначала обход по клеткам, потом шаг сквозь куст или камень
  if(c.sx==null||Math.hypot(p.x-c.sx,p.z-c.sz)>.45){c.sx=p.x;c.sz=p.z;c.sk=0}else if((c.sk+=dt)>.45){c.blk=Math.max(c.blk||0,1.2);if(c.sk>1)c.gst=.6}
  const m=Math.hypot(p.x-X,p.z-Z);if(m>.001){const w=Math.atan2(p.x-X,p.z-Z);c.wy=c.wy==null?w:lerpA(c.wy,w,dt*14)}return m}
 // кого бить: врага рядом с героем, до которого видно, а не того, кто за стеной
 function petFoe(c){let b=null,bd=1e9;for(const e of foes){if(e.hp<=0||e.npt>T)continue;const d1=e.pos.distanceTo(c.p),d2=e.pos.distanceTo(P.pos);if(d2>11||!(e.st==='chase'&&d1<10||d2<5))continue;const q=d1+d2*.5;if(q<bd&&(los(c.p,e.pos,1)||los(P.pos,e.pos,1))){bd=q;b=e}}
  return b||(boss&&!boss.dead&&boss.pos.distanceTo(P.pos)<12?boss:null)}
 // лапы идут в такт пройденному пути, тело чуть пружинит, хвост и голова живут своей жизнью
 function petPose(o,c,dt,ds,k,tg){const u=o.userData,S0=k==='bear'?.42:.46,am=c.am=(c.am||0)+((ds>.004?1:0)-(c.am||0))*Math.min(1,dt*10),v=ds/Math.max(dt,.001);c.wk=(c.wk||0)+ds*PI/(2*S0*1.12*.62);c.ph+=dt;legRun(u,c.wk,.72*am);
  const q=c.at>0?1-c.at/.34:0,b=c.at>0?Math.sin(q*PI):0;u.bd.position.y=am*Math.abs(Math.sin(c.wk))*.05+b*.16;u.bd.position.z=b*.42;u.bd.rotation.x=c.at>0?(q<.4?-.34*Math.sin(q/.4*PI):.26*Math.sin((q-.4)/.6*PI)):-.03*am*Math.min(1,v/6);
  u.tail.rotation.y=Math.sin(c.ph*(tg?5:am>.4?9:6.5))*(tg?.25:.5);let hy=0,hx=c.at>0?-.45*b:am>.3?.06:Math.sin(c.ph*.9)*.05;if(!tg&&am<.4){let w=Math.atan2(P.pos.x-c.p.x,P.pos.z-c.p.z)-o.rotation.y;w=Math.atan2(Math.sin(w),Math.cos(w));hy=Math.max(-.8,Math.min(.8,w));hx-=.1}
  const e=Math.min(1,dt*9);if(u.hd){u.hd.rotation.y+=(hy-u.hd.rotation.y)*e;u.hd.rotation.x+=(hx-u.hd.rotation.x)*Math.min(1,dt*(c.at>0?22:9))}}
 // питомец потерялся совсем: появляется рядом. В бою он приходит только своими лапами
 function petCome(c){burst(lvl,c.p.clone().setY(.5),0xc8beb2,8,1.5,1.5,.1,.5);c.p.copy(heel(c));unwall(c.p);c.lost=c.sk=c.back=0;c.blk=0;c.tg=null;burst(lvl,c.p.clone().setY(.5),0xc8beb2,10,1.5,1.5,.1,.5)}
 function updCP(dt){updBuffs(dt);updDruid(dt);if(!S.cpet){CP=null;return}if(S.cpet.ko){if(Date.now()<S.cpet.ko){if(CP&&CP.lv===lvl)lvl.remove(CP.o);CP=null;return}S.cpet.ko=0;S.cpet.hp=S.cpet.max*.5;toast(`${S.cpet.n} снова рядом с вами`)}if(!CP||CP.lv!==lvl){spawnCP();}if(S.cpet.hp<S.cpet.max)S.cpet.hp=Math.min(S.cpet.max,S.cpet.hp+S.cpet.max*.008*dt);const c=CP,D=c.D;c.cd-=dt;c.rc-=dt;if(c.hit>0)c.hit-=dt;if(c.at>0)c.at-=dt;
  const dp=Math.hypot(P.pos.x-c.p.x,P.pos.z-c.p.z);if((c.mt-=dt)<=0){c.mt=.6;c.ms=5.6*mods().spd}
  // герой уходит: питомец бросает драку и бежит за ним. Если герой стреляет издалека, питомец остаётся драться
  const aw=dp>5.5&&P.vel.x*(P.pos.x-c.p.x)+P.vel.z*(P.pos.z-c.p.z)>1.6*dp;c.aw=aw?(c.aw||0)+dt:Math.max(0,(c.aw||0)-dt*2);if(dp>12.5||c.aw>.5)c.back=1;else if(dp<3.4)c.back=0;
  let tg=c.tg;if(tg&&!(tg.hp>0&&(tg===boss?!boss.dead:foes.includes(tg))&&tg.pos.distanceTo(P.pos)<13))tg=null;
  if((c.tt-=dt)<=0){c.tt=.3;const b=petFoe(c);if(!tg||b&&b!==tg&&b.pos.distanceTo(c.p)+1.5<tg.pos.distanceTo(c.p))tg=b}
  if(P.dead||c.back)tg=null;if(tg!==c.tg){c.tg=tg;c.wt=0}
  let ds=0;const far=tg?tg.pos.distanceTo(c.p):0,reach=tg?(tg===boss?D.rng*1.8:D.rng+Math.max(0,bodyR(tg)-.5)):0;
  if(tg){if(far>reach){const v=Math.max(D.sp,c.ms*(far>5?1.15:.95));ds=petStep(c,tg.pos,tg,v,dt);
    // не может добраться: берёт другого врага
    if((c.wt+=dt)>5){tg.npt=T+5;c.tg=null;c.wt=0}}
   else{c.wt=0;if(c.cd<=0){c.cd=D.cd;c.at=.34;const tp=tg.pos;if(tg===boss)hurtBoss(D.dmg());else{hurtFoe(tg,D.dmg()*mods().atk*(P.petBuff&&P.petBuff.k==='atk'?P.petBuff.v:1));if(D.taunt)tg.taunt=3}burst(lvl,tp.clone().setY(.6),0xffffff,5,1.2,1,.07,.3)}}
   if(D.taunt&&c.rc<=0&&tg!==boss){c.rc=6;let n=0;for(const e of foes)if(e.hp>0&&e.pos.distanceTo(c.p)<6){e.taunt=4.5;aggro(e);n++}if(n){floater(c.p.clone().add(new V3(0,1.4,0)),'Рёв!','crit');shake=Math.max(shake,.15);for(let a=0;a<16;a++){const v=new V3(Math.cos(a/16*PI*2),0,Math.sin(a/16*PI*2));burst(lvl,c.p.clone().addScaledVector(v,1.2).setY(.4),0xffc070,1,1.5,.5,.1,.5)}}}
   c.o.rotation.y=lerpA(c.o.rotation.y,far>reach+.4&&ds&&c.wy!=null?c.wy:Math.atan2(tg.pos.x-c.p.x,tg.pos.z-c.p.z),dt*11)}
  else{const hv=Math.min(9,Math.hypot(P.vel.x,P.vel.z));c.fol=dp>2.5||hv>1.4&&dp>1.9?1:dp<1.35||hv<.7&&dp<2?0:c.fol;
   const want=c.fol?dp>9?c.ms*1.8:dp>5?c.ms*1.4:dp>2.9?c.ms*1.12:Math.max(2.4,hv):0;c.v=(c.v||0)+(want-(c.v||0))*Math.min(1,dt*(want?9:16));
   if(c.v>.25){ds=petStep(c,dp>4?P.pos:heel(c),P,c.v,dt);if(c.wy!=null&&ds>.003)c.o.rotation.y=lerpA(c.o.rotation.y,c.wy,dt*10)}else c.v=0}
  // помогаем, только если питомец и правда потерялся
  c.lost=!tg&&dp>9&&(c.sk>1||dp>16)?(c.lost||0)+dt:Math.max(0,(c.lost||0)-dt);if(!P.dead&&(dp>34||c.lost>3.5))petCome(c);
  c.o.position.copy(c.p);c.gy=(c.gy||0)+(GH(c.p.x,c.p.z)-(c.gy||0))*Math.min(1,dt*14);c.o.position.y+=c.gy;petPose(c.o,c,dt,ds,S.cpet.k,tg);
  const fl=c.hit>0?1:0;if(fl!==c.fl){c.fl=fl;c.o.traverse(o=>{if(o.material&&o.material.emissive)o.material.emissive.setHex(fl?0x661111:0)})}}
 // детёныш кабана семенит за героем с другой стороны, стены тоже обходит
 function updCub(dt){const c=P.pet;if(!c.pos){c.pos=c.p;c.sk=c.am=c.v=0;c.side=1}const dp=Math.hypot(P.pos.x-c.p.x,P.pos.z-c.p.z),hv=Math.min(9,Math.hypot(P.vel.x,P.vel.z));c.fol=dp>2.3||hv>1.4&&dp>1.7?1:dp<1.2||hv<.7&&dp<1.8?0:c.fol;
  const sp=5.6*(CP?CP.ms/5.6||1:1.1),want=c.fol?dp>9?sp*1.8:dp>4?sp*1.35:dp>2.6?sp*1.1:Math.max(2,hv):0;c.v+=(want-c.v)*Math.min(1,dt*(want?9:16));let ds=0;if(c.v>.25){ds=petStep(c,dp>4?P.pos:heel(c),P,c.v,dt);if(c.wy!=null&&ds>.003)c.o.rotation.y=lerpA(c.o.rotation.y,c.wy,dt*10)}
  c.lost=dp>9&&(c.sk>1||dp>16)?(c.lost||0)+dt:0;if(!P.dead&&(dp>34||c.lost>3.5))petCome(c);
  c.hop+=ds*4.2+dt*2;c.o.position.copy(c.p);c.gy=(c.gy||0)+(GH(c.p.x,c.p.z)-(c.gy||0))*Math.min(1,dt*14);c.o.position.y=c.gy+(ds>.004?Math.abs(Math.sin(c.hop))*.05:0);pigGo(c.o,c.hop,ds>.004?1:0)}
