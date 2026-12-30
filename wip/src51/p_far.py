# p_far.py <вход> <выход> : игра вместе на любом расстоянии. Две игры соединяются напрямую по кодам приглашения и ответа
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a)); s=s.replace(a,b)
far=open('/tmp/qa/town/src51/far.js',encoding='utf-8').read().rstrip('\n')
# 1. модуль соединения стоит перед друзьями
rep(" const MP=(()=>{let room=null,",far+"\n const MP=(()=>{let room=null,")
# 2. обычное соединение игры умеет работать и поверх прямого канала
rep("const NET={connect(url){return new Promise((ok,no)=>{let ws=null,","const NET={connect(url,sock){return new Promise((ok,no)=>{let ws=null,")
rep("try{ws=new WebSocket(url)}catch(e){fail('Такого адреса нет');return}","try{ws=sock||new WebSocket(url)}catch(e){fail('Такого адреса нет');return}")
rep("if(ws.readyState===1&&ws.bufferedAmount<2e5)ws.send(JSON.stringify({t:'p',c:'',d:o}))","if(ws.readyState===1&&ws.bufferedAmount<(ws.max||2e5))ws.send(JSON.stringify({t:'p',c:'',d:o}))")
# 3. окно «Играть вместе»: рядом по Wi‑Fi и далеко через Интернет
rep("near=[],finding=0,busy='',plan=null,","near=[],finding=0,busy='',far=null,tgV=0,plan=null,")
rep("window.dgLan={open:name=>l.open({name}),close:()=>l.close(),find:()=>l.find().then(r=>r.games||[])}","window.dgLan={open:name=>l.open({name}),close:()=>l.close(),find:()=>l.find().then(r=>r.games||[]),share:text=>l.share({text}),paste:()=>l.paste().then(r=>r.text||'')}")
rep("function together(){busy='';tgT=0;near=[];modal('Играть вместе','<div id=\"tg\"></div>',[['Закрыть',null,'ghost']]);tgDraw();look()}","function together(){busy='';tgT=0;near=[];if(far)tgV=1;modal('Играть вместе','<div id=\"tg\"></div>',[['Закрыть',null,'ghost']]);tgDraw();look()}")
# хозяин: приглашение живёт рядом со списком героев
rep("""`:lan.lost?'<p>Связь пропала. Подключаюсь снова…</p>':`<p><b>Вы в игре друга.</b></p>`;
    h+=`<div class="sec">Герои</div>${list||'<p class="dim">Пока никого. Как только друг войдёт, он появится здесь.</p>'}<div class="tgb">""","""`:lan.lost?'<p>Связь пропала. Подключаюсь снова…</p>':`<p><b>Вы в игре друга.</b>${lan.far?' Игры соединены напрямую через Интернет.':''}</p>`;
    h+=`<div class="sec">Герои</div>${list||'<p class="dim">Пока никого. Как только друг войдёт, он появится здесь.</p>'}${lan.host&&FAR.ok&&!far?farHost():''}<div class="tgb">""")
rep("h=lan.host?`<p><b>Ваша игра открыта.</b>","h=lan.host?(far?farHost()+'<div class=\"sec\">Друг рядом, в вашей сети</div>':'')+`<p><b>Ваша игра открыта.</b>")
rep("h=!ONLINE?'':`<div class=\"sec\">Через Интернет</div>","h=!ONLINE?FAR.ok&&L0()?`<div class=\"tabs tgt\"><button data-a=\"v0\"${tgV?'':' class=\"on\"'}>Рядом, по Wi‑Fi</button><button data-a=\"v1\"${tgV?' class=\"on\"':''}>Далеко, через Интернет</button></div>`:'':`<div class=\"sec\">Через Интернет</div>")
rep("    if(L0())h+=`${ONLINE?","    if(tgV&&FAR.ok&&L0()&&!ONLINE)h+=farPage();else if(L0())h+=`${ONLINE?")
rep("const F=[['#tgi',byAddr],['#tgc',byCode]],","const F=[['#tgi',byAddr],['#tgc',byCode],['#tfa',farTake],['#tfj',farJoin]],")
rep("if(a==='chat'){closeModal();tab='grp';chatOpen=true;renderChat()}})}","if(a==='chat'){closeModal();tab='grp';chatOpen=true;renderChat()}if(a==='v0'||a==='v1'){tgV=+a[1];sfx('click');tgDraw()}if(a==='fi')farOpen();if(a==='fo')farOff();if(a==='fn'){farOff(1);farOpen()}if(a==='fc')farCopy();if(a==='fs')farShare();if(a==='fa')farRead('#tfa',farTake);if(a==='fj')farRead('#tfj',farJoin)})}\n"+open('/tmp/qa/town/src51/farui.js',encoding='utf-8').read().rstrip('\n'))
# 4. связь через Интернет сама не восстановится: нужен новый код. Игру закрыли: приглашение больше не действует
rep("function lost(code){const L=lan;if(!L)return;if(code===4000){lan=null;toast('Друг закрыл свою игру');renderChat();tgDraw();return}","function lost(code){const L=lan;if(!L)return;if(code===4000||L.far){lan=null;toast(code===4000?'Друг закрыл свою игру':'Связь с другом пропала. Чтобы вернуться, попросите у него новый код');renderChat();tgDraw();return}")
rep("async function closeLan(){const l=lan,g=grp;lan=null;grp=null;","async function closeLan(){const l=lan,g=grp;lan=null;grp=null;farOff(1);")
rep("if(performance.now()-L.lost>60000){lan=null;if(L.host)","if(performance.now()-L.lost>60000){lan=null;farOff(1);if(L.host)")
rep("async function openLan(){if(busy||lan)return;","async function openLan(){if(busy||lan)return;farOff(1);")
rep("async function joinLan(ip,port){if(busy||lan)return;","async function joinLan(ip,port){if(busy||lan)return;farOff(1);")
# 5. стили
rep(".tgb{display:flex;gap:10px;margin:12px 0 14px}.tgb .btn{flex:1}",".tgb{display:flex;gap:10px;margin:12px 0 14px}.tgb .btn{flex:1}\n.tgt{margin:0 0 14px}body.touch .tgt{margin-top:8px}.tgt button{flex:1;font-weight:600}.tfs{display:flex;gap:10px;align-items:flex-start;margin:0 0 8px}.tfs>i{flex:none;width:26px;height:26px;border-radius:50%;background:#c08a34;color:#2a1604;font:700 15px/26px system-ui,sans-serif;text-align:center}.tfs>span{flex:1;padding-top:2px}\n.tfk{margin:0 0 8px 36px;padding:9px 12px;border:1px solid #8a6634;border-radius:10px;background:#0007;color:#ffd070;font:600 13px/1.45 ui-monospace,Consolas,monospace;word-break:break-all;user-select:all;-webkit-user-select:all}.tfr{margin-left:36px}.tfr .tgb{margin:0 0 14px}.tfr .tgi{margin:0 0 14px}\n@media(max-width:560px){.tfk,.tfr{margin-left:0}}")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('готово',len(s))
