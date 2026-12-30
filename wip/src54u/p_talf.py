# p_talf.py <вход> <выход> : действие талантов в бою
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'talf')
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()

# --- общие часы боя и временные усиления: их читают и движок героя, и бой
d.rep("const views={};let ANON=0,cur=null,paused=false,shake=0,hitstop=0;",
      "const views={};let ANON=0,cur=null,paused=false,shake=0,hitstop=0;\n// TT: часы боя, стоят на паузе и не сбрасываются на новом этаже. tbV: сила временного усиления героя, 0, если оно кончилось\nlet TT=0;const tbV=k=>{const b=P.tb&&P.tb[k];return b&&b.t>0?b.v:0};")
d.rep("function mods(){const m=modsB();m.spd*=1+Math.min(ANON?5:99,tal('spdp'))/100;return m}",
      "function mods(){const m=modsB();m.spd*=1+Math.min(ANON?5:99,tal('spdp'))/100;if(cur===views.dungeon)m.spd*=1+(tbV('wing')+tbV('wind'))/100;return m}")
d.rep("function inputDir(){let x=0,z=0,m=1;if(P.rs)return null;", "function inputDir(){let x=0,z=0,m=1;if(P.rs||P.iceT>TT)return null;")
d.rep("function jump(){if(!cur||!cur.walk||paused||ANON&&!cur.free()||P.dead||P.step||P.rs||",
      "function jump(){if(!cur||!cur.walk||paused||ANON&&!cur.free()||P.dead||P.step||P.rs||P.iceT>TT||")
d.rep("function dodge(){if(!cur||!cur.walk||paused||ANON&&!cur.free()||P.dead||P.step||P.rs||P.dcd>0||!P.h)return;",
      "function dodge(){if(!cur||!cur.walk||paused||ANON&&!cur.free()||P.dead||P.step||P.rs||P.iceT>TT||P.dcd>0||!P.h)return;")
d.rep("P.inv=.38;P.dcd=ANON?ANDC:Math.max(.45,DCD-tal('dcd'));", "P.inv=.38;P.ambT=TT+2.5;P.dcd=ANON?ANDC:Math.max(.45,DCD-tal('dcd'));")

# --- часы и перезарядка
d.rep("if(paused&&!co)return;TC+=dt;P.mp=Math.min(P.mmax||100,", "if(paused&&!co)return;TC+=dt;TT+=dt;P.mp=Math.min(P.mmax||100,")
d.rep("  const m=mods();P.cd=P.cd.map(v=>Math.max(0,v-dt));P.acd=Math.max(0,P.acd-dt);P.ctime=(P.ctime||0)+dt;P.lock-=dt;",
      "  const m=mods();cdTick(dt);P.acd=Math.max(0,P.acd-dt);P.ctime=(P.ctime||0)+dt;P.lock-=dt;")

# --- броня вещей, цель, урон по времени
d.rep("const armK=f=>{const k=50+8*(f-1);return k/(k+gstats().arm)};", "const armK=f=>{const k=50+8*(f-1);return k/(k+gstats().arm*(1+tal('armp')/100))};")
d.cut(" // таланты, которые смотрят на цель\n", " function addFoe0(t,p,alerted){",
""" // таланты, которые смотрят на цель
 const tgM=(e,b)=>{let m=1,q=tal('first');if(q&&!b&&e.hp>=e.max*.999)m+=q/100;q=tal('far');if(q&&Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)>5)m+=q/100;
  const st=(e.stun||0)>0;q=tal('ctl');if(q&&(st||e.root>0||e.slow>0||e.ctT>TT))m+=q/100;q=tal('rtv');if(q&&(e.root>0||e.rtT>TT))m+=q/100;q=tal('ven');if(q&&poisoned(e))m+=q/100;q=tal('tnd');if(q&&e.tnT>TT)m+=q/100;q=tal('deep');if(q&&st&&e.slpT>TT)m+=q/100;
  if(e.sundT>TT)m*=1+e.sundV/100;return b||e.D&&e.D.tot?m*(1+((BOSB[C.id]||1)-1)*(1+Math.max(0,45-F)/60)):m};
""")
d.rep("function clear(){clearParts();AUR.clear();BRN.clear();", "function clear(){clearParts();AUR.clear();DOT.clear();STQ.clear();FLD=[];SNL=[];")
d.rep(" const gearMul=()=>(1+gstats().dmg/40)*(1+tal('dmgp')/100);", " const gearMul=()=>(1+gstats().dmg/40)*(1+tal('dmgp')/100)*atkT();")
d.rep(" const critCh=()=>Math.min(.75,.1+(gstats().crit+tal('crit')+(wkT().crit||0))/100);",
      " const critCh=()=>Math.min(.75,.1+(gstats().crit+tal('crit')+(sgOn('atk')?tal('bfc'):0)+(wkT().crit||0))/100),critK=()=>1.8*(1+tal('critd')/100);")

# --- удар по врагу
d.rep("function hurtFoe(e,d){if(e.ar)return anOwn(e,d);if(e.hp<=0)return;d*=tgM(e);", "function hurtFoe(e,d){if(e.ar)return anOwn(e,d);if(e.hp<=0)return;d*=tgM(e)*kindM(e);")
d.rep("if(crit){d*=1.8;hitstop=Math.max(hitstop,.06)}if(e.hp/e.max<.3)", "if(crit){d*=critK();hitstop=Math.max(hitstop,.06)}if(e.hp/e.max<.3)")
d.rep("aggro(e,P);if(!e.D.tot&&Math.random()*100<tal('burn'))ignite(e,d);floater(e.pos,Math.round(d)+(crit?'!':''),crit?'crit':'');",
      "aggro(e,P);onHit(e,d,crit);floater(e.pos,Math.round(d)+(crit?'!':''),crit?'crit':'');")
d.rep("if(w)P.mp=Math.min(P.mmax||100,(P.mp||0)+(P.mmax||100)*w/100)}hitstop=Math.max(hitstop,.04);",
      "if(w)P.mp=Math.min(P.mmax||100,(P.mp||0)+(P.mmax||100)*w/100)}onKill(e);hitstop=Math.max(hitstop,.04);")
d.rep("d*=(boss.bdr||1)*tgM(boss,1);if(Math.random()*100<tal('burn'))ignite(boss,d);const crit=FCR>0||Math.random()<critCh();if(crit){d*=1.8;hitstop=Math.max(hitstop,.05)}",
      "d*=(boss.bdr||1)*tgM(boss,1)*kindM(boss);const crit=FCR>0||Math.random()<critCh();if(crit){d*=critK();hitstop=Math.max(hitstop,.05)}")
d.rep("hitFx(boss,crit,d);if(CO.own)bossTake(d);else{CO.hit(0,d,crit?1:0);boss.hp=Math.max(1,boss.hp-d/CO.k())}}",
      "hitFx(boss,crit,d);onHit(boss,d,crit);if(CO.own)bossTake(d);else{CO.hit(0,d,crit?1:0);boss.hp=Math.max(1,boss.hp-d/CO.k())}}")

# --- древо и заросли: время, сила, ширина
d.cut(" function updDruid(dt){", " const IMC={",
""" function updDruid(dt){for(let i=trees.length-1;i>=0;i--){const t=trees[i],T0=t.T||10,hl=t.hl||1;t.t-=dt;const k=Math.min(1,(T0-t.t)/.6);t.o.scale.setScalar(ease(k)*(t.t<.6?Math.max(0,t.t)/.6:1)+.01);t.ring.material.opacity=.45+Math.sin(TC*5)*.15;t.ring.rotation.y+=dt*.4;
   if(!P.dead&&P.pos.distanceTo(t.p)<4){P.hp=Math.min(P.max,P.hp+P.max*.04*hl*dt);if(Math.random()<dt*6)burst(lvl,P.pos.clone().setY(.4),0x9aff6a,2,.5,2,.08,.8,-1)}if(CP&&S.cpet&&CP.p.distanceTo(t.p)<4)S.cpet.hp=Math.min(S.cpet.max,S.cpet.hp+S.cpet.max*.04*hl*dt);
   if(Math.random()<dt*8){const a=rnd(0,PI*2);burst(lvl,t.p.clone().add(new V3(Math.cos(a)*rnd(0,3.8),.2,Math.sin(a)*rnd(0,3.8))),0xb0ff8a,1,.2,1.5,.07,.9,-1)}
   if(t.t<=0){const q=t.own&&!ANON?tal('fruit'):0;if(q){fruitFx(t.p);CO.push('fd',7,r2(t.p.x),r2(t.p.z),4,0);if(!P.dead&&P.pos.distanceTo(t.p)<4.5)healMe(P.max*q/100);if(CP&&CP.p.distanceTo(t.p)<4.5)healCP(S.cpet.max*q/100);CO.push('al',4,r2(t.p.x),r2(t.p.z),q)}lvl.remove(t.o);trees.splice(i,1)}}
  for(let i=thz.length-1;i>=0;i--){const z=thz[i],R0=z.r||3.5;z.t-=dt;z.tick-=dt;if(z.tick<=0){z.tick=.5;const go=()=>{for(const e of foes.slice())if(e.hp>0&&e.pos.distanceTo(z.p)<R0){if(!z.vis)hurtFoe(e,z.dmg);e.slow=Math.max(e.slow||0,1)}if(!z.vis&&boss&&!boss.dead&&boss.pos.distanceTo(z.p)<R0+1)hurtBoss(z.dmg)};if(z.vis)go();else hk('t',3,go)}if(z.t<=0)thz.splice(i,1)}}
 function fruitFx(p){const y=GH(p.x,p.z);wave(p,4.4,0x9aff6a,.6);pillar({pos:p},1.6,4.6,0x9aff6a,.8,.8);for(const c of[0xff5a4a,0xffb03a,0x9aff6a])orbit(lvl,{pos:p.clone(),y:0,gh:y},c,9,{k:0,fl:1,r0:.4,r1:3.4,w:3,y0:2.2,y1:.3,life:1,s:.22});sfx('gather')}
""")
d.rep("function addTree(p){const o=new THREE.Group()", "function addTree(p,T0,hl,own){T0=T0||10;const o=new THREE.Group()")
d.rep("trees.push({o,p,t:10,tm,ring});", "trees.push({o,p,t:T0,T:T0,hl:hl||1,own,tm,ring});")
d.cut(" function addThorns(c0,dmg,vis){", " // маг исчезает в столбе света",
""" function addThorns(c0,dmg,vis,z,T0){z=z||1;T0=T0||6;const N=22,Q=[];for(let i=0;i<N;i++){const a=i*2.4+rnd(-.2,.2),r=Math.sqrt((i+.5)/N)*3.2*z;Q.push({x:c0.x+Math.cos(a)*r,z:c0.z+Math.sin(a)*r,a:rnd(0,6),rx:rnd(-.18,.18),rz:rnd(-.18,.18),s:rnd(.85,1.3)*(z>1?1.15:1),t:r*.05})}
  props('thorn',N,T0,(o,i,k,t)=>{const q=Q[i],g=up1(t-q.t,.14),e=t>T0-.4?1-(t-T0+.4)/.4:1,b=1+.1*Math.max(0,Math.sin(t*4*PI+i))*(t%.5<.16?1:0);o.position.set(q.x,GH(q.x,q.z)-.1,q.z);o.rotation.set(q.rx+Math.sin(t*3+i)*.04,q.a,q.rz);o.scale.set(q.s,q.s*g*e*b+.001,q.s)});
  stain(c0,3.6*z,0x4a7a2a,T0);wave(c0,3.6*z,0x8ad84a,.5);const rg=flat(runeTex('druid')[0],0xc0563a);addFx(rg,T0,(o,k)=>{o.position.set(c0.x,GH(c0.x,c0.z)+.07,c0.z);o.scale.setScalar(3.5*z*Math.min(1,k*20));o.rotation.y=k*3;o.material.opacity=.5*(k>.93?(1-k)/.07:1)});
  for(let i=0;i<7;i++)later(i*.02,()=>{const q=Q[i*3];burst(lvl,new V3(q.x,GH(q.x,q.z)+.15,q.z),pick([0x6a5a3a,...leaves]),3,1.8,3.4,.13,.6,10)});floater(c0.clone().add(new V3(0,1,0)),'Колючие заросли','');thz.push({p:c0,t:T0,tick:0,dmg,vis,r:3.5*z})}
""")

# --- размер картинки у расширенных умений
d.rep("(A,c,h)=>{for(const[t,y,r,o]of[[.05,.5,3.2,1],[.17,1,3.5,1],[.32,.7,3.4,.85],[.46,1.3,2.8,.6]])later(t,()=>swipe(A,{a0:-1.3,a1:5.1,r,w:1.15,full:1,y,c:t>.2?OR:RD,d:.4,o}));orbit(lvl,A,[0xb0a08c,RD,OR],26,{k:0,r0:.9,r1:3.4,",
      "(A,c,h)=>{const Z=SKZ;for(const[t,y,r,o]of[[.05,.5,3.2,1],[.17,1,3.5,1],[.32,.7,3.4,.85],[.46,1.3,2.8,.6]])later(t,()=>swipe(A,{a0:-1.3,a1:5.1,r:r*Z,w:1.15,full:1,y,c:t>.2?OR:RD,d:.4,o}));orbit(lvl,A,[0xb0a08c,RD,OR],26,{k:0,r0:.9,r1:3.4*Z,")
d.rep("(A,c,h)=>{charge(A,[0xff7a2a,0xffc040],18,h*.6);meteorFx(c,h)},", "(A,c,h)=>{charge(A,[0xff7a2a,0xffc040],18,h*.6);meteorFx(c,h,SKZ)},")
d.rep("function meteorFx(c,h){const T=.44,", "function meteorFx(c,h,z){z=z||1;const T=.44,")
d.rep("runeAt(c,3.5,h+.25,0xff7a2a,0xffb040,'mage',.8);\n", "runeAt(c,3.5*z,h+.25,0xff7a2a,0xffb040,'mage',.8);\n")
d.rep("o.rotation.set(t*7,t*3,0);o.scale.setScalar(1.05);", "o.rotation.set(t*7,t*3,0);o.scale.setScalar(1.05*z);")
d.rep("later(h,()=>{slamFx(c,3.9,0xff7a2a,1.9);stain(c,2.9,0xffffff,2.6);wave(c,4.4,0xffd070,.32);", "later(h,()=>{slamFx(c,3.9*z,0xff7a2a,1.9*Math.min(1,z));stain(c,2.9*z,0xffffff,2.6);wave(c,4.4*z,0xffd070,.32);")
d.rep("(A,c,h)=>{leafSwirl(A);runeAt(c,3.2,h+.7,0x7ad04a,0xd8ff9a,'druid',.8);later(h,()=>rootsFx(c,3.2))},",
      "(A,c,h)=>{const Z=SKZ;leafSwirl(A);runeAt(c,3.2*Z,h+.7,0x7ad04a,0xd8ff9a,'druid',.8);later(h,()=>rootsFx(c,3.2*Z))},")
d.rep("function rootsFx(c,R0,n){const y=GH(c.x,c.z),big=R0>5;", "function rootsFx(c,R0,n){const y=GH(c.x,c.z),big=R0>5.5;")
d.rep("(A,c,h)=>{later(h*.4,()=>vineWhip(A));later(h*.7,()=>{swipe(A,{a0:1.35,a1:-1.4,r:4.7,w:1.5,", "(A,c,h)=>{const Z=SKZ;later(h*.4,()=>vineWhip(A,Z));later(h*.7,()=>{swipe(A,{a0:1.35,a1:-1.4,r:4.7*Z,w:1.5,")
d.rep("function vineWhip(A){const N=16;", "function vineWhip(A,z){z=z||1;const N=16;")
d.rep("r=.55+q*4.1*Math.min(1,k*5),a=A.face+sw", "r=.55+q*4.1*z*Math.min(1,k*5),a=A.face+sw")
d.rep("(A,c,h)=>{leafSwirl(A);runeAt(c,3.4,h+.4,0x7ad04a,0xc0563a,'druid',.8)},", "(A,c,h)=>{leafSwirl(A);runeAt(c,3.4*SKZ,h+.4,0x7ad04a,0xc0563a,'druid',.8)},")

# --- молния по большему числу врагов
d.rep("function chainLightning(t0,dmg){", "function chainLightning(t0,dmg,N0){N0=N0||4;")
d.rep("for(let k=0;k<4&&t;k++){const to=t.pos.clone()", "for(let k=0;k<N0&&t;k++){const kd=Math.max(.35,1-k*.2),to=t.pos.clone()")
d.rep("if(t===boss)hurtBoss(dmg*(1-k*.2));else hurtFoe(t,dmg*(1-k*.2));", "if(t===boss)hurtBoss(dmg*kd);else hurtFoe(t,dmg*kd);")

# --- снаряды: кто выпустил, насквозь, обратно, рикошет
d.rep(" function shoot(t,dmg,col,size,speed,kind,A){const vis=!!A;", " function shoot(t,dmg,col,size,speed,kind,A,o){const vis=!!A;")
d.rep("shots.push({m:b,t,col,dir:new V3(Math.sin(A.face),0,Math.cos(A.face)),dmg,life:1.4,sp:speed||16,vis})}",
      """shots.push(Object.assign({m:b,t,col,dir:new V3(Math.sin(A.face),0,Math.cos(A.face)),dmg,life:1.4,sp:speed||16,vis,ki:HK,si:SKI,K:kind,sz:size},o))}
 // снаряд попал по врагу: рикошет в соседа, счёт обычных попаданий
 function shotDone(s,e,b){if(s.vis||ANON)return;if(s.ki==='b')onBasic([e],e.pos,s.dmg);if(s.rico){let n=null,bd=7;for(const o of foes)if(o!==e&&o.hp>0){const l=o.pos.distanceTo(e.pos);if(l<bd){bd=l;n=o}}if(!n&&boss&&e!==boss&&nearBossAt(e.pos,8))n=boss;if(n){const f=P.face,p=e.pos;P.face=Math.atan2(n.pos.x-p.x,n.pos.z-p.z);shoot(n,s.dmg*s.rico,s.col,s.sz,s.sp,s.K,null,{ki:'',hs:new Set([e])});P.face=f;shots[shots.length-1].m.position.set(p.x,s.m.position.y,p.z)}}}
 // молот летит обратно к хозяину и бьёт ещё раз
 function shotBack(s){const f=P.face,p=s.m.position;P.face=Math.atan2(P.pos.x-p.x,P.pos.z-p.z);shoot({hp:1,pos:P.pos},s.dmg*s.rt,s.col,s.sz,s.sp*1.15,s.K,null,{pc:1,hm:1,ki:'',life:1.6});P.face=f;shots[shots.length-1].m.position.copy(p)}""")
d.cut("   let hit=false;for(const e of foes)if(e.pos.distanceTo(s.m.position.clone().setY(0))<(s.m.userData.kind==='wave'?1.1:.8))", "  for(let i=fx.length-1;i>=0;i--){const f=fx[i];",
"""   let hit=s.hm&&Math.hypot(s.m.position.x-P.pos.x,s.m.position.z-P.pos.z)<.9;const sq=s.m.position.clone().setY(0);for(const e of foes)if(e.pos.distanceTo(sq)<(s.m.userData.kind==='wave'?1.1:.8)&&!(s.hs&&s.hs.has(e))){if(!s.vis){FCR=s.cr||0;hk(s.ki,s.si,()=>hurtFoe(e,s.dmg));FCR=0;if(s.pr)wProc(e,s.b||s.dmg,s.pr);shotDone(s,e)}if(s.emp)shockwave(e.pos,1.8,s.col,.3);if(s.pc)(s.hs||(s.hs=new Set())).add(e);else hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col);break}
   if(!hit&&!s.gs&&!(s.hs&&s.hs.has(boss))&&boss&&boss.hp>0&&boss.pos.distanceTo(sq)<1.6){if(!s.vis){FCR=s.cr||0;hk(s.ki,s.si,()=>hurtBoss(s.dmg));FCR=0;if(boss)shotDone(s,boss)}if(shut()){s.gs=1;s.life=Math.max(s.life,.7);burst(lvl,s.m.position.clone(),boss.bk.core,5,2,2,.09,.35)}else{if(s.pc)(s.hs||(s.hs=new Set())).add(boss);else hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col)}}
   if(hit||s.life<=0||blocked(s.m.position.x,s.m.position.z)){burst(lvl,s.m.position.clone(),s.col,6,2,2,.08,.35);lvl.remove(s.m);shots.splice(i,1);if(s.rt&&!s.vis&&!P.dead)shotBack(s)}}
""")

# --- удар оружием
d.rep("Object.assign(HD,{on:1,s:h.s||0,u:h.u||0,c:col,hv:h.hv||0,p:h.p||0});FCR=crit||0;const H=hitArea(h.r*Rr,h.dot,dmg*mul*h.k),any=H.length||boss&&boss.hp>0&&inArc(boss.pos,h.r*Rr+1.2,h.dot);HD.on=0;FCR=0;",
      "Object.assign(HD,{on:1,s:h.s||0,u:h.u||0,c:col,hv:h.hv||0,p:h.p||0});FCR=crit||0;const bh=boss&&boss.hp>0&&inArc(boss.pos,h.r*Rr+1.2,h.dot),H=hk('b',-1,()=>hitArea(h.r*Rr,h.dot,dmg*mul*h.k)),any=H.length||bh;HD.on=0;FCR=0;if(any)onBasic(H,(H[0]||boss||P).pos,dmg*mul*h.k);")
d.rep("function attack(){if(paused||P.dead||P.step||P.acd>0||", "function attack(){if(paused||P.dead||P.step||P.iceT>TT||P.acd>0||")
d.rep("u=P.h.userData,wt=wkT(),sp=wt.sp||1,wr=", "u=P.h.userData,wt=wkT(),sp=(wt.sp||1)/(tbV('frenzy')?1.3:1),wr=")
d.rep("dmg=dmgBase()*.75*mods().atk*gearMul()*(wt.dm||1);P.face=ai.a;P.gather=null;u.lastAt=now;P.rip=0;if(rip){",
      "am=!ANON&&P.ambT>TT?tal('ambu'):0,nc=!ANON&&P.nc?1:0,dmg=dmgBase()*.75*mods().atk*gearMul()*(wt.dm||1)*(1+(tal('pb')+am)/100);P.face=ai.a;P.gather=null;u.lastAt=now;P.rip=0;P.nc=0;if(am){P.ambT=0;floater(P.pos.clone().add(new V3(0,.8,0)),'Из невидимости!','crit')}if(rip){")
d.rep("P.slam={dmg,Rr,col,sp,crit:rip?1:0};", "P.slam={dmg,Rr,col,sp,crit:rip||nc?1:0};")
d.rep("if(P.mv>.7&&gap>.9)return strike('lunge',dmg,Rr,col,sp,0,wt);", "if(P.mv>.7&&gap>.9)return strike('lunge',dmg,Rr,col,sp,nc,wt);")
d.rep("return strike(tqAt(C.id,u.cmb,u),dmg,Rr,col,sp,0,wt)}", "return strike(tqAt(C.id,u.cmb,u),dmg,Rr,col,sp,nc,wt)}")
d.rep("shotShow(P,id,d,col,(a,k)=>{if(P.dead||anOff())return;const f0=P.face;P.face=f0+a;shoot(a?null:ai.t,dmg*mul*k,col,sz,spd,K);P.face=f0;const sh=shots[shots.length-1];if(sh){sh.pr=mul*k;sh.b=dmg;sh.emp=em;sh.cr=rip?1:0}})}",
      "const fire=(a,k)=>{const f0=P.face;P.face=f0+a;hk('b',-1,()=>shoot(a?null:ai.t,dmg*mul*k,col,sz,spd,K,null,tal('pcb')?{pc:1}:null));P.face=f0;const sh=shots[shots.length-1];if(sh){sh.pr=mul*k;sh.b=dmg;sh.emp=em;sh.cr=rip?1:0}};\n  shotShow(P,id,d,col,(a,k)=>{if(P.dead||anOff())return;fire(a,k);if(Math.random()*100<tal('dbl'))later(.1,()=>{if(!P.dead)fire(a,k)})})}")
d.rep("tal('aoep')/100);", "0);", d.s.count("tal('aoep')/100);"))

# --- умения
d.cut(" function cast(i){if(paused||P.dead||P.step||", " // ---- друг на этом этаже: его удары и умения видны всем", rd('cast54.js'))
d.rep("function castVis(A,i,f,x,z){const s=A.C.sk[i],", "function castVis(A,i,f,x,z,e1,e2){const s=A.C.sk[i],")
d.rep("  if(t==='tree')later(h,()=>addTree(c0));\n  if(t==='thorns')later(h,()=>addThorns(c0,0,1));", "  if(t==='tree')later(h,()=>addTree(c0,num(e1||10,6,20),num(e2||1,1,2.5)));\n  if(t==='thorns')later(h,()=>addThorns(c0,0,1,num(e2||1,1,1.5),num(e1||6,6,10)));")
d.rep("if(t==='ca'){castVis(p,n(2,0,4)|0,n(3,-10,10),n(4,-70,70),n(5,-70,70));return}",
      "if(t==='ca'){castVis(p,n(2,0,4)|0,n(3,-10,10),n(4,-70,70),n(5,-70,70),a[6],a[7]);return}\n   if(t==='ce'){const i=n(2,0,4)|0,K=SKF[p.C.id];p.face=n(3,-10,10);if(K&&K[i])try{K[i](p,v(4,5),.05)}catch(e){}return}\n   if(t==='st'){stGot(p,a);return}\n   if(t==='al'){alGot(p,a);return}\n   if(t==='fd'){fdGot(p,a);return}")

# --- удар по герою
d.cut(" function hurtP(d,src,raw){", " const evade=()=>",
""" function hurtP(d,src,raw){if(P.dead)return false;if(P.inv>0&&src!=='lava'){floater(P.pos,'Уклонение','heal');return false}const foe=src&&src.D?src:null;
  if((foe||src==='shot')&&!raw&&!ANON){let q=tal('evade');if(q&&Math.random()*100<q){floater(P.pos,'Увернулся','heal');smoke(P.pos,[0x3a3444,0x5a2aa0],3,.35);return false}q=tal('block');if(q&&Math.random()*100<q){blocked1(foe);return false}}
  const m=mods();if(!raw)d*=m.def*armK(F)*(1-Math.min(65,tal('dr'))/100)*(1-stat3)*defT(foe);if(!raw&&F%10===0&&!HEROIC)d=Math.min(d,P.max*.33);
  if(!raw&&!ANON){const q=tal('msh');if(q){const a=d*q/100,c=a/P.max*.5*P.mmax;if(P.mp>=c){P.mp-=c;d-=a}}}
  if(P.shd>0&&d>0&&src!=='lava'){const a=Math.min(P.shd,d);P.shd-=a;d-=a;{const B=BUB.get(P);if(B)B.h=1}if(P.shd<=0){P.shd=0;burst(lvl,P.pos.clone().setY(gyOf(P)+1),P.shc,14,3,3,.13,.5,4);sfx('hit',{})}floater(P.pos,'Щит −'+Math.round(a),'');if(d<=0){if(foe)touched(foe);return true}}
  P.hp-=d;if(foe&&foe.hp>0)touched(foe);if(rch&&d>0)readStop('герой получил удар');sfx('hurt');P.h.userData.fl=.2;shake=Math.max(shake,.2);floater(P.pos,'-'+Math.round(d),'hurt');lastStand();
  if(P.hp<=0){if(lifeSave())return true;if((S.store.kit||0)>0&&!P.kitted){S.store.kit--;P.kitted=1;P.hp=P.max*.4;P.inv=1.6;sfx('revive');floater(P.pos,'Набор лекаря!','crit');toast('Набор лекаря поднял героя. Второй раз за поход он не поможет');burst(lvl,P.pos.clone().setY(1),0x8affb0,30,2,5,.12,1,-1);wave(P.pos.clone().setY(0),3,0x8affb0,.6);save();return true}die()}return true}
""".replace('(1-stat3)', '(1-stat(3)*.02)'))
d.rep("else{hurtP(s.dmg);done=true}}\n", "else{hurtP(s.dmg,'shot');done=true}}\n")

# --- слабость врага уменьшает и удары по питомцу; скрытого героя враги теряют
d.rep("d*=.6*(CP.D.taunt?.7:1)*(P.bf&&P.bf.def&&P.bf.def[0]>0?.65:1);", "d*=.6*(CP.D.taunt?.7:1)*(P.bf&&P.bf.def&&P.bf.def[0]>0?.65:1)*(1-Math.min(60,tal('peth'))/100)*(tal('trd')&&nearTree(CP.p)?1-tal('trd')/100:1);")
d.rep("CO.own){showFoe(e,dt);return}const D=e.D,H=foeT(e),hd=H.dead;", "CO.own){showFoe(e,dt);return}const D=e.D,H=foeT(e),hd=H.dead||H.hidT>TT;")
d.rep("for(const H of CO.hs){if(H.dead)continue;let d=H.pos.distanceTo(e.pos);", "for(const H of CO.hs){if(H.dead||H.hidT>TT)continue;let d=H.pos.distanceTo(e.pos);")
d.rep("vulnFx(e,dt);if(e.stun>0&&Math.random()<dt*2.5)floater(", "vulnFx(e,dt);stFx(e,dt);if(e.stun>0&&Math.random()<dt*2.5)floater(")
d.rep("   vulnFx(e,dt);if(e.stun>0){e.stun-=dt;", "   vulnFx(e,dt);stFx(e,dt);if(e.stun>0){e.stun-=dt;")

# --- питомец: метка охотника, ярость, общий танец
d.rep("(1+.015*((S.lv||1)-1))*(1+tal('petd')/100);", "(1+.015*((S.lv||1)-1))*(1+(tal('petd')+tal('dance')+(tg.huntT>TT?tal('hunt'):0))/100);")
d.rep("else{c.wt=0;if(c.cd<=0){c.cd=D.cd;", "else{c.wt=0;if(c.cd<=0){c.cd=D.cd/(tbV('pack1')?2:1);")
d.rep(" function petFoe(c){let b=null,bd=1e9;", " function petFoe(c){if(boss&&!boss.dead&&boss.huntT>TT)return boss;for(const e of foes)if(e.huntT>TT&&e.hp>0&&e.pos.distanceTo(P.pos)<13)return e;let b=null,bd=1e9;")
d.rep("if(!tg||b&&b!==tg&&b.pos.distanceTo(c.p)+1.5<tg.pos.distanceTo(c.p))tg=b}", "if(!tg||b&&b!==tg&&(b.huntT>TT||b.pos.distanceTo(c.p)+1.5<tg.pos.distanceTo(c.p)))tg=b}")

# --- поход начался: всё временное снято; после окна талантов здоровье и мана пересчитаны
d.rep("trees=[];thz=[];P.bf={};P.petBuff=S.petBuff||null;", "trees=[];thz=[];P.bf={};talReset();tnTip();P.petBuff=S.petBuff||null;")
d.rep("P.pet=null;P.bf={};P.aura=null;P.curse=0;P.food=P.rune=P.elx=null;", "P.pet=null;P.bf={};talReset();P.aura=null;P.curse=0;P.food=P.rune=P.elx=null;")
d.rep("onInv(){const r=P.hp/P.max;P.max=maxHP();P.hp=Math.max(1,P.max*r);renderBag()}", "onInv(){const r=P.hp/P.max,q=P.mp/(P.mmax||1);P.max=maxHP();if(!P.dead)P.hp=Math.max(1,P.max*r);P.mmax=maxMP();P.mp=P.mmax*q;renderBag()}")

# --- друзья видят щит и получают «Общий танец»
d.rep("if(P.gather)o.ga=1;", "if(P.gather)o.ga=1;{const q=tal('dance');if(q)o.dn=q}")

d.rep(" views.dungeon={coop,", rd('talf54.js') + " views.dungeon={coop,")
d.save(sys.argv[2])
