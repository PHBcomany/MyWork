# версия 48, часть 2: перенос героев на другое устройство
import sys,os
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
rd=lambda n:open(os.path.join(D,n),encoding='utf-8').read()
rep("// ===== Быстрая панель: еда и зелья без сумки =====",rd('xf.js').rstrip()+"\n\n// ===== Быстрая панель: еда и зелья без сумки =====")
i=s.index('</style>');s=s[:i]+rd('xf.css').rstrip()+'\n'+s[i:]
# список героев: портреты, кнопка переноса, отметка «на телефоне»
rep("""<span class="av">${svg(k.ic)}</span><div><b>${esc(h.name)}</b><span>${k.n}</span></div><em>${h.S.lv||1}</em>""","""<span class="av" data-fc="${i}">${svg(k.ic)}</span><div><b>${esc(h.name)}</b><span>${k.n}${XF.badge(h)}</span></div><em>${h.S.lv||1}</em>""")
rep("""  <div class="row"><button class="btn ghost" data-vox="${chSel}" ""","""  <button class="btn ghost" id="chxf">${XFI}Перенести на другое устройство</button><div class="row"><button class="btn ghost" data-vox="${chSel}" """)
rep("let chSel=-1,chShow=null;","let chSel=-1,chShow=null;const XFI='<svg viewBox=\"0 0 24 24\"><path d=\"M15 3l6 5-6 5v-3.500H4v-3h11zM9 11l-6 5 6 5v-3.500h11v-3H9z\"/></svg>';\nfunction chPlay(i){const c=DB.chars[i],f=()=>{useChar(i);runBack();goL(bootView())};if(c.away)XF.ask(c,f);else f()}")
rep("b.ondblclick=()=>{useChar(+b.dataset.sel);runBack();goL(bootView())}","b.ondblclick=()=>chPlay(+b.dataset.sel)")
rep("b.onclick=()=>{useChar(+b.dataset.play);runBack();goL(bootView())}","b.onclick=()=>chPlay(+b.dataset.play)")
rep("const n=el.querySelector('#newc');if(n)n.onclick=()=>go('create');if(chShow)chShow(ch)}","const n=el.querySelector('#newc');if(n)n.onclick=()=>go('create');el.querySelector('#chxf').onclick=()=>XF.open();if(chShow)chShow(ch);faceFill(el,i=>DB.chars[i])}")
rep("enter(){chSel=-1;renderChars()}","enter(){chSel=XF.sel();renderChars()}")
rep("go(S?bootView():DB.chars.length?'chars':'create');","go(S?DB.chars[DB.cur].away?'chars':bootView():DB.chars.length?'chars':'create');")
rep(".chrow b{display:block;font-size:17px}",".av.fc{background-size:cover!important}.av.fc svg{display:none!important}.chrow b{display:block;font-size:17px}")
# первый запуск на новом устройстве: герой уже может жить на другом
rep("""<button class="btn ghost p" id="cback">← К героям</button>""","""<button class="btn ghost p" id="cback">← К героям</button><button class="btn ghost p" id="cxf">Перенести героя<span class="wd"> с другого устройства</span></button>""")
rep("$('#cback').onclick=()=>go('chars');$('#cname')","$('#cback').onclick=()=>go('chars');$('#cxf').style.display=DB.chars.length?'none':'';$('#cxf').onclick=()=>XF.open();$('#cname')")
# «Играть вместе»: комнаты переноса в список игр не попадают
rep("near=l.filter(g=>g&&typeof g.ip==='string').slice(0,8)","near=l.filter(g=>g&&typeof g.ip==='string'&&String(g.name||'').charAt(0)!==XF.MK).slice(0,8)")
rep("""<p class="sm dim">Адрес показан у друга после кнопки «Открыть свою игру».</p>`}""","""<p class="sm dim">Адрес показан у друга после кнопки «Открыть свою игру».</p><div class="sec">Играете на двух устройствах?</div><div class="tgb"><button class="btn ghost" data-a="xf">Перенести своих героев</button></div>`}""")
rep("if(a==='room')newRoom();","if(a==='xf')XF.open();if(a==='room')newRoom();")
rep("return{tick,mark,together,follow:follow1,","return{tick,mark,together,L0,follow:follow1,")
rep("""<p class="sm dim" style="margin-top:14px">Версия игры: ${GAMEV}</p>`,[['Готово']]);""","""<div class="sec">Сохранение</div><div class="vrow"><button class="btn ghost" id="sxf">Перенос и запасная копия</button></div><p class="sm dim" style="margin-top:14px">Версия игры: ${GAMEV}</p>`,[['Готово']]);$('#sxf').onclick=()=>XF.open();""")
open(f if len(sys.argv)<3 else sys.argv[2],'w',encoding='utf-8').write(s);print('p2 ok',len(s))
