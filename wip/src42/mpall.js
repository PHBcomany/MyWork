 // ===== Игра вместе: по Wi-Fi или группой на странице Claude, чат, облачное сохранение =====
 // связь по Wi-Fi: те же действия, что у комнаты на странице Claude. Адрес даёт тот, кто открыл игру
 const NET={connect(url){return new Promise((ok,no)=>{let ws=null,me='',cb=null,end=null,st=0;const hold=[],T=setTimeout(()=>fail('Игра не отвечает. Проверьте адрес и сеть'),6000);
  const fail=t=>{if(st)return;st=3;clearTimeout(T);try{ws&&ws.close()}catch(e){}no(new Error(t))};
  try{ws=new WebSocket(url)}catch(e){fail('Такого адреса нет');return}
  const r={async presence(o){if(ws.readyState===1&&ws.bufferedAmount<2e5)ws.send(JSON.stringify({t:'p',c:'',d:o}))},onPeers(f,e){cb=f;end=e;f({peers:[{peer:me,sameTab:true}],left:[]});while(hold.length)f(hold.shift())},async leave(){st=3;ws.close()}};
  ws.onopen=()=>ws.send(JSON.stringify({t:'hi',p:1}));
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}if(!m||st===3)return;if(m.t==='me'&&!st){me=String(m.id);st=1;clearTimeout(T);ok(r)}
   else if(m.t==='peers'&&m.c===''){const q={peers:(Array.isArray(m.p)?m.p:[]).map(a=>({peer:String(a[0]),kind:'viewer',presence:a[1]})),left:(Array.isArray(m.x)?m.x:[]).map(id=>({peer:String(id)}))};if(cb)cb(q);else hold.push(q)}};
  ws.onclose=e=>{if(!st){fail(e.code===4001?'В этой игре уже 10 героев':e.code===4004?'У друга другая версия игры. Поставьте одинаковые':'Не удалось подключиться. Проверьте, что игра у друга открыта');return}if(st===1){st=2;end&&end(e.code)}}})}};
 const MP=(()=>{let room=null,grp=null,gcode='',lead=false,lan=null,db=null,uid=null,pulled=false,dirty=false,sendT=0,gsendT=0,lastSent='',lastG='',sayI=0,gsayI=0,mySay=null,myGSay=null,lookT=0,joinedAt=0,lastLook='',lastTick=0,seq=0,ptT=0,ptK='',split=null,tgT=0,near=[],finding=0,busy='';
  const peers=new Map(),gp=new Map(),seenSay=new Map(),msgs=[];let tab='grp',chatOpen=false,unread=0;
  const bar=document.createElement('div');bar.id='mpbar';document.body.appendChild(bar);bar.style.display='none';
  const ch=document.createElement('div');ch.id='chat';ch.innerHTML=`<div class="cht"><button data-t="all">Общий</button><button data-t="grp" class="on">Друзья</button><span class="sp"></span><button class="cx" title="Свернуть">—</button></div><div class="chl"></div><div class="chg"></div><form class="chf"><input maxlength="120" placeholder="Написать сообщение…" autocomplete="off"><button class="btn sm">›</button></form>`;document.body.appendChild(ch);
  const chb=document.createElement('button');chb.id='chatb';chb.setAttribute('aria-label','Чат');chb.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5h16v10H9l-5 4z"/></svg><i></i>';document.body.appendChild(chb);
  const pt=document.createElement('div');pt.id='party';$('#unit').after(pt);
  const chl=ch.querySelector('.chl'),chg=ch.querySelector('.chg'),inp=ch.querySelector('input');
  const vname=()=>cur===views.city?'city':cur===views.home?'home':cur===views.dungeon?'dungeon':'menu',net=()=>!!(room||grp);
  const myName=()=>S&&DB.chars[DB.cur]?String(DB.chars[DB.cur].name).slice(0,18):'Игрок';
  function addMsg(chn,who,text,me,sys){msgs.push({chn,who:String(who||'').slice(0,18),text:String(text||'').slice(0,120),me,sys});if(msgs.length>80)msgs.shift();if(!chatOpen&&!me&&!sys){unread++;if(chn==='grp')chb.classList.add('blink')}renderChat()}
  function renderChat(){const on=!!(S&&cur&&cur.walk&&net());if(!room)tab='grp';document.body.classList.toggle('chaton',on&&chatOpen);ch.style.display=on&&chatOpen?'flex':'none';chb.style.display=on&&!chatOpen?'grid':'none';chb.querySelector('i').textContent=unread?String(Math.min(9,unread)):'';chb.querySelector('i').style.display=unread?'grid':'none';
   ch.querySelectorAll('.cht [data-t]').forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);if(b.dataset.t==='all')b.hidden=!room});chl.textContent='';
   for(const m of msgs.filter(m=>m.chn===tab).slice(-40)){const d=document.createElement('div');d.className='cm'+(m.sys?' sys':'');if(!m.sys){const w=document.createElement('b');w.textContent=m.who+': ';w.style.color=m.me?'#ffd070':'#8ad0ff';d.append(w)}d.append(document.createTextNode(m.text));chl.appendChild(d)}chl.scrollTop=chl.scrollHeight;
   chg.style.display=tab==='grp'&&!lan?'block':'none';if(tab==='grp'&&!lan)renderGrp()}
  // группа по коду: только на странице Claude, где есть общая комната
  function renderGrp(){chg.textContent='';const row=(...els)=>{const d=document.createElement('div');d.className='gr';d.append(...els);chg.appendChild(d);return d};const btn=(t,f,c)=>{const b=document.createElement('button');b.className='btn sm '+(c||'');b.textContent=t;b.onclick=f;return b};
   if(!room)return;
   if(!grp){const ci=document.createElement('input');ci.placeholder='Код группы';ci.maxLength=8;ci.className='gcode';row(btn('Создать группу',()=>makeGroup()),ci,btn('Вступить',()=>joinGroup(ci.value)))}
   else row(document.createTextNode(`Код группы: ${gcode} · ${[myName(),...[...gp.values()].map(p=>p.nm)].join(', ')}`),btn('Выйти',()=>leaveGroup(),'ghost'))}
  ch.querySelectorAll('.cht [data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderChat()});ch.querySelector('.cx').onclick=()=>{chatOpen=false;renderChat()};chb.onclick=()=>{chatOpen=true;unread=0;chb.classList.remove('blink');renderChat()};
  ch.querySelector('.chf').onsubmit=e=>{e.preventDefault();const t=inp.value.trim().replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').slice(0,120);if(!t)return;inp.value='';inp.blur();
   if(tab==='grp'){if(!grp){addMsg('grp','','Рядом нет друзей. Откройте «Играть вместе»',0,1);return}myGSay={i:++gsayI,t};addMsg('grp',myName(),t,1)}else{if(!room)return;mySay={i:++sayI,t};addMsg('all',myName(),t,1)}lastSent='';lastG=''};
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')inp.blur()});
  addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='INPUT'&&e.target.tagName!=='BUTTON'&&S&&cur&&cur.walk&&net()&&!$('#modal').classList.contains('on')){chatOpen=true;unread=0;chb.classList.remove('blink');renderChat();inp.focus();e.preventDefault()}});
  function label(txt,col){const cv=document.createElement('canvas');cv.width=256;cv.height=64;const g=cv.getContext&&cv.getContext('2d');if(g){g.font='bold 28px system-ui,sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(txt,128,40,250);g.fillStyle=col;g.fillText(txt,128,40,250)}
   const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(2.4,.6,1);sp.position.y=2.75;return sp}
  function drop(p){if(p.h&&p.h.parent)p.h.parent.remove(p.h)}
  // модель больше не нужна (друг переоделся или вышел): освобождаем память видеокарты
  function junk(p){drop(p);if(p.lb){p.lb.material.map.dispose();p.lb.material.dispose();p.lb=null}p.h=null}
  const N1=(v,a,b)=>{v=+v;return v>a?v<b?v:b:a};
  // вид друга: класс, внешность, оружие и броня, как у него самого
  const LOOKS=['head','chest','hands','legs','feet','back'];
  function myLook(){if(!S)return'';const w=S.eq&&S.eq.weapon;try{return JSON.stringify([S.app||0,w?[w.k|0,w.r|0]:0,S.eq&&S.eq.off?1:0,LOOKS.map(s=>slotLook(s)||0)])}catch(e){return''}}
  function friendHero(p){const S0=S,C0=C,V0=CVOX,H0=HAPP;try{let q=null;try{q=p.ap?JSON.parse(p.ap):null}catch(e){}C=CL[p.ci];CVOX=null;HAPP=null;const look={},K=Array.isArray(q)&&Array.isArray(q[3])?q[3]:[];LOOKS.forEach((s,i)=>{look[s]=typeof K[i]==='string'&&/^[a-z]{2,12}\|\d\|\d\|\d{1,2}$/.test(K[i])?K[i]:'hide'});
    let app=null;const a=Array.isArray(q)?q[0]:null;if(a&&typeof a==='object'&&!Array.isArray(a)){app={};for(const[k,v]of Object.entries(a).slice(0,12))if(/^[a-z]{1,8}$/i.test(k)&&(typeof v==='number'&&isFinite(v)||typeof v==='string'&&v.length<20||typeof v==='boolean'))app[k]=v}
    const w=Array.isArray(q)&&Array.isArray(q[1])?q[1]:null;S={app,eq:{weapon:w?{k:N1(w[0],0,3)|0,r:N1(w[1],0,4)|0}:null,off:Array.isArray(q)&&q[2]?{}:null},look};
    let h;try{h=hero(C);dressHero(h)}catch(e){S.app=null;S.look=Object.fromEntries(LOOKS.map(s=>[s,'hide']));h=hero(C)}return h}finally{S=S0;C=C0;CVOX=V0;HAPP=H0}}
  // сообщение игрока: всё, что пришло по сети, приводим к числам и коротким строкам
  function readP(r,p){const ci=Math.max(0,Math.min(CL.length-1,(r.c|0))),nm=String(r.n||'').slice(0,18)||'Игрок',lv=Math.max(1,Math.min(99,r.lv|0));if(typeof r.ap==='string'&&r.ap.length<1500)p.ap=r.ap;const key=ci+'|'+nm+'|'+lv+'|'+(p.ap||'');
   p.v=['city','home','dungeon'].includes(r.v)?r.v:'menu';p.tx=N1(r.x,-200,200);p.tz=N1(r.z,-200,200);p.ty=N1(r.y,0,4);p.tf=N1(r.fa!=null?r.fa:r.f,-1e4,1e4);p.m=N1(r.m,0,1.3);p.nm=nm;p.ci=ci;p.C=CL[ci];p.lv=lv;p.at=performance.now();
   if(p.key!==key){p.key=key;junk(p);p.lbl=nm+' · '+CL[ci].n+' '+lv}}
  function readG(r,p){readP(r,p);p.dead=!!r.dd;p.hp=N1(r.hp,0,1);p.aw=!!r.aw;p.dg=!!r.dg;p.ga=!!r.ga;p.ek=N1(r.ek,0,1e6)|0;p.fk=p.v==='dungeon'&&typeof r.fk==='string'?r.fk.slice(0,60):'';p.f=Math.max(1,N1(r.fl,0,999)|0);p.sd=N1(r.sd,0,2e9+1)|0;p.md=N1(r.md,0,2)|0;p.w=r.w&&typeof r.w==='object'?r.w:null;p.nw=1;p.cp=Array.isArray(r.cp)?[r.cp[0]?1:0,N1(r.cp[1],-200,200),N1(r.cp[2],-200,200),N1(r.cp[3],-1e4,1e4),r.cp[4]?1:0]:null;
   const here=cur===views.dungeon&&!!p.fk&&p.fk===CO.fk&&CO.list.includes(p),co=views.dungeon.coop,ev=Array.isArray(r.ev)?r.ev:[];
   if(p.evn==null)p.evn=ev.reduce((m,a)=>Math.max(m,a&&a[0]|0),0);
   for(const a of ev){if(!Array.isArray(a)||!(a[0]>p.evn))continue;p.evn=a[0];if(here)try{co.event(p,a)}catch(e){console.warn(e)}}
   if(here&&CO.own&&r.to===CO.me&&Array.isArray(r.hits))for(const h of r.hits){if(!Array.isArray(h)||!(h[0]>(p.hn||0)))continue;p.hn=h[0];try{co.hitFrom(p,h[1]|0,h[2],h[3]|0)}catch(e){console.warn(e)}}
   if(r.ak&&typeof r.ak==='object'&&p===CO.ow){const n=+r.ak[CO.me]||0;while(CO.hits.length&&CO.hits[0][0]<=n)CO.hits.shift()}}
  const where=p=>p.v==='dungeon'?`${biome(p.f).n}, этаж ${p.f}`:p.v==='city'?'в столице':p.v==='home'?'у себя дома':'в меню';
  const say1=(p,r,k,chn)=>{if(r.say&&typeof r.say.t==='string'&&seenSay.get(k)!==r.say.i){const first=!seenSay.has(k)&&!p.hi;seenSay.set(k,r.say.i);if(!first)addMsg(chn,p.nm,r.say.t,0)}};
  function onPeers(q2){for(const q of q2.left){const p=peers.get(q.peer);if(p){junk(p);peers.delete(q.peer)}}
   for(const q of q2.peers){if(q.sameTab||q.kind!=='viewer')continue;let p=peers.get(q.peer);if(!p){p={h:null,key:'',peer:q.peer,pos:new V3(),yy:0,y:0,face:0};peers.set(q.peer,p)}const r=q.presence||{};readP(r,p);say1(p,r,q.peer,'all');p.hi=1}
   bar.style.display='block';const n=peers.size;bar.textContent=n?`Онлайн ещё ${n}: `+[...peers.values()].slice(0,4).map(p=>p.nm).join(', '):'Онлайн: только вы'}
  function onG(q2){for(const q of q2.left){const p=gp.get(q.peer);if(p){junk(p);gp.delete(q.peer);if(p.hi){addMsg('grp','',`${p.nm} больше не в игре`,0,1);toast(`${p.nm} больше не в игре`)}}}
   for(const q of q2.peers){if(q.sameTab){CO.me=q.peer;continue}if(q.kind!=='viewer')continue;let p=gp.get(q.peer);const r=q.presence||{};if(!p){p={h:null,key:'',peer:q.peer,pos:new V3(),dodge:0,yy:0,y:0,face:0,C:CL[0]};gp.set(q.peer,p);lookT=3;lastG=''}
    if(!r.n)continue;const f0=p.fk;readG(r,p);say1(p,r,'g'+q.peer,'grp');
    if(!p.hi){p.hi=1;addMsg('grp','',`${p.nm} в игре`,0,1);toast(performance.now()-joinedAt>2500?`${p.nm} присоединяется к игре`:`С вами ${p.nm}, ${where(p)}`);if(r.gv&&r.gv!==GAMEV)toast(`У героя ${p.nm} другая версия игры. Поставьте одинаковые, иначе подземелья не совпадут`)}
    else if(p.fk&&p.fk!==CO.fk&&cur===views.dungeon&&p.sd===CO.sd&&p.md===CO.md&&p.f===views.dungeon.F&&!p.bad){p.bad=1;toast('Этаж у вас и у друга построен по-разному. Поставьте одну и ту же версию игры')}
    else if(p.fk&&p.fk!==f0&&p.fk!==CO.fk&&(cur!==views.dungeon||p.sd===CO.sd))toast(`${p.nm}: ${where(p)}. Нажмите на имя друга, чтобы войти следом`);ptT=0;tgT=Math.min(tgT,.15)}
   if(tab==='grp'&&chatOpen&&!lan)renderGrp()}
  async function makeGroup(){const c=Math.random().toString(36).slice(2,6);await joinGroup(c,true)}
  async function joinGroup(c,asLead){c=String(c||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);if(!c){toast('Введите код группы');return}if(!room)return;try{if(grp)await leaveGroup(true);const g=await room.join('grp-'+c);gcode=c;lead=!!asLead;attach(g);
    addMsg('grp','',lead?`Группа создана. Код: ${c}. Скажите его другу`:`Вы вступили в группу ${c}`,0,1);tab='grp';chatOpen=true;renderChat()}catch(e){toast('Не удалось войти в группу')}}
  // g: общий канал друзей. Через него идут положение героев, удары и враги
  function attach(g,onEnd){grp=g;for(const p of gp.values())junk(p);gp.clear();CO.hits=[];CO.ev=[];lastG='';lookT=3;joinedAt=performance.now();ptT=0;g.onPeers(onG,c=>{if(grp!==g)return;grp=null;for(const p of gp.values())junk(p);gp.clear();alone();renderChat();onEnd&&onEnd(c)});renderChat()}
  function alone(){split=null;CO.list=[];CO.hs=[P];CO.ow=null;CO.hits=[];CO.ev=[];if(!CO.own){CO.own=true;if(cur===views.dungeon)views.dungeon.coop.take()}ptT=0}
  async function leaveGroup(quiet){const g=grp;grp=null;for(const p of gp.values())junk(p);gp.clear();lead=false;alone();try{g&&await g.leave()}catch(e){}if(!quiet)addMsg('grp','','Вы вышли из группы',0,1);renderChat()}
  // герой друга в сцене: плавное движение, прыжок, кувырок, падение
  function place(p,here,dt){if(!p.h){p.h=friendHero(p);p.h.rotation.order='YXZ';p.h.userData.mate=1;p.lb=label(p.lbl,'#bfe8ff');p.h.add(p.lb);p.h.traverse(o=>{if(o.isMesh)o.castShadow=true})}
   if(p.h.parent!==here){here.add(p.h);p.h.visible=true;p.h.userData._cull=0;p.pos.set(p.tx,0,p.tz);p.face=p.tf;p.gh=null}
   const h=p.h,u=h.userData,dx=p.tx-p.pos.x,dz=p.tz-p.pos.z,d=Math.hypot(dx,dz);if(d>7)p.pos.set(p.tx,0,p.tz);else{const k=Math.min(1,dt*12);p.pos.x+=dx*k;p.pos.z+=dz*k}
   const g=groundH?groundH(p.pos.x,p.pos.z):0;p.gh=p.gh==null?g:p.gh+(g-p.gh)*Math.min(1,dt*14);p.yy+=((p.ty||0)-p.yy)*Math.min(1,dt*16);p.y=p.yy;p.face=lerpA(p.face,p.tf,Math.min(1,dt*14));
   h.position.set(p.pos.x,p.gh+p.yy,p.pos.z);h.rotation.y=p.face;u.air=p.yy>.12?1:0;u.vy=0;u.pre=0;u.danger=p.dg;u.roll=p.dodge>0?1:0;
   if(p.dead){h.rotation.x=Math.max(-PI/2,h.rotation.x-dt*5);h.position.y=p.gh+.15;return}
   if(p.dodge>0){p.dodge-=dt;const k=Math.min(1,1-Math.max(0,p.dodge)/.3),th=ease(k)*2*PI,pv=.85,o=-pv*Math.sin(th);h.rotation.x=p.dodge>0?th:0;h.position.y+=pv-pv*Math.cos(th);h.position.x+=Math.sin(p.face)*o;h.position.z+=Math.cos(p.face)*o;u.air=1}else h.rotation.x=0;
   try{animHero(h,dt,p.m>.05?Math.min(1.3,p.m):d>.12?.7:0,p.ga)}catch(e){}}
  // кто со мной на этаже и кто ведёт врагов
  function party(now,dt){if(cur!==views.dungeon){if(CO.list.length||!CO.own)alone();return}
   const L=[...gp.values()].filter(p=>p.fk&&p.fk===CO.fk&&!p.aw&&now-p.at<=2500);
   // связь замирала, и каждый вёл врагов сам. Те же друзья снова видны: кто остался один, встаёт в конец очереди.
   // Если друг за это время вышел и вошёл заново, у него новый номер входа: он и так последний
   if(!L.length){const g=CO.list.filter(p=>gp.get(p.peer)===p&&p.fk===CO.fk&&!p.aw);if(g.length)split=g.map(p=>p.peer+'|'+p.ek)}
   else if(split){if(L.some(p=>split.includes(p.peer+'|'+p.ek))){CO.ek=1+Math.max(...L.map(p=>p.ek));lastG=''}split=null}
   let o=null;for(const p of L){if(CO.first(p.peer,p.ek,CO.me,CO.ek)&&(!o||CO.first(p.peer,p.ek,o.peer,o.ek)))o=p;if(!CO.list.includes(p))p.pos.set(p.tx,0,p.tz)}
   CO.list=L;CO.hs=[P,...L];if(CO.ow!==o){CO.ow=o;CO.hits=[]}const was=CO.own;CO.own=!o;if(CO.own&&!was)views.dungeon.coop.take();views.dungeon.coop.tick(dt)}
  // d: столько миллисекунд игра не могла слушать сеть (строила этаж или была свёрнута), за это время друзья не «пропали»
  function awake(d){for(const p of gp.values())p.at+=d;lastTick=performance.now()}
  const back=()=>{if(cur===views.dungeon&&CO.list.length)CO.ek=1+Math.max(...CO.list.map(p=>p.ek))};
  function tick(dt){const now=performance.now(),gap=lastTick?now-lastTick:0,rd=Math.min(.25,gap/1000),v=vname();if(gap>600){awake(gap);if(gap>1800)back()}lastTick=now;renderChatLazy(rd);partyUI(rd);
   if(room){sendT-=rd;if(sendT<=0){sendT=.1;const o={v,c:S?S.c:0,n:S?myName():'',lv:S?S.lv||1:1,x:r2(P.pos.x),z:r2(P.pos.z),f:r2(P.face),m:P.mv>.1||P.vel&&P.vel.lengthSq()>.05?1:0,say:mySay,ap:myLook()};const js=JSON.stringify(o);if(js!==lastSent){lastSent=js;room.presence(o).catch(()=>{})}}}
   party(now,rd);
   if(grp){while(CO.ev.length&&now-CO.ev[0].t>1500)CO.ev.shift();while(CO.hits.length&&now-CO.hits[0].t>4000)CO.hits.shift();
    gsendT-=rd;lookT-=rd;const step=lan?.08:.12;if(gsendT<=0||lan&&CO.now&&gsendT<step-.04){gsendT=step;send()}}
   const city=cur===views.city?views.city.sc:null,dl=cur===views.dungeon?views.dungeon.coop.lvl:null,sd=Math.min(.05,rd);
   for(const p of peers.values()){if(city&&p.v==='city'&&![...gp.values()].some(g=>g.nm===p.nm))place(p,city,sd);else drop(p)}
   for(const p of gp.values()){if(dl&&CO.list.includes(p))place(p,dl,sd);else if(city&&p.v==='city')place(p,city,sd);else drop(p)}
   if(!CO.own&&CO.ow&&CO.ow.nw&&CO.ow.w){CO.ow.nw=0;try{views.dungeon.coop.apply(CO.ow.w)}catch(e){console.warn(e)}}
   if($('#tg')&&(tgT-=rd)<=0){tgT=1.2;look();tgDraw()}}
  function send(away){if(!grp)return;CO.now=0;const v=vname(),lk=myLook();if(lk!==lastLook){lastLook=lk;lookT=3}
   const o={v,c:S?S.c:0,n:S?myName():'',lv:S?S.lv||1:1,x:r2(P.pos.x),z:r2(P.pos.z),fa:r2(P.face),m:r2(P.mv||0),hp:P.max?r2(Math.max(0,P.hp/P.max)):1,gv:GAMEV};
   if(P.y>.03)o.y=r2(P.y);if(myGSay)o.say=myGSay;if(lookT>0)o.ap=lk;if(away||document.hidden)o.aw=1;if(P.dead)o.dd=1;
   if(v==='dungeon'){o.fk=CO.fk;o.fl=views.dungeon.F;o.sd=CO.sd;o.md=CO.md;o.ek=CO.ek;o.q=++seq;if(P.h&&P.h.userData.danger)o.dg=1;if(P.gather)o.ga=1;const c=views.dungeon.CP;if(c&&S.cpet)o.cp=[S.cpet.k==='bear'?1:0,r2(c.p.x),r2(c.p.z),r2(c.o.rotation.y),c.at>0?1:0];
    if(CO.list.length){if(CO.ev.length)o.ev=CO.ev;if(CO.own){o.w=views.dungeon.coop.snap();const ak={};for(const p of CO.list)if(p.hn)ak[p.peer]=p.hn;o.ak=ak}else{if(CO.hits.length)o.hits=CO.hits;o.to=CO.ow.peer}}}
   const js=JSON.stringify(o);if(js!==lastG){lastG=js;grp.presence(o).catch(()=>{})}}
  // свернули игру: сразу передаём врагов другому. Вернулись: встаём в конец очереди
  document.addEventListener('visibilitychange',()=>{if(!grp)return;if(document.hidden)send(1);else{lastG='';back()}});
  const onFloor=fk=>[...gp.values()].filter(p=>p.fk===fk&&!p.aw);
  // пойти к другу
  function follow1(p){if(!S||!p||!cur||!cur.walk)return;if(p.v!=='dungeon'){if(p.v==='city'&&cur===views.home){closeModal();goL('city','tp')}else toast(p.v==='city'&&cur===views.city?`${p.nm} где-то здесь, в столице`:p.v==='home'?`${p.nm} у себя дома. Встретьтесь в столице`:`${p.nm} сейчас ${where(p)}`);return}
   if(cur===views.dungeon){if(p.fk===CO.fk){toast(`${p.nm} на этом же этаже`);return}if(P.dead){toast('Сначала герою нужно встать');return}if(p.sd===CO.sd&&p.md===CO.md){closeModal();CO.want={sd:p.sd,to:p.peer};views.dungeon.coop.goFloor(p.f);return}toast(`${p.nm} в другом подземелье. Закончите свой поход и войдите к нему из дома или города`);return}
   closeModal();HEROIC=p.md>0;EPIC=p.md>1;CO.want={sd:p.sd,to:p.peer};goL('dungeon',p.f)}
  // ---- друзья слева под портретом: здоровье, где находятся, вход к ним ----
  function partyUI(rd){ptT-=rd;if(ptT>0)return;ptT=.2;const on=!!(S&&cur&&cur.walk),L=on?[...gp.values()].filter(p=>p.hi):[],k=L.map(p=>[p.peer,p.nm,p.lv,where(p),p.dead,p.aw,p.fk===CO.fk&&cur===views.dungeon].join('|')).join('~');
   if(k!==ptK){ptK=k;pt.innerHTML=L.slice(0,6).map(p=>{const same=cur===views.dungeon&&p.fk===CO.fk,go=p.v==='dungeon'&&!same;return`<button class="pm${p.dead?' dead':''}${go?' go':''}${p.aw?' aw':''}" data-p="${esc(p.peer)}" style="--c:${hx(p.C.col)}"><b>${esc(p.nm)}</b><span>${p.lv}</span><i><u></u></i><em>${p.dead?'упал, поднимите!':p.aw?'свернул игру':same?'рядом':go?where(p)+' · войти':where(p)}</em></button>`}).join('');pt.querySelectorAll('.pm').forEach(b=>b.onclick=()=>follow1(gp.get(b.dataset.p)))}
   pt.querySelectorAll('.pm').forEach(b=>{const p=gp.get(b.dataset.p);if(p)b.querySelector('u').style.width=(p.hp==null?100:p.hp*100)+'%'})}
  // ---- окно «Играть вместе» ----
  // открыть игру и найти чужую умеет приложение: на Windows действия даёт программа, на телефоне часть Android
  const L0=()=>{if(!window.dgLan){const c=window.Capacitor,l=c&&c.Plugins&&c.Plugins.Lan;if(l&&l.open)window.dgLan={open:name=>l.open({name}),close:()=>l.close(),find:()=>l.find().then(r=>r.games||[])}}return window.dgLan};
  function together(){busy='';tgT=0;near=[];modal('Играть вместе','<div id="tg"></div>',[['Закрыть',null,'ghost']]);tgDraw();look()}
  async function look(){if(lan||!L0()||finding)return;finding=1;try{const l=await L0().find();if(Array.isArray(l)){near=l.filter(g=>g&&typeof g.ip==='string').slice(0,8);tgDraw()}}catch(e){}finding=0}
  let tgK='';function tgDraw(){const el=$('#tg');if(!el)return;const fr=[...gp.values()].filter(p=>p.hi),list=fr.map(p=>`<div class="tgr" style="--c:${hx(p.C.col)}"><div><b>${esc(p.nm)}</b><span>${p.C.n}, ${p.lv} ур. · ${p.dead?'упал':where(p)}</span></div>${p.v==='dungeon'&&!(cur===views.dungeon&&p.fk===CO.fk)||p.v==='city'&&cur===views.home?`<button class="btn" data-go="${esc(p.peer)}">К нему</button>`:''}</div>`).join('');let h;
   if(lan){const a=(lan.ips||[]).map(i=>lan.port===47800?i:i+':'+lan.port);
    h=lan.host?`<p><b>Ваша игра открыта.</b> Друг открывает «Играть вместе» на своём устройстве и выбирает вашу игру в списке.</p><p class="tga">${a.length?`Адрес для ручного входа: <b>${esc(a[0])}</b>${a.length>1?`<span class="sm dim"> или ${esc(a.slice(1,3).join(', '))}</span>`:''}`:'Устройство не подключено к Wi‑Fi: друг вас не найдёт'}</p>${lan.win?'<p class="sm dim">Если Windows спросит о доступе к сети, нажмите «Разрешить». Иначе друг не сможет войти.</p>':lan.phone?'<p class="sm dim">Не сворачивайте игру: пока она свёрнута, друзья не могут играть с вами.</p>':''}`:lan.lost?'<p>Связь пропала. Подключаюсь снова…</p>':`<p><b>Вы в игре друга.</b></p>`;
    h+=`<div class="sec">Герои</div>${list||'<p class="dim">Пока никого. Как только друг войдёт, он появится здесь.</p>'}<div class="tgb"><button class="btn bad" data-a="out">${lan.host?'Закрыть игру для друзей':'Выйти из игры друга'}</button></div>`}
   else if(grp)h=`<p>Вы в группе, код: <b>${esc(gcode)}</b></p><div class="sec">Герои</div>${list||'<p class="dim">Пока никого.</p>'}`;
   else if(L0())h=`<p>Играйте вместе по домашнему Wi‑Fi: в столице и в подземельях. Все устройства должны быть в одной сети.</p>${busy?`<p class="tgw">${esc(busy)}</p>`:'<div class="tgb"><button class="btn" data-a="open">Открыть свою игру</button></div>'}<div class="sec">Игры рядом</div>${near.length?near.map((g,i)=>`<div class="tgr"><div><b>${esc(g.name||'Игра')}</b><span>${esc(g.ip)} · героев: ${g.n|0}</span></div><button class="btn" data-n="${i}">Войти</button></div>`).join(''):'<p class="dim">Ищу… Друг должен открыть свою игру в этом же окне.</p>'}<div class="sec">Не видно игры друга?</div><div class="tgi"><input id="tgi" placeholder="Адрес, например 192.168.1.5" maxlength="21" autocomplete="off" inputmode="decimal"><button class="btn ghost" data-a="addr">Войти</button></div><p class="sm dim">Адрес показан у друга после кнопки «Открыть свою игру».</p>`;
   else if(room)h='<p>Создайте группу или введите код друга во вкладке «Друзья» в чате.</p><div class="tgb"><button class="btn" data-a="chat">Открыть чат</button></div>';
   else h='<p>По Wi‑Fi можно играть в установленной игре: на компьютере с Windows или на телефоне с Android. В браузере этого нет.</p>';
   if(h===tgK&&el.firstChild)return;tgK=h;const i0=$('#tgi'),val=i0?i0.value:'',foc=i0&&document.activeElement===i0;el.innerHTML=h;const i1=$('#tgi');if(i1){i1.value=val;if(foc)i1.focus();i1.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();byAddr(i1.value)}}}
   el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>follow1(gp.get(b.dataset.go)));el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const g=near[+b.dataset.n];if(g)joinLan(g.ip,g.port)});
   el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='open')openLan();if(a==='out')closeLan();if(a==='addr')byAddr($('#tgi').value);if(a==='chat'){closeModal();tab='grp';chatOpen=true;renderChat()}})}
  function byAddr(t){const m=/^\s*(\d{1,3}(?:\.\d{1,3}){3})(?::(\d{2,5}))?\s*$/.exec(String(t).replace(/,/g,'.'));if(!m||m[1].split('.').some(x=>+x>255)){toast('Адрес состоит из четырёх чисел через точку, например 192.168.1.5');return}joinLan(m[1],m[2]?+m[2]:47800)}
  async function openLan(){if(busy||lan)return;busy='Открываю игру…';tgDraw();try{const r=await L0().open(myName());const g=await NET.connect('ws://127.0.0.1:'+r.port);lan={host:1,port:r.port,ips:r.ips||[],win:!!r.win,phone:!!r.phone,url:'ws://127.0.0.1:'+r.port};attach(g,lost);addMsg('grp','','Игра открыта для друзей',0,1);toast('Игра открыта. Друг может войти')}catch(e){try{L0().close()}catch(_){}toast('Не получилось открыть игру: '+String(e&&e.message||e).slice(0,80))}busy='';tgDraw()}
  async function joinLan(ip,port){if(busy||lan)return;busy='Подключаюсь…';tgDraw();const url=`ws://${ip}:${port||47800}`;try{const g=await NET.connect(url);lan={host:0,url};attach(g,lost);addMsg('grp','','Вы вошли в игру друга',0,1)}catch(e){toast(String(e&&e.message||e).slice(0,120))}busy='';tgDraw()}
  async function closeLan(){const l=lan,g=grp;lan=null;grp=null;for(const p of gp.values())junk(p);gp.clear();alone();try{g&&await g.leave()}catch(e){}if(l&&l.host)try{await L0().close()}catch(e){}toast(l&&l.host?'Игра закрыта для друзей':'Вы вышли из игры друга');chatOpen=false;renderChat();tgDraw()}
  // связь пропала: минуту пробуем вернуться, бой при этом продолжается у каждого сам по себе
  function lost(code){const L=lan;if(!L)return;if(code===4000){lan=null;toast('Друг закрыл свою игру');renderChat();tgDraw();return}
   L.lost=performance.now();toast('Связь пропала. Подключаюсь снова');tgDraw();const again=async()=>{if(lan!==L)return;try{const g=await NET.connect(L.url);if(lan!==L){g.leave();return}L.lost=0;attach(g,lost);toast('Связь вернулась');tgDraw()}catch(e){if(lan!==L)return;if(performance.now()-L.lost>60000){lan=null;if(L.host)try{L0().close()}catch(_){}toast('Игра друга недоступна');renderChat();tgDraw()}else setTimeout(again,2000)}};setTimeout(again,1000)}
  let rcT=0;function renderChatLazy(dt){rcT-=dt;if(rcT<=0){rcT=.5;const on=!!(S&&cur&&cur.walk&&net());if(ch.style.display!==(on&&chatOpen?'flex':'none')||chb.style.display!==(on&&!chatOpen?'grid':'none'))renderChat()}}
