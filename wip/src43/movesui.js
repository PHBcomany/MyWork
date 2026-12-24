// ===== Вкладка «Приёмы»: всё, что умеет класс, с живым показом =====
const MVN={cutR:'Рубящий удар',cutL:'Обратный удар',chop:'Удар сверху',diag:'Удар наискось',stab:'Укол',bash:'Удар щитом',spin:'Вихрь',spin2:'Большой вихрь',feint:'Обманный удар',leap:'Прыжок с ударом',quake:'Гнев земли',stabR:'Укол справа',stabL:'Укол слева',slashR:'Взмах справа',slashL:'Взмах слева',cross:'Ножницы',dspin:'Вихрь кинжалов',dive:'Прыжок тени',airDn:'Удар в прыжке',rise:'Финт',lunge:'Выпад'},
 MVR={mage:['Заряд','Заряд с руки','Большой заряд'],priest:['Искра света','Благословение','Сияние'],druid:['Шип','Коготь','Зов земли'],bard:['Волна справа','Волна слева','Двойная волна'],hunter:['Выстрел','Быстрый выстрел','Выстрел с колена']};
// особые приёмы: ключ, название, как сделать на компьютере и на телефоне, что даёт
function mvSpec(){const bow=C.id==='hunter';return C.ba==='melee'?[
 ['air','Удар в прыжке','пробел, затем ЛКМ','прыжок, затем атака','Удар приходит в землю и ранит всех вокруг','jump'],
 ['rise','Финт','Shift, затем ЛКМ','рывок, затем атака','Герой возвращается к врагу, удар всегда критический','dash'],
 ['lunge','Выпад','бег, затем ЛКМ','бег, затем атака','Колющий удар с разбега достаёт дальше обычного','blade']]:[
 ['air',bow?'Выстрел в прыжке':'Чары в прыжке','пробел, затем ЛКМ','прыжок, затем атака',bow?'Три стрелы веером':'Три снаряда веером','jump'],
 ['rise',bow?'Выстрел после рывка':'Чары после рывка','Shift, затем ЛКМ','рывок, затем атака','Первый выстрел после рывка всегда критический','dash']]}
const mvPct=q=>Math.round((q.hit?q.hit.reduce((a,h)=>a+h.k,0)*2.593:(q.em?2.51:1.86)*(q.ex?1.86:1))*q.d*(q.m||1)*100),
 mvHow=q=>q.hit?(q.hit[0].dot==null?'по всем вокруг':q.hit[0].p?'прямо вперёд':q.hit[0].dot>.3?'перед собой':'широкой дугой'):q.ex?'веером вперёд':'вперёд до цели',
 mvSec=x=>String(Math.round(x*10)/10).replace('.',',')+' с';
const MVK={warrior:0xff5a3a,paladin:0xffd870,rogue:0x9a4aff,mage:0x6ab0ff,priest:0xffd870,bard:0xd04aff,druid:0x7ad04a,hunter:0x7aff6a};
let MV={q:[],i:0,w:0,jt:null,key:''};
// показ: по шагам, прыжок поднимает героя по дуге, после последнего шага короткая пауза
function mvTick(dt){const h=PV.h,u=h&&h.userData;if(!u||!MV.q.length)return;MV.w-=dt;
 if(MV.jt!=null){MV.jt+=dt;const k=MV.jt/MV.jl;if(k>=1){MV.jt=null;h.position.y=0}else h.position.y=3.8*k*(1-k)}
 if(MV.w>0)return;const n=MV.q.length,s=MV.q[MV.i%n];MV.i++;tqGo(u,s.id,s.d||0,MVK[C.id]||0xffd070);if(s.jump){MV.jt=0;MV.jl=s.len}MV.w=(s.len||s.d||TQ[s.id].d)+(MV.i%n?0:.85);
 const nm=$('#mvn');if(nm&&s.n){nm.textContent=s.n;$('#mvd').textContent=s.t}for(const b of $$('#invb .mvc'))b.classList.toggle('now',b===s.b)}
function movesTab(el){const u=P.h&&P.h.userData||{},mel=C.ba==='melee',rows=TQS[C.id]||TQS.mage,tch=isTouch(),
  one=(id,n)=>({id,n,t:`Урон ${mvPct(TQ[id])}% за ${mvSec(TQ[id].d)}, бьёт ${mvHow(TQ[id])}`}),
  ser=rows.map((r,ri)=>r.map((x,j)=>{const id=tqAt(C.id,ri*r.length+j,u);return one(id,mel?MVN[id]||TQ[id].n:MVR[C.id][j])})),spec=mvSpec(),
  sp=spec.map(([k,n,,,t])=>{const say={n,t};if(k!=='air')return[Object.assign({id:mel?k:ser[0][2].id},say)];return mel?[Object.assign({id:'airUp',d:.18,len:.44,jump:1},say),Object.assign({id:'airDn'},say)]:[Object.assign({id:C.id==='hunter'?'bowA':'stA',len:.55,jump:1},say)]}),
  ab=C.sk.map((s,i)=>{const K=SKTM[C.id][i],calm=s[3]==='heal'||s[3]==='tree'||typeof s[4]!=='number'||i===2&&(C.id==='mage'||C.id==='hunter');return[{id:K[0],d:K[1],n:s[0],t:`${s[1]}. ${calm?'':`Урон ${Math.round(s[4]/.75*100)}%. `}Перезарядка ${mvSec(s[2])}, мана ${skCost(s)}`}]});
 el.innerHTML=`<div class="mvw"><div class="mvp"><div id="hprev"></div><div class="mvcap"><b id="mvn"></b><span id="mvd"></span></div></div><div class="mvl">
 <h3>Серия ударов</h3><p class="sm dim">Держите ${tch?'кнопку атаки':'левую кнопку мыши'}: удары идут по порядку, последний самый сильный.${ser.length>1?' Две серии чередуются.':''}</p>
 ${ser.map((r,ri)=>`<div class="mvs"><button class="mvc all" data-m="s${ri}" aria-label="Показать всю серию">▶</button>${r.map((s,j)=>`<button class="mvc" data-m="c${ri}.${j}"><i>${j+1}</i>${s.n}</button>`).join('')}</div>`).join('')}
 <h3>Особые приёмы</h3><div class="mvg">${spec.map((a,i)=>`<button class="mvr" data-m="p${i}"><span class="ic" style="--c:#6a4a2a">${svg(a[5])}</span><b>${a[1]}</b><em>${tch?a[3]:a[2]}</em><span>${a[4]}</span></button>`).join('')}</div>
 <h3>Способности</h3><div class="mvg">${C.sk.map((s,i)=>`<button class="mvr" data-m="a${i}"><span class="ic sk2">${skIcon(C.id,i,s)}</span><b>${s[0]}</b><em>${tch?`Перезарядка ${mvSec(s[2])}`:`Клавиша ${i+1}, перезарядка ${mvSec(s[2])}`}</em><span>${s[1]}</span></button>`).join('')}</div></div></div>`;
 ser.forEach((r,ri)=>r.forEach((s,j)=>{s.b=el.querySelector(`[data-m="c${ri}.${j}"]`)}));
 const play=b=>{const k=b.dataset.m,i=+k.slice(1).split('.')[0],q=k[0]==='s'?ser[i]:k[0]==='c'?[ser[i][+k.split('.')[1]]]:k[0]==='p'?sp[i]:ab[i];if(PV.h)PV.h.position.y=0;MV={q,i:0,w:.05,jt:null,key:k};el.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b))};
 el.querySelectorAll('[data-m]').forEach(b=>{b.onclick=()=>play(b)});prevOpen($('#hprev'));play(MV.key&&el.querySelector(`[data-m="${MV.key}"]`)||el.querySelector('[data-m="s0"]'))}
