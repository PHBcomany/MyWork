// Блюда из костра, котла и таверны лежат в сумке (S.dishes). Одно из них стоит в быстром слоте (S.qf) и съедается по H: в подземелье эффект работает весь поход
const DISH_MAX=40,EFC={atk:0xc8503a,def:0x4a74c0,spd:0x3a9a62,regen:0xc04a84},EFN={atk:'Сила',def:'Защита',spd:'Скорость',regen:'Лечение'};
const dKey=d=>d.n+'|'+(d.q||''),dHun=d=>Math.round((d.hun||40)*(1+tal('foodp')/100)),rHun=k=>Math.round(FOODV[k]*(1+tal('foodp')/100));
const qfD=()=>S&&S.qf?(S.dishes||[]).find(d=>dKey(d)===S.qf)||null:null,qfN=()=>(S.dishes||[]).reduce((n,d)=>n+(dKey(d)===S.qf?1:0),0);
// пустой слот занимает следующее блюдо, если игрок не выключил это в настройках
function qfFill(){const D=S.dishes||[];if(S.qf&&D.some(d=>dKey(d)===S.qf))return;S.qf=D.length&&SET.autofood!==false?dKey(D[0]):null}
function dishAdd(d){S.dishes=S.dishes||[];if(S.dishes.length>=DISH_MAX)return false;S.dishes.push(d);qfFill();return true}
function dishEat(i){const d=(S.dishes||[])[i];if(!d)return;const inRun=cur===views.dungeon&&!P.dead;
 if(inRun&&P.food&&P.food.eff===d.eff&&P.food.val>=d.val&&(S.hunger??100)>=95){toast(`${P.food.n} ещё действует, и вы сыты`);return}
 S.dishes.splice(i,1);qfFill();S.hunger=Math.min(100,(S.hunger??100)+dHun(d));const f={n:d.n,eff:d.eff,val:d.val,ic:'pot'};
 if(inRun){P.food=f;toast(`${d.n}: сытость ${Math.round(S.hunger)}%. ${foodTxt(d)} до конца похода`)}
 else{S.food=f;toast(`${d.n}: сытость ${Math.round(S.hunger)}%. ${foodTxt(d)} в следующем походе`)}
 eatFx(EFC[d.eff]);if(inRun&&cur.food)cur.food();cur&&cur.renderStore&&cur.renderStore();save()}
function eatFx(c){sfx('eat');if(P.h&&cur&&cur.sc){P.h.userData.cs=.32;burst(cur.sc,P.pos.clone().setY((P.gh||0)+1.5),c,10,1.2,2.4,.08,.7,-1)}}
function rawEat(k){if(!(S.store[k]>0))return;if((S.hunger??100)>=96){toast('Вы сыты');return}S.store[k]--;S.hunger=Math.min(100,(S.hunger??100)+rHun(k));toast(`Съедено: ${rname(k).toLowerCase()} · сытость ${Math.round(S.hunger)}%`);eatFx(RES[k][1]);cur&&cur.renderStore&&cur.renderStore();save()}
const dGroups=()=>{const m=new Map();for(const d of S.dishes||[]){const k=dKey(d);if(m.has(k))m.get(k).c++;else m.set(k,{k,d,c:1})}return[...m.values()]};
function openEat(){if(!S)return;const G=dGroups(),raw=Object.keys(FOODV).filter(k=>(S.store[k]||0)>0),h=Math.round(S.hunger??100),inRun=cur===views.dungeon;
 if(!G.length&&!raw.length){toast('Есть нечего. Еду готовят на костре, продают в таверне и выращивают на грядках');return}
 modal('Еда',`<div class="fdh"><i style="width:${h}%"></i><span>Сытость ${h}%</span></div>${G.map(({k,d,c})=>`<div class="fdr"><span class="fdi" style="--c:${hx(EFC[d.eff]||0x7a5a2a)}">${svg('pot')}<b>${c}</b></span><div><b>${esc(d.n)}</b>${d.q?` <span class="dim sm">${esc(d.q)}</span>`:''}<br><span class="sm dim">${foodTxt(d)} · сытость +${dHun(d)}</span></div><button class="btn" data-eat="${esc(k)}">Съесть</button><button class="btn ${S.qf===k?'':'ghost'}" data-slot="${esc(k)}">${S.qf===k?'В слоте':'В слот'}</button></div>`).join('')}
  ${raw.map(k=>`<div class="fdr"><span class="fdi rw">${resPix(k)}<b>${S.store[k]}</b></span><div><b>${rname(k)}</b><br><span class="sm dim">сытость +${rHun(k)}</span></div><button class="btn ghost" data-raw="${k}">Съесть</button></div>`).join('')}
  <p class="sm dim">${G.length?`Блюдо из слота съедается сразу по (H). ${inRun?'Эффект работает до конца похода.':'Эффект сработает в следующем походе.'}`:'Блюда с костра, из котла и из таверны дают ещё и силу на весь поход.'}</p>`,[['Закрыть',null,'ghost']]);
 const again=()=>{if((S.dishes||[]).length||Object.keys(FOODV).some(k=>(S.store[k]||0)>0))openEat();else closeModal()};
 $$('#modal [data-eat]').forEach(b=>b.onclick=()=>{dishEat(S.dishes.findIndex(d=>dKey(d)===b.dataset.eat));again()});$$('#modal [data-raw]').forEach(b=>b.onclick=()=>{rawEat(b.dataset.raw);again()});
 $$('#modal [data-slot]').forEach(b=>b.onclick=()=>{S.qf=S.qf===b.dataset.slot?null:b.dataset.slot;sfx('click');save();updUtil();openEat()})}
// H: в подземелье сразу съедает блюдо из слота, в остальных местах открывает список еды
function eatSnack(){if(!S||paused&&!$('#modal').classList.contains('on'))return;if(cur===views.dungeon&&!P.dead){const d=qfD();if(d){dishEat(S.dishes.indexOf(d));return}
  if(!(S.dishes||[]).length){const k=Object.keys(FOODV).filter(k=>(S.store[k]||0)>0).sort((a,b)=>FOODV[a]-FOODV[b])[0];if(k){rawEat(k);return}}}openEat()}
