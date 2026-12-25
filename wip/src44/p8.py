# v44, часть 8: добыча похода значками, боковое меню на ноутбуке в два ровных столбика, клетки сумки в одну линию
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
# добытое в походе стояло в сумке ниже соседних клеток: у класса loot есть старое правило с отступом
rep("class=\"cell resc${b2?' loot':''}\"","class=\"cell resc${b2?' gain':''}\"")
rep(".cell.resc.loot{",".cell.resc.gain{")
# список добычи заходил под кнопки меню, и числа не было видно. Теперь это значки с числом, название видно при наведении
rep("""innerHTML=e.length||ri.length||P.pet?e.map(([k,v])=>`<li style="--c:${hx(RES[k][1])}"><span>${resPix(k)}${rname(k)}</span><b>${v}</b></li>`).join('')+ri.map(i=>`<li><span style="color:${RAR[i.r][1]}">${esc(i.n)}</span><b>${i.l}</b></li>`).join('')+(P.pet?'<li><span>Детёныш кабана</span></li>':''):'<li class="dim">Пока пусто</li>'}""",
"""innerHTML=e.length||ri.length||P.pet?e.map(([k,v])=>`<li${v>(BAGO[k]||0)?' class="nw"':''} title="${rname(k)}: ${v}">${resPix(k)}<b>${v>9999?Math.floor(v/1000)+' т':v}</b></li>`).join('')+ri.map((i,n)=>`<li class="it${n>=(BAGO.it||0)?' nw':''}" style="--c:${RAR[i.r][1]}" title="${esc(i.n)}, ${i.l} ур. · ${RAR[i.r][0].toLowerCase()}">${itemPix(i)}<b>${i.l}</b></li>`).join('')+(P.pet?`<li${BAGO.pet?'':' class="nw"'} title="Детёныш кабана">${mico('piglet')}</li>`:''):'<li class="no dim">Пока пусто</li>';BAGO=Object.assign({},S.bag,{it:ri.length,pet:!!P.pet})}""")
rep("function renderBag(){","let BAGO={};function renderBag(){")
rep("MIP={\n","""MIP={
piglet:[["............",".dd......dd.",".dbd....dbd.",".dbbbbbbbbd.",".bbbbbbbbbb.",".bkbbbbbbkb.",".bbbppppbbb.",".bbppppppbb.",".bbpkppkpbb.","..bppppppb..","...bbbbbb...","............"],{b:0x9a6a44,d:0x6a4428,p:0xe8a898,k:0x2a1a14}],
""")
rep(".side h3{font-size:18px;color:var(--gold)}\n",""".side h3{font-size:18px;color:var(--gold)}
#bag{display:flex;flex-wrap:wrap;gap:3px}
#bag li{position:relative;display:grid;place-items:center;width:33px;height:34px;padding:0;border:1px solid #6a5130;border-radius:8px;background:#0006}
#bag li img{width:25px;height:25px;margin:0;image-rendering:pixelated}
#bag li b{position:absolute;right:3px;bottom:0;font:600 11px/14px Rubik,sans-serif;color:#fff3dc;text-shadow:0 1px 2px #000,0 0 3px #000}
#bag li.it{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}#bag li.nw{animation:pop .35s ease-out}
#bag li.no{width:auto;height:auto;border:0;background:none}
""")
# меню справа: на ноутбуке один столбик не помещался и последняя кнопка стояла отдельно. Теперь два ровных, а списки под картой кончаются над меню
rep("/* боковое меню на ноутбуке: все кнопки в один столбик, на совсем низком окне в два ровных */","/* боковое меню на ноутбуке в два ровных столбика, на большом экране в один. Списки под картой кончаются над ним */")
rep("@media(max-height:665px){body:not(.touch) #micro.on{display:grid;grid-template-columns:auto auto;max-height:none}}\n","""@media(max-height:900px){body:not(.touch) #micro.on{display:grid;grid-template-columns:auto auto;max-height:none}body:not(.touch) #micro button:last-child{grid-column:1/-1;width:auto}}
body:not(.touch):has(#gmap.on) #ui-dungeon .side,body:not(.touch) #ui-city .side{max-height:calc(100% - 654px)}
@media(max-height:900px){body:not(.touch):has(#gmap.on) #ui-dungeon .side,body:not(.touch) #ui-city .side{max-height:calc(100% - 470px)}}
@media(max-height:760px){body:not(.touch):has(#gmap.on) #ui-dungeon .side,body:not(.touch) #ui-city .side{max-height:calc(100% - 440px)}}
@media(max-height:640px){body:not(.touch) #ui-dungeon .side:has(#bag li:not(.no)) h3+.sm{display:none}}
""")
# имя босса на маленьком телефоне не ложится на кнопки
rep("body.touch #bintro i{margin:5px auto;height:2px}","body.touch #bintro i{margin:5px auto;height:2px}@media(max-width:1100px){body:not(.touch) #bintro b{font-size:34px}}@media(max-width:760px){body.touch #bintro{top:55%;display:flex;flex-direction:column}body.touch #bintro b{order:1;font-size:19px;letter-spacing:.5px}body.touch #bintro span{font-size:10px;letter-spacing:1px;margin-top:0}body.touch #bintro i{width:220px;margin:3px auto}body.touch #bintro i:last-child{order:2}}")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p8 ok',len(s.encode()))
