# v44, часть 7: экран загрузки с первого кадра, возврат пропавшей картинки, добыча прерванного похода
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)

# ---- первый кадр ----
# Пока телефон читал игру, несколько секунд стояла пустая страница с меню сайта. Теперь экран загрузки есть в самой странице
rep('<body>\n<div id="devtag">','<body class="nohdr">\n<div id="devtag">')
rep('  <div id="load">Загружаю 3D…</div>\n','')
rep("$('#load').remove();\n",'')
rep("#load{position:absolute;inset:0;display:grid;place-items:center;color:var(--dim)}\n",'')
rep('<div id="load"><div><i></i><h2></h2><span></span></div></div>','<div id="load" class="on"><div><i></i><h2>Данженс</h2><span>Открываю игру…</span></div></div>')
rep("LDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000);","LDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000);\nwindow.dgOn=1;")
# игра не смогла открыться: говорим об этом, а не крутим загрузку без конца
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n','''<script>
// игра не смогла открыться: говорим об этом, а не крутим загрузку без конца
addEventListener('error',e=>{const L=document.getElementById('load'),t=e.target,net=!!t&&t.tagName==='SCRIPT';if(window.dgOn||!L||!net&&t!==window)return;
 L.querySelector('h2').textContent='Игра не открылась';
 L.querySelector('span').textContent=net?'Не загрузилась часть игры. Проверьте Интернет и нажмите на экран.':/WebGL/.test(e.message)?/Android/.test(navigator.userAgent)?'Телефон не включил 3D. Закройте лишние программы, обновите в Google Play «Android System WebView» и нажмите на экран.':'Видеокарта не включила 3D. Закройте другие игры или обновите драйвер видеокарты и нажмите на экран.':'Закройте лишние программы и нажмите на экран. Герой сохранён.';
 L.classList.add('on','bad');L.onclick=()=>location.reload()},true);
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
''')
rep("@keyframes ldr{to{transform:rotate(360deg)}}","#load.bad{cursor:pointer}#load.bad i{animation:none;border-color:#c0503a}\n@keyframes ldr{to{transform:rotate(360deg)}}")

# ---- видеокарта перезапустилась ----
i=s.index("function gpuDone(max,fn){");j=s.index("\nfunction goL(v,arg){",i)
s=s[:j]+"""
// На телефоне первые буферы картинки иногда остаются от прежнего окна: игра рисует, а мир на экране чёрный. Свежие буферы это исправляют, под экраном загрузки замена не видна
function glFresh(){const c=R.domElement,w=c.width;if(!w||R.getContext().isContextLost())return;c.width=w+2;c.width=w}
// Видеокарта забрала память у свёрнутой игры или перезапустилась. Мир ждёт под экраном загрузки, обычно картинка возвращается сама.
// Если за шесть секунд не вернулась, игра сохраняется и открывается заново: чёрный экран не остаётся
{const el=R.domElement;let t=0,id=0;
 el.addEventListener('webglcontextlost',()=>{try{save()}catch(e){}LDN=1;LDT++;LDH=1;loadOn('Возвращаю картинку');t=0;clearInterval(id);id=setInterval(()=>{if(document.hidden||(t+=.5)<6)return;clearInterval(id);glAgain()},500)});
 el.addEventListener('webglcontextrestored',()=>{clearInterval(id);LDH=0;LDN=1;loadEnd(++LDT,12000)})}
function glAgain(){const now=Date.now();let a=[];try{a=JSON.parse(sessionStorage.getItem('dgGl')||'[]').filter(x=>now-x<180000)}catch(e){}
 if(S&&cur===views.dungeon&&!P.dead)bagHome();try{save()}catch(e){}
 if(a.length>1){const L=$('#load');L.querySelector('h2').textContent='Картинка не вернулась';L.querySelector('span').textContent='Закройте лишние программы и нажмите на экран. '+(/Android/.test(navigator.userAgent)?'Если не поможет, обновите в Google Play «Android System WebView». ':'')+'Герой и добыча сохранены.';L.classList.add('bad');L.onclick=()=>location.reload();return}
 a.push(now);try{sessionStorage.setItem('dgGl',JSON.stringify(a));sessionStorage.setItem('dgSay','Видеокарта перезапустилась, игра открылась заново')}catch(e){}location.reload()}"""+s[j:]

rep("fr(()=>{LDH=1;gpuDone(max,()=>{if(my!==LDT)return;LDH=0;fr(","fr(()=>{LDH=1;gpuDone(max,()=>{if(my!==LDT)return;LDH=0;glFresh();fr(")

# ---- добыча похода ----
H="const n=Object.values(S.bag).reduce((a,b)=>a+b,0);for(const k in S.bag)S.store[k]=(S.store[k]||0)+S.bag[k];S.bag={};S.inv.forEach(i=>delete i.run);if(P.pet){S.tamed.push({n:'Детёныш кабана',g:5,food:100,st:0});P.pet=null}"
rep("function scrollHome(){"+H,"function scrollHome(){const n=bagHome();")
rep("function portalHome(){"+H,"function portalHome(){const n=bagHome();")
D="const lost=Object.entries(S.bag).filter(e=>e[1]>0),li=S.inv.filter(i=>i.run);\n  const found=Math.random()<.45&&(lost.length||li.length);if(found){const half={};lost.forEach(([k,v])=>{half[k]=Math.ceil(v/2)});S.mail.push({from:pick(['Бродяга Ойген','Гномка Тиль','Старый рудокоп Брам']),text:`Нашёл вашу сумку у костей на ${F} этаже. Что смог, донёс. Остальное, увы, растащили крысы.`,bag:half,items:li.map(i=>Object.assign({},i,{run:0}))})}\n  S.inv=S.inv.filter(i=>!i.run);S.bag={};const pet=P.pet;P.pet=null;save();"
rep(D,"const pet=P.pet,[lost,li]=bagLost(F);save();")
rep("// свиток возврата: как выход из подземелья, но герой попадает домой\n","""// добыча похода переезжает на склад: портал, свиток возврата или игра закрылась посреди похода
function bagHome(){const n=Object.values(S.bag).reduce((a,b)=>a+b,0);for(const k in S.bag)S.store[k]=(S.store[k]||0)+S.bag[k];S.bag={};S.inv.forEach(i=>delete i.run);if(P.pet||S.rp){S.tamed.push({n:'Детёныш кабана',g:5,food:100,st:0});P.pet=null}S.rp=0;return n}
// сумка осталась в подземелье: иногда её находят и присылают по почте
function bagLost(f){const lost=Object.entries(S.bag).filter(e=>e[1]>0),li=S.inv.filter(i=>i.run);
 if(Math.random()<.45&&(lost.length||li.length)){const half={};lost.forEach(([k,v])=>{half[k]=Math.ceil(v/2)});S.mail.push({from:pick(['Бродяга Ойген','Гномка Тиль','Старый рудокоп Брам']),text:`Нашёл вашу сумку у костей на ${f} этаже. Что смог, донёс. Остальное, увы, растащили крысы.`,bag:half,items:li.map(i=>Object.assign({},i,{run:0}))})}
 S.inv=S.inv.filter(i=>!i.run);S.bag={};P.pet=null;S.rp=0;return[lost,li]}
// Игра закрылась посреди похода: сел телефон, не хватило памяти, позвонили. Добыча не пропадает, она уже дома.
// Но если герой пал или едва стоял, а враги гнались за ним, закрыть игру не выход: сумка остаётся там, как после гибели
function runRisk(){const I=S&&cur===views.dungeon&&cur.mapInfo();if(!I)return 0;
 return P.dead||P.hp<P.max*.35&&(I.boss&&!I.boss.dead&&I.boss.agg||I.foes.some(e=>e.hp>0&&e.st==='chase'&&e.pos.distanceTo(P.pos)<16))?I.F:0}
function runBack(){if(!S)return;const f=S.esc||0,L=Object.entries(S.bag).filter(e=>e[1]>0),li=S.inv.filter(i=>i.run),pet=!!S.rp;S.esc=0;if(!L.length&&!li.length&&!pet)return;
 const ul=`<ul class="dim">${L.map(([k,v])=>`<li>${rname(k)}: ${v}</li>`).join('')}${li.map(i=>`<li>${esc(i.n)}</li>`).join('')}${pet?'<li>Детёныш кабана</li>':''}</ul>`;
 if(f)bagLost(f);else bagHome();save();
 const t=()=>LDN||paused?setTimeout(t,300):modal(f?'Сумка осталась в подземелье':'Поход прервался',f?`<p>Игра закрылась, когда герой едва держался на ногах. Он выбрался с ${f}\\u00a0этажа, но сумка осталась там:</p>${ul}<p>Есть шанс, что кто-то найдёт её и пришлёт по почте.</p>`:`<p>Игра закрылась посреди похода. Герой вернулся, и вся добыча уже на складе:</p>${ul}`,[['Хорошо',null]]);setTimeout(t,300)}
// свиток возврата: как выход из подземелья, но герой попадает домой
""")
rep("b.ondblclick=()=>{useChar(+b.dataset.sel);goL(bootView())}","b.ondblclick=()=>{useChar(+b.dataset.sel);runBack();goL(bootView())}")
rep("b.onclick=()=>{useChar(+b.dataset.play);goL(bootView())}","b.onclick=()=>{useChar(+b.dataset.play);runBack();goL(bootView())}")
rep("P.pet=it;floater(P.pos,'Приручён!','heal')","P.pet=it;S.rp=1;floater(P.pos,'Приручён!','heal')")
rep("S.petBuff=null;P.aura=null;S.bag={};S.inv=S.inv.filter(i=>!i.run);","S.petBuff=null;P.aura=null;S.bag={};S.rp=S.esc=0;S.inv=S.inv.filter(i=>!i.run);")
rep("document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)try{save()}catch(e){}});","{const f=()=>{if(S)try{S.esc=document.hidden?runRisk():0;if(document.hidden)save()}catch(e){}};document.addEventListener('visibilitychange',f);\n addEventListener('pagehide',()=>{if(S)try{S.esc=runRisk();save()}catch(e){}})}")
rep("renderWho();\ngo(S?bootView():DB.chars.length?'chars':'create');","renderWho();\nrunBack();\ngo(S?bootView():DB.chars.length?'chars':'create');")
rep("window.dgOn=1;","window.dgOn=1;\ntry{const q=sessionStorage.getItem('dgSay');sessionStorage.removeItem('dgSay');if(q){const f=()=>LDN?setTimeout(f,300):toast(q,6000);setTimeout(f,300)}}catch(e){}")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p7 ok',len(s.encode()))
