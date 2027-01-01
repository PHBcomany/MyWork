# p_ui.py <вход> <выход> : новый интерфейс версии 56. Рамки рисует skin.py, оформление в skin56.css, раскладка окон в ui56.css
import sys, os, re, subprocess
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'ui')
R = lambda n: open(os.path.join(H, n), encoding='utf-8').read()
SK = os.environ.get('SKIN', '/tmp/qa/w56/skin')
subprocess.check_call([sys.executable, os.path.join(H, 'skin.py'), SK], stdout=subprocess.DEVNULL)

# ---------- оформление ----------
d.cut('/* ===== Тема в стиле примеров', '.toast,#toast div{border:1px solid #8a6634}', '')
d.rep('.toast,#toast div{border:1px solid #8a6634}', '')
th = ''
for k in 'abc':
    t = open(os.path.join(SK, 'theme_%s.css' % k), encoding='utf-8').read().strip()
    assert t.startswith(':root{'), k
    th += (':root,.sk-a{' if k == 'a' else '.sk-%s{' % k) + t[len(':root{'):] + '\n'
css = open(os.path.join(SK, 'common.css'), encoding='utf-8').read() + th + R('skin56.css') + '\n' + R('ui56.css') + '\n' + R('win56.css') + '\n' + R('phone56.css')
# подкладка цвета середины под каждой рамкой с заливкой: стыки кусков картинки не видны ни при каком увеличении экрана
FL = r'var\(--i-(btp?|bgp?|bbp?|rw|ro|in)\)'
def pad(m):
    b = m.group(2)
    f = re.search(r'border-image:' + FL + r'[^;]*fill', b); g = re.search(r'border-image-source:' + FL, b)
    if not f and not g: return m.group(0)
    if 'background:none' in b: b = b.replace('background:none', 'background:var(--f) padding-box')
    elif f and 'background' not in b: b = b.rstrip(';') + ';background:var(--f) padding-box'
    b = '--f:var(--q-%s);' % (f or g).group(1) + b
    return m.group(1) + '{' + b + '}'
css = re.sub(r'([^{}]+)\{([^{}]*)\}', pad, css)
css = re.sub(r'/\*.*?\*/\n?', '', css, flags=re.S)
i = d.s.index('</style>')
d.s = d.s[:i] + css.rstrip() + '\n' + d.s[i:]

# ---------- разметка ----------
# старый просмотрщик: пояснения в оформлении убираются до разбора, запятая в них ломала правило
d.rep('let c=st.textContent;const H=[];','let c=st.textContent.replace(/\\/\\*[^]*?\\*\\//g,"");const H=[];')
d.rep('<button class="btn ghost" id="invx">Закрыть</button>', '<span class="mon" id="invm"></span><button class="mx" id="invx" aria-label="Закрыть">✕</button>')
d.rep('<button class="btn ghost" id="crx">Закрыть</button>', '<button class="mx" id="crx" aria-label="Закрыть">✕</button>')
d.rep("closeModal();if(cur&&cur.leave)try{cur.leave()}", "closeModal();document.body.classList.remove('rcme');if(cur&&cur.leave)try{cur.leave()}")
d.rep("if(k!==rcL){rcL=k;el.style.display=c?'block':'none'}", "if(k!==rcL){rcL=k;el.style.display=c?'block':'none';document.body.classList.toggle('rcme',k==='me')}")
d.rep('<button data-t="bag">Инвентарь <kbd>I</kbd></button>', '<button data-t="bag">Сумка <kbd>I</kbd></button>')
d.rep('<button data-l="Звук" id="msnd" title="Звук вкл/выкл"></button>', '<button data-l="Звук" id="msnd" title="Звук вкл/выкл"></button><button data-l="Подсказки" id="mhelp" title="Подсказки по клавишам"></button>')
# тема ставится до первого кадра, пока игра ещё загружается
d.rep("<script>\n// игра не смогла открыться", "<script>\ntry{const k=JSON.parse(localStorage.getItem('dungeons.set')||'{}').skin;if(k==='b'||k==='c')document.documentElement.classList.add('sk-'+k)}catch(e){}\n// игра не смогла открыться")

# ---------- сумка и окно героя ----------
d.cut('function cellHtml(it,src,i){', 'function selItem(){', '''function cellHtml(it,src,i,cls){if(!it)return `<button class="cell empty" data-dsrc="${src}" data-di="${i}" tabindex="-1"></button>`;const on=invSel&&invSel.src===src&&invSel.i===i;
 return `<button class="cell ${on?'sel':''} ${canWear(it)||src!=='inv'&&src!=='stash'?'':'nouse'} ${cls||''}" data-src="${src}" data-i="${i}" data-dsrc="${src}" data-di="${i}" style="--r:${RAR[it.r][1]}" title="${esc(it.n)}">${itemPix(it)}<b>${it.l}</b>${it.ench&&ENC[it.ench]?`<i class="enx" style="--c:${hx(ENC[it.ench].c)}"></i>`:''}${it.run?'<i class="run"></i>':''}${src!=='eq'&&itUp(it)?'<i class="upg"></i>':''}</button>`}
''')
d.rep("return src==='eq'?S.eq[i]:src==='inv'?S.inv[i]:S.stash[i]}\n", "return src==='eq'?S.eq[i]:src==='inv'?S.inv[i]:src==='stash'?S.stash[i]:null}\n")
d.cut('function itemCard(it,src){', 'function renderInv(){', '')
d.rep("invLookMode=false;invLook=null;invSel=null;invWasPaused=paused;", "invLookMode=false;invLook=null;invSel=null;bagJ=null;bagCat='all';invWasPaused=paused;$('#invb').scrollTop=0;")
d.rep("function renderInv(){const el=$('#invb'),t=gstats();", "function renderInv(){const el=$('#invb'),t=gstats();{const m=$('#invm');if(m)m.innerHTML=`<span title=\"Золото героя\">${COIN}${gold()}</span><span title=\"Печати очага: на них обустраивают дом. Общие для всех героев\">${SEAL}${DB.acc.seals||0}</span>`}")
d.cut(" const it=selItem();\n el.innerHTML=`<div class=\"invg bagonly\">", "// ===== Окно героя: кукла как в WoW", " const kz=invMode+bagCat,sc=el._k===kz?[...el.querySelectorAll('.bagc,.det')].map(e=>e.scrollTop):[];bagTab(el);el._k=kz;el.querySelectorAll('.bagc,.det').forEach((e,i)=>{if(sc[i])e.scrollTop=sc[i]})}\n")
d.cut('function heroTab(el,t){', 'function moveRes(k,toChest){', R('bag56.js'))
d.rep("invTab=b.dataset.t;invSel=null;invLookMode=false;invLook=null;renderInv()", "invTab=b.dataset.t;invSel=null;bagJ=null;invLookMode=false;invLook=null;$('#invb').scrollTop=0;sfx('click');renderInv()")
# вещь и запас можно отпустить в любом месте сундука или сумки, не только на ячейке
d.cut("function resDrag(e,b){", "// вещь тянут мышью или пальцем", '''const zoneAt=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('[data-zone]'):null};
function resDrag(e,b){const k=b.dataset.res,src=b.dataset.rsrc;if(src==='bag'&&!(S.store[k]>0))return;const end=()=>{sfx('click');save();renderInv();if(cur&&cur.onInv)cur.onInv()},at=(x,y)=>{const z=zoneAt(x,y);return z&&(z.dataset.zone==='chest')===(src==='bag')?z:null};
 dragPtr(e,b,{at,drop(x,y){if(at(x,y)){moveRes(k,src==='bag');end()}else renderInv()},tap(){moveRes(k,src==='bag');end()}})}
''')
d.cut("function dragStart(e,b){", "function dropAt(x,y){", '''function dragStart(e,b){const src=b.dataset.src,i=src==='eq'?b.dataset.i:+b.dataset.i,at=(x,y)=>{const t=dropAt(x,y);if(t)return t;const el=document.elementFromPoint(x,y);return !el||!el.closest?null:src==='eq'?el.closest('.hside'):invTab==='bag'&&invMode==='stash'?el.closest('[data-zone]'):null};
 dragPtr(e,b,{at,drop(x,y){const t=at(x,y);if(!t){renderInv();return}const d=t.dataset,ds=d.dsrc||(d.zone==='chest'?'stash':'inv');dropItem(src,i,ds,ds==='eq'?d.di:d.dsrc?+d.di:(ds==='stash'?S.stash:S.inv).length)}})}
''')
a = d.cut("if(a==='salv'){take();const g=", " invSel=null;save();renderInv();if(cur&&cur.onInv)cur.onInv()}", "if(a==='salv'){take();const g=salvGet(it);salvPut(g);sfx('hit');toast('Разобрано: '+salvTxt(g).toLowerCase())}\n")
assert 'bagRun' in a
# высокий узкий портрет: камера берёт шире, чтобы щит и рога не обрезались
d.rep("PV.cam.aspect=w/hh;PV.cam.updateProjectionMatrix();", "PV.cam.aspect=w/hh;PV.cam.fov=2*Math.atan(Math.tan(PI/12)*Math.max(1,.8/PV.cam.aspect))*180/PI;PV.cam.updateProjectionMatrix();")
# умения: квадратная плитка без своей рамки, рамку даёт ячейка
d.rep('<rect x="2" y="2" width="92" height="92" rx="16" fill="url(#${id}b)"/>', '<rect width="96" height="96" fill="url(#${id}b)"/>')
d.rep('<rect x="4" y="4" width="88" height="88" rx="14" fill="none" stroke="#e8c070" stroke-width="3" opacity=".85"/><path d="M10 14q38-10 76 0" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/></svg>', '<path d="M0 0H96V5H5V96H0z" fill="#fff" opacity=".2"/><path d="M96 0V96H0V91H91V0z" fill="#000" opacity=".28"/></svg>')

# ---------- окно крафта ----------
d.cut("let crNeed=null;const crTr={};", " $$('#crd [data-nk]').forEach(b=>b.onclick=", R('craft56.js'))
d.rep("crH=H||crH;crSel=null;paused=true;", "crH=H||crH;crSel=null;crKey='';paused=true;")

# ---------- торговец: закрыть крестиком, золото в шапке, уровень вещи и стрелка «лучше надетой» на ячейке ----------
d.rep("""<button class="${tc?'mx':'btn ghost'}" id="vx" aria-label="Закрыть">${tc?'✕':'Закрыть'}</button></div>""", """${tc?'':`<span class="mon vgold"><span title="Ваше золото">${COIN}${gold()}</span></span>`}<button class="mx" id="vx" aria-label="Закрыть">✕</button></div>""")
d.rep("""<div class="vgold">Ваше золото: <b>${gold()}</b> ${COIN}</div><div class="dim sm vft">""", """<div class="dim sm vft">""")
d.rep("""style="--r:${RAR[it.r][1]}">${itemPix(it)}</button>`).join('')||'<span class="dim sm">Пусто</span>';""", """style="--r:${RAR[it.r][1]}">${itemPix(it)}<b>${it.l}</b>${itUp(it)?'<i class="upg"></i>':''}</button>`).join('')||'<span class="dim sm">Пусто</span>';""")
d.rep("""<span class="vi">${ic}${g.n>1?`<b>${g.n}</b>`:''}</span>""", """<span class="vi" style="${it?`--r:${RAR[it.r][1]}`:''}">${ic}${g.n>1?`<b>${g.n}</b>`:''}${it&&itUp(it)?'<i class="upg"></i>':''}</span>""")

# ---------- окна ----------
d.cut("function modal(title,html,btns){", "// клавиатура телефона ложится поверх игры", '''function modal(title,html,btns){html=tkx(html);const m=$('#modal'),cx=btns.some(b=>!b[1]),cl=b=>!b[1]&&b[0]==='Закрыть';m.innerHTML=`<div class="mbox pn p">${cx?'<button class="mx" aria-label="Закрыть">✕</button>':''}<h2>${title}</h2><div class="mbody">${html}</div><div class="mbtn${btns.every(cl)?' no':''}">${btns.map((b,i)=>`<button data-i="${i}" class="btn ${b[2]||''}${cl(b)?' mcl':''}">${b[0]}</button>`).join('')}</div></div>`;m.classList.add('on');document.body.classList.remove('mopen');paused=true;P.hold=false;
 m.querySelectorAll('.mbtn button').forEach(el=>el.onclick=()=>{const f=btns[+el.dataset.i][1];closeModal();f&&f()});if(cx)m.querySelector('.mx').onclick=closeModal;const f=m.querySelector('.mbtn button:not(.mcl)')||m.querySelector('.mx');f&&f.focus()}
''')
d.rep("'chat',!SET.chat);document.body.classList.toggle('nolabels',!SET.labels)}" if "'chat',!SET.chat)" in d.s else "document.body.classList.toggle('nolabels',!SET.labels)}", "document.body.classList.toggle('nolabels',!SET.labels);skinSet();helpSync()}")
d.cut("function openSettings(){", "// ===== достижения и ежедневные задания =====", R('set56.js'))
d.cut("function runHud(){", "// ===== настройки =====", '')

# ---------- панели в игре ----------
d.rep("$('#msnd').style.color='var(--gold)';", '')
i = d.s.index("$('#mdec').innerHTML=svg('home')+'<kbd>B</kbd>';")
j = d.s.index("$$('[data-inv]').forEach(b=>b.onclick=()=>openInv(b.dataset.inv));", i)
b = d.s[i:j]
def one(a, z):
    global b
    assert b.count(a) == 1, (b.count(a), a[:90])
    b = b.replace(a, z)
one("$('#mdec').innerHTML=svg('home')+'<kbd>B</kbd>'", "$('#mdec').innerHTML=pxImg('mi_home')+'<kbd>B</kbd>'")
one("$('#mbag').innerHTML=svg('armor')+", "$('#mbag').innerHTML=pxImg('cat_all')+")
one("$('#mtal').insertAdjacentHTML('afterbegin',svg('rune')+", "$('#mtal').insertAdjacentHTML('afterbegin',pxImg('mi_tal')+")
one("$('#meat').innerHTML=svg('pot')+", "$('#meat').innerHTML=pxImg('bowl',0xb8653a,{c:'#f08a2c',d:'#62ba4c'})+")
b = re.sub(r"\$\('#mprof'\)\.innerHTML='<svg.*?</svg><kbd>P</kbd>'", "$('#mprof').innerHTML=pxImg('mi_prof')+'<kbd>P</kbd>'", b, 1)
b = re.sub(r"\$\('#mmenu'\)\.innerHTML='<svg.*?</svg>'", "$('#mmenu').innerHTML=pxImg('mi_men')", b, 1)
b = re.sub(r"\$\('#mfr'\)\.innerHTML='<svg.*?</svg><kbd>O</kbd>'", "$('#mfr').innerHTML=pxImg('mi_fr')+'<kbd>O</kbd>'", b, 1)
one("svg('trophy')+'<kbd>J</kbd>'", "pxImg('mi_jour')+'<kbd>J</kbd>'")
one("$('#mset').innerHTML=svg('gear')", "$('#mset').innerHTML=pxImg('mi_set')")
b, n = re.subn(r"\$\('#msnd'\)\.innerHTML=`<svg.*?</svg>`;", "$('#msnd').innerHTML=pxImg(SFX.on?'mi_snd':'mi_mut');", b, 1)
assert n == 1 and b.count("pxImg('mi_") == 7, (n, b.count("pxImg('mi_"))
b += "$('#mhelp').innerHTML=pxImg('mi_help');$('#mhelp').onclick=()=>helpTog();\n"
d.s = d.s[:i] + b + d.s[j:]
# строка этажей вместо длинной надписи, совет о подземелье один раз сообщением
d.rep("(B.tip?' · '+B.tip:'');\n", "'';floorRow(f);biomeTip(B);\n")
d.rep("$('#nyq').innerHTML=' · <b>Q</b> — снежок'", "$('#nyq').innerHTML='<kbd>Q</kbd>снежок'")
# над этажом только временные эффекты: еда, отдых, эликсир. Пассивные умения описаны в «Приёмах»
d.rep("$('#pas').innerHTML=C.ps.map(b=>`<span class=\"ic pas\" data-n=\"Пассивка: ${b[0]}, ${b[1]}\">${svg(BI[b[2]])}</span>`).join('')+(P.food?", "$('#pas').innerHTML=(P.food?")
d.rep("<em>${tch?`Перезарядка ${mvSec(s[2])}`:`Клавиша ${i+1}, перезарядка ${mvSec(s[2])}`}</em><span>${s[1]}</span></button>`).join('')}</div></div></div>`;", "<em>${tch?`Перезарядка ${mvSec(s[2])}`:`Клавиша ${i+1}, перезарядка ${mvSec(s[2])}`}</em><span>${s[1]}</span></button>`).join('')}</div><h3>Действуют всегда</h3><div class=\"mvg\">${C.ps.map(b=>`<div class=\"mvr ps\"><span class=\"ic pas\">${svg(BI[b[2]])}</span><b>${b[0]}</b><span>${b[1]}</span></div>`).join('')}</div></div></div>`;")
# еда и свиток рисуются теми же пиксельными картинками, что в сумке
d.rep("{i:svg('pot'),c:0x7a5a2a,l:'Еда'", "{i:pxImg('bowl',0xb8653a,{c:'#f08a2c',d:'#62ba4c'}),c:0x7a5a2a,l:'Еда'")
d.rep('<span class="ic" style="--c:${a[2]}">${svg(a[1])}</span><i class="n"></i><i class="key">${a[4]}</i>', '<span class="ic" style="--c:${a[2]}">${a[0]===\'s\'?resPix(\'scroll\'):svg(a[1])}</span><i class="n"></i><i class="key">${a[4]}</i>')
d.rep('<span class="ic" style="--c:${col}">${svg(ic)}</span>${cd?', '<span class="ic" style="--c:${col}">${x===\'s\'?resPix(\'scroll\'):svg(ic)}</span>${cd?')
# квадратная карта
d.rep("x.beginPath();x.arc(c,c,c-2,0,7);x.clip();x.fillStyle=V.bg", "x.beginPath();x.rect(0,0,W,W);x.clip();x.fillStyle=V.bg")
d.rep("const d=Math.hypot(X-c,Z-c);if(d>c+8+(m.R||0)*k&&!m.edge)continue;", "const d=Math.max(Math.abs(X-c),Math.abs(Z-c));if(d>c+8+(m.R||0)*k&&!m.edge)continue;")
d.rep("b=pz(FSA[1])-W/2,L=Math.hypot(a,b),", "b=pz(FSA[1])-W/2,L=Math.max(Math.abs(a),Math.abs(b)),")
d.rep(" x.strokeStyle='#e9b961';x.lineWidth=3;x.beginPath();x.arc(c,c,c-2,0,7);x.stroke();x.textAlign='center';", " x.textAlign='center';")
d.rep("x.fillStyle='#000b';x.fillRect(c-w,W-25-h/2+7,w*2,h);x.fillStyle='#f2e6c8';x.fillText(t,c,W-17);return o}", "x.fillStyle='#000b';x.fillRect(c-w,W-h-2,w*2,h);x.fillStyle='#f2e6c8';x.fillText(t,c,W-h/2-1);return o}")
# новые значки и подсказки
d.rep("const itemIc=it=>", R('pix56.js') + "const itemIc=it=>") if d.s.index('const PXI={') < d.s.index('const itemIc=it=>') else d.rep("function itemPix(it){", R('pix56.js') + "function itemPix(it){")
d.rep("// ===== настройки =====\n", R('hud56.js') + "// ===== настройки =====\n")
d.save(sys.argv[2])
