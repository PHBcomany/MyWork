 // ===== Арена: бойцы, урон, умные соперники и раунды =====
 // n человек в команде, R радиус поля, win сколько раундов взять, t секунд до жары
 const ANZ={1:{n:1,R:ANR,win:2,t:75},2:{n:2,R:ANR,win:2,t:90},5:{n:5,R:ANRB,win:1,t:120},10:{n:10,R:ANRB,win:1,t:150}};
 // здоровье у всех около тысячи, доля урона считается от времени простой серии ударов: ANT секунд на одного соперника
 const ANHP=1000,ANT=21,ANKD=1/(1.945*ANT);
 // [прочность, сила] класса: числа подобраны боями всех классов со всеми
 const ANCT={1:{warrior:[1.080,1.080],paladin:[1.027,1.027],mage:[0.849,0.849],priest:[0.854,0.854],hunter:[1.030,1.030],bard:[1.145,1.145],rogue:[1.107,1.107],druid:[0.954,0.954]},
  2:{warrior:[1.100,1.100],paladin:[1.001,1.001],mage:[0.845,0.845],priest:[0.833,0.833],hunter:[1.035,1.035],bard:[1.135,1.135],rogue:[1.152,1.152],druid:[0.957,0.957]},
  5:{warrior:[1.132,1.132],paladin:[0.983,0.983],mage:[0.870,0.870],priest:[0.773,0.773],hunter:[1.106,1.106],bard:[1.038,1.038],rogue:[1.196,1.196],druid:[0.974,0.974]}},anCt=id=>ANCT[AN.n>2?5:AN.n>1?2:1][id];
 // герой в руках игрока: стрелкам чуть легче, бойцам вплотную чуть труднее, чем боту того же класса
 const ANCH={warrior:.94,paladin:.95,mage:1.04,priest:1.09,hunter:1.1,bard:1.02,rogue:.96,druid:1.08},anCh=id=>anCt(id).map(v=>v*ANCH[id]);
 const ANKN=['plate','plate','cloth','cloth','leather','cloth','leather','leather'];
 const ANNM={m:['Бран','Торвальд','Ратибор','Эйнар','Казимир','Лютый','Годрик','Всеслав','Ульрих','Ярополк','Дарен','Морган','Радим','Освальд','Хоук','Тихомир','Бьорн','Лоренц','Мстислав','Кеган','Велимир','Рован'],f:['Мирослава','Астрид','Велена','Сигрид','Руна','Ярина','Изольда','Лада','Фрея','Морена','Айла','Златослава','Инга','Рогнеда','Тея','Верея','Камилла','Дана','Эльза','Снежана','Любава','Нора']};
 let AN=null;
 // состав, имена и лица бойцов строятся по числу: у друзей в одном бою они одинаковые
 const anSV=(k,f)=>{const r=Math.random;Math.random=mulb(k*48271+11|0);try{return f()}finally{Math.random=r}};
 const anCan=()=>!!AN&&AN.st==='go'&&!P.dead&&!(AN.ME.q.stun>0);
 // удар своего героя сорван: он оглушён или бой остановлен
 const anOff=()=>!!AN&&(AN.st!=='go'||AN.ME.q.stun>0);
 function anBlk(x,z){const m=AN.R-.35;if(x*x+z*z>m*m)return true;for(const o of obst)if((x-o[0])**2+(z-o[1])**2<o[2]*o[2])return true;return false}
 const anClamp=p=>{const m=AN.R-.45,d=Math.hypot(p.x,p.z);if(d>m){p.x*=m/d;p.z*=m/d}};
 const anEn=f=>AN.F.filter(e=>e.tm!==f.tm&&!e.dead),anAl=f=>AN.F.filter(e=>e.tm===f.tm&&!e.dead);
 const anTell=(f,a)=>AN.n<3||f.me||!!a&&a.me;
 const anTxt=(f,t,c,h)=>floater(f.pos.clone().add(new V3(0,h||0,0)),t,c||'');
 const anNearCam=p=>Math.abs(p.x-P.pos.x-FOC.x)<16&&Math.abs(p.z-P.pos.z-FOC.z)<14;
 const anVol=p=>Math.max(.05,.6*(1-Math.hypot(p.x-P.pos.x-FOC.x,p.z-P.pos.z-FOC.z)/20));
 // постоянные свойства класса: у бота они такие же, как у героя
 const anMods=C=>{const m={atk:1,def:1,spd:1,regen:0};C.ps.forEach(b=>{if(b[2]==='regen')m.regen+=b[3];else m[b[2]]*=b[3]});return m};
 const anAtk=f=>f.me?mods().atk:f.m.atk*(f.bf.atk&&f.bf.atk[0]>0?f.bf.atk[1]:1),anDef=f=>f.me?mods().def:f.m.def*(f.bf.def&&f.bf.def[0]>0?f.bf.def[1]:1),anSpd=f=>f.me?mods().spd:f.m.spd*(f.bf.spd&&f.bf.spd[0]>0?f.bf.spd[1]:1);
 // ---- оглушение, корни, сон, замедление. Повтор за десять секунд действует вдвое слабее, третий раз не действует ----
 const ANCC={stun:[.9,'Оглушён'],root:[1.6,'Корни'],sleep:[2.6,'Сон'],slow:[2.6,''],vuln:[4,'Надлом воли']};
 function anCC(f,k,a,qt){if(!AN||f.dead||f.inv>0)return 0;if(f.far){CO.push('ac',f.i,a?a.i:-1,AN.rd,ANCK.indexOf(k));if(ANCC[k][1]&&!qt&&anTell(f,a))anTxt(f,ANCC[k][1],'',.7);return ANCC[k][0]}const w=f.dr[k]||(f.dr[k]={n:0,t:0}),big=k==='stun'||k==='sleep'||k==='root';if(T>w.t)w.n=0;if(big&&w.n>1){anTell(f,a)&&anTxt(f,'Стойкость','',.6);return 0}const d=ANCC[k][0]*(big?w.n?.5:1:1);w.n++;w.t=T+10;
  if(k==='sleep'){f.q.stun=Math.max(f.q.stun,d);f.q.sleep=d}else f.q[k]=Math.max(f.q[k],d);if(k==='stun'||k==='sleep'){f.lk=0;if(f.me){P.hold=false;P.vel.set(0,0,0);P.ln=0}else f.A.vel.set(0,0,0)}if(ANCC[k][1]&&!qt&&anTell(f,a))anTxt(f,ANCC[k][1],f.me?'hurt':'',.7);if(a)a.s.cc++;return d}
 // ---- урон и лечение ----
 // u: сила удара в единицах простой атаки. Считает тот, кто бьёт
 function anHit(a,v,u,o){if(!AN||AN.st!=='go'||v.dead||a.dead&&!(o&&o.late))return 0;o=o||{};if(v.inv>0&&!v.far){anTell(v,a)&&anTxt(v,'Уклонение','heal');v.s.dg++;return 0}
  const cr=o.cr||Math.random()<a.cr,d=u*ANKD*ANHP*a.ka*(cr?1.5:1)*(o.k||1);if(!v.far)return anTake(a,v,d,cr,o);
  // цель ведёт другой игрок: отправляем удар ему
  CO.push('ah',v.i,a.i,AN.rd,r1(d),cr?1:0,o.kb?r1(o.kb):0);const q=d*anDef(v)*(v.q.vuln>0?1.2:1)*AN.heat,h=v.A.h&&v.A.h.userData;if(h)h.fl=.16;if(a.me)anTxt(v,Math.round(q)+(cr?'!':''),cr?'crit':'');return q}
 const anTake=(a,v,d,cr,o)=>anLose(v,d*anDef(v)*(v.q.vuln>0?1.2:1)*AN.heat,a,cr,o);
 function anLose(v,d,a,cr,o){if(!(d>0)||v.dead)return 0;d=Math.min(d,v.hp);v.hp-=d;if(v.q.sleep>0&&!(o&&o.dot)){v.q.sleep=0;v.q.stun=0}if(a){a.s.dmg+=d;v.by=a;v.byT=T;if(a.tm!==v.tm)v.hot=a}
  const u=v.A.h&&v.A.h.userData;if(u)u.fl=.16;
  if(v.me){sfx('hurt');shake=Math.max(shake,cr?.26:.15);if(d>=1)anTxt(v,'-'+Math.round(d),'hurt')}
  else if(a&&a.me){if(d>=1)anTxt(v,Math.round(d)+(cr?'!':''),cr?'crit':'')}
  else if(a&&anNearCam(v.pos)&&!(o&&o.dot)){const p=v.pos.clone().setY(1.2);sparks(lvl,p,[MC[a.C.id][0],0xffffff],cr?8:4,{sp:7,life:.26,up:1});if(cr)star(lvl,p,0xffd84a,1.6,.15)}
  if(v.hp<=.5)anKill(v,a);return d}
 function anHeal(f,x,by,q){if(f.dead||!AN||AN.st!=='go')return 0;if(f.far){CO.push('al',f.i,by?by.i:-1,AN.rd,Math.round(x));if(by&&by.me)anTxt(f,'+'+Math.round(Math.min(f.max-f.hp,x)),'heal');return x}const d=Math.min(f.max-f.hp,x);if(!(d>0))return 0;f.hp+=d;if(by)by.s.heal+=d;if(!q&&d>=1){anTell(f,by)&&anTxt(f,'+'+Math.round(d),'heal');if(!f.me&&anNearCam(f.pos))burst(lvl,f.pos.clone().setY(.3),0x9bff8a,10,1.2,4,.1,.9,-1)}return d}
 function anKill(v,a,far){if(AN.net&&!far){CO.push('ak',v.i,a?a.i:-1,AN.rd);CO.now=1}v.hp=0;v.dead=true;v.dt=0;if(!far)v.s.die++;v.q={stun:0,root:0,slow:0,vuln:0,sleep:0};v.bf={};if(a&&a.tm!==v.tm&&!far)a.s.kill++;const i=foes.indexOf(v);if(i>=0)foes.splice(i,1);AN.cheer=1;
  sfx('kill',{v:v.me?1:anVol(v.pos)});burst(lvl,v.pos.clone().setY(1),0xffd8a0,18,2.4,4,.12,.8);puff(lvl,v.pos.clone().setY(.8),0xffe8c0,.6,2.6,.24);anFeed(a,v);
  if(v.me){P.hold=false;P.gather=null;P.dodge=0;P.slam=null;P.vel.set(0,0,0);sfx('die');shake=.4}else{v.A.vel.set(0,0,0);v.A.dodge=0}}
 // удар своего героя по сопернику: приходит из общего кода боя, d в числах подземелья
 function anOwn(e,d){const w=AN.ow;w.n=w.t===T?w.n+1:0;w.t=T;const cr=FCR>0||Math.random()<AN.ME.cr,h=anHit(AN.ME,e,d/(dmgBase()*gearMul())*(w.n?.45:1),{cr,k:1,kb:cr?3:1.8});if(!h)return;sfx('hit',{crit:cr});shake=Math.max(shake,cr?.2:.08);if(cr)hitstop=Math.max(hitstop,.045);else hitstop=Math.max(hitstop,.02);hitFx(e,cr,h);const k=e.pos.clone().sub(P.pos).setY(0).normalize().multiplyScalar(cr?3:1.8);e.kb.copy(k)}
 // ---- бойцы ----
 const anStat=()=>({dmg:0,heal:0,kill:0,die:0,cc:0,dg:0});
 function anBase(f){f.q={stun:0,root:0,slow:0,vuln:0,sleep:0};f.dr={};f.s=anStat();f.ar=1;f.st='chase';f.kb=new V3();f.cd=0;f.wind=0;f.by=null;f.dead=false;f.dt=0;f.D={h:1.9,col:f.C.col,loot:[]};f.id=1000+f.i;f.hit=0;f.sq=0;
  // общий код боя пишет эффекты прямо в поля врага: переводим их в правила арены
  for(const k of['stun','root','slow','vuln'])Object.defineProperty(f,k,{get:()=>f.q[k],set:v=>{if(!(v>0)){f.q[k]=0;return}if(k==='stun')anCC(f,v>3?'sleep':'stun',AN&&AN.ME,1);else if(k==='slow'&&v<2){if(!f.far)f.q.slow=Math.max(f.q.slow,v)}else anCC(f,k,AN&&AN.ME,k!=='root')}});return f}
 const anGear=()=>{let g=0;for(const s in S.eq)if(S.eq[s])g+=[0,.6,1.1,1.6,2][S.eq[s].r|0]||0;return 1+Math.min(12,g)/100};
 function anMe(i,tm){const f=anBase({i,tm:tm||0,ci:S.c,C,me:1,lv:S.lv||1,nm:(DB.chars[DB.cur]||{}).name||'Вы',A:P,pos:P.pos,sk:1});
  Object.defineProperties(f,{hp:{get:()=>P.hp,set:v=>{P.hp=v}},max:{get:()=>P.max,set:v=>{P.max=v}},inv:{get:()=>P.inv,set:v=>{P.inv=v}},bf:{get:()=>P.bf||(P.bf={}),set:v=>{P.bf=v}},dead:{get:()=>!!P.dead,set:v=>{P.dead=!!v}},lk:{get:()=>P.lock,set:v=>{P.lock=v}}});
  const g=anGear(),t=anCh(C.id);f.cr=Math.min(.35,.12+tal('crit')/250);f.ka=t[1]*g;f.max=Math.round(ANHP*t[0]*g*(1+Math.min(15,tal('hpp'))/300));P.h.userData.danger=1;return f}
 // внешность бота по зерну: у каждого своё лицо, броня по уровню соперника
 function anLook(ci,lv,r,seed){return anSV(seed,()=>{const g=Math.random()<.5?'m':'f',kn=CL[ci].id,t=Math.max(0,Math.min(3,Math.floor(lv/22))),q=()=>Math.max(0,Math.min(4,r+(Math.random()<.35?1:0)-(Math.random()<.35?1:0))),H=g==='f'?['long','tail','bob','braid','waves','twin','bun']:['short','fringe','long','tail','short','bald'],
   L=['head','chest','hands','legs','feet','back'].map((s,i)=>i===0&&Math.random()<.45||i===5&&Math.random()<.55?'hide':`${i===5?'cape':kn}|${q()}|${Math.random()*3|0}|${t}`);
   return{g,ap:JSON.stringify([{g,h:pick(H),hc:pick(APHC),ec:pick(APEC),sk:pick([0,0,1,1,2,3,4]),b:g==='m'&&Math.random()<.45?1:0},[Math.random()*3|0,q()],1+q(),L])}})}
 function anModel(f){const h=MP.friendHero({ci:f.ci,ap:f.ap});h.rotation.order='YXZ';h.userData.mate=1;h.userData.danger=1;h.traverse(o=>{if(o.isMesh)o.castShadow=true});if(heroBake(h)&&AN.n>5&&GFXT!=='high')h.userData.hb.castShadow=false;f.A.h=h;return h}
 // кого не видно на экране, двигаем реже: втрое меньше счёта
 function anPose(f,h,dt,mv){const p=f.A.pos,x=p.x-P.pos.x-FOC.x,z=p.z-P.pos.z-FOC.z;if(Math.abs(x)>14||z>8||z<-15){f.pd=(f.pd||0)+dt;f.pn=(f.pn||0)+1;if(f.pn%3)return;dt=Math.min(.1,f.pd)}f.pd=0;animHero(h,dt,mv)}
 function anBot(i,tm,ci,lv,sk,seed){const L=anLook(ci,lv,Math.max(0,Math.min(3,Math.round(lv/30+sk))),seed),c=CL[ci],nm=anSV(seed+5,()=>pick(ANNM[L.g])),f=anBase({i,tm,ci,C:c,bot:1,lv,nm,ap:L.ap,sk,inv:0,bf:{},lk:0});
  f.A={C:c,ci,h:null,pos:new V3(),vel:new V3(),face:0,y:0,vy:0,gh:0,dodge:0,ln:0,nm};f.pos=f.A.pos;f.m=anMods(c);const t=anCt(c.id);f.cr=.12;f.ka=t[1]*(.84+.22*sk);f.max=Math.round(ANHP*t[0]*(.94+.1*sk));f.hp=f.max;f.mel=c.ba==='melee';f.mm=80+c.st[2]*6;return f}
 // начало раунда: все живы, стоят у своих ворот
 function anPlace(f){const A=f.A,T0=AN.F.filter(e=>e.tm===f.tm),k=T0.indexOf(f),n=T0.length,per=n>5?5:n,row=Math.floor(k/per),m=Math.min(per,n-row*per),x=(AN.R-3.2-(n>5?1.2:0)+(f.mel||f.me&&f.C.ba==='melee'?0:.9)-row*-1.5)*(f.tm?1:-1),z=((k%per)-(m-1)/2)*(n>2?2.1:3);
  A.pos.set(x*.96,0,z);A.face=f.tm?-PI/2:PI/2;A.vel.set(0,0,0);A.y=A.vy=0;A.dodge=0;A.ln=0;A.gh=0;f.q={stun:0,root:0,slow:0,vuln:0,sleep:0};f.dr={};f.bf={};f.kb.set(0,0,0);f.dead=false;f.dt=0;f.by=f.hot=f.tg=null;f.hp=f.max;f.inv=0;f.lk=0;
  if(f.me){P.cd=[0,0,0,0,0];P.acd=0;P.dcd=0;P.mp=P.mmax;P.hold=false;P.lock=0;P.slam=null;P.airAt=0;P.pre=0;P.rip=0;P.h.rotation.set(0,A.face,0);P.h.userData.cmb=null}
  else{f.ac=[0,0,0,0,0].map((_,i)=>rnd(.4,2.2)+(f.C.sk[i][2]>14?rnd(3,8):0));f.acd=rnd(.1,.5);f.mp=f.mm;f.w={x:0,z:0};f.th=0;f.tt=0;f.dg=rnd(.5,2);f.cmb=0;f.sd=Math.random()<.5?1:-1;f.sdT=1;if(A.h){A.h.rotation.set(0,A.face,0);A.h.userData.tq=null}}}
 // ---- удары и умения бота ----
 const anArc=(f,r,dot,u,o)=>{const A=f.A,s=Math.sin(A.face),c=Math.cos(A.face);let n=0;for(const e of anEn(f)){const dx=e.pos.x-A.pos.x,dz=e.pos.z-A.pos.z,d=Math.hypot(dx,dz);if(d>r||dot!=null&&(dx*s+dz*c)/(d||1)<=dot)continue;if(anHit(f,e,u*rnd(.9,1.1),o)){n++;if(o&&o.kb&&!e.far)e.kb.set(dx/(d||1)*o.kb,0,dz/(d||1)*o.kb)}}return n};
 const anCut=n=>n<2?1:(1+.45*(n-1))/n;
 const anRnd=(f,p,r,u,fn)=>{let n=0;const L=anEn(f).filter(e=>Math.hypot(e.pos.x-p.x,e.pos.z-p.z)<=r),k=anCut(L.length);for(const e of L){if(anHit(f,e,u*k*rnd(.9,1.1)))n++;if(fn&&!e.dead)fn(e)}return n};
 const anOk=f=>AN&&!f.dead&&!(f.q.stun>0)&&AN.st==='go';
 const anTurn=(f,p)=>{f.A.face=Math.atan2(p.x-f.A.pos.x,p.z-f.A.pos.z)};
 function anStep(f,L,v){if(L<=.05||f.q.root>0)return;const A=f.A;A.ln=L/v;A.vel.set(Math.sin(A.face)*v,0,Math.cos(A.face)*v)}
 function anStrike(f,id){const q=TQ[id],A=f.A,d=q.d*f.spd,mul=q.d*DPM*(q.m||1)*.75*anAtk(f),tg=f.tg,Rr=1;anTurn(f,tg.pos);f.acd=d*.97+rnd(0,.22)*(1-f.sk);f.lk=Math.max(.3,d*.75);if(AN.net)CO.push('bt',f.i,0,q.i,r2(A.face),1,f.col,0,r2(d));if(anNearCam(A.pos)){tqShow(A,id,d,Rr,f.col);sfx(q.snd||'swing',{v:anVol(A.pos)})}else tqGo(A.h.userData,id,d,f.col);
  const gap=()=>tg&&!tg.dead?A.pos.distanceTo(tg.pos):9;
  if(q.mv)later(q.mv[0]*d,()=>{if(!anOk(f))return;const L=Math.max(0,Math.min(q.mv[2],gap()-1.25));anStep(f,L,Math.max(2,L/((q.mv[1]-q.mv[0])*d)))});else if(id==='lunge')later(.2*d,()=>anOk(f)&&anStep(f,Math.max(.15,Math.min(3,gap()-1.35)),13));else if(!q.ex&&gap()>1.75)later(.12*d,()=>anOk(f)&&anStep(f,Math.min(1.2,gap()-1.45),7.5));
  if(q.fin||id==='lunge')anWarn(f,tg);
  for(const h of q.hit)later(h.t*d,()=>{if(anOk(f))anArc(f,h.r*Rr,h.dot,mul*h.k,{kb:h.hv?3.4:1.4})})}
 function anShot(f){const A=f.A,C=f.C,n=f.cmb++,id=tqAt(C.id,n,A.h.userData),q=TQ[id],em=q.em?1:0,d=q.d*f.spd,K=BASEK[C.id]||'orb',spd=(K==='wave'?13:18)*(em&&C.id==='hunter'?1.35:1),mul=q.d*(em?2.51:1.86)*.75*anAtk(f),tg=f.tg;anTurn(f,tg.pos);f.acd=d*.97+rnd(0,.25)*(1-f.sk);f.lk=d*.8;
  if(AN.net)CO.push('bt',f.i,1,q.i,r2(A.face),.13*(em?1.5:1),f.col,spd,r2(d));if(anNearCam(A.pos))sfx('shoot',{c:C.id,em,v:anVol(A.pos)});if(em)anWarn(f,tg);
  shotShow(A,id,d,f.col,(a,k)=>{if(!anOk(f))return;anAim(f,tg,spd);const f0=A.face;A.face=f0+a;anBolt(f,a?null:tg,mul*k,f.col,.13*(em?1.5:1),spd,K,em);A.face=f0})}
 // упреждение: чем умнее соперник, тем точнее он целится туда, где вы окажетесь
 function anAim(f,tg,spd){if(!tg||tg.dead)return;const A=f.A,v=tg.A.vel,d=A.pos.distanceTo(tg.pos),k=d/spd*(.2+.75*f.sk),x=tg.pos.x+v.x*k,z=tg.pos.z+v.z*k;A.face=Math.atan2(x-A.pos.x,z-A.pos.z)+rnd(-1,1)*.11*(1-f.sk)}
 function anBolt(f,t,u,col,sz,spd,K,em){shoot(t,0,col,sz,spd,K,f.A);const s=shots[shots.length-1];s.vis=0;s.f=f;s.u=u;s.emp=em;s.t=t&&Math.random()<.25+.45*f.sk?t:null}
 // соперник заметил тяжёлый удар или меткий выстрел и может увернуться
 function anWarn(f,v){if(!v||v.dead||!v.bot||v.far)return;if(v.dg<=0&&v.q.stun<=0&&v.q.root<=0&&Math.random()<.12+.5*v.sk)v.wn={t:rnd(.1,.34)-.1*v.sk,x:f.A.pos.x,z:f.A.pos.z}}
 function anDodge(f,x,z){const A=f.A,l=Math.hypot(x,z)||1;A.vel.set(x/l*15,0,z/l*15);A.face=Math.atan2(x,z);A.dodge=.3;f.inv=Math.max(f.inv,.36);f.dg=1.5+(1-f.sk)*2.2;f.lk=0;if(AN.net)CO.push('bd',f.i,r2(A.face));if(anNearCam(A.pos))sfx('dash',{v:anVol(A.pos)*.7})}
 function anCast(f,i,tg,pt){const A=f.A,C=f.C,s=C.sk[i],t=s[3],K=SKTM[C.id][i],h=K[2],big=s[4]>2,met=C.id==='mage'&&i===3,u=(+s[4]||1)*anAtk(f),p0=A.pos.clone();let c=pt?new V3(pt.x,0,pt.z):p0.clone().setY(0);
  f.ac[i]=s[2]*(1.12-.22*f.sk);f.mp-=skCost(s);f.gc=rnd(.35,.8)+(1-f.sk)*.9;f.lk=Math.max(f.lk,h+.16);f.acd=Math.max(f.acd,h+.1);if(t==='tree')c=ahead(A,1.2).setY(0);if(t!=='dash'&&tg)anTurn(f,tg.pos);if(AN.net)CO.push('bc',f.i,i,r2(A.face),r2(c.x),r2(c.z));
  skFx(A,i,c);if(anNearCam(A.pos))sfx('c_'+C.id,{i,h,v:anVol(A.pos)});if(s[4]>1.3&&tg&&['arc','nova','bolt','vine'].includes(t))anWarn(f,tg);const at=fn=>later(h,()=>{if(anOk(f))fn()});
  if(t==='arc')at(()=>anArc(f,3,.05,u,{kb:2.6}));
  if(t==='nova')at(()=>{met?anRnd(f,c,4,u):anRnd(f,A.pos,big?4.5:3.4,u);if(anNearCam(A.pos))shake=Math.max(shake,big?.3:.12)});
  if(t==='bolt'){const k=boltK(C.id,i),sp=k==='ice'?20:k==='arrow'||k==='poison'||k==='dagger'?19:15;at(()=>{anAim(f,tg,k==='beam'?99:sp);if(k==='chain')anChain(f,tg,u);else if(k==='beam')anBeam(f,u);else anBolt(f,tg,u,fxColOf(C),.26,sp,k,0)})}
  if(t==='heal')anTeamHeal(f,s);
  if(t==='root')at(()=>{const L=[];if(big)c.copy(A.pos);anRnd(f,c,big?7:3.2,u,e=>{if(anCC(e,'root',f))L.push(e)});rootAll(L,ANCC.root[0]);if(anNearCam(c))shake=Math.max(shake,big?.3:.1)});
  if(t==='vine')at(()=>anArc(f,4.8,.08,u,{kb:-2}));
  if(t==='tree')at(()=>{addTree(c);trees[trees.length-1].f=f});
  if(t==='thorns')at(()=>{addThorns(c,0,1);const z=thz[thz.length-1];z.f=f;z.u=u});
  if(t==='buff')anTeamBuff(f,s[4],s[0]);
  if(t==='debuff')at(()=>anTeamHex(f,s[4]));
  if(t==='dash')anDash(f,i,h,u,pt)}
 function anDash(f,i,h,u,pt){const A=f.A,id=f.C.id,p0=A.pos.clone();if(pt)A.face=Math.atan2(pt.x-p0.x,pt.z-p0.z);const dx=Math.sin(A.face),dz=Math.cos(A.face),mx=id==='mage'||id==='hunter'?5:Math.max(1.5,Math.min(5,f.tg?p0.distanceTo(f.tg.pos)+.4:5));let L=0;while(L<mx&&!anBlk(p0.x+dx*(L+.25),p0.z+dz*(L+.25)))L+=.25;
  if(id==='mage'){f.inv=Math.max(f.inv,.25);blinkFx(A,p0);A.pos.x+=dx*L;A.pos.z+=dz*L;blinkFx(A,A.pos)}
  else{const T0=id==='hunter'?.44:h;f.inv=Math.max(f.inv,T0+.08);if(L>.1){A.ln=T0;A.vel.set(dx*L/T0,0,dz*L/T0)}if(id==='hunter'){A.vy=6.2;A.y=.02}else later(h,()=>{if(!anOk(f))return;const q=A.pos,X=q.x-p0.x,Z=q.z-p0.z,L2=X*X+Z*Z||1;for(const e of anEn(f)){const k=Math.max(0,Math.min(1,((e.pos.x-p0.x)*X+(e.pos.z-p0.z)*Z)/L2));if(Math.hypot(e.pos.x-p0.x-X*k,e.pos.z-p0.z-Z*k)<1.2||Math.hypot(e.pos.x-q.x,e.pos.z-q.z)<2.4)anHit(f,e,u*rnd(.9,1.1))}})}}
 function anChain(f,t,u){const A=f.A,L=[A.pos.x,A.pos.z],H=new Set();if(!t||t.dead||A.pos.distanceTo(t.pos)>14)return;for(let k=0;k<4&&t;k++){L.push(t.pos.x,t.pos.z);H.add(t);anHit(f,t,u*(1-k*.2));let nx=null,bd=5.5;for(const e of anEn(f)){if(H.has(e))continue;const d=e.pos.distanceTo(t.pos);if(d<bd){bd=d;nx=e}}t=nx}boltsVis(L);if(AN.net)CO.push('bz',L.map(r2))}
 function anBeam(f,u){const A=f.A,d=new V3(Math.sin(A.face),0,Math.cos(A.face));let L=0;while(L<13&&!anBlk(A.pos.x+d.x*(L+.3),A.pos.z+d.z*(L+.3)))L+=.3;const a=A.pos.clone().setY(1.1+A.y).addScaledVector(d,.4);{const b=a.clone().addScaledVector(d,Math.max(1,L));beamFx(a,b);if(AN.net)CO.push('bm',r2(a.x),r2(a.z),r2(b.x),r2(b.z))}for(const e of anEn(f)){const v=e.pos.clone().sub(A.pos).setY(0),pr=v.dot(d);if(pr>0&&pr<L+.5&&v.addScaledVector(d,-pr).length()<1)anHit(f,e,u)}}
 // лечение, усиления и проклятия работают на всю команду рядом, у героя и у бота одинаково
 // лечение: частое слабее редкого, а чем дольше идёт бой, тем меньше оно помогает
 const ANHL=.44,anHL=s=>ANHL*Math.min(1,s[2]/8)*(AN?Math.max(.35,1-AN.tt/100):1);
 function anTeamHeal(f,s,self){for(const e of anAl(f)){if(self&&e===f)continue;if(e.pos.distanceTo(f.pos)<8)anHeal(e,e.max*.3*s[4]*anHL(s)*(e===f?1:.75),f)}}
 function anTeamBuff(f,k,nm,self){for(const e of anAl(f)){if(self&&e===f)continue;if(e.pos.distanceTo(f.pos)<9){const b=buffV(k);if(e!==f)b[1]=1+(b[1]-1)*.5;if(e.far){CO.push('af',e.i,f.i,AN.rd,ANBK.indexOf(k),r2(b[1]),r1(b[0]),nm);if(AN.n<3)anTxt(e,nm,'crit',.7)}else anGive(e,k,b[1],b[0],nm)}}}
 function anTeamHex(f,k){let n=0;for(const e of anEn(f))if(e.pos.distanceTo(f.pos)<(k==='sleep'?6:7)){n++;if(k==='dis'){anCC(e,'slow',f);anCC(e,'vuln',f)}else anCC(e,'sleep',f);burst(lvl,e.pos.clone().setY(1),k==='sleep'?0x9a8aff:0xd04aff,8,1,1.5,.09,.6,-.5)}return n}
 // после умения своего героя: всё, что получает команда
 function anMine(i){const s=C.sk[i],f=AN.ME;if(s[3]==='heal')anTeamHeal(f,s,1);if(s[3]==='buff')anTeamBuff(f,s[4],s[0],1)}
