# Окно «Двор и дом»: первый раздел «Стройка», окно выбора дома, затемнение на время сна, подсказки двора
import sys
sys.path.insert(0, '/tmp/qa/town/src52')
from lib import Doc
d = Doc(sys.argv[1], 'окно')
rep, cut = d.rep, d.cut
ui = open('/tmp/qa/town/src52/ui.js', encoding='utf-8').read()

# ---------------------------------------------------------------- стили
css = r'''/* v52: стройка, выбор дома, сон */
.dlk img{display:block;width:100%;height:0;padding-bottom:58.4%;border-radius:9px;background:#2b2638;margin-bottom:5px;object-fit:cover}.dlk img[src]{height:auto;padding-bottom:0}
.dlk.lk img{filter:grayscale(.85) brightness(.62)}
#dwv .dwi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}#dwn .hsp{color:#a8f08a}
#dwt button:first-child{color:#ffd98a}
.mbox.hw{width:min(900px,100%)}
.htl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.htk{position:relative;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:5px 5px 9px;border-radius:13px;border:2px solid #5a4028;background:#241b2c;color:var(--ink);font:inherit;text-align:center;cursor:pointer;transition:border-color .12s,transform .12s}
.htk:hover{border-color:#b8873a}.htk.on{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold),0 0 18px #ffb84055}.htk:active{transform:scale(.985)}
.htk img{display:block;width:100%;height:auto;border-radius:9px;background:#2b2638}.htk b{margin-top:7px;font:700 20px/1.1 Philosopher,serif;color:#ffe3ab}
.htk i{position:absolute;right:11px;top:11px;padding:2px 10px;border-radius:11px;background:#3f8a38;color:#fff;font:600 12px/18px Rubik,sans-serif}
.htd{margin-top:12px;min-height:112px}.htd p{margin:4px 0}.htd .hsp{color:#a8f08a;font-weight:600}
#rstf{position:absolute;left:0;top:0;right:0;bottom:0;background:#0a0714;opacity:0;pointer-events:none;transition:opacity .62s ease;z-index:7;display:grid;place-items:center;color:#cfc2ae;font:700 26px Philosopher,serif}#rstf.on{opacity:1;pointer-events:auto}
#dwv .dwi:not([src]){opacity:0}
@media(max-height:520px){.dlk img{margin-bottom:3px;border-radius:8px}#dwin.ld #dwv{display:none}#dwin.ld #dwd{grid-template-columns:minmax(0,1fr)}#dwin.ld #dwa{grid-column:auto}#dwin.ld #dwn{grid-column:auto}.mbox.hw{width:min(760px,100%);padding:9px 14px 11px}.hw h2{font-size:21px}.htl{gap:8px}.htk{padding:4px 4px 6px}.htk b{font-size:15.5px;margin-top:4px}.htk i{right:7px;top:7px;font-size:11px;padding:0 7px}.htd{min-height:0;margin-top:6px;font-size:13.5px;line-height:1.3}.htd p{margin:2px 0}.htd .lotc{font-size:18px;margin:3px 0 0}.htd .lotc .dim{font-size:13px}.hw .mbtn{margin-top:7px}}
body.touch.dmode #unit{visibility:hidden}body.touch.dmode #pur{left:12px;top:10px}
@media(max-width:560px){.htl{gap:6px}.htk b{font-size:13.5px}}
</style>'''
rep('</style>', css)

# ---------------------------------------------------------------- разметка
rep('<div class="dwh"><h2>Обустройство дома</h2>', '<div class="dwh"><h2>Двор и дом</h2>')
rep('  <div id="toast"></div>\n', '  <div id="rstf"></div>\n  <div id="toast"></div>\n')
rep('data-l="Украсить" id="mdec" title="Обустройство дома (B)"', 'data-l="Двор" id="mdec" title="Двор и дом (B)"')
rep("<br>Таблички «Продаётся»: огороды, загоны и верстаки за печати очага. Портал перенесёт в столицу, оттуда путь в подземелья.<br><b>B</b> — украсить двор и комнату · ",
    "<br>Доска построек у портала: участок, дом, огороды, загоны и мастерские. Любую постройку можно перенести. Портал ведёт в столицу.<br><b>B</b> — двор и дом: стройка и украшения · ")
rep("utilBtn('b','home','#8a5a2a','Украсить',300,46,60)", "utilBtn('b','home','#8a5a2a','Двор',300,46,60)")

# ---------------------------------------------------------------- окно
rep("let WTAB=0,WSEL='bench',", ui + "let WTAB=-1,WSEL='bench',")
rep("if(k&&DECO[k]){WSEL=k;WTAB=DECO[k].s}", "if(k&&DECO[k]){WSEL=k;WTAB=DECO[k].s}else if(k){WTAB=-1;if(k[0]==='@')WLAND=k}")
rep("mv.hidden=!home||!A.dec.length;", "mv.hidden=!home||!(A.dec.length||A.hs||A.hp||HOMEK.some(own));")
rep("[...DSEC,'Склад'].map((n,j)=>`<button data-s=\"${j}\"", "['Стройка',...DSEC,'Склад'].map((n,i)=>[n,i-1]).map(([n,j])=>`<button data-s=\"${j}\"")
rep("sfx('click');$('#dwl').scrollTop=0;dwDraw()});\n const q=dwLst();", "sfx('click');$('#dwl').scrollTop=0;dwDraw()});\n $('#dwin').classList.toggle('ld',WTAB<0);if(WTAB<0){ldDraw();return}\n const q=dwLst();")
# вещь для комнаты нельзя поставить, пока дома нет
rep("function dwInfo(){const k=WSEL,D=DECO[k],A=DB.acc,home=cur===views.home,", "function dwInfo(){const k=WSEL,D=DECO[k],A=DB.acc,nh=!!D.in&&!A.hs,home=cur===views.home&&!nh,")
rep("else if(s&&!home)w='Купленное ждёт на складе. Поставить его можно дома.';", "else if(nh)w='Эта вещь для комнаты. Поставить её можно, когда будет дом.';else if(s&&!home)w='Купленное ждёт на складе. Поставить его можно дома.';")
rep("el._k=k;el.classList.remove('r3');const o=el.querySelector('.dpi');if(o)o.remove();", "el._k=k;el.classList.remove('r3');for(const o of el.querySelectorAll('.dpi,.dwi'))o.remove();")

# ---------------------------------------------------------------- пока герой спит, он не ходит
rep("function inputDir(){let x=0,z=0,m=1;", "function inputDir(){let x=0,z=0,m=1;if(P.rs)return null;")
rep("function jump(){if(!cur||!cur.walk||paused||P.dead||P.step||P.y>.02||!P.h)return;", "function jump(){if(!cur||!cur.walk||paused||P.dead||P.step||P.rs||P.y>.02||!P.h)return;")
rep("function dodge(){if(!cur||!cur.walk||paused||P.dead||P.step||P.dcd>0||!P.h)return;", "function dodge(){if(!cur||!cur.walk||paused||P.dead||P.step||P.rs||P.dcd>0||!P.h)return;")
rep("const n=DM?null:P.seat?SEATI:nearest(inter);this.near=n;showHint($('#hhint'),n)", "const n=DM||P.rs?null:P.seat?SEATI:nearest(inter);this.near=n;showHint($('#hhint'),n)")
rep("if(!S||!cur||!cur.walk||cur===views.dungeon||P.step||P.dead||LDN)return;const H=views.home.dec;", "if(!S||!cur||!cur.walk||cur===views.dungeon||P.step||P.dead||P.rs||LDN)return;const H=views.home.dec;")

# из столицы домой за стройкой: окно откроется на выбранной постройке
rep("bindMoveBtns($('#ms'));decHello();cook=null;", "bindMoveBtns($('#ms'));if(LDGO){const k=LDGO;LDGO=null;setTimeout(()=>{if(cur===views.home&&!paused&&!DM)decWin(k)},650)}else decHello();cook=null;")
d.save(sys.argv[2])
