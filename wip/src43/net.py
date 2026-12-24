# версия 43: игра через Интернет. Комната на своём сервере (cloud/), вход по коду из восьми цифр
import sys
src=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global src
    c=src.count(a);assert c==n,(n,c,a[:140]);src=src.replace(a,b)
# адрес сервера. Пусто: раздела «Через Интернет» в игре нет
rep(" // связь по Wi-Fi: те же действия, что у комнаты на странице Claude."," // адрес сервера для игры через Интернет, пусто: такой игры нет\n const ONLINE='';\n // связь по Wi-Fi и через Интернет: те же действия, что у комнаты на странице Claude.")
# причина отказа нужна окну, ping держит соединение живым, пока все стоят на месте
rep("T=setTimeout(()=>fail('Игра не отвечает. Проверьте адрес и сеть'),6000);\n  const fail=t=>{if(st)return;st=3;clearTimeout(T);try{ws&&ws.close()}catch(e){}no(new Error(t))};",
"far=/^wss:/.test(url)||url.startsWith(ONLINE||'-'),T=setTimeout(()=>fail(far?'Сервер не отвечает. Проверьте интернет':'Игра не отвечает. Проверьте адрес и сеть'),far?12000:6000);let beat=0;\n  const fail=(t,code)=>{if(st)return;st=3;clearTimeout(T);clearInterval(beat);try{ws&&ws.close()}catch(e){}no(Object.assign(new Error(t),{code}))};")
rep("async leave(){st=3;ws.close()}};\n  ws.onopen=()=>ws.send(JSON.stringify({t:'hi',p:1}));","async leave(){st=3;clearInterval(beat);ws.close()}};\n  ws.onopen=()=>{ws.send(JSON.stringify({t:'hi',p:1}));if(far)beat=setInterval(()=>{if(ws.readyState===1)ws.send('ping')},25000)};")
rep("ws.onclose=e=>{if(!st){fail(e.code===4001?'В этой игре уже 10 героев':e.code===4004?'У друга другая версия игры. Поставьте одинаковые':'Не удалось подключиться. Проверьте, что игра у друга открыта');return}",
"ws.onclose=e=>{clearInterval(beat);if(!st){fail(e.code===4001?'В этой игре уже 10 героев':e.code===4004?'У друга другая версия игры. Поставьте одинаковые':e.code===4005?'Комнаты с таким кодом нет. Проверьте код у друга':far?'Сервер недоступен. Проверьте интернет и попробуйте ещё раз':'Не удалось подключиться. Проверьте, что игра у друга открыта',e.code);return}")
# по Интернету шлём чуть реже: бесплатных сообщений хватает на весь день
rep("const step=lan?.08:.12;if(gsendT<=0||lan&&CO.now&&gsendT<step-.04)","const step=lan&&!lan.net?.08:.12;if(gsendT<=0||lan&&CO.now&&gsendT<step-.04)")
# окно
rep("const fr=[...gp.values()].filter(p=>p.hi),list=","const show=c=>c.slice(0,4)+' '+c.slice(4),fr=[...gp.values()].filter(p=>p.hi),list=")
rep("   if(lan){const a=(lan.ips||[]).map(","""   if(lan&&lan.net){h=lan.lost?'<p>Связь пропала. Подключаюсь снова…</p>':`<p><b>Вы в комнате.</b> Скажите другу код: он откроет «Играть вместе» и введёт его.</p><p class="tga">Код комнаты: <b>${show(lan.net)}</b></p>`;
    h+=`<div class="sec">Герои</div>${list||'<p class="dim">Пока никого. Как только друг войдёт, он появится здесь.</p>'}<div class="tgb"><button class="btn bad" data-a="out">Выйти из комнаты</button></div>`}
   else if(lan){const a=(lan.ips||[]).map(""")
rep("   else if(L0())h=`<p>Играйте вместе по домашнему Wi‑Fi: в столице и в подземельях. Все устройства должны быть в одной сети.</p>${busy?`<p class=\"tgw\">${esc(busy)}</p>`:'<div class=\"tgb\"><button class=\"btn\" data-a=\"open\">Открыть свою игру</button></div>'}",
"""   else if(busy&&ONLINE)h=`<p class="tgw">${esc(busy)}</p>`;
   else if(L0()||ONLINE){h=!ONLINE?'':`<div class="sec">Через Интернет</div><p>Друг может быть в другом городе. Один создаёт комнату, остальные входят по коду.</p><div class="tgn"><button class="btn" data-a="room">Создать комнату</button><div class="tgi"><input id="tgc" placeholder="Код друга" maxlength="11" autocomplete="off" inputmode="numeric"><button class="btn ghost" data-a="code">Войти</button></div></div>`;
    if(L0())h+=`${ONLINE?'<div class="sec">По домашнему Wi‑Fi</div>':''}<p>Играйте вместе по домашнему Wi‑Fi: в столице и в подземельях. Все устройства должны быть в одной сети.</p>${busy?`<p class="tgw">${esc(busy)}</p>`:'<div class="tgb"><button class="btn" data-a="open">Открыть свою игру</button></div>'}""")
rep("<p class=\"sm dim\">Адрес показан у друга после кнопки «Открыть свою игру».</p>`;","<p class=\"sm dim\">Адрес показан у друга после кнопки «Открыть свою игру».</p>`}")
# оба поля переживают перерисовку окна
rep("tgK=h;const i0=$('#tgi'),val=i0?i0.value:'',foc=i0&&document.activeElement===i0;el.innerHTML=h;const i1=$('#tgi');if(i1){i1.value=val;if(foc)i1.focus();i1.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();byAddr(i1.value)}}}",
"tgK=h;const F=[['#tgi',byAddr],['#tgc',byCode]],old=F.map(([q])=>{const i=$(q);return[i?i.value:'',i&&document.activeElement===i]});el.innerHTML=h;F.forEach(([q,f],k)=>{const i=$(q);if(!i)return;i.value=old[k][0];if(old[k][1])i.focus();i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();f(i.value)}}});")
rep("if(a==='addr')byAddr($('#tgi').value);","if(a==='addr')byAddr($('#tgi').value);if(a==='room')newRoom();if(a==='code')byCode($('#tgc').value);")
rep("  async function closeLan(){","""  // комната на сервере в Интернете
  const roomURL=(c,go)=>`${ONLINE}/r/${c}?go=${go}`;
  function inRoom(g,c,t){lan={host:0,net:c,url:roomURL(c,'back')};attach(g,lost);addMsg('grp','',t,0,1)}
  async function newRoom(){if(busy||lan)return;busy='Создаю комнату…';tgDraw();try{for(let k=0;;k++){const c=String(10000000+crypto.getRandomValues(new Uint32Array(1))[0]%90000000);try{const g=await NET.connect(roomURL(c,'new'));inRoom(g,c,`Комната создана. Код: ${c.slice(0,4)} ${c.slice(4)}`);break}catch(e){if(e.code!==4006||k>3)throw e}}}catch(e){toast(String(e&&e.message||e).slice(0,120))}busy='';tgDraw()}
  async function byCode(t){const c=String(t).replace(/\\D/g,'');if(c.length!==8){toast('Код состоит из восьми цифр');return}if(busy||lan)return;busy='Подключаюсь…';tgDraw();try{const g=await NET.connect(roomURL(c,'join'));inRoom(g,c,'Вы вошли в комнату друга')}catch(e){toast(String(e&&e.message||e).slice(0,120))}busy='';tgDraw()}
  async function closeLan(){""")
rep("toast(l&&l.host?'Игра закрыта для друзей':'Вы вышли из игры друга')","toast(l&&l.host?'Игра закрыта для друзей':l&&l.net?'Вы вышли из комнаты':'Вы вышли из игры друга')")
rep("get canLan(){return!!L0()}","get canLan(){return!!(ONLINE||L0())}")
rep(".tgb{display:flex;gap:10px;margin:12px 0 14px}",".tgn{display:grid;grid-template-columns:1fr 1.25fr;gap:10px;margin:2px 0 14px}.tgn .tgi{margin:0}@media(max-width:560px){.tgn{grid-template-columns:1fr}}\n.tgb{display:flex;gap:10px;margin:12px 0 14px}")
open(sys.argv[2],'w',encoding='utf-8').write(src)
