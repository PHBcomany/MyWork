import sys
src,out=sys.argv[1:3]
s=open(src,encoding='utf-8').read()
D='/tmp/qa/town/src43/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:140])
    s=s.replace(a,b)
def between(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);assert s.count(a)==1,(s.count(a),a[:90])
    s=s[:i]+new+s[j:]

# ---- редис: растёт быстро, сытит мало, кормит зверей ----
rep("const PLANTS={carrot:","const PLANTS={radish:['Редис',0xe0507a,150,4],carrot:")
rep("const FEEDK=['crop',","const FEEDK=['radish','crop',")
rep("const FOODV={milk:27,","const FOODV={radish:12,milk:27,")
rep("const PR=k=>{const t=(RES[k]||[])[2];return ","const PR=k=>{const t=(RES[k]||[])[2];return k==='radish'?1:")
rep("const FOOD=[\n","const FOOD=[\n {n:'Печёный редис',need:{radish:3},eff:'spd',val:1.05,hun:30,easy:1,d:'+5% к скорости на поход'},\n")
rep(" {n:'Овощной суп',need:{carrot:2,potato:1,mint:1}"," {n:'Похлёбка из редиса',need:{radish:3,potato:1},eff:'regen',val:2,hun:45,d:'+2 здоровья в секунду на поход'},\n {n:'Овощной суп',need:{carrot:2,potato:1,mint:1}")
rep("const k=pick(['meat','carrot','potato','wheat','berry','pumpkin','hide','bone'])","const k=pick(['meat','radish','carrot','potato','wheat','berry','pumpkin','hide','bone'])")
rep("Object.keys(PLANTS).map(k=>['seed_'+k,2,k==='pumpkin'?14:8])","[['seed_radish',3,4],...Object.keys(PLANTS).filter(k=>k!=='radish').map(k=>['seed_'+k,2,k==='pumpkin'?14:8])]")
rep("'Фрукты и овощи',[['carrot',2,6]","'Фрукты и овощи',[['radish',3,5],['carrot',2,6]")
rep("goods:resV('Лавочница Ута','Лавка товаров',[['hide',2,8]","goods:resV('Лавочница Ута','Лавка товаров',[['scroll',1,40],['seed_radish',3,4],['hide',2,8]")

# ---- еда: сумка и быстрый слот ----
between("// Блюда из костра и котла лежат в сумке (S.dishes)","function hungerTick(dt)",rd('food.js').replace("P.food.val>=d.val","fPow(P.food)>=fPow(d)").replace("const dKey=d=>","const fPow=f=>f.eff==='def'?1-f.val:f.eff==='regen'?f.val:f.val-1;\nconst dKey=d=>"))
rep("if(!S||paused&&!$('#modal').classList.contains('on'))return;if(cur===views.dungeon&&!P.dead){const d=qfD()","if(!S)return;if(cur===views.dungeon&&!P.dead){const d=qfD()")
rep("  drink:()=>{for(let i=0;i<6;i++)","  eat:()=>{[0,.13,.27].forEach((t,i)=>{noise('bandpass',rnd(1500,2300),1.6,.003,.05,.5,null,t);noise('lowpass',rnd(500,800),1,.003,.06,.35,null,t+.02)});tone(330,'sine',.01,.12,.08,440,.4)},\n  drink:()=>{for(let i=0;i<6;i++)")
# таверна отдаёт еду в сумку; место в сумке проверяется до оплаты
rep("name:'Таверна «Сытый грифон»',ic:'pot',txt:'горячая еда утоляет голод и даёт бафф на поход',goods:FOOD.slice(0,7).map(","name:'Таверна «Сытый грифон»',ic:'pot',txt:'еда ложится в сумку, съешьте её, когда нужно (H)',goods:FOOD.filter(f=>!f.easy).slice(0,7).map(")
rep("fn:()=>{S.food={n:f.n,eff:f.eff,val:f.val,ic:'pot'};S.hunger=Math.min(100,(S.hunger??100)+90);toast(`${f.n}: сытость ${Math.round(S.hunger)}%`)}","ok:()=>{if((S.dishes||[]).length<DISH_MAX)return true;toast(`В сумке уже ${DISH_MAX} блюд. Сначала съешьте что-нибудь`);return false},fn:()=>{dishAdd({n:f.n,q:'из таверны',eff:f.eff,val:f.val,hun:90,ic:'pot'});toast(`${f.n}: в сумке, блюд ${S.dishes.length}`)}")
rep("if(g.it&&S.inv.length>=BAGN){toast('Сумка полна');break}if(!vPay(g.price))break;","if(g.it&&S.inv.length>=BAGN){toast('Сумка полна');break}if(g.ok&&!g.ok())break;if(!vPay(g.price))break;")
rep("hun:Math.round(80*f),ic:'pot'}","hun:Math.round((r.hun||80)*f),ic:'pot'}")
# кнопка еды: блюдо из слота, его действие и сколько осталось
rep("function moveBtns(){return ","""function foodBtn(){const d=qfD(),n=d?qfN():(S?(S.dishes||[]).length:0)+foodN();return d?{c:EFC[d.eff],l:EFN[d.eff],n,t:`${d.n}: ${foodTxt(d)}, сытость +${dHun(d)}`}:{c:0x7a5a2a,l:'Еда',n,t:'Еда: выбрать, что съесть'}}
function moveBtns(){return """)
rep("function bindMoveBtns(root){","function bindMoveBtns(root){UK='';")
rep("const pc=String(S.store.potion||0),fn=String(foodN()),uk=pc+'|'+fn;if(uk===UK)return;UK=uk;","if(S.qf===undefined&&S.dishes)qfFill();const pc=String(S.store.potion||0),fb=foodBtn(),fn=String(fb.n),uk=pc+'|'+fn+'|'+fb.t;if(uk===UK)return;UK=uk;$$('[data-x=\"f\"]').forEach(b=>{const i=b.querySelector('.ic'),l=b.querySelector('b:not(.n)');if(i)i.style.setProperty('--c',hx(fb.c));if(l)l.textContent=fb.l;b.setAttribute('aria-label',fb.t);if(b.dataset.n!=null)b.dataset.n=fb.t});")
rep("  $('#pas').innerHTML=C.ps.map(","  pasRow();\n")if False else None
i=s.index("  $('#pas').innerHTML=C.ps.map(");j=s.index("\n",i);row=s[i:j].strip()
s=s[:i]+"  pasRow();"+s[j:]
rep(" function buildBar(){const ch=hx(C.col)"," const pasRow=()=>{"+row+"};\n function buildBar(){const ch=hx(C.col)")
rep("maxHP,cast,attack,potion,feedPet,get CP()","maxHP,cast,attack,potion,feedPet,food:()=>pasRow(),get CP()")
rep("updUnit();purse()}","updUnit();purse();updUtil()}")
# блюда в окне инвентаря
rep("<i>${rname(k)}</i></div>`).join('')})()}</div>\n  ${invMode","<i>${rname(k)}</i></div>`).join('')})()}${dGroups().map(({k,d,c})=>`<div class=\"cell resc dish${S.qf===k?' on':''}\" role=\"button\" tabindex=\"0\" title=\"${esc(d.n)}${d.q?' · '+esc(d.q):''}: ${foodTxt(d)}, сытость +${dHun(d)}${S.qf===k?' · в быстром слоте':''}\"><span class=\"fdi\" style=\"--c:${hx(EFC[d.eff]||0x7a5a2a)}\">${svg('pot')}</span><b>${c}</b><i>${esc(d.n)}</i></div>`).join('')}</div>\n  ${invMode")
rep(" el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>invAct(b.dataset.a));\n if(invMode==='stash')"," el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>invAct(b.dataset.a));el.querySelectorAll('.dish').forEach(b=>b.onclick=()=>{closeInv();openEat()});\n if(invMode==='stash')")
rep("const SET=Object.assign({gfx:GFX0,vol:70,labels:true,chat:true,","const SET=Object.assign({gfx:GFX0,vol:70,labels:true,chat:true,autofood:true,")
rep("${opt('daynight',false,'Всегда день')}</div>","${opt('daynight',false,'Всегда день')}</div><div class=\"vrow\" style=\"margin-top:6px\">${opt('autofood',true,'Блюдо само в слот')}${opt('autofood',false,'Блюдо только в сумку')}</div>")

# ---- новый герой: город, вещи, первые шаги ----
rep("store:{gold:120,copper:4,mint:2,hide:2,meat:2,seed_carrot:3,seed_wheat:3,seed_potato:2}","store:{gold:120,copper:4,mint:2,hide:2,meat:3,seed_radish:3,seed_carrot:3,seed_wheat:3,seed_potato:2,scroll:1,potion:1}")
rep("useChar(DB.chars.length-1);$('#cname').value='';toast(`${name} получает свой дом`);goL('home')}","useChar(DB.chars.length-1);$('#cname').value='';if(!DB.acc.fs)S.fs=0;save();pauseSpot=null;goL('city');toast(`${name} прибывает в столицу Арвендел`)}")
rep("Класс выбирается один раз. У героя будет свой дом","Класс выбирается один раз. Дом у всех ваших героев общий")
rep("let pauseSpot=null;function restoreSpot(n)",rd('start.js')+"let pauseSpot=null;function restoreSpot(n)")
rep("try{QB.tick(dt)}catch(e){}","try{QB.tick(dt)}catch(e){}try{fsTick(dt)}catch(e){console.warn(e)}")
rep('  <div id="pur"><span title="Золото героя">','  <div id="fsb" class="pn p" hidden></div>\n  <div id="pur"><span title="Золото героя">')
for f in("()=>{HEROIC=false;EPIC=false;goL('dungeon',f0)}","()=>{HEROIC=true;EPIC=false;goL('dungeon',f0)}","()=>{HEROIC=true;EPIC=true;goL('dungeon',f0)}"):
    rep(f,"()=>runGo("+f+")")
rep("   closeModal();HEROIC=p.md>0;EPIC=p.md>1;CO.want={sd:p.sd,to:p.peer};goL('dungeon',p.f)}","   closeModal();runGo(()=>{const q=gp.get(p.peer);if(!q||q.v!=='dungeon'){toast(`${p.nm} уже не в подземелье`);return}HEROIC=q.md>0;EPIC=q.md>1;CO.want={sd:q.sd,to:q.peer};goL('dungeon',q.f)})}")
# удаление героя: дом и печати общие, их можно стереть только вместе с последним героем
between("modal('Удалить героя?',`<p>${esc(ch.name)} и его дом,","'bad'],['Отмена',null,'ghost']])});","""const last=DB.chars.length===1,del=all=>()=>{DB.chars.splice(i,1);DB.del=1;if(DB.cur===i){DB.cur=-1;S=null}else if(DB.cur>i)DB.cur--;if(all){DB.acc=null;accNorm()}save();renderWho();renderChars()};modal('Удалить героя?',`<p>${esc(ch.name)} исчезнет навсегда вместе с вещами, складом, грядками и зверями.</p><p>Постройки во дворе, печати очага и копилка общие: они останутся вашим героям.</p>${last?'<p class="sm dim">Это ваш последний герой. Можно начать игру заново: тогда пропадут и постройки, и печати, и копилка.</p>':''}`,[['Удалить героя',del(0),'bad'],...(last?[['Удалить и начать заново',del(1),'bad']]:[]),['Отмена',null,'ghost']])});
""")
s=s.replace("""renderChars()};modal('Удалить героя?',`<p>${esc(ch.name)} исчезнет""","""renderChars()};modal('Удалить героя?',`<p>${esc(ch.name)} исчезнет""")
rep("['Отмена',null,'ghost']])});\n'bad'],['Отмена',null,'ghost']])});","['Отмена',null,'ghost']])});")

# ---- печати: этажи, боссы, задания, дни, достижения ----
rep("function addSeals(n,why){if(!(n>0))return;DB.acc.seals+=n;sfx('seal');toast(`+${n} ${plS(n)} очага${why?`: ${why}`:''}`);save()}","function addSeals(n,why){if(!(n>0))return;DB.acc.seals+=n;sfx('seal');if(why)toast(`+${n} ${plS(n)} очага: ${why}`);save()}")
rep("${r(2,'за каждое ежедневное задание и 1 за вход в игру (журнал)')}","${r(2,'за ежедневное задание, до трёх в день, и 1 за вход в игру (журнал)')}")
rep("if(f<=(S.best||0)+1)S.best=Math.max(S.best||0,f);","if(f<=(S.best||0)+1)S.best=Math.max(S.best||0,f);if((S.best||0)>DB.acc.best){const n=S.best-DB.acc.best;DB.acc.best=S.best;setTimeout(()=>addSeals(n,`рекордный этаж ${S?S.best:f}`),900)}")
rep("toast(`${boss.nm} повержен!`);S.bag.gold=","{const bn=biome(F).n,A=DB.acc,ft=!A.bk.includes(bn),n=(ft?10:3)*(EPIC?3:HEROIC?2:1);if(ft)A.bk.push(bn);boss.sl=[n,ft];addSeals(n);toast(`${boss.nm} повержен! +${n} ${plS(n)} очага${ft?' за первую победу':''}`)}S.bag.gold=")
rep("modal('Добыча босса',`<p class=\"dim\">Лучшие вещи","const SL=boss&&boss.sl;modal('Добыча босса',`${SL?`<p class=\"lotc\" style=\"margin-top:0\">+${SL[0]} ${SEAL} <span class=\"dim\">${SL[1]?'за первую победу здесь':'за победу'}</span></p>`:''}<p class=\"dim\">Лучшие вещи")
rep("if(q.src==='guild')S.guild.rep++;toast(`Награда: ${q.gold} золота и ${q.xp} опыта`);","if(q.src==='guild')S.guild.rep++;const n=qSeals(q);addSeals(n);toast(`Награда: ${q.gold} золота, ${q.xp} опыта и ${n} ${plS(n)}`);")
rep("· награда ${q.gold} ${COIN} и ${q.xp} опыта</p>`).join('')}`,","· награда ${q.gold} ${COIN}, ${qSeals(q)} ${SEAL} и ${q.xp} опыта</p>`).join('')}`,")
rep("<p class=\"sm\">Награда: ${q.gold} ${COIN} и ${q.xp} опыта</p>`,[['Принять',()=>{if(S.quests.length>=QMAX)","<p class=\"sm\">Награда: ${q.gold} ${COIN}, ${qSeals(q)} ${SEAL} и ${q.xp} опыта</p>`,[['Принять',()=>{if(S.quests.length>=QMAX)")
rep("[[`Получить ${mine.gold} з. и ${mine.xp} опыта`,","[[`Получить ${mine.gold} з., ${mine.xp} опыта и ${qSeals(mine)} ${plS(qSeals(mine))}`,")
rep("function achCheck(){if(!S)return;S.ach=S.ach||{};for(const a of ACH){if(S.ach[a[0]])continue;if(achVal(a[3])>=a[4]){S.ach[a[0]]=Date.now();S.store.gold=(S.store.gold||0)+a[5];toast(`Достижение: «${a[1]}»${a[5]?` · +${a[5]} золота`:''}`);","function achCheck(){if(!S)return;S.ach=S.ach||{};for(const a of ACH){if(S.ach[a[0]])continue;if(achVal(a[3])>=a[4]){S.ach[a[0]]=Date.now();S.store.gold=(S.store.gold||0)+a[5];const q=DB.acc.ach[a[0]]?0:ASL[a[0]]||0;DB.acc.ach[a[0]]=1;addSeals(q);toast(`Достижение: «${a[1]}»${a[5]?` · +${a[5]} золота`:''}${q?` · +${q} ${plS(q)}`:''}`);")
rep("${a[2]}${a[5]?` · награда ${a[5]} зол.`:''}</div>","${a[2]}${a[5]?` · награда ${a[5]} зол.`:''}${ASL[a[0]]&&!DB.acc.ach[a[0]]?` и ${ASL[a[0]]} ${plS(ASL[a[0]])}`:''}</div>")
rep("['dl7','Верность','Заходите в игру 7 дней подряд','streak',7,500]];","['dl7','Верность','Заходите в игру 7 дней подряд','streak',7,500],\n ['y6','Хороший хозяин','Поставьте 6 построек во дворе','own',6,150],['y12','Своя усадьба','Поставьте все 12 построек во дворе','own',12,600]];")
rep("k==='streak'?((S.daily&&S.daily.streak)||0):(st[k]||0)}","k==='streak'?((S.daily&&S.daily.streak)||0):k==='own'?HOMEK.filter(own).length:(st[k]||0)}")
rep("Сегодня: <b>${lr} золота</b>${dl.streak%7===0?' и зелье':''}.</p>","Сегодня: <b>${lr} золота</b>${daySeal('l',1)&&!dl.login?`, 1 ${SEAL}`:''}${dl.streak%7===0?' и зелье':''}.</p>")
rep("Награда: ${q.r} золота и опыт</div>","Награда: ${q.r} золота${!q.got&&daySeal('t',1)?`, 2 ${SEAL}`:''} и опыт</div>")
rep("sfx('click');toast(`+${lr} золота за вход`);","const n=daySeal('l');if(n)addSeals(n);else sfx('click');toast(`+${lr} золота${n?' и печать очага':''} за вход`);")
rep("heroXP(60+20*(S.lv||1));toast(`+${q.r} золота за ежедневное задание`);","heroXP(60+20*(S.lv||1));const n=daySeal('t');addSeals(n);toast(`+${q.r} золота${n?` и ${n} ${plS(n)}`:''} за ежедневное задание`);")
rep("if(!Array.isArray(a.bk))a.bk=[];","if(!Array.isArray(a.bk))a.bk=[];if(!a.ach||typeof a.ach!=='object'){a.ach={};for(const c of Array.isArray(DB.chars)?DB.chars:[])if(c&&c.S&&c.S.ach)for(const k in c.S.ach)a.ach[k]=1}")
rep("bank:()=>modal('Королевский банк',`<p>Ваш сундук доступен здесь так же, как дома. Золото на счету: <b>${gold()}</b> ${COIN}</p>`,[['Открыть сундук',()=>openInv('eq','stash')],","bank:()=>modal('Королевский банк',`<p>Ваш сундук и копилка доступны здесь так же, как дома.</p><p>Золото героя: <b>${gold()}</b> ${COIN}<br>В копилке для всех героев: <b>${DB.acc.gold}</b> ${COIN}<br>Печати очага: <b>${DB.acc.seals}</b> ${SEAL}</p>`,[['Открыть сундук',()=>openInv('eq','stash')],['Копилка',()=>goldBox()],['Где взять печати',()=>sealsInfo(),'ghost'],")

# ---- дом: цели первых шагов, карта двора, слова ----
rep("  save();try{fsDone('buy',k)}catch(e){}}","  save();fsDone();achCheck()}")
rep("lots:LOT,buy:k=>buyLot(k),","""spot(k){if(k==='stone')return[0,18.5,2.7];if(k==='fire')return[CF.x,CF.z,2.3];if(k==='bed'){for(let i=0;i<9;i++)if(own('g'+((i/3|0)+1))&&S.beds[i]<0)return[BEDP[i][0],BEDP[i][1],1.4];return null}const L=LOT[k];return L?[L.cx+L.sx,L.cz+L.sz,2.1]:null},
  way(a){const x=P.pos.x,z=P.pos.z,i=Math.abs(x)<6.7&&z>-5.4&&z<4.2,o=Math.abs(a[0])<6.7&&a[1]>-5.4&&a[1]<4.2;return i!==o?(i?(Math.abs(x)>1.1&&z<3?[0,2.6]:[0,5.6]):z>5||Math.abs(x)<1?[0,Math.abs(x)<1&&z<6.2?2.6:5.6]:[x<0?-7.6:7.6,6]):a},
  lots:LOT,buy:k=>buyLot(k),""")
rep("·  дом пока скромный" if False else "`${C.n} · дом пока скромный, но это начало`","`${C.n} · ${(n=>n<1?'двор ждёт хозяина':n<4?'двор понемногу оживает':n<8?'хозяйство растёт':n<12?'крепкое хозяйство':'настоящая усадьба')(HOMEK.filter(own).length)}`")
rep("Костёр и котёл у дома, наковальня у входа. Камень телепорта перенесёт в город, оттуда путь в подземелья.","Таблички «Продаётся»: огороды, загоны и верстаки за печати очага. Камень телепорта перенесёт в город, оттуда путь в подземелья.")
rep("LOTK)yard();","LOTK)yard();if(DB.acc.hello)setTimeout(()=>{if(cur===views.home&&DB.acc.hello&&!$('#modal').classList.contains('on'))helloOld()},700);")
rep("c.width=44*Kp;c.height=36*Kp;","c.width=60*Kp;c.height=48*Kp;")
rep("for(let i=0;i<44*2;i++)for(let j=0;j<36*2;j++){const wx=-22+i/2+.25,wz=-10+j/2+.25;","for(let i=0;i<60*2;i++)for(let j=0;j<48*2;j++){const wx=-30+i/2+.25,wz=-15+j/2+.25;")
rep("x.fillStyle=Math.abs(wx)>19.4||wz<-8.5||wz>22.3?'#2e3a26':'#8a6a50';","x.fillStyle=Math.abs(wx)>26||wz<-11.4||wz>29?'#2e3a26':'#8a6a50';")
rep("x.fillRect((0-1.5+22)*Kp,(10-10)*Kp,3*Kp,13*Kp);homeMapCv=c}","x.fillRect((0-1.5+30)*Kp,(6+15)*Kp,3*Kp,11*Kp);homeMapCv=c}")
rep("ctx.drawImage(homeMapCv,px(-22),pz(-10),44*k,36*k);","ctx.drawImage(homeMapCv,px(-30),pz(-15),60*k,48*k);")
rep("pts.push({x:x0,y:z0,r:4,t:it.label})}cap='Двор'}","pts.push({x:x0,y:z0,r:4,t:it.label})}fsMark(ctx,px,pz,W,pts);cap='Двор'}")
# станки на странице профессий: построены или продаются
rep("<div class=\"grid\">${[['Костёр с вертелом'","<div class=\"grid\">${[['Костёр с вертелом'")
for a,k in(("в зелёной зоне блюдо выйдет идеальным. Еда даёт бонус на поход.','Готово']","cook"),("Блюдо заберите у котла.','Готово']","kettle"),("Пьётся в подземелье на Q.','Готово']","alch"),("Ниже на этой странице.','Готово']","smith"),("по каждому виду свой рецепт.','Готово']","skin"),("соединить руны по порядку.','Готово']","ench"),("Мини-игра: руны.','Готово']","insc")):
    rep(a,a.replace("'Готово'","stS('"+k+"')"))
rep("function renderProf(){const el=$('#ui-prof'),ch=hx(C.col);","function renderProf(){const el=$('#ui-prof'),ch=hx(C.col),stS=k=>k==='kettle'?(!own('cook')?'Нужен костёр':S.kOwned?'Готово':'Сделайте у костра'):own(k)?'Готово':`Продаётся во дворе: ${HOMEB[k][1]} ${plS(HOMEB[k][1])}`;")
rep("const TIPS=['Сытый герой бьёт сильнее. Еду готовят у костра.',","const TIPS=['Печати очага общие для всех ваших героев. За них покупают постройки во дворе.','Хранительница Веста у южных ворот каждый день даёт поручение за три печати.','Свиток возврата вернёт героя домой вместе с добычей. Его продаёт лавочница Ута.','Редис растёт две с половиной минуты. Им можно накормить и себя, и зверей.','Блюдо из быстрого слота съедается сразу, и его сила держится весь поход.','Золото из копилки может взять любой ваш герой.','Сытый герой бьёт сильнее. Еду готовят у костра.',")

# ---- город: Веста, карта, путь ----
rep(" // ---- НПС ----\n const BASES=",rd('hearth.js')+" // ---- НПС ----\n const BASES=") if False else None
rep(" const mkMark=ch=>{",rd('hearth.js')+" const mkMark=ch=>{")
rep(" // ---- задания ----\n function guildBoard(){",rd('vesta.js')+" // ---- задания ----\n function guildBoard(){")
rep("barracks:()=>npcQuest(npcs.find(n=>n.qid==='barracks')),","hearth:()=>vestaTalk(),barracks:()=>npcQuest(npcs.find(n=>n.qid==='barracks')),")
rep("if(n.q&&S.quests.find(q=>q.src===n.qid)){npcQuest(n);return}(SHOPS[n.shop]","if(n.q&&n.shop!=='hearth'&&S.quests.find(q=>q.src===n.qid)){npcQuest(n);return}(SHOPS[n.shop]")
rep("n.mk1.visible=!has&&mine;","n.mk1.visible=!has&&mine&&(n.shop!=='hearth'||hearthFree());")
rep("if(n.cls&&(!C||n.cls!==C.id))col=null;if(!col)continue;","if(n.cls&&(!C||n.cls!==C.id)||n.shop==='hearth'&&!S.quests.find(q=>q.src==='hearth')&&!hearthFree())col=null;if(!col)continue;")
rep("if(has&&!qReady(has))continue;x.fillStyle='#ffd040';","if(has&&!qReady(has)||n.shop==='hearth'&&!has&&!hearthFree())continue;x.fillStyle='#ffd040';")
rep("castle:'👑',fountain:'⛲',gate:'🚪'}","castle:'👑',fountain:'⛲',gate:'🚪',hearth:'🔥'}")
rep("['bank','tavern','healer','barracks','guild','castle','fountain','gate']","['hearth','bank','tavern','healer','barracks','guild','castle','fountain','gate']")
rep("mk('Портал','ring','#6a3aff',5.6,5.4,77);","mk('Портал','ring','#6a3aff',5.6,5.4,77);mk('Дом и печати','home','#c2502a',-7.2,6,77);")
rep("const IP={","const IP={home:'M12 2.500L1.500 11.500H4.500V21.500H19.500V11.500H22.500zM12 10.500c2.300 1.900 3.200 3.300 3.200 5 0 1.800-1.400 3.100-3.200 3.100s-3.200-1.300-3.200-3.100c0-1.100.5-2 1.300-2.700.2.800.6 1.200 1.100 1.400 0-1.300.1-2.500.8-3.700z',")
rep("ctx.textAlign='start';ctx.textBaseline='alphabetic';\n  ctx.translate(W/2,W/2);","ctx.textAlign='start';ctx.textBaseline='alphabetic';fsMark(ctx,px,pz,W,pts);\n  ctx.translate(W/2,W/2);")
rep(" views.city={sc,cam,ui:'#ui-city',"," views.city={sc,cam,ui:'#ui-city',spot:id=>spot(id),way:a=>wayTo(a),talk:()=>vestaTalk(),")
rep("  x.save();x.translate(X(P.pos.x),Z(P.pos.z));x.rotate(-P.face+PI);x.scale(2,2);","  if(FSA&&FSL[S.fs]){const sx=X(FSA[0]),sy=Z(FSA[1]);x.beginPath();for(let i=0;i<10;i++){const t=i*PI/5-PI/2,d=i%2?8:17;x[i?'lineTo':'moveTo'](sx+Math.cos(t)*d,sy-26+Math.sin(t)*d)}x.closePath();x.fillStyle='#ffe27a';x.strokeStyle='#5a2a00';x.lineWidth=4;x.stroke();x.fill();pts.unshift({x:sx,y:sy-26,r:17,t:'Первые шаги: '+FSL[S.fs].t.toLowerCase()})}\n  x.save();x.translate(X(P.pos.x),Z(P.pos.z));x.rotate(-P.face+PI);x.scale(2,2);")
rep("['Портал','<p>Отсюда открываются" if False else "modal('Портал','<p>Отсюда открываются все пути: в любое открытое подземелье или домой.</p>',[['В подземелья',()=>dungeonGate()],['Домой',()=>go('home'),'ghost']","modal('Портал','<p>Отсюда открываются все пути: в любое открытое подземелье или домой.</p>',[...(S.fs===2?[['Домой',()=>goL('home')],['В подземелья',()=>dungeonGate(),'ghost']]:[['В подземелья',()=>dungeonGate()],['Домой',()=>goL('home'),'ghost']])")

# ---- вид ----
rep("#pur{position:absolute;left:100px;top:112px;","""#fsb{position:absolute;left:12px;top:148px;width:306px;z-index:4;padding:9px 34px 10px 13px;border-radius:12px;font-size:14px;line-height:1.3}#fsb[hidden]{display:none!important}
#fsb b{display:flex;justify-content:space-between;color:var(--gold);font-weight:600;font-size:13px;letter-spacing:.02em}#fsb b span{color:var(--dim);font-weight:500}#fsb p{margin:3px 0 1px;font-size:16px;font-weight:600;color:#fff1d0}#fsb i{font-style:normal;color:#cfc2ae;display:block}
#fsb div{display:flex;gap:4px;margin-top:8px}#fsb u{flex:1;height:5px;border-radius:3px;background:#ffffff1f}#fsb u.ok{background:var(--ok)}#fsb u.on{background:var(--gold)}
#fsb button{position:absolute;right:4px;top:3px;width:30px;height:30px;border:0;background:none;color:var(--dim);font-size:15px;cursor:pointer}#fsb button:hover{color:#fff}#fsb.nw{animation:fsn .5s}@keyframes fsn{0%{transform:translateX(-16px);opacity:.2}60%{border-color:#fff3c0}}
body.touch #fsb{top:121px;left:10px;width:330px;transform:scale(.72);transform-origin:0 0;padding-top:7px;padding-bottom:8px}body.touch #fsb.nw{animation:none}body.fson.pon #party{top:252px}body.touch.fson.pon #party{top:188px}
body:has(#modal.on) #fsb,body:has(#inv.on) #fsb,body:has(#crw.on) #fsb,body:has(#vend.on) #fsb,body:has(#bigmap.on) #fsb{display:none!important}
.fdh{position:relative;height:24px;border-radius:12px;background:#0007;overflow:hidden;margin:2px 0 10px;border:1px solid #6a5130}.fdh i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#f0b43a,#c8842a)}.fdh span{position:relative;display:block;text-align:center;font:600 13px/22px Rubik,sans-serif;text-shadow:0 1px 2px #000}
.fdr{display:grid;grid-template-columns:46px 1fr auto auto;gap:8px;align-items:center;padding:7px 8px;border-radius:10px;background:rgba(255,255,255,.05);margin-bottom:6px}.fdr .btn{padding:8px 12px;font-size:14px}.fdi{position:relative;width:42px;height:42px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 70%,#000);border:1px solid color-mix(in srgb,var(--c) 70%,#fff)}.fdi svg{width:26px;height:26px;fill:#fff4dc}.fdi.rw{background:#0006;border-color:#6a5130}.fdi.rw canvas,.fdi.rw img{width:32px;height:32px}.fdi b{position:absolute;right:-4px;bottom:-5px;min-width:18px;height:18px;border-radius:9px;background:#140f1b;border:1px solid #6a5130;font:600 11px/16px Rubik,sans-serif;text-align:center;padding:0 3px}
.cell.dish{cursor:pointer}.cell.dish .fdi{width:34px;height:34px;margin:auto}.cell.dish .fdi svg{width:21px;height:21px}.cell.dish.on{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold)}
.slist.ho li.ok{opacity:.72}.slist.ho em{font-style:normal;color:var(--ok);font-weight:700}
@media(max-width:560px){.fdr{grid-template-columns:46px 1fr}.fdr .btn{grid-column:auto}}
#pur{position:absolute;left:100px;top:114px;""")
rep("body.pon #party{top:150px}","body.pon #party{top:152px}")
open(out,'w',encoding='utf-8').write(s);print('p10 ok',len(s))
