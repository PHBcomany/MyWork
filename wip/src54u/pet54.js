// ===== Питомцы: кто они и что умеют =====
// cost цена мясом, sp скорость, rng дальность укуса, cd перерыв, hp здоровье, dm урон, scd перерыв своего умения, st шаг лапы, f женское имя
const PETK=['wolf','bear','fox','cat','boar','owl'],PET={
 wolf:{n:'Волк',b:'волчонок',bv:'волчонка',cost:6,sp:5.8,rng:1.4,cd:.75,hp:l=>95+l*21,dm:f=>12+f*4,scd:14,st:.46,v:'v_dog',s:'Вой',d:'Быстро кусает. От воя урон героя и друзей рядом на 6 секунд растёт на 12%.'},
 bear:{n:'Медведь',b:'медвежонок',bv:'медвежонка',cost:10,sp:4.6,rng:1.7,cd:1.25,hp:l=>210+l*42,dm:f=>10+f*3,scd:6,st:.42,taunt:1,v:'v_bear',s:'Рёв',d:'Самый крепкий. Рёвом отвлекает врагов на себя.'},
 fox:{n:'Лиса',b:'лисёнок',bv:'лисёнка',cost:5,f:1,sp:6.6,rng:1.3,cd:.7,hp:l=>78+l*17,dm:f=>9+f*3.1,st:.42,v:'v_fox',s:'Чутьё',d:'Чует руду и травы и отмечает их на карте, золота с врагов на 20% больше. Увёртывается от 4 ударов из 10.'},
 cat:{n:'Дикая кошка',b:'котёнок',bv:'котёнка',cost:8,f:1,sp:6.4,rng:1.4,cd:.85,hp:l=>80+l*18,dm:f=>10+f*3.1,scd:5,st:.46,v:'v_cat',s:'Прыжок',d:'Прыгает на врага издалека и бьёт втрое сильнее. Больше всех урона, но здоровья мало.'},
 boar:{n:'Вепрь',b:'кабанчик',bv:'кабанчика',cost:8,sp:5.2,rng:1.5,cd:1.1,hp:l=>165+l*33,dm:f=>11+f*3.4,scd:7,st:.34,v:'v_boar',s:'Натиск',d:'С разбега сбивает всех на пути и оглушает на полторы секунды.'},
 owl:{n:'Сова',b:'совёнок',bv:'совёнка',cost:6,f:1,fly:1,sp:6.4,rng:1.6,cd:.9,hp:l=>80+l*18,dm:f=>8+f*2.5,scd:8,st:.3,v:'v_owl',s:'Уханье',d:'Летает, поэтому враги ближнего боя её не достают. От уханья все враги рядом 2,5 секунды еле ходят.'}},
 PNM=[['Буран','Клык','Дымок','Уголёк','Гром','Шорох','Ветер','Янтарь','Туман','Пепел','Север','Кедр','Граф','Орех','Вихрь','Гранит'],['Искра','Тень','Вьюга','Луна','Ночка','Зорька','Дымка','Метель','Буря','Роса','Ягода','Ива','Забава','Стрела','Зима','Комета']];
// в S.cpet тот, кто идёт с героем, в S.pets остальные: они живут дома
const petAll=s=>[s.cpet].concat(s.pets||[]).filter(Boolean),petCap=()=>own('pet')?5:1,petFull=()=>petAll(S).length>=petCap(),
 petNew=(k,c,s)=>{s=s||S;const a=PNM[PET[k].f?1:0],u=new Set(petAll(s).map(p=>p.n)),q=a.filter(n=>!u.has(n)),m=PET[k].hp(s.lv||1);return{k,c,n:pick(q.length?q:a),hp:m,max:m}},
 petCoat=p=>(PETC[p.k][p.c]||PETC[p.k][0])[0].toLowerCase(),petKind=p=>`${PET[p.k].n}, окрас «${petCoat(p)}»`;
// значок питомца 12 на 12: голова вида в цветах его окраса
const PTI={
 wolf:["a..........a","aa........aa","ala......ala","aaaaaaaaaaaa",".aaaaaaaaaa.",".akaaaaaaka.",".aaaaaaaaaa.","..alllllla..","..alllllla..","...llkkll...","....llll....","............"],
 bear:[".rr......rr.","rlrr....rrlr","rrraaaaaarrr",".aaaaaaaaaa.",".arraaaarra.",".arkaaaakra.",".aaaaaaaaaa.",".aaalkklaaa.",".aaallllaaa.","..aaallaaa..","...aaaaaa...","............"],
 fox:["d..........d","da........ad","ala......ala","aaaa....aaaa",".aaaaaaaaaa.",".akaaaaaaka.",".aaaaaaaaaa.","llaaaaaaaall",".lllaaaalll.","..lllkklll..","....llll....","............"],
 cat:["............",".aa......aa.",".apa....apa.",".aadaaaadaa.","aaaadaadaaaa","aaekaaaakeaa","aaaaaaaaaaaa","daallllllaad",".alllllllla.","..lllpplll..","...llkkll...","............"],
 boar:["............",".dd..dd..dd.",".daddddddad.",".aaaaddaaaa.",".aaaaaaaaaa.",".akaaaaaaka.",".aaaaaaaaaa.","..appppppa..",".wapkppkpaw.",".wwppppppww.","...appppa...","............"],
 owl:["d..........d","dd........dd",".ddaaaaaadd.",".alllaallla.",".aleelleela.",".alekllkela.",".alllyyllla.",".aallyyllaa.",".daaaaaaaad.",".dalaaaalad.","..daaaaaad..","...yy..yy..."]};
const petIco=(k,c)=>{if(!PETC[k])k='wolf';c=PETC[k][c]?c:0;const id='pt_'+k+c;if(!MIP[id]){const q=PETC[k][c],L=v=>(v>>16&255)*.3+(v>>8&255)*.59+(v&255)*.11,up=v=>L(v)<95?hMix(v,0xffffff,.22):v,a=up(q[1]);MIP[id]=[PTI[k],{a,d:k==='cat'&&(q[5]==='n')?hMix(a,0xffffff,.12):up(q[2]),l:q[3],r:k==='bear'&&q[5]?q[5]:a,k:0x1c1418,e:q[6]||0x9ad84a,p:k==='boar'?0xe8a898:0xe08a90,y:0xeca534,w:0xf4ecd8}]}return mico(id)};
// старые сохранения: волк был бурым, как пёс, медведь бурым. Чужие и битые записи не проходят
function petNorm(s){const one=p=>{if(!p||typeof p!=='object'||!PETK.includes(p.k))return null;const m=PET[p.k].hp(Math.max(1,Math.min(100,+s.lv||1))),mx=+p.max>0&&+p.max<1e6?+p.max:m,c=p.c==null?p.k==='wolf'?1:0:Math.max(0,Math.min(4,p.c|0)),n=String(p.n==null?'':p.n).replace(/\s+/g,' ').trim().slice(0,12);let h=+p.hp;if(!(h>0)||h>mx)h=mx;if(p.ko)h=Math.max(h,mx*.5);
  const q={k:p.k,c,n:n||PET[p.k].n,hp:h,max:mx};if(p.md)q.md=1;if(p.hold)q.hold=1;return q};
 s.cpet=one(s.cpet);s.pets=(Array.isArray(s.pets)?s.pets:[]).slice(0,5).map(one).filter(Boolean);s.petm=(Array.isArray(s.petm)?s.petm:[]).slice(0,8).filter(a=>Array.isArray(a)&&PETK.includes(a[1])).map(a=>[String(a[0]).slice(0,12),a[1],Math.max(0,Math.min(4,a[2]|0)),Math.max(1,Math.min(100,a[3]|0))])}
//@dungeon
 // ===== Боевой питомец: своё умение у каждого вида. Здоровье кончилось: питомец погиб и больше не вернётся =====
 const petTie=c=>c.lo||S.cpet&&S.cpet.hold,petG=()=>CP&&CP.k==='fox'?1.2:1;
 function cpModel(k,c){return petOf(k,c||0,1.12)}
 function spawnCP(p){const c=S.cpet,D=PET[c.k],r=c.hp/c.max,pb=P.petBuff;c.max=D.hp(S.lv||1)*(pb&&pb.k==='hp'?pb.v:1);c.hp=Math.max(1,Math.min(c.max,r*c.max));const o=cpModel(c.k,c.c),q=(p||P.pos).clone().add(new V3(1,0,-1));if(blocked(q.x,q.z))q.copy(P.pos);unwall(q);o.position.copy(q);lvl.add(o);CP={o,p:q,pos:q,lv:lvl,D,k:c.k,cd:0,rc:2.5,ph:0,at:0,tg:null,sk:0,wt:0,tt:0,mt:0,ms:5.6,fy:0,jy:0}}
 const petDmg=tg=>CP.D.dm(F)*(1+.015*((S.lv||1)-1))*(1+(tal('petd')+tal('dance')+(tg.huntT>TT?tal('hunt'):0))/100)*(P.petBuff&&P.petBuff.k==='atk'?P.petBuff.v:1)*(P.petMd?1.1:1);
 // укус силой k от обычного
 function petHit(tg,k){const d=petDmg(tg)*k,B0=tg===boss,y=GH(tg.pos.x,tg.pos.z)+(B0?1.4:.6);if(B0)hurtBoss(d);else{hurtFoe(tg,d*mods().atk);if(CP&&CP.D.taunt&&!CP.lo){tg.taunt=3;tg.tpH=null}}burst(lvl,tg.pos.clone().setY(y),0xffffff,k>1?14:5,k>1?3:1.2,1.4,.08,.35);if(k>1){sparks(lvl,tg.pos.clone().setY(y),[0xffffff,0xffd070],10,{sp:6,up:3,life:.3});shake=Math.max(shake,.16)}}
 // один удар не убивает питомца, у которого больше трети здоровья: игрок всегда успевает увидеть предупреждение
 function hurtCP(d){const c=S.cpet;if(!CP||!c||!(d>0))return;const top=CP.p.clone().setY(GH(CP.p.x,CP.p.z)+(CP.D.fly?1.5:1)+.4);if(CP.lp){floater(top,'Мимо','heal');return}if(Math.random()<(CP.k==='fox'?.4:CP.D.fly?.3:0)){CP.dgt=.3;floater(top,'Увернулась','heal');return}
  d*=.3*(CP.D.taunt?.7:1)*(CP.lo?.45:1)*(P.bf&&P.bf.def&&P.bf.def[0]>0?.65:1)*(1-Math.min(60,tal('peth'))/100)*(tal('trd')&&nearTree(CP.p)?1-tal('trd')/100:1);d=Math.min(d,c.max*.33);c.hp-=d;CP.hit=.18;CP.ht=T+4;floater(top,'-'+Math.round(d),'hurt');
  if(c.hp<=0){petDie();return}if(c.hp<c.max*.35&&!(CP.wn>T)){CP.wn=T+25;sfx(CP.D.v);toast(`${c.n}: здоровья мало! Покормите мясом (G), иначе питомец погибнет`,4600)}}
 const petArea=(x,z,r,d)=>{if(CP&&Math.hypot(CP.p.x-x,CP.p.z-z)<r)hurtCP(d*(CP.D.fly?.5:1))};
 function petDie(){const c=S.cpet,q=CP;if(!c||!q)return;CP=null;S.cpet=null;(S.petm||(S.petm=[])).unshift([c.n,c.k,c.c,F]);S.petm.length=Math.min(8,S.petm.length);for(const e of foes)if(!e.tpH)e.taunt=0;petFall(q.o,c.k,c.c,q.gy||0);floater(q.p.clone().setY((q.gy||0)+1.4),'Питомец погиб','crit');toast(`${c.n}: питомец погиб и больше не вернётся`,5600);sfx('petdie');CO.push('pd');hud();save()}
 // падает набок, тает и уходит светом
 function petFall(o,k,c,gy){const q=PETC[k][c]||PETC[k][0],r0=o.rotation.y,y0=o.position.y,s0=o.scale.x,p=new V3(o.position.x,gy,o.position.z),u=o.userData;burst(lvl,p.clone().setY(gy+.6),q[1],18,2.2,2.6,.12,.9);if(u.legs4)for(const l of u.legs4)l.rotation.x*=.4;let lit=0;
  fx.push({m:o,t:0,d:2.8,f:(m,kk)=>{const t=kk*2.8,a=up1(t,.42),b=up1(t-1.35,1.35);m.position.set(p.x,lerp(y0,gy,up1(t,.35))+a*.16*s0-b*.05,p.z);m.rotation.set(0,r0,a*1.42);m.scale.setScalar(Math.max(.001,s0*(1-b)));if(t>1.35&&!lit){lit=1;pillar({pos:p},.8,4.2,0xfff0c0,1.3,.75);wave(p,1.8,0xffe6a0,.9,.8)}
    if(t>1.1&&Math.random()<.65)burst(lvl,new V3(p.x+rnd(-.5,.5),gy+rnd(.1,.5),p.z+rnd(-.5,.5)),pick([q[1],q[3],0xfff0c0]),2,.3,2.4,.1,1.1,-1.2)}})}
 function healCP(v){const c=S.cpet;if(!CP||!c||c.hp>=c.max)return 0;const a=Math.min(c.max-c.hp,v);c.hp+=a;floater(CP.p.clone().add(new V3(0,.6,0)),'+'+Math.round(a),'heal');burst(lvl,CP.p.clone().setY(.6),0x6aff9a,10,1.2,1.6,.09,.6,-.4);return a}
 function feedPet(){const c=S.cpet;if(!c||!CP){toast('С вами нет боевого питомца');return}if(c.hp>=c.max){toast(`${c.n}: здоровье полное`);return}const src=(S.bag.meat||0)>0?S.bag:(S.store.meat||0)>0?S.store:null;if(!src){toast('Нужно мясо, чтобы покормить питомца');return}src.meat--;healCP(c.max*.5);sfx('eat');toast(`${c.n}: мясо съедено, +50% здоровья`);renderBag()}
 // «к ноге»: питомец держится за героем и не лезет в бой, пока его снова не отпустят
 function petHold(){const c=S.cpet;if(!c||P.dead)return;c.hold=c.hold?0:1;if(CP){CP.tg=null;floater(CP.p.clone().setY(GH(CP.p.x,CP.p.z)+1.5),c.hold?'К ноге':'В бой!',c.hold?'':'crit')}sfx('click');hud();save()}
 {const el=$('#cph');if(el)el.onclick=e=>{e.stopPropagation();petHold()}}
 // ---- кого из питомцев бьёт враг e, пока гонится за H: своего или питомца друга. Летуна достают только стрелки и крылатые ----
 function petT(e,H){e.onPet=0;if(e.st!=='chase'||e.tnT>TT)return null;const tn=e.taunt>0,A=tn?e.tpH||P:H,o=A===P;if(o?!(CP&&S.cpet):!(A.cp&&A.co&&A.co.parent===lvl&&CO.hs.includes(A)))return null;const D=o?CP.D:PET[PETK[A.cp[0]]]||PET.wolf,p=o?CP.p:A.cv||(A.cv=new V3());if(!o)p.set(A.co.position.x,0,A.co.position.z);
  if(D.fly&&!(e.D.ranged||e.D.fly)||!tn&&!(p.distanceTo(e.pos)+(o&&petTie(CP)?4:1.5)<e.pos.distanceTo(A.pos)*(TNK[(o?C:A.C).id]?.6:1)))return null;e.onPet=o?1:2;e.ptH=A;return p}
 // красный круг под лапами: питомец выбегает из него, но замечает не каждый
 function petDanger(c){let b=null;const p=c.p,see=(o,x,z,r,q)=>{const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d>r+.3)return;if(o.pd==null)o.pd=Math.random()<q?1:0;if(!o.pd)return;const g=c.dg||(c.dg=new V3()),a=d>.15?Math.atan2(dx,dz):c.o.rotation.y+PI;for(const w of[0,.8,-.8,1.6,-1.6]){g.set(x+Math.sin(a+w)*(r+1),0,z+Math.cos(a+w)*(r+1));if(!blocked(g.x,g.z)){b=g;return}}};
  if(boss&&!boss.dead){if(boss.sl)see(boss.sl,boss.sl.p.x,boss.sl.p.z,3,.8);if(boss.sw&&Math.abs(((Math.atan2(p.x-boss.pos.x,p.z-boss.pos.z)-boss.sw.a+PI*5)%(PI*2))-PI)<PI*.34)see(boss.sw,boss.pos.x,boss.pos.z,5.4,.75)}
  if(!c.D.fly)for(const z of zones)if(z.kind==='rock'||z.kind==='pool')see(z,z.p.x,z.p.z,z.r,.85);return b}
 // ---- свои умения ----
 // круг и поза зова: вой, рёв, уханье. s чья это поза, p где стоит
 function petCall(s,k,p){const D={wolf:['howl',1.5,0xa8c4ff,4.5],bear:['roar',.9,0xffc070,6],owl:['hoot',.9,0xc8a8ff,4.8]}[k];if(!D)return;s.sp={k:D[0],t:0,d:D[1]};const q=p.clone().setY(0);later(.18,()=>{wave(q,D[3],D[2],.6);wave(q,D[3]*.6,0xffffff,.45,.6)})}
 function petSkill(c,tg,far){const D=c.D;if(!(c.rc<=0)||!tg||c.sp||c.lp)return;const say=t=>floater(c.p.clone().setY(GH(c.p.x,c.p.z)+(D.fly?2:1.5)),t,'crit');
  if(c.k==='wolf'){if(far>8)return;c.rc=D.scd;petCall(c,'wolf',c.p);say('Вой!');sfx('v_howl');tbOn('howl',6,12);alSend(5,12,6);orbit(lvl,P,[0xa8c4ff,0xffffff],12,{k:1,r0:1.3,r1:.6,w:4,y0:.2,y1:1.9,life:.6,s:.15});return}
  if(c.k==='bear'){if(tg===boss)return;let n=0;for(const e of foes)if(e.hp>0&&e.pos.distanceTo(c.p)<6){if(CO.own){e.taunt=4.5;e.tpH=null}aggro(e);n++}if(!n)return;c.rc=D.scd;if(!CO.own)CO.push('pt');petCall(c,'bear',c.p);say('Рёв!');sfx('v_bear');shake=Math.max(shake,.15);return}
  if(c.k==='owl'){const L=foes.filter(e=>e.hp>0&&e.st==='chase'&&e.pos.distanceTo(c.p)<4.8).slice(0,14);if(L.length<1&&tg!==boss)return;c.rc=D.scd;for(const e of L){putSt('slow',e,2.5);puff(lvl,new V3(e.pos.x,GH(e.pos.x,e.pos.z)+(e.D.h||1.6),e.pos.z),0xc8a8ff,.4,.1,.8,-.8)}if(tg===boss&&far<6)putSt('slow',boss,2.5);petCall(c,'owl',c.p);say('Уханье!');sfx('v_owl');return}
  if(c.k==='cat'){if(far>6||!los(c.p,tg.pos))return;c.rc=D.scd;const x=c.p.x-tg.pos.x,z=c.p.z-tg.pos.z,l=Math.max(.1,Math.hypot(x,z)),r=tg===boss?1.9:.95,b=new V3(tg.pos.x+x/l*Math.min(l,r),0,tg.pos.z+z/l*Math.min(l,r));
   // вплотную перепрыгивает врага и оказывается у него за спиной
   if(far<2.3){const q=new V3(tg.pos.x-x/l*r,0,tg.pos.z-z/l*r);if(!blocked(q.x,q.z)&&los(c.p,q))b.copy(q)}
   c.lp={k:'cat',t:0,d:.32+far*.022,h:far<2.3?1.45:1.05,a:c.p.clone(),b,tg};c.o.rotation.y=Math.atan2(-x,-z);c.wy=c.o.rotation.y;sfx('v_cat');return}
  if(c.k==='boar'){
   // вплотную сперва отбегает для разбега
   if(far<2.6){if(c.run||c.nr>T)return;const x=c.p.x-tg.pos.x,z=c.p.z-tg.pos.z,a=Math.atan2(x,z);c.nr=T+4;for(const w of[0,.6,-.6,1.2,-1.2,2,-2]){const q=new V3(tg.pos.x+Math.sin(a+w)*4.4,0,tg.pos.z+Math.cos(a+w)*4.4);if(!blocked(q.x,q.z)&&!inProp(q.x,q.z,.3)&&los(tg.pos,q,1)){c.run={p:q,t:0};return}}return}
   if(far>8||!los(c.p,tg.pos,1))return;c.run=null;c.rc=D.scd;const x=tg.pos.x-c.p.x,z=tg.pos.z-c.p.z,l=Math.hypot(x,z);c.lp={k:'boar',t:0,w:.32,d:.32+Math.min(.72,(far+1.6)/13),x:x/l,z:z/l,tg,hit:new Set()};c.o.rotation.y=Math.atan2(x,z);c.wy=c.o.rotation.y;sfx('v_boar')}}
 // прыжок и натиск: своя короткая дорога к цели. Ответ: сколько прошёл
 function petLeap(c,dt){const L=c.lp;L.t+=dt;
  if(L.k==='cat'){const q=Math.min(1,L.t/L.d),X=c.p.x,Z=c.p.z;c.p.set(lerp(L.a.x,L.b.x,q),0,lerp(L.a.z,L.b.z,q));c.jy=Math.sin(q*PI)*(L.h||1.05);if(Math.random()<.5)puff(lvl,new V3(c.p.x,GH(c.p.x,c.p.z)+c.jy+.4,c.p.z),0xffffff,.22,.05,.3);if(q>=1){c.lp=null;c.jy=0;unwall(c.p);c.at=.34;const t=L.tg;if(t.hp>0&&!t.dead&&t.pos.distanceTo(c.p)<(t===boss?3.4:2.3))petHit(t,3);wave(c.p,1.5,0xffffff,.3,.7);sfx('hit',{})}return Math.hypot(c.p.x-X,c.p.z-Z)}
  if(L.t<L.w){if(Math.random()<dt*40)burst(lvl,new V3(c.p.x-L.x*.6+rnd(-.2,.2),GH(c.p.x,c.p.z)+.1,c.p.z-L.z*.6),dustC,2,1.4,1.4,.1,.4);return 0}
  const X=c.p.x,Z=c.p.z,s=13*dt,b=slide(c.p,L.x*s,L.z*s);burst(lvl,new V3(c.p.x,GH(c.p.x,c.p.z)+.1,c.p.z),dustC,1,1,1.2,.13,.45);let end=b||L.t>=L.d;
  for(const e of foes)if(e.hp>0&&!L.hit.has(e)&&e.pos.distanceTo(c.p)<bodyR(e)+.85){L.hit.add(e);const m=e===L.tg;petHit(e,m?1.8:1.1);if(e.hp>0){putSt('stun',e,1.5);if(CO.own)e.kb.set(L.x,0,L.z).multiplyScalar(9)}if(m)end=1}
  if(boss&&!boss.dead&&!L.hit.has(boss)&&boss.pos.distanceTo(c.p)<2.3){L.hit.add(boss);petHit(boss,1.8);end=1}
  if(end){c.lp=null;if(L.hit.size){shake=Math.max(shake,.22);wave(c.p,1.9,0xffd8a0,.32,.8)}unwall(c.p)}return Math.hypot(c.p.x-X,c.p.z-Z)}
//@pose
 // лапы идут в такт пройденному пути, тело чуть пружинит, хвост и голова живут своей жизнью. H чей это питомец
 function petPose(o,c,dt,ds,k,tg,H){const u=o.userData,S0=(PET[k]||PET.wolf).st,am=c.am=(c.am||0)+((ds>.004?1:0)-(c.am||0))*Math.min(1,dt*10),v=ds/Math.max(dt,.001);H=H||P;c.wk=(c.wk||0)+ds*PI/(2*S0*1.12*.62);c.ph+=dt;let sp=0;if(c.sp){c.sp.t+=dt;const q=c.sp.t/c.sp.d;if(q>=1)c.sp=null;else sp=Math.max(0,Math.min(1,q*7,(1-q)*5))}if(c.dgt>0)c.dgt-=dt;
  const q=c.at>0?1-c.at/.34:0,b=c.at>0?Math.sin(q*PI):0,ch=c.lp&&c.lp.k==='boar',wd=ch&&c.lp.t<c.lp.w,jp=c.jy>0?1:0;if(k==='owl'){owlPose(o,u,c,dt,v,tg,b,sp);petHead(o,u,c,dt,tg,H,sp,b,am);return}
  legRun(u,c.wk+(wd?c.ph*26:0),jp?.95:ch?wd?.35:.95:.72*am*(1-sp));if(jp)u.legs4.forEach((l,i)=>l.rotation.x=(i<2?-1.05:1.05)*Math.min(1,c.jy*1.6));
  const roar=sp&&k==='bear',howl=sp&&k==='wolf';u.bd.position.y=am*Math.abs(Math.sin(c.wk))*.05+b*.16+(roar?.34*sp:0)+(howl?.03*sp:0);u.bd.position.z=b*.42;u.bd.position.x=c.dgt>0?Math.sin(c.dgt/.3*PI)*.4:0;u.bd.rotation.x=roar?-.62*sp:howl?-.2*sp:ch?.14:c.at>0?(q<.4?-.34*Math.sin(q/.4*PI):.26*Math.sin((q-.4)/.6*PI)):-.03*am*Math.min(1,v/6);
  if(roar)u.legs4.forEach((l,i)=>{if(i<2)l.rotation.x=-.9*sp+Math.sin(c.ph*16+i*2)*.12*sp});u.tail.rotation.y=Math.sin(c.ph*(tg?5:am>.4?9:6.5))*(tg?.25:.5);petHead(o,u,c,dt,tg,H,sp,b,am)}
 function petHead(o,u,c,dt,tg,H,sp,b,am){let hy=0,hx=c.at>0?-.45*b:am>.3?.06:Math.sin(c.ph*.9)*.05;if(!tg&&am<.4){let w=Math.atan2(H.pos.x-o.position.x,H.pos.z-o.position.z)-o.rotation.y;w=Math.atan2(Math.sin(w),Math.cos(w));hy=Math.max(-.8,Math.min(.8,w));hx-=.1}if(sp){const h=c.sp&&c.sp.k;hx=(h==='howl'?-.95:h==='roar'?-.35:.3)*sp;hy=h==='howl'?0:Math.sin(c.ph*11)*.18*sp}else if(c.lp&&c.lp.k==='boar')hx=.32;
  const e=Math.min(1,dt*9);if(u.hd){u.hd.rotation.y+=(hy-u.hd.rotation.y)*e;u.hd.rotation.x+=(hx-u.hd.rotation.x)*Math.min(1,dt*(c.at>0||sp?22:9))}}
 // сова: летит, бьёт сверху, а если герой долго стоит, садится и складывает крылья
 function owlPose(o,u,c,dt,v,tg,b,sp){const go=tg||v>.35||c.at>0||sp;c.sit=go?0:(c.sit||0)+dt;const up=c.sit<1.8?1:0;c.fy=(c.fy||0)+(up-(c.fy||0))*Math.min(1,dt*(up?6:2.6));const w=c.fy,f=Math.sin(c.ph*(v>3||tg?15:10.5)),open=Math.min(1,w*1.6);
  u.bd.position.y=w*(1.18+Math.sin(c.ph*2.1)*.08+f*.045)-b*.62;u.bd.position.z=b*.4;u.bd.rotation.x=w*(.16+Math.min(.42,v*.07))+b*.35-sp*.25;const z=open*(sp?-.35*sp:(.1-f*.62))+(1-open)*-1.35;u.wL.rotation.z+=(z-u.wL.rotation.z)*Math.min(1,dt*30);u.wR.rotation.z=-u.wL.rotation.z;u.wL.scale.x=u.wR.scale.x=.78+.22*open;for(const l of u.legs4)l.rotation.x=w*.9-b*1.5;u.tail.rotation.x=-.5-w*.35}
//@upd
 // ---- шаг питомца за кадр ----
 function updCP(dt){updBuffs(dt);updDruid(dt);if(!S.cpet){if(CP){if(CP.lv===lvl)lvl.remove(CP.o);CP=null}return}if(!CP||CP.lv!==lvl)spawnCP();const c=CP,D=c.D,sc0=S.cpet;if(sc0.hp<sc0.max)sc0.hp=Math.min(sc0.max,sc0.hp+sc0.max*(c.tg||c.ht>T?.008:.025)*dt);c.cd-=dt;c.rc-=dt;if(c.hit>0)c.hit-=dt;if(c.at>0)c.at-=dt;
  // тяжело ранен: отступает за героя, пока не придёт в себя
  if(!c.lo&&sc0.hp<sc0.max*.28)c.lo=1;else if(c.lo&&sc0.hp>sc0.max*.5)c.lo=0;
  const dp=Math.hypot(P.pos.x-c.p.x,P.pos.z-c.p.z);if((c.mt-=dt)<=0){c.mt=.6;c.ms=5.6*mods().spd;if(c.k==='fox')petSniff(c)}
  // герой уходит: питомец бросает драку и бежит за ним. Если герой стреляет издалека, питомец остаётся драться
  const aw=dp>5.5&&P.vel.x*(P.pos.x-c.p.x)+P.vel.z*(P.pos.z-c.p.z)>1.6*dp;c.aw=aw?(c.aw||0)+dt:Math.max(0,(c.aw||0)-dt*2);if(dp>12.5||c.aw>.5)c.back=1;else if(dp<3.4)c.back=0;
  let tg=c.tg;if(tg&&!(tg.hp>0&&(tg===boss?!boss.dead:foes.includes(tg))&&tg.pos.distanceTo(P.pos)<13))tg=null;
  if((c.tt-=dt)<=0){c.tt=.3;const b=petFoe(c);if(!tg||b&&b!==tg&&(b.huntT>TT||b.pos.distanceTo(c.p)+1.5<tg.pos.distanceTo(c.p)))tg=b}
  if(P.dead||c.back||petTie(c))tg=null;if(tg!==c.tg){c.tg=tg;c.wt=0}if(D.fly)c.gst=.3;
  let ds=0;const far=tg?tg.pos.distanceTo(c.p):0,reach=tg?(tg===boss?D.rng*1.8:D.rng+Math.max(0,bodyR(tg)-.5)):0;if(tg&&!c.lp)petSkill(c,tg,far);const dz=c.lp?null:petDanger(c),still=c.sp&&c.k!=='owl';
  if(c.run&&(!tg||dz||(c.run.t+=dt)>1.3||c.run.p.distanceTo(c.p)<.5))c.run=null;
  if(c.lp)ds=petLeap(c,dt);
  else if(dz){ds=petStep(c,dz,P,Math.max(D.sp,c.ms)*1.3,dt);if(c.wy!=null&&ds>.003)c.o.rotation.y=lerpA(c.o.rotation.y,c.wy,dt*14)}
  else if(c.run){ds=petStep(c,c.run.p,P,D.sp*1.35,dt);if(c.wy!=null&&ds>.003)c.o.rotation.y=lerpA(c.o.rotation.y,c.wy,dt*14)}
  else if(tg){if(far>reach){const v=still?0:Math.max(D.sp,c.ms*(far>5?1.15:.95));ds=v?petStep(c,tg.pos,tg,v,dt):0;
    // не может добраться: берёт другого врага
    if((c.wt+=dt)>5){tg.npt=T+5;c.tg=null;c.wt=0}}
   else{c.wt=0;if(c.cd<=0&&!still){c.cd=D.cd/(tbV('pack1')?2:1);c.at=.34;petHit(tg,1)}}
   c.o.rotation.y=lerpA(c.o.rotation.y,far>reach+.4&&ds&&c.wy!=null?c.wy:Math.atan2(tg.pos.x-c.p.x,tg.pos.z-c.p.z),dt*11)}
  else{const hv=Math.min(9,Math.hypot(P.vel.x,P.vel.z));c.fol=dp>2.5||hv>1.4&&dp>1.9?1:dp<1.35||hv<.7&&dp<2?0:c.fol;
   const want=c.fol?dp>9?c.ms*1.8:dp>5?c.ms*1.4:dp>2.9?c.ms*1.12:Math.max(2.4,hv):0;c.v=(c.v||0)+(want-(c.v||0))*Math.min(1,dt*(want?9:16));
   if(c.v>.25){ds=petStep(c,dp>4?P.pos:heel(c),P,c.v,dt);if(c.wy!=null&&ds>.003)c.o.rotation.y=lerpA(c.o.rotation.y,c.wy,dt*10)}else c.v=0}
  // помогаем, только если питомец и правда потерялся
  c.lost=!tg&&dp>9&&(c.sk>1||dp>16)?(c.lost||0)+dt:Math.max(0,(c.lost||0)-dt);if(!P.dead&&!c.lp&&(dp>34||c.lost>3.5))petCome(c);
  c.gy=(c.gy||0)+(GH(c.p.x,c.p.z)-(c.gy||0))*Math.min(1,dt*14);c.o.position.set(c.p.x,c.gy+(c.jy||0),c.p.z);petPose(c.o,c,dt,ds,c.k,tg);
  if(PETC[c.k][sc0.c]&&PETC[c.k][sc0.c][6]&&Math.random()<dt*3)burst(lvl,new V3(c.p.x+rnd(-.4,.4),c.gy+rnd(.3,1)+(D.fly?c.fy:0),c.p.z+rnd(-.4,.4)),PETC[c.k][sc0.c][6],1,.2,.7,.07,.8,-.5);
  const fl=c.hit>0?1:0;if(fl!==c.fl){c.fl=fl;c.o.traverse(o=>{if(o.material&&o.material.emissive)o.material.emissive.setHex(fl?0x661111:0)})}}
 // лиса чует руду и травы сквозь стены: они появляются на карте
 function petSniff(c){let n=0;for(const it of nodes)if(!it.off&&!it.kn&&it.p&&Math.hypot(it.p.x-c.p.x,it.p.z-c.p.z)<24){it.kn=1;n++}if(n&&!(c.sf>T)){c.sf=T+18;floater(c.p.clone().setY(GH(c.p.x,c.p.z)+1.3),'Чую!','loot');sfx('v_fox')}}
//@cub
 // какие детёныши живут в каком подземелье: вид и номер окраса. Пятый, редкий окрас бывает у любого из них
 const CUBS=['wolf0 wolf1 bear0 boar0 bear3','boar0 boar2 fox0 owl0 owl3','wolf2 bear2 owl1 fox2 cat1','cat3 boar2 fox0 fox3 cat0','owl2 owl3 cat2 wolf3 fox1','cat2 wolf3 bear1 fox1 owl3','bear0 bear3 cat0 fox0 owl0 boar0','wolf0 cat1 bear1 owl1 boar3 fox2'].map(s=>s.split(' '));
 const cubOf=r=>{const L=CUBS[BIO.indexOf(B)]||CUBS[0],q=L[Math.floor(r*L.length)%L.length];return[q.slice(0,-1),(r*977.31)%1<.12?4:+q.slice(-1)]};
 function addCub(p,[k,c]){const D=PET[k],q=PETC[k][c],o=SV(77,()=>cpModel(k,c));o.scale.setScalar(.58);o.position.copy(p);lvl.add(o);if(k==='owl')o.userData.wL.rotation.z=-1.35,o.userData.wR.rotation.z=1.35;const it={p:p.clone(),r:1.8,o,k,c,ph:0,rare:c>3,label:`Приручить ${D.bv}, ${c>3?'редкий ':''}окрас «${q[0].toLowerCase()}» (2 мяса, шанс 60%)`,act(){if(it.off)return;
   if(petFull()){toast(own('pet')?`Дома заняты все ${petCap()} мест для питомцев. Отпустите кого-нибудь в окне «Питомцы»`:'Место есть только для одного питомца. Дом питомца на пять мест продаётся на доске построек',4600);return}
   const src=(S.bag.meat||0)>=2?S.bag:(S.store.meat||0)>=2?S.store:null;if(!src){toast(`Нужно 2 мяса, чтобы приручить ${D.bv}`);return}src.meat-=2;it.off=1;P.h.userData.cs=.32;
   if(Math.random()<.6){const n=petNew(k,c);lvl.remove(o);if(S.cpet){S.pets.push(n);toast(`${n.n}: ${D.b} приручён и ждёт вас дома`,4600)}else{S.cpet=n;spawnCP(it.p);toast(`${n.n}: ${D.b} приручён и сразу идёт с вами`,4600)}sfx(D.v);floater(P.pos,'Приручён!','heal');burst(lvl,it.p.clone().setY(.6),c>3?q[6]||0xfff0a0:0xffc070,18,2,3,.1,.8);save();hud()}
   else{toast(`${D.b[0].toUpperCase()+D.b.slice(1)} съел мясо и убежал`);it.run=1;burst(lvl,it.p.clone().setY(.3),0x9a8a78,10,1.5,1.5,.1,.5)}renderBag()}};cub=it;inter.push(it)}
 function cubTick(dt){if(!cub)return;const o=cub.o,u=o.userData;if(!cub.off){cub.ph+=dt;const d=Math.hypot(P.pos.x-cub.p.x,P.pos.z-cub.p.z),a=d<6?Math.atan2(P.pos.x-cub.p.x,P.pos.z-cub.p.z):Math.sin(cub.ph*.6)*1.2;o.rotation.y=lerpA(o.rotation.y,a,dt*4);u.tail.rotation.y=Math.sin(cub.ph*(d<6?14:7))*.5;u.bd.position.y=Math.abs(Math.sin(cub.ph*(d<6?5:1.6)))*(d<6?.05:.01);if(u.hd)u.hd.rotation.x=Math.sin(cub.ph*.8)*.12;
   if(cub.rare){const g=PETC[cub.k][4][6]||0xfff0a0;if(Math.random()<dt*7)burst(lvl,new V3(cub.p.x+rnd(-.4,.4),o.position.y+rnd(.2,.8),cub.p.z+rnd(-.4,.4)),g,1,.2,1,.08,.9,-.8);if(d<7&&!cub.said){cub.said=1;floater(cub.p.clone().setY(o.position.y+1.2),'Редкий окрас!','crit');sfx('quest')}}}
  if(cub.run){o.position.y-=dt*2;if(o.position.y<-1){lvl.remove(o);cub.run=0}}}
//@mate
 // боевой питомец друга: здесь только его вид, укусы считает хозяин
 const mpet=new Set();
 function matePets(dt){for(const H of CO.list){const c=H.cp;if(!c||H.cpx>T)continue;const K=PETK[c[0]]||'wolf',key=K+c[5];let o=H.co;if(!o||H.cok!==key||o.parent!==lvl){if(o&&o.parent)o.parent.remove(o);mpet.delete(o);o=H.co=cpModel(K,c[5]);H.cok=key;H.cs={ph:0,at:0,fy:0,jy:0,act:0};o.position.set(c[1],0,c[2]);sh(o);lvl.add(o);mpet.add(o)}
    const s=H.cs,dx=c[1]-o.position.x,dz=c[2]-o.position.z,L=Math.hypot(dx,dz),k=L>6?1:Math.min(1,dt*11),a=c[4];o.position.x+=dx*k;o.position.z+=dz*k;s.gy=(s.gy||0)+(GH(o.position.x,o.position.z)-(s.gy||0))*Math.min(1,dt*14);o.rotation.y=lerpA(o.rotation.y,c[3],Math.min(1,dt*10));
    if(a!==s.act){s.act=a;if(a===1)s.at=.34;else if(a===2)petCall(s,K,o.position);else if(a===3&&K==='cat')s.jt=.4}if(s.at>0)s.at-=dt;if(s.jt>0){s.jt-=dt;s.jy=Math.sin(Math.max(0,s.jt/.4)*PI)*1.05}else s.jy=0;o.position.y=s.gy+s.jy;petPose(o,s,dt,L>.06&&L<6?L*k:0,K,a===1||a===4,H)}
   for(const o of mpet)if(o.parent!==lvl||!CO.list.some(H=>H.cp&&H.co===o)){o.parent&&o.parent.remove(o);mpet.delete(o)}}
 // питомец друга погиб
 function mateFall(H){const o=H.co;H.cpx=T+1.5;if(!o||o.parent!==lvl)return;mpet.delete(o);H.co=null;const K=PETK[H.cp?H.cp[0]:0]||'wolf';petFall(o,K,H.cp?H.cp[5]:0,GH(o.position.x,o.position.z));if(o.position.distanceTo(P.pos)<18)sfx('petdie')}
//@end
