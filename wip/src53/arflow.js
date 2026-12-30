 // ---- ход матча: выход из ворот, отсчёт, бой, жара и итог ----
 const ANO=off.clone(),ANTX={1:'Один на один',2:'Двое на двое',5:'Пять на пять',10:'Десять на десять'};
 // состав: в каждой команде есть кому лечить, кому держать удар и кому стрелять
 function anTeam(n,own,seed){return anSV(seed,()=>{const ix=k=>CL.findIndex(c=>c.id===k),R=[['paladin','priest','druid','bard'],['warrior','paladin','rogue'],['mage','hunter','priest','druid']].map(a=>shk(a.map(ix))),out=own==null?[]:[own],has=r=>out.some(c=>R[r].includes(c));
  if(n===1)return own==null?[Math.random()*8|0]:out;const need=n===2?[Math.random()<.5?0:1,2]:[0,1,2];for(const r of need)if(out.length<n&&!has(r))out.push(R[r].find(c=>!out.includes(c)));
  let L=[];while(out.length<n){if(!L.length)L=shk([0,1,2,3,4,5,6,7]);const c=L.pop();if(out.filter(x=>x===c).length<Math.ceil(n/6))out.push(c)}return out})}
 const anMsg=(t,c,d)=>{if(!AN)return;AN.ms={t,c:c||'',e:d||1.1};const m=$('#anm');m.textContent=t;m.className=c||'';void m.offsetWidth;m.classList.add('on')};
 const anWon=()=>AN.sc[AN.ME.tm]>AN.sc[1-AN.ME.tm];
 function anBegin(o){const W=ANZ[o.n]||ANZ[1],n=W.n||o.n,lv=o.lv||S.lv||1,sk=o.sk==null?.5:o.sk,seed=o.seed||1+(Math.random()*1e9|0);
  AN={n,W,R:W.R,F:[],ME:null,st:'wait',t:0,rd:0,sc:[0,0],heat:1,cheer:.5,fd:[],o,tt:0,hT:0,mk:0,mkT:0,ow:{t:-1,n:0}};
  const add=f=>{f.i=AN.F.length;AN.F.push(f);return f};
  // бойцы с друзьями стоят у всех в одном порядке, а боты у всех одинаковы: они собраны по общему зерну
  if(o.net)for(const tm of[0,1]){const L=o.net.L.filter(q=>q[1]===tm);for(const[id]of L){const p=id===CO.me?null:MP._gp.get(id);if(id===CO.me)AN.ME=add(anMe(0,tm));else add(p?anPeer(tm,p):anBot(0,tm,AN.F.length%8,lv,sk,seed+AN.F.length))}anTeam(n,null,seed+tm*13+5).slice(L.length).forEach((c,k)=>add(anBot(0,tm,c,lv,sk,seed+tm*97+k*31)))}
  else if(o.T)o.T.forEach((L,tm)=>L.forEach((c,k)=>{if(c==='me')AN.ME=add(anMe(0,tm));else add(anBot(0,tm,c,lv,o.sk2?o.sk2[tm]:sk,seed+tm*97+k*31))}));
  else{AN.ME=add(anMe(0,0));anTeam(n,S.c,seed+3).slice(1).forEach((c,k)=>add(anBot(0,0,c,lv,sk,seed+k*31)));anTeam(n,null,seed+11).forEach((c,k)=>add(anBot(0,1,c,lv,sk,seed+97+k*31)))}
  // одинаковых имён в бою нет
  const nm=new Set();for(const f of AN.F){let t=f.nm,k=0;while(nm.has(t)&&k<60)t=ANNM[f.ap&&JSON.parse(f.ap)[0].g==='f'?'f':'m'][(seed+f.i*7+k++)%22]||t+' II';f.nm=t;if(f.A!==P)f.A.nm=t;nm.add(t)}
  for(const f of AN.F){f.id=1000+f.i;f.spd=1;f.col=fxColOf(f.C);if(f.bot){anModel(f);lvl.add(f.A.h);if(n<=5)anLabel(f)}else if(f.peer)anBody(f)}}
 function anClean(){timers.length=0;for(const s of shots)lvl.remove(s.m);shots=[];for(const t of trees)lvl.remove(t.o);trees=[];thz=[];for(const m of SWL)m.visible=false}
 function anRound(){const A=AN,one=!A.rd;A.rd++;A.st='in';A.heat=1;A.hot=0;A.tt=0;A.t=one?5.2:3.4;A.fd=[];A.sp=null;A.mk=0;anClean();for(const f of A.F)anPlace(f);foes=A.F.filter(f=>f.tm!==A.ME.tm);P.inv=0;lastReady=[];
  // первый выход: бойцы идут из ворот
  if(one){ANH.door=1;for(const f of A.F){const d=f.tm?1:-1;f.go0={x0:f.pos.x+d*(5.4+Math.random()*.6),x1:f.pos.x,z1:f.pos.z,z0:f.pos.z*.3,t:-.05*(f.i%5)};f.pos.x=f.go0.x0;f.pos.z=f.go0.z0}sfx('gate')}
  else anMsg(A.W.win>1?`Раунд ${A.rd}`:'',  'rd',1);anHudAll()}
 // шаг из ворот к своему месту
 function anWalkIn(f,dt){const g=f.go0;if(!g)return 0;g.t+=dt;const k=Math.max(0,Math.min(1,g.t/1.9)),x=g.x0+(g.x1-g.x0)*k,z=g.z0+(g.z1-g.z0)*k;f.pos.x=x;f.pos.z=z;f.A.face=f.tm?-PI/2:PI/2;if(k>=1){f.go0=null;return 0}return k>0?.62:0}
 function anFlow(dt){const A=AN;A.cheer=Math.max(0,A.cheer-dt*.3);ANU.c.value+=(Math.min(1,.1+A.cheer)-ANU.c.value)*Math.min(1,dt*4);if(A.ms&&(A.ms.e-=dt)<=0){A.ms=null;$('#anm').className=''}
  if(A.st==='wait'){A.t+=dt;if(A.own&&(A.t>.8&&A.F.every(f=>!f.peer||f.was)||A.t>17)){for(const f of A.F)if(f.peer&&!f.was)anLeft(f);anRound()}return}
  if(A.st==='in'){const a=A.t;A.t-=dt;if(A.rd===1&&a>4.9&&A.t<=4.9)anMsg(ANTX[A.n],'rd',1.7);if(a>3.2&&A.t<=3.2){ANH.door=0;sfx('gate')}for(let k=3;k>0;k--)if(a>k&&A.t<=k){anMsg(String(k),'ct',.9);sfx('count')}
   if(A.t<=0){A.st='go';A.tt=0;A.cheer=1;for(const f of A.F)f.go0=null;anMsg('Бой!','go',.9);sfx('gong')}}
  else if(A.st==='go'){A.tt+=dt;if(!A.tip&&A.tt>1.2){A.tip=1;tip1('arena',isTouch()?'Уклон спасает от любого удара, прыжок от стрел и шаров':'Уклон (Shift) спасает от любого удара, прыжок (Пробел) от стрел и шаров')}const ov=A.tt-A.W.t;if(ov>0){if(!A.hot){A.hot=1;anMsg('Жара!','hot',1.4);sfx('gong');toast('Песок раскалился: урон растёт с каждой секундой')}A.heat=1+ov*.04}
   const l=[0,1].map(t=>A.F.some(f=>f.tm===t&&!f.dead));if(A.own&&(!l[0]||!l[1]))anRoundEnd(l[0]?0:l[1]?1:-1)}
  else if(A.st==='end'){A.t-=dt;if(A.t<=0&&A.own){if(Math.max(...A.sc)>=A.W.win)anFinish();else anRound()}}}
 function anRoundEnd(w){const A=AN,my=w===A.ME.tm;A.st='end';A.t=w<0?1.8:2.8;A.heat=1;P.hold=false;if(w>=0)A.sc[w]++;const over=Math.max(...A.sc)>=A.W.win;if(over&&A.F.length)A.cheer=1.6;hitstop=Math.max(hitstop,.3);
  anMsg(w<0?'Ничья':over?my?'Победа!':'Поражение':my?'Раунд за вами':'Раунд проигран',w<0?'rd':my?'win':'lose',2.4);sfx(w<0?'gong':my?over?'quest':'chime':'die');if(w>=0)sfx('cheer');
  for(const f of A.F)if(!f.dead){f.w&&(f.w.x=f.w.z=0);f.joy=f.tm===w?rnd(.2,.9):0}anHudAll()}
 function anFinish(){const A=AN;A.st='res';A.win=anWon();A.me=anTot(A.ME);P.hold=false;const r=typeof arnEnd==='function'?arnEnd(A):null;anRes(r)}
 // кто кого победил
 function anFeed(a,v){const A=AN;A.fd.unshift({a:a&&a.tm!==v.tm?a:null,v,t:5});A.fd.length=Math.min(A.fd.length,isTouch()?3:4);A.fk=1;if(a&&a.me&&v.tm!==a.tm){A.mk=A.tt-A.mkT<7?A.mk+1:1;A.mkT=A.tt;if(A.n>1)anMsg(['','Повержен!','Двойной удар!','Тройной удар!'][A.mk]||'Не остановить!','win',1.1)}
  if(v.me&&AN.n>1)toast('Вы выбыли до конца раунда. Смотрите за командой')}
 // камера: сначала показывает соперников, потом героя, а павшему игроку живого союзника
 function anCam(dt){const A=AN;let x=-P.pos.x*.3,z=-P.pos.z*.18,k=Math.min(1,dt*3);if(A.st==='in'&&A.rd===1&&A.t>2.7){const E=A.F.filter(f=>f.tm!==A.ME.tm);x=z=0;for(const f of E){x+=(f.go0?f.go0.x1:f.pos.x)/E.length;z+=(f.go0?f.go0.z1:f.pos.z)/E.length}x=x*.8-P.pos.x;z-=P.pos.z;if(A.t>5)k=1}
  else if(A.st==='wait'){x=-P.pos.x;z=-P.pos.z;k=1}
  else if(P.dead&&A.st!=='in'){let s=A.sp;if(!s||s.dead){const L=A.F.filter(f=>!f.dead);s=A.sp=L.find(f=>f.tm===A.ME.tm)||L[0]||null}if(s){x=s.pos.x-P.pos.x;z=s.pos.z-P.pos.z}else{x=FOC.x;z=FOC.z}}
  FOC.x+=(x-FOC.x)*k;FOC.z+=(z-FOC.z)*k;follow(cam,ANO,k===1?1:Math.min(1,dt*5))}
 // ---- кадр арены ----
 function anUpd(dt){T+=dt;TC+=dt;const A=AN;if(!A){anAmb(dt);return}if(paused&&!A.net){anAmb(dt);return}if(A.net){anNet(dt);if(AN!==A)return}const ME=A.ME,m=mods(),q=ME.q,go=A.st==='go';anFlow(dt);if(!AN)return;
  P.mp=Math.min(P.mmax||100,(P.mp||0)+dt*(5+stat(2)*.4));P.cd=P.cd.map(v=>Math.max(0,v-dt));P.acd=Math.max(0,P.acd-dt);P.ctime=(P.ctime||0)+dt;P.lock-=dt;
  for(let i=timers.length-1;i>=0;i--){const t=timers[i];if(!t)continue;t.t-=dt;if(t.t<=0){timers.splice(i,1);t.f();if(!AN||AN!==A)return}}
  if(P.hold&&go)attack();
  const still=!go||q.stun>0||q.root>0,wi=anWalkIn(ME,dt);let mv=moveP(dt,blocked,still?0:m.spd*(q.slow>0?.55:1)*(P.lock>0&&C.ba!=='melee'?.7:1),0);if(still&&P.ln>0&&!go)P.ln=0;if(wi)mv=P.mv=wi;
  if(ME.kb.lengthSq()>.02&&!P.dead){const x=P.pos.x+ME.kb.x*dt,z=P.pos.z+ME.kb.z*dt;if(!anBlk(x,z)){P.pos.x=x;P.pos.z=z}ME.kb.multiplyScalar(Math.max(0,1-dt*9))}
  if(P.y<.7&&!P.dead&&!wi)pushOut(P.pos,.26,P.vel.x,P.vel.z,dt);if(!ME.go0)anClamp(P.pos);
  if(P.y<=0&&!(P.pre>0)){P.airAt=0;if(P.slam){const s=P.slam;P.slam=null;if(!P.dead&&anCan())strike('airDn',s.dmg,s.Rr,s.col,s.sp,s.crit,wkT())}}placeHero(lvl);
  if(P.dead){P.h.rotation.x=Math.max(-PI/2,P.h.rotation.x-dt*5);P.h.position.y=.15}else{const u=P.h.userData;u.danger=1;P.h.rotation.z=q.stun>0?q.sleep>0?Math.sin(T*2)*.09:Math.sin(T*13)*.05:0;animHero(P.h,dt,mv,false);dust(lvl,dt)}
  updBuffs(dt);anTimers(ME,dt);
  // порядок ходов меняется каждый кадр: иначе первая команда всегда бьёт на миг раньше
  if(!A.FR||A.FR.length!==A.F.length)A.FR=A.F.slice().reverse();A.odd=!A.odd;for(const f of A.odd?A.F:A.FR){if(f.me)continue;anTimers(f,dt);const w=anWalkIn(f,dt);if(f.far&&!w){anFar(f,dt);continue}if(go&&!f.dead&&!(f.q.stun>0))anThink(f,dt);else{f.w.x=f.w.z=0;if(f.wn)f.wn=null}if(w){const h=f.A.h;h.position.set(f.pos.x,0,f.pos.z);h.rotation.set(0,f.A.face,0);h.userData.danger=1;h.userData.air=0;animHero(h,dt,w)}else anGo(f,dt);
   if(f.joy>0&&A.st==='end'&&(f.joy-=dt)<=0&&!f.dead&&f.A.y<=0){f.A.vy=6.4;f.A.y=.01;f.joy=rnd(.7,1.3)}}
  anApart(dt);anStuns(dt);anShots(dt);anDruid(dt);
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.f(f.m,Math.min(1,f.t/f.d));if(f.t>=f.d){if(f.e)f.e();else lvl.remove(f.m);fx.splice(i,1)}}
  CUTP.value.set(P.pos.x,P.y+1,P.pos.z);CUTE.value.copy(cam.position);plight.position.set(P.pos.x,3,P.pos.z+.5);{PLF.t-=dt;const k=Math.max(0,PLF.t/PLF.d);plight.color.copy(PLB);if(k>0)plight.color.lerp(PLF.c,k*.6);plight.intensity=.35+PLF.k*k*.8}
  anCam(dt);anAmb(dt);anSun();xray.position.set(P.pos.x,.09,P.pos.z);xray.visible=false;aimRing.visible=!isTouch()&&!!P.aim&&!P.dead&&A.st!=='res';if(P.aim){aimRing.position.set(P.aim.x,.07,P.aim.z);aimRing.rotation.z+=dt}
  BL.begin();for(const f of A.F)if(!f.dead)BL.put(f.pos.x,0,f.pos.z,1.35*Math.max(.45,1-(f.me?P.y:f.A.y)*.3));BL.end();anBars();anHud(dt);hud()}
 // звёздочки над оглушённым, сонные буквы над спящим
 function anStuns(dt){for(const f of AN.F){if(f.dead)continue;const q=f.q;if(q.sleep>0){if(Math.random()<dt*2.2)floater(f.pos.clone().add(new V3(rnd(-.3,.3),.6,0)),'z','')}else if(q.stun>0&&Math.random()<dt*9){const a=T*7+f.i;star(lvl,new V3(f.pos.x+Math.cos(a)*.38,2.15,f.pos.z+Math.sin(a)*.38),0xffe27a,.34,.26)}if(q.slow>0&&Math.random()<dt*5)puff(lvl,new V3(f.pos.x+rnd(-.3,.3),.15,f.pos.z+rnd(-.3,.3)),0x8ab4ff,.25,.6,.4)}}
