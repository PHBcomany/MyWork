// ===== Сбор на арену: кто за меня, кто против, свободные места займут боты =====
const ARB=(()=>{const pf=()=>performance.now(),SK=[.2,.55,.95],BN=['слабые','средние','сильные'],SW='<svg viewBox="0 0 24 24"><path d="M8 4l-5 4.500L8 13V10h8V7H8zM16 11l5 4.500L16 20v-3H8v-3h8z"/></svg>';
 // B: мой сбор. host 1: собираю я. L: [[номер игрока, сторона]], g: зерно начатого боя, play: герой уже на арене
 let B=null,card=null,no='',nid=0,dk='',dT=0;const box=document.createElement('div');box.id='acall';box.className='pn';document.querySelector('#stage').appendChild(box);
 const gp=()=>MP._gp,live=p=>!!p&&gp().get(p.peer)===p&&p.hi&&!p.aw,stay=p=>!!p&&gp().get(p.peer)===p&&p.hi&&pf()-p.at<25000,win=()=>$('#modal').classList.contains('on')&&!!$('#arlb'),alien=p=>!!p.gv&&p.gv!==GAMEV,side=id=>{const q=B&&B.L.find(q=>q[0]===id);return q?q[1]:-1},cnt=t=>B.L.filter(q=>q[1]===t).length,sz=n=>`${n} на ${n}`,free=()=>!!S&&!!cur&&!!cur.walk&&!ANON&&cur!==views.dungeon&&!P.dead&&!LDN;
 function host(n){if(!S||ANON||!CO.me)return;B={host:1,to:CO.me,id:CO.me+'.'+(++nid),n:n||1,b:1,g:0,done:0,play:0,L:[[CO.me,0]],t:pf(),lv:S.lv||1};open();MP.push()}
 function join(p){if(!live(p)||!p.arh||p.arh.g||!free())return;if(alien(p)){toast(`У героя ${p.nm} другая версия игры. Поставьте одинаковые, чтобы биться вместе`);return}cardOff();no=p.arh.id;B={host:0,to:p.peer,nm:p.nm,id:p.arh.id,n:p.arh.n,b:p.arh.b,g:0,done:0,play:0,L:p.arh.L,tm:-1,t:pf(),miss:0,lv:1};
  if($('#inv').classList.contains('on'))closeInv();if($('#vend').classList.contains('on'))closeVend();if($('#crw').classList.contains('on'))closeCraft();if(dwOn())dwOff();if(BM.on)bmClose();open();MP.push()}
 // q 1: молча
 function leave(q){if(!B)return;const h=B.host,w=win();B=null;dk='';if(w)closeModal();if(!q&&h&&MP.friends().length)toast('Сбор на арену распущен');MP.push()}
 function open(){dk='';modal('Бой с друзьями','<div class="arw arlb" id="arlb"></div>',B.host?[['Начать бой',()=>start()],['Распустить сбор',null,'ghost']]:[['Выйти из сбора',null,'ghost']]);$('#modal .mbox').classList.add('gw');B.seen=1;draw()}
 function start(){if(!B||!B.host)return;if(B.L.length<2){toast('Пока никто не присоединился. Подождите друга или выберите бой с ботами');open();return}B.g=1+(Math.random()*1e9|0);B.lv=S.lv||1;MP.push();enter()}
 function enter(){const b=B;b.play=1;b.seen=0;b.done=b.g;cardOff();closeModal();const o={n:b.n,fr:1,sk:SK[b.b],seed:b.g,lv:b.lv,net:{id:b.id+':'+b.g,host:b.to,L:b.L.map(q=>q.slice())}};loadS('Арена',()=>{if(B===b)go('arena',o)})}
 // после боя: снова к сбору, состав тот же
 function back(){goL1('city','tp');if(!B)return;B.play=B.seen=0;if(B.host)B.g=0;setTimeout(()=>{if(B&&!B.play&&!ANON&&S)open()},260);MP.push()}
 function swap(id){if(!B)return;const t=side(id);if(t<0)return;if(B.host){if(cnt(1-t)>=B.n){toast('На той стороне нет места');return}B.L.find(q=>q[0]===id)[1]=1-t;MP.push()}else{B.tm=1-t;MP.push()}sfx('click');draw()}
 function size(n){if(!B||!B.host||n===B.n)return;B.n=n;const L=B.L;B.L=[];for(const[id,t]of L){const s=cnt(t)<n?t:cnt(1-t)<n?1-t:-1;if(s>=0)B.L.push([id,s])}if(n===1&&B.L.length>1&&B.L[0][1]===B.L[1][1])B.L[1][1]=1-B.L[0][1];sfx('click');MP.push();draw()}
 // что говорим друзьям и что слышим от них
 function net(){return!B?null:B.host?['h',B.id,B.n,B.b,B.g,B.L,B.lv]:['j',B.id,B.to,B.tm]}
 function got(p,a){p.arh=p.arj=null;if(!Array.isArray(a))return;const s=(v,n)=>String(v==null?'':v).slice(0,n);if(a[0]==='h')p.arh={id:s(a[1],70),n:ARN.includes(a[2])?a[2]:1,b:[0,1,2].includes(a[3])?a[3]:1,g:Math.max(0,Math.min(2e9,a[4]|0)),L:(Array.isArray(a[5])?a[5]:[]).filter(q=>Array.isArray(q)).slice(0,20).map(q=>[s(q[0],60),q[1]?1:0]),lv:Math.max(1,Math.min(MAXLV,a[6]|0))};
  else if(a[0]==='j')p.arj={id:s(a[1],70),to:s(a[2],60),tm:a[3]===0||a[3]===1?a[3]:-1}}
 function tick(){if((dT-=1)>0)return;dT=6;const now=pf();
  if(card){const p=card.p;if(!live(p)||!p.arh||p.arh.id!==card.id||p.arh.g||!free()||now-card.t>4e4)cardOff()}
  else if(!B&&free()&&!$('#call').classList.contains('on')&&!$('#tcall').classList.contains('on'))for(const p of gp().values())if(live(p)&&p.arh&&!p.arh.g&&p.arh.id!==no&&!alien(p)){show(p);break}
  if(!B)return;
  if(!B.play&&B.seen&&!win()&&!LDN){leave();return}
  if(B.host){let ch=0;if(!B.play){for(const q of B.L.slice()){if(q[0]===CO.me)continue;const p=gp().get(q[0]);if(!stay(p)||!p.arj||p.arj.id!==B.id){q.out=(q.out||0)+1;if(q.out>8){B.L.splice(B.L.indexOf(q),1);ch=1;if(p)toast(`${p.nm} выходит из сбора`)}continue}q.out=0;const w=p.arj.tm;if(w>=0&&w!==q.w){q.w=w;if(w!==q[1]&&cnt(w)<B.n){q[1]=w;ch=1}}}
    for(const p of gp().values())if(live(p)&&p.arj&&p.arj.id===B.id&&side(p.peer)<0){const w=p.arj.tm>=0?p.arj.tm:B.n===1?1-side(CO.me):side(CO.me),t=cnt(w)<B.n?w:cnt(1-w)<B.n?1-w:-1;if(t>=0){const q=[p.peer,t];q.w=p.arj.tm;B.L.push(q);ch=1;sfx('chime');toast(`${p.nm} выходит на арену`)}}}
   if(ch)MP.push()}
  else{const p=gp().get(B.to);if(!stay(p)||!p.arh||p.arh.id!==B.id){B.miss=(B.miss||0)+1;if(B.miss>12){const nm=B.nm;leave(1);if(!ANON)toast(`${nm}: сбор на арену закончен`)}return}
   B.miss=0;Object.assign(B,{n:p.arh.n,b:p.arh.b,L:p.arh.L,g:p.arh.g,lv:p.arh.lv});const inn=side(CO.me)>=0;if(inn)B.wt=0;else if((B.wt=(B.wt||0)+1)>30&&!B.play){leave(1);toast('Все места на арене заняты');return}
   if(B.g&&B.g!==B.done&&inn&&!LDN&&(!B.play||ANON)){if(ANON&&views.arena.AN&&views.arena.AN.st!=='res')return;enter();return}}
  draw()}
 function draw(){const el=$('#arlb');if(!el||!B||!win())return;const me=CO.me,my=Math.max(0,side(me)),H=B.host,who=id=>{if(id===me)return{nm:(DB.chars[DB.cur]||{}).name||'Вы',C,lv:S.lv||1,me:1};const p=gp().get(id);return p?{nm:p.nm,C:p.C,lv:p.lv}:null};
  const col=t=>{const R=B.L.filter(q=>q[1]===t),f=B.n-R.length;return R.map(q=>{const w=who(q[0]);return w?`<div class="arp${w.me?' me1':''}"><span class="ci" style="--c:${hx(w.C.col)}">${svg(w.C.ic)}</span><b>${esc(w.nm)}</b><em>${w.lv} ур.</em>${H||w.me?`<button class="arsw" data-mv="${esc(q[0])}" aria-label="Сменить сторону">${SW}</button>`:''}</div>`:''}).join('')+(f>0?`<div class="arp bot"><i>${ARIC(1)}</i><b>${f>1?`Боты: ${f}`:'Бот'}</b></div>`:'')},
   out=MP.friends().filter(p=>side(p.peer)<0),bots=B.n*2-B.L.length,
   h=`<div class="gtm">${ARN.map(n=>`<button class="gms${n===B.n?' on':''}" data-n="${n}"${H?'':' disabled'}>${sz(n)}</button>`).join('')}</div>
   <div class="arvs"><div class="arc1 a"><h4>Ваша команда</h4>${col(my)}</div><div class="arc1 b"><h4>Соперники</h4>${col(1-my)}</div></div>
   ${bots>0&&H?`<div class="gtm sm3">${BN.map((t,i)=>`<button class="gms${i===B.b?' on':''}" data-b="${i}">Боты ${t}</button>`).join('')}</div>`:''}
   <p class="gth">${H?out.length?`Приглашение отправлено: ${out.map(p=>`<b>${esc(p.nm)}</b>${p.v==='dungeon'?' (в подземелье)':''}`).join(', ')}.`:'Все друзья в сборе, можно начинать.':`Бой начнёт <b>${esc(B.nm)}</b>${bots>0?`, боты ${BN[B.b]}`:''}.`}${isTouch()&&H?'':' Рейтинг в боях с друзьями не меняется.'}</p>`;
  if(h===dk)return;dk=h;el.innerHTML=h;el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>size(+b.dataset.n));el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if(H){B.b=+b.dataset.b;sfx('click');MP.push();draw()}});el.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>swap(b.dataset.mv));
  const s=$('#modal .mbtn button');if(H&&s)s.classList.toggle('dim1',B.L.length<2)}
 // ---- приглашение ----
 function show(p){card={p,id:p.arh.id,t:pf()};box.style.setProperty('--c',hx(p.C.col));box.style.setProperty('--t','40000ms');box.innerHTML=`<i></i><p><b>${esc(p.nm)}</b> зовёт на арену<em>Бой ${sz(p.arh.n)}, свободные места займут боты</em></p><div class="cb"><button class="btn" tabindex="-1">Принять<kbd>Y</kbd></button><button class="btn ghost" tabindex="-1">Позже<kbd>N</kbd></button></div><u></u>`;
  const b=box.querySelectorAll('button');b[0].onclick=()=>yes(1);b[1].onclick=()=>yes(0);box.classList.remove('on');void box.offsetWidth;box.classList.add('on');sfx('quest')}
 function cardOff(){if(card){card=null;box.classList.remove('on')}}
 function yes(y){if(!card)return;const p=card.p;no=card.id;cardOff();if(y)join(p);else sfx('click')}
 addEventListener('keydown',e=>{if(!card||e.repeat||e.target.tagName==='INPUT')return;if(e.code==='KeyY')yes(1);else if(e.code==='KeyN')yes(0)});
 return{can:p=>free()&&!B&&live(p)&&!!p.arh&&!p.arh.g&&!alien(p),host,join,leave,back,net,got,tick,start,swap,size,get on(){return!!B},get B(){return B},get card(){return card}}})();
