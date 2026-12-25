// ===== Праздник в столице: подарок на каждый день, семь шаров, звезда и снежки. Счёт один на всех героев игрока =====
// шар: имя, цвет, место, сдвиг круга на карте, где искать
const NYB=[['Рубиновый',0xd62a3a,63.6,-34.4,3.5,2.5,'в Кузнечном квартале, возле горна под открытым небом'],
 ['Янтарный',0xf0a020,-28.7,49.2,3,3.5,'во дворе таверны «Сытый грифон», недалеко от бочек'],
 ['Лазурный',0x2f8fe8,34,76.2,4,-2.5,'там, где восточный канал упирается в лужайку'],
 ['Изумрудный',0x2fb45a,-77,-80.4,4.5,3,'в парке за прудом, на дорожке к беседке'],
 ['Аметистовый',0x9a52e0,-71,15,-2.5,4,'в квартале магов, в проходе между домами'],
 ['Розовый',0xf06aa6,-18.3,6,-4,1.5,'в саду цветочницы Леи'],
 ['Жемчужный',0xe4e9f4,21.4,-57.6,-3.5,2,'во дворе королевского замка, у правой башни']];
const nyDay=()=>{const d=new Date(),m=d.getMonth(),n=d.getDate();return m===11&&n===31||m===0&&n===1};
// счёт праздника: y год, g день подарка, b найденные шары, s поиск начат, d звезда горит, h шапка получена, q игра в снежки на сегодня
function nyS(){const a=DB.acc;let q=a.ny;if(!q||NYR&&q.y!==NYR)q=a.ny={y:NYR,g:'',b:[],s:0,d:0,h:q&&q.h?1:0,q:null};return q}
function nyGame(){const q=nyS(),d=dayKey();if(!q.q||q.q.d!==d)q.q={d,n:0,g:0};return q.q}
const NYN=8,nyOrbs=()=>{const q=nyS();return`<div class="nyos">${NYB.map((b,i)=>`<i class="nyo${q.b.includes(i)?'':' no'}" style="--c:${hx(b[1])}" title="${b[0]}${q.b.includes(i)?'':': не найден'}"></i>`).join('')}</div>`};
// строки в списке заданий столицы
function nyQ(){if(!NYR||!S)return'';const q=nyS(),n=q.b.length,t=q.q&&q.q.d===dayKey()?q.q:null;let h='';
 if(q.s&&!q.d)h+=n>=NYB.length?'<div class="qi ok"><b>Шары для ёлки</b><br>Все найдены. Дед Мороз ждёт вас у ёлки</div>':`<div class="qi"><b>Шары для ёлки</b><br>Найдено ${n} из ${NYB.length}. Круги на карте подскажут, где искать</div>`;
 if(t&&t.n&&!t.g)h+=t.n>=NYN?'<div class="qi ok"><b>Снежный бой</b><br>Награда у Снегурочки</div>':`<div class="qi"><b>Снежный бой</b><br>Попаданий: ${t.n} из ${NYN}</div>`;return h}
// где ещё не нашли
function nyHints(back){const q=nyS(),L=NYB.map((b,i)=>[b,i]).filter(([b,i])=>!q.b.includes(i));modal('Где искать шары',`<ul class="nyh">${L.map(([b])=>`<li><i class="nyo" style="--c:${hx(b[1])}"></i><span><b>${b[0]}</b><br>${capF(b[6])}</span></li>`).join('')}</ul><p class="sm dim">На большой карте (M) эти места отмечены кругами.</p>`,[...(back?[['Назад',back]]:[]),['Открыть карту',()=>bmOpen(),back?'ghost':''],['Закрыть',null,'ghost']])}
// что лежит в подарке: вид и сколько. В новогоднюю ночь подарок богаче и с украшением для двора
function nyPack(){const L=S.lv||1,D=k=>decAll(k)<(DECO[k].mx||6);if(nyDay())return[['seal',5],['gold',120+L*10],['potion',3],...(D('elka')?[['d_elka',1]]:D('snow')?[['d_snow',1]]:[['ess',4]])];
 return[['seal',1],...pick([[['apple',3],['berry',3]],[['potion',2],['milk',1]],[['gold',50+L*5]],[['seed_pumpkin',2],['seed_berry',3]],[['meat',3],['carrot',2]],[['scroll',1],['apple',2]],[['egg',2],['milk',2]]])]}
const nyName=k=>k==='seal'?'Печати очага':k.startsWith('d_')?`${DECO[k.slice(2)].n}: украшение для двора`:rname(k),nyIc=k=>k==='seal'?SEAL:k==='gold'?COIN:k.startsWith('d_')?svg('home'):resPix(k);
const nyList=L=>`<ul class="nygf">${L.map(([k,n])=>`<li><i>${nyIc(k)}</i><span>${nyName(k)}</span><b>${k.startsWith('d_')?'':'×'+n}</b></li>`).join('')}</ul>`,nyTxt=L=>L.map(([k,n])=>k.startsWith('d_')?DECO[k.slice(2)].n.toLowerCase():`${nyName(k).toLowerCase()} ×${n}`).join(', ');
function nyTake(L){for(const[k,n]of L)if(k==='seal')DB.acc.seals+=n;else if(k.startsWith('d_'))DB.acc.decS[k.slice(2)]=decSt(k.slice(2))+n;else S.store[k]=(S.store[k]||0)+n}
// запись праздника приводится в порядок при каждой загрузке
function nyNorm(a,num){const q=a.ny;if(q==null)return;if(typeof q!=='object'||Array.isArray(q)){delete a.ny;return}const s=v=>typeof v==='string'?v.slice(0,10):'',g=q.q&&typeof q.q==='object'?q.q:null;
 a.ny={y:num(q.y,0),g:s(q.g),b:[...new Set(Array.isArray(q.b)?q.b:[])].filter(i=>Number.isInteger(i)&&i>=0&&i<7),s:q.s?1:0,d:q.d?1:0,h:q.h?1:0,q:g?{d:s(g.d),n:num(g.n,0),g:g.g?1:0}:null}}
// бой часов: последние десять секунд года видны, где бы ни был герой. В полночь у ёлки гремит салют
let NYE=null,NYL9=-1;function nyBig(t,ms,c){let e=NYE;if(!e){e=NYE=document.createElement('div');e.id='nybig';$('#stage').appendChild(e)}e.className=c||'';e.textContent=t;void e.offsetWidth;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),ms)}
function nyClock(){if(!cur||!cur.walk||!S)return;const d=new Date(),m=d.getMonth(),n=d.getDate(),l=m===11&&n===31?86400-d.getHours()*3600-d.getMinutes()*60-d.getSeconds():0;
 if(l>0&&l<=10){if(l!==NYL9){NYL9=l;nyBig(l,950,'n');sfx('chime1')}}else if(NYL9>0){NYL9=-1;if(m===0&&n===1){nyBig(`С Новым ${d.getFullYear()} годом!`,7000);sfx('bells');if(cur===views.city)cur.nyMid()}}}
if(NYR)setInterval(nyClock,200);
// последняя точка мыши и последнее событие для друзей: номер, вид (0 снежок, 1 салют), куда
let NYMS=null,NYEV=null,NYET=0,NYEN=Math.random()*1e6|0;const nyEv=(k,x,z)=>{NYEV=[++NYEN,k,r2(x),r2(z)];NYET=performance.now()},nyNet=()=>NYEV&&performance.now()-NYET<2500?NYEV:null;
