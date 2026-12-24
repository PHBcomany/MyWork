// ===== Общий счёт игрока: печати очага, постройки дома и копилка. Одни на всех героев =====
// k: [название, цена, что это даёт, как называется на табличке, профессия]
const HOMEB={
 cook:['Костёр',5,'Мясо и редис готовятся на вертеле. Над костром можно повесить котёл: он сам варит супы и каши.','Костёр','cook'],
 g1:['Огород',5,'Три грядки. Овощи, зерно и ягоды растут даже тогда, когда игра закрыта.','Огород'],
 p1:['Загон',10,'Место для пяти зверей с навесом и кормушкой. Сытые звери дают яйца, молоко и шерсть.','Загон'],
 pet:['Дом питомца',10,'Будка и миска боевого питомца. Накормите его перед походом, и он станет сильнее.','Дом питомца'],
 alch:['Котёл алхимика',10,'Варит зелья лечения из добычи подземелий. Стоит в доме у камина.','Котёл алхимика','alch'],
 smith:['Кузница',15,'Горн и наковальня: оружие, латы и щиты.','Кузница','smith'],
 skin:['Кожевня',15,'Рама и чаны: кожаная броня и плащи.','Кожевня','skin'],
 insc:['Пюпитр писца',15,'Свитки возврата и руны силы.','Пюпитр писца','insc'],
 g2:['Второй огород',15,'Ещё три грядки.','Огород'],
 ench:['Стол чар',20,'Кольца и чары на оружие, нагрудник и сапоги.','Стол чар','ench'],
 g3:['Третий огород',20,'Ещё три грядки.','Огород'],
 p2:['Второй загон',20,'Ещё одно место для зверей со своей кормушкой. Вместе в двух загонах живут десять зверей.','Загон']};
const HOMEK=Object.keys(HOMEB),SEAL0=20,SEAL='<i class="seal"></i>';
const plS=n=>{const a=Math.abs(n)%100,b=a%10;return a>10&&a<20?'печатей':b===1?'печать':b>1&&b<5?'печати':'печатей'};
const own=k=>!!(DB.acc&&DB.acc.own&&DB.acc.own[k]);
// Счёт приводится в порядок при каждой загрузке: из программы, из браузера и из облака.
// Старые игроки ничего не теряют: всё, чем пользуется хоть один герой, уже стоит, а на остальное сразу выдаются печати.
function accNorm(){const old=DB.acc&&typeof DB.acc==='object'?DB.acc:null,num=(v,d)=>Number.isFinite(+v)?Math.max(0,Math.floor(+v)):d;let a=old;
 if(!a||a.v!==1){a={v:1,seals:SEAL0,own:{},gold:0,best:0,bk:[],fs:0};const L=(Array.isArray(DB.chars)?DB.chars:[]).map(c=>c&&c.S).filter(Boolean);
  if(old&&old.homeLv){a.seals=num(old.seals,SEAL0);const q=old.own||{};for(const[x,y]of[['cook','cook'],['alch','alch'],['pet','pet'],['pen1','p1'],['pen2','p2'],['anvil','smith']])if(q[x])a.own[y]=1;for(const k of['skin','ench','insc'])a.own[k]=1;for(let i=0;i<Math.ceil(num(old.plots,0)/3)&&i<3;i++)a.own['g'+(i+1)]=1}
  if(L.length){a.fs=1;for(const s of L){const pf=s.prof||{},xp=s.xp||{};a.best=Math.max(a.best,num(s.best,0));for(const n of s.bossK||[])if(!a.bk.includes(n))a.bk.push(n);
    (s.beds||[]).forEach((t,i)=>{if(t>=0&&i<9)a.own['g'+(Math.floor(i/3)+1)]=1});const n=(s.tamed||[]).length;if(n)a.own.p1=1;if(n>1)a.own.p2=1;if(s.cpet)a.own.pet=1;
    if(s.kOwned||xp.cook>0)a.own.cook=1;for(const k of['alch','smith','skin','ench','insc'])if((s.order||[]).includes(k)||s.prof&&pf[k]||xp[k]>0)a.own[k]=1}
   if(!old||!old.homeLv){a.seals=HOMEK.reduce((n,k)=>n+(a.own[k]?0:HOMEB[k][1]),0);a.hello=1}}}
 a.seals=num(a.seals,0);a.gold=num(a.gold,0);a.best=num(a.best,0);if(!Array.isArray(a.bk))a.bk=[];const o={};for(const k of HOMEK)if(a.own&&a.own[k])o[k]=1;a.own=o;DB.acc=a}
accNorm();
function addSeals(n,why){if(!(n>0))return;DB.acc.seals+=n;sfx('seal');toast(`+${n} ${plS(n)} очага${why?`: ${why}`:''}`);save()}
const qSeals=q=>q.src==='hearth'?3:q.t==='boss'?5:1;
function sealsInfo(back){const r=(n,t)=>`<li><b>${n}</b> ${SEAL}<span>${t}</span></li>`;modal('Печати очага',`<p>За печати обустраивают дом. Они и все постройки общие для всех ваших героев.</p><p>У вас: <b>${DB.acc.seals}</b> ${SEAL}</p><ul class="slist">${r(1,'за каждый новый рекордный этаж')}${r(10,'за первую победу над боссом каждого подземелья, дальше по 3')}${r(3,'за поручение Весты у южных ворот столицы, раз в день')}${r(2,'за каждое ежедневное задание и 1 за вход в игру (журнал)')}${r(1,'за задание гильдии или жителя, 5 за приказ короля')}${r('1–20','за достижения')}</ul><p class="sm dim">Героический босс даёт вдвое больше, эпохальный втрое.</p>`,[...(back?[['Назад',back]]:[]),['Понятно',null,'ghost']])}
// Копилка в доме: золото, которое могут взять все герои игрока
function goldBox(){const a=DB.acc,put=n=>()=>{n=Math.min(n,gold());if(n<=0){toast('У героя нет золота');return}S.store.gold-=n;a.gold+=n;sfx('coin');save();goldBox()},take=n=>()=>{n=Math.min(n,a.gold);if(n<=0){toast('Копилка пуста');return}a.gold-=n;S.store.gold=gold()+n;sfx('coin');save();goldBox()};
 modal('Копилка',`<p>Золото из копилки может взять любой ваш герой.</p><p>В копилке: <b>${a.gold}</b> ${COIN}<br>У героя: <b>${gold()}</b> ${COIN}</p>`,[...(gold()>0?[['Положить 50',put(50)],['Положить всё',put(1e9)]]:[]),...(a.gold>0?[['Взять 50',take(50)],['Взять всё',take(1e9)]]:[]),['Закрыть',null,'ghost']])}
// Кошелёк под портретом: золото и печати видны сразу, прибавка всплывает рядом
let PGLD=null,PSEA=null;function purse(){const el=$('#pur');if(!el||!S)return;const hid=cur===views.dungeon;if(el.hidden!==hid||document.body.classList.contains('pon')===hid){el.hidden=hid;document.body.classList.toggle('pon',!hid)}const set=(q,v,o)=>{const b=$(q),p=b.parentNode;b.textContent=v;if(o!=null&&!hid){p.dataset.d=(v>o?'+':'−')+Math.abs(v-o);p.classList.remove('bump','less');void p.offsetWidth;p.classList.add('bump');if(v<o)p.classList.add('less')}};
 const g=(S.store.gold||0),s=DB.acc.seals;if(g!==PGLD){set('#pgold',g,PGLD);PGLD=g}if(s!==PSEA){set('#pseal',s,PSEA);PSEA=s}}
