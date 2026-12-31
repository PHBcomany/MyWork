const SKINS=[['a','Камень и золото'],['b','Дерево и железо'],['c','Лунная сталь']];
// ===== 56: значки бокового меню, подсказки у курсора и по клавишам, строка этажей, счётчики похода =====
// ----- подсказка у курсора: вещь показывает свойства и сравнение, кнопка своё название. Только для мыши -----
function tipHtml(e){const q=s=>e.closest(s),card=(it,src,x)=>`<div class="icd">${itHead(it)}${itBody(it,src)}${x||''}</div>`,rc=(k,n,x)=>`<div class="icd">${resHead(k,n)}<p>${resDesc(k)}</p>${x||''}</div>`,pay=(t,v)=>`<div class="ikv"><b>${t}</b>${v} ${COIN}</div>`;let b;
 if(b=q('#inv .cell[data-src]')){const s=b.dataset.src,i=b.dataset.i,it=s==='eq'?S.eq[i]:(s==='inv'?S.inv:S.stash)[+i];return it?card(it,s):''}
 if(b=q('#inv .cell[data-res]')){const k=b.dataset.res,c=b.dataset.rsrc==='chest';return rc(k,c?`в сундуке ${S.cres[k]||0}`:`в сумке ${(S.store[k]||0)+((S.bag||{})[k]||0)}`)}
 if(VEN&&(b=q('#vend .vs[data-s]'))){const it=S.inv[+b.dataset.s];return it?card(it,'inv',pay('Продать за',sellVal(it))):''}
 if(VEN&&(b=q('#vend .vs[data-rk]'))){const k=b.dataset.rk;return rc(k,`в сумке ${S.store[k]||0}`,pay('Продать за',PR(k)+' '))}
 if(VEN&&(b=q('#vend .vc'))){const g=(VEN.tab==='back'?S.buyback:VEN.goods)[+b.dataset.i];return!g?'':g.it?card(g.it,'inv'):g.k&&RES[g.k]&&!g.dish?rc(g.k,`у вас ${S.store[g.k]||0}`):''}
 return''}
(()=>{const T=document.createElement('div');T.id='tip';document.body.appendChild(T);let el=null,tm=0,last=-1e9;
 const hide=()=>{clearTimeout(tm);if(el){if(el.dataset.tt!=null){if(!el.hasAttribute('title'))el.setAttribute('title',el.dataset.tt);delete el.dataset.tt}el=null}if(T.className){T.className='';last=performance.now()}};
 const show=()=>{if(!el||!el.isConnected){hide();return}let h='';try{h=S?tipHtml(el):''}catch(e){}const big=!!h;if(!h&&el.dataset.tt)h=esc(el.dataset.tt);if(!h)return;T.innerHTML=h;T.className=big?'on big':'on';
  const r=el.getBoundingClientRect(),w=T.offsetWidth,q=T.offsetHeight,W=innerWidth,H=innerHeight;let x=r.right+10,y=r.top-4;if(x+w>W-6)x=r.left-w-10;if(x<6||!big&&r.width>150){x=Math.max(6,Math.min(W-w-6,r.left+r.width/2-w/2));y=r.bottom+8;if(y+q>H-6)y=r.top-q-8}T.style.left=Math.round(x)+'px';T.style.top=Math.round(Math.max(6,Math.min(H-q-6,y)))+'px'};
 addEventListener('pointerover',e=>{if(e.pointerType==='touch'||e.buttons)return;const t=e.target&&e.target.closest?e.target.closest('[title],[data-tt],#inv .cell[data-src],#inv .cell[data-res]'):null;if(t===el)return;hide();if(!t||t.tagName==='CANVAS')return;el=t;const s=t.getAttribute('title');if(s!=null){t.dataset.tt=s;t.removeAttribute('title')}tm=setTimeout(show,performance.now()-last<350?50:240)});
 for(const k of['pointerdown','keydown','wheel'])addEventListener(k,hide,{capture:true,passive:true});addEventListener('blur',hide)})();
// рамка вокруг кнопки нужна тем, кто ходит по окну клавишей Tab. Мышь и касание её убирают
addEventListener('keydown',e=>{if(e.code==='Tab')document.body.classList.add('kbnav')},true);addEventListener('pointerdown',()=>document.body.classList.remove('kbnav'),true);
// ----- подсказки по клавишам: сами показываются до 6 уровня, закрываются и возвращаются кнопкой «?» -----
const HLPT={home:['Дом',[['WASD','идти'],['F','действие'],['Пробел','прыжок'],['Shift','рывок'],['B','стройка и уют'],['M','карта']],'Доска построек стоит у портала. Любую постройку можно перенести.'],
 city:['Столица',[['WASD','идти'],['F','говорить'],['Пробел','прыжок'],['M','карта']],'Знак «!» над головой: есть задание, «?»: можно сдать. Портал у южных ворот ведёт в подземелья, на арену и домой.'],
 dungeon:['Подземелье',[['WASD','идти'],['ЛКМ','атака'],['1–5','умения'],['Shift','рывок'],['Пробел','прыжок'],['F','собрать'],['Q','зелье'],['H','еда'],['R','свиток'],['Y','руна'],['V','эликсир'],['G','кормить питомца'],['K','все приёмы'],['M','карта']],'Удар в прыжке, после рывка и с разбега: особые приёмы.']};
const helpOn=()=>SET.help==null?(S&&S.lv||1)<6:!!SET.help;
function helpSync(){document.body.classList.toggle('nohelp',!helpOn())}
function helpTog(){SET.help=!helpOn();saveSet();helpSync();sfx('click');if(!SET.help)toast('Подсказки скрыты. Вернуть их можно кнопкой «?» справа внизу')}
for(const k in HLPT){const h=$(`#ui-${k} .help`),[t,L,p]=HLPT[k];if(!h)continue;h.innerHTML=`<button class="hx" aria-label="Скрыть подсказки">✕</button><b class="hlt">${t}</b><div class="hlg">${L.map(([a,b])=>`<span><kbd>${a}</kbd>${b}</span>`).join('')}${k==='city'?'<span id="nyq"></span>':''}</div><p>${p}</p>`;h.querySelector('.hx').onclick=helpTog}
// ----- этажи одного подземелья квадратиками: пройденные, этот, портал на пятом, хозяин на десятом -----
function floorRow(f){let el=$('#flp');if(!el){el=document.createElement('div');el.id='flp';$('#floor').after(el)}const n=(f-1)%10+1,b=f-n;el.innerHTML=Array.from({length:10},(_,i)=>{const k=i+1;return`<i class="${k===10?'bo':k===5?'po':''} ${k<n?'ok':k===n?'on':''}" title="Этаж ${b+k}${k===10?': хозяин подземелья':k===5?': портал в город':''}"></i>`}).join('')}
const TIPD={};
function biomeTip(B){if(!B.tip||TIPD[B.n])return;TIPD[B.n]=1;setTimeout(()=>{if(cur===views.dungeon&&!P.dead)toast(B.n+': '+B.tip,5200)},2600)}
let RHU=null;
function runHud(){let r=$('#rtime');if(!r){r=document.createElement('div');r.id='rtime';r.innerHTML=`<span title="Врагов на этаже">${pxImg('hud_foe')}<b></b></span><span title="Побеждено в этом походе">${pxImg('st_dmg')}<b></b></span><span title="Время похода">${pxImg('hud_time')}<b></b></span>`;$('#fsub').after(r);RHU=r.querySelectorAll('b')}
 [views.dungeon.foes.length,RUNK,fmtRun()].forEach((v,i)=>{v=String(v);if(RHU[i].textContent!==v)RHU[i].textContent=v})}
