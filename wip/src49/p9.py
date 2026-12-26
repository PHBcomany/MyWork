# версия 49, часть 9: меню на телефоне в три столбца с подписями; графика «Авто»: игра сама подбирает чёткость под скорость телефона, на сильных включает тени и сглаживание
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a));s=s.replace(a,b)
# ---- меню: оформление ----
rep("body.touch #micro{top:58px;right:150px;bottom:auto;flex-direction:column;transform:scale(.8);transform-origin:100% 0;z-index:28;visibility:hidden;opacity:0;transition:opacity .15s}\nbody.touch.mopen #micro{visibility:visible;opacity:1}\n",
"""/* меню на телефоне: три столбца с подписями слева от кнопки, всё видно сразу */
body.touch #micro{top:8px;right:208px;bottom:auto;padding:9px;transform:scale(.94);transform-origin:100% 22px;z-index:28;visibility:hidden;opacity:0;transition:opacity .14s,transform .14s}
body.touch #micro.on{display:grid;grid-template-columns:repeat(3,92px);grid-auto-rows:76px;grid-gap:7px}
body.touch.mopen #micro{visibility:visible;opacity:1;transform:none}
body.touch #micro button{width:auto;height:auto;min-height:0;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;border-radius:12px;border:1px solid #7a5c38;background:linear-gradient(#372c47,#251d32)}
body.touch #micro button::after{content:attr(data-l);margin-top:7px;font:600 13px/1 Rubik,sans-serif;color:#f4e8cc;white-space:nowrap}
body.touch #micro button:active,body.touch.mopen #mtog{background:#4a3b5e;border-color:#ffd070}
body.touch #micro svg{width:28px;height:28px}body.touch #micro .dot{right:8px;top:8px}
#mtog.new::after{content:"";position:absolute;right:-1px;top:-1px;width:11px;height:11px;border-radius:50%;background:#e04a3a;border:2px solid #1c1624}
@media(max-width:540px){body.touch #micro{top:60px;right:8px;transform-origin:100% 0}}
@media(min-width:900px) and (min-height:600px){body.touch #micro.on{grid-template-columns:repeat(3,112px);grid-auto-rows:94px}body.touch #micro svg{width:36px;height:36px}body.touch #micro button::after{font-size:15px;margin-top:9px}}
""")
# во дворе «Украсить» уже есть большой кнопкой на экране, в меню телефона она лишняя
rep("body.touch #mdec{display:none!important}","body.touch:has(#ui-home.on) #mdec,body.touch #mdec{display:none!important}")
# ---- меню: подписи ----
for a,l in [('<button id="mdec" ','Украсить'),('<button data-inv="eq" title="Герой и снаряжение (C)" id="mbag"','Сумка'),('<button data-inv="tal" title="Таланты (T)" id="mtal"','Таланты'),('<button id="meat" ','Еда'),('<button id="mprof" ','Профессии'),('<button id="mjour" ','Журнал'),('<button id="mfr" ','Вместе'),('<button id="mset" ','Настройки'),('<button id="mmenu" ','Герои'),('<button id="msnd" ','Звук')]:
    rep(a,a.replace('<button ',f'<button data-l="{l}" '))
# ---- меню: открыть, закрыть касанием мимо, звук виден сразу ----
rep("$('#mtog').onclick=()=>document.body.classList.toggle('mopen');$('#micro').addEventListener('click',()=>document.body.classList.remove('mopen'));",
"$('#mtog').onclick=()=>{document.body.classList.toggle('mopen');sfx('click')};$('#micro').addEventListener('click',e=>{if(!isTouch()||!e.target.closest('#msnd'))document.body.classList.remove('mopen')});addEventListener('pointerdown',e=>{if(document.body.classList.contains('mopen')&&!(e.target.closest&&e.target.closest('#micro,#mtog')))document.body.classList.remove('mopen')},true);")
rep("$('#msnd').style.color='var(--gold)'};sndIc();","$('#msnd').style.color='var(--gold)';$('#msnd').dataset.l=SFX.on?'Звук':'Без звука'};sndIc();")
rep("m.classList.add('on');paused=true;P.hold=false;\n m.querySelectorAll('.mbtn button')","m.classList.add('on');document.body.classList.remove('mopen');paused=true;P.hold=false;\n m.querySelectorAll('.mbtn button')")
# ---- точки «есть новое»: у журнала своя, на кнопке меню общая ----
rep("function updDot(){$$('.dot').forEach(d=>d.classList.toggle('on',!!S&&talFree()>0))}",
"const newDot=()=>$('#mtog').classList.toggle('new',!!$('#micro .dot.on'));\nfunction updDot(){$$('.dot').forEach(d=>{if(d.id!=='jdot')d.classList.toggle('on',!!S&&talFree()>0)});newDot()}")
rep("d.classList.toggle('on',!!dl&&(!dl.login||dl.tasks.some(q=>q.done&&!q.got)))}","d.classList.toggle('on',!!dl&&(!dl.login||dl.tasks.some(q=>q.done&&!q.got)));newDot()}")
# ---- графика ----
rep("""const R=new THREE.WebGLRenderer({canvas:cv,antialias:!LOWGFX,powerPreference:'high-performance'});""",
"""// Телефон: что уже известно о его скорости. g видеочип, l ступень (0 без теней, 1 тени, 2 ещё и сглаживание краёв), m выше какой не подниматься, r чёткость по местам
const GSET=(()=>{try{return JSON.parse(localStorage.getItem('dungeons.set')||'{}')||{}}catch(e){return{}}})(),ARS=Object.assign({g:'',l:0,m:2,r:{}},(()=>{try{return JSON.parse(localStorage.getItem('dungeons.ar')||'{}')}catch(e){return{}}})()),arSave=()=>{try{localStorage.setItem('dungeons.ar',JSON.stringify(ARS))}catch(e){}};ARS.l=Math.max(0,Math.min(2,ARS.l|0));if(!ARS.r||typeof ARS.r!=='object')ARS.r={};
const gfxWant=d=>{const g=GSET.gfx;return(g==='low'||g==='mid'||g==='high')&&(GSET.ga||g!==d)?g:'auto'};
const AAON=!LOWGFX||gfxWant('low')==='high'||gfxWant('low')==='auto'&&ARS.l>1;
if(LOWGFX)THREE.ShaderChunk.shadowmap_pars_fragment=THREE.ShaderChunk.shadowmap_pars_fragment.replace(/(#if defined\\( SHADOWMAP_TYPE_PCF \\))[^#]*#elif/,(m,a)=>a+`
 vec2 tx=vec2(1.)/shadowMapSize,tp=shadowCoord.xy*shadowMapSize-.5,tf=fract(tp),ta=(floor(tp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,ta,shadowCoord.z),texture2DCompare(shadowMap,ta+vec2(tx.x,0.),shadowCoord.z),tf.x),mix(texture2DCompare(shadowMap,ta+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,ta+tx,shadowCoord.z),tf.x),tf.y);
 #elif`);
const R=new THREE.WebGLRenderer({canvas:cv,antialias:AAON,powerPreference:'high-performance'});""")
rep("""const GFX0=LOWGFX?'low':(/Intel(?!.*Arc)/i.test(GPUNAME)||(navigator.hardwareConcurrency||8)<=4)?'mid':'high';
let GFXT=(()=>{try{const g=JSON.parse(localStorage.getItem('dungeons.set')||'{}').gfx;return g==='low'||g==='mid'||g==='high'?g:GFX0}catch(e){return GFX0}})();
R.setPixelRatio(Math.min(devicePixelRatio,LOWGFX?1:1.5));
""","""// видеочип телефона: 0 слабый, 1 средний, 2 сильный
const GPUC=(n=>{if(!n||/swiftshader|llvmpipe|softpipe|software|emulat/i.test(n))return 0;if(/apple|xclipse|maleoon|immortalis|nvidia|geforce/i.test(n))return 2;
 let m=n.match(/adreno\\D{0,9}(\\d{3})/i);if(m){const k=+m[1];return k===702?0:k>=620?2:k>=610||k===540||k===530?1:0}m=n.match(/mali-g(\\d+)/i);if(m){const k=+m[1];return k>=600?2:k===310?0:k>=500?1:k>=76?2:k>=57?1:0}return/powervr.*(dxt|dxtp|bxm|gm9)/i.test(n)?1:0})(GPUNAME);
if(LOWGFX&&ARS.g!==GPUNAME){Object.assign(ARS,{g:GPUNAME,l:GPUC>1?2:0,m:2,r:{}});arSave()}
const GFXD=LOWGFX?'low':(/Intel(?!.*Arc)/i.test(GPUNAME)||(navigator.hardwareConcurrency||8)<=4)?'mid':'high',GFX0=LOWGFX&&ARS.l>0?'mid':GFXD;
let GFXT=gfxWant(GFXD);if(GFXT==='auto')GFXT=GFX0;
R.setPixelRatio(Math.min(devicePixelRatio,LOWGFX?1:1.5));
""")
rep("const TLN=()=>GFXT==='low'?4:6;","const TLN=()=>GFXT==='low'||LOWGFX&&GFXT!=='high'?4:6;")
rep("const SET=Object.assign({gfx:GFX0,vol:70,labels:true,chat:true,autofood:true,daynight:true},(()=>{try{return JSON.parse(localStorage.getItem('dungeons.set')||'{}')}catch(e){return{}}})());",
"const SET=Object.assign({vol:70,labels:true,chat:true,autofood:true,daynight:true},GSET,{gfx:gfxWant(GFXD),ga:1});")
i=s.index("const AR={tier:null,");j=s.index("function applySet(){",i)
s=s[:i]+"""// Чёткость картинки. Каждую секунду меряем кадры. Медленно: рисуем проще. Плавно и с запасом: чётче. Если от мелкой картинки быстрее не стало, дело не в ней: чёткость возвращается и растёт, пока это ничего не стоит
const AR={tier:null,cap:1.5,min:.75,cur:1.5,ceil:1.5,acc:0,n:0,bad:0,good:0,calm:0,wait:50,cpu:0,cpw:60,hold:3,view:null,chk:null,fr:0,avg:0,top:0,low:0};
const arKey=()=>cur?cur.ui:'';
function arCap(){const a=SET.gfx==='auto',d=devicePixelRatio||1;AR.cap=Math.min(d,LOWGFX?a||GFXT==='mid'?2:GFXT==='low'?1:2.5:GFXT==='low'?1:GFXT==='mid'?1.5:2);AR.min=Math.min(AR.cap,GFXT==='low'&&!(a&&LOWGFX)?.6:.75);AR.ceil=AR.cap;AR.cur=a&&LOWGFX?Math.min(AR.cap,ARS.r[arKey()]>0?ARS.r[arKey()]:[1,1.5,2][GPUC]):AR.cap;AR.cpu=AR.bad=AR.good=0;AR.wait=50;AR.cpw=60;AR.chk=null;arApply()}
// на экране героев один герой и лёгкая сцена, там телефон всегда рисует чётко
function arApply(){const r=cur&&!cur.walk&&LOWGFX&&SET.gfx==='auto'?Math.max(AR.cur,Math.min(AR.cap,1.75)):AR.cur;try{R.setPixelRatio(Math.max(.5,Math.min(r,devicePixelRatio||1)))}catch(e){}}
function arGo(r){AR.cur=Math.round(Math.max(AR.min,Math.min(AR.cap,r))*20)/20;if(AR.cur>AR.cap)AR.cur=AR.cap;AR.hold=.7;AR.bad=AR.good=0;arApply();if(LOWGFX&&SET.gfx==='auto')ARS.r[arKey()]=AR.cur}
function arTick(raw){if(cur!==AR.view){AR.view=cur;AR.hold=3;AR.acc=AR.n=AR.bad=AR.good=AR.cpu=0;AR.ceil=AR.cap;AR.wait=50;AR.cpw=60;AR.chk=null;if(LOWGFX){arSave();const m=cur&&cur.walk&&SET.gfx==='auto'&&ARS.r[arKey()];if(m>0)AR.cur=Math.max(AR.min,Math.min(AR.cap,m));arApply()}return}
 if(!cur||!cur.walk||paused||!(raw>0)){AR.acc=AR.n=0;return}
 if(AR.cpu>0)AR.cpu-=raw;if(AR.hold>0){AR.hold-=raw;return}AR.acc+=Math.min(raw,.25);if(++AR.n<60&&AR.acc<1.2||AR.n<10)return;
 const t=AR.avg=AR.acc/AR.n,q=AR.chk;AR.acc=AR.n=0;AR.chk=null;
 if(q){if(q.r>AR.cur){if(q.t-t<q.t*(1-(AR.cur/q.r)**2)*.25){AR.cpu=AR.cpw;AR.cpw=Math.min(600,AR.cpw*2);AR.fr=1;AR.ceil=q.r;arGo(q.r);AR.low++;return}}
  else if(q.f?t>q.t*1.07:t>.0188&&t>q.t*1.08){AR.ceil=q.r;AR.fr=AR.calm=0;AR.wait=Math.min(800,AR.wait*2);arGo(q.r);return}}
 if(t>(AR.cur>1.2?.0208:.024)){AR.good=AR.calm=0;if(AR.cpu>0||AR.cur<=AR.min+.01){AR.low++;if(AR.cpu>0&&AR.fr&&AR.cur<AR.cap-.01){const r=AR.cur;arGo(r+.25);AR.ceil=Math.max(AR.ceil,AR.cur);AR.chk={r,t,f:1}}}else if(++AR.bad>1||t>.034){const r=AR.cur;arGo(Math.max(r*.62,Math.min(r-.15,r*Math.sqrt(.0185/t))));AR.ceil=AR.cur;AR.chk={r,t}}}
 else if(t<.0175){AR.bad=0;if(++AR.calm>=AR.wait&&AR.ceil<AR.cap){AR.ceil=AR.cap;AR.calm=0}if(++AR.good>=4&&AR.cur<AR.ceil-.01){const r=AR.cur;arGo(Math.min(AR.ceil,r+.25));AR.chk={r,t}}else if(AR.cur>=AR.cap-.01)AR.top++}
 else AR.bad=AR.good=0;
 arStep()}
// ступень для следующего запуска: телефон долго тянет полную чёткость, значит, есть запас на тени и сглаживание. Не тянет даже без чёткости, значит, ступенью ниже и больше не выше
function arStep(){if(!LOWGFX||SET.gfx!=='auto')return;if(AR.top>=25&&ARS.l<ARS.m){AR.top=-1e9;ARS.l++;arSave()}else if(AR.low>=12&&ARS.l>0){AR.low=-1e9;ARS.l--;ARS.m=ARS.l;arSave()}}
const arInfo=()=>{const d=devicePixelRatio||1,W=Math.round(STW*d),H=Math.round(STH*d),g=GPUNAME.replace(/^ANGLE \\((?:[^,()]+, )?(.*)\\)$/,'$1').replace(/,.*$| Direct3D.*$| vs_.*$/,'').trim();return`Картинка ${cv.width}×${cv.height}${cv.width<W-2?` из ${W}×${H}`:''}${AR.avg?`, кадров в секунду: ${Math.round(1/AR.avg)}`:''}.${g?` Видеочип: ${esc(g)}`:''}`};
"""+s[j:]
rep("function applySet(){try{if(SET.gfx!==AR.tier){AR.tier=SET.gfx;GFXT=SET.gfx;","function applySet(){try{if(SET.gfx!==AR.tier){AR.tier=SET.gfx;GFXT=SET.gfx==='auto'?GFX0:SET.gfx;")
rep("<div class=\"vrow\">${opt('gfx','low','Низкая')}${opt('gfx','mid','Средняя')}${opt('gfx','high','Высокая')}</div><p class=\"sm dim\">Низкая отключает тени и снижает разрешение: на слабых телефонах игра идёт плавнее.</p>",
"<div class=\"vrow\">${opt('gfx','auto','Авто')}${opt('gfx','low','Низкая')}${opt('gfx','mid','Средняя')}${opt('gfx','high','Высокая')}</div><p class=\"sm dim\">Авто: игра сама подбирает чёткость, чтобы картинка была красивой, а движение плавным. Низкая убирает тени и рисует проще, для самых слабых телефонов и компьютеров.</p>")
rep("Версия игры: ${GAMEV}</p>","Версия игры: ${GAMEV}<br>${arInfo()}</p>")
# тени на телефоне обновляются через кадр: вдвое меньше работы, на глаз то же самое
rep("if(!dwOn()&&!BM.on||!(WFRM=(WFRM+1)%4))R.render(cur.sc,cur.cam);","if(LOWGFX&&R.shadowMap.enabled){R.shadowMap.autoUpdate=false;if(cur!==SHV||(SHF^=1)){SHV=cur;R.shadowMap.needsUpdate=true}}if(!dwOn()&&!BM.on||!(WFRM=(WFRM+1)%4))R.render(cur.sc,cur.cam);")
rep("const clock=new THREE.Clock();let UIT=0,CMPV=null;","const clock=new THREE.Clock();let UIT=0,CMPV=null,SHF=0,SHV=null;")
rep("PV.r.setPixelRatio(Math.min(GFXT==='low'?1:2,devicePixelRatio||1))","PV.r.setPixelRatio(Math.min(SET.gfx==='low'?1:2,devicePixelRatio||1))")
open(sys.argv[2],'w',encoding='utf-8').write(s)
