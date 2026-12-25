# Исправления после проверки на настоящих устройствах: сохранение, экран загрузки, место для панели друга на телефоне
import sys
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)

# ---- сохраняет страница, открытая последней ----
# Android иногда перезапускает окно игры сразу после старта. Старая страница догружалась позже новой, её сообщение
# приходило вторым, и новая переставала сохранять. Теперь решает время запуска, а порядок сообщений не важен.
rep("// Сохраняет только одна вкладка, открытая последней: старые вкладки не затирают чужой прогресс\nlet READONLY=false;const TAB_ID=Math.random().toString(36).slice(2);",
"""// Сохраняет только одна вкладка, открытая последней: старые вкладки не затирают чужой прогресс.
// Кто новее, решает время запуска: сообщения вкладок могут прийти в любом порядке
let READONLY=false;const TAB_ID=Math.random().toString(36).slice(2),TAB_AT=performance.timeOrigin||Date.now(),APP=!!(window.dgSave||window.Capacitor);""")
i=s.index("try{const bc=new BroadcastChannel('dungeons-save');");j=s.index("\n",i)
s=s[:i]+"""try{const bc=new BroadcastChannel('dungeons-save'),say=()=>bc.postMessage({t:'takeover',id:TAB_ID,at:TAB_AT});
 bc.onmessage=e=>{const m=e.data||{},a=+m.at||0;if(m.t!=='takeover'||m.id===TAB_ID||READONLY)return;if(a<TAB_AT||a===TAB_AT&&m.id<TAB_ID){say();return}READONLY=true;
  if(!APP)setTimeout(()=>{try{modal('Игра открыта в другой вкладке','<p>Прогресс сохраняет только одна вкладка, чтобы герои не затирали друг друга. Играйте в той вкладке, а эту закройте.</p>',[['Играть здесь',()=>location.reload()],['Понятно',null,'ghost']])}catch(er){}},300)};say()}catch(e){}"""+s[j:]

# ---- экран загрузки ----
i=s.index("let LDN=0;const SEEN={};");j=s.index("function goL(v,arg){",i)
s=s[:i]+"""let LDN=0,LDT=0,LDH=0;const SEEN={}; // LDN: идёт загрузка, 3: самый первый экран; LDH: мир стоит и ждёт видеокарту
// новое место собирается не сразу: сначала показываем экран загрузки, потом строим
function loadS(t,fn){if(LDN&&LDN!==3)return;LDN=1;LDH=0;const my=++LDT;loadOn(t);P.hold=false;requestAnimationFrame(()=>setTimeout(()=>{try{fn()}finally{loadEnd(my,20000)}},50))}
function loadOn(t){const L=$('#load');L.querySelector('h2').textContent=t;L.querySelector('span').textContent=pick(TIPS);L.classList.add('on')}
// Экран загрузки уходит, когда видеокарта в самом деле дорисовала первые кадры, а не когда игра их заказала:
// на слабом телефоне между этими моментами проходит несколько секунд, и новое место было бы чёрным
function loadEnd(my,max){const fr=f=>requestAnimationFrame(()=>requestAnimationFrame(()=>{if(my===LDT)f()}));
 fr(()=>{LDH=1;gpuDone(max,()=>{if(my!==LDT)return;LDH=0;fr(()=>{$('#load').classList.remove('on');LDN=0})})})}
function gpuDone(max,fn){const gl=R.getContext(),t0=performance.now();let f=null;
 try{if(gl.fenceSync)f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);else gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.flush()}catch(e){}
 const look=()=>{let w=false;try{w=!!f&&gl.clientWaitSync(f,0,0)===gl.TIMEOUT_EXPIRED}catch(e){}if(w&&performance.now()-t0<max){setTimeout(look,40);return}try{if(f)gl.deleteSync(f)}catch(e){}fn()};look()}
"""+s[j:]
rep("RUNS=Math.floor(RUNT);runHud()}}\nif(cur&&!cur.nogl){","RUNS=Math.floor(RUNT);runHud()}}\nif(LDH){try{MP.tick(dt)}catch(e){}return}\nif(cur&&!cur.nogl){")
rep("if(cur===views.dungeon&&!P.dead){RUNT+=dt;","if(cur===views.dungeon&&!P.dead&&!LDH){RUNT+=dt;")
rep("go(S?bootView():DB.chars.length?'chars':'create');\n}\n</script>","go(S?bootView():DB.chars.length?'chars':'create');\n// самый первый экран тоже показываем только готовым\nLDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000);\n}\n</script>")

# ---- панели: друзья и чат не закрывают «Первые шаги», длинное сообщение не закрывает деньги ----
rep("body.fson.pon #party{top:252px}body.touch.fson.pon #party{top:188px}","body.fson.pon #party{top:calc(156px + var(--fsh,96px))}body.touch.fson.pon #party{top:12px;left:278px}body.touch.fson:has(#party .pm) #chatb{top:calc(129px + var(--fsh,110px)*.72);left:12px}")
rep("body.touch:has(#party .pm) #chatb{top:106px;left:166px}","body.touch:not(.fson):has(#party .pm) #chatb{top:114px;left:166px}@media(max-height:385px){#jb{top:calc(100% - 90px)}}")
rep("animation:tf 2.8s forwards;white-space:nowrap}","animation:tf 2.8s forwards;text-align:center;max-width:max(300px,calc(100vw - 690px))}")
# левая рамка шире карты справа, поэтому сообщения на телефоне стоят посередине между ними
rep("body.touch #toast{top:84px}","body.touch #toast{top:84px;left:calc(50% + 40px);width:max-content}body.touch #toast div{max-width:calc(100vw - 454px)}@media(max-width:760px){body.touch #toast div{font-size:13px;line-height:1.3;padding:5px 9px}}")
rep("Нет заданий. Загляните в гильдию или поговорите с горожанами со знаком «!»","Нет заданий. Их дают в гильдии и горожане со\u00a0знаком\u00a0«!»")
rep("el.classList.remove('nw');void el.offsetWidth;el.classList.add('nw');","el.classList.remove('nw');document.body.style.setProperty('--fsh',el.offsetHeight+'px');el.classList.add('nw');")

# ---- число и буква «с» не расходятся по строкам ----
rep(" mvSec=x=>String(Math.round(x*10)/10).replace('.',',')+' с';"," mvSec=x=>String(Math.round(x*10)/10).replace('.',',')+'\\u00a0с';")
rep("· перезарядка ${s[2]} с</em>","· перезарядка ${s[2]}\\u00a0с</em>")
open(out,'w',encoding='utf-8').write(s);print('p22 ok',len(s))
