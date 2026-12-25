// ===== Перенос героев на другое устройство: по домашнему Wi‑Fi или файлом =====
// Отправляется всё сохранение, а что из него взять, решает тот, кто принимает.
// Прежнее сохранение остаётся в запасе, его можно вернуть в этом же окне
const XF=(()=>{
 const BKEY='dungeons.back',PART=12000,MK='⇄',W1=ms=>new Promise(r=>setTimeout(r,ms));
 const phone=()=>!!window.Capacitor||!window.dgSave&&isTouch(),dev=()=>phone()?'Телефон':'Компьютер';
 const DV={'Телефон':['телефон','телефона','телефоне'],'Компьютер':['компьютер','компьютера','компьютере']},dw=(d,i)=>(DV[d]||['другое устройство','другого устройства','другом устройстве'])[i],up=t=>t.charAt(0).toUpperCase()+t.slice(1);
 const plN=(n,q)=>{const a=n%100,b=a%10;return n+' '+(a>10&&a<20?q[2]:b===1?q[0]:b>1&&b<5?q[1]:q[2])};
 const hm=d=>d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}),day=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
 function when(t){if(!(t>0))return'';const d=new Date(t),n=new Date(),k=Math.round((day(n)-day(d))/864e5);
  return k<=0?`сегодня в ${hm(d)}`:k===1?`вчера в ${hm(d)}`:d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})+(d.getFullYear()!==n.getFullYear()?` ${d.getFullYear()} года`:'')}

 // ---- что отправляем и что принимаем ----
 function pack(){save();const d=JSON.parse(JSON.stringify(DB));delete d.del;for(const c of d.chars)delete c.away;return{g:'dungeons',k:'heroes',v:GAMEV,now:Date.now(),from:dev(),db:d}}
 // текст мог испортиться по дороге, а файл могли поправить руками: берём только числа, списки и строки без разметки
 function clean(o,d){if(o===null||typeof o==='boolean')return o;if(typeof o==='number')return isFinite(o)?o:0;if(typeof o==='string')return o.slice(0,2000).replace(/[<>"&]/g,'');
  if(typeof o!=='object'||d>9)return null;if(Array.isArray(o))return o.slice(0,2e4).map(x=>clean(x,d+1));
  const r={};for(const k of Object.keys(o))if(k.length<41&&k!=='__proto__'&&!/[<>"&]/.test(k))r[k]=clean(o[k],d+1);return r}
 const isO=o=>!!o&&typeof o==='object'&&!Array.isArray(o),nm1=t=>String(t||'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').trim().slice(0,16);
 const itemOk=i=>isO(i)&&(i.s==='weapon'||i.s==='off'||i.s==='ring'||i.s==='head'||i.s==='chest'||i.s==='hands'||i.s==='legs'||i.s==='feet'||i.s==='back')&&isO(i.st)&&typeof i.n==='string';
 function voxOk(x){if(!isO(x)||!Array.isArray(x.v)||!x.v.length||x.v.length>96000||x.v.length%4)return null;const v=x.v.map(n=>n|0);return{v,n:v.length/4,id:String(x.id||'v').replace(/\W/g,'').slice(0,16),flip:!!x.flip}}
 function heroOk(c,off){if(!isO(c)||!isO(c.S)||!Number.isInteger(c.S.c)||!CL[c.S.c])return null;const s=clean(c.S,0),N=newState(s.c);
  // сохранения старых версий доводит useChar, как и всегда. Здесь важно только, чтобы у нынешних всё было на месте
  for(const k in N)if(s.v>=5?s[k]==null||typeof s[k]!==typeof N[k]||Array.isArray(s[k])!==Array.isArray(N[k]):k==='store'?!isO(s[k]):k==='tamed'&&!Array.isArray(s[k]))s[k]=N[k];
  for(const k in s.store)s.store[k]=Math.max(0,+s.store[k]||0);if(s.inv)s.inv=s.inv.filter(itemOk);if(s.stash)s.stash=s.stash.filter(itemOk);if(isO(s.eq))for(const k in s.eq)if(s.eq[k]&&!itemOk(s.eq[k]))delete s.eq[k];
  const q={id:String(c.id||'').replace(/[^\w-]/g,'').slice(0,24)||rid(),at:c.at>0?c.at+off:0,name:nm1(c.name)||CL[s.c].n,S:s},x=voxOk(c.vox);if(x)q.vox=x;return q}
 // near: пришло по Wi‑Fi только что, поэтому разницу в часах двух устройств можно убрать
 function read(t,near){let p=null;try{p=JSON.parse(t)}catch(e){}if(p&&Array.isArray(p.chars))p={g:'dungeons',k:'heroes',v:0,db:p};
  if(!p||p.g!=='dungeons'||p.k!=='heroes'||!isO(p.db)||!Array.isArray(p.db.chars))throw new Error('Это не файл с героями Данженса');
  if((p.v|0)>GAMEV)throw new Error(`Эти герои из новой версии игры (${p.v|0}), а здесь ${GAMEV}. Сначала обновите игру`);
  const off=near&&p.now>0?Date.now()-p.now:0,seen={},L=p.db.chars.slice(0,4).map(c=>heroOk(c,off)).filter(c=>c&&!seen[c.id]&&(seen[c.id]=1));if(!L.length)throw new Error('В этом сохранении нет героев');
  const t0=p.db.pt>0?p.db.pt:p.db.at>0?p.db.at:0;return{from:String(p.from||'').slice(0,12),now:near?0:p.now>0?p.now:t0,chars:L,acc:isO(p.db.acc)?clean(p.db.acc,0):null,pt:t0?t0+off:0}}
 const decN2=a=>(Array.isArray(a.dec)?a.dec.length:0)+(isO(a.decS)?Object.keys(a.decS).reduce((n,k)=>n+(a.decS[k]|0),0):0);
 // во что обошёлся двор: постройки, украшения и печати. Нужно, чтобы не предложить бедный двор вместо богатого
 const worth=a=>HOMEK.reduce((n,k)=>n+(a.own&&a.own[k]?HOMEB[k][1]:0),0)+(Array.isArray(a.dec)?a.dec.reduce((n,q)=>n+(q&&DECO[q[0]]?DECO[q[0]].c:0),0):0)+(a.seals|0);
 const yard=a=>[plN(HOMEK.filter(k=>a.own&&a.own[k]).length,['постройка','постройки','построек']),decN2(a)?plN(decN2(a),['украшение','украшения','украшений']):'',plN(a.seals|0,['печать','печати','печатей']),a.gold?`в копилке ${a.gold|0}`:''].filter(Boolean).join(', ');
 const lvl=c=>(c.S.lv||1)+' ур.',names=L=>L.map(c=>`${esc(c.name)} (${lvl(c)})`).join(', ');

 // ---- запасная копия прежнего сохранения ----
 let bk=null;const loadBack=()=>{bk=null;try{const b=JSON.parse(localStorage.getItem(BKEY)||'null'),d=b&&JSON.parse(b.t);if(d&&Array.isArray(d.chars)&&d.chars.length)bk={at:+b.at||0,d}}catch(e){}};
 function store(was,n){const old=(()=>{try{return localStorage.getItem(BKEY)}catch(e){return null}})(),t=JSON.stringify(n);let ok=false;
  if(was&&JSON.parse(was).chars.length)try{localStorage.setItem(BKEY,JSON.stringify({at:Date.now(),t:was}))}catch(e){try{old==null?localStorage.removeItem(BKEY):localStorage.setItem(BKEY,old)}catch(_){}return false}
  try{localStorage.setItem(KEY,t);ok=true}catch(e){}if(window.dgSave)try{window.dgSave.put(t);ok=true}catch(e){}if(!ok)try{old==null?localStorage.removeItem(BKEY):localStorage.setItem(BKEY,old)}catch(e){}return ok}
 // новое сохранение игра читает с чистого листа, как при запуске
 async function again(say,i){READONLY=true;try{sessionStorage.setItem('dgSay',say);sessionStorage.setItem('dgSel',String(i))}catch(e){}view='wait';K='';draw();clearInterval(T);await W1(500);
  await Promise.race([Promise.resolve(stop()),W1(1500)]);if(MP.lan)await Promise.race([MP.closeLan(),W1(1500)]).catch(()=>{});location.reload()}

 // ---- связь: каждое устройство открывает маленькую комнату и ищет чужую. Хватит, если пройти получится хотя бы в одну сторону ----
 let view='',K='',T=0,gen=0,mode='',links=[],own1=null,hostOn=0,snd=null,got=null,pk=null,rows=[],ac=null,twin='',finding=0,findT=0,seq=0,sentT=0,sendT=0,err='',sig='',autoT=-1e9,downT=0,gone=0;
 const sum=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return h>>>0},asc=t=>t.replace(/[\u007f-\uffff]/g,c=>'\\u'+('0000'+c.charCodeAt(0).toString(16)).slice(-4));
 const cut1=l=>{const i=links.indexOf(l);if(i>=0)links.splice(i,1)};
 function connect(url,hand){if(links.length>7||links.some(l=>l.url===url))return;const l={url,g:null,me:'',P:new Map()};links.push(l);
  NET.connect(url).then(g=>{if(!links.includes(l)){g.leave();return}l.g=g;
   g.onPeers(q=>{for(const x of q.left){l.P.delete(x.peer);if(got&&!got.ok&&got.l===l&&got.p===x.peer)lost();if(snd&&snd.w&&snd.w.l===l&&snd.w.p===x.peer&&snd.st!=='ok'){snd.w=null;if(snd.st!=='no')snd.st=''}}
    for(const x of q.peers){if(x.sameTab){l.me=x.peer;continue}const r=x.presence;if(!r||r.mv!==1)continue;l.P.set(x.peer,r);hear(l,x.peer,r)}draw()},()=>{cut1(l);if(got&&!got.ok&&got.l===l)lost();draw()});
   if(snd)tell(l);else g.presence({mv:1,r:'r',d:dev()});
   if(hand)setTimeout(()=>{if(links.includes(l)&&mode==='r'&&!got&&![...l.P.values()].some(r=>r.r==='s'))toast('На том устройстве ещё не нажали «Отправить отсюда»')},2500)
  }).catch(e=>{cut1(l);if(hand)toast(String(e&&e.message||e).slice(0,120));draw()})}
 function tell(l,x){l.g.presence(Object.assign({mv:1,r:'s',id:snd.id,v:GAMEV,d:dev(),hs:snd.hs,n:snd.parts.length,len:snd.len,sum:snd.sum},x))}
 // пересылка пропускает не больше 90 сообщений в секунду
 function pump(){if(sendT||!snd||!snd.q.length)return;const w=sentT+18-performance.now();if(w>0){sendT=setTimeout(()=>{sendT=0;pump()},w);return}const a=snd.q.shift();sentT=performance.now();if(links.includes(a.l))tell(a.l,{to:a.p,i:a.i,x:snd.parts[a.i]});pump()}
 function hear(l,p,r){
  if(snd&&r.r==='r'){if(r.to!==l.me||r.id!==snd.id)return;snd.w={l,p,d:String(r.d||'').slice(0,12)};
   if(typeof r.st==='string'){if(r.q===snd.sq)return;snd.sq=r.q;snd.st=r.st;if(r.st==='ok')sent(r);return}
   const i=r.need|0;if(i<0||i>=snd.parts.length)return;snd.st='go';snd.i=i;snd.q.push({l,p,i});pump();return}
  if(got&&!got.ok&&r.r==='s'&&got.l===l&&got.p===p&&r.to===l.me&&r.id===got.id&&r.i===got.parts.length&&typeof r.x==='string'){got.parts.push(r.x);got.t0=performance.now();if(got.parts.length>=got.n)full();else ask()}}
 function sent(r){const ids=Array.isArray(r.ids)?r.ids.map(String):[],L=[];for(const c of DB.chars)if(ids.includes(c.id)){c.away={t:Date.now(),d:snd.w.d};L.push(c.name)}if(r.ac)L.push('двор и печати');snd.fin=L;const h=DB.chars[DB.cur];gone=cur&&cur.walk&&h&&h.away?1:0;save();sfx('quest')}
 function ask(){got.t=performance.now();got.l.g.presence({mv:1,r:'r',d:dev(),to:got.p,id:got.id,need:got.parts.length,q:++seq})}
 function reply(st,x){if(got&&got.l&&got.l.g)got.l.g.presence(Object.assign({mv:1,r:'r',d:dev(),to:got.p,id:got.id,st,q:++seq},x))}
 function lost(){got=null;err='Связь прервалась. Попробуйте ещё раз';toast(err);view='recv';draw()}
 function full(){const t=got.parts.join('');try{if(t.length!==got.len||sum(t)!==got.sum)throw new Error('Данные пришли с ошибкой. Попробуйте ещё раз');const q=read(t,1);got.ok=1;reply('got');show(q)}catch(e){reply('no');got=null;err=e.message;toast(err);draw()}}
 async function look(){finding=1;findT=performance.now()+2600;const m=mode;try{const L=await MP.L0().find();if(mode===m&&Array.isArray(L)){twin='';
   for(const g of L.slice(0,12)){if(!g||typeof g.ip!=='string')continue;const t=String(g.name||''),k=t.charAt(0)===MK?t.charAt(1):'';if(k===m)twin=t.charAt(3)==='т'?'Телефон':'Компьютер';else if(k||m==='r')connect(`ws://${g.ip}:${g.port||47800}`)}}}catch(e){}finding=0;draw()}
 async function host(){const g=++gen,h=DB.chars[DB.cur]||DB.chars[0];own1=null;hostOn=1;try{const r=await MP.L0().open(`${MK}${mode}|${phone()?'т':'к'}|${h?h.name:''}`.slice(0,24));if(g!==gen)return;own1={ips:r.ips||[],port:r.port,win:!!r.win};connect('ws://127.0.0.1:'+r.port)}catch(e){if(g===gen)own1={ips:[],err:1}}draw()}
 function stop(){clearInterval(T);T=0;gen++;const L=links,h=hostOn;links=[];hostOn=0;own1=null;snd=null;got=null;mode='';twin='';err='';clearTimeout(sendT);sendT=0;for(const l of L)if(l.g)l.g.leave().catch(()=>{});
  if(h&&!(MP.lan&&MP.lan.host))try{return Promise.resolve(MP.L0().close()).catch(()=>{})}catch(e){}}
 // герой, которым здесь играют, ушёл на другое устройство: после окна открываем список героев, чтобы не продолжить старую копию
 function tick(){if(!$('#xf')||!$('#modal').classList.contains('on')){stop();view='';if(gone){gone=0;if(cur&&cur.walk)go('chars')}return}const n=performance.now();
  if(got&&!got.ok&&n-got.t>900){if(n-got.t0>12000)lost();else ask()}
  if(mode&&!got&&!(snd&&snd.st&&snd.st!=='no')&&!finding&&n>findT)look();draw()}
 function begin(m){const was=stop();mode=m;view=m==='s'?'send':'recv';K='';
  if(m==='s'){const p=pack(),t=asc(JSON.stringify(p)),L=[];for(let i=0;i<t.length;i+=PART)L.push(t.slice(i,i+PART));snd={id:rid(),parts:L,len:t.length,sum:sum(t),hs:p.db.chars.map(c=>[nm1(c.name),c.S.c,c.S.lv||1]),q:[],st:'',i:0,w:null,sq:0,fin:null}}
  const g=++gen;Promise.resolve(was).then(()=>{if(g===gen)host()});findT=performance.now()+300;T=setInterval(tick,250);draw()}
 const offers=()=>{const o=new Map();for(const l of links)for(const[p,r]of l.P)if(r.r==='s'&&typeof r.id==='string'&&!o.has(r.id))o.set(r.id,{l,p,r});return[...o.values()].slice(0,5)};
 function want(id){const o=offers().find(o=>o.r.id===id);if(!o||got)return;const r=o.r,n=r.n|0;if((r.v|0)>GAMEV){toast(`На том устройстве версия ${r.v|0}, а здесь ${GAMEV}. Сначала обновите игру`);return}if(n<1||n>900)return;err='';got={l:o.l,p:o.p,id:r.id,n,len:r.len|0,sum:r.sum>>>0,d:String(r.d||'').slice(0,12),parts:[],t:0,t0:performance.now(),ok:0};ask();draw()}

 // ---- что из пришедшего взять ----
 // здешний герой новее. Отданного отсюда и сыгранного там не сравниваем: продолжение у того, кто пришёл
 const late=(o,c)=>(o.at||0)>(c.at||0)&&!(o.away&&(c.at||0)>=o.away.t);
 function show(q){pk=q;const one=!DB.chars.length;rows=q.chars.map(c=>{const o=DB.chars.find(h=>h.id===c.id)||null,eq=!!o&&JSON.stringify(clean(o.S,0))===JSON.stringify(c.S)&&o.name===c.name;const home=eq&&!!o.away;return{c,o,home,eq:eq&&!home,old:!!o&&!eq&&late(o,c),on:home||!eq&&!(o&&late(o,c))}});
  ac=null;if(q.acc){const A=DB.acc,same=!!A.id&&A.id===q.acc.id,eq=same&&JSON.stringify(clean(A,0))===JSON.stringify(q.acc);ac={eq,same,old:same&&!eq&&(DB.pt||0)>q.pt,on:!eq&&(one||(same?q.pt>=(DB.pt||0):worth(q.acc)>worth(A)))}}
  // мест для героев четыре: лишние новые отметки снимаем сами
  let free=4-DB.chars.length;for(const r of rows)if(r.on&&!r.o&&free--<=0)r.on=false;view='pick';K='';draw()}
 // растения, звери и питомец героя приходят вместе с тем, на чём они живут
 function brings(s,own){(Array.isArray(s.beds)?s.beds:[]).forEach((t,i)=>{if(t>=0&&i<9)own['g'+((i/3|0)+1)]=1});const n=(s.tamed||[]).length;if(n)own.p1=1;if(n>5)own.p2=1;if(s.cpet)own.pet=1;if(s.kOwned)own.cook=1}
 function take(){const on=rows.filter(r=>r.on),q=pk;if(!on.length&&!(ac&&ac.on)||over()>0)return;save();const was=JSON.stringify(DB),n=JSON.parse(was);let sel=0;
  on.forEach((r,k)=>{const c=JSON.parse(JSON.stringify(r.c));if(!c.at)c.at=Date.now();let i=n.chars.findIndex(h=>h.id===c.id);if(i>=0)n.chars[i]=c;else i=n.chars.push(c)-1;if(!k)sel=i});
  if(ac&&ac.on)n.acc=q.acc;for(const r of on)if(isO(n.acc)&&isO(n.acc.own))brings(r.c.S,n.acc.own);n.cur=-1;n.at=Date.now();n.pt=Math.max(n.pt||0,q.pt||0);delete n.del;
  if(!store(was,n)){toast('Память игры заполнена: перенести не получилось. Прежние герои на месте');return}
  reply('ok',{ids:on.map(r=>r.c.id),ac:ac&&ac.on?1:0});again(on.length?`${on.length>1?'Герои здесь':'Герой здесь'}: ${on.map(r=>r.c.name).join(', ')}`:'Двор и печати здесь',sel)}
 function undo(){if(!bk)return;save();const was=JSON.stringify(DB),n=JSON.parse(JSON.stringify(bk.d)),i=Math.max(0,n.cur|0);n.cur=-1;n.at=Date.now();if(!store(was,n)){toast('Память игры заполнена: вернуть не получилось');return}again('Прежнее сохранение вернулось',i)}
 const over=()=>DB.chars.length+rows.filter(r=>r.on&&!r.o).length-4;

 // ---- файл ----
 const pl=()=>{const c=window.Capacitor,p=c&&c.Plugins&&c.Plugins.Save;return p&&p.file?p:null};
 async function toFile(send){const p=pack(),t=JSON.stringify(p),d=new Date(p.now),z=n=>('0'+n).slice(-2),name=`dungeons-${z(d.getDate())}-${z(d.getMonth()+1)}-${d.getFullYear()}.json`,q=pl();
  try{if(q){const r=await q[send?'share':'file']({name,text:t});if(!r||!r.ok)return;if(send)return;done1('Файл сохранён',`Перенесите его на другое устройство любым способом: через мессенджер, почту или флешку. Там откройте «Перенос героев» и нажмите «Взять из файла».`,name);return}
   if(window.dgSave&&window.dgSave.file){const r=await window.dgSave.file(name,t);if(r)done1('Файл сохранён','Перенесите его на другое устройство любым способом: через мессенджер, почту или флешку. Там откройте «Перенос героев» и нажмите «Взять из файла».',r);return}
   await saveFile(name,new Blob([t],{type:'application/json'}));toast('Файл сохранён в загрузки')}catch(e){toast('Файл не сохранился: '+String(e&&e.message||e).replace(/^.*Error: /,'').slice(0,110))}}
 function done1(h,t,f){fin={h,t,f};view='file';K='';draw();sfx('quest')}
 let fin=null,inp=null;
 function fromFile(){const i=inp=document.createElement('input');i.type='file';if(!phone())i.accept='.json,application/json';i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;if(f.size>12e6){toast('Это не файл с героями Данженса');return}const r=new FileReader();r.onerror=()=>toast('Файл не открылся');r.onload=()=>{try{const q=read(String(r.result));if($('#xf')&&$('#modal').classList.contains('on'))show(q)}catch(e){toast(e.message)}};r.readAsText(f)};i.click()}

 // ---- окно ----
 const card=(k,h,t,B,c0)=>`<section class="xc"><i class="xpic x-${k}"></i><h3>${h}</h3><p>${t}</p><div class="xbs${c0?' n1':B.filter(b=>b).length>2?' n3':''}">${B.filter(b=>b).map(([a,n,c])=>`<button class="btn ${c||''}" data-xf="${a}">${n}</button>`).join('')}</div></section>`;
 const scene=(st,o)=>{const a=phone(),b=o?o==='Телефон':!a;return`<div class="xs ${st}"><i class="xd x-${a?'ph':'pc'}"></i><span class="xw"><u></u><u></u><u></u><u></u></span><i class="xd x-${b?'ph':'pc'}${o?'':' q'}"></i></div>`};
 const bar=k=>`<div class="xpr"><i style="width:${Math.round(k*100)}%"></i></div>`,sc=h=>`<div class="xsc">${h}</div>`,backB='<div class="xft"><div class="tgb"><button class="btn ghost" data-xf="home">Назад</button></div></div>',foot=(h,n)=>`<div class="xft">${h}${n?`<p class="dim sm">${n}</p>`:''}</div>`;
 const V={
  home(){const net=!!MP.L0(),has=DB.chars.length>0;
   return`<p class="xl">${has?'Герои, двор и печати появятся на другом устройстве. Здесь всё тоже останется.':'Заберите своих героев с другого компьютера или телефона.'}</p><div class="xg${net?'':' one'}">${net?card('wifi','По Wi‑Fi','Оба устройства рядом, в одной домашней сети',[has&&['s','Отправить отсюда'],['r','Принять сюда',has?'ghost':'']],has&&pl()):''}${card('file','Через файл','Устройства в разных местах. Подойдёт и как запасная копия',[has&&['tofile','Сохранить в файл'],has&&pl()&&['share','Отправить файл','ghost'],['fromfile','Взять из файла',has?'ghost':'']])}</div>${bk?`<div class="xb"><div><b>Сохранение до переноса</b><span>${up(when(bk.at))} здесь были: ${names(bk.d.chars)}</span></div><button class="btn ghost" data-xf="undo">Вернуть</button></div>`:''}`},
  send(){const w=snd.w,d=w?w.d:'',st=snd.st,near=d||(()=>{for(const l of links)for(const r of l.P.values())if(r.r==='r')return String(r.d||'').slice(0,12);return''})();
   if(st==='ok')return sc(scene('ok',d)+`<h3>Готово!</h3><p class="xl">На ${dw(d,2)} теперь: ${esc(snd.fin.join(', '))}.</p><p class="dim">Здесь всё осталось как было. Когда вернётесь к этому устройству, перенесите героев обратно тем же путём.</p>`)+foot('<div class="tgb"><button class="btn" data-xf="close">Хорошо</button></div>');
   if(st==='got')return sc(scene('ok',d)+`<h3>${up(dw(d,0))} получил героев</h3><p class="xl">Выберите на нём, кого и что взять, и нажмите «Перенести».</p>`)+backB;
   if(st==='go')return sc(scene('go',d)+`<h3>Передаю на ${dw(d,0)}</h3>${bar((snd.i+1)/snd.parts.length)}`)+backB;
   return sc(scene('wait',near)+(near?`<h3>${up(dw(near,0))} рядом</h3><p class="xl">Нажмите на нём «Принять».</p>`:`<h3>Жду второе устройство</h3><p class="xl">Откройте на нём «Перенос героев» и нажмите «Принять сюда». Сеть Wi‑Fi у них должна быть одна.</p>`)+(st==='no'?'<p class="xe">На втором устройстве отказались. Можно попробовать ещё раз.</p>':twin&&!near?`<p class="xe">${twin} рядом тоже отправляет героев. На одном из устройств нажмите «Принять сюда».</p>`:'')+addr())+backB},
  recv(){if(got)return sc(scene('go back',got.d)+`<h3>Получаю с ${dw(got.d,1)}</h3>${bar(got.parts.length/got.n)}`)+backB;const L=offers();
   return L.length?sc(`<p class="xl">Нашлось. Чьих героев взять?</p>${L.map(({r})=>`<div class="tgr" style="--c:#8a6634"><i class="xi x-${r.d==='Телефон'?'ph':'pc'}"></i><div><b>${esc(up(dw(String(r.d),0)))}</b><span>${(Array.isArray(r.hs)?r.hs:[]).slice(0,4).map(h=>Array.isArray(h)?`${esc(nm1(h[0]))} (${Math.max(1,h[2]|0)} ур.)`:'').filter(Boolean).join(', ')}</span></div><button class="btn" data-xf="want" data-id="${esc(r.id)}">Принять</button></div>`).join('')}`)+backB
    :sc(scene('wait','')+`<h3>Ищу устройство с героями</h3><p class="xl">Откройте на нём «Перенос героев» и нажмите «Отправить отсюда». Сеть Wi‑Fi у них должна быть одна.</p>${err?`<p class="xe">${esc(err)}</p>`:twin?`<p class="xe">${twin} рядом тоже ждёт героев. На нём нужно нажать «Отправить отсюда».</p>`:''}<div class="xh1">Не находит? Введите адрес, который показан на том устройстве</div><div class="tgi"><input id="xfa" placeholder="Например 192.168.1.5" maxlength="21" autocomplete="off" inputmode="decimal"><button class="btn ghost" data-xf="addr">Найти</button></div>`)+backB},
  pick(){const src=got?`С ${dw(got.d,1)}`:`Из файла${pk.now?`, сохранён ${when(pk.now)}`:''}`,ov=over(),any=rows.some(r=>r.on)||ac&&ac.on;
   return`<p class="xl">${src}. Отметьте, что взять.</p><div class="xsc">${rows.map((r,i)=>{const c=r.c,k=CL[c.S.c],o=r.o;return`<button class="xr${r.on?' on':''}" data-xf="row" data-i="${i}" style="--c:${hx(k.col)}" ${r.eq?'disabled':''} aria-pressed="${r.on}"><i class="xk"></i>${faceAv(c,i)}<div><b>${esc(c.name)}</b><span>${k.n}, ${lvl(c)}${c.S.best?` · рекорд: этаж ${c.S.best}`:''}${c.at?` · в игре ${when(c.at)}`:''}</span><em class="${r.eq?'':r.old?'w':o?'r':'n'}">${r.eq?'Точно такой же герой уже здесь':r.home?'Вернётся обратно без изменений':r.old?`Здесь этот герой новее: ${lvl(o)}, в игре ${when(o.at)}`:o?`Заменит здешнего: ${lvl(o)}${o.at?`, в игре ${when(o.at)}`:''}`:'Новый герой для этого устройства'}</em></div></button>`}).join('')}${ac?`<button class="xr${ac.on?' on':''}" data-xf="acc" style="--c:#e0a040" ${ac.eq?'disabled':''} aria-pressed="${ac.on}"><i class="xk"></i><span class="av">${svg('home')}</span><div><b>Двор, печати и копилка</b><span>${yard(pk.acc)}</span><em class="${ac.eq?'':ac.old?'w':DB.chars.length?'r':'n'}">${ac.eq?'Точно такой же двор уже здесь':ac.old?`Здесь двор новее: ${yard(DB.acc)}`:DB.chars.length?`Заменит здешний: ${yard(DB.acc)}`:'Один на всех ваших героев'}</em></div></button>`:''}</div>
    ${foot(`${ov>0?`<p class="xe">Мест для героев четыре, а выходит ${4+ov}. Снимите отметку с лишнего.</p>`:''}<div class="tgb"><button class="btn" data-xf="take" ${!any||ov>0?'disabled':''}>Перенести</button><button class="btn ghost" data-xf="no">Отмена</button></div>`,DB.chars.length&&ov<=0?'Прежнее сохранение останется в запасе: его можно вернуть в этом же окне.':'')}`},
  undo(){return`<p class="xl">Вернётся сохранение, которое было здесь до переноса, ${when(bk.at)}:</p><p>${names(bk.d.chars)}; ${yard(bk.d.acc||{})}.</p><p class="dim">Нынешние герои (${names(DB.chars)}) уйдут в запас. Их можно будет вернуть так же.</p><div class="tgb"><button class="btn" data-xf="undo2">Вернуть</button><button class="btn ghost" data-xf="home">Отмена</button></div>`},
  file(){return`<h3>${fin.h}</h3><p class="xf1">${esc(fin.f)}</p><p class="xl">${fin.t}</p><div class="tgb"><button class="btn" data-xf="close">Хорошо</button><button class="btn ghost" data-xf="home">Назад</button></div>`},
  wait(){return scene('go back',got?got.d:'')+'<h3>Открываю героев…</h3>'}};
 function addr(){if(!own1)return'';if(own1.err)return'';const a=own1.ips[0]?own1.port===47800?own1.ips[0]:own1.ips[0]+':'+own1.port:'';return`<p class="dim sm">${a?`Адрес для ручного поиска: <b>${esc(a)}</b>`:'Устройство не подключено к Wi‑Fi'}${own1.win?'. Если Windows спросит о доступе к сети, нажмите «Разрешить»':''}</p>`}
 function draw(){const el=$('#xf');if(!el||!V[view])return;const h=V[view]();if(h===K&&el.firstChild)return;K=h;const q=view+(h.match(/data-xf="\w+"/g)||[]).join();if(q!==sig){sig=q;autoT=performance.now()}const i=$('#xfa'),v=i?i.value:'',f=!!i&&document.activeElement===i;el.innerHTML=h;const j=$('#xfa');if(view==='pick')faceFill(el,i=>rows[i]&&rows[i].c);if(j){j.value=v;if(f)j.focus();j.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();byAddr(j.value)}}}}
 function byAddr(t){const m=/^\s*(\d{1,3}(?:\.\d{1,3}){3})(?::(\d{2,5}))?\s*$/.exec(String(t).replace(/,/g,'.'));if(!m||m[1].split('.').some(x=>+x>255)){toast('Адрес состоит из четырёх чисел через точку, например 192.168.1.5');return}connect(`ws://${m[1]}:${m[2]||47800}`,1)}
 function act(a,b){sfx('click');if(a==='s'||a==='r')begin(a);else if(a==='home'){stop();view='home';K='';draw()}else if(a==='close')closeModal();else if(a==='tofile')toFile();else if(a==='share')toFile(1);else if(a==='fromfile')fromFile();else if(a==='addr')byAddr($('#xfa').value);else if(a==='want')want(b.dataset.id);
  else if(a==='row'){const r=rows[+b.dataset.i];if(r&&!r.eq)r.on=!r.on;draw()}else if(a==='acc'){if(!ac.eq)ac.on=!ac.on;draw()}else if(a==='take')take();else if(a==='no'){reply('no');stop();view='home';K='';draw()}else if(a==='undo'){view='undo';K='';draw()}else if(a==='undo2')undo();autoT=-1e9}
 function open(m){if(cur===views.dungeon){toast('Перенос доступен вне подземелья: сначала закончите поход');return}if(READONLY){toast('Игра открыта в другом окне, перенос доступен там');return}
  if(T)stop();loadBack();view='home';K='';modal('Перенос героев','<div id="xf"></div>',[['Закрыть',null,'ghost']]);$('#modal .mbox').classList.add('xm');const el=$('#xf');el.addEventListener('pointerdown',()=>{downT=performance.now()});
  // окно меняется и само, когда нашлось второе устройство. Касание, начатое до этого или сразу после, предназначалось прежней кнопке
  el.onclick=e=>{const b=e.target.closest('[data-xf]'),miss=performance.now()-downT<800&&downT-autoT<350;if(b&&!b.disabled&&!miss)act(b.dataset.xf,b)};draw();autoT=-1e9;if(m&&MP.L0())begin(m)}
 // герой перенесён на другое устройство: напоминаем об этом один раз, чтобы не играть двумя разными копиями
 function ask1(c,f){const d=c.away.d;modal('Герой на другом устройстве',`<p><b>${esc(c.name)}</b> перенесён на ${dw(d,0)}, ${when(c.away.t)}.</p><p>Если играть здесь, получатся две разные копии, и свежий прогресс останется только в одной из них.</p>`,[['Забрать обратно',()=>open(MP.L0()?'r':'')],['Играть здесь',()=>{delete c.away;f()},'ghost'],['Отмена',null,'ghost']])}
 const badge=c=>c.away?` · на ${dw(c.away.d,2)}`:'';
 // какого героя показать первым после переноса
 function sel(){let i=-1;try{const q=sessionStorage.getItem('dgSel');sessionStorage.removeItem('dgSel');if(q!=null)i=q|0}catch(e){}return i<DB.chars.length?i:-1}
 return{open,ask:ask1,badge,sel,MK,read,pack,when,_:()=>({view,mode,links,snd,got,rows,ac,bk,own1})}})();
