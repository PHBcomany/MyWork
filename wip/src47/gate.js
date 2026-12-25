// ===== Походы: до какого этажа герой дошёл в каждом подземелье =====
// S.fl: ключ «номер подземелья и режим» (0, 0h, 0e), число от 1 до 10. Этаж засчитан, когда герой спустился на него сам.
// Победа над стражем начинает путь заново, но пятый этаж с порталом остаётся открытым: следующий поход можно начать и с него
const RMD=['','h','e'],RMN=['Обычный','Героический','Эпохальный'],runD=f=>(f-1)/10|0,runMd=()=>EPIC?2:HEROIC?1:0;
function runTo(d,md){const v=S.fl&&S.fl[d+RMD[md]];if(v)return Math.max(1,Math.min(10,v|0));if(md)return 1;const n=Math.min(10,(S.best||0)-d*10);return n<2?1:(S.bossK||[]).includes(BIO[d].n)?5:n}
function runOpen(d,md){return md===0?d===0||(S.best||0)>=d*10:(S.bossK||[]).includes(BIO[d].n)&&(md<2||!!(S.st&&S.st.hboss>0))}
// st: герой пришёл по лестнице или победил стража. Если он вошёл к другу сразу на глубокий этаж, путь засчитается, когда герой пойдёт дальше сам
function runDeep(f,st){const d=runD(f),md=runMd(),n=f-d*10,c=runTo(d,md),b=S.best||0;if(n>c&&(st||n===c+1)){S.fl=S.fl||{};S.fl[d+RMD[md]]=n}
 if(f<=b+1||st&&runOpen(d,0))S.best=Math.max(b,f);if((S.best||0)>DB.acc.best){const q=S.best-DB.acc.best;DB.acc.best=S.best;setTimeout(()=>addSeals(q,`рекордный этаж ${S?S.best:f}`),900)}}
function runWon(f){const d=runD(f),md=runMd(),nw=!(S.bossK||[]).includes(BIO[d].n);runDeep(f,1);S.fl=S.fl||{};S.fl[d+RMD[md]]=5;if(nw&&d+1<BIO.length)S.fg=[d+1,0]}
// p: друг, к которому идём. Пока герой читал вопрос о свитке, друг мог спуститься ниже, поэтому этаж берём свежий
function runStart(md,f,p){runGo(()=>{let w=null;if(p){const r=MP.run(p);if(!r){toast(`${p.nm} уже не в подземелье`);return}md=r.md;f=r.f;w={sd:r.sd,to:p.peer}}
 HEROIC=md>0;EPIC=md>1;S.fg=[runD(f),md];CO.want=w;MP.begin(md,f,w);goL('dungeon',f)})}

// ===== Камень подземелий: какое подземелье, какой режим и с какого этажа =====
let GATE=null,GPK='';
const gLc='<svg viewBox="0 0 24 24"><path d="M7 10V7.500a5 5 0 0 1 10 0V10h1.500v11h-13V10zm2.600 0h4.800V7.500a2.400 2.400 0 0 0-4.800 0z"/></svg>',gOk='<svg viewBox="0 0 24 24"><path d="M12 2.500c5 0 8.500 3.400 8.500 8 0 3-1.400 5-3.500 6.300V21H7v-4.200C4.900 15.500 3.500 13.500 3.500 10.500c0-4.600 3.500-8 8.500-8zM8.600 9.300a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 0 0 0-4.200zm6.800 0a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 0 0 0-4.200z"/></svg>';
const gMt=p=>`<u class="gtf" style="--c:${hx(p.C.col)}" title="${esc(p.nm)}">${esc(p.nm.slice(0,1))}</u>`;
function gateArt(){if(GPK)return;GPK=1;const s=document.createElement('style');s.textContent=GPIC.map((q,i)=>`.gp${i}{background-image:url(data:image/webp;base64,${q})}`).join('');document.head.appendChild(s)}
function dungeonGate(d,md){if(!S)return;const L=MP.friends().map(p=>MP.run(p)).filter(r=>r);let me=0;for(let i=1;i<BIO.length;i++)if(runOpen(i,0))me=i;
 if(d==null){if(L.length){d=runD(L[0].f);md=L[0].md}else if(S.fg&&runOpen(S.fg[0],S.fg[1])){d=S.fg[0];md=S.fg[1]}else{d=me;md=0}}
 gateArt();GATE={d,md:md||0,f:0,k:''};
 modal('Камень подземелий','<div class="gt" id="gt"></div>',[['Войти',()=>gateGo()],...(!MP.lan&&MP.canLan?[['Играть вместе с друзьями',()=>MP.together(),'ghost']]:[]),['Отмена',null,'ghost']]);
 $('#modal .mbox').classList.add('gw');gateDraw();const o=$('#gt .gti.on');if(o&&o.scrollIntoView)o.scrollIntoView({block:'center',inline:'center'});const b=$('#modal .mbtn button');if(b)b.focus({preventScroll:true})}
function gateF(){const{d,md,f}=GATE,M=MP.mates(d,md),p=M[0],pf=p?MP.run(p).f-d*10:0,op=runOpen(d,md),to=op?runTo(d,md):0,n=f&&f<=to?f:pf||to;return{d,md,M,p,pf,op,to,n,mt:p&&n===pf?p:null}}
function gateGo(){if(!GATE)return;const q=gateF();if(!q.n)return;runStart(q.md,q.d*10+q.n,q.mt)}
function gateDraw(){const el=$('#gt');if(!el||!GATE)return;const q=gateF(),{d,md,M,p,pf,op,to,n}=q,bi=BIO[d],bo=BOSSES[d%BOSSES.length],won=(S.bossK||[]).includes(bi.n);
 const list=BIO.map((b,i)=>{const o=runOpen(i,0),F=MP.friends().filter(p=>{const r=MP.run(p);return r&&runD(r.f)===i}),t=runTo(i,0),k=(S.bossK||[]).includes(b.n);
  return `<button class="gti${i===d?' on':''}${o||F.length?'':' lk'}" data-gd="${i}"><i class="gp${i}">${o?'':gLc}</i><span><b>${b.n}</b><em>${o?`этажи ${i*10+1}–${i*10+10}${k?gOk:t>1?` · вы на ${i*10+t}-м`:''}`:`дойдите до ${i*10}-го этажа`}</em></span>${F.slice(0,3).map(gMt).join('')}</button>`}).join('');
 const seg=RMN.map((t,i)=>{const o=runOpen(d,i),F=MP.mates(d,i).length;return `<button class="gms${i===md?' on':''}${o||F?'':' lk'}${i?' h'+i:''}" data-gm="${i}">${o||F?'':gLc}${t}</button>`}).join('');
 let trk='';for(let i=1;i<=10;i++){const A=M.filter(p=>MP.run(p).f===d*10+i),ok=i<=to;trk+=`<button class="gf${ok?' ok':''}${i===n?' cur':''}${i===5?' po':i===10?' bo':''}${ok||A.length?'':' lk'}" data-gf="${i}" aria-label="Этаж ${d*10+i}"><b>${i===10?gOk:d*10+i}</b><em>${i===5?'портал':i===10?'страж':''}</em>${A.slice(0,2).map(gMt).join('')}</button>`}
 const F=d*10+n,hint=p&&n===pf?`<b>${esc(p.nm)}</b> ${MP.run(p).on?'здесь, этаж '+F:'как раз входит'}. Вы окажетесь рядом с другом.`:p&&op?`<b>${esc(p.nm)}</b> на этаже ${d*10+pf}. Это один и тот же поход: к другу можно перейти в любой миг, нажав на его имя.`:!op?(md===0?`Сюда ещё рано: сначала дойдите до ${d*10}-го этажа.`:md===1?'Героический режим откроется, когда вы победите стража этого подземелья.':won?'Эпохальный режим откроется после первой победы в героическом.':'Эпохальный режим открывают победа над стражем и первая победа в героическом.'):to<2?'Каждый этаж, на который вы спуститесь, откроется для следующего похода.':to===5&&(won||md)?'Путь к стражу начинается заново, но первые пять этажей уже открыты.':`Вы дошли до ${d*10+to}-го этажа. Начать можно с любого пройденного.`;
 const hv=[[S.store.scroll||0,'scroll','свиток возврата'],[S.store.potion||0,'flask','зелья']];
 el.innerHTML=`<div class="gtl">${list}</div><div class="gtr"><div class="gtp gp${d}"><div><h3>${bi.n}</h3><span>Страж: ${bo.n}</span></div></div><div class="gtm">${seg}</div><div class="gtw" style="--n:${op?(to-1)/9:0}">${trk}</div><p class="gth">${hint}</p><p class="gte">Враги: ${[...new Set(bi.mobs)].map(m=>MOB[m].n.toLowerCase()).join(', ')}${bi.tip?`. ${bi.tip[0].toUpperCase()+bi.tip.slice(1)}`:''}.</p><div class="gtb">${hv.map(([k,i,t])=>`<span class="${k?'':'no'}" title="${t}">${svg(i)}${k}</span>`).join('')}${S.food?`<span title="${esc(foodTxt(S.food))}">${svg('pot')}${esc(S.food.n)}</span>`:''}</div></div>`;
 const b=$('#modal .mbtn button');b.disabled=!n;b.textContent=!n?'Закрыто':p&&n===pf?`К другу: ${p.nm}, этаж ${F}`:`Войти на ${F}-й этаж`;b.className='btn'+(md?' bad':'');
 GATE.k=gateKey();
 el.querySelectorAll('[data-gd]').forEach(b=>b.onclick=()=>{const i=+b.dataset.gd,m=MP.friends().map(p=>MP.run(p)).find(r=>r&&runD(r.f)===i);GATE.d=i;GATE.md=m?m.md:runOpen(i,GATE.md)?GATE.md:0;GATE.f=0;GATE.own=1;sfx('click');gateDraw()});
 el.querySelectorAll('[data-gm]').forEach(b=>b.onclick=()=>{GATE.md=+b.dataset.gm;GATE.f=0;GATE.own=1;sfx('click');gateDraw()});
 el.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>{const i=+b.dataset.gf,q=gateF();if(i>q.to&&i!==q.pf){toast(i===q.to+1||q.to?`До ${q.d*10+i}-го этажа ещё нужно дойти`:'Это подземелье пока закрыто');return}GATE.f=i===q.pf?0:i;GATE.own=1;sfx('click');gateDraw()})}
const gateKey=()=>MP.friends().map(p=>{const r=MP.run(p);return r?p.peer+r.md+':'+r.f+':'+r.on:''}).join('|');
// друг открыл поход, пока это окно на экране: показываем его подземелье, если герой ещё ничего не выбрал сам
function gateSync(){if(!GATE||!$('#gt'))return;const k=gateKey();if(k===GATE.k)return;if(!GATE.own){const r=MP.friends().map(p=>MP.run(p)).find(r=>r);if(r&&(runD(r.f)!==GATE.d||r.md!==GATE.md)){GATE.d=runD(r.f);GATE.md=r.md;GATE.f=0;sfx('quest')}}const l=$('#gt .gtl'),y=l?l.scrollTop:0;gateDraw();const m=$('#gt .gtl');if(m)m.scrollTop=y}
