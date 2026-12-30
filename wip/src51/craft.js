// ===== Чары, руны и эликсиры: то, что делают чародей, писец и алхимик =====
// Чары: одни на вещь. e: прибавки в том же виде, что у талантов, их складывает tal()
const ENC={fire:{s:'weapon',n:'Чары пламени',d:'+8% урона',c:0xff7a3a},wind:{s:'feet',n:'Чары ветра',d:'+8% к скорости',c:0x9ad8ff},ward:{s:'chest',n:'Чары стойкости',d:'−8% входящего урона',c:0x9aff9a},
 mind:{s:'head',n:'Чары ясности',d:'+20% восстановления маны',c:0x7ab8ff,e:{mpr:20}},guard:{s:'off',n:'Чары оберега',d:'−5% входящего урона',c:0xffd25a,e:{dr:5}},aim:{s:'hands',n:'Чары меткости',d:'+4% шанс крита',c:0xffe07a,e:{crit:4}},
 vigor:{s:'legs',n:'Чары крепости',d:'+8% здоровья',c:0xff9a7a,e:{hpp:8}},feather:{s:'back',n:'Чары лёгкости',d:'рывок на 0,2 с чаще',c:0xe8f0ff,e:{dcd:.2}},luck:{s:'ring',n:'Чары удачи',d:'+15% добычи и золота',c:0x8aff6a,e:{luck:15}},
 vamp:{s:'weapon',n:'Чары жизни',d:'3% урона лечит героя',c:0xff5a7a,e:{leech:3}},edge:{s:'weapon',n:'Чары ярости',d:'+6% урона и +4% шанс крита',c:0xffb04a,e:{dmgp:6,crit:4}}};
const encTxt=it=>{const E=it&&it.ench&&ENC[it.ench];return E?`<div class="sm" style="margin:-4px 0 8px;color:${hx(E.c)}">${E.n}: ${E.d}</div>`:''};
// Руны короткие и сильные, эликсиры действуют 10 минут похода. r: руна, t: секунды, e: прибавки, fx: действует сразу, s: подпись кнопки
const ELT=600,RCD=12;
const BST={rune:{r:1,t:60,m:1.25,n:'Руна силы',s:'Сила',d:'+25% урона на 60 секунд',c:0xff9a4a},runeD:{r:1,t:45,e:{dr:25},n:'Руна щита',s:'Щит',d:'−25% входящего урона на 45 секунд',c:0x5a9aff},
 runeS:{r:1,t:45,e:{spdp:25},n:'Руна ветра',s:'Ветер',d:'+25% к скорости на 45 секунд',c:0x8ae8ff},runeH:{r:1,t:12,n:'Руна жизни',s:'Жизнь',d:'лечит 4% здоровья в секунду, 12 секунд',c:0x6ae07a},
 runeF:{r:1,t:0,fx:'frost',n:'Руна стужи',s:'Стужа',d:'замораживает врагов рядом на 3 секунды, боссов не берёт',c:0xa8e8ff},runeT:{r:1,t:0,fx:'storm',n:'Руна грома',s:'Гром',d:'молнии бьют шесть ближних врагов',c:0xffe070},
 mapsc:{r:1,t:0,fx:'map',n:'Карта этажа',s:'Карта',d:'открывает на карте весь этаж: спуск, руду и врагов',c:0xd8b070},
 elP:{t:ELT,e:{dmgp:12},n:'Эликсир силы',s:'Сила',d:'+12% урона',c:0xff6a3a},elD:{t:ELT,e:{dr:10},n:'Эликсир камня',s:'Камень',d:'−10% входящего урона',c:0xa8a29a},elM:{t:ELT,e:{mpr:40},n:'Эликсир ясности',s:'Мана',d:'+40% восстановления маны',c:0x5a8aff},
 elH:{t:ELT,e:{hpp:15},n:'Эликсир жизни',s:'Жизнь',d:'+15% здоровья',c:0xff5a7a},elS:{t:ELT,e:{spdp:8,dcd:.2},n:'Эликсир ветра',s:'Ветер',d:'+8% к скорости, рывок на 0,2 с чаще',c:0x8affd8},elL:{t:ELT,e:{luck:30},n:'Эликсир удачи',s:'Удача',d:'+30% добычи и золота',c:0xffd24a},
 elT:{t:ELT,e:{dmgp:15,hpp:10},n:'Эликсир титана',s:'Титан',d:'+15% урона и +10% здоровья',c:0xb46aff}};
const RNS=['rune','runeD','runeS','runeH','runeF','runeT','mapsc'],ELS=['elP','elD','elM','elH','elS','elL','elT'];
for(const k in BST)if(RES[k])RES[k][1]=BST[k].c;
const encV=k=>{let v=0;if(S&&S.eq)for(const q in S.eq){const i=S.eq[q],E=i&&i.ench&&ENC[i.ench];if(E&&E.e&&E.e[k])v+=E.e[k]}return v};
const bstV=k=>{if(typeof cur==='undefined'||typeof P==='undefined'||cur!==views.dungeon)return 0;let v=0;for(const a of[P.rune,P.elx])if(a&&a.t>0){const b=BST[a.k||'rune'];if(b&&b.e&&b.e[k])v+=b.e[k]}return v};
// дробная прибавка к добыче: 1,3 это одна штука и ещё одна с шансом 30%
const rollN=x=>Math.floor(x)+(Math.random()<x-Math.floor(x)?1:0),luckM=()=>1+tal('luck')/100;
// что стоит в быстром слоте: выбранное, а когда оно кончилось, следующее по списку
const qkB=r=>{const L=r?RNS:ELS,q=S[r?'qr':'qe'];return q&&L.includes(q)&&(S.store[q]||0)>0?q:L.find(k=>(S.store[k]||0)>0)||null};
const mmss=t=>t>=60?`${Math.ceil(t/60)} мин`:`${Math.ceil(t)} с`;
function useBoost(k){if(!S)return;const b=BST[k];if(!b||!((S.store[k]||0)>0)){toast(b&&!b.r?'Эликсиров нет: их варят в котле алхимика':'Рун нет: их пишут у пюпитра писца');return}
 if(cur!==views.dungeon||P.dead||P.step){toast(`${b.n}: ${b.d}. Действует только в подземелье`);return}
 const a=b.r?P.rune:P.elx;if(b.t&&a&&a.t>(b.r?0:30)&&(a.k||'rune')===k){toast(`${b.n} ещё действует: ${mmss(a.t)}`);return}
 if(b.r&&(P.rcd||0)>0){toast(`Следующая руна через ${Math.ceil(P.rcd)} с`);return}
 S.store[k]--;if(b.r)P.rcd=RCD;if(b.t){if(b.r)P.rune={k,t:b.t,m:b.m||1};else P.elx={k,t:b.t}}cur.boost(k);S.st=S.st||{};const c=b.r?'runes':'elix';S.st[c]=(S.st[c]||0)+1;toast(`${b.n}: ${b.d}${b.r?'':' на 10 минут похода'}`);
 if(cur.onInv)cur.onInv();if(cur.food)cur.food();CTXT=0;try{achCheck()}catch(e){}save()}
function useRune(){const k=qkB(1);useBoost(k||'rune')}
function useElx(){const k=qkB(0);useBoost(k||'elP')}
// действие рун и эликсиров идёт только в подземелье и пока игра не на паузе
function boostTick(dt){if(P.rcd>0)P.rcd-=dt;for(const s of['rune','elx']){const a=P[s];if(!a)continue;const k=a.k||'rune';if(a.t>0){a.t-=dt;if(k==='runeH'&&!P.dead)P.hp=Math.min(P.max,P.hp+P.max*.04*dt)}if(a.t<=0){P[s]=null;toast(`${BST[k].n}: действие закончилось`);if(cur.onInv)cur.onInv();if(cur.food)cur.food();CTXT=0}}}
// список рун и эликсиров: применить или поставить в быстрый слот
function openBoost(){if(!S)return;const inD=cur===views.dungeon&&!P.dead,row=k=>{const b=BST[k],n=S.store[k]||0,on=qkB(b.r)===k;return `<div class="fdr"><span class="fdi" style="--c:${hx(b.c)}">${resPix(k)}<b>${n}</b></span><div><b>${b.n}</b><br><span class="sm dim">${b.d}</span></div><button class="btn" data-bu="${k}" ${inD?'':'disabled'}>${b.r?'Применить':'Выпить'}</button><button class="btn ${on?'':'ghost'}" data-bs="${k}">${on?'В слоте':'В слот'}</button></div>`};
 const R=RNS.filter(k=>(S.store[k]||0)>0),E=ELS.filter(k=>(S.store[k]||0)>0);if(!R.length&&!E.length){toast('Рун и эликсиров нет. Руны пишут у пюпитра писца, эликсиры варят в котле алхимика');return}
 modal('Руны и эликсиры',`${R.length?`<h4 class="bsh">Руны${isTouch()?'':' <kbd>Y</kbd>'}</h4>${R.map(row).join('')}`:''}${E.length?`<h4 class="bsh">Эликсиры${isTouch()?'':' <kbd>V</kbd>'}</h4>${E.map(row).join('')}`:''}<p class="sm dim">Одновременно действуют одна руна и один эликсир. Между рунами ${RCD} секунд. ${inD?'':'Применить их можно только в подземелье, кнопка появится на панели.'}</p>`,[['Закрыть',null,'ghost']]);
 $$('#modal [data-bu]').forEach(b=>b.onclick=()=>{closeModal();useBoost(b.dataset.bu)});$$('#modal [data-bs]').forEach(b=>b.onclick=()=>{const k=b.dataset.bs;S[BST[k].r?'qr':'qe']=k;sfx('click');CTXT=0;save();openBoost()})}
// ===== Рецепты: алхимия, начертание, чары, ювелир, лекарь и переделка сырья =====
const ALC_R=[{id:'a_big',n:'Крепкое зелье',lv:3,need:{gel:3,venom:1,ess:1},out:'potion',yld:2,px:['potion',0xe04a9a],d:'Два зелья лечения за одну варку.'},{id:'a_pot',n:'Котёл зелий',lv:6,need:{gel:4,cinder:2,frost:2},out:'potion',yld:4,px:['potion',0xf06aa0],d:'Четыре зелья лечения за одну варку.'},
 ...[['elP',2,{venom:2,bone:2}],['elD',3,{bone:3,gel:2}],['elM',4,{ess:2,spore:2}],['elH',5,{gel:3,wing:2,ess:1}],['elS',7,{wing:3,frost:1,ess:1}],['elL',9,{venom:3,ess:3,cinder:1}],['elT',12,{core:1,cinder:3,frost:3}]].map(([k,lv,need])=>({id:'a_'+k,n:BST[k].n,lv,need,out:k,yld:1,px:['elix',BST[k].c],d:`Действует 10 минут похода: ${BST[k].d}. Пьётся в подземелье клавишей V или кнопкой «${BST[k].s}».`}))].map(r=>Object.assign(r,{pr:'alch'}));
const INSC_R=[{pr:'insc',id:'s_ret',n:'Свиток возврата',lv:1,need:{mint:2,ess:1},out:'scroll',d:`В подземелье клавиша R или кнопка «Свиток». Герой читает 8 секунд, и все, кто стоит в круге, возвращаются домой с добычей.`,px:['scroll']},
 ...[['rune',2,{ess:2,cinder:1}],['runeD',3,{bone:2,ess:1}],['runeS',4,{wing:2,ess:1}],['mapsc',5,{hide:2,spore:1,ess:1}],['runeH',6,{mint:2,spore:2,ess:1}],['runeF',8,{frost:2,ess:2}],['runeT',10,{cinder:2,mithril:1,ess:2}]].map(([k,lv,need])=>({pr:'insc',id:'s_'+k,n:BST[k].n,lv,need,out:k,px:[k==='mapsc'?'fmap':'runx',BST[k].c],d:`${BST[k].d[0].toUpperCase()+BST[k].d.slice(1)}. В подземелье клавиша Y или кнопка «${BST[k].s}».`}))];
const ENCQ=[['fire',2,{ess:2,cinder:1}],['wind',2,{ess:2,mint:2}],['ward',3,{ess:2,mithril:1}],['guard',4,{ess:2,bone:4}],['mind',4,{ess:3,spore:2}],['aim',5,{ess:3,venom:2}],['vigor',6,{ess:3,hide:5}],['feather',7,{ess:3,wing:4}],['vamp',8,{ess:4,venom:4,cinder:2}],['luck',9,{ess:4,frost:2,mithril:2}],['edge',12,{ess:6,cinder:4,core:1}]];
const ENCS={weapon:'на оружие',feet:'на сапоги',chest:'на нагрудник',off:'на левую руку',head:'на шлем',hands:'на перчатки',legs:'на поножи',back:'на плащ',ring:'на кольцо'};
const ENCH_R=ENCQ.map(([k,lv,need])=>({pr:'ench',id:'e_'+k,n:`${ENC[k].n} ${ENCS[ENC[k].s]}`,lv,need,slot:ENC[k].s,ench:k,d:`${ENC[k].d[0].toUpperCase()+ENC[k].d.slice(1)}, пока эта вещь надета. На одной вещи держатся одни чары, новые заменяют старые.`,pic:['blob',ENC[k].c]}));
// Ювелирное дело (дополнительная профессия, работает у стола чар): кольца из металла и камней, без лимита основных профессий
const JEW_R=[['j_cu','Медное кольцо',1,{copper:3},3,1],['j_fe','Железное кольцо',2,{iron:3,copper:1},6,2],['j_mi','Мифриловое кольцо',4,{mithril:2,ess:1},10,3],['j_fr','Кольцо из ледяного кварца',6,{frost:2,mithril:1,ess:2},13,3],['j_ci','Кольцо углей',8,{cinder:3,iron:2,ess:2},17,4],
 ['j_st','Звёздное кольцо',10,{star:2,ess:3},26,3],['j_ru','Кольцо рун',12,{star:3,frost:2,ess:5},36,3],['j_co','Кольцо стража',14,{star:3,mithril:4,core:1},48,4],['j_de','Кольцо глубин',17,{star:5,cinder:5,core:2},64,4],['j_sk','Кольцо небес',20,{star:8,ess:10,core:3},88,4]].map(([id,n,lv,need,l,r])=>({pr:'jew',id,n,lv,need,gear:['ring',l,r],d:`Кольцо уровня ${l} для любого класса: крит и здоровье.`}));
// Лекарское дело (дополнительная профессия, работает у котла алхимика): мази и отвары, выход сразу в запасы
const LECH_R=[{pr:'lech',id:'l_salve',n:'Мазь от ран',lv:1,need:{mint:2,gel:1},out:'potion',yld:1,px:['potion',0x9fe0b0],d:'Мазь из мяты и слизи: одно зелье лечения.'},
 {pr:'lech',id:'l_brew',n:'Травяной отвар',lv:2,need:{mint:2,spore:2},out:'potion',yld:2,px:['potion',0x9fe0b0],d:'Отвар из мяты и светящихся спор: два зелья лечения.'},
 {pr:'lech',id:'l_fire',n:'Настой огнекорня',lv:3,need:{fire:2,frost:1},out:'potion',yld:2,px:['potion',0x9fe0b0],d:'Тёплый настой: два зелья лечения.'},
 {pr:'lech',id:'l_bind',n:'Бинты с мазью',lv:5,need:{wool:2,mint:2,ess:1},out:'potion',yld:3,px:['potion',0x9fe0b0],d:'Бинты с целебной мазью: три зелья лечения.'},
 {pr:'lech',id:'l_kit',n:'Набор лекаря',lv:7,need:{wool:2,mint:4,fire:2,ess:3},out:'kit',yld:1,px:['kit'],d:'Павший герой один раз за поход встаёт сам с 40% здоровья. Набор тратится, держите его в запасах.'},
 {pr:'lech',id:'l_big',n:'Лазарет в дорогу',lv:9,need:{mint:5,spore:3,fire:2,wool:2},out:'potion',yld:6,px:['potion',0x7af0a0],d:'Шесть зелий лечения на долгий поход.'}];
// Сборщики переделывают простое сырьё в редкое у тех же станков
const GAT_R=[['mine','m_fe','Выплавка железа',1,{copper:3},'iron',1],['mine','m_mi','Выплавка мифрила',4,{iron:4,cinder:1},'mithril',1],['mine','m_fr','Огранка кварца',6,{mithril:1,iron:3},'frost',2],['mine','m_st','Звёздный сплав',10,{mithril:4,ess:2},'star',1],
 ['herb','h_fi','Сушёный огнекорень',1,{mint:3},'fire',1],['herb','h_sp','Вытяжка спор',3,{mint:2,gel:1},'spore',2],['herb','h_es','Травяная эссенция',6,{fire:2,spore:1},'ess',1],['herb','h_ci','Угли огнекорня',8,{fire:3},'cinder',2],
 ['skinp','k_wi','Выделка крыльев',1,{hide:3},'wing',1],['skinp','k_ve','Вытяжка яда',3,{wing:2,gel:1},'venom',2],['skinp','k_es','Костяная эссенция',5,{bone:4},'ess',1],['skinp','k_hi','Дублёная шкура',7,{hide:2,bone:2,venom:1},'hide',5]].map(([pr,id,n,lv,need,out,yld])=>({pr,id,n,lv,need,out,yld,xp:8,res:out,d:`Переделка сырья: выйдет ${yld} шт. «${RES[out][0]}».`}));
const rXP=r=>r.xp||18+2*r.lv;
// жилы и травы: каждый уровень сбора даёт +2% добычи, до +60%
const gathM=k=>1+Math.min(.6,.02*(skLv(k)-1));
