# p_room.py <вход> <выход> : комнаты, которые видят все, кто в игре; посредник для «жёстких» сетей
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
R = lambda n: open(os.path.join(H, n), encoding='utf-8').read()
d = Doc(sys.argv[1], 'room')

# ---------- прямое соединение: посредник, вид сети, номер вошедшего игрока ----------
d.rep(" // Свой адрес в Интернете игра узнаёт у общедоступных серверов STUN, сама игра через них не идёт\n",
      " // Свой адрес в Интернете игра узнаёт у общедоступных серверов STUN, сама игра через них не идёт.\n"
      " // Если обе сети не пускают чужих, данные идут через посредника Open Relay Project (TURN). Он бесплатный и общий для всех, данные видит только шифром\n")
d.rep("'stun:stun.fitauto.ru:3478','stun:stun.telnyx.com:3478'],\n",
      "'stun:stun.fitauto.ru:3478','stun:stun.telnyx.com:3478'],\n"
      "   MID=['turn:staticauth.openrelay.metered.ca:80','turn:staticauth.openrelay.metered.ca:443?transport=tcp','turns:staticauth.openrelay.metered.ca:443?transport=tcp'],MKEY='openrelayprojectsecret',\n")
# пароль посредника считается по дате: берём с запасом в месяц, часы у игрока могут отставать
d.rep("  // пять байтов это семь букв и цифр: такой код мессенджеры не портят\n",
      "  // вход к посреднику: имя со сроком и подпись к нему. Срок с запасом в месяц: часы у игрока могут отставать\n"
      "  let mk=null;const mid=async()=>{if(!FAR.MID.length||!(window.crypto&&crypto.subtle&&window.TextEncoder))return[];try{const t=Math.floor(Date.now()/1000);if(!mk||mk.t<t){const E=new TextEncoder(),u=(t+2592000)+':dungeons',k=await crypto.subtle.importKey('raw',E.encode(MKEY),{name:'HMAC',hash:'SHA-1'},false,['sign']),s=await crypto.subtle.sign('HMAC',k,E.encode(u));mk={t:t+43200,u,c:btoa(String.fromCharCode(...new Uint8Array(s)))}}return[{urls:FAR.MID,username:mk.u,credential:mk.c}]}catch(e){return[]}};\n"
      "  // пять байтов это семь букв и цифр: такой код мессенджеры не портят\n")
d.rep("for(let k=b[i++]|0;k>0&&k<9&&i<b.length;k--)", "for(let k=b[i++]|0;k>0&&k<14&&i<b.length;k--)")
d.rep("o.L.push({s:h&1,p,ip:", "o.L.push({s:h&5,p,ip:")
# вид адреса: 0 местный, 1 внешний, 4 у посредника
d.rep("  const look=pc=>new Promise(ok=>{const L=[],end=()=>{clearTimeout(T);clearTimeout(q);pc.onicecandidate=null;ok(L)};let q=0;const T=setTimeout(end,FAR.ICE.length?9000:800);\n",
      "  // С посредником ждём ещё и его адрес, но не дольше трёх с половиной секунд\n"
      "  const look=pc=>new Promise(ok=>{const L=[],mw=FAR.MID.length,end=()=>{clearTimeout(T);clearTimeout(q);pc.onicecandidate=null;ok(L)};let q=0;const T=setTimeout(end,FAR.ICE.length||mw?9000:800);\n")
d.rep("typ (host|srflx)/i.exec(e.candidate.candidate);if(!m)return;const ip=m[1],w=ip.includes(':'),s=m[3].toLowerCase()==='srflx'?1:0,p=+m[2];",
      "typ (host|srflx|relay)/i.exec(e.candidate.candidate);if(!m)return;const ip=m[1],w=ip.includes(':'),y=m[3].toLowerCase(),s=y==='srflx'?1:y==='relay'?4:0,p=+m[2];")
d.rep(">=(s?3:2))return;L.push({s,ip,p});if(s&&!q)q=setTimeout(end,1200)}});",
      ">=(s===1?3:2))return;L.push({s,ip,p});if(s===4){clearTimeout(q);q=setTimeout(end,L.some(x=>x.s===1)?350:1500)}else if(s&&!q)q=setTimeout(end,mw?3500:1200)}});\n"
      "  // какая у нас сеть: 1 обычная, 2 «жёсткая» (для каждого адресата новый порт), 3 наружу не пускает. v6: есть адрес IPv6, mid: доступен посредник\n"
      "  const kind=L=>{const m=new Map();for(const x of L)if(x.s===1&&!x.ip.includes(':'))m.set(x.ip,(m.get(x.ip)||0)+1);return{nat:!m.size?3:[...m.values()].some(n=>n>1)?2:1,v6:L.some(x=>x.s!==4&&x.ip.includes(':'))?1:0,mid:L.some(x=>x.s===4)?1:0}};")
d.rep("candidate:`candidate:${++n} 1 udp ${(c.s?1685987071:2122260223)-i} ${c.ip} ${c.p} typ ${c.s?'srflx raddr 0.0.0.0 rport 0':'host'}`",
      "candidate:`candidate:${++n} 1 udp ${(c.s===4?16777215:c.s?1685987071:2122260223)-i} ${c.ip} ${c.p} typ ${c.s?(c.s===4?'relay':'srflx')+' raddr 0.0.0.0 rport 0':'host'}`")
d.rep("  function link(){const pc=new RTC({iceServers:FAR.ICE.length?[{urls:FAR.ICE}]:[]}),",
      "  function link(ex){const pc=new RTC({iceServers:[...(FAR.ICE.length?[{urls:FAR.ICE}]:[]),...ex]}),")
d.rep("  return{ok:!!RTC,ICE,read,\n   async invite(){const l=link(),",
      "  return{ok:!!RTC,ICE,MID,read,\n"
      "   async probe(){const l=link(await mid());try{const G=look(l.pc);await l.pc.setLocalDescription(await l.pc.createOffer());return kind(await G)}finally{l.off()}},\n"
      "   async invite(){const l=link(await mid()),")
d.rep("async reply(t){const o=need(t,0),l=link(),of=", "async reply(t){const o=need(t,0),l=link(await mid()),of=")
d.rep("   pipe(s,url){const ws=new WebSocket(url),q=[];", "   // got: сюда приходит номер, который игра дала этому игроку\n   pipe(s,url,got){const ws=new WebSocket(url),q=[];")
d.rep("ws.onmessage=e=>{if(s.bufferedAmount<9e4||", "ws.onmessage=e=>{if(got&&/^\\{\"t\":\"me\"/.test(e.data)){try{got(String(JSON.parse(e.data).id))}catch(q){}got=null}if(s.bufferedAmount<9e4||")

# ---------- игра с друзьями ----------
d.rep("plan=null,card=null,fresh=0,gtT=0;\n  const peers=new Map()", "plan=null,card=null,fresh=0,gtT=0;\n  const peers=new Map()")
d.rep("finding=0,busy='',far=null,tgV=0,", "finding=0,busy='',far=null,tgV=ROOMTAB,")
d.rep(" const MP=(()=>{let room=null,", " const ROOMTAB=2;\n const MP=(()=>{let room=null,")
d.rep("  function together(){busy='';tgT=0;near=[];if(far)tgV=1;modal('Играть вместе'", "  function together(v){busy='';tgT=0;near=[];if(far)tgV=1;else if(v||!L0())tgV=ROOMTAB;ROOMS.look();modal('Играть вместе'")
# чат с незнакомыми: без ссылок и без потока сообщений
d.rep("const say1=(p,r,k,chn)=>{if(r.say&&typeof r.say.t==='string'&&seenSay.get(k)!==r.say.i){const first=!seenSay.has(k)&&!p.hi;seenSay.set(k,r.say.i);if(!first)addMsg(chn,p.nm,r.say.t,0)}};",
      "const say1=(p,r,k,chn)=>{if(r.say&&typeof r.say.t==='string'&&seenSay.get(k)!==r.say.i){const first=!seenSay.has(k)&&!p.hi,t=performance.now();seenSay.set(k,r.say.i);if(first||t-(p.sayT||-1e4)<700)return;p.sayT=t;addMsg(chn,p.nm,lan&&(lan.rm||ROOMS.my)?r.say.t.replace(/(https?:\\/\\/|www\\.|t\\.me\\/)\\S*|\\S+\\.(ru|com|net|org|me|io|xyz|link|site|online|top)(\\/\\S*)?/gi,'(ссылка)'):r.say.t,0)}};")
# окно: строка героя с кнопкой «Убрать» у хозяина комнаты
d.rep(":TRD.can(p)?`<button class=\"btn\" data-go=\"${esc(p.peer)}\">Обмен</button>`:''}</div>`).join('')",
      ":TRD.can(p)?`<button class=\"btn\" data-go=\"${esc(p.peer)}\">Обмен</button>`:''}${ROOMS.can(p.peer)?`<button class=\"btn bad\" data-kick=\"${esc(p.peer)}\">Убрать</button>`:''}</div>`).join('')")
d.rep("   else if(lan){const a=(lan.ips||[]).map(i=>lan.port===47800?i:i+':'+lan.port);\n    h=lan.host?(far?",
      "   else if(lan&&(lan.rm||ROOMS.my)){const a=(lan.ips||[])[0],n=1+fr.length;\n"
      "    h=(lan.rm?`<p><b>Вы в комнате героя ${esc(lan.rm.n)}.</b> Игры соединены напрямую через Интернет.</p>`:ROOMS.head()+(lan.phone?'<p class=\"sm dim\">Не сворачивайте игру: пока она свёрнута, друзья не могут играть с вами.</p>':''))\n"
      "     +`<div class=\"sec\">Герои: ${n} из 10</div>${list||'<p class=\"dim\">Пока никого. Как только игрок войдёт, он появится здесь.</p>'}${a?`<p class=\"sm dim\">Друзья в вашей сети Wi‑Fi видят эту игру и без Интернета. Адрес для ручного входа: ${esc(lan.port===47800?a:a+':'+lan.port)}</p>`:''}<div class=\"tgb\"><button class=\"btn bad\" data-a=\"out\">${lan.rm?'Выйти из комнаты':'Закрыть комнату'}</button></div>`}\n"
      "   else if(lan){const a=(lan.ips||[]).map(i=>lan.port===47800?i:i+':'+lan.port);\n    h=lan.host?(far?")
d.rep("${lan.host&&FAR.ok&&!far?farHost():''}<div class=\"tgb\">",
      "${lan.host&&ROOMS.OK&&!far?'<div class=\"sec\">Пустить всех, кто в игре?</div><p>Откройте комнату: её увидят все игроки и войдут одной кнопкой.</p><div class=\"tgb\"><button class=\"btn\" data-a=\"ro\">Открыть комнату</button><button class=\"btn ghost\" data-a=\"rc\">Комната по коду</button></div>':''}${lan.host&&FAR.ok&&!far?farHost():''}<div class=\"tgb\">")
d.rep("   else if(L0()||ONLINE){h=!ONLINE?FAR.ok&&L0()?`<div class=\"tabs tgt\"><button data-a=\"v0\"${tgV?'':' class=\"on\"'}>Рядом, по Wi‑Fi</button><button data-a=\"v1\"${tgV?' class=\"on\"':''}>Далеко, через Интернет</button></div>`:'':",
      "   else if(L0()||ONLINE){if(tgV===2&&!ROOMS.OK)tgV=0;h=!ONLINE?FAR.ok&&L0()?`<div class=\"tabs tgt\">${ROOMS.OK?`<button data-a=\"v2\"${tgV===2?' class=\"on\"':''}>Комнаты</button>`:''}<button data-a=\"v0\"${tgV?'':' class=\"on\"'}>По Wi‑Fi</button><button data-a=\"v1\"${tgV===1?' class=\"on\"':''}>Через сообщение</button></div>`:'':")
d.rep("    if(tgV&&FAR.ok&&L0()&&!ONLINE)h+=farPage();", "    if(tgV===2&&L0()&&!ONLINE)h+=ROOMS.page(1);else if(tgV&&FAR.ok&&L0()&&!ONLINE)h+=farPage();")
d.rep("   else h='<p>По Wi‑Fi можно играть в установленной игре:", "   else if(ROOMS.OK)h=ROOMS.page(0);\n   else h='<p>По Wi‑Fi можно играть в установленной игре:")
d.rep("const F=[['#tgi',byAddr],['#tgc',byCode],['#tfa',farTake],['#tfj',farJoin]],", "const F=[['#tgi',byAddr],['#tgc',byCode],['#tfa',farTake],['#tfj',farJoin],['#tgk',ROOMS.byCode]],")
d.rep("el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const g=near[+b.dataset.n];if(g)joinLan(g.ip,g.port)});",
      "el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const g=near[+b.dataset.n];if(g)joinLan(g.ip,g.port)});el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{sfx('click');ROOMS.join(b.dataset.rm)});\n"
      "   el.querySelectorAll('[data-kick]').forEach(b=>b.onclick=()=>{const p=gp.get(b.dataset.kick);if(p)modal('Убрать игрока?',`<p>Герой <b>${esc(p.nm)}</b> выйдет из вашей комнаты и больше не сможет в неё войти.</p>`,[['Убрать',()=>{ROOMS.kick(p.peer);setTimeout(together,0)}],['Оставить',()=>setTimeout(together,0),'ghost']])});")
d.rep("if(a==='v0'||a==='v1'){tgV=+a[1];sfx('click');tgDraw()}", "if(a==='v0'||a==='v1'||a==='v2'){tgV=+a[1];sfx('click');tgDraw()}if(a.charAt(0)==='r'&&a!=='room')ROOMS.act(a);")
d.rep("Открой «Играть вместе», выбери «Далеко, через Интернет» и вставь туда это сообщение:", "Открой «Играть вместе», выбери «Через сообщение» и вставь туда это сообщение:")
d.rep("return'<p>Друг может быть в другом городе или в другой стране. Игры соединяются напрямую, другие программы не нужны.</p>", "return'<p>Запасной способ, если список комнат не открывается: игры соединяются по коду, который вы отправляете другу любым сообщением.</p>")
d.rep("  async function openLan(){if(busy||lan)return;", "  async function openLan(q){if(busy||lan)return;")
d.rep("addMsg('grp','','Игра открыта для друзей',0,1);toast('Игра открыта. Друг может войти')}", "addMsg('grp','','Игра открыта для друзей',0,1);if(q!==1)toast('Игра открыта. Друг может войти')}")
d.rep("toast(l&&l.host?'Игра закрыта для друзей':l&&l.net?", "toast(l&&l.host?rm?'Комната закрыта':'Игра закрыта для друзей':l&&(l.net||l.rm)?")
d.rep("  async function closeLan(){const l=lan,g=grp;lan=null;", "  async function closeLan(){const l=lan,g=grp,rm=ROOMS.my;if(rm)ROOMS.close();lan=null;")
d.rep("  function lost(code){const L=lan;if(!L)return;if(code===4000||L.far){", "  function lost(code){const L=lan;if(!L)return;if(L.rm){lan=null;ROOMS.lost(L.rm,code);renderChat();tgDraw();return}if(code===4000||L.far){")
d.rep("  let rcT=0;function renderChatLazy(dt)",
      "  // вошли в чужую комнату: s уже соединён с игрой хозяина\n"
      "  async function enter(s,rm){if(lan||far){s.close();return 0}const g=await NET.connect('',s);if(lan||far){g.leave();return 0}lan={host:0,far:1,rm};attach(g,lost);addMsg('grp','',`Вы вошли в комнату героя ${rm.n}`,0,1);sfx('gate');toast(`Вы в комнате героя ${rm.n}`);tgDraw();return 1}\n"
      "  let rcT=0;function renderChatLazy(dt)")
d.rep("push:()=>{if(!grp)return;lastG='';send()},get card(){return!!card}}})();\n",
      "push:()=>{if(!grp)return;lastG='';send()},get card(){return!!card},enter,redraw:tgDraw,place:vname,name:myName}})();\n" + R('room55.js'))
# ---------- настройки и значки ----------
d.rep("autofood:true,daynight:true},GSET", "autofood:true,daynight:true,rooms:true},GSET")
d.rep("${opt('autofood',false,'Блюдо только в сумку')}</div>",
      "${opt('autofood',false,'Блюдо только в сумку')}</div><div class=\"sec\">Игра через Интернет</div><div class=\"vrow\">${opt('rooms',true,'Комнаты вкл')}${opt('rooms',false,'Комнаты выкл')}</div><p class=\"sm dim\">Включено: вы видите комнаты других игроков, а они видят, что вы в игре.</p>")
d.rep("</style>", R('room55.css') + "</style>")
d.save(sys.argv[2])
