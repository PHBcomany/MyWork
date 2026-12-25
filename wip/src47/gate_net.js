  // ===== Общий поход =====
  // plan: подземелье, которое герой открывает прямо сейчас. Друзья узнают о нём раньше, чем построится этаж. st 1: выбор уже окончательный
  // run: где поход друга. on: этаж у друга уже построен
  const run=p=>!p?null:p.v==='dungeon'?{sd:p.sd,md:p.md,f:p.f,on:1,st:1}:p.go?{sd:p.go[0],md:p.go[1],f:p.go[2],on:0,st:p.go[3]}:null;
  const alien=p=>!!p.gv&&p.gv!==GAMEV,ord=(a,b)=>CO.first(a,0,b,0)?-1:1;
  // кто из друзей уже в этом подземелье или как раз входит в него
  const mates=(d,md)=>[...gp.values()].filter(p=>{const r=p.hi&&!alien(p)&&run(p);return r&&r.md===md&&runD(r.f)===d}).sort((a,b)=>ord(a.peer,b.peer));
  function begin(md,f,w){plan={sd:w?w.sd:1+(Math.random()*2e9|0),md,f,st:w?1:0,from:vname(),t:performance.now()};cardOff();if(grp){lastG='';send()}}
  // последний миг перед постройкой этажа. Друг выбрал это же подземелье: берём его поход, и герои окажутся вместе.
  // Нажали одновременно: остаётся поход того, чей номер раньше, второй герой входит в него же
  function settle(f,md){const w=CO.want,q=w&&w.to?run(gp.get(w.to)):null;let sd=0,to='';
   if(q){sd=q.sd;md=q.md;f=q.f;to=w.to}else if(w)sd=w.sd;
   else{const L=mates(runD(f),md),a=L.find(p=>run(p).st);if(a){sd=run(a).sd;to=a.peer}else if(plan&&L[0]&&ord(L[0].peer,CO.me)<0){sd=run(L[0]).sd;to=L[0].peer}}
   if(!sd)sd=plan?plan.sd:1+(Math.random()*2e9|0);
   plan=Object.assign(plan||{from:'city'},{sd,md,f,st:1,t:performance.now()});if(grp){lastG='';send()}return{sd,md,f,to}}
  let meetT=0;
  function meet(now,L){
   // друг вошёл, пока у нас грузился этаж: врагов ведёт он, а герой встаёт рядом, а не в ту же точку
   if(fresh){if(L.length){fresh=0;const k=Math.max(...L.map(p=>p.ek));if(CO.ek<=k){CO.ek=k+1;lastG=''}if(L.some(p=>Math.hypot(p.tx-P.pos.x,p.tz-P.pos.z)<.7))views.dungeon.coop.beside(P.pos.clone(),L)}else if(now-fresh>1500)fresh=0}
   // двое открыли одно подземелье в один миг и не успели договориться: второй по порядку переходит к первому, пока ничего не началось
   if(RUNT<40&&!RUNK&&!P.dead&&!LDN&&!P.step&&now-meetT>700){meetT=now;const a=mates(runD(views.dungeon.F),runMd()).find(p=>p.v==='dungeon'&&p.sd!==CO.sd&&p.d0&&now-p.d0<40000&&ord(p.peer,CO.me)<0);if(a){toast(`Вы с героем ${a.nm} выбрали одно подземелье. Идём вместе`);hop(a)}}}
  // из своего похода сразу в поход друга
  function hop(p){const r=run(p);if(!r||cur!==views.dungeon||P.dead)return;closeModal();CO.want={sd:r.sd,to:p.peer};views.dungeon.coop.goRun(r.sd,r.md,r.f)}
  // ---- приглашение: друг открыл подземелье, ушёл на другой этаж или играет в другом походе ----
  const cl=document.createElement('div');cl.id='call';cl.className='pn';document.querySelector('#stage').appendChild(cl);
  function notice(p){const r=run(p),k=r?r.sd+':'+r.md:'',f=r?r.f:0,nk=k!==(p.rk||''),nf=f!==(p.rf||0);p.rk=k;p.rf=f;if(!k||!nk&&!nf)return;
   if(cur!==views.dungeon){if(nk)call(p,'go')}else if(r.sd===CO.sd&&r.md===CO.md){if(r.on&&f!==views.dungeon.F)call(p,'dn')}else if(nk&&r.on)call(p,'in')}
  function call(p,kd){const r=run(p),n=performance.now();if(!r||!S||!cur||!cur.walk||P.dead||plan||p.aw)return;
   if(alien(p))return;const k=r.sd+':'+r.md;if(kd==='dn'?p.noF===r.f:p.no===k)return;if(kd==='go'&&GATE&&$('#gt')&&$('#modal').classList.contains('on'))return;
   const pl=`${biome(r.f).n}, этаж ${r.f}${r.md?' · '+RMN[r.md].toLowerCase()+' режим':''}`,nm=`<b>${esc(p.nm)}</b>`,T={go:[r.on?`${nm} в подземелье`:`${nm} спускается в подземелье`,pl,'Пойти вместе'],dn:[`${nm} теперь на этаже ${r.f}`,biome(r.f).n,'Следом'],in:[`${nm} в другом подземелье`,pl,'К другу']}[kd];
   if(card&&card.p===p&&card.kd===kd){card.k=k;card.f=r.f;cl.querySelector('p').innerHTML=T[0]+`<em>${T[1]}</em>`;return}
   gateArt();card={p,kd,k,f:r.f,t:n,ms:kd==='dn'?16000:26000};cl.style.setProperty('--c',hx(p.C.col));cl.style.setProperty('--t',card.ms+'ms');
   cl.innerHTML=`<i class="gp${runD(r.f)%BIO.length}"></i><p>${T[0]}<em>${T[1]}</em></p><div class="cb"><button class="btn" tabindex="-1">${T[2]}${kd==='go'?'<kbd>Y</kbd>':''}</button><button class="btn ghost" tabindex="-1">Позже${kd==='go'?'<kbd>N</kbd>':''}</button></div><u></u>`;
   const B=cl.querySelectorAll('button');B[0].onclick=()=>cardGo(1);B[1].onclick=()=>cardGo(0);cl.classList.remove('on');void cl.offsetWidth;cl.classList.add('on');sfx('quest')}
  function cardOff(){if(card){card=null;cl.classList.remove('on')}}
  function cardTick(now){if(!card)return;const p=card.p;if(gp.get(p.peer)!==p||!run(p)||now-card.t>card.ms||!cur||!cur.walk||P.dead||plan||(card.kd==='go')===(cur===views.dungeon)||p.fk&&p.fk===CO.fk&&cur===views.dungeon)cardOff()}
  function cardGo(y){if(!card)return;const{p,kd,k,f}=card;cardOff();if(!y){if(kd==='dn')p.noF=f;else p.no=k;sfx('click');return}
   // открытые окна закрываем: герой уходит в подземелье с любого места
   if($('#inv').classList.contains('on'))closeInv();if($('#vend').classList.contains('on'))closeVend();if($('#crw').classList.contains('on'))closeCraft();if(dwOn())dwOff();{const b=$('#bigmap');if(b&&b.classList.contains('on'))b.click()}closeModal();follow1(p)}
  addEventListener('keydown',e=>{if(!card||card.kd!=='go'||e.repeat||e.target.tagName==='INPUT')return;if(e.code==='KeyY')cardGo(1);else if(e.code==='KeyN')cardGo(0)});
