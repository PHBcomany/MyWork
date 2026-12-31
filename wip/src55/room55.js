 // ===== Комнаты: один открывает комнату, её видят все, кто сейчас в игре, и входят одной кнопкой =====
 // Своего сервера нет. Объявление расходится через общедоступные серверы сообщений (MQTT), в нём только имя героя, класс, уровень и место.
 // Сами игры соединяются напрямую, как «Друг далеко». Адреса устройств идут шифром и только тому, с кем соединяемся.
 // Комната подписывает каждое объявление своим ключом: чужой не может её переименовать, подменить или закрыть
 const ROOMS=(()=>{
  const BRK=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://broker-cn.emqx.io:8084/mqtt','wss://public:public@public.cloud.shiftr.io/'],
   TOP='dungeons-5f1c9e/1/',MAXP=10,SB=window.crypto&&crypto.subtle,OK=!!(SB&&FAR.ok&&window.TextEncoder&&window.WebSocket),now=()=>performance.now(),PLC=['city','home','dungeon','arena'];
  const te=OK?new TextEncoder():null,td=OK?new TextDecoder():null,b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un=s=>Uint8Array.from(atob(String(s).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),
   rid=n=>b64(crypto.getRandomValues(new Uint8Array(n))).replace(/[-_]/g,'x').slice(0,n),cut=(v,n)=>String(v==null?'':v).replace(/[<>"&\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').trim().slice(0,n),lim=(v,a,b)=>{v=Math.floor(+v);return v>a?v<b?v:b:a},wait=ms=>new Promise(z=>setTimeout(z,ms));
  // ---- ключи ----
  const EC=n=>({name:n,namedCurve:'P-256'}),SH={name:'ECDSA',hash:'SHA-256'},hash=async p=>b64(await SB.digest('SHA-256',un(p))).slice(0,14),
   pair=async(n,u)=>{const k=await SB.generateKey(EC(n),false,u);return{k:k.privateKey,p:b64(await SB.exportKey('raw',k.publicKey))}};
  // общий ключ двух игроков. Кто читает все сообщения подряд, его не узнает. Для закрытой комнаты в ключ входит и её код
  const both=async(my,his,salt)=>{const z=new Uint8Array(await SB.deriveBits({name:'ECDH',public:await SB.importKey('raw',un(his),EC('ECDH'),false,[])},my,256)),s=te.encode(salt),b=new Uint8Array(32+s.length);b.set(z);b.set(s,32);return SB.importKey('raw',await SB.digest('SHA-256',b),'AES-GCM',false,['encrypt','decrypt'])},
   lock=async(k,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await SB.encrypt({name:'AES-GCM',iv},k,te.encode(JSON.stringify(o)))),b=new Uint8Array(12+c.length);b.set(iv);b.set(c,12);return b64(b)},
   unlock=async(k,t)=>{const b=un(t);return JSON.parse(td.decode(await SB.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))))};
  // код закрытой комнаты: шесть знаков без похожих букв. По нему находится место объявления, сам код никуда не уходит
  const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',mkCode=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(x=>ABC[x&31]).join(''),okCode=t=>{const c=String(t||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return c.length===6&&[...c].every(x=>ABC.includes(x))?c:''},shCode=c=>c.slice(0,3)+' '+c.slice(3),
   codeOf=async c=>{const k=await SB.importKey('raw',te.encode(c),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await SB.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('dungeons-room'),iterations:40000},k,256));return{tp:'c/'+b64(b.slice(0,10)),sc:b64(b.slice(10))}};
  // ---- серверы сообщений: говорим сразу с несколькими, хватит любого одного ----
  const W=BRK.map(u=>{const m=/^(wss?:\/\/)(?:(\w+):(\w+)@)?(.+)$/.exec(u);return{u:m[1]+m[4],lg:m[2]?[m[2],m[3]]:null,ok:0,ws:null,n:0,at:0,pg:0,rx:0,b:null}}),SUB=new Set(['r']),st1=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]},
   pk=(h,b)=>{const L=[];let n=b.length;do{let d=n&127;n>>=7;if(n)d|=128;L.push(d)}while(n);const o=new Uint8Array(1+L.length+b.length);o[0]=h;o.set(L,1);o.set(b,1+L.length);return o},
   put=(w,d)=>{try{w.ws.send(d)}catch(e){}},subs=(w,L)=>put(w,pk(130,[0,1,...[].concat(...L.map(t=>[...st1(TOP+t),0]))])),live=()=>W.some(w=>w.ok);
  let on=0,warm=0,qn=0,my=null,jn=null,bad=null,whoT=-1e9,rate=0,net=null,probing=0,busy='',find=null,back=0,ownT=0,seenR=0,card=null,cardAt=-1e9,sum=0,hid=0,hiT=0;
  const RM=new Map(),ON=new Map(),SEEN=new Map(),WAIT=new Map(),SID=OK?rid(10):'';
  function dial(w){w.at=0;let ws;try{ws=new WebSocket(w.u,['mqtt'])}catch(e){w.n=9;return}w.ws=ws;ws.binaryType='arraybuffer';w.b=new Uint8Array(0);const T=setTimeout(()=>{if(!w.ok)try{ws.close()}catch(e){}},9000);
   ws.onopen=()=>{if(w.ws===ws)put(w,pk(16,[0,4,77,81,84,84,4,w.lg?194:2,0,75,...st1('dg'+rid(18)),...(w.lg?[...st1(w.lg[0]),...st1(w.lg[1])]:[])]))};ws.onmessage=e=>{if(w.ws===ws&&e.data instanceof ArrayBuffer)eat(w,new Uint8Array(e.data))};ws.onerror=()=>{};
   // обрыв: пробуем снова, с каждым разом реже
   ws.onclose=()=>{clearTimeout(T);if(w.ws!==ws)return;w.ws=null;w.n=w.ok?1:w.n+1;w.ok=0;w.at=now()+[0,4e3,15e3,6e4,24e4][Math.min(w.n,4)]*(.8+Math.random()*.4)}}
  function drop(w){const s=w.ws;w.ws=null;w.ok=0;w.n=1;w.at=now()+500;try{s.close()}catch(e){}}
  function eat(w,d){w.rx=now();const b=new Uint8Array(w.b.length+d.length);b.set(w.b);b.set(d,w.b.length);if(b.length>3e5){drop(w);return}let p=0;
   while(b.length-p>1){let n=0,m=1,i=p+1,x=128;while(x&128&&i<b.length&&i<p+5){x=b[i++];n+=(x&127)*m;m*=128}if(x&128||i+n>b.length)break;const h=b[p],q=b.subarray(i,i+n);p=i+n;
    if(h>>4===2){if(q[1]){drop(w);w.n=3;w.at=now()+6e4;return}w.ok=1;w.n=0;w.pg=now();subs(w,[...SUB]);who(1,w);if(my)say(1)}
    else if(h>>4===3){const L=q[0]<<8|q[1],k=2+L+(h&6?2:0);if(k<=n)got(td.decode(q.subarray(2,2+L)),td.decode(q.subarray(k)))}}
   w.b=b.slice(p)}
  const pub=(t,x,w)=>{const d=pk(48,[...st1(TOP+t),...te.encode(x)]);for(const q of w?[w]:W)if(q.ok)put(q,d)},sub=t=>{if(SUB.has(t))return;SUB.add(t);for(const w of W)if(w.ok)subs(w,[t])},unsub=t=>{if(!t||t==='r'||!SUB.delete(t))return;for(const w of W)if(w.ok)put(w,pk(162,[0,2,...st1(TOP+t)]))};
  // «я в игре», а с q ещё и «какие комнаты открыты?»: на это хозяева комнат отвечают сразу
  function who(q,w){whoT=now();pub('r',JSON.stringify(q?{w:SID,q:qn=qn%999+1}:{w:SID}),w)}
  function start(){on=1;for(const w of W)if(!w.ws&&!w.at)dial(w)}
  function stop(){on=0;warm=0;for(const w of W){const s=w.ws;w.ws=null;w.ok=0;w.n=0;w.at=0;if(s)try{s.close()}catch(e){}}RM.clear();ON.clear();cardOff()}
  // одно и то же приходит с нескольких серверов: слушаем первое
  function got(tp,x){if(tp.slice(0,TOP.length)!==TOP||x.length>2600)return;const k=tp+x,t=now();if(SEEN.get(k)>t-15e3)return;SEEN.set(k,t);if(SEEN.size>400)for(const[q,a]of SEEN)if(a<t-15e3||SEEN.size>380)SEEN.delete(q);if(++rate>80)return;
   let m;try{m=JSON.parse(x)}catch(e){return}if(!m||typeof m!=='object')return;tp=tp.slice(TOP.length);const c=tp.charAt(0);if(c==='r'||c==='c')heard(tp,m);else if(c==='j')ask(tp,m);else if(c==='a'){const f=WAIT.get(tp);if(f)f(m)}}
  async function heard(tp,m){if(typeof m.w==='string'){const q=m.w.slice(0,16);if(q===SID)return;if(ON.has(q)||ON.size<900)ON.set(q,now());if(m.q){if(my&&tp===my.tp)say();else if(tp==='r'&&!hiT&&Math.random()*ON.size<20)hiT=setTimeout(()=>{hiT=0;if(live()&&now()-whoT>4e3)who(0)},300+Math.random()*2500)}return}
   if(typeof m.b!=='string'||typeof m.p!=='string'||typeof m.s!=='string'||m.p.length>100)return;let o;try{o=JSON.parse(m.b)}catch(e){return}if(!o||typeof o.i!=='string'||my&&o.i===my.i)return;let q=RM.get(o.i);if(q&&!(o.a>q.a)||!q&&RM.size>=90)return;
   try{if(await hash(m.p)!==o.i||!await SB.verify(SH,await SB.importKey('raw',un(m.p),EC('ECDSA'),false,['verify']),un(m.s),te.encode(m.b)))return}catch(e){return}
   q=RM.get(o.i);if(q&&!(o.a>q.a))return;const t=now(),r={i:o.i,a:+o.a||0,x:lim(o.x,0,2),at:t,t0:q&&!q.x?q.t0:t,tp,k:cut(o.k,100),n:cut(o.n,18)||'Игрок',c:lim(o.c,0,CL.length-1),s:o.s?1:0,l:lim(o.l,1,MAXLV),q:lim(o.q,1,MAXP),w:lim(o.w,0,3),f:lim(o.f,0,80),m:lim(o.m,0,2),t:lim(o.t,0,15),g:lim(o.g,0,1e4)};
   RM.set(o.i,r);if(!r.x&&(!q||q.x)&&tp==='r')fresh(r)}
  const rooms=()=>[...RM.values()].filter(r=>!r.x&&r.tp==='r').sort((a,b)=>(b.g===GAMEV)-(a.g===GAMEV)||(b.q<MAXP)-(a.q<MAXP)||b.t0-a.t0),mayIn=r=>r.g===GAMEV&&r.q<MAXP;
  // ---- своя комната ----
  const desc=()=>{const v=MP.place();return{g:GAMEV,n:MP.name(),c:S?S.c:0,s:S&&S.app&&S.app.g==='f'?1:0,l:S?S.lv||1:1,q:Math.min(MAXP,1+MP.friends().length),w:Math.max(0,PLC.indexOf(v)),f:v==='dungeon'?views.dungeon.F:0,m:v==='dungeon'?runMd():0,t:net?net.nat|(net.v6?4:0)|(net.mid?8:0):0}},
   sign=async(R,o)=>{const b=JSON.stringify(o);return JSON.stringify({b,p:R.sg.p,s:b64(await SB.sign(SH,R.sg.k,te.encode(b)))})};
  // x 1: комната закрыта, 2: спрятана из списка, но те, кто в ней был, могут вернуться
  async function say(f,x){const R=my;if(!R||R.hid&&!x)return;const t=now();if(!f&&t-R.t<3000){R.more=1;return}R.t=t;R.more=0;const d=desc();R.key=JSON.stringify(d);
   try{pub(R.tp,await sign(R,x?{i:R.i,a:++R.a,x}:Object.assign({i:R.i,a:++R.a,k:R.dh.p},d)))}catch(e){}}
  async function open(shut){if(my||jn||find||busy||!OK)return;busy='Открываю комнату…';bad=null;draw();try{if(!MP.lan)await MP.openLan(1);if(!MP.lan||!MP.lan.host)return;
    const sg=await pair('ECDSA',['sign','verify']),dh=await pair('ECDH',['deriveBits']),R={sg,dh,a:0,t:-1e9,i:await hash(sg.p),tp:'r',sc:'',code:'',ask:new Map(),ban:new Set(),ln:new Map(),wait:0,n:0,hid:0};R.bye=await sign(R,{i:R.i,a:1e9,x:1});if(shut){R.code=mkCode();Object.assign(R,await codeOf(R.code))}
    if(!MP.lan||!MP.lan.host)return;my=R;sub('j/'+R.i);if(shut)sub(R.tp);if(SET.rooms===false){SET.rooms=true;saveSet()}if(!on)start();else for(const w of W)if(!w.ws)dial(w);busy='';draw();sfx('gate');toast(shut?`Комната открыта. Код для друзей: ${shCode(R.code)}`:'Комната открыта. Её видят все, кто сейчас в игре');await probe();say(1)}
   catch(e){toast('Комнату открыть не получилось: '+String(e&&e.message||e).slice(0,90))}finally{busy='';draw()}}
  async function close(){const R=my;if(!R)return;pub(R.tp,R.bye);unsub('j/'+R.i);unsub(R.tp);my=null;draw()}
  // какая у нас сеть: один раз узнаём, пропустит ли она прямое соединение
  async function probe(){if(net&&now()-net.t<3e5||probing)return;probing=1;try{const q=await FAR.probe();net=Object.assign({t:now()},q)}catch(e){}probing=0;draw()}
  // гость просится: проверяем, соединяемся и впускаем в ту же игру, где друзья по Wi‑Fi
  async function ask(tp,m){const R=my;if(!R||tp!=='j/'+R.i||typeof m.k!=='string'||m.k.length>100||typeof m.z!=='string'||m.z.length>1600)return;const G=R.ask.get(m.k);if(G){if(G.z)pub('a/'+G.g,JSON.stringify({z:G.z,c:m.c|0}));return}
   if(R.ask.size>240||R.n>15)return;R.n++;const q={g:'',z:''};R.ask.set(m.k,q);let key,o;try{key=await both(R.dh.k,m.k,R.i+R.sc);o=await unlock(key,m.z);q.g=await hash(m.k)}catch(e){return}
   const tell=async a=>{q.z=await lock(key,a);pub('a/'+q.g,JSON.stringify({z:q.z}))},F=FAR.read(o.o),ips=F?F.L.filter(c=>c.s===1||c.ip.includes(':')).map(c=>c.ip):[];ips.push('w'+cut(o.w,16));
   if((o.g|0)!==GAMEV||!F)return tell({no:'ver'});if(ips.some(i=>R.ban.has(i)))return tell({no:'ban'});if(MP.friends().length>=MAXP-1)return tell({no:'full'});if(R.wait>5)return tell({no:'busy'});
   R.wait++;let l=null;try{l=await FAR.reply(o.o);if(my===R){await tell({a:l.code});const s=await l.up(3e4);if(my!==R||!MP.lan||!MP.lan.host)s.close(4000);else{FAR.pipe(s,MP.lan.url,id=>R.ln.set(id,{s,ips}));tip1('rmkick','Игрок входит в вашу комнату. Убрать его можно в окне «Играть вместе»')}}else l.off()}catch(e){if(!q.z)try{await tell({no:'err'})}catch(_){}}R.wait--}
  const can=id=>!!(my&&my.ln.has(id));
  function kick(id){const l=my&&my.ln.get(id);if(!l)return;l.ips.forEach(i=>my.ban.add(i));my.ln.delete(id);l.s.close(4006);sfx('click')}
  // ---- вход в чужую комнату ----
  const NO={ver:'У хозяина комнаты другая версия игры. Поставьте одинаковые',ban:'Хозяин комнаты вас больше не пускает',full:'В комнате уже десять героев',busy:'В комнату сейчас входят другие игроки. Попробуйте через минуту'};
  async function join(r,q){if(jn||my||MP.lan||!OK||!r)return 0;const J=jn={r,st:0};bad=null;cardOff();draw();let l=null,tp='',iv=0,ok=0;const die=t=>new Error(t);
   try{l=J.l=await FAR.invite();if(jn!==J)throw die('');J.st=1;draw();for(let k=0;k<20&&!live();k++)await wait(250);if(!live())throw die('Список комнат не отвечает. Проверьте Интернет');
    const dh=await pair('ECDH',['deriveBits']),key=await both(dh.k,r.k,r.i+(r.sc||'')),z=await lock(key,{g:GAMEV,n:MP.name(),c:S.c,l:S.lv||1,w:SID,o:l.code});tp='a/'+await hash(dh.p);sub(tp);
    // заявку повторяем, пока хозяин не ответит: одно сообщение может потеряться
    const an=await new Promise((yes,no)=>{let n=0;J.no=()=>no(die(''));const f=()=>{if(n>6)no(die('Хозяин комнаты не отвечает. Возможно, комната уже закрыта'));else pub('j/'+r.i,JSON.stringify({k:dh.p,z,c:n++}))};WAIT.set(tp,async m=>{try{yes(await unlock(key,m.z))}catch(e){}});iv=setInterval(f,2500);setTimeout(f,200)});clearInterval(iv);
    if(jn!==J)throw die('');if(!an.a)throw die(NO[an.no]||'Хозяин комнаты сейчас не может вас принять');J.st=2;draw();await l.take(an.a);const s=await l.up(25e3);if(jn!==J){s.close();throw die('')}
    ok=await MP.enter(s,{i:r.i,n:r.n,r})}
   catch(e){if(l&&!ok)l.off();const t=String(e&&e.message||e).slice(0,140);if(jn===J&&!q)bad={r,far:e&&e.far,t:t.charAt(0).toUpperCase()+t.slice(1)}}
   clearInterval(iv);if(tp){unsub(tp);WAIT.delete(tp)}if(jn===J)jn=null;draw();return ok}
  function cancel(){const J=jn;jn=null;if(J){if(J.l)J.l.off();if(J.no)J.no()}find=null;draw()}
  // закрытая комната: слушаем место, которое знает только тот, у кого есть код
  async function byCode(t){const c=okCode(t);if(!c){toast('Код состоит из шести букв и цифр, например KM7 2PR');return}if(jn||my||MP.lan||find)return;bad=null;const F=find={c};draw();if(!on)start();
   try{const q=await codeOf(c);sub(q.tp);let r=null;for(let k=0;k<44&&find===F&&!r;k++){if(k%8===0&&live())pub(q.tp,JSON.stringify({w:SID,q:1,c:k}));await wait(250);r=[...RM.values()].find(x=>x.tp===q.tp&&!x.x)}unsub(q.tp);
    if(find!==F)return;find=null;if(!r){bad={t:live()?'Комнаты с таким кодом сейчас нет. Проверьте код у друга':'Список комнат не отвечает. Проверьте Интернет'};draw();return}r.sc=q.sc;join(r)}catch(e){if(find===F)find=null;draw()}}
  // связь с комнатой прервалась: сами возвращаемся, пока она открыта
  function lost(R,code){if(code===4000||code===4006){toast(code===4006?'Хозяин комнаты убрал вас из игры':'Комната закрыта');return}toast('Связь с комнатой пропала. Возвращаюсь');const k=++back;(async()=>{for(let i=0;i<3;i++){await wait(1500+i*2500);if(back!==k||MP.lan||my||jn)return;const r=RM.get(R.i);if(r&&r.x===1)break;if(await join(Object.assign({},R.r,r&&!r.x?r:{},{sc:R.r.sc}),1)){toast('Связь вернулась');return}}if(back===k&&!MP.lan){toast('Вернуться в комнату не получилось');draw()}})()}
  // ---- карточка: кто-то открыл комнату ----
  const cel=document.createElement('div');cel.id='rmc';cel.className='pn';document.querySelector('#stage').appendChild(cel);
  const quiet=()=>S&&(cur===views.city||cur===views.home)&&!P.dead&&!MP.lan&&!MP.grp&&!jn&&!my&&!find&&!busy&&!paused&&!LDN&&!MP.card&&!document.body.classList.contains('dmode')&&!document.querySelector('#modal.on,#inv.on,#crw.on,#vend.on,#mg,#tcall.on,#acall.on,#call.on,#bigmap.on');
  function fresh(r){if(seenR&&now()-seenR>6e3&&mayIn(r)&&!card)card={r,t:now()}}
  function cardOff(){if(card&&card.on)cel.classList.remove('on');card=null}
  function cardGo(y){const c=card;cardOff();sfx('click');if(!y||!c)return;MP.together(1);const r=c.r&&RM.get(c.r.i);if(r&&!r.x)join(r)}
  function cardTick(t){if(seenR&&!sum&&t-seenR>5e3){sum=1;if(!card&&rooms().filter(mayIn).length)card={t}}if(!card)return;
   if(card.on){if(t-card.on>16e3||!quiet()||card.r&&(!RM.get(card.r.i)||RM.get(card.r.i).x))cardOff();return}
   if(t-card.t>9e4){card=null;return}if(!quiet()||t-cardAt<45e3||ownT<12)return;const L=rooms().filter(mayIn),r=card.r&&RM.get(card.r.i);if(card.r&&(!r||r.x||!mayIn(r))||!L.length){card=null;return}
   const one=r||(L.length===1?L[0]:null),c=one?CL[one.c]:null;card.on=cardAt=t;card.r=one;cel.style.setProperty('--c',one?hx(c.col):'#a87a30');cel.innerHTML=`<i>${one?svg(c.ic):PPL}</i><p>${one?`<b>${esc(one.n)}</b> ${r?'открывает комнату':'ждёт в комнате'}<em>${clsN(c,{g:one.s?'f':'m'})}, ${one.l} ур. · ${pl(one)}</em>`:`<b>Открытых комнат: ${L.length}</b><em>Можно войти и играть вместе</em>`}</p><div class="cb"><button class="btn" tabindex="-1">${one?'Войти':'Посмотреть'}<kbd>Y</kbd></button><button class="btn ghost" tabindex="-1">Позже<kbd>N</kbd></button></div><u></u>`;
   const B=cel.querySelectorAll('button');B[0].onclick=()=>cardGo(1);B[1].onclick=()=>cardGo(0);cel.classList.remove('on');void cel.offsetWidth;cel.classList.add('on');sfx('quest')}
  addEventListener('keydown',e=>{if(!card||!card.on||e.repeat||e.target.tagName==='INPUT'||!quiet())return;if(e.code==='KeyY')cardGo(1);else if(e.code==='KeyN')cardGo(0)});
  // ---- дважды в секунду, даже когда окно игры закрыто другим ----
  let bk=-1;function tick(){const t=now();if(!OK)return;if(SET.rooms===false){if(on&&!my)stop();badge(0);return}
   // игра давно свёрнута: отключаемся, чтобы не тратить заряд. Комнату при этом держим
   if(document.hidden&&!my&&!jn){if((hid+=.5)>120&&on)stop()}else hid=0;
   if(!on){if(S&&cur&&cur.walk&&!LDN&&!document.hidden&&navigator.onLine!==false&&(warm+=.5)>3)start();return}
   rate=0;if(S&&cur&&cur.walk)ownT+=.5;if(!seenR&&live())seenR=t;const k=Math.max(1,ON.size/60);
   // раз в полминуты проверяем связь с каждым сервером. Не ответил на прошлую проверку: соединяемся заново
   for(const w of W)if(!w.ws){if(w.at&&t>w.at&&navigator.onLine!==false)dial(w)}else if(w.ok&&t-w.pg>3e4){if(w.rx<w.pg)drop(w);else{w.pg=t;put(w,pk(192,[]))}}
   if(live()&&t-whoT>6e4*k)who(0);for(const[i,r]of RM)if(t-r.at>(r.x?6e5:8e4))RM.delete(i);for(const[i,a]of ON)if(t-a>14e4*k)ON.delete(i);
   if(my){const R=my;if(!MP.lan||!MP.lan.host)close();else{if(t-(R.nt||0)>3e4){R.nt=t;R.n=0}if(R.more&&t-R.t>3000||t-R.t>3e4||t-R.t>4000&&JSON.stringify(desc())!==R.key)say(1);for(const[id,l]of R.ln)if(MP._gp.has(id))l.t=t;else if(t-(l.t=l.t||t)>8e3)R.ln.delete(id)}}
   cardTick(t);badge(MP.lan?0:rooms().filter(mayIn).length)}
  setInterval(()=>{try{tick()}catch(e){console.warn(e)}},500);
  // число открытых комнат на кнопке «Вместе»
  function badge(n){if(n===bk)return;bk=n;const b=$('#mfr'),m=$('#mtog');if(!b)return;let i=b.querySelector('.rmb');if(!i){i=document.createElement('i');i.className='rmb';b.appendChild(i)}i.textContent=n>9?'9':String(n);i.classList.toggle('on',n>0);b.title=n?`Играть вместе (O). Открытых комнат: ${n}`:'Играть вместе (O)';if(n)m.setAttribute('data-rm',n>9?'9':String(n));else m.removeAttribute('data-rm')}
  // ---- окно «Играть вместе», вкладка «Комнаты» ----
  const PPL='<svg viewBox="0 0 24 24"><circle cx="8.5" cy="8" r="3.6"/><path d="M1.5 20c0-3.9 3.1-6.4 7-6.4s7 2.5 7 6.4z"/><path d="M15.2 11.6a3.4 3.4 0 1 0-1.3-6.5 5.6 5.6 0 0 1 0 5.9c.4.3.8.5 1.3.6zM17.4 20h5.1c0-3.6-2.5-5.9-6-6.2 1 1.6 1.2 4 .9 6.2z"/></svg>',draw=()=>MP.redraw(),
   pl=r=>r.w===2?`${biome(Math.max(1,r.f)).n}, этаж ${r.f}${r.m?', '+RMN[r.m].toLowerCase():''}`:['в столице','у себя дома','','на арене'][r.w],
   HARD='Так бывает, если мобильный оператор или роутер не пропускает прямое соединение. Помогает другая сеть: домашний Wi‑Fi вместо мобильного Интернета или наоборот.',
   // у обоих «жёсткая» сеть и нет посредника: скорее всего, не соединимся. Честно говорим об этом заранее, но войти не запрещаем
   tight=r=>net&&(r.t&3)===2&&net.nat===2&&!(r.t&4&&net.v6)&&!(r.t&8)&&!net.mid;
  const row=r=>{const c=CL[r.c],no=r.g!==GAMEV?r.g>GAMEV?'нужна новая версия':'старая версия':r.q>=MAXP?'мест нет':'';return`<div class="tgr rmr" style="--c:${hx(c.col)}"><i class="rmi">${svg(c.ic)}</i><div><b>${esc(r.n)}</b><span>${clsN(c,{g:r.s?'f':'m'})}, ${r.l} ур. · ${pl(r)}${tight(r)?' · сеть может не пустить':''}</span></div><em>${PPL}${r.q}/${MAXP}</em>${no?`<span class="rmx">${no}</span>`:`<button class="btn" data-rm="${esc(r.i)}">Войти</button>`}</div>`};
  // игры в той же сети Wi‑Fi видны и без Интернета. Если комната этого героя уже есть в списке, второй раз её не показываем
  const WF='<svg viewBox="0 0 24 24"><circle cx="12" cy="18" r="2.2"/><path d="M6.6 13.4a8 8 0 0 1 10.8 0l1.7-1.9a10.5 10.5 0 0 0-14.2 0zM2.9 9.2a13.6 13.6 0 0 1 18.2 0l1.7-1.9a16.1 16.1 0 0 0-21.6 0z"/></svg>',
   nrow=g=>`<div class="tgr rmr" style="--c:#6fb4e8"><i class="rmi">${WF}</i><div><b>${esc(g.n)}</b><span>Рядом, в вашей сети Wi‑Fi</span></div><em>${PPL}${g.q}/${MAXP}</em><button class="btn" data-n="${g.i}">Войти</button></div>`;
  function page(host,near){
   if(jn)return`<div class="rmj"><p>Вхожу в комнату героя <b>${esc(jn.r.n)}</b></p>${['Проверяю сеть','Жду ответа хозяина','Соединяю игры'].map((t,i)=>`<div class="rms${i<jn.st?' ok':i===jn.st?' now':''}"><i></i>${t}</div>`).join('')}<p class="sm dim">Обычно хватает десяти секунд.</p><div class="tgb"><button class="btn ghost" data-a="rx">Отменить</button></div></div>`;
   if(bad)return`<div class="rmj"><p class="tgw">${esc(bad.t)}</p>${bad.far?`<p>${HARD}</p>`:''}<div class="tgb">${bad.r?'<button class="btn" data-a="rr">Попробовать ещё раз</button>':''}<button class="btn ghost" data-a="rb">К списку комнат</button></div></div>`;
   if(busy)return`<p class="tgw">${esc(busy)}</p>`;if(find)return`<p class="tgw">Ищу комнату ${shCode(find.c)}…</p><div class="tgb"><button class="btn ghost" data-a="rx">Отменить</button></div>`;
   if(SET.rooms===false)return'<p>Комнаты выключены в настройках. Вы не видите чужие комнаты, а другие не видят, что вы в игре.</p><div class="tgb"><button class="btn" data-a="rs">Включить комнаты</button></div>';
   const L=rooms(),n=ON.size,ok=live(),dn=!ok&&W.every(w=>w.n>0),N=(near||[]).map((g,i)=>({n:cut(g.name,18)||'Игра',i,q:lim(g.n,1,MAXP)})).filter(g=>!L.some(r=>r.n===g.n));
   return`<div class="rmo ${ok?'on':dn?'bad':''}"><i></i><span>${ok?n?`Сейчас в игре ещё ${n} ${ruN(n,'игрок','игрока','игроков')}`:'Вы в сети. Других игроков пока не видно':dn?'Список комнат не открывается. Проверьте Интернет':'Подключаюсь к списку комнат…'}</span>${dn?'<button class="btn ghost sm" data-a="rn">Ещё раз</button>':''}</div>`
    +`<div class="rml">${L.length||N.length?N.map(nrow).join('')+L.map(row).join(''):`<p class="dim">${ok?'Открытых комнат нет.'+(host?' Создайте свою: её сразу увидят все, кто в игре.':''):'Здесь появятся комнаты других игроков.'}</p>`}</div>`
    +(host?`<div class="tgb"><button class="btn" data-a="ro">Создать комнату</button><button class="btn ghost" data-a="rc">Комната по коду</button></div><p class="sm dim">Комнату видят все, кто сейчас в игре, и входят одной кнопкой. Комнату по коду видит только тот, кому вы сказали код.</p>`:'<p class="sm dim">Войти в комнату можно и отсюда. Свою комнату открывают в установленной игре: на Windows или Android.</p>')
    +`<div class="sec">Есть код от друга?</div><div class="tgi"><input id="tgk" placeholder="Код комнаты, например KM7 2PR" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go"><button class="btn ghost" data-a="rk">Войти</button></div><p class="sm dim">Игры соединяются напрямую, поэтому участники одной комнаты могут узнать сетевой адрес друг друга.</p>`}
  // верх окна у хозяина
  function head(){if(!my)return'';const st=live()?'':'<p class="sm" style="color:#ffb27a">Нет связи со списком комнат: пока новые игроки войти не смогут. Подключаюсь снова…</p>',sl=net&&net.nat===2&&!net.v6&&!net.mid?'<p class="sm dim">Ваша сеть пропускает не всех. Если друг не может войти, помогает другая сеть: домашний Wi‑Fi вместо мобильного Интернета или наоборот.</p>':'';
   return(my.code?`<p><b>Ваша комната открыта по коду.</b> Друг открывает «Играть вместе» и вводит код внизу списка комнат.</p><p class="tga"><b class="rmc6">${shCode(my.code)}</b></p><div class="tgb"><button class="btn ghost" data-a="ry">Скопировать код</button></div>`:my.hid?'<p><b>Комната спрятана.</b> Те, кто уже вошёл, играют с вами. Новые игроки её не видят.</p><div class="tgb"><button class="btn ghost" data-a="rh">Показать всем</button></div>':'<p><b>Ваша комната открыта.</b> Её видят все, кто сейчас в игре, и входят одной кнопкой.</p><div class="tgb"><button class="btn ghost" data-a="rh">Спрятать из списка</button></div>')+st+sl}
  async function copy(){const t=shCode(my.code);let ok=1;try{await navigator.clipboard.writeText(t)}catch(e){ok=0}toast(ok?'Код скопирован':'Код комнаты: '+t)}
  function act(a){if(a==='ro')open(0);if(a==='rc')open(1);if(a==='rx'){sfx('click');cancel()}if(a==='rr'){const r=bad&&bad.r;bad=null;if(r){const q=RM.get(r.i);join(q&&!q.x?Object.assign({},q,{sc:r.sc}):r)}}if(a==='rb'){bad=null;sfx('click');draw()}if(a==='rk')byCode($('#tgk').value);if(a==='rn'){for(const w of W){w.n=0;if(!w.ws)dial(w)}on=1;draw()}if(a==='rs'){SET.rooms=true;saveSet();start();draw()}if(a==='ry')copy();if(a==='rh'&&my){if(my.hid){my.hid=0;say(1)}else{my.hid=1;say(1,2)}sfx('click');draw()}}
  addEventListener('online',()=>{if(on)for(const w of W)if(!w.ws){w.n=0;dial(w)}});
  // игру закрывают: прощальное объявление подписано заранее, подписать новое уже не успеем
  addEventListener('pagehide',()=>{if(my)pub(my.tp,my.bye)});
  return{OK,W,RM,ON,BRK,tick,page,head,act,join:i=>join(RM.get(i)),byCode,can,kick,lost,open,close,cancel,probe,rooms,start,stop,look:()=>{if(!OK||SET.rooms===false||MP.lan&&!my)return;if(!on)start();else if(live()&&now()-whoT>8e3)who(1);probe()},get my(){return my},get jn(){return jn},get bad(){return bad},get net(){return net},get on(){return on},get card(){return card},live}})();
