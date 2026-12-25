# v47, часть 4: управление, окно каталога, кнопки, фонари и указатель двора
import sys,os
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')
# ---- окно и полоска расстановки: разметка ----
rep('  <div id="toast"></div>\n','  <div id="dwin"><div class="dwb pn p"><div class="dwh"><h2>Обустройство дома</h2><span id="dws"></span><button class="btn ghost" id="dwm">Переставить</button><button class="mx" id="dwx" aria-label="Закрыть">✕</button></div><div id="dwc"></div><div class="tabs" id="dwt"></div><div class="dwg"><div id="dwl"></div><div id="dwd"><div id="dwv"></div><div id="dwn"></div><div id="dwa"></div></div></div></div></div>\n  <div id="toast"></div>\n')
rep('    <div class="hint p" id="hhint"></div>\n','    <div class="hint p" id="hhint"></div>\n    <div id="dbar" class="pn p"><div class="dbt"><h3 id="dbn"></h3><p id="dbw"></p></div><div id="dbb"></div></div>\n')
rep('<div id="micro" class="pn hbtn"><button data-inv="eq"','<div id="micro" class="pn hbtn"><button id="mdec" title="Обустройство дома (B)" aria-label="Обустройство дома"></button><button data-inv="eq"')
# ---- стили ----
for t in ['body:has(#crw.on) #fsb','body:has(#crw.on) #pur','body:has(#crw.on) #chatb','body:has(#crw.on) #party','body.touch:has(#crw.on) #mtog']:
    rep(t,t+','+t.replace('#crw','#dwin'))
css=rd('decor_w.css')
sheet=D+'sheet.b64'
css=css.replace('@SHEET@',open(sheet).read().strip() if os.path.exists(sheet) else '')
rep('.hbt{display:flex;gap:6px;justify-content:center;',css+'\n.hbt{display:flex;gap:6px;justify-content:center;')
# ---- показ вещей на том же холсте, что и герой ----
rep("function prevOpen(el){try{if(!el||!window.THREE)return;if(!PV.r){const cv=","function pvInit(){if(PV.r)return true;const cv=")
rep("(cv.getContext('webgl2')||cv.getContext('webgl'));if(!gl)return;\n  PV.r=","(cv.getContext('webgl2')||cv.getContext('webgl'));if(!gl)return false;\n PV.r=")
rep("const up=()=>PV.drag=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}\n el.appendChild(PV.r.domElement);","const up=()=>PV.drag=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);return true}\nfunction prevOpen(el){try{if(!el||!window.THREE||!pvInit())return;\n el.appendChild(PV.r.domElement);")
# ---- клавиши, мышь, кнопка «Назад» ----
rep("addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.repeat)return;if(e.code==='Backquote')","addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.repeat)return;if(cur===views.home&&!paused&&cur.dec.key(e))return;if(dwOn()&&!$('#modal').classList.contains('on')){if(e.code==='Escape'||e.code==='KeyB')dwOff();return}if(e.code==='Backquote')")
rep(" if(e.code==='KeyF'||e.code==='KeyE'){const it=cur&&cur.near;if(it)it.act()}"," if(e.code==='KeyB'){decWin();return}\n if(e.code==='KeyF'||e.code==='KeyE'){const it=cur&&cur.near;if(it)it.act()}")
rep("cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||!cur||!cur.walk||paused||P.dead)return;","cv.addEventListener('pointerdown',e=>{if(cur===views.home&&cur.dec.tap(e))return;if(e.pointerType!=='mouse'||e.button!==0||!cur||!cur.walk||paused||P.dead)return;")
rep("if(on('#crw')){closeCraft();return 1}","if(on('#crw')){closeCraft();return 1}if(on('#dwin')){dwOff();return 1}if(cur===views.home&&cur.dec.back())return 1;")
rep("function closeModal(){$('#modal').classList.remove('on');paused=false}","function closeModal(){$('#modal').classList.remove('on');paused=dwOn()}")
rep(" closeModal();{const bm=$('#bigmap');"," $('#dwin').classList.remove('on');closeModal();if(cur&&cur.leave)try{cur.leave()}catch(e){console.warn(e)}{const bm=$('#bigmap');")
rep("P.step=null;P.y=0;P.vy=0;P.pre=0;P.vel.set(0,0,0);P.dodge=0;P.inv=0;scene.add(P.h)}","P.step=null;P.seat=null;P.y=0;P.vy=0;P.pre=0;P.vel.set(0,0,0);P.dodge=0;P.inv=0;scene.add(P.h)}")
rep("addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat)return;if($('#inv').classList.contains('on')||","addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat||dwOn()||document.body.classList.contains('dmode'))return;if($('#inv').classList.contains('on')||")
rep("if(e.key==='Enter'&&e.target.tagName!=='INPUT'","if(e.key==='Enter'&&!dwOn()&&!document.body.classList.contains('dmode')&&e.target.tagName!=='INPUT'")
rep("(?:J|I|M|C|T|H|P|G|R|Y|Q|O)","(?:J|I|M|C|T|H|P|G|R|Y|Q|O|B)")
# короткое касание под джойстиком в расстановке: это выбор места, а не ходьба
rep("let jid=null,c0={x:0,y:0};const RJ=56;","let jid=null,c0={x:0,y:0},jm=0,jt=0;const RJ=56;")
rep("const d=Math.hypot(dx,dy);if(d>RJ){dx*=RJ/d;dy*=RJ/d}jk.style.transform=","const d=Math.hypot(dx,dy);if(d>9)jm=1;if(d>RJ){dx*=RJ/d;dy*=RJ/d}jk.style.transform=")
rep("jid=e.pointerId;try{jz.setPointerCapture(jid)}","jid=e.pointerId;jm=0;jt=e.timeStamp;try{jz.setPointerCapture(jid)}")
rep("jb.classList.remove('act');jb.style.left='';jb.style.top=''};","jb.classList.remove('act');jb.style.left='';jb.style.top='';if(!jm&&e.type==='pointerup'&&e.timeStamp-jt<350&&cur===views.home&&!paused)cur.dec.poke(c0.x,c0.y)};")
# ---- кнопки: на компьютере в меню справа, на телефоне рядом с прыжком ----
rep("if(x==='f')eatSnack();if(x==='s'","if(x==='f')eatSnack();if(x==='b')decWin();if(x==='s'")
rep("$('#mbag').innerHTML=svg('armor')","$('#mdec').innerHTML=svg('home')+'<kbd>B</kbd>';$('#mbag').innerHTML=svg('armor')")
rep("  $('#ms').innerHTML=moveBtns();bindMoveBtns($('#ms'));cook=null;","  $('#ms').innerHTML=moveBtns()+utilBtn('b','home','#8a5a2a','Украсить',300,46,60);bindMoveBtns($('#ms'));decHello();cook=null;")
# ---- пока открыто окно, мир за ним рисуется реже: слабому телефону хватает сил на вещь в окне ----
rep("R.render(cur.sc,cur.cam);updFl(dt)","if(!dwOn()||!(WFRM=(WFRM+1)%4))R.render(cur.sc,cur.cam);updFl(dt)")
# ---- карта двора: украшения видны на земле, но точек не ставят ----
rep("  for(const it of V.inter()){const x0=px(it.p.x),z0=pz(it.p.z);ctx.fillStyle=/Врата|Дорога/.test(it.label)","  for(const it of V.inter()){if(it.dec)continue;const x0=px(it.p.x),z0=pz(it.p.z);ctx.fillStyle=/Портал|Дорога/.test(it.label)")
# ---- тексты ----
rep("label:'Камень телепорта: в город'","label:'Портал: в столицу'")
rep("Камень телепорта перенесёт в город, оттуда путь в подземелья.","Портал перенесёт в столицу, оттуда путь в подземелья.<br><b>B</b> — украсить двор и комнату")
rep("'Камень телепорта перенесёт в город'","'Портал перед домом перенесёт в столицу'")
rep("const TIPS=['Печати очага общие для всех ваших героев. За них покупают постройки во дворе.',","const TIPS=['Печати очага общие для всех ваших героев. За них покупают постройки и украшения для дома.','Чем уютнее дом, тем больше опыта получают все ваши герои.','Вторая такая же вещь даёт половину уюта, поэтому дом украшают разными.','Монета, брошенная в свой фонтан, раз в день возвращается печатью очага.',")
rep("${r(1,'за задание гильдии или жителя, 5 за приказ короля')}","${r(1,'за задание гильдии или жителя, 5 за приказ короля')}${r(1,'за желание у своего фонтана, раз в день')}")
# ---- Веста: украшения ----
rep("['Что продаётся во дворе',()=>homeList(()=>vestaTalk()),first||rd||!mine&&free?'ghost':''],","...(first?[]:[['Украшения для дома',()=>decWin(),all&&!rd&&(mine||!free)?'':'ghost']]),...(all?[]:[['Что продаётся во дворе',()=>homeList(()=>vestaTalk()),first||rd||!mine&&free?'ghost':'']]),")
rep("'Во дворе у вас теперь всё, что нужно. Смотреть приятно!'","'Все постройки уже ваши. Самое время украсить двор и комнату!'")
rep("['Назад',back],['Домой',()=>goL('home'),'ghost'],['Закрыть',null,'ghost']])}","['Назад',back],['Украшения',()=>decWin(),'ghost'],['Домой',()=>goL('home'),'ghost'],['Закрыть',null,'ghost']])}")
# ---- фонари и указатель двора: в той же манере, что и украшения ----
i=s.index("for(const[x,z]of LP){const g=new THREE.Group();g.add(at(box(.3,.25,.3,pick(SC))");e="sh(g);sc.add(g)}\n";j=s.index(e,i);assert j-i<700,j-i;s=s[:i]+s[j+len(e)-1:]
i=s.index(" {const sg=new THREE.Group();sg.add(at(box(.16,2.2,.16,M(0x4a3222))");e="sh(sg);sc.add(sg)}\n";j=s.index(e,i)+len(e);assert j-i<500,j-i;s=s[:i]+s[j:]
rep("for(const[x,z]of LP){const d=x<0?.4:-.4;G.push([x+d,1,z,4.8,0xffc64c,1.1]);H.push([x+d,1.92,z,1.3,0xffb458])}","for(const[x,z]of LP){const d=x<0?.56:-.56;G.push([x+d,1,z,4.8,0xffc64c,1.1]);H.push([x+d,2.3,z,1.3,0xffb458])}")
rep("...LP.map(([x,z])=>[x-.15,x+.15,z-.15,z+.15])","...LP.map(([x,z])=>[x-.22,x+.22,z-.22,z+.22])")
# ---- окно ----
rep("// ===== Печати за дела дня и достижения: одни на всех героев =====",rd('decor_w.js')+"\n// ===== Печати за дела дня и достижения: одни на всех героев =====")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p4 ok',len(s.encode()))
