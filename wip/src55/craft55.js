// ===== Смешанный крафт: заготовку одного мастера берёт в дело другой, а из двух готовых вещей выходит одна сильнее =====
// mx: рецепт смешанный. Ключ с ~ означает готовое блюдо из сумки
const MIXT='Смешанные',mixR=(pr,id,n,lv,need,out,yld,d,px)=>({pr,id,n,lv,need,out,yld,mx:1,tn:MIXT,d,px}),mixZ=(pr,k,lv,need,d)=>({pr,id:'z_'+k,n:RES[k][0],lv,need,out:k,yld:1,mz:1,tn:MIXT,d,res:k});
const boostD=k=>`${BST[k].d[0].toUpperCase()+BST[k].d.slice(1)}. `,elD=k=>`${boostD(k)}Два эликсира в одном флаконе, действует 10 минут похода. Клавиша V или кнопка «${BST[k].s}».`,rnD=k=>`${boostD(k)}Две руны на одном камне. Клавиша Y или кнопка «${BST[k].s}».`;
const MIX_R=[
 // заготовки: по одной у каждого мастера
 mixZ('mine','bar',2,{iron:2,copper:2},'Металл без примесей. Из слитков куют пластины и оправы.'),
 mixZ('herb','extr',2,{mint:2,spore:1},'Сок трав, уваренный до густоты. Основа масел, чернил и чародейской пыли.'),
 mixZ('skinp','thrd',2,{hide:1,bone:2},'Крепче любой верёвки. Ею сшивают ремни и лучшую броню.'),
 mixZ('cook','broth',2,{meat:1,carrot:1,mint:1},'Основа праздничных обедов. А ещё его любят грядки.'),
 mixZ('lech','band',2,{wool:1,mint:1},'Мягкая ткань с мятой. Нужна для сильных лекарств.'),
 mixZ('alch','oil',3,{extr:1,gel:2},'Держит вместе то, что не хочет смешиваться: эликсиры, сплавы, кожу.'),
 mixZ('smith','plate',3,{bar:2,cinder:1},'Два слитка, один жар. Без пластин не выковать броню выше 88 уровня.'),
 mixZ('skin','strap',3,{thrd:1,hide:2},'Двойной шов по краю. Держит латы, плащи и ножны.'),
 mixZ('ench','dust',3,{ess:3,extr:1},'Эссенция, растёртая с вытяжкой. С ней чары ложатся вдвое сильнее.'),
 mixZ('insc','ink',3,{extr:1,venom:1},'Чернила, которые не боятся магии. Ими пишут двойные руны.'),
 mixZ('jew','gem',3,{bar:1,frost:1,cinder:1},'Холод и жар в одной оправе. Идёт в кольца, оружие и великие чары.'),
 // алхимик и лекарь: сильное из двух простых
 mixR('alch','x_potB','Большое зелье лечения',4,{potion:2,extr:1},'potB',1,'Два обычных зелья в одном флаконе: сразу возвращает 70% здоровья. Пьётся на Q.'),
 mixR('alch','x_elW',BST.elW.n,8,{elP:1,elH:1,oil:1},'elW',1,elD('elW')),
 mixR('alch','x_potG','Великое зелье лечения',9,{potB:2,oil:1,band:1},'potG',1,'Из двух больших: полностью лечит и возвращает половину маны. Пьётся на Q.'),
 mixR('alch','x_elG',BST.elG.n,9,{elD:1,elH:1,oil:1},'elG',1,elD('elG')),
 mixR('alch','x_elA',BST.elA.n,10,{elP:1,elM:1,oil:1},'elA',1,elD('elA')),
 mixR('alch','x_elF',BST.elF.n,11,{elS:1,elL:1,oil:1},'elF',1,elD('elF')),
 mixR('alch','x_elX',BST.elX.n,16,{elW:1,elG:1,gem:1,core:1},'elX',1,elD('elX')),
 mixR('lech','x_potL','Большое зелье на бинтах',4,{potion:2,band:1},'potB',1,'Лекарь обходится без вытяжки: два обычных зелья и чистый бинт. Возвращает 70% здоровья.'),
 mixR('lech','x_potH','Живая вода',10,{potB:2,extr:2,ess:1},'potG',1,'Великое зелье по рецепту целителей: всё здоровье и половина маны.'),
 mixR('lech','x_kitB','Сумка полевого лекаря',11,{kit:1,potB:2,band:3},'kitB',1,'Павший герой встаёт сам с 80% здоровья. Работает раз за поход и не мешает обычному набору: с двумя сумками смерть отступит дважды.'),
 // писец: две руны на одном камне
 mixR('insc','x_scrF','Быстрый свиток возврата',5,{scroll:1,runeS:1,ink:1},'scrF',1,'Читается вдвое быстрее обычного, за 4 секунды. Когда враги рядом, клавиша R берёт его первым.'),
 mixR('insc','x_runeB',BST.runeB.n,7,{rune:1,runeS:1,ink:1},'runeB',1,rnD('runeB')),
 mixR('insc','x_runeG',BST.runeG.n,9,{runeD:1,runeH:1,ink:1},'runeG',1,rnD('runeG')),
 mixR('insc','x_runeW',BST.runeW.n,12,{runeF:1,runeT:1,ink:1},'runeW',1,rnD('runeW')),
 // сборщики: редкое сырьё через чужие заготовки
 mixR('mine','x_mi','Сплав гномов',5,{bar:2,oil:1},'mithril',3,'Масло вытягивает из слитков мифрил: выйдет 3 шт.'),
 mixR('mine','x_st','Звёздная плавка',8,{bar:2,gem:1,ess:1},'star',2,'Камень отдаёт свет металлу: выйдет 2 шт. звёздной руды.'),
 mixR('mine','x_co','Сердце руды',14,{star:5,plate:1,dust:2},'core',1,'Осколок стража, выращенный в горне. Не нужно ждать босса.'),
 mixR('herb','x_seed','Отборные семена',4,{extr:1,broth:1},'seed_pumpkin',3,'Семена, замоченные в бульоне: выйдет 3 шт. тыквенных.'),
 mixR('herb','x_ess','Роса эссенции',5,{extr:2,dust:1},'ess',5,'Пыль растворяется в вытяжке: выйдет 5 шт. эссенции искры.'),
 mixR('herb','x_fire','Масло огнекорня',6,{extr:1,oil:1},'fire',5,'Травы разгораются в масле: выйдет 5 шт. огнекорня.'),
 {pr:'herb',id:'x_fert',n:'Чудо-удобрение',lv:7,need:{extr:2,broth:1,bone:4},mx:1,tn:MIXT,res:'extr',fert:1,d:'Всё, что посажено на ваших грядках, созреет сразу.'},
 mixR('skinp','x_hide','Кожа мастера',4,{thrd:2,oil:1},'hide',10,'Обрезки, сшитые и промасленные: выйдет 10 шт. шкур.'),
 mixR('skinp','x_wing','Крылья бури',6,{thrd:2,dust:1},'wing',7,'Пыль натягивает перепонку на жилы: выйдет 7 шт. кожистых крыльев.'),
 mixR('skinp','x_core','Сердце зверя',14,{thrd:4,potB:1,star:3},'core',1,'Осколок стража, выращенный из жил и звёздной руды.'),
 // ювелир: кольца с камнями
 ...[['r_a','Кольцо мастера',9,{bar:2,gem:2,dust:1},22],['r_b','Кольцо двух камней',15,{bar:3,gem:3,dust:2,rune:1},42],['r_c','Кольцо грозы',23,{bar:3,gem:3,dust:2,star:6,core:3},100],['r_d','Кольцо дракона',27,{bar:3,gem:4,dust:2,star:8,core:4},115],['r_e','Кольцо солнца',31,{bar:4,gem:5,dust:3,star:10,core:5},130],['r_f','Кольцо вечности',35,{bar:5,gem:6,dust:4,star:12,core:6},145]]
  .map(([id,n,lv,need,l])=>({pr:'jew',id:'x_'+id,n,lv,need,gear:['ring',l,4],mx:1,tn:MIXT,d:`Легендарное кольцо уровня ${l} для любого класса: крит и здоровье.`})),
 // повар: обед из двух блюд даёт сразу два эффекта
 ...[['Обед воителя',3,{'~Жареное мясо':1,'~Хлеб с травами':1,broth:1},'atk',1.2,'def',.88,100],['Охотничий ужин',4,{'~Мятный шашлык':1,'~Морковный морс':1,broth:1},'regen',4,'spd',1.15,90],['Сладкий стол',5,{'~Ягодный пирог':1,'~Яблочный пирог':1,extr:1},'spd',1.22,'def',.86,90],
  ['Рагу рудокопа',6,{'~Тушёная говядина':1,'~Картофельное пюре':1,broth:1},'atk',1.24,'regen',4,100],['Похлёбка шамана',7,{'~Грибной отвар':1,'~Тыквенная похлёбка':1,extr:1},'def',.82,'atk',1.2,90],['Королевский пир',9,{'~Мясной пирог с травами':1,'~Сырная похлёбка':1,'~Ягодный компот':1,broth:2},'atk',1.32,'regen',6,100]]
  .map(([n,lv,need,eff,val,e2,v2,hun],i)=>{const m={eff,val,e2,v2,hun};return{pr:'cook',id:'x_f'+i,n,lv,need,mkd:m,mx:1,tn:MIXT,dish:n,d:`Два эффекта на весь поход: ${foodTxt(m)}. Собирается из готовых блюд, сытость +${hun}.`}})];
ALC_R.forEach(r=>r.tn=r.out==='potion'?'Зелья':'Эликсиры');INSC_R.forEach(r=>r.tn='Руны и свитки');ENCH_R.forEach(r=>r.tn=ENC[r.ench].g?MIXT:'Чары');ENCH_R.forEach(r=>{if(ENC[r.ench].g)r.mx=1});JEW_R.forEach(r=>r.tn='Кольца');LECH_R.forEach(r=>r.tn='Лекарства');GAT_R.forEach(r=>r.tn='Переделка');

// куда идёт заготовка: подпись в лавке, в сумке и в рецепте
const MIXD={bar:'заготовка для пластин, камней, колец и сплавов',extr:'заготовка для масла, чернил, пыли и больших зелий',thrd:'заготовка для ремней, лучшей кожи и великих чар',broth:'заготовка для обедов из двух блюд и удобрения',band:'заготовка для больших зелий и сумки лекаря',oil:'заготовка для двойных эликсиров и сплавов',plate:'заготовка для латной брони и оружия выше 88 уровня',strap:'заготовка для кожаной брони и оружия выше 88 уровня',dust:'заготовка для великих чар и колец',ink:'заготовка для двойных рун и быстрого свитка',gem:'заготовка для колец, великих чар и лучшего оружия'};

// ---- из чего и сколько: запасы или готовые блюда ----
const dishN=n=>(S.dishes||[]).reduce((a,d)=>a+(d.n===n?1:0),0),nHave=k=>k[0]==='~'?dishN(k.slice(1)):(S.store[k]||0),nName=k=>k[0]==='~'?k.slice(1):rname(k),nPix=k=>k[0]==='~'?dishIc(k.slice(1)):resPix(k);
// в рецепт уходит самое слабое из таких блюд
function dishTake(n,c){const D=S.dishes||[];while(c-->0){let b=-1;D.forEach((d,i)=>{if(d.n===n&&(b<0||fPow(d)<fPow(D[b])))b=i});if(b<0)break;D.splice(b,1)}qfFill()}
function payR(r){for(const k in r.need)if(k[0]==='~')dishTake(k.slice(1),r.need[k]);else S.store[k]-=r.need[k];if(r.mx||r.mz){S.st=S.st||{};S.st.mix=(S.st.mix||0)+1}}
// Вещь своей работы нельзя продать дороже материалов, а разбор возвращает половину: иначе золото печаталось бы из товара лавок
const needVal=r=>Object.entries(r.need).reduce((a,[k,n])=>a+(k[0]==='~'?8:PR(k))*n,0),sellVal=it=>{const v=Math.round(itemVal(it)/4);return it.mv>0?Math.min(v,it.mv):v};
function craftIt(r,rr){const it=makeItem(r.gear[0],r.gear[1],rr,C.id,r.gear[3]);it.mv=Math.max(1,Math.round(needVal(r)*.9));(S.inv.length<BAGN?S.inv:S.stash).push(it);return it}
function fertGo(r){if(canMake(r)<1){toast('Не хватает материалов');return}const L=[];(S.beds||[]).forEach((t,i)=>{if(t>=0&&t<1)L.push(i)});if(!L.length){toast('На грядках ничего не растёт. Сначала посадите семена');return}
 payR(r);for(const i of L)S.beds[i]=1;const x=addXP('herb',rXP(r));try{achCheck()}catch(e){}closeCraft();sfx('grow');if(cur===views.home)cur.fert(L);toast(`Созрело на грядках: ${L.length} · опыт +${x}`);save();if(window.renderStoreG)renderStoreG()}

// ---- где взять то, чего не хватает ----
const SHR={},SRCF={egg:'несут куры во дворе',milk:'дают коровы во дворе',wool:'дают овцы во дворе',apple:'растёт на яблонях дома',meat:'с диких зверей и в лавке мясника',core:'падает с боссов и с разбора легендарных вещей',star:'в жилах глубже 20 этажа',cinder:'с огненных врагов'};
function srcT(k){const O=[],nm=L=>L.length>3?L.slice(0,3).join(', ')+' и другие':L.join(', ');
 if(k[0]==='~'){const n=k.slice(1),kt=KETTLE.some(r=>r.n===n);return`${n}: ${kt?'варится в котле над костром':'готовится на костре'}`+(FOOD.some(r=>r.n===n&&!r.easy)&&!kt?' или покупается в таверне':'')}
 const P0=[...new Set([...ALC_R,...INSC_R,...LECH_R,...MIX_R].filter(r=>r.out===k&&(r.mz||!RES[k]||!['mine','herb','skin'].includes(RES[k][2]))).map(r=>PRN[r.pr].toLowerCase()))];if(P0.length)O.push((P0.length>1?'делают ':'делает ')+P0.join(' и '));
 if(k==='potion')O[0]='делают алхимия и лекарское дело';
 if(SRCF[k])O.push(SRCF[k]);else{const b=BIO.filter(b=>b.res.includes(k)).map(b=>b.n);if(b.length)O.push('подземелья: '+nm(b));const m=Object.values(MOB).filter(m=>(m.loot||[]).includes(k)).map(m=>m.n.toLowerCase());if(m.length)O.push('с врагов: '+nm(m));if(PLANTS[k]&&!b.length)O.push('растёт на грядках')}
 const s=SHR[k];if(s)O.push(`продаёт ${s[0]} за ${s[1]} з.`);return`${nName(k)}: ${O.join(' · ')||'добывается в подземельях'}`}

// ---- три зелья лечения на клавише Q ----
// Если игрок не выбрал одно сам, пьётся подходящее: малое при лёгкой ране, великое при тяжёлой
const HLZ={potion:{h:.4,c:0xff7a9a,b:'#8a2a4a',s:'+40% здоровья'},potB:{h:.7,c:0xff4a6a,b:'#a02a3a',s:'+70% здоровья'},potG:{h:1,m:.5,c:0xffc84a,b:'#8a6a1a',s:'всё здоровье и половина маны'}},HLK=Object.keys(HLZ);
const potN=()=>S?HLK.reduce((a,k)=>a+(S.store[k]||0),0):0;
const potK=()=>{if(!S)return null;const L=HLK.filter(k=>(S.store[k]||0)>0);if(S.qp&&L.includes(S.qp))return S.qp;const m=P.max?1-P.hp/P.max:0;return L.find(k=>HLZ[k].h>=m-.03)||L[L.length-1]||null};
// какой свиток взять: быстрый, когда враг уже рядом, иначе обычный
const scrN=()=>(S.store.scroll||0)+(S.store.scrF||0),scrK=()=>{const a=S.store.scroll>0,b=S.store.scrF>0;if(!a||!b)return b?'scrF':a?'scroll':null;const I=cur&&cur.mapInfo&&cur.mapInfo();return I&&(I.boss&&!I.boss.dead&&I.boss.agg||(I.foes||[]).some(e=>e.hp>0&&e.st==='chase'))?'scrF':'scroll'};
