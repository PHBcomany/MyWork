# p_craft.py <вход> <выход> : ремесло. Эликсиры, руны, чары на каждую вещь, вещи до 88 уровня, переделка сырья, звёздная руда и осколки стражей
import sys, re
D='/tmp/qa/town/src51/'; s=open(sys.argv[1],encoding='utf-8').read(); src=lambda n:open(D+n,encoding='utf-8').read().rstrip('\n')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(a[:120],c); s=s.replace(a,b)

# ---------- 1. запасы, иконки, цены ----------
rep("rune:['Руна силы',0xff9a4a,'insc']};for(const k in PLANTS)","rune:['Руна силы',0xff9a4a,'insc'],star:['Звёздная руда',0xf2b83a,'mine'],core:['Осколок стража',0x8a4ad8,'ench'],runeD:['Руна щита',0x5a9aff,'insc'],runeS:['Руна ветра',0x8ae8ff,'insc'],runeH:['Руна жизни',0x6ae07a,'insc'],runeF:['Руна стужи',0xa8e8ff,'insc'],runeT:['Руна грома',0xffe070,'insc'],mapsc:['Карта этажа',0xd8b070,'insc'],elP:['Эликсир силы',0xff6a3a,'alch'],elD:['Эликсир камня',0xa8a29a,'alch'],elM:['Эликсир ясности',0x5a8aff,'alch'],elH:['Эликсир жизни',0xff5a7a,'alch'],elS:['Эликсир ветра',0x8affd8,'alch'],elL:['Эликсир удачи',0xffd24a,'alch'],elT:['Эликсир титана',0xb46aff,'alch'],kit:['Набор лекаря',0x6ae0a0,'alch']};for(const k in PLANTS)")
rep("const RESPX={copper:'ore',iron:'ore',mithril:'ore',crop:'crop',venom:'potion'};","const RESPX={copper:'ore',iron:'ore',mithril:'ore',star:'ore',crop:'crop',venom:'potion',core:'core',kit:'kit',mapsc:'fmap',runeD:'runx',runeS:'runx',runeH:'runx',runeF:'runx',runeT:'runx',elP:'elix',elD:'elix',elM:'elix',elH:'elix',elS:'elix',elL:'elix',elT:'elix'};")
rep("const PXI={\n","""const PXI={
elix:'......nn......|......tn......|.....wwwW.....|......wW......|.....waaW.....|....waAaaW....|....waAaaW....|....waAaaW....|....waaabW....|....waaabW....|....wabbbW....|....wWWWWW....|...NnnnnnnN...|..............',
runx:'..............|....ssssss....|...ssssssssS..|..sssaassssS..|..ssaAasaasS..|..ssassaAasS..|..ssaassasSS..|..sssaAassSS..|..ssssaassSS..|..sssaassSSS..|..sSsassSSSS..|...SSSSSSSS...|....SSSSSS....|..............',
fmap:'..............|..ll..ll..ll..|.lllTlllTlllT.|.lgglTlnnllrT.|.lggllTnlTrlT.|.llgglnnllrlT.|.lllnnTlllrlT.|.llnnlTllrllT.|.lccnlTllrllT.|.lccclTlllrlT.|.llcccTllllrT.|.TlllTlllTllT.|..TT..TT..TT..|..............',
kit:'..............|.....nnnn.....|....n....n....|...n......n...|..tttttttttt..|..tTTTTTTTTT..|..ttttttggtT..|..tttttgGgtT..|..ttttgGgttT..|..tttgGgtttT..|..ttngggtttT..|..ttnttttttT..|..TTTTTTTTTT..|..............',
core:'..............|.....iii......|....iIIIi.....|...iIvIIIi....|...iIvwvIi....|..iIIvwvIIi...|..iIvwwwvIIi..|..iIIvwvvIIi..|...iIIvwvIi...|...iIIIvvIi...|....iIIIIi....|.....iIIi.....|......ii......|..............',
""")
rep("const PR=k=>{const t=(RES[k]||[])[2];return k==='radish'?1:","const PRX={star:18,core:55,kit:26,elT:42};const PR=k=>{const t=(RES[k]||[])[2];return PRX[k]?PRX[k]:BST[k]&&k!=='rune'?9:k==='radish'?1:")

# ---------- 2. профессии и рецепты ----------
rep("const PROFS={mine:{n:'Горное дело',kind:'main',tr:'ore',","const PROFS={mine:{n:'Горное дело',kind:'main',st:'smith',tr:'ore',")
rep(" herb:{n:'Травничество',kind:'main',tr:'reag',"," herb:{n:'Травничество',kind:'main',st:'alch',tr:'reag',")
rep(" skinp:{n:'Снятие шкур',kind:'main',tr:'butcher',"," skinp:{n:'Снятие шкур',kind:'main',st:'skin',tr:'butcher',")
rep("d:'Добыча руды и мифрила в подземельях'}","d:'Добыча руды в подземельях, плавка редких металлов у наковальни'}")
rep("d:'Сбор трав и грибов в подземельях'}","d:'Сбор трав в подземельях, вытяжки у котла алхимика'}")
rep("d:'Шкуры и кости с убитых зверей'}","d:'Шкуры и кости с убитых зверей, выделка у кожевенной рамы'}")
rep("d:'Чары на снаряжение'}","d:'Чары на каждую вещь героя и кольца'}")
rep("d:'Свитки и руны'}","d:'Свитки, карты этажей и боевые руны'}")
rep("d:'Кольца из меди, железа, мифрила и кварца у стола чар'}","d:'Кольца до 88 уровня для любого класса у стола чар'}")
rep("d:'Мази и отвары у котла алхимика'}","d:'Мази, отвары и набор, который поднимает павшего героя, у котла алхимика'}")
rep("jew:'Ювелирное дело',lech:'Лекарское дело'};","jew:'Ювелирное дело',lech:'Лекарское дело',mine:'Горное дело',herb:'Травничество',skinp:'Снятие шкур'};")
rep("const skLv=pr=>Math.floor(((S&&S.xp[pr])||0)/100)+1;","const skLv=pr=>Math.floor(((S&&S.xp&&S.xp[pr])||0)/100)+1;")
i=s.index(" const MT=[['меди',"); j=s.index("\n",i)
s=s[:i]+""" const MT=[['меди',{copper:4},1,3,1,'Медь'],['железа',{iron:4,copper:2},3,6,1,'Железо'],['мифрила',{mithril:3,iron:2,ess:1},5,9,2,'Мифрил'],['пепельной стали',{mithril:4,cinder:3,ess:3},7,13,3,'Пепел'],['ледяной стали',{frost:3,iron:3,ess:2},9,16,3,'Лёд'],['закалённого мифрила',{mithril:5,cinder:4,frost:3,ess:4},11,20,4,'Закалка'],
  ['звёздной руды',{star:3,mithril:3,ess:3},13,26,3,'Звезда'],['рунной стали',{star:4,iron:6,ess:5},15,34,3,'Руны'],['сумеречной стали',{star:5,mithril:5,ess:6,core:1},17,44,4,'Сумрак'],['стали глубин',{star:7,cinder:6,frost:6,core:1},19,56,4,'Глубина'],['небесной стали',{star:9,mithril:8,ess:9,core:2},22,70,4,'Небо'],['сердца гор',{star:12,mithril:10,ess:12,core:3},25,88,4,'Сердце гор']];"""+s[j:]
rep(" MT.forEach(([mat,need,lv,il,r],ti)=>"," MT.forEach(([mat,need,lv,il,r,tn],ti)=>")
rep("out.push({pr:'smith',id:`g_${sl}${k}_${ti}`,","out.push({pr:'smith',tn,id:`g_${sl}${k}_${ti}`,")
i=s.index(" const SK=[['грубой кожи',"); j=s.index("\n",i)
s=s[:i]+""" const SK=[['грубой кожи',{hide:4,bone:1},1,3,1,'Грубая'],['прочной кожи',{hide:6,bone:3,venom:1},3,6,1,'Прочная'],['кожистых крыльев',{wing:4,hide:4,gel:2},5,9,2,'Крылья'],['ледяной чешуи',{frost:3,wing:3,ess:2},7,13,3,'Чешуя'],['ядовитой кожи',{hide:5,venom:3,gel:2},9,16,3,'Яд'],['огненной кожи',{hide:6,cinder:4,ess:2},11,20,4,'Огонь'],
  ['лунной кожи',{hide:8,wing:5,ess:4},13,26,3,'Луна'],['теневой кожи',{hide:9,venom:6,ess:6},15,34,3,'Тень'],['шкуры стража',{hide:10,bone:8,ess:6,core:1},17,44,4,'Страж'],['каменной кожи',{hide:12,frost:6,ess:8,core:1},19,56,4,'Камень'],['небесных крыльев',{hide:14,wing:12,ess:10,core:2},22,70,4,'Небо'],['кожи глубин',{hide:18,wing:12,ess:12,core:3},25,88,4,'Глубина']];"""+s[j:]
rep(" SK.forEach(([mat,need,lv,il,r],ti)=>KS.forEach(sl=>out.push({pr:'skin',id:"," SK.forEach(([mat,need,lv,il,r,tn],ti)=>KS.forEach(sl=>out.push({pr:'skin',tn,id:")
i=s.index("const INSC_R=[{pr:'insc',id:'s_ret'"); j=s.index("// Начертание и чары идут через мини-игру",i)
s=s[:i]+src('craft.js')+"\n"+s[j:]
rep("px:['potion',[0xe04a5a,0xc04a8a,0xe0507a,0xf0603a][i]]})),...gearRecs(),","px:['potion',[0xe04a5a,0xc04a8a,0xe0507a,0xf0603a][i]]})),...ALC_R.map(r=>({...r,act:H&&H.alch?()=>H.alch(r):null})),...gearRecs(),")
rep(",...JEW_R,...LECH_R]}",",...JEW_R,...LECH_R,...GAT_R]}")
rep("const n=q>=.9?2:1;S.store[r.out]=(S.store[r.out]||0)+n;const x=addXP('insc',Math.round(25*(.5+q)));","const n=q>=.9?2:1;S.store[r.out]=(S.store[r.out]||0)+n;const x=addXP('insc',Math.round((rXP(r)+5)*(.5+q)));")
rep("it.ench=r.ench;const x=addXP('ench',Math.round(30*(.5+q)));","it.ench=r.ench;S.st=S.st||{};S.st.ench=(S.st.ench||0)+1;try{achCheck()}catch(e){}const x=addXP('ench',Math.round((rXP(r)+8)*(.5+q)));")
rep("function useRune(){if(!S||!((S.store.rune||0)>0)){toast('Руны силы нет: её пишут у пюпитра писца');return}S.store.rune--;P.rune={t:60,m:1.25};toast('Руна силы: +25% к урону на 60 секунд');save();if(cur&&cur.renderStore)cur.renderStore()}\n","")

# ---------- 3. окно крафта: ступени снаряжения, что надето, сколько в запасах ----------
rep("let crPr='cook',crSel=null,crH=null;","let crPr='cook',crSel=null,crH=null;const crT={};")
rep("function recPix(r){if(r.dish)return dishIc(r.dish);","function recPix(r){if(r.dish)return dishIc(r.dish);if(r.res)return resPix(r.res);")
rep("function renderCraft(){const recs=allRecs(crH),list=recs.filter(r=>r.pr===crPr),lv=skLv(crPr);","function renderCraft(){const all=allRecs(crH).filter(r=>r.pr===crPr),lv=skLv(crPr),TT=[...new Set(all.filter(r=>r.tn).map(r=>r.tn))],tl=t=>all.find(r=>r.tn===t).lv;if(TT.length&&!TT.includes(crT[crPr]))crT[crPr]=TT.filter(t=>tl(t)<=lv).pop()||TT[0];const list=TT.length?all.filter(r=>r.tn===crT[crPr]):all;")
rep("""Другие профессии работают у своих станков во дворе.</p>`+list.map(""","""Другие профессии работают у своих станков во дворе.</p>${TT.length?`<div class="crf">${TT.map(t=>`<button data-t="${t}" class="${t===crT[crPr]?'on':''}${tl(t)>lv?' lk':''}">${t}<i>${tl(t)>lv?'ур. '+tl(t):''}</i></button>`).join('')}</div>`:''}`+list.map(""")
rep("""<p style="margin-top:10px">${esc(r.d)}</p>\n""","""<p style="margin-top:10px">${esc(r.d)}</p>${r.slot?`<p class="sm dim">${S.eq[r.slot]?`Сейчас надето: ${esc(S.eq[r.slot].n)}${S.eq[r.slot].ench&&ENC[S.eq[r.slot].ench]?`, на вещи уже есть «${ENC[S.eq[r.slot].ench].n}»`:', чар на ней нет'}`:'Сначала наденьте вещь, на которую лягут чары.'}</p>`:r.out&&RES[r.out]?`<p class="sm dim">В запасах: ${S.store[r.out]||0}</p>`:''}\n""")
rep("document.querySelectorAll('#crl .rc').forEach(","document.querySelectorAll('#crl .crf button').forEach(b=>b.onclick=()=>{crT[crPr]=b.dataset.t;crSel=null;renderCraft()});document.querySelectorAll('#crl .rc').forEach(")
rep("insc:['runes','Начертание рун']};","insc:['runes','Начертание рун'],jew:['forge','Огранка']};")
rep("const x=addXP(r.pr,Math.round(20*(.5+q)));","const x=addXP(r.pr,Math.round(rXP(r)*(.5+q)));")
rep("const x=addXP(r.pr,20);toast(`Создано: ${it.n} · опыт +${x}`)","const x=addXP(r.pr,rXP(r));toast(`Создано: ${it.n} · опыт +${x}`)")
rep("const x=addXP(r.pr,10*(r.yld||1));toast(`${r.n}: в запасах ${r.yld||1} · опыт +${x}`)","const x=addXP(r.pr,r.xp||Math.max(10*(r.yld||1),Math.round(rXP(r)*.6)));toast(`${r.n}: +${r.yld||1} в запасы · опыт +${x}`)")
i=s.index("</style>")
s=s[:i]+""".crf{display:flex;flex-wrap:wrap;gap:4px;margin:0 6px 8px}.crf button{background:#1b1624;border:1px solid #3a3046;color:var(--tx,#efe6d6);border-radius:7px;padding:4px 8px;font-size:12px;cursor:pointer}.crf button.on{background:#ffd76a22;border-color:#ffd76a99;color:#ffe39a}.crf button.lk{opacity:.5}.crf i{font-style:normal;font-size:10px;margin-left:4px;opacity:.8}.crf i:empty{display:none}
.bsh{margin:10px 0 4px;font-size:14px;color:var(--gold)}.fdr .btn[disabled]{opacity:.4;cursor:default}.cell.resc.bst{cursor:pointer}.cell .enx{position:absolute;left:4px;bottom:4px;width:7px;height:7px;border-radius:2px;transform:rotate(45deg);background:var(--c);box-shadow:0 0 6px var(--c);pointer-events:none}
"""+s[i:]

# ---------- 4. варка эликсиров в котле дома ----------
rep("function startBrew(r){take(r.need);brew={t:0,d:5};","function startBrew(r){take(r.need);brew={t:0,d:5,r};")
rep("if(k>=1){brew=null;S.store.potion=(S.store.potion||0)+1;const x=addXP('alch',20);burst(sc,CA.clone().setY(1.1),0xff7a9a,20,2,3,.1,.8);toast(`Зелье лечения готово · опыт алхимии +${x}`);","if(k>=1){const q=brew.r||{},o=q.out||'potion',m=q.yld||1,b=BST[o];brew=null;S.store[o]=(S.store[o]||0)+m;const x=addXP('alch',Math.round(20+2*((q.lv||1)-1)+4*(m-1)));burst(sc,CA.clone().setY(1.1),b?b.c:0xff7a9a,20,2,3,.1,.8);toast(`${b?b.n:'Зелье лечения'}${m>1?` ×${m}`:''}: готово · опыт алхимии +${x}`);")

# ---------- 5. чары и эликсиры складываются с талантами ----------
rep("function tal(k){let v=0;if(!S||!S.tal)return 0;","function tal(k){if(!S)return 0;let v=encV(k)+bstV(k);if(!S.tal)return v;")
rep("(1-tal('dr')/100)","(1-Math.min(65,tal('dr'))/100)")
rep("P.dcd=DCD-tal('dcd');","P.dcd=Math.max(.45,DCD-tal('dcd'));")
rep("const hitCol=wr=>wr>=2?RTRIM[wr]:(MC[C.id]||[C.col])[0];","const hitCol=wr=>{const w=S.eq&&S.eq.weapon,E=w&&w.ench&&ENC[w.ench];return E?E.c:wr>=2?RTRIM[wr]:(MC[C.id]||[C.col])[0]};")
rep("""<div style="margin:8px 0;color:var(--ok)">${statTxt(it.st)}</div>${it.s==='weapon'""","""<div style="margin:8px 0;color:var(--ok)">${statTxt(it.st)}</div>${encTxt(it)}${it.s==='weapon'""")
rep("${itemPix(it)}<b>${it.l}</b>${it.run?'<i class=\"run\"></i>':''}</button>`}","${itemPix(it)}<b>${it.l}</b>${it.ench&&ENC[it.ench]?`<i class=\"enx\" style=\"--c:${hx(ENC[it.ench].c)}\"></i>`:''}${it.run?'<i class=\"run\"></i>':''}</button>`}")

# ---------- 6. сумка: руны и эликсиры можно открыть и выбрать ----------
rep("""`<div class="cell resc${b2?' gain':''}" data-res="${k}" data-rsrc="bag" title="${rname(k)}: ${a2+b2}${b2?` (из них ${b2} добыто в этом походе)`:''}">""","""`<div class="cell resc${b2?' gain':''}${BST[k]?' bst':''}${BST[k]&&qkB(BST[k].r)===k?' on':''}" data-res="${k}" data-rsrc="bag" title="${rname(k)}: ${a2+b2}${b2?` (из них ${b2} добыто в этом походе)`:''}${BST[k]?` · ${BST[k].d}`:''}">""")
rep("el.querySelectorAll('.dish').forEach(b=>b.onclick=()=>{closeInv();openEat()});","el.querySelectorAll('.dish').forEach(b=>b.onclick=()=>{closeInv();openEat()});if(invMode!=='stash')el.querySelectorAll('.resc.bst').forEach(b=>b.onclick=()=>{closeInv();openBoost()});")

# ---------- 7. быстрая панель: руна Y, эликсир V ----------
rep("${x==='s'||x==='r'||x==='g'?'<i class=\"n\"></i>':","${'srge'.includes(x)?'<i class=\"n\"></i>':")
rep("if(x==='s'||x==='r'||x==='g')useCtx(x);updUtil()}))}","if('srge'.includes(x))useCtx(x);updUtil()}))}")
rep("x==='s'||x==='r'||x==='g'?useCtx(x):potion();updUtil()});","'srge'.includes(x)?useCtx(x):potion();updUtil()});")
rep("if(x==='r')useRune();if(x==='g')cur.feedPet();","if(x==='r')useRune();if(x==='e')useElx();if(x==='g')cur.feedPet();")
rep("if((S.store.rune||0)>0||P.rune)c.push(['r',P.rune?Math.ceil(P.rune.t)+'с':S.store.rune]);","for(const[x,a,r]of[['r',P.rune,1],['e',P.elx,0]]){const k=qkB(r);if(a&&a.t>0)c.push([x,a.t>=60&&!r?Math.ceil(a.t/60)+'м':Math.ceil(a.t)+'с',a.k||'rune']);else if(k)c.push([x,S.store[k],k])}")
rep("for(const x of['s','r','g']){const i=c.findIndex(a=>a[0]===x),k=i<0?'':i+':'+c[i][1];","for(const x of['s','r','e','g']){const i=c.findIndex(a=>a[0]===x),k=i<0?'':i+':'+c[i][1]+':'+(c[i][2]||'');")
rep("b.style.setProperty('--x',(502+60*i)+'px');const n=b.querySelector('.n');if(n)n.textContent=c[i][1]}","b.style.setProperty('--x',(502+60*(i%2))+'px');b.style.setProperty('--y',(34+62*(i>>1))+'px');const n=b.querySelector('.n');if(n)n.textContent=c[i][1];const q=BST[c[i][2]];if(q){const ic=b.querySelector('.ic'),l=b.querySelector('b:not(.n)');ic.style.setProperty('--c',hx(sd(q.c,.5)));ic.innerHTML=resPix(c[i][2]);if(l)l.textContent=q.s;if(b.dataset.n!=null)b.dataset.n=`${q.n}: ${q.d}`;b.setAttribute('aria-label',q.n)}}")
rep("['r','rune','#9a5a2a','Руна силы: +25% к урону на 60 секунд','Y'],","['r','rune','#9a5a2a','Руна','Y'],['e','flask','#4a7a3a','Эликсир','V'],")
rep("['r','rune','#9a5a2a','Руна'],['g',","['r','rune','#9a5a2a','Руна'],['e','flask','#4a7a3a','Эликсир'],['g',")
rep("if(e.code==='KeyY'&&cur===views.dungeon&&!P.dead)useRune();","if(e.code==='KeyY'&&cur===views.dungeon&&!P.dead)useRune();if(e.code==='KeyV'&&cur===views.dungeon&&!P.dead)useElx();")
rep("${dishIc(P.food.n.split(' (')[0])}</span>`:'');};","${dishIc(P.food.n.split(' (')[0])}</span>`:'')+(P.elx&&P.elx.t>0?`<span class=\"ic pas food\" data-n=\"${BST[P.elx.k].n}: ${BST[P.elx.k].d}\">${resPix(P.elx.k)}</span>`:'');};")
rep("const hv=[[S.store.scroll||0,'scroll','свиток возврата'],[S.store.potion||0,'flask','зелья']];","const sm=L=>L.reduce((a,k)=>a+(S.store[k]||0),0),hv=[[S.store.scroll||0,'scroll','свиток возврата'],[S.store.potion||0,'flask','зелья'],[sm(RNS),'rune','руны'],[sm(ELS),'orb','эликсиры']];")

# ---------- 8. подземелье ----------
rep(" let zones=[];\n"," let zones=[];\n"+src('runefx.js')+"\n")
rep("function clear(){clearParts();","function clear(){clearParts();AUR.clear();")
rep("function updCurse(dt){updRecall(dt);","function updCurse(dt){updRecall(dt);boostTick(dt);auraTick(dt);")
rep("if(P.rune&&P.rune.t>0)P.rune.t-=dt;if(cur===views.dungeon","if(cur===views.dungeon")
rep("  P.food=S.food||null;if(S.food){toast(`Сытный поход: ${S.food.n}`);S.food=null}\n","  P.food=S.food||null;if(S.food){toast(`Сытный поход: ${S.food.n}`);S.food=null}P.rune=P.elx=null;P.rcd=0;P.kitted=0;\n")
rep("views.dungeon={coop,","views.dungeon={coop,boost:k=>boostFx(P,k),")
rep("const n=Math.round((1+(Math.random()<.4))*RMX());","const n=rollN((1+(Math.random()<.4))*RMX()*luckM());")
rep("(S.bag.gold||0)+Math.round(rnd(1,3)+F*.6);","(S.bag.gold||0)+Math.round((rnd(1,3)+F*.6)*luckM());")
rep("const n=Math.round((1+(Math.random()*3|0))*RMX());","const gk=RES[it.t][2],n=rollN((1+(Math.random()*3|0))*RMX()*luckM()*(gk==='mine'||gk==='herb'?gathM(gk):1));")
rep("addNode(pick(B.res),cpos(cand.shift()));","{let t=pick(B.res);if(f>20&&(t==='mithril'||t==='iron')&&Math.random()<Math.min(.5,.16+(f-20)*.006))t='star';addNode(t,cpos(cand.shift()))}")
rep("frost:[0x7ab8e8,0xcfefff,0xffffff]};\n","frost:[0x7ab8e8,0xcfefff,0xffffff],star:[0xc8882a,0xffd86a,0xfffbe0]};\n")
rep("frost:{n:2,f:pOre(ORC.frost,1)},","frost:{n:2,f:pOre(ORC.frost,1)},star:{n:2,f:pOre(ORC.star,1)},")
rep("mithril:.5,frost:.5}))PROP[k].cr=q;","mithril:.5,frost:.5,star:.5}))PROP[k].cr=q;")
rep("it.off=1;ch.userData.open();   const loot=","it.off=1;ch.userData.open();const cr=1+(F/30|0)+(EPIC?2:HEROIC?1:0);S.bag.core=(S.bag.core||0)+cr;const loot=")
rep("""<p class="dim">Лучшие вещи падают с боссов: уровень выше этажа и редкость не ниже «редкого».</p>""","""<p class="lotc" style="margin-top:0">+${cr} ${resPix('core')} <span class="dim">осколок стража, нужен для лучших вещей у мастеров</span></p><p class="dim">Лучшие вещи падают с боссов: уровень выше этажа и редкость не ниже «редкого».</p>""")
rep("0xffe070,30,2,5,.12,1,-1);return true}die()}return true}","0xffe070,30,2,5,.12,1,-1);return true}if((S.store.kit||0)>0&&!P.kitted){S.store.kit--;P.kitted=1;P.hp=P.max*.4;P.inv=1.6;sfx('revive');floater(P.pos,'Набор лекаря!','crit');toast('Набор лекаря поднял героя. Второй раз за поход он не поможет');burst(lvl,P.pos.clone().setY(1),0x8affb0,30,2,5,.12,1,-1);wave(P.pos.clone().setY(0),3,0x8affb0,.6);save();return true}die()}return true}")
# игра вдвоём: руну друга видно, стужа держит врагов у всех
rep("   if(t==='ca'){castVis(","   if(t==='ru'){const k=String(a[2]||'').slice(0,8);if(Object.keys(BST).includes(k)&&p.h&&k!=='mapsc')boostFx(p,k);return}\n   if(t==='ca'){castVis(")
rep("if(fl&2)e.stun=Math.max(e.stun||0,.9);","if(fl&2)e.stun=Math.max(e.stun||0,.9);if(fl&8){e.stun=Math.max(e.stun||0,3);e.wind=0}")
rep("if(P.gather)o.ga=1;if(rch&&!rch.go)","if(P.gather)o.ga=1;if(P.rune&&P.rune.t>0)o.rn=RNS.indexOf(P.rune.k||'rune')+1;if(rch&&!rch.go)")
rep("p.ga=!!r.ga;p.rdt=","p.ga=!!r.ga;p.rnk=r.v==='dungeon'?N1(r.rn||0,0,9):0;p.rdt=")

# ---------- 9. звуки ----------
rep("  // свиток возврата: начало, счёт секунд, обрыв, столб света","""  // руны: вспышка знака, стужа, гром
  runeu:o=>{const v=o&&o.v!=null?o.v:1;[330,495,660].forEach((f,i)=>tone(f,'triangle',.01,.34,.1*v,f*1.5,i*.045));noise('bandpass',900,2,.02,.4,.12*v,3200)},
  frz:o=>{const v=o&&o.v!=null?o.v:1;noise('highpass',2600,.8,.01,.6,.3*v,7000);[1320,1760,2350,2960].forEach((f,i)=>tone(f,'sine',.004,.4,.05*v,f*.8,i*.035));tone(120,'sine',.01,.4,.3*v,50)},
  strm:o=>{const v=o&&o.v!=null?o.v:1;for(let i=0;i<3;i++){noise('lowpass',2600,.7,.004,.35,.42*v,160,.05+i*.12);tone(90-i*10,'sawtooth',.004,.3,.16*v,34,.05+i*.12)}},
  // свиток возврата: начало, счёт секунд, обрыв, столб света""")

# ---------- 10. достижения и тексты ----------
rep("['h1','Герой','Победите","['rn1','Рунный мастер','Примените 25 рун в подземелье','runes',25,200],['el1','Дегустатор','Выпейте 15 эликсиров','elix',15,200],['en1','Зачарованный','Наложите чары 9 раз','ench',9,250],['h1','Герой','Победите")
rep("ball:20,h1:10,","ball:20,rn1:4,el1:4,en1:5,h1:10,")
rep("d:'Руда и мифрил из жил подземелья. Жилы добываются только с этой профессией.',u:['Рудные жилы'],ex:['Медная руда','Мифрил']","d:'Руда из жил подземелья, а у наковальни простая руда плавится в редкую. Каждый уровень даёт +2% добычи. Звёздная руда встречается глубже 20 этажа.',u:['Рудные жилы'],ex:['Мифрил','Звёздная руда']")

# ---------- 11. окно крафта на телефоне: список и рецепт на всю высоту, кнопка всегда видна ----------
i=s.index("</style>")
s=s[:i]+""".crf{margin:0 4px 6px}.crf button{margin:0 4px 4px 0}
@media(max-height:560px){#crw{padding:6px;grid-template-rows:100%}.crbox{height:100%;padding:8px 14px 10px;display:flex;flex-direction:column;overflow:hidden}.crg{display:flex;flex:1 1 auto;min-height:0;margin-top:6px;gap:0;align-items:stretch}.crl{flex:0 0 300px;margin-right:16px;max-height:none;min-height:0}.crl>p{display:none}.crl h4{margin:4px 6px 6px;font-size:11px;letter-spacing:.03em}
.crd{flex:1 1 0;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}.crs{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain}.crd .mbtn{flex:none;margin-top:8px}.crd .big .pix{width:44px;height:44px;padding:3px}.crs p{margin:5px 0!important;font-size:14px;line-height:1.35}.crs p.sm{font-size:12px}.crs h4{margin:6px 0 0!important;font-size:14px}.reag{margin:6px 0 2px;gap:6px}.reag div{padding:4px 7px;font-size:13px;line-height:1.25}.reag .pix{width:22px;height:22px}
.crf button{padding:3px 7px;font-size:11px;margin:0 3px 3px 0}.crf i{margin-left:3px}.rc{padding:6px 8px}}
@media(max-height:560px) and (max-width:760px) and (orientation:landscape){.crl{flex-basis:232px;margin-right:10px}.crd{border-left:1px solid #3a3046;padding-left:10px}.crd .btn{padding-left:10px;padding-right:10px;font-size:13px}}
"""+s[i:]
rep("$('#crd').innerHTML=r?`<div class=\"big\">","$('#crd').innerHTML=r?`<div class=\"crs\"><div class=\"big\">")
rep("  <div class=\"mbtn\"><button class=\"btn\" id=\"crgo\"","  </div><div class=\"mbtn\"><button class=\"btn\" id=\"crgo\"")
# ---------- 12. подсказки: о руне и эликсире рассказываем один раз, дальше только надпись над героем ----------
rep("P.elx={k,t:b.t}}cur.boost(k);","P.elx={k,t:b.t}}cur.boost(k);floater(P.pos.clone().add(new V3(0,1.1,0)),b.n,'loot');")
rep("toast(`${b.n}: ${b.d}${b.r?'':' на 10 минут похода'}`);","tip1('b_'+k,`${b.n}: ${b.d}${b.r?'':' на 10 минут похода'}`);")
rep("<b>G</b> — покормить питомца · <b>M</b> — карта<br>Бейте","<b>G</b> — покормить питомца · <b>M</b> — карта<br><b>R</b> — свиток · <b>Y</b> — руна · <b>V</b> — эликсир<br>Бейте")
# ---------- 13. карточки профессий и станков ----------
rep("d:'Травы и грибы подземелья и урожай с грядок дома. Без профессии растения не собираются.',u:['Травы','Грядки'],ex:['Сумрачная мята','Огнекорень']","d:'Травы и грибы подземелья и урожай с грядок дома. Без профессии растения не собираются. У котла алхимика простая трава превращается в редкую. Каждый уровень даёт +2% добычи.',u:['Травы','Грядки'],ex:['Огнекорень','Травяная эссенция']")
rep("d:'Шкуры и кости с убитых зверей и стражей. Без профессии трофеи не выпадают.',u:['Монстры'],ex:['Грубая шкура','Кость стража']","d:'Шкуры и кости с убитых зверей и стражей. Без профессии трофеи не выпадают. У кожевенной рамы трофеи выделывают в редкое сырьё.',u:['Монстры'],ex:['Кость стража','Выделка крыльев']")
rep("d:'Зелья лечения у котла алхимика дома.',u:['Травы','Эссенции'],ex:['Зелье лечения']","d:'Зелья лечения и семь эликсиров у котла алхимика дома. Эликсир действует 10 минут похода.',u:['Слизь','Яд','Эссенции'],ex:['Котёл зелий','Эликсир титана']")
rep("d:'Ковка и перековка оружия и брони у наковальни.',u:['Руды','Кости'],ex:['Перековка','Пластины брони']","d:'Ковка и перековка оружия и брони у наковальни: 12 ступеней, от меди до сердца гор, вещи до 88 уровня.',u:['Руды','Осколки стражей'],ex:['Звёздная руда','Сердце гор']")
rep("d:'Кольца и чары на оружие, нагрудник и сапоги у стола чар.',u:['Эссенции','Мифрил'],ex:['Кольцо искры','Чары пламени']","d:'Чары на каждую вещь героя и кольца у стола чар. Чары на оружии меняют цвет удара.',u:['Эссенции','Мифрил'],ex:['Чары пламени','Чары удачи']")
rep("d:'Свитки возврата и руны силы у пюпитра писца.',u:['Травы','Эссенции'],ex:['Свиток возврата','Руна силы']","d:'Свитки возврата, карты этажей и шесть боевых рун у пюпитра писца.',u:['Травы','Эссенции'],ex:['Руна стужи','Карта этажа']")
rep("d:'Кожаная броня и плащи у кожевенной рамы.',u:['Шкуры','Кожа'],ex:['Кожаная броня','Плащ']","d:'Кожаная броня и плащи у кожевенной рамы: 12 ступеней, вещи до 88 уровня.',u:['Шкуры','Осколки стражей'],ex:['Лунная кожа','Кожа глубин']")
rep("ex:['Медное кольцо','Кольцо углей']}","ex:['Звёздное кольцо','Кольцо небес']}")
rep("ex:['Мазь от ран','Бинты с мазью']}","ex:['Бинты с мазью','Набор лекаря']}")
rep("'Положите травы, котёл сам бурлит и варит зелье лечения. Пьётся в подземелье на Q.'","'Котёл сам бурлит и варит зелья лечения (Q в подземелье) и эликсиры (V). У него же работают лекарь и травник.'")
rep("'Прокачка уникального оружия и брони рудой и костями. Ниже на этой странице.'","'Новое оружие и броня из руды, перековка надетых вещей и плавка редких металлов.'")
rep("'Шкуры растягиваются на раме: кожаная броня и плащи, по каждому виду свой рецепт.'","'Шкуры растягиваются на раме: кожаная броня, плащи и выделка редкого сырья.'")
rep("'Кольца и чары на оружие, нагрудник и сапоги. Мини-игра: соединить руны по порядку.'","'Чары на каждую вещь и кольца, ювелир работает здесь же. Мини-игра: соединить руны по порядку.'")
rep("'Свиток возврата (R в подземелье): 8 секунд чтения, и все в круге дома. Руна силы (Y): +25% к урону на 60 секунд. Мини-игра: руны.'","'Свиток возврата (R в подземелье): 8 секунд чтения, и все в круге дома. Боевые руны и карта этажа (Y). Мини-игра: руны.'")
# ---------- 14. торговцы: начальные эликсиры, руны и карта этажа ----------
rep("['cinder',2,14],['potion',1,34]],'flask')","['cinder',2,14],['potion',1,34],['elP',1,46],['elD',1,42],['elH',1,48]],'flask')")
rep("['cinder',1,8],['wing',1,8]],'rune')","['cinder',1,8],['wing',1,8],['rune',1,40],['runeD',1,38],['runeS',1,36]],'rune')")
rep("[['scroll',1,40],['seed_radish',3,4],","[['scroll',1,40],['mapsc',1,30],['seed_radish',3,4],")
# ---------- 15. перековка и разбор для высоких уровней ----------
rep("const cost=it=>{const l=it.l;return{copper:2+l,iron:l>=3?l-2:0,mithril:l>=8?Math.ceil((l-7)/2):0,ess:l>=5?1+Math.floor(l/6):0}};","const cost=it=>{const l=it.l,q=Math.min(l,26);return{copper:2+q,iron:l>=3?q-2:0,mithril:l>=8?Math.ceil((q-7)/2):0,star:l>=26?1+Math.floor((l-26)/7):0,ess:l>=5?1+Math.floor(l/6):0,core:l>=60?1+Math.floor((l-60)/20):0}};")
rep("ok&&it.l<40?'':'disabled'","ok&&it.l<100?'':'disabled'")
rep("ess:it.r>=2?it.r-1:0};const bagRun","ess:it.r>=2?it.r-1:0,star:it.l>=26&&it.r>=2?1+(it.l>=56?1:0):0,core:it.l>=40&&it.r>=4?1:0};if(g.iron>12)g.iron=12;if(g.copper>14)g.copper=14;const bagRun")
# ---------- 16. оконная арена убрана: в следующей версии бой на арене будет настоящим ----------
i=s.index("// ===== Арена: бои команд 1 на 1"); j=s.index("function invAct(a){",i); assert j-i<16000; s=s[:i]+s[j:]
i=s.index('<button data-l="Арена" id="marena"'); j=s.index("</button>",i)+9; s=s[:i]+s[j:]
rep("$('#marena').innerHTML=svg('blade');$('#marena').onclick=()=>{if(!S)return;if(cur!==views.city){toast('Арена открыта в столице');return}arLobby()};","")
assert 'arLobby' not in s and 'ARENA' not in s
open(sys.argv[2],'w',encoding='utf-8').write(s); print('ремесло: готово',len(s))
