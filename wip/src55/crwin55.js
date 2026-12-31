// Окно крафта: слева рецепты по группам, справа всё о выбранном: что выйдет, из чего и где взять недостающее
let crNeed=null;const crTr={};
const crFull=()=>S.inv.length>=BAGN&&S.stash.length>=STASHN;
function renderCraft(){const all=allRecs(crH).filter(r=>r.pr===crPr),lv=skLv(crPr),TT=[...new Set(all.map(r=>r.tn))],inT=t=>all.filter(r=>r.tn===t),tl=t=>Math.min(...inT(t).map(r=>r.lv)),may=r=>r.lv<=lv&&canMake(r)>0;
 if(!TT.includes(crT[crPr]))crT[crPr]=crPr==='smith'||crPr==='skin'?TT.filter(t=>t!==MIXT&&tl(t)<=lv).pop()||TT[0]:TT[0];
 const T=crT[crPr],list=inT(T);if(T===MIXT)list.sort((a,b)=>a.lv-b.lv);if(!list.some(r=>r.id===crSel)){crSel=(list.find(may)||list[0]||{}).id;crNeed=null}
 // на телефоне у кузнеца и кожевника много ступеней: листаем их стрелками, чтобы список вещей был на виду
 if(T!==MIXT)crTr[crPr]=T;const TR=TT.filter(t=>t!==MIXT),stp=isTouch()&&TT.length>5;if(stp&&!TR.includes(crTr[crPr]))crTr[crPr]=TR.filter(t=>tl(t)<=lv).pop()||TR[0];
 const tab=t=>{const lk=tl(t)>lv,n=lk?0:inT(t).filter(may).length;return `<button data-t="${t}" class="${t===T?'on':''}${lk?' lk':''}">${t}<i class="${lk?'':'can'}">${lk?'ур. '+tl(t):n||''}</i></button>`},arw=k=>{const t=TR[TR.indexOf(crTr[crPr])+k];return `<button data-t="${t||''}" ${t?'':'disabled'} aria-label="${k<0?'Прошлая ступень':'Следующая ступень'}"><i class="ply${k<0?' l':''}"></i></button>`};
 $('#crt2').innerHTML=stProfs(stOf(crPr)).map(k=>{const ok=hasProf(k);return `<button data-p="${k}" class="${k===crPr?'on':'off'}" ${ok?'':`disabled title="Изучите «${PRN[k]}» у мастера в столице"`}>${PRN[k]}</button>`}).join('');
 $('#crl').innerHTML=`<h4>${PRN[crPr]} · уровень ${lv}</h4>${stp?`<div class="crf stp">${arw(-1)}${tab(crTr[crPr])}${arw(1)}${tab(MIXT)}</div>`:TT.length>1?`<div class="crf">${TT.map(tab).join('')}</div>`:''}<p class="sm dim" style="margin:-2px 6px 6px">${T===MIXT?'Заготовки других мастеров продают в столице, ими можно и обменяться с другом.':'Другие профессии работают у своих станков во дворе.'}</p>`
  +list.map(r=>{const q=canMake(r),lk=r.lv>lv;return `<button class="rc ${r.id===crSel?'on':''} ${lk?'lock':''} ${q?'':'no'}" data-r="${r.id}">${recPix(r)}<span class="n">${esc(r.n)}</span><span class="q">${lk?'ур. '+r.lv:q?'['+q+']':''}</span></button>`}).join('');
 const r=list.find(x=>x.id===crSel),go1=x=>{crPr=x.pr;crT[x.pr]=x.tn;crSel=x.id;crNeed=null;sfx('click');renderCraft()};let mkr=null,ask=null;
 if(!r)$('#crd').innerHTML='<p class="dim">Нет рецептов</p>';
 else{const q=canMake(r),know=hasProf(r.pr),it=r.slot&&S.eq[r.slot],E=it&&it.ench&&ENC[it.ench];if(crNeed&&!(crNeed in r.need))crNeed=null;ask=crNeed||Object.keys(r.need).find(k=>nHave(k)<r.need[k])||null;
  // материал делают тут же, у этого станка: его рецепт открывается одним нажатием
  if(ask)mkr=allRecs(crH).filter(x=>x.id!==r.id&&(x.out===ask||ask[0]==='~'&&x.dish===ask.slice(1))&&stOf(x.pr)===stOf(crPr)&&hasProf(x.pr)).sort((a,b)=>(b.mz|0)-(a.mz|0)||a.lv-b.lv)[0]||null;
  $('#crd').innerHTML=`<div class="crs"><div class="big">${recPix(r)}<div><h3>${esc(r.n)}${r.yld>1?` ×${r.yld}`:''}</h3><div class="sm dim">${PRN[r.pr]} · нужен уровень ${r.lv}</div></div></div><p style="margin-top:10px">${esc(r.d)}</p>${r.slot?`<p class="sm dim">${it?`Сейчас надето: ${esc(it.n)}${E?`, на вещи уже есть «${E.n}»`:', чар на ней нет'}`:'Сначала наденьте вещь, на которую лягут чары.'}</p>`:r.mkd?`<p class="sm dim">В сумке: ${dishN(r.n)}</p>`:r.out&&RES[r.out]?`<p class="sm dim">В запасах: ${S.store[r.out]||0}${r.mz?`. ${MIXD[r.out][0].toUpperCase()+MIXD[r.out].slice(1)}`:''}</p>`:''}
  <h4 style="margin-top:12px">Нужно для крафта</h4><div class="reag">${Object.entries(r.need).map(([k,v])=>{const h=nHave(k);return `<div data-nk="${esc(k)}" role="button" tabindex="0" class="${k===ask?'on':''}">${nPix(k)}<span>${esc(nName(k))}<br><b class="${h>=v?'ok':'bad'}">${h}/${v}</b></span></div>`}).join('')}</div>
  ${ask?`<div class="crsr"><span>${esc(srcT(ask))}</span>${mkr?'<button class="btn ghost" id="crmk">К рецепту</button>':''}</div>`:''}
  ${r.lv>lv?`<p class="sm" style="color:#ff9a7a">Рецепт откроется на ${r.lv}-м уровне профессии. Сейчас: ${lv}.</p>`:''}
  </div><div class="mbtn"><button class="btn" id="crgo" ${know&&q&&r.lv<=lv&&(r.gear||r.act||r.out||r.mkd)?'':'disabled'}>Создать</button>${know?'':`<p class="sm" style="color:#ff9a7a">Сначала изучите профессию «${PRN[r.pr]}» у мастера в столице.</p>`}${r.gear||r.out||r.mkd?`<button class="btn ghost" id="crall" ${q>1&&r.lv<=lv?'':'disabled'}>Создать все (${q})</button>`:''}${crPr==='smith'?'<button class="btn ghost" id="crup">Перековка надетого</button>':''}</div>
  ${!r.gear&&!r.act&&!r.out&&!r.mkd?'<p class="sm dim">Это готовится у своей станции дома.</p>':''}`}
 $$('#crt2 button').forEach(b=>b.onclick=()=>{if(b.disabled)return;crPr=b.dataset.p;crSel=null;renderCraft()});$$('#crl .crf button').forEach(b=>b.onclick=()=>{crT[crPr]=b.dataset.t;crSel=null;renderCraft()});$$('#crl .rc').forEach(b=>b.onclick=()=>{crSel=b.dataset.r;crNeed=null;renderCraft()});
 $$('#crd [data-nk]').forEach(b=>b.onclick=()=>{crNeed=b.dataset.nk;renderCraft()});if(mkr)$('#crmk').onclick=()=>go1(mkr);if(!r)return;
 const MGK={smith:['forge','Ковка'],skin:['forge','Раскрой и шов'],ench:['runes','Плетение чар'],jew:['forge','Огранка']},done=()=>{try{achCheck()}catch(e){}save();renderCraft();if(window.renderStoreG)renderStoreG()};
 const mk=n=>{if(!canMake(r))return;
  // свитки, руны, чары и удобрение: своя мини-игра или проверка, окно крафта остаётся открытым
  if(n===1&&r.act&&(r.pr==='insc'||r.pr==='ench'||r.fert)){r.act();return}
  if(r.gear&&crFull()){toast('Сумка и сундук полны');return}
  if(n===1&&r.gear&&MGK[r.pr]){const mg=MGK[r.pr];miniGame(mg[0],mg[1]+': '+r.n,q=>{if(!canMake(r))return;payR(r);const rr=Math.max(0,Math.min(4,r.gear[2]+(q>=.9?1:q<.3?-1:0))),it=craftIt(r,rr),x=addXP(r.pr,Math.round(rXP(r)*(.5+q)));toast(`Создано: ${it.n}${rr>r.gear[2]?' · редкость выше!':''} · опыт +${x}`);done()});return}
  let c=0,x=0,nm='';while(c<n&&canMake(r)&&!(r.gear&&crFull())){
   if(r.gear){payR(r);nm=craftIt(r,r.gear[2]).n;x+=addXP(r.pr,rXP(r))}
   else if(r.out){payR(r);S.store[r.out]=(S.store[r.out]||0)+(r.yld||1);x+=addXP(r.pr,r.xp||Math.max(10*(r.yld||1),Math.round(rXP(r)*.6)))}
   else if(r.mkd){payR(r);dishAdd(Object.assign({n:r.n,q:'',ic:'pot'},r.mkd));x+=addXP(r.pr,rXP(r))}
   else{closeCraft();r.act();return}c++}
  toast(r.gear?`Создано: ${c>1?r.n+' ×'+c:nm} · опыт +${x}`:r.mkd?`${r.n}: ${c>1?c+' шт. ':''}в сумке · опыт +${x}`:`${r.n}: +${c*(r.yld||1)} в запасы · опыт +${x}`);done()};
 const g=$('#crgo');if(g)g.onclick=()=>mk(1);const a=$('#crall');if(a)a.onclick=()=>mk(canMake(r));const u=$('#crup');if(u)u.onclick=()=>{closeCraft();go('prof')}}
