// проверка пересылки: вход, каналы, выход, ограничения, поиск игры
const {createRelay,announce,find,addresses,PROTO,FIND}=require('./electron/lan.js');const WebSocket=require('ws');
const W=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log((c?'ok  ':'BAD ')+n)};
function cl(port){const ws=new WebSocket('ws://127.0.0.1:'+port),c={ws,log:[],id:null,close:null};ws.on('open',()=>ws.send(JSON.stringify({t:'hi',p:PROTO})));ws.on('message',b=>{const m=JSON.parse(b);if(m.t==='me')c.id=m.id;c.log.push(m)});ws.on('close',(k,r)=>c.close=[k,String(r)]);c.s=o=>ws.send(JSON.stringify(o));c.in=()=>new Promise(r=>{const t=setInterval(()=>{if(c.id||c.close){clearInterval(t);r()}},5)});return c}
(async()=>{console.log('адреса',addresses());const R=createRelay({port:0});const port=await R.ready;
 const a=cl(port),b=cl(port);await a.in();await b.in();await W(50);
 T('у игроков разные номера',a.id&&b.id&&a.id!==b.id);T('первый видит второго',a.log.some(m=>m.t==='peers'&&m.p.some(q=>q[0]===b.id)));
 a.s({t:'p',c:'',d:{x:1}});await W(50);T('положение дошло',b.log.some(m=>m.t==='peers'&&m.c===''&&m.p.some(q=>q[0]===a.id&&q[1].x===1)));T('себе не приходит',!a.log.some(m=>m.p&&m.p.some(q=>q[0]===a.id)));
 a.s({t:'j',c:'grp-ab'});await W(30);a.s({t:'p',c:'grp-ab',d:{lead:1}});await W(30);const n0=b.log.length;T('чужая группа не видна',!b.log.some(m=>m.c==='grp-ab'));
 b.s({t:'p',c:'grp-ab',d:{hack:1}});await W(30);T('без входа в группу нельзя писать',!a.log.some(m=>m.c==='grp-ab'&&m.p.some(q=>q[1].hack)));
 b.s({t:'j',c:'grp-ab'});await W(30);T('вошедший сразу получает прежнее состояние',b.log.some(m=>m.c==='grp-ab'&&m.p.some(q=>q[0]===a.id&&q[1].lead===1)));
 b.s({t:'l',c:'grp-ab'});await W(30);T('выход из группы виден',a.log.some(m=>m.c==='grp-ab'&&m.x.includes(b.id)));
 a.s({t:'p',c:'../x',d:{}});a.ws.send('не json');a.ws.send(Buffer.from([1,2,3]));a.s([1]);a.s({t:'p',c:'',d:[1]});await W(30);T('мусор не роняет сервер',a.ws.readyState===1);
 const n1=b.log.length;for(let i=0;i<200;i++)a.s({t:'p',c:'',d:{i}});await W(100);const got=b.log.length-n1;T('частота ограничена: '+got,got<=90&&got>60);T('после превышения игрок остался',a.ws.readyState===1);
 await W(1000);for(let i=0;i<500;i++)a.s({t:'p',c:'',d:{i}});await W(150);T('наглый поток отключён '+JSON.stringify(a.close),a.close&&a.close[0]===4003);T('второй узнал об уходе',b.log.some(m=>m.c===''&&m.x&&m.x.includes(a.id)));
 const big=cl(port);await big.in();big.s({t:'p',c:'',d:{s:'x'.repeat(60000)}});await W(50);T('слишком большое сообщение отклонено '+JSON.stringify(big.close),!!big.close);
 const old=new WebSocket('ws://127.0.0.1:'+port);let oc=null;old.on('open',()=>old.send('{"t":"hi","p":99}'));old.on('close',(k,r)=>oc=k);await W(80);T('другая версия отклонена '+oc,oc===4004);
 const many=[];for(let i=0;i<12;i++)many.push(cl(port));await W(200);T('не больше 10 игроков: '+R.count()+', отказов '+many.filter(c=>c.close&&c.close[0]===4001).length,R.count()===10&&many.filter(c=>c.close&&c.close[0]===4001).length===3);
 let L=null;const stopF=find(l=>L=l),stopA=announce(()=>({name:'Лира',n:3,port:47800}));await W(900);T('игра найдена '+JSON.stringify(L),L&&L.length>0&&L[0].name==='Лира'&&L[0].n===3);stopA();await W(6500);T('и пропала после закрытия',L&&L.length===0);stopF();
 await R.close();await W(50);T('закрытие отключает всех',b.close!==null);
 const R1=createRelay({port:0}),p1=await R1.ready;let er=null;const R2=createRelay({port:p1});await R2.ready.catch(e=>er=e.code);T('занятый порт: '+er,er==='EADDRINUSE');await R1.close();
 console.log(ok+' ok, '+bad+' bad');process.exit(bad?1:0)})();
