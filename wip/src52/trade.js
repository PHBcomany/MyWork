
 // ===== Обмен между игроками: в столице, рядом с другом =====
 // Каждый кладёт своё, оба нажимают «Готов» на одних и тех же предложениях. Тогда вещи обоих откладываются (S.trd), и это сразу
 // записывается в сохранение. Первым меняет тот, кто позвал, второй повторяет за ним, когда это увидит. Пропала связь: игра спрашивает
 // друга, чем кончился обмен, и ждёт ответа HOLD мс, потом отложенное возвращается. В какой бы миг ни оборвалась связь, вещи не пропадают
 const TRD=(()=>{const NEAR=3.2,AWAY=6,HOLD=18e4,SLT=6,GMAX=1e7,box=$('#vend'),pf=()=>performance.now();
  // D: идущий обмен. s 1: мы позвали, 2: окно открыто, 3: вещи отложены, 4: обменялись. a 1: позвали мы.
  // v: версия моего предложения, ok: на какую версию друга я согласен. hv, hr, hs: то же самое у друга
  let D=null,ask=null,bye=null,sel=null,tab='i',chk=0,hold=null,hung=0;
  const own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k),num=(v,a,b)=>{v=Math.floor(+v);return v>a?v<b?v:b:a};
  const tx=(v,n)=>String(v==null?'':v).replace(/[<>"&\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').slice(0,n);
  const dist=p=>Math.hypot(p.tx-P.pos.x,p.tz-P.pos.z),live=p=>!!p&&MP._gp.get(p.peer)===p,town=()=>!!S&&cur===views.city&&!P.dead,can=p=>town()&&live(p)&&p.hi&&p.v==='city'&&!p.aw;
  const RZ=()=>({g:0,r:{},d:[],i:[]}),cnt=o=>Object.keys(o.r).length+o.d.length+o.i.length,has=o=>cnt(o)>0||o.g>0,fk=d=>[d.n,d.q,d.eff,d.val,d.hun].join('|'),same=(d,k)=>(S.dishes||[]).filter(x=>fk(x)===k).length;
  const pk=o=>({g:o.g,r:o.r,d:o.d.map(q=>[q.d.n,q.d.q||'',q.d.eff,q.d.val,q.d.hun,q.n]),i:o.i.map(t=>[t.s,t.l,t.r,t.c,t.k|0,t.n,t.a||'',t.ench||''])});
  // чужое предложение: вещь собираем заново по её уровню и редкости, чужим числам не верим
  function rdIt(q){if(!Array.isArray(q)||!SLOTS.some(s=>s[0]===q[0])||!own(ARM,q[3]))return null;const s=q[0],t={u:++UID,s,l:num(q[1],1,130),r:num(q[2],0,4),c:q[3]};if(s==='weapon')t.k=num(q[4],0,3);t.n=tx(q[5],48)||SLOTS.find(x=>x[0]===s)[1];
   if(s==='back')t.a='cape';else if(['head','chest','hands','legs','feet'].includes(s))t.a=own(ARMN,q[6])&&q[6]!=='cape'?q[6]:ARM[t.c];if(own(ENC,q[7])&&ENC[q[7]].s===s)t.ench=q[7];return itemStats(t)}
  function rdDi(q){const L=Array.isArray(q)&&own(EFC,q[2])?{atk:[1,1.6],spd:[1,1.6],def:[.5,1],regen:[0,12]}[q[2]]:0,v=L?+q[3]:0;return L&&v>=L[0]&&v<=L[1]?{d:{n:tx(q[0],40)||'Блюдо',q:tx(q[1],24),eff:q[2],val:v,hun:num(q[4],0,200),ic:'pot'},n:num(q[5],1,DISH_MAX)}:null}
  function rd(x){const o=RZ();if(!x||typeof x!=='object')return o;o.g=num(x.g,0,GMAX);let n=0;for(const q of Array.isArray(x.i)?x.i.slice(0,SLT):[]){const t=rdIt(q);if(t&&n++<SLT)o.i.push(t)}
   if(x.r&&typeof x.r==='object')for(const k of Object.keys(x.r).slice(0,SLT))if(own(RES,k)&&k!=='gold'){const c=num(x.r[k],0,1e5);if(c&&n++<SLT)o.r[k]=c}for(const q of Array.isArray(x.d)?x.d.slice(0,SLT):[]){const t=rdDi(q);if(t&&n++<SLT)o.d.push(t)}return o}
  const flat=o=>({g:o.g,r:o.r,i:o.i,d:[].concat(...o.d.map(q=>Array.from({length:q.n},()=>Object.assign({},q.d))))});
  // снять с героя всё предложенное. Чего-то уже нет: не трогаем ничего
  function grab(o){if(o.g>gold())return null;for(const k in o.r)if(!((S.store[k]||0)>=o.r[k]))return null;for(const q of o.d)if(same(q.d,fk(q.d))<q.n)return null;if(o.i.some(t=>!S.inv.includes(t)))return null;
   const g={g:o.g,r:Object.assign({},o.r),d:[],i:o.i.slice()};S.store.gold=gold()-o.g;for(const k in o.r)S.store[k]-=o.r[k];for(const q of o.d)for(let n=q.n;n-->0;)g.d.push(S.dishes.splice(S.dishes.findIndex(d=>fk(d)===fk(q.d)),1)[0]);S.inv=S.inv.filter(t=>!o.i.includes(t));qfFill();return g}
  function put(o){S.store.gold=gold()+(o.g||0);for(const k in o.r)S.store[k]=(S.store[k]||0)+o.r[k];S.dishes=(S.dishes||[]).concat(o.d||[]);for(const t of o.i||[]){delete t.run;(S.inv.length<BAGN?S.inv:S.stash).push(t)}qfFill()}
  // вещи уже вернулись по времени, а друг, оказывается, успел обменяться: забираем то, что ещё лежит
  function undo(o){S.store.gold=Math.max(0,gold()-(o.g||0));for(const k in o.r)S.store[k]=Math.max(0,(S.store[k]||0)-o.r[k]);for(const d of o.d||[]){const i=(S.dishes||[]).findIndex(x=>fk(x)===fk(d));if(i>=0)S.dishes.splice(i,1)}
   for(const t of o.i||[])for(const L of[S.inv,S.stash]){const i=L.findIndex(x=>x.u===t.u&&x.n===t.n&&x.l===t.l&&x.r===t.r);if(i>=0){L.splice(i,1);break}}qfFill()}
  // журнал последних обменов: по нему отвечаем другу, у которого связь прервалась на последнем шаге
  function note(id,ok){const J=(Array.isArray(DB.acc.tj)?DB.acc.tj:[]).filter(q=>Array.isArray(q)&&q[0]!==id);J.push([id,ok]);DB.acc.tj=J.slice(-20)}
  function settle(r,ok){S.trd=(S.trd||[]).filter(q=>q!==r);if(!S.trd.length)delete S.trd;if(ok){if(r.x)undo(r.give);put(r.get)}else if(!r.x)put(r.give);note(r.id,ok);PLAYT=Date.now();if(ok){S.st=S.st||{};S.st.trd=(S.st.trd||0)+1}save();if(cur&&cur.onInv)cur.onInv()}
  const names=o=>[...(o.g?[`${o.g} золота`]:[]),...(o.i||[]).map(t=>t.n),...Object.keys(o.r||{}).map(k=>`${rname(k)} ${o.r[k]}`),...[...new Set((o.d||[]).map(d=>d.n))]].join(', ')||'ничего';
  function answer(id,ok){const r=S&&(S.trd||[]).find(r=>r.id===id);if(!r||D&&D.rec===r)return;const back=!!r.x;const w=!!$('#modal.on .tdhg');settle(r,ok);if(w)closeModal();if(!ok){if(!back)toast(`Обмен с героем ${r.nm} не состоялся: всё вернулось в сумку`,4500);return}
   if(pf()-hung<8000&&(hung=0,1)||w||!paused&&!back)result(r);else toast(`Обмен с героем ${r.nm} состоялся. Получено: ${names(r.get)}`,6000)}

  // ---- что говорим друзьям и что слышим от них ----
  function net(){const o={},n=pf(),J=Array.isArray(DB.acc.tj)?DB.acc.tj:[];let y=0;
   if(D){o.d=D.s===1?[D.to,D.id,1]:[D.to,D.id,D.s,D.v,D.ok,D.pk];y=1}else if(bye&&n<bye.t){o.d=[bye.to,bye.id,0,bye.no];y=1}
   const q=(S&&S.trd||[]).filter(r=>!(D&&D.rec===r)).map(r=>r.id).slice(0,4);if(q.length){o.q=q;y=1}
   const a=[];for(const p of MP._gp.values())for(const id of p.tq||[]){const j=J.find(j=>j[0]===id);if(j)a.push(j)}if(a.length){o.a=a.slice(0,8);y=1}
   return y?o:0}
  function got(p,t){t=t&&typeof t==='object'?t:0;p.tq=Array.isArray(t.q)?t.q.slice(0,4).map(v=>tx(v,12)):null;
   // друг спрашивает об обмене, который начали мы и не довели: его не было
   for(const id of p.tq||[]){const r=S&&(S.trd||[]).find(r=>r.id===id&&r.a&&!r.x&&!(D&&D.rec===r));if(r)answer(id,0)}
   for(const a of Array.isArray(t.a)?t.a.slice(0,8):[])if(Array.isArray(a))answer(tx(a[0],12),a[1]?1:0);
   const d=Array.isArray(t.d)?t.d:null,me=!!d&&d[0]===CO.me,id=me?tx(d[1],12):'',s=d?num(d[2],0,4):0;p.tb=!!d&&!me&&s>1;p.ta=me&&s===1?id:'';if(ask&&ask.p===p&&ask.id!==p.ta)askOff();
   if(D&&D.p===p){if(me&&id===D.id){step(s,d);return}
    if(me&&s===1&&D.s===1){if(id<D.id){D=null;card();begin(p,id)}return}
    if(D.s===1){if(p.tb)stop(`${p.nm} сейчас меняется с другим`,1)}else if(D.s===2){if(D.seen||p.tb)stop(`${p.nm} отменяет обмен`,1)}else if(D.s===3){if(D.a)abort();else hang(1)}else D=null;return}
   seek()}
  // нас зовут: показываем карточку. Отказали: то же предложение больше не всплывает, а новое не раньше чем через шесть секунд
  function seek(){if(ask||D&&D.s>1)return;for(const p of MP._gp.values())if(p.ta&&p.ta!==p.tno&&!(D&&D.p===p)&&can(p)&&dist(p)<=AWAY&&pf()-(p.tn||-1e5)>6000){ask={p,id:p.ta,t:pf()};card();sfx('quest');return}}
  function step(s,d){const p=D.p;D.hs=s;
   if(!s){if(D.s===3){settle(D.rec,0);D.rec=null}const no=d[3]&&D.s===1;D=null;hide();card();sfx('click');toast(no?`${p.nm} сейчас не хочет меняться`:`${p.nm} отменяет обмен`);return}
   if(s===1)return;const v=num(d[3],0,1e6),r=num(d[4],0,1e6);
   if(!D.seen){D.seen=1;D.hv=v;D.he=rd(d[5]);if(D.s===1){D.s=2;D.t=pf();card();open()}}
   else if(v!==D.hv){D.hv=v;D.he=rd(d[5]);if(D.s===2){D.ok=0;D.ht=pf();D.dq=pf()+1100;sfx('place')}}
   if(D.hr!==D.v&&r===D.v&&D.s===2)sfx('seal');D.hr=r;
   // друг передумал, пока мы откладывали вещи: сам он ещё ничего не менял, возвращаем своё
   if(D.s===3&&s===2&&(D.hv!==D.ok||D.hr!==D.v)){settle(D.rec,0);DB.acc.tj.pop();D.rec=null;D.s=2;D.v++;D.ok=0;D.dq=pf()+1100}
   go2();if(D)draw()}
  function go2(){if(D.s===2&&D.ok&&D.ok===D.hv&&D.hr===D.v)lock();if(D&&D.s===3&&D.hv===D.ok&&D.hr===D.v&&(D.a?D.hs>=3:D.hs===4)){const r=D.rec;settle(r,1);D.s=4;D.t=pf();MP.push();hide();result(r)}}
  function lock(){const g=grab(D.me);if(!g){D.me=RZ();chg();toast('Части вещей уже нет в сумке. Положите заново');return}
   const r=D.rec={id:D.id,nm:D.nm,a:D.a,give:g,get:flat(D.he),t:Date.now()};(S.trd=S.trd||[]).push(r);D.s=3;D.t=pf();save();MP.push()}
  function abort(){settle(D.rec,0);stop('Связь прервалась. Обмен отменён, всё вернулось в сумку')}
  // вещи отложены, а ответа нет. quiet: друг на связи и вот-вот скажет, чем кончилось
  function hang(quiet){const r=D.rec;D=null;hung=pf();hide();if(quiet)return;modal('Связь прервалась',`<p class="tdhg">Обмен с героем <b>${esc(r.nm)}</b> не успел закончиться. Ваши вещи отложены и не пропадут.</p><p>Друг вернётся, и обмен завершится сам. Если его не будет ${HOLD/6e4} минуты, всё отложенное снова окажется в сумке.</p>`,[['Понятно',null]])}

  // ---- предложение обмена ----
  const cd=document.createElement('div');cd.id='tcall';cd.className='pn';$('#stage').appendChild(cd);
  const TIC2='<svg viewBox="0 0 24 24"><path d="M15.500 3.500l5.500 4.500-5.500 4.500V9.700H5V6.300h10.500zM8.500 11.500L3 16l5.500 4.500v-2.800H19v-3.400H8.500z"/></svg>';
  function card(){const y=ask||D&&D.s===1?1:0;if(!y){cd.classList.remove('on');return}const p=ask?ask.p:D.p;cd.style.setProperty('--c',hx(p.C.col));cd.style.setProperty('--t','20000ms');
   cd.innerHTML=ask?`<i>${TIC2}</i><p><b>${esc(p.nm)}</b> предлагает обмен<em>Вещи, золото, ресурсы и еда</em></p><div class="cb"><button class="btn" tabindex="-1">Меняться<kbd>Y</kbd></button><button class="btn ghost" tabindex="-1">Отказать<kbd>N</kbd></button></div><u></u>`:`<i>${TIC2}</i><p>Ждём ответа: <b>${esc(p.nm)}</b><em>Предложение обмена отправлено</em></p><div class="cb"><button class="btn ghost" tabindex="-1">Отменить</button></div><u></u>`;
   const B=cd.querySelectorAll('button');if(ask){B[0].onclick=accept;B[1].onclick=refuse}else B[0].onclick=()=>stop('');cd.classList.remove('on');void cd.offsetWidth;cd.classList.add('on')}
  function askOff(){ask=null;card()}
  function refuse(){const a=ask;if(!a)return;a.p.tn=pf();a.p.tno=a.id;bye={to:a.p.peer,id:a.id,no:1,t:pf()+4000};askOff();sfx('click');MP.push()}
  function accept(){const a=ask;if(!a)return;ask=null;if(D)D=null;card();if(!can(a.p)||dist(a.p)>AWAY+1){toast(`${a.p.nm} уже далеко`);return}begin(a.p,a.id)}
  const mk=(p,id,a,s)=>({p,to:p.peer,id,nm:p.nm,a,s,v:1,ok:0,hv:0,hr:0,hs:0,me:RZ(),he:RZ(),pk:pk(RZ()),t:pf(),ht:-1e5,dq:0,seen:0});
  function begin(p,id){D=mk(p,id,0,2);open();MP.push()}
  function call(p){if(!p||!town()||D&&D.s>1)return;if(ask&&ask.p===p){accept();return}
   if(!can(p)){toast(p.aw?`У героя ${p.nm} свёрнута игра`:`${p.nm} не в столице. Меняться можно только там`);return}if(p.gv&&p.gv!==GAMEV){toast(`У героя ${p.nm} другая версия игры. Поставьте одинаковые, чтобы меняться вещами`);return}
   if(dist(p)>NEAR+.5){toast(`${p.nm} тоже в столице. Подойдите ближе, чтобы обменяться`);return}if(p.tb){toast(`${p.nm} сейчас меняется с другим`);return}if(D&&D.p===p)return;
   D=mk(p,Math.random().toString(36).slice(2,10),1,1);card();sfx('click');MP.push()}
  // закончить без обмена. got 1: друг уже знает
  function stop(t,known){const d=D;if(!d)return;if(d.s>1&&d.a)note(d.id,0);if(!known)bye={to:d.to,id:d.id,no:0,t:pf()+4000};D=null;hide();card();if(t)toast(t);MP.push()}
  function hide(){sel=null;hold=null;if(box.querySelector('.tdb')){box.classList.remove('on');box.innerHTML='';paused=$('#modal').classList.contains('on')}}
  function open(){if($('#inv').classList.contains('on'))closeInv();if(VEN)closeVend();if($('#crw').classList.contains('on'))closeCraft();if(dwOn())dwOff();if(BM.on)bmClose();closeModal();document.body.classList.remove('mopen');
   sel=null;tab='i';paused=true;P.hold=false;P.face=Math.atan2(D.p.tx-P.pos.x,D.p.tz-P.pos.z);box.classList.add('on');box.innerHTML='<div class="tdb"></div>';sfx('build');draw()}
  function tick(){const n=pf();if(hold&&n>hold.t){if(!D||D.s!==2||n-hold.t0>9000)hold=null;else{hold.n++;hold.t=n+(hold.n>10?70:130);hold.f(hold.n)}}if(n-chk<200)return;chk=n;
   if(ask&&n-ask.t>20000)ask.p.tno=ask.id;if(ask&&(n-ask.t>20000||!can(ask.p)||dist(ask.p)>AWAY))askOff();seek();
   if(D){const p=D.p,lv=live(p);if(D.s===1){if(!can(p))stop(lv?'':`${D.nm} больше не в игре`);else if(dist(p)>AWAY)stop(`${D.nm} уже далеко. Предложение отменено`);else if(n-D.t>20500)stop(`${D.nm} не отвечает`)}
    else if(D.s===2){if(!lv)stop(`${D.nm} больше не в игре. Обмен отменён`);else if(p.v!=='city'||!town()||!D.seen&&n-D.t>9000)stop(`${D.nm} отменяет обмен`);else if(D.dq&&n>D.dq){D.dq=0;stat()}}
    else if(D.s===3){if(D.a){if(!lv||n-D.t>12000)abort()}else if(!lv||n-D.t>16000)hang()}else if(!lv||D.hs===4||n-D.t>8000)D=null}
   if(S&&S.trd)for(const r of S.trd.slice())if(!(D&&D.rec===r)){const w=Math.abs(Date.now()-r.t);if(!r.x&&w>HOLD){put(r.give);r.x=1;save();toast(`Обмен с героем ${r.nm} не завершён: вещи вернулись в сумку`,5000)}else if(r.x&&w>6e8){S.trd=S.trd.filter(q=>q!==r);if(!S.trd.length)delete S.trd}}}

  // ---- окно ----
  const lackI=()=>Math.max(0,S.inv.length-D.me.i.length+D.he.i.length-BAGN),dn=o=>o.d.reduce((a,q)=>a+q.n,0),lackD=()=>dn(D.he)?Math.max(0,(S.dishes||[]).length-dn(D.me)+dn(D.he)-DISH_MAX):0;
  function chg(){D.v++;D.ok=0;D.pk=pk(D.me);draw()}
  const cI=(t,a,c)=>`<button class="tdc${c||''}" ${a} style="--r:${RAR[t.r][1]}" title="${esc(itemTipT(t))}">${itemPix(t)}<b>${t.l}</b>${t.ench&&ENC[t.ench]?`<i class="enx" style="--c:${hx(ENC[t.ench].c)}"></i>`:''}</button>`,
   cR=(k,n,a,c)=>`<button class="tdc${c||''}" ${a} title="${esc(rname(k))}: ${n}">${resPix(k)}<b>${n}</b></button>`,
   cD=(d,n,a,c)=>`<button class="tdc${c||''}" ${a} title="${esc(d.n)}${d.q?', '+esc(d.q):''}: ${foodTxt(d)}"><span class="fdi" style="--c:${hx(EFC[d.eff]||0x7a5a2a)}">${dishIc(d.n)}</span><b>${n}</b></button>`;
  function offer(o,w){const on=(t,k)=>sel&&sel.w===w&&sel.t===t&&(t==='d'?fk(sel.k)===fk(k):sel.k===k)?' sel':'',L=[...o.i.map((t,i)=>cI(t,`data-w="${w}" data-t="i" data-k="${i}"`,on('i',t))),...Object.keys(o.r).map(k=>cR(k,o.r[k],`data-w="${w}" data-t="r" data-k="${k}"`,on('r',k))),...o.d.map((q,i)=>cD(q.d,q.n,`data-w="${w}" data-t="d" data-k="${i}"`,on('d',q.d)))];
   while(L.length<SLT)L.push('<span class="tdc e"></span>');return L.join('')}
  function info(){const q=sel;if(!q)return`<p class="dim">${tab==='i'?'Нажмите на вещь, и она ляжет в обмен. Ещё раз: вернётся в сумку.':'Каждое нажатие добавляет одну штуку. Точное число можно выбрать здесь.'} Вещи друга тоже можно рассмотреть.</p>`;
   if(q.t==='i'){const t=q.k,e=S.eq[t.s];return`<b style="color:${RAR[t.r][1]}">${esc(t.n)}</b><span>${RAR[t.r][0]} · ур. ${t.l} · ${SLOTS.find(x=>x[0]===t.s)[1].toLowerCase()}${t.a&&t.a!=='cape'?' · '+ARMN[t.a]:t.s==='weapon'||t.s==='off'?' · '+(CL.find(x=>x.id===t.c)||C).n.toLowerCase():''}</span><span class="gd">${statTxt(t.st)}${t.ench&&ENC[t.ench]?' · '+ENC[t.ench].n.toLowerCase():''}</span><span class="dim">${canWear(t)?e?`Сейчас надето: ур. ${e.l}, ${statTxt(e.st)}`:'Этого у вас сейчас нет':`Не для вашего класса`}</span>`}
   const me=q.w==='me',r=q.t==='r',n=me?r?D.me.r[q.k]||0:(D.me.d.find(x=>fk(x.d)===fk(q.k))||{n:0}).n:r?D.he.r[q.k]||0:(D.he.d.find(x=>fk(x.d)===fk(q.k))||{n:0}).n,nm=r?rname(q.k):q.k.n,ds=r?BST[q.k]?BST[q.k].d:'':`${foodTxt(q.k)}, сытость ${dHun(q.k)}`;
   return`<b>${esc(nm)}${me?'':` · ${n}`}</b>${ds?`<span>${esc(ds)}</span>`:''}${me?`<div class="tdq"><button data-q="-1">−</button><b>${n}</b><button data-q="1">+</button><button data-q="10">+10</button><button data-q="all">Всё</button><span class="dim">из ${r?S.store[q.k]||0:same(q.k,fk(q.k))}</span></div>`:''}`}
  const say=()=>{const y=D.ok&&D.ok===D.hv,h=D.hr===D.v,a=has(D.me),b=has(D.he),li=lackI(),ld=lackD(),nm=esc(D.nm);
   if(D.s>2)return[0,'Меняемся…'];if(!D.seen)return[0,`Ждём, когда ${nm} откроет обмен`];if(!a&&!b)return[0,'Положите вещи или золото. Друг увидит их сразу'];if(li)return[0,`<b class="rd">В сумке нет места: нужно ещё ${li}</b>`];if(ld)return[0,`<b class="rd">Столько блюд не поместится: лишних ${ld}</b>`];
   if(y)return[2,`Ждём, когда ${nm} нажмёт «Готов»`];if(D.dq)return[0,`<b class="yl">${nm} меняет предложение</b>`];if(h)return[1,`<b class="gd">${nm}: всё готово.</b> Проверьте вещи и нажмите «Готов»`];return[1,a&&!b?'В ответ пока ничего нет: получится подарок':'Когда всё верно, нажмите «Готов»']};
  // только строка состояния и кнопка: поле ввода золота не трогаем
  function stat(){const e=box.querySelector('.tdb');if(!e||!D)return;const[y,t]=say(),b=e.querySelector('#tdy');e.querySelector('.tdn').innerHTML=`<span>${t}</span>`;b.disabled=!y;b.textContent=D.s>2?'Меняемся…':y===2?'Изменить':'Готов';b.classList.toggle('ghost',y===2);
   const A=e.querySelectorAll('.tdo');A[0].classList.toggle('ok',!!D.ok&&D.ok===D.hv);A[1].classList.toggle('ok',D.hr===D.v);A[0].querySelector('i').textContent=D.ok&&D.ok===D.hv?'готово':'';A[1].querySelector('i').textContent=D.hr===D.v?'готово':D.p.aw?'игра свёрнута':D.seen?'выбирает':''}
  function draw(){const e=box.querySelector('.tdb');if(!e||!D)return;const g=e.querySelector('.tdg'),y=g?g.scrollTop:0,i0=e.querySelector('#tdm'),fc=i0&&document.activeElement===i0,me=D.me;
   const inI=t=>me.i.includes(t)?' in':'',bag=tab==='i'?S.inv.map((t,i)=>t.run?'':cI(t,`data-w="b" data-t="i" data-k="${i}"`,inI(t))).join(''):tab==='r'?Object.keys(S.store).filter(k=>k!=='gold'&&S.store[k]>0&&own(RES,k)).map(k=>cR(k,S.store[k]-(me.r[k]||0),`data-w="b" data-t="r" data-k="${k}"`,me.r[k]?' in':'')).join(''):DG().map((q,i)=>cD(q.d,q.n-((me.d.find(x=>fk(x.d)===q.k)||{n:0}).n),`data-w="b" data-t="d" data-k="${i}"`,me.d.some(x=>fk(x.d)===q.k)?' in':'')).join('');
   e.className='tdb pn p';e.innerHTML=`<div class="tdh"><h2>Обмен</h2><span>${esc(D.nm)} · ${esc((D.p.cn||D.p.C.n).toLowerCase())}, ${D.p.lv} ур.</span><button class="mx" aria-label="Закрыть">✕</button></div>
    <div class="tdw"><div class="tdl"><div class="tdt">${[['i','Вещи'],['r','Ресурсы'],['d','Еда']].map(([k,n])=>`<button data-tb="${k}"${tab===k?' class="on"':''}>${n}</button>`).join('')}</div><div class="tdg">${bag||`<p class="dim">${tab==='i'?'В сумке нет вещей. Надетое сначала снимите в окне героя.':tab==='r'?'Ресурсов с собой нет.':'Готовой еды с собой нет.'}</p>`}</div><div class="tdi">${info()}</div></div>
    <div class="tdr"><div class="tdo"><div class="toh"><b>Вы отдаёте</b><i></i></div><div class="tos">${offer(me,'me')}</div><div class="tdm">${COIN}<button data-g="-1" aria-label="Меньше золота">−</button><input id="tdm" value="${me.g}" maxlength="7" inputmode="numeric" autocomplete="off" enterkeyhint="done" aria-label="Золото"><button data-g="1" aria-label="Больше золота">+</button><button data-g="all">Всё</button><span class="dim">из ${gold()}</span></div></div>
    <div class="tdo he"><div class="toh"><b>${esc(D.nm)} отдаёт</b><i></i></div><div class="tos${pf()-D.ht<900?' nw':''}">${offer(D.he,'he')}</div><div class="tdm${D.he.g?'':' z'}">${COIN}<b>${D.he.g}</b><span class="dim">золота</span></div></div>
    <div class="tdn"></div><div class="tdy"><button class="btn" id="tdy"></button><button class="btn ghost" id="tdx">Отмена</button></div></div></div>`;
   e.querySelector('.tdg').scrollTop=y;stat();
   e.querySelector('.mx').onclick=e.querySelector('#tdx').onclick=close;e.querySelector('#tdy').onclick=ready;e.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{tab=b.dataset.tb;sel=null;sfx('click');draw()});
   e.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>tap(b.dataset.w,b.dataset.t,b.dataset.k));
   e.querySelectorAll('[data-q],[data-g]').forEach(b=>b.onpointerdown=v=>{v.preventDefault();const g=b.dataset.g,k=g||b.dataset.q,f=n=>{if(g)gset(k==='all'?1e9:me.g+k*(n>28?250:n>10?50:10));else amt(k==='all'?1e9:+k,1)};f(0);if(k!=='all'&&D)hold={f,n:0,t:pf()+380,t0:pf()}});
   const m=e.querySelector('#tdm');m.onkeydown=v=>{v.stopPropagation();if(v.key==='Enter'||v.key==='Escape')m.blur()};m.oninput=()=>{const n=Math.min(num(m.value.replace(/\D/g,''),0,GMAX),gold());if(D.s===2){D.me.g=n;D.v++;D.ok=0;D.pk=pk(D.me);stat()}};m.onblur=()=>{if(D)m.value=D.me.g};if(fc){if(m.value==='0')m.value='';m.focus();try{m.setSelectionRange(9,9)}catch(_){}}
   // первая же цифра заменяет ноль и прежнее число: иначе набранные 15 превращались в 150
   let nw=0;m.onfocus=()=>{nw=1;if(m.value==='0')m.value=''};m.onclick=()=>{if(nw){nw=0;try{m.select()}catch(_){}}}}
  // одинаковые блюда лежат стопкой
  const DG=()=>{const M=new Map();for(const d of S.dishes||[]){const k=fk(d),q=M.get(k);if(q)q.n++;else M.set(k,{k,d,n:1})}return[...M.values()]};
  function gset(n){if(!D||D.s!==2)return;n=Math.max(0,Math.min(n,gold(),GMAX));if(n===D.me.g)return;D.me.g=n;sfx('click');chg()}
  // добавить или убрать n штук выбранного
  function amt(n){if(!D||D.s!==2||!sel||sel.w!=='me')return;const me=D.me,r=sel.t==='r',k=sel.k;if(r){const h=S.store[k]||0,c=me.r[k]||0,v=Math.max(0,Math.min(h,c+n));if(v===c||!c&&v&&full())return;if(v)me.r[k]=v;else delete me.r[k]}
   else{const q=me.d.find(x=>fk(x.d)===fk(k)),h=same(k,fk(k)),c=q?q.n:0,v=Math.max(0,Math.min(h,c+n));if(v===c||!c&&v&&full())return;if(!v)me.d=me.d.filter(x=>x!==q);else if(q)q.n=v;else me.d.push({d:k,n:v})}sfx('click');chg()}
  function full(){if(cnt(D.me)<SLT)return false;toast('За один обмен не больше шести разных вещей');return true}
  function tap(w,t,k){if(!D||D.s!==2&&w!=='he')return;const me=D.me;
   if(w==='he'){sel={w,t,k:t==='i'?D.he.i[+k]:t==='r'?k:D.he.d[+k].d};sfx('click');draw();return}
   if(w==='me'){if(t==='i')me.i.splice(+k,1);else if(t==='r')delete me.r[k];else me.d.splice(+k,1);sel=null;sfx('click');chg();return}
   if(t==='i'){const x=S.inv[+k],i=me.i.indexOf(x);if(!x)return;sel={w:'me',t,k:x};if(i>=0){me.i.splice(i,1);sfx('click')}else{if(full()){draw();return}me.i.push(x);sfx('place')}chg();return}
   sel={w:'me',t,k:t==='r'?k:DG()[+k].d};const v=D.v;amt(1);if(D.v===v)draw()}
  function ready(){if(!D||D.s!==2)return;const[y]=say();if(!y)return;if(y===2)D.ok=0;else{D.ok=D.hv;sfx('seal')}go2();if(D){stat();MP.push()}}
  function close(){if(!D||D.s>2)return;sfx('click');stop('')}
  // ---- итог ----
  function result(r){const row=(p,t,n)=>`<li>${p}<span>${t}</span>${n?`<b>${n}</b>`:''}</li>`,L=o=>{const M=new Map();for(const d of o.d||[]){const q=M.get(fk(d));if(q)q[1]++;else M.set(fk(d),[d,1])}const l=[...(o.g?[row(`<i class="tdv">${COIN}</i>`,'Золото',o.g)]:[]),...(o.i||[]).map(t=>row(itemPix(t),`<em style="color:${RAR[t.r][1]}">${esc(t.n)}</em> ур. ${t.l}`)),...Object.keys(o.r||{}).map(k=>row(resPix(k),esc(rname(k)),o.r[k])),...[...M.values()].map(([d,n])=>row(dishIc(d.n),esc(d.n),n))];return l.length?`<ul>${l.join('')}</ul>`:'<p class="dim">Ничего</p>'};
   sfx('coin');later2(()=>sfx('quest'),180);modal('Обмен состоялся',`<div class="tdz"><div><h3>Получено</h3>${L(r.get)}</div><div><h3>Отдано</h3>${L(r.give)}</div></div>`,[['Хорошо',glow]]);try{achCheck()}catch(e){}}
  const later2=(f,t)=>setTimeout(f,t);
  function glow(){if(!cur||!cur.sc||!cur.walk)return;for(let i=0;i<3;i++)burst(cur.sc,P.pos.clone().add(new V3(0,(P.gh||0)+.5+i*.55,0)),[0xffe7a0,0xffc850,0xfff4d0][i],9,1.5,1.9,.09,.8,2.6)}
  // подсказка у друга: действие F и кнопка на телефоне
  const hint={f:null,r:NEAR,get p(){return this.f.pos},get label(){return`${esc(this.f.nm)}: обменяться`},act(){call(this.f)}};
  function mate(){let b=null,bd=NEAR;for(const p of MP._gp.values())if(can(p)){const d=dist(p);if(d<bd){bd=d;b=p}}return b}
  function near(){if(!MP._gp.size||D||ask||paused||P.step)return null;const f=mate();if(!f)return null;hint.f=f;return hint}
  function key(){const f=mate();if(f)call(f);else{const L=MP.friends();if(L.length)toast(L.some(p=>p.v==='city')?'Подойдите к другу поближе, чтобы обменяться':'Меняться можно с другом, который тоже в столице')}}
  // строка в сумке, пока вещи отложены
  const kept=()=>{const L=S&&(S.trd||[]).filter(r=>!r.x&&!(D&&D.rec===r))||[];return L.map(r=>`<p class="tdk">Отложено для обмена с героем ${esc(r.nm)}: ${esc(names(r.give))}. Вернётся в сумку через ${Math.max(1,Math.ceil((HOLD-Math.abs(Date.now()-r.t))/6e4))} мин, если друг не появится.</p>`).join('')};
  addEventListener('pointerup',()=>hold=null,true);addEventListener('pointercancel',()=>hold=null,true);
  addEventListener('keydown',e=>{if(!ask||e.repeat||e.target.tagName==='INPUT'||MP.card)return;if(e.code==='KeyY')accept();else if(e.code==='KeyN')refuse()});
  return{net,got,tick,near,call,key,kept,close,get on(){return!!D&&D.s>1&&D.s<4},get st(){return D},can:p=>can(p)&&dist(p)<=NEAR+.5}})();
