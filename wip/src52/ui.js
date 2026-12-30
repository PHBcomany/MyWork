// ---- раздел «Стройка»: участок, дом, огороды, загоны и мастерские. Их ставят и переносят прямо во дворе ----
let WLAND='@plot',LDP=0,LDGO=null;const ldList=()=>[...(DB.acc.hs?[]:['@plot']),'@house',...HOMEK.map(k=>'@'+k)],
 ldHas=k=>{const A=DB.acc;return k==='@plot'?!!A.hp:k==='@house'?!!A.hs:!!own(k.slice(1))},ldGold=k=>k==='@plot'||k==='@house',
 ldCost=k=>k==='@plot'?HLAND:k==='@house'?HCOST:HOMEB[k.slice(1)][1],ldPoor=k=>Math.max(0,ldCost(k)-(ldGold(k)?gold2():DB.acc.seals)),
 ldName=k=>k==='@plot'?'Участок под дом':k==='@house'?DB.acc.hs?HTYPE[DB.acc.hs[2]][0]:'Дом':HOMEB[k.slice(1)][0],
 ldPic=k=>{const H=views.home;return k==='@plot'?H.hs.plotPic():k==='@house'?H.hs.pic(DB.acc.hs?DB.acc.hs[2]:0):H.pic(k.slice(1))};
// картинки построек рисует сама игра. Готовые ставим сразу, новые по одной за кадр и только после того, как окно показалось. q: где искать картинки, f: кто их рисует
const LPH=new Set();function lazyPics(q,f,go){clearTimeout(LDP);const t=performance.now();for(;;){const e=$(q+' img[data-p]');if(!e||!e.offsetParent)return;const k=e.dataset.p,h=q+k+(DB.acc.hs?DB.acc.hs[2]:'');if(!go&&!LPH.has(h))break;e.removeAttribute('data-p');LPH.add(h);try{e.src=f(k)}catch(x){console.warn(x)}if(performance.now()-t>9)break}LDP=setTimeout(()=>lazyPics(q,f,1),go?16:60)}
function ldDraw(){const A=DB.acc,q=ldList(),n=HOMEK.filter(own).length,N=HOMEK.length;if(!q.includes(WLAND))WLAND=q[0];
 $('#dwc').innerHTML=`<b>Двор</b><div class="dwq"><i style="width:${Math.round(n/N*100)}%"></i><span>построено ${n} из ${N}</span></div><em>Золото <b>${gold()}</b> ${COIN}${A.gold?` · в копилке <b>${A.gold}</b> ${COIN}`:''}</em>`;
 $('#dwl').innerHTML=q.map(k=>{const o=ldHas(k),lk=k==='@house'&&!A.hs&&!A.hp;return`<button class="dwk dlk ${k===WLAND?'on':''} ${lk?'lk':!o&&ldPoor(k)?'no':''}" data-k="${k}"><img alt="" data-p="${k}"><b>${ldName(k)}</b><span>${lk?'сначала участок':o?k==='@plot'?'ждёт дома':'построено':`${ldCost(k)} ${ldGold(k)?COIN:SEAL}`}</span>${o?'<u>✓</u>':''}</button>`}).join('');
 $('#dwl').querySelectorAll('.dwk').forEach(b=>b.onclick=()=>{if(WLAND===b.dataset.k)return;WLAND=b.dataset.k;$('#dwl').querySelectorAll('.dwk').forEach(e=>e.classList.toggle('on',e===b));sfx('click');ldInfo()});
 $('#dwd').style.visibility='visible';ldInfo();lazyPics('#dwin',ldPic)}
function ldInfo(){const k=WLAND,A=DB.acc,H=views.home,home=cur===H,o=ldHas(k),n=k.slice(1),g=ldGold(k),c=ldCost(k),p=ldPoor(k),ic=g?COIN:SEAL,B=[],L=H.lots[n],sz=g?[14.5,12.5]:[L.hw*2,L.hd*2],m=v=>dwNum(Math.round(v*2)/2);let t='',w='',x='';
 // чего не хватает и где это взять
 const poor=()=>{w=g?`Не хватает ${p} золота. Его дают подземелья, задания и продажа добычи.`:`Не хватает: ${p} ${plS(p)}.`;if(!g)B.push(['how','Где взять печати',''])},go=()=>{w='Место выбирают дома, во дворе.';B.push(['home','Домой, к стройке',''])};
 if(k==='@plot'){t='Пустая земля под дом. Поставьте участок где угодно во дворе, а потом выберите, какой дом на нём построить.';if(o)B.push(home?['type','Выбрать дом','']:['home','Домой, к участку',''],...(home?[['move','Перенести','ghost']]:[]),['sellp',`Продать · +${HLAND} ${COIN}`,'ghost']);else if(p)poor();else if(home)B.push(['buy',`Купить участок · ${c} ${ic}`,'']);else go()}
 else if(k==='@house'){if(o){const h=HTYPE[A.hs[2]];t=h[1];x=h[2];if(home)B.push(['move','Перенести дом',''],['type',`Другой дом · ${c} ${ic}`,'ghost']);else B.push(['home','Домой',''])}
  else{t='Три дома на выбор: фахверковый, бревенчатый терем и каменная усадьба. Внутри одинаково просторно, а польза у каждого своя.';if(!A.hp)w='Сначала нужен участок.';else if(p)poor();B.push(A.hp&&!home?['home','Домой, к участку','']:['type',A.hp&&!p?'Выбрать дом':'Посмотреть дома',A.hp&&!p?'':'ghost'])}}
 else{t=HOMEB[n][2];if(o){if(home)B.push(['move','Перенести','']);else B.push(['home','Домой',''])}else if(p)poor();else if(home)B.push(['buy',`Купить · ${c} ${ic}`,'']);else go()}
 const pf=HOMEB[n]&&HOMEB[n][4];
 $('#dwn').innerHTML=`<h3>${ldName(k)}</h3><p>${t}</p>${x?`<p class="hsp">${x}</p>`:''}<ul>${o?'':`<li>Цена<b>${c} ${ic}</b></li>`}<li>Место во дворе<b>${m(sz[0])} × ${m(sz[1])} м</b></li>${pf&&PROFS[pf]?`<li>Для профессии<b>${PROFS[pf].n}</b></li>`:''}<li>Перенос<b>бесплатно</b></li></ul>${w?`<p class="dww">${w}</p>`:''}`;
 $('#dwa').innerHTML=B.map(b=>`<button class="btn ${b[2]}" data-a="${b[0]}">${b[1]}</button>`).join('');
 $('#dwa').querySelectorAll('button').forEach(b=>b.onclick=()=>({buy:()=>{dwOff();if(k==='@plot')H.land.mode(k);else H.buy(n)},move:()=>{dwOff();H.land.mode(k,{mv:1})},type:()=>{dwOff();H.hs.win()},sellp:()=>{dwOff();H.hs.sell()},how:()=>sealsInfo(()=>decWin(k)),home:()=>{dwOff();LDGO=home?null:k;goL('home')}})[b.dataset.a]());
 // большая картинка справа
 const el=$('#dwv');clearTimeout(el._t);el._k=k;el.classList.remove('r3','lk');const d=el.querySelector('.dpi');if(d)d.remove();let i=el.querySelector('.dwi');if(!i){i=document.createElement('img');i.className='dwi';i.alt='';el.insertAdjacentElement('afterbegin',i)}i.removeAttribute('src');i.dataset.p=k;lazyPics('#dwin',ldPic)}
