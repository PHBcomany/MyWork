  function label(txt,col){const cv=document.createElement('canvas');cv.width=256;cv.height=64;const g=cv.getContext&&cv.getContext('2d');if(g){g.font='bold 28px system-ui,sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(txt,128,40,250);g.fillStyle=col;g.fillText(txt,128,40,250)}
   const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(2.4,.6,1);sp.position.y=2.75;return sp}
  function drop(p){if(p.h&&p.h.parent)p.h.parent.remove(p.h)}
  const N1=(v,a,b)=>{v=+v;return v>a?v<b?v:b:a};
  // вид друга: класс, причёска, оружие и броня, как у него самого
  const LOOKS=['head','chest','hands','legs','feet','back'];
  function myLook(){if(!S)return'';const w=S.eq&&S.eq.weapon;try{return JSON.stringify([S.app||0,w?[w.k|0,w.r|0]:0,S.eq&&S.eq.off?1:0,LOOKS.map(s=>slotLook(s)||0)])}catch(e){return''}}
  function friendHero(p){const S0=S,C0=C,V0=CVOX,H0=HAPP;try{let q=null;try{q=p.ap?JSON.parse(p.ap):null}catch(e){}C=CL[p.ci];CVOX=null;HAPP=null;
    if(Array.isArray(q)){const look={};LOOKS.forEach((s,i)=>{const v=q[3]&&q[3][i];look[s]=typeof v==='string'&&/^(cloth|leather|plate|[a-z]{2,12})\|\d\|\d\|\d{1,2}$/.test(v)?v:'hide'});const a=q[0]&&typeof q[0]==='object'&&!Array.isArray(q[0])?q[0]:null;
     S={app:a?{hc:typeof a.hc==='number'?a.hc&0xffffff:undefined,h:typeof a.h==='string'?a.h.slice(0,16):undefined,b:a.b==null?undefined:a.b,sk:APSK[a.sk]?a.sk:undefined,...Object.fromEntries(Object.entries(a).filter(e=>!['hc','h','b','sk'].includes(e[0])&&(typeof e[1]==='number'||typeof e[1]==='string')).slice(0,8))}:null,eq:{weapon:Array.isArray(q[1])?{k:N1(q[1][0],0,3)|0,r:N1(q[1][1],0,4)|0}:null,off:q[2]?{}:null},look}}
    else S={app:null,eq:{},look:Object.fromEntries(LOOKS.map(s=>[s,'hide']))};
    let h;try{h=hero(C);dressHero(h)}catch(e){S.app=null;h=hero(C)}return h}finally{S=S0;C=C0;CVOX=V0;HAPP=H0}}
  // сообщение игрока: всё, что пришло по сети, приводим к числам и коротким строкам
  function readP(r,p){const ci=Math.max(0,Math.min(CL.length-1,(r.c|0))),nm=String(r.n||'').slice(0,18)||'Игрок',lv=Math.max(1,Math.min(99,r.lv|0));if(typeof r.ap==='string'&&r.ap.length<1500)p.ap=r.ap;const key=ci+'|'+nm+'|'+lv+'|'+(p.ap||'');
   p.v=['city','home','dungeon'].includes(r.v)?r.v:'menu';p.tx=N1(r.x,-200,200);p.tz=N1(r.z,-200,200);p.ty=N1(r.y,0,4);p.tf=N1(r.fa!=null?r.fa:r.f,-1e4,1e4);p.m=N1(r.m,0,1.3);p.nm=nm;p.ci=ci;p.C=CL[ci];p.lv=lv;p.at=performance.now();
   if(p.key!==key){p.key=key;drop(p);p.h=null;p.lbl=nm+' · '+CL[ci].n+' '+lv}}
  function readG(r,p){readP(r,p);p.dead=!!r.dd;p.hp=N1(r.hp,0,1);p.aw=!!r.aw;p.dg=!!r.dg;p.ga=!!r.ga;p.ek=N1(r.ek,0,1e6)|0;p.fk=typeof r.fk==='string'?r.fk.slice(0,60):'';p.f=N1(r.fl,0,999)|0;p.sd=N1(r.sd,0,2e9)|0;p.md=N1(r.md,0,2)|0;p.w=r.w&&typeof r.w==='object'?r.w:null;p.nw=1;
   const here=cur===views.dungeon&&p.v==='dungeon'&&p.fk===CO.fk,co=views.dungeon.coop;
   // первое сообщение: старые события пропускаем
   const ev=Array.isArray(r.ev)?r.ev:[],hs=Array.isArray(r.hits)?r.hits:[];if(p.evn==null||p.evk!==p.fk){p.evk=p.fk;p.evn=ev.length&&p.sn?Math.min(p.evn==null?0:p.evn,1e9):ev.reduce((m,a)=>Math.max(m,a&&a[0]|0),0);p.sn=1}
   for(const a of ev){if(!Array.isArray(a)||!(a[0]>p.evn))continue;p.evn=a[0];if(here&&CO.list.includes(p))try{co.event(p,a)}catch(e){console.warn(e)}}
   if(here&&CO.own){for(const h of hs){if(!Array.isArray(h)||!(h[0]>(p.hn||0)))continue;p.hn=h[0];try{co.hitFrom(p,h[1]|0,h[2],h[3]|0)}catch(e){console.warn(e)}}}
   if(r.ak&&typeof r.ak==='object'&&p===CO.ow){const n=+r.ak[CO.me]||0;while(CO.hits.length&&CO.hits[0][0]<=n)CO.hits.shift()}}
  const say1=(p,r,k,chn)=>{if(r.say&&typeof r.say.t==='string'&&seenSay.get(k)!==r.say.i){const first=!seenSay.has(k)&&!p.hi;seenSay.set(k,r.say.i);if(!first)addMsg(chn,p.nm,r.say.t,0)}};
  function onPeers(q2){for(const q of q2.left){const p=peers.get(q.peer);if(p){drop(p);peers.delete(q.peer)}}
   for(const q of q2.peers){if(q.sameTab||q.kind!=='viewer')continue;let p=peers.get(q.peer);if(!p){p={h:null,key:'',peer:q.peer,pos:new V3()};peers.set(q.peer,p)}const r=q.presence||{};readP(r,p);say1(p,r,q.peer,'all')}
   bar.style.display='block';const n=peers.size;bar.textContent=n?`Онлайн ещё ${n}: `+[...peers.values()].slice(0,4).map(p=>p.nm).join(', '):'Онлайн: только вы'}
  function onG(q2){for(const q of q2.left){const p=gp.get(q.peer);if(p){drop(p);gp.delete(q.peer);if(p.hi){addMsg('grp','',`${p.nm} больше не в игре`,0,1);toast(`${p.nm} больше не в игре`)}}}
   for(const q of q2.peers){if(q.sameTab){CO.me=q.peer;continue}if(q.kind!=='viewer')continue;let p=gp.get(q.peer);const r=q.presence||{};if(!p){p={h:null,key:'',peer:q.peer,pos:new V3(),dodge:0,yy:0,face:0};gp.set(q.peer,p);lookT=3}
    if(!r.n)continue;const v0=p.v,f0=p.fk;readG(r,p);say1(p,r,'g'+q.peer,'grp');
    if(!p.hi){p.hi=1;addMsg('grp','',`${p.nm} в игре`,0,1);if(joinedAt&&performance.now()-joinedAt>2500)toast(`${p.nm} присоединяется к игре`);if(r.gv&&r.gv!==GAMEV)toast(`У героя ${p.nm} другая версия игры. Поставьте одинаковые, иначе подземелья не совпадут`)}
    else if(p.v==='dungeon'&&p.fk!==f0&&p.fk!==CO.fk&&(cur!==views.dungeon||p.sd===CO.sd))toast(`${p.nm}: ${biome(p.f).n}, этаж ${p.f}. Нажмите на имя, чтобы войти следом`);pty=0}
   if(tab==='grp')renderChat()}
  async function makeGroup(){const c=Math.random().toString(36).slice(2,6);await joinGroup(c,true)}
  async function joinGroup(c,asLead){c=String(c||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);if(!c){toast('Введите код группы');return}if(!room)return;try{if(grp)await leaveGroup(true);const g=await room.join('grp-'+c);gcode=c;lead=!!asLead;attach(g);
    addMsg('grp','',lead?`Группа создана. Код: ${c}. Скажите его другу`:`Вы вступили в группу ${c}`,0,1);tab='grp';chatOpen=true;renderChat()}catch(e){toast('Не удалось войти в группу')}}
  // g: общий канал группы. Через него идут положение героев, удары и враги
  function attach(g,onEnd){grp=g;for(const p of gp.values())drop(p);gp.clear();CO.hits=[];CO.ev=[];lastG='';lookT=3;joinedAt=performance.now();g.onPeers(onG,()=>{if(grp!==g)return;grp=null;for(const p of gp.values())drop(p);gp.clear();alone();renderChat();onEnd&&onEnd()});pty=0}
  function alone(){CO.list=[];CO.hs=[P];if(!CO.own&&cur===views.dungeon)views.dungeon.coop.take();CO.own=true;CO.ow=null;CO.hits=[];CO.ev=[];if(cur===views.dungeon)views.dungeon.coop.tick();pty=0}
  async function leaveGroup(quiet){const g=grp;grp=null;for(const p of gp.values())drop(p);gp.clear();lead=false;alone();try{g&&await g.leave()}catch(e){}if(!quiet){addMsg('grp','','Вы вышли из группы',0,1)}renderChat()}
  // герой друга в сцене: плавное движение, прыжок, кувырок, падение
  function place(p,here,dt){if(!p.h){p.h=friendHero(p);p.h.rotation.order='YXZ';const l=label(p.lbl,'#bfe8ff');p.h.add(l);p.h.traverse(o=>{if(o.isMesh)o.castShadow=true});p.fl=0}
   if(p.h.parent!==here){here.add(p.h);p.pos.set(p.tx,0,p.tz);p.face=p.tf;p.gh=null}
   const h=p.h,u=h.userData,dx=p.tx-p.pos.x,dz=p.tz-p.pos.z,d=Math.hypot(dx,dz);if(d>7)p.pos.set(p.tx,0,p.tz);else{const k=Math.min(1,dt*12);p.pos.x+=dx*k;p.pos.z+=dz*k}
   const g=groundH?groundH(p.pos.x,p.pos.z):0;p.gh=p.gh==null?g:p.gh+(g-p.gh)*Math.min(1,dt*14);p.yy+=((p.ty||0)-p.yy)*Math.min(1,dt*16);p.y=p.yy;p.face=lerpA(p.face,p.tf,Math.min(1,dt*14));
   h.position.set(p.pos.x,p.gh+p.yy,p.pos.z);h.rotation.y=p.face;u.air=p.yy>.12?1:0;u.vy=0;u.danger=p.dg;
   if(p.dead){h.rotation.x=Math.max(-PI/2,h.rotation.x-dt*5);h.position.y=p.gh+.15;return}
   if(p.dodge>0){p.dodge-=dt;const k=Math.min(1,1-Math.max(0,p.dodge)/.3),th=ease(k)*2*PI,pv=.85,o=-pv*Math.sin(th);h.rotation.x=p.dodge>0?th:0;h.position.y+=pv-pv*Math.cos(th);h.position.x+=Math.sin(p.face)*o;h.position.z+=Math.cos(p.face)*o;u.air=1}else h.rotation.x=0;
   try{animHero(h,dt,p.m>.05?Math.min(1.3,p.m):d>.12?.7:0,p.ga)}catch(e){}}
  let lookT=0,joinedAt=0,lastLook='',wT=0;
  // кто со мной на этаже и кто ведёт врагов
  function party(now){const inD=cur===views.dungeon;if(!inD||!gp.size){if(CO.list.length||!CO.own)alone();else CO.hs=[P];return}
   const L=[];let o=null;for(const p of gp.values()){if(p.v!=='dungeon'||p.fk!==CO.fk||p.aw||now-p.at>2500)continue;L.push(p);if(CO.first(p.peer,p.ek,CO.me,CO.ek)&&(!o||CO.first(p.peer,p.ek,o.peer,o.ek)))o=p}
   for(const p of L)if(!CO.list.includes(p)){p.pos.set(p.tx,0,p.tz);p.hn=0;for(const e of CO.ev)if(false)break}
   CO.list=L;CO.hs=[P,...L];const was=CO.own;CO.own=!o;if(CO.ow!==o){CO.ow=o;CO.hits=[]}if(CO.own&&!was)views.dungeon.coop.take();views.dungeon.coop.tick()}
  function tick(dt){renderChatLazy(dt);partyUI(dt);const now=performance.now(),v=vname(),inD=cur===views.dungeon;if(dt>0&&now-lastTick>1800&&inD&&CO.list.length)CO.ek=1+Math.max(...CO.list.map(p=>p.ek));lastTick=now;
   if(room&&!lan){sendT-=dt;if(sendT<=0){sendT=.1;const o={v,c:S?S.c:0,n:S?myName():'',lv:S?S.lv||1:1,x:r2(P.pos.x),z:r2(P.pos.z),f:r2(P.face),m:P.mv>.1||P.vel&&P.vel.lengthSq()>.05?1:0,say:mySay,ap:myLook()};const js=JSON.stringify(o);if(js!==lastSent){lastSent=js;room.presence(o).catch(()=>{})}}}
   party(now);
   if(grp){while(CO.ev.length&&now-CO.ev[0].t>1500)CO.ev.shift();while(CO.hits.length&&now-CO.hits[0].t>4000)CO.hits.shift();
    gsendT-=dt;lookT-=dt;if(gsendT<=0||CO.now&&gsendT<(lan?.045:.06)){gsendT=lan?.08:.12;send(now)}}
   const city=cur===views.city?views.city.sc:null,home=null,dl=inD?views.dungeon.coop.lvl:null;
   for(const p of peers.values()){if(city&&p.v==='city'&&![...gp.values()].some(g=>g.nm===p.nm))place(p,city,dt);else drop(p)}
   for(const p of gp.values()){if(dl&&CO.list.includes(p))place(p,dl,dt);else if(city&&p.v==='city')place(p,city,dt);else drop(p)}
   if(!CO.own&&CO.ow&&CO.ow.nw&&CO.ow.w){CO.ow.nw=0;try{views.dungeon.coop.apply(CO.ow.w)}catch(e){console.warn(e)}}}
  let lastTick=0;
  function send(now,away){if(!grp)return;CO.now=0;const v=vname(),inD=v==='dungeon',lk=myLook();if(lk!==lastLook){lastLook=lk;lookT=3}
   const o={v,c:S?S.c:0,n:S?myName():'',lv:S?S.lv||1:1,x:r2(P.pos.x),z:r2(P.pos.z),fa:r2(P.face),m:r2(P.mv||0),hp:P.max?r2(Math.max(0,P.hp/P.max)):1,gv:GAMEV};
   if(P.y>.03)o.y=r2(P.y);if(lead)o.lead=1;if(myGSay)o.say=myGSay;if(lookT>0)o.ap=lk;if(away)o.aw=1;if(P.dead)o.dd=1;
   if(inD){o.fk=CO.fk;o.fl=views.dungeon.F;o.sd=CO.sd;o.md=CO.md;o.ek=CO.ek;o.q=++seq;if(P.h&&P.h.userData.danger)o.dg=1;if(P.gather)o.ga=1;
    if(CO.list.length){if(CO.ev.length)o.ev=CO.ev;if(CO.own){o.w=views.dungeon.coop.snap();const ak={};for(const p of CO.list)if(p.hn)ak[p.peer]=p.hn;o.ak=ak}else if(CO.hits.length)o.hits=CO.hits}}
   const js=JSON.stringify(o);if(js!==lastG){lastG=js;grp.presence(o).catch(()=>{})}}
  let seq=0;
  // свернули игру: сразу передаём врагов другому, вернулись: встаём в конец очереди
  document.addEventListener('visibilitychange',()=>{if(!grp)return;if(document.hidden)send(performance.now(),1);else if(cur===views.dungeon&&CO.list.length)CO.ek=1+Math.max(...CO.list.map(p=>p.ek))});
  // войти к другу
  function follow1(p){if(!S||!p||p.v!=='dungeon')return;if(cur===views.dungeon){if(p.fk===CO.fk)return;if(P.dead){toast('Сначала очнитесь');return}if(p.sd===CO.sd&&p.md===CO.md){views.dungeon.coop.goFloor(p.f);return}toast('Друг в другом подземелье. Закончите свой поход и войдите к нему из города');return}
   HEROIC=p.md>0;EPIC=p.md>1;CO.want={sd:p.sd};goL('dungeon',p.f)}
  const onFloor=fk=>[...gp.values()].filter(p=>p.v==='dungeon'&&p.fk===fk&&!p.aw);
