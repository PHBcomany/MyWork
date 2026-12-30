# имя класса с учётом пола в окнах игры, у друга и у горожанок (после p_sex.py)
import sys
s = open(sys.argv[1], encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit('пол, окна: ожидалось %d, найдено %d: %s' % (n, c, a[:140]))
    s = s.replace(a, b)


# ---------- 1. окна ----------
rep("${esc(DB.chars[DB.cur].name)} · ${C.n} · ур. ${S.lv}", "${esc(DB.chars[DB.cur].name)} · ${clsN(C,S.app)} · ур. ${S.lv}")
rep("$('#ucls').textContent=C.n;", "$('#ucls').textContent=clsN(C,S.app);")
rep("$('#hsub').textContent=`${C.n} · ", "$('#hsub').textContent=`${clsN(C,S.app)} · ")
rep("<span>${CL[ch.S.c].n} · ур. ${ch.S.lv||1}", "<span>${clsN(CL[ch.S.c],ch.S.app)} · ур. ${ch.S.lv||1}")
rep("<h2>${esc(ch.name)}</h2><div>${c.n} · уровень", "<h2>${esc(ch.name)}</h2><div>${clsN(c,ch.S.app)} · уровень")
rep('<b style="font-size:18px">${c.n}</b>', '<b style="font-size:18px">${clsN(c,ch.S.app)}</b>')
rep("<b>${esc(h.name)}</b><span>${k.n}${XF.badge(h)}</span>", "<b>${esc(h.name)}</b><span>${clsN(k,h.S.app)}${XF.badge(h)}</span>")
# создание героя: имя класса в списке и в заголовке меняется сразу вместе с полом
rep("$('#cinfo').innerHTML=`<h1>${C.n}</h1>", "$('#cinfo').innerHTML=`<h1>${clsN(C,createApp)}</h1>")
rep("$$('.cbtn').forEach((b,j)=>b.classList.toggle('on',j===i));",
    "$$('.cbtn').forEach((b,j)=>{b.classList.toggle('on',j===i);b.querySelector('div').firstChild.nodeValue=clsN(CL[j],createApp)});")
# случайное имя подходит герою
rep("const NAMES=['Арвен','Борга','Тихомир','Ильса','Кейр','Мирра','Добрыня','Рангар','Велена','Торн'];",
    "const NAMES=['Борг','Тихомир','Кейр','Добрыня','Рангар','Торн','Ратмир','Волот'],NAMESF=['Арвен','Ильса','Мирра','Велена','Злата','Ярина','Сигрид','Лиара'],nmAny=()=>pick(createApp.g==='f'?NAMESF:NAMES);")
rep("($('#cname').value.trim()||pick(NAMES))", "($('#cname').value.trim()||nmAny())")
rep("$('#cname').placeholder='Имя героя'+(innerWidth>1100?', например '+pick(NAMES):'');pickC(createC)}", "cGen=null;pickC(createC)}")
rep(" function pickC(i){createC=i;",
    " let cGen=null;function pickC(i){createC=i;if(cGen!==(createApp.g||'m')){cGen=createApp.g||'m';$('#cname').placeholder='Имя героя'+(innerWidth>1100?', например '+nmAny():'')}")
# друг по сети: подпись над головой и список «Играть вместе»
rep("if(typeof r.ap==='string'&&r.ap.length<1500)p.ap=r.ap;const key=ci+'|'+nm+'|'+(p.ap||''),lb=nm+' · '+CL[ci].n+' '+lv;",
    "if(typeof r.ap==='string'&&r.ap.length<1500)p.ap=r.ap;p.cn=clsN(CL[ci],{g:/^\\[\\{[^}]*\"g\":\"f\"/.test(p.ap||'')?'f':'m'});const key=ci+'|'+nm+'|'+(p.ap||''),lb=nm+' · '+p.cn+' '+lv;")
rep("<b>${esc(p.nm)}</b><span>${p.C.n}, ${p.lv} ур. ·", "<b>${esc(p.nm)}</b><span>${p.cn||p.C.n}, ${p.lv} ур. ·")
# окно героя: кнопка называется по делу
rep("${invLookMode===2?'Готово':'Лицо и волосы'}", "${invLookMode===2?'Готово':'Внешность'}")
rep("`<h3>Лицо и волосы</h3><p class=\"sm dim\" style=\"margin:0 0 8px\">Меняйте сколько угодно, это бесплатно.",
    "`<h3>Внешность</h3><p class=\"sm dim\" style=\"margin:0 0 8px\">Пол, лицо и причёску можно менять сколько угодно, это бесплатно.")

# пол героя выбирают над самим героем, а не в конце длинной панели
rep("<div class=\"dim sm\">Класс выбирается один раз. Дом у всех ваших героев общий</div></div>",
    "<div class=\"dim sm\">Класс выбирается один раз. Дом у всех ваших героев общий</div></div><div id=\"cgen\" class=\"p\" role=\"group\" aria-label=\"Пол героя\"><button type=\"button\" class=\"apb\" data-av=\"m\">Мужчина</button><button type=\"button\" class=\"apb\" data-av=\"f\">Женщина</button></div>")
rep("appBind($('#cinfo'),createApp,()=>pickC(createC));",
    "$$('#cgen button').forEach(b=>{b.classList.toggle('on',b.dataset.av===cGen);b.onclick=()=>{createApp.g=b.dataset.av;pickC(createC)}});appBind($('#cinfo'),createApp,()=>pickC(createC));")
rep("function appUI(a){", "function appUI(a,ng){")
rep("return `<div class=\"aprow\"><b>Пол</b>${bt('g','m','Мужской')}${bt('g','f','Женский')}</div><div class=\"aprow\"><b>Причёска</b>",
    "return `${ng?'':`<div class=\"aprow\"><b>Пол</b>${bt('g','m','Мужской')}${bt('g','f','Женский')}</div>`}<div class=\"aprow\"><b>Причёска</b>")
rep("<div class=\"sec\">Внешность</div>${appUI(createApp)}", "<div class=\"sec\">Внешность</div>${appUI(createApp,1)}")
i = s.index("</style>")
s = s[:i] + '''/* создание героя: пол над героем, кнопка переноса не заходит на заголовок и на панели */
#cgen{position:absolute;left:50%;top:88px;transform:translateX(-50%);display:flex;gap:6px}#cgen .apb{min-width:92px;min-height:34px;font-size:14px;padding:5px 14px;background:#1b1624e6}#cgen .apb.on{border-color:#e9b961;background:#3a2c1ef0;color:#ffe2a8}
#clist .cbtn{flex:none}
@media(min-width:821px) and (min-height:521px){#cgen{left:calc(50% - 67px)}#cxf{left:calc(50% - 67px);top:auto;bottom:94px;transform:translateX(-50%)}}
@media(min-width:821px) and (max-width:1180px) and (min-height:521px){#cback{left:calc(50% - 67px);top:auto;bottom:94px;transform:translateX(-50%)}}
@media(max-height:520px) and (orientation:landscape){#cgen{left:calc(50% + (min(196px,25vw) - min(300px,37vw))/2);top:40px}#cgen .apb{min-width:78px;min-height:32px;font-size:13px;padding:3px 10px}#cxf,#cback{left:calc(50% + (min(196px,25vw) - min(300px,37vw))/2);transform:translateX(-50%);white-space:nowrap}}
@media(max-height:520px) and (max-width:880px) and (orientation:landscape){#cxf .wd{display:none}}
@media(max-width:820px) and (orientation:portrait){#cgen{top:84px}}
/* список друзей слева и подсказка по клавишам не накрывают друг друга */
@media(max-height:640px){body:not(.touch):has(#party .pm) .help{display:none}}body:not(.touch):has(#party .pm~.pm~.pm~.pm) .help{display:none}
/* окно героя на узком телефоне: имя в две строки, обе кнопки видны без прокрутки */
@media(max-height:520px) and (min-width:600px) and (max-width:699px){.hnm{white-space:normal;line-height:1.2}.hmid #hprev{height:148px}.hmid .btn{min-height:32px}.hside .aprow b{width:100%}#clist .cbtn{gap:7px;padding:3px 4px;font-size:14.5px}}
''' + s[i:]

# ---------- 2. горожанки, мастерицы и наставницы ----------
rep("'Горожанка':()=>({ap:fkAp(['long','tail','fringe'],0),", "'Горожанка':()=>({ap:fkAp(['long','tail','bob','braid','waves','twin','bun'],0,{g:'f'}),")
rep("'Служанка':()=>({ap:fkAp(['tail','fringe'],0),", "'Служанка':()=>({ap:fkAp(['bun','braid','bob'],0,{g:'f'}),")
rep("goods:{ap:FKA('tail',0,0x5a3a20,1),", "goods:{ap:FKA('braid',0,0x5a3a20,1,{g:'f'}),")
rep("flowers:{ap:FKA('long',0,0xd8b060,0),", "flowers:{ap:FKA('waves',0,0xd8b060,0,{g:'f'}),")
rep("ench:{ap:FKA('long',0,0x2a1f34,0,{ec:0x9a5ae0}),", "ench:{ap:FKA('waves',0,0x2a1f34,0,{g:'f',ec:0x9a5ae0}),")
rep("healer:{ap:FKA('fringe',0,0x8a5a2e,0,{ec:0x3aa04a}),", "healer:{ap:FKA('bun',0,0x8a5a2e,0,{g:'f',ec:0x3aa04a}),")
rep("weapon:{ap:FKA('tail',0,0xc85a2a,1,{brow:1,", "weapon:{ap:FKA('tail',0,0xc85a2a,1,{g:'f',brow:1,")
rep("fruit:{ap:FKA('tail',0,0x8a3a1e,1),", "fruit:{ap:FKA('braid',0,0x8a3a1e,1,{g:'f'}),")
rep("herbal:{ap:FKA('tail',0,0x3a2416,1),", "herbal:{ap:FKA('twin',0,0x3a2416,1,{g:'f'}),")
rep("scholar:{ap:FKA('tail',0,0x7a4a2e,0,{ec:0x3a8ad8}),", "scholar:{ap:FKA('bun',0,0x7a4a2e,0,{g:'f',ec:0x3a8ad8}),")
rep("hearth:{ap:FKA('long',0,0xc85a2a,0,{ec:0xd0a030}),", "hearth:{ap:FKA('waves',0,0xc85a2a,0,{g:'f',ec:0xd0a030}),")
rep("FKP.snow={ap:FKA('long',0,0xe4c070,0,{ec:0x3a8ad8,", "FKP.snow={ap:FKA('long',0,0xe4c070,0,{g:'f',ec:0x3a8ad8,")
rep("const MAP2={mage:{h:'long',b:0,hc:0xe4e4f2},priest:{h:'long',b:0,hc:0xd8b060},",
    "const MAP2={mage:{g:'f',h:'long',b:0,hc:0xe4e4f2},priest:{g:'f',h:'braid',b:0,hc:0xd8b060},")
rep("rogue:{h:'fringe',b:0,hc:0x2a2230}};", "rogue:{g:'f',h:'bob',b:0,hc:0x2a2230}};")

open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('пол, окна и горожанки: готово', len(s))
