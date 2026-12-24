# Приёмы: вкладка с живым показом, подсказки в бою и на загрузке, точные описания умений
import sys
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
D=__file__.rsplit('/',1)[0]+'/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)

# ---- вкладка ----
rep("function lookPanel(){const sl=invLook;",rd('movesui.js')+"function lookPanel(){const sl=invLook;")
rep('<button data-t="tal">Таланты <kbd>T</kbd></button></div><button class="btn ghost" id="invx">','<button data-t="tal">Таланты <kbd>T</kbd></button><button data-t="mov">Приёмы <kbd>K</kbd></button></div><button class="btn ghost" id="invx">')
rep(" if(invTab==='hero'){heroTab(el,t);return}\n"," if(invTab==='hero'){heroTab(el,t);return}\n if(invTab==='mov'){movesTab(el);return}\n")
rep("if(['Escape','KeyI','KeyT','KeyC'].includes(e.code))closeInv();return}","if(['Escape','KeyI','KeyT','KeyC','KeyK'].includes(e.code))closeInv();return}")
rep("if(cur&&cur.walk&&(e.code==='KeyI'||e.code==='KeyT'||e.code==='KeyC')){openInv(e.code==='KeyI'?'bag':e.code==='KeyC'?'hero':'tal');return}","if(cur&&cur.walk&&(e.code==='KeyI'||e.code==='KeyT'||e.code==='KeyC'||e.code==='KeyK')){openInv({KeyI:'bag',KeyC:'hero',KeyT:'tal',KeyK:'mov'}[e.code]);return}")
# живой герой в окне: дышит на вкладке «Герой», показывает удары на вкладке «Приёмы»
rep(" const draw=()=>{PV.h.rotation.y=PV.rot;LMU.a.value=0;PV.r.render(PV.sc,PV.cam)};draw();\n"," {const u=PV.h.userData,mv=invTab==='mov';PV.h.position.y=0;u.danger=1;if(!mv){u.tq=null;MV.jt=null}if(PV.md!==invTab){PV.md=invTab;PV.rot=mv?.5:.35}PV.cam.position.set(0,mv?2.3:1.15,mv?7.4:5.4);PV.cam.lookAt(0,mv?1.42:.95,0);if(!PV.fl){PV.fl=new THREE.Mesh(new THREE.CircleGeometry(1.25,40),new THREE.MeshBasicMaterial({color:0x2c2236,transparent:true,opacity:.75}));PV.fl.rotation.x=-PI/2;PV.fl.position.y=.005;PV.sc.add(PV.fl)}PV.fl.visible=mv}\n const draw=()=>{PV.h.rotation.y=PV.rot;LMU.a.value=0;PV.r.render(PV.sc,PV.cam)};draw();\n")
rep("const tick=()=>{if(!$('#inv').classList.contains('on')||invTab!=='hero'||!PV.r.domElement.isConnected){PV.loop=0;return}if(PV.drag==null)PV.rot+=.006;draw();requestAnimationFrame(tick)}","const tick=()=>{if(!$('#inv').classList.contains('on')||invTab!=='hero'&&invTab!=='mov'||!PV.r.domElement.isConnected){PV.loop=0;return}const t=performance.now(),dt=Math.min(.05,Math.max(0,(t-(PV.t||t))/1000));PV.t=t;if(invTab==='mov')mvTick(dt);animHero(PV.h,dt,0,false);if(PV.drag==null&&invTab==='hero')PV.rot+=.006;draw();requestAnimationFrame(tick)}")
rep(".tabs kbd{font-size:10px;opacity:.6;margin-left:4px}\n",""".tabs kbd{font-size:10px;opacity:.6;margin-left:4px}
.mvw{display:grid;grid-template-columns:300px minmax(0,1fr);gap:18px;align-items:start}.mvw #hprev{height:350px}
.mvcap{min-height:74px;padding:10px 2px 0}.mvcap b{display:block;font:700 19px Philosopher;color:var(--gold);margin-bottom:3px}.mvcap span{font-size:13.5px;line-height:1.4;color:var(--ink)}
.mvl{display:flex;flex-direction:column;gap:8px;min-width:0}.mvl h3{font-size:18px;color:var(--gold);margin:6px 0 0}.mvl h3:first-child{margin-top:0}.mvl p{margin:0}
.mvs{display:flex;flex-wrap:wrap;gap:6px}.mvc{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:5px 10px 5px 5px;border:1px solid var(--ln);border-radius:10px;background:#1b1624;color:var(--ink);font-size:13px}
.mvc i{font-style:normal;width:23px;height:23px;border-radius:50%;display:grid;place-items:center;background:#33284a;color:#ffd98a;font-size:12.5px}.mvc.all{padding:5px 13px;color:#ffd98a}
.mvc.now{background:#43301a;border-color:#8a6430}.mvc.on,.mvr.on{border-color:#e6b04e;box-shadow:inset 0 0 0 1px #e6b04e}
.mvg{display:grid;grid-template-columns:repeat(auto-fill,minmax(226px,1fr));gap:8px}
.mvr{display:grid;grid-template-columns:46px minmax(0,1fr);column-gap:11px;row-gap:1px;align-content:center;text-align:left;padding:9px 11px;border:1px solid var(--ln);border-radius:12px;background:#1b1624;color:var(--ink)}
.mvr .ic{grid-row:1/4;width:46px;height:46px;align-self:center}.mvr b{font-size:14.5px;line-height:1.2}.mvr em{display:block;font-style:normal;font-size:12px;color:#9cc8ff}.mvr em::first-letter{text-transform:uppercase}.mvr span:not(.ic){font-size:12.5px;line-height:1.3;color:var(--dim)}
@media(max-width:820px){.mvw{grid-template-columns:200px minmax(0,1fr);gap:12px}.mvw #hprev{height:250px}.mvg{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.mvw{grid-template-columns:minmax(0,1fr)}.mvw #hprev{height:210px}}
""")
rep(".hside{grid-column:auto;border-left:1px solid var(--ln);padding-left:10px;max-height:calc(100vh - 116px);overflow:auto}",".mvw{grid-template-columns:186px minmax(0,1fr);gap:12px}.mvw #hprev{height:calc(100vh - 196px);max-height:230px}.mvcap{min-height:0;padding-top:6px}.mvcap b{font-size:16px}.mvcap span{font-size:12.5px;line-height:1.3;display:block}.mvl{max-height:calc(100vh - 112px);overflow:auto;gap:6px}.mvl h3{font-size:15px}.mvg{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px}.mvr{padding:6px 9px;column-gap:9px}.mvr .ic{width:40px;height:40px}.mvr{grid-template-columns:40px minmax(0,1fr)}\n.hside{grid-column:auto;border-left:1px solid var(--ln);padding-left:10px;max-height:calc(100vh - 116px);overflow:auto}")

# ---- подсказки в бою ----
rep("function toast(t){t=tkx(t);","function toast(t,ms){t=tkx(t);")
rep("setTimeout(()=>d.remove(),2900)}\nfunction modal(","setTimeout(()=>d.remove(),ms||2900)}\nfunction modal(")
rep(" const hitCol=wr=>wr>=2?RTRIM[wr]:"," // приём, сделанный впервые, называется вслух. Кто его ещё не нашёл, получит подсказку после нескольких побед\n let mvK=0;const mvSeen=k=>{const m=S.mvs||(S.mvs={});if(m[k])return;m[k]=1;const a=mvSpec().find(q=>q[0]===k);if(!a)return;sfx('quest');toast(`Новый приём «${a[1]}». ${a[4]}`,4200);save()},\n  mvNudge=()=>{mvK++;if(mvK!==7&&mvK!==17&&mvK!==30)return;const m=S.mvs||{},a=mvSpec().find(q=>!m[q[0]]);if(a)later(1.4,()=>toast(`Попробуйте «${a[1]}»: ${a[isTouch()?3:2]}. ${a[4]}`,5400))};\n const hitCol=wr=>wr>=2?RTRIM[wr]:")
rep("function strike(id,dmg,Rr,col,sp,crit,wt){const q=TQ[id],","function strike(id,dmg,Rr,col,sp,crit,wt){if(q0[id])mvSeen(q0[id]);const q=TQ[id],")
rep(" function strike(id,"," const q0={rise:'rise',lunge:'lunge',airDn:'air'};\n function strike(id,")
rep("const hun=C.id==='hunter';let id;if(air){P.airAt=1;","const hun=C.id==='hunter';let id;if(air)mvSeen('air');else if(rip)mvSeen('rise');if(air){P.airAt=1;")
rep("  sfx('kill');RUNK++;","  sfx('kill');RUNK++;mvNudge();")
rep("<b>F</b> — собрать · <b>G</b> — покормить питомца</div>","<b>F</b> — собрать · <b>G</b> — покормить питомца<br>Бейте в прыжке, сразу после рывка и с разбега: это особые приёмы. <b>K</b> — все приёмы класса</div>")

# ---- советы на загрузке ----
rep("'Перед сильным ударом враг замахивается. Успейте отскочить.'];","'Перед сильным ударом враг замахивается. Успейте отскочить.','Удар в прыжке приходит в землю и ранит всех вокруг.','Удар сразу после рывка всегда критический.','Воин, паладин и ассасин с разбега делают выпад: он достаёт дальше.','Держите атаку: удары идут серией, и последний самый сильный.','Все приёмы вашего класса с живым показом есть в окне героя, вкладка «Приёмы».'];")

# ---- описания умений ----
for a,b in [
 ("['Рывок','Бросок вперёд с уроном',6,","['Рывок','Бросок плечом, бьёт всех на пути',6,"),
 ("['Раскол брони','Тяжёлый удар по дуге',5,","['Раскол брони','Тяжёлый удар сверху, земля трескается перед героем',5,"),
 ("['Карающий молот','Удар по дуге',3,","['Карающий молот','Огромный молот света падает перед героем',3,"),
 ("['Огненный метеор','Удар с неба по площади',12,","['Огненный метеор','Падает с неба в точку прицела и бьёт всех рядом',12,"),
 ("['Отскок','Прыжок вперёд',5,","['Отскок','Прыжок с оборотом, в полёте вас не задеть',5,"),
 ("['Ловушка','Взрыв вокруг',10,","['Ловушка','Капкан под ногами взрывается и бьёт всех вокруг',10,"),
 ("['Смертельный яд','Тяжёлый удар по дуге',9,","['Смертельный яд','Два отравленных клинка бьют всех впереди',9,"),
]: rep(a,b)

# ---- на телефоне нет клавиши H ----
rep("`Блюдо из слота съедается сразу по (H). ","`Блюдо из слота съедается сразу ${isTouch()?'по кнопке «Еда»':'по клавише H'}. ")
# неизвестный вид зверя в сохранении не должен останавливать двор
rep("for(const k in S.prof)if(!PROFS[k])delete S.prof[k];","for(const k in S.prof)if(!PROFS[k])delete S.prof[k];S.tamed=(S.tamed||[]).filter(t=>t);for(const t of S.tamed)if(t.k&&!FARM[t.k])t.k='hen';")
# числа урона не ложатся друг на друга: новое встаёт рядом или выше прежнего
rep("s.textContent=t;e.appendChild(s);stage.appendChild(e);fls.push({e,p:p.clone().add(new V3(rnd(-.4,.4),2.2,0)),t:0})}","s.textContent=t;e.appendChild(s);stage.appendChild(e);const q=new V3(p.x+rnd(-.3,.3),p.y+2.2,p.z),w=.34+String(t).length*(c==='crit'?.15:.11),h=c==='crit'?.62:.48;q.w=w;for(let n=0;n<7;n++){const f=fls.find(f=>f.t<.95&&Math.abs(f.p.x-q.x)<(f.p.w+w)*.62&&Math.abs(f.p.z-q.z)<1.1&&Math.abs(f.p.y-q.y)<h);if(!f)break;q.y=f.p.y+h}fls.push({e,p:q,t:0});if(fls.length>36)fls.shift().e.remove()}")
# щит, лук или посох за спиной прижимает верх плаща: на бегу развевается только низ, и плащ не проходит сквозь вещь
rep("u.capeS[i].rotation.x=Math.max(i?-.6:-.1,Math.min(1.5,u.ca[i]));","if(!i){const bk=u.sheath&&u.cls!=='rogue'&&u.cls!=='bard'?1:0;u.bk=(u.bk||0)+(bk-(u.bk||0))*Math.min(1,dt*7)}{const cf=Math.max(i?-.6:-.1,Math.min(1.5,u.ca[i])),ct=i<2?Math.min(cf,.04):i===2?Math.min(1.1,cf+Math.max(0,u.ca[0]+u.ca[1])*.75):cf;u.capeS[i].rotation.x=cf+(ct-cf)*u.bk}")
# маленькие экраны: короткая кнопка внешнего вида, показатели героя в один столбец
rep("${invLookMode?'Готово':'Сменить внешний вид'}","${invLookMode?'Готово':'Внешний вид'}")
rep(".hnm{font-size:11.5px}.hmid .btn{padding:5px 4px;font-size:11.5px}}",".hnm{font-size:11.5px}.hmid .btn{padding:5px 4px;font-size:12.5px}.hcol .stats{grid-template-columns:auto;gap:1px}.hcol .stats div{display:flex;justify-content:space-between}}")
# страница профессий не рисует игру, поэтому подсказку первых шагов убирает сам переход
rep("cur.near=null;cur.enter(arg);if(cur.sc)","cur.near=null;cur.enter(arg);FST=0;try{fsTick(0)}catch(e){}if(cur.sc)")
rep("{i:dishIc(d.n),c:EFC[d.eff],","{i:dishIc(d.n),c:EFC[d.eff]||0x7a5a2a,")
# номер версии: вместе играют только одинаковые версии
rep("const GAMEV=42;","const GAMEV=43;")
# кто ещё проходит первые шаги в городе, после перезапуска появляется в городе, а не в пустом дворе. «Назад» со страницы профессий возвращает туда, откуда пришли
rep("useChar(+b.dataset.sel);goL('home')","useChar(+b.dataset.sel);goL(bootView())")
rep("useChar(+b.dataset.play);goL('home')","useChar(+b.dataset.play);goL(bootView())")
rep("go(S?'home':DB.chars.length?'chars':'create');","go(S?bootView():DB.chars.length?'chars':'create');")
rep("if(cur===views.prof){go('home');return 1}","if(cur===views.prof){go('back');return 1}")
rep("function go(v,arg){","function bootView(){return S&&S.fs>=0&&S.fs<3?'city':'home'}\nfunction go(v,arg){")
open(out,'w',encoding='utf-8').write(s);print('p21 ok',len(s))
