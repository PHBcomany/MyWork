# p_craft.py <вход> <выход> : смешанный крафт для всех 11 профессий, новые рецепты, источники материалов в окне крафта
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'craft')
rd = lambda n: open(os.path.join(H, n), encoding='utf-8').read().rstrip('\n')

# ---- новые запасы ----
d.rep("RES.crop[0]='Овощи';const FEEDK=",
      "RES.crop[0]='Овощи';Object.assign(RES,{bar:['Плотный слиток',0xe0a468,'mix'],extr:['Густая вытяжка',0x5ad07a,'mix'],thrd:['Жильная нить',0xeadcc0,'mix'],broth:['Крепкий бульон',0xe8a83a,'mix'],band:['Чистый бинт',0xf4f0e8,'mix'],oil:['Алхимическое масло',0xf0c040,'mix'],"
      "plate:['Закалённая пластина',0xb4c2d8,'mix'],strap:['Прошитый ремень',0xb8743e,'mix'],dust:['Чародейская пыль',0xc88aff,'mix'],ink:['Чернила писца',0x4a62e0,'mix'],gem:['Огранённый камень',0xff5a8a,'mix'],"
      "potB:['Большое зелье лечения',0xff3a5a,'alch'],potG:['Великое зелье лечения',0xffb030,'alch'],kitB:['Сумка полевого лекаря',0x5ad8c8,'alch'],scrF:['Быстрый свиток возврата',0x3a8af0,'insc'],"
      "runeB:['Руна берсерка',0xff7a3a,'insc'],runeG:['Руна крепости',0x5a9aff,'insc'],runeW:['Руна бури',0xa8e8ff,'insc'],elW:['Эликсир воителя',0xff6a3a,'alch'],elG:['Эликсир стража',0xb8b0a4,'alch'],elA:['Эликсир чародея',0xff6a3a,'alch'],elF:['Эликсир охотника',0x8affd8,'alch'],elX:['Эликсир дракона',0xff4a3a,'alch']});const FEEDK=")

# ---- руны и эликсиры из двух простых ----
d.rep("d:'+15% урона и +10% здоровья',c:0xb46aff}};\nconst RNS=['rune','runeD','runeS','runeH','runeF','runeT','mapsc'],ELS=['elP','elD','elM','elH','elS','elL','elT'];",
      "d:'+15% урона и +10% здоровья',c:0xb46aff},\n"
      " // двойные: c2 второй цвет значка, hl лечение в процентах за секунду\n"
      " runeB:{r:1,t:60,m:1.25,e:{spdp:20},n:'Руна берсерка',s:'Берсерк',d:'+25% урона и +20% к скорости на 60 секунд',c:0xff7a3a,c2:0x8ae8ff},runeG:{r:1,t:45,e:{dr:25},hl:1.5,n:'Руна крепости',s:'Крепость',d:'−25% входящего урона и 1,5% здоровья в секунду на 45 секунд',c:0x5a9aff,c2:0x6ae07a},\n"
      " runeW:{r:1,t:0,fx:'gale',n:'Руна бури',s:'Буря',d:'замораживает врагов рядом на 3 секунды и бьёт молниями шесть ближних',c:0xa8e8ff,c2:0xffe070},\n"
      " elW:{t:ELT,e:{dmgp:14,hpp:16},n:'Эликсир воителя',s:'Воитель',d:'+14% урона и +16% здоровья',c:0xff6a3a,c2:0xff5a7a},elG:{t:ELT,e:{dr:12,hpp:16},n:'Эликсир стража',s:'Страж',d:'−12% входящего урона и +16% здоровья',c:0xb8b0a4,c2:0xff5a7a},\n"
      " elA:{t:ELT,e:{dmgp:14,mpr:45},n:'Эликсир чародея',s:'Чародей',d:'+14% урона и +45% восстановления маны',c:0xff6a3a,c2:0x5a8aff},elF:{t:ELT,e:{spdp:10,dcd:.2,luck:35},n:'Эликсир охотника',s:'Охотник',d:'+10% к скорости, рывок на 0,2 с чаще, +35% добычи и золота',c:0x8affd8,c2:0xffd24a},\n"
      " elX:{t:ELT,e:{dmgp:20,hpp:20,dr:12},n:'Эликсир дракона',s:'Дракон',d:'+20% урона, +20% здоровья и −12% входящего урона',c:0xff4a3a,c2:0xffd04a}};\n"
      "const RNS=['rune','runeD','runeS','runeH','runeF','runeT','mapsc','runeB','runeG','runeW'],ELS=['elP','elD','elM','elH','elS','elL','elT','elW','elG','elA','elF','elX'];")
d.rep("if(k==='runeH'&&!P.dead)P.hp=Math.min(P.max,P.hp+P.max*.04*dt)", "{const h=k==='runeH'?4:BST[k].hl;if(h&&!P.dead)P.hp=Math.min(P.max,P.hp+P.max*h/100*dt)}")
d.rep("if(k==='runeH'&&Math.random()<dt*9)", "if((k==='runeH'||k==='runeG')&&Math.random()<dt*(k==='runeH'?9:4))")
d.rep("p.rnk=r.v==='dungeon'?N1(r.rn||0,0,9):0", "p.rnk=r.v==='dungeon'?N1(r.rn||0,0,RNS.length):0")
d.rep(" const RFX={frost(H,me){", " const RFX={gale(H,me){RFX.frost(H,me);RFX.storm(H,me)},frost(H,me){")

# ---- великие чары ----
d.rep("edge:{s:'weapon',n:'Чары ярости',d:'+6% урона и +4% шанс крита',c:0xffb04a,e:{dmgp:6,crit:4}}};",
      "edge:{s:'weapon',n:'Чары ярости',d:'+6% урона и +4% шанс крита',c:0xffb04a,e:{dmgp:6,crit:4}},\n"
      " // великие чары (g): их накладывают через смешанный крафт\n"
      " fire2:{g:1,s:'weapon',n:'Великие чары пламени',d:'+14% урона',c:0xff5a1a,e:{dmgp:14}},vamp2:{g:1,s:'weapon',n:'Великие чары жизни',d:'5% урона лечит героя',c:0xff3a6a,e:{leech:5}},wind2:{g:1,s:'feet',n:'Великие чары ветра',d:'+13% к скорости',c:0x7ae0ff,e:{spdp:13}},ward2:{g:1,s:'chest',n:'Великие чары стойкости',d:'−13% входящего урона',c:0x7aff9a,e:{dr:13}},\n"
      " mind2:{g:1,s:'head',n:'Великие чары ясности',d:'+35% восстановления маны',c:0x5a9aff,e:{mpr:35}},guard2:{g:1,s:'off',n:'Великие чары оберега',d:'−9% входящего урона',c:0xffc83a,e:{dr:9}},aim2:{g:1,s:'hands',n:'Великие чары меткости',d:'+7% шанс крита',c:0xffe04a,e:{crit:7}},vigor2:{g:1,s:'legs',n:'Великие чары крепости',d:'+14% здоровья',c:0xff8a5a,e:{hpp:14}},\n"
      " feather2:{g:1,s:'back',n:'Великие чары лёгкости',d:'рывок на 0,35 с чаще',c:0xf0f6ff,e:{dcd:.35}},luck2:{g:1,s:'ring',n:'Великие чары удачи',d:'+25% добычи и золота',c:0x9aff4a,e:{luck:25}}};")
d.rep("['edge',12,{ess:6,cinder:4,core:1}]];", "['edge',12,{ess:6,cinder:4,core:1}],\n"
      " ['wind2',10,{dust:2,runeS:1,strap:1}],['mind2',11,{dust:2,elM:1,ink:2}],['fire2',12,{dust:3,rune:1,gem:1}],['guard2',12,{dust:3,runeD:1,bar:3}],['ward2',13,{dust:3,runeD:1,plate:2}],['feather2',13,{dust:2,runeS:1,thrd:4}],['vigor2',14,{dust:3,elH:1,band:3}],['aim2',15,{dust:3,gem:2,ink:2}],['luck2',16,{dust:3,elL:1,gem:2}],['vamp2',17,{dust:4,potB:2,oil:2}]];")
d.rep("const ENCS={weapon:'на оружие'", "// чары ложатся на вещь: у великих те же места\nconst ENCS={weapon:'на оружие'")

# ---- кузница и кожа: четыре новые ступени из заготовок ----
d.rep("['сердца гор',{star:12,mithril:10,ess:12,core:3},25,88,4,'Сердце гор']];",
      "['сердца гор',{star:12,mithril:10,ess:12,core:3},25,88,4,'Сердце гор'],\n"
      "  ['грозовой стали',{plate:3,bar:2,star:5,gem:1,core:2},28,100,4,'Гроза'],['драконьей стали',{plate:4,strap:1,star:7,gem:2,core:3},32,115,4,'Дракон'],['солнечной стали',{plate:5,strap:1,dust:2,star:9,gem:2,core:4},36,130,4,'Солнце'],['вечной стали',{plate:6,strap:2,dust:3,star:11,gem:3,core:5},40,145,4,'Вечность']];")
d.rep("out.push({pr:'smith',tn,id:`g_${sl}${k}_${ti}`,", "out.push({pr:'smith',tn,mx:il>88?1:0,id:`g_${sl}${k}_${ti}`,")
d.rep("['кожи глубин',{hide:18,wing:12,ess:12,core:3},25,88,4,'Глубина']];",
      "['кожи глубин',{hide:18,wing:12,ess:12,core:3},25,88,4,'Глубина'],\n"
      "  ['грозовой кожи',{strap:3,thrd:3,hide:10,dust:1,core:2},28,100,4,'Гроза'],['драконьей кожи',{strap:4,thrd:4,hide:12,gem:1,core:3},32,115,4,'Дракон'],['солнечной кожи',{strap:5,thrd:5,wing:12,dust:2,core:4},36,130,4,'Солнце'],['вечной кожи',{strap:6,thrd:6,wing:14,dust:3,gem:2,core:5},40,145,4,'Вечность']];")
d.rep("KS.forEach(sl=>out.push({pr:'skin',tn,id:`l_${sl}_${ti}`,", "KS.forEach(sl=>out.push({pr:'skin',tn,mx:il>88?1:0,id:`l_${sl}_${ti}`,")
for q in ("{pr:'ench',id:'r1',", "{pr:'ench',id:'r2',", "{pr:'ench',id:'r3',", "{pr:'ench',id:'r4',"):
    d.rep("out.push(" + q, "out.push(" + q.replace("{pr:'ench',", "{pr:'ench',tn:'Кольца',"))

# ---- список рецептов и группы ----
d.rep("function allRecs(H){return[...FOOD.map((r,i)=>({pr:'cook',id:'f'+i,", "function allRecs(H){return[...FOOD.map((r,i)=>({pr:'cook',tn:'Костёр',id:'f'+i,")
d.rep(" ...KETTLE.map((r,i)=>({pr:'cook',id:'k'+i,", " ...KETTLE.map((r,i)=>({pr:'cook',tn:'Котёл',id:'k'+i,")
d.rep(" {pr:'cook',id:'kettle',n:'Котёл для костра',", " {pr:'cook',tn:'Котёл',id:'kettle',n:'Котёл для костра',")
d.rep("...POT.map((r,i)=>({pr:'alch',id:'p'+i,", "...POT.map((r,i)=>({pr:'alch',tn:'Зелья',id:'p'+i,")
d.rep("...JEW_R,...LECH_R,...GAT_R]}", "...JEW_R,...LECH_R,...GAT_R,...MIX_R.map(r=>r.pr==='insc'&&!r.mz?{...r,act:()=>inscStart(r)}:r.fert?{...r,act:()=>fertGo(r)}:r)]}")
d.rep("const rXP=r=>r.xp||18+2*r.lv;", "const rXP=r=>r.xp||18+2*r.lv;\n" + rd('craft55.js'))
d.rep("function canMake(r){let n=99;for(const k in r.need)n=Math.min(n,Math.floor((S.store[k]||0)/r.need[k]));return n}", "function canMake(r){let n=99;for(const k in r.need)n=Math.min(n,Math.floor(nHave(k)/r.need[k]));return n}")

# ---- оплата рецептов ----
d.rep("q=>{if(canMake(r)<1)return;for(const k in r.need)S.store[k]-=r.need[k];const n=q>=.9?2:1;", "q=>{if(canMake(r)<1)return;payR(r);const n=q>=.9?2:1;")
d.rep("toast(`${r.n} ×${n} · опыт +${x}`);save();renderCraft();", "toast(`${r.n} ×${n} · опыт +${x}`);try{achCheck()}catch(e){}save();renderCraft();")
d.rep("q=>{if(canMake(r)<1)return;for(const k in r.need)S.store[k]-=r.need[k];it.ench=r.ench;", "q=>{if(canMake(r)<1)return;payR(r);it.ench=r.ench;")

# ---- окно крафта ----
d.cut("function renderCraft(){const all=", "function invAct(a){", rd('crwin55.js') + '\n')
d.rep("if(r.res)return resPix(r.res);", "if(r.res||r.mx&&r.out)return resPix(r.res||r.out);")

# ---- значки ----
d.rep("const PX16={};function px16(", rd('pix55.js') + "\nconst PX16={};function px16(")
d.rep("elS:'elix',elL:'elix',elT:'elix'};", "elS:'elix',elL:'elix',elT:'elix',elW:'elix2',elG:'elix2',elA:'elix2',elF:'elix2',elX:'elix2',runeB:'runx2',runeG:'runx2',runeW:'runx2',kitB:'kit2'};")
d.rep("function resPix(k){const r=RES[k],col=r?r[1]:0x9a9a9a;return pxImg(", "function resPix(k){const r=RES[k],col=r?r[1]:0x9a9a9a,b2=BST[k]&&BST[k].c2;if(b2)return pxImg(RESPX[k],col,{c:hexs(b2),d:hexs(sd(b2,1.3))});return pxImg(")
d.rep("'Овощное варево':['pot',0x9ab84a,{c:'#f08a2c',d:'#d8453a'}]};", "'Овощное варево':['pot',0x9ab84a,{c:'#f08a2c',d:'#d8453a'}],\n"
      " 'Обед воителя':['feast',0xb0522a,{c:'#d9a566',d:'#f4e2b0'}],'Охотничий ужин':['feast',0x8a4a2a,{c:'#f08a3a',d:'#ffd08a'}],'Сладкий стол':['feast',0xc83a68,{c:'#e8b03a',d:'#fbe39a'}],'Рагу рудокопа':['feast',0x7a3a22,{c:'#f0d890',d:'#fbf5e8'}],'Похлёбка шамана':['bowl',0xc87a2a,{c:'#7affd0',d:'#84382a'}],'Королевский пир':['feast',0xd86a2a,{c:'#f6cf52',d:'#c03a62'}]};")

# ---- блюдо с двумя эффектами ----
d.rep("const foodTxt=f=>f.eff==='regen'?`+${String(f.val/2).replace('.',',')}% здоровья в секунду`:f.eff==='def'?`−${Math.round((1-f.val)*100)}% входящего урона`:`+${Math.round((f.val-1)*100)}% ${f.eff==='atk'?'к урону':'к скорости'}`;",
      "const foodT1=(e,v)=>e==='regen'?`+${String(v/2).replace('.',',')}% здоровья в секунду`:e==='def'?`−${Math.round((1-v)*100)}% входящего урона`:`+${Math.round((v-1)*100)}% ${e==='atk'?'к урону':'к скорости'}`,foodTxt=f=>foodT1(f.eff,f.val)+(f.e2?' и '+foodT1(f.e2,f.v2):'');")
d.rep("if(P.food&&cur===views.dungeon)add(P.food.eff,P.food.val);", "if(P.food&&cur===views.dungeon){add(P.food.eff,P.food.val);if(P.food.e2)add(P.food.e2,P.food.v2)}")
d.rep("if(inRun&&P.food&&P.food.eff===d.eff&&fPow(P.food)>=fPow(d)", "if(inRun&&P.food&&P.food.eff===d.eff&&(P.food.e2||'')===(d.e2||'')&&fPow(P.food)>=fPow(d)")
d.rep("const f={n:d.n,eff:d.eff,val:d.val,ic:'pot'};\n if(inRun)", "const f={n:d.n,eff:d.eff,val:d.val,ic:'pot'};if(d.e2){f.e2=d.e2;f.v2=d.v2}\n if(inRun)")
d.rep("fk=d=>[d.n,d.q,d.eff,d.val,d.hun].join('|')", "fk=d=>[d.n,d.q,d.eff,d.val,d.hun,d.e2||'',d.v2||''].join('|')")
d.rep("d:o.d.map(q=>[q.d.n,q.d.q||'',q.d.eff,q.d.val,q.d.hun,q.n])", "d:o.d.map(q=>[q.d.n,q.d.q||'',q.d.eff,q.d.val,q.d.hun,q.n,q.d.e2||'',q.d.v2||0])")
d.cut("  function rdDi(q){", "  function rd(x){",
      "  const DLM={atk:[1,1.6],spd:[1,1.6],def:[.5,1],regen:[0,12]},dOk=(e,v)=>typeof e==='string'&&own(DLM,e)&&v>=DLM[e][0]&&v<=DLM[e][1];\n"
      "  function rdDi(q){if(!Array.isArray(q)||!dOk(q[2],+q[3]))return null;const d={n:tx(q[0],40)||'Блюдо',q:tx(q[1],24),eff:q[2],val:+q[3],hun:num(q[4],0,200),ic:'pot'};if(q[6]&&dOk(q[6],+q[7])){d.e2=q[6];d.v2=+q[7]}return{d,n:num(q[5],1,DISH_MAX)}}\n")

# ---- вещи своей работы: цена и разбор ----
d.rep("t.n,t.a||'',t.ench||''])})", "t.n,t.a||'',t.ench||'',t.mv|0])})")
d.rep("if(own(ENC,q[7])&&ENC[q[7]].s===s)t.ench=q[7];return itemStats(t)}", "if(own(ENC,q[7])&&ENC[q[7]].s===s)t.ench=q[7];if(q[8]>0)t.mv=num(q[8],1,1e5);return itemStats(t)}")
d.rep("s,l:num(q[1],1,130),", "s,l:num(q[1],1,160),")
d.rep("Math.round(itemVal(it)/4)", "sellVal(it)", 4)
d.s = d.s.replace("sellVal=it=>{const v=sellVal(it);", "sellVal=it=>{const v=Math.round(itemVal(it)/4);")
d.rep("if(g.iron>12)g.iron=12;if(g.copper>14)g.copper=14;", "if(g.iron>12)g.iron=12;if(g.copper>14)g.copper=14;if(it.mv>0)for(const k in g)g[k]=Math.floor(g[k]/2);")
d.rep("const PRX={star:18,core:55,kit:26,elT:42};", "const PRX={star:18,core:55,kit:26,elT:42,bar:11,extr:7,thrd:7,broth:6,band:6,oil:15,plate:24,strap:18,dust:20,ink:12,gem:22,potB:24,potG:58,kitB:70,scrF:24,runeB:22,runeG:22,runeW:26,elW:30,elG:30,elA:30,elF:30,elX:90};")

# ---- лавки: заготовки продаёт мастер своего дела ----
d.rep(" const resV=(who,name,list,ic,extra)=>()=>openVendor(", " const resV=(who,name,list,ic,extra)=>{for(const[k,n,p]of list){const u=Math.round(p/n);if(!SHR[k]||SHR[k][1]>u)SHR[k]=[who,u]}return()=>openVendor(")
d.rep("goods:[...(extra?extra():[]),...list.map(([k,n,p])=>({k,n,price:p}))]});", "goods:[...(extra?extra():[]),...list.map(([k,n,p])=>({k,n,price:p,d:MIXD[k]}))]})};")
for a, b in [("[['potion',1,30],['potion',3,80]],'heart'", "[['potion',1,30],['potion',3,80],['potB',1,84],['band',1,15]],'heart'"),
             ("['elP',1,46],['elD',1,42],['elH',1,48]],'flask')", "['elP',1,46],['elD',1,42],['elH',1,48],['oil',1,32]],'flask')"),
             ("['rune',1,40],['runeD',1,38],['runeS',1,36]],'rune')", "['rune',1,40],['runeD',1,38],['runeS',1,36],['dust',1,46],['gem',1,48]],'rune')"),
             ("['wheat',3,8],['copper',2,8]],'scroll')", "['wheat',3,8],['copper',2,8],['ink',1,28],['strap',1,38]],'scroll')"),
             ("['berry',2,8],['pumpkin',1,8]],'pot'),", "['berry',2,8],['pumpkin',1,8],['broth',1,15]],'pot'),"),
             ("[['copper',3,12],['iron',2,14],['mithril',1,40],['frost',1,10]],'anvil')", "[['copper',3,12],['iron',2,14],['mithril',1,40],['frost',1,10],['plate',1,50]],'anvil')"),
             ("[['gel',2,12],['venom',1,10],['hide',2,8],['bone',2,8]],'flask')", "[['gel',2,12],['venom',1,10],['hide',2,8],['bone',2,8],['extr',1,16]],'flask')"),
             ("[['meat',1,5],['meat',5,22]],'pot')", "[['meat',1,5],['meat',5,22],['thrd',1,15]],'pot')"),
             ("[['copper',3,12],['iron',2,14]],'pick')", "[['copper',3,12],['iron',2,14],['bar',1,22]],'pick')")]:
    d.rep(a, b)

# ---- зелья на клавише Q ----
d.cut(" function potion(){if(paused", " const gearMul=",
      " function potion(kd){if(paused||P.dead||cur!==views.dungeon)return;const k=typeof kd==='string'&&S.store[kd]>0?kd:potK();if(!k){toast('Зелий нет. Сварите их в котле дома');return}const q=HLZ[k];if(P.curse>0){P.curse=0;floater(P.pos,'Проклятие снято','heal')}else if(P.hp>=P.max&&!(q.m&&P.mp<P.mmax*.7)){toast('Здоровье и так полное');return}\n"
      "  S.store[k]--;sfx('drink');const a=Math.min(P.max-P.hp,P.max*q.h);P.hp+=a;if(q.m)P.mp=Math.min(P.mmax,P.mp+P.mmax*q.m);floater(P.pos,'+'+Math.round(a),'heal');P.h.userData.cs=.32;burst(lvl,P.pos.clone().setY(1),q.c,k==='potion'?16:k==='potB'?24:32,1.5,3,.1,.8,-1);if(k==='potG')wave(P.pos.clone().setY(0),2.2,0xffd070,.5);save()}\n")
d.rep("x==='p'?(S&&S.store.potion||0):foodN()", "x==='p'?potN():foodN()")
d.rep("function updUtil(){if(!S)return;updCtx();if(S.qf===undefined&&S.dishes)qfFill();const pc=String(S.store.potion||0),fb=foodBtn(),fn=String(fb.n),uk=pc+'|'+fn+'|'+fb.t;if(uk===UK)return;UK=uk;",
      "function updUtil(){if(!S)return;updCtx();if(S.qf===undefined&&S.dishes)qfFill();const pk=potK()||'potion',pc=String(potN()),fb=foodBtn(),fn=String(fb.n),uk=pk+pc+'|'+fn+'|'+fb.t;if(uk===UK)return;UK=uk;"
      "$$('[data-x=\"p\"]').forEach(b=>{const i=b.querySelector('.ic'),t=`${rname(pk)}: ${HLZ[pk].s}`;if(i){i.style.setProperty('--c',HLZ[pk].b);i.innerHTML=resPix(pk)}b.setAttribute('aria-label',t);if(b.dataset.n!=null)b.dataset.n=t});")
d.rep("aIc=C.ba==='melee'?'blade':'bolt',pc=S.store.potion||0;", "aIc=C.ba==='melee'?'blade':'bolt',pc=potN();")
d.rep("[S.store.potion||0,'flask','зелья']", "[potN(),'flask','зелья']")
d.rep("[[S.store.scroll||0,'scroll','свиток возврата']", "[[scrN(),'scroll','свиток возврата']")
d.rep("!['gold','potion'].includes(k)", "k!=='gold'&&!HLZ[k]")
d.rep("if(k==='potion'){if(cur===views.dungeon)views.dungeon.potion();else{if(!(S.store.potion>0)){toast('Зелий нет. Сварите их в котле дома');return}", "if(k==='potion'){if(cur===views.dungeon)views.dungeon.potion();else{if(!(S.store.potion>0)){toast('Зелий нет. Сварите их в котле дома');return}", 1)
d.rep("<p class=\"dim\">Зелий на складе: ${S.store.potion||0}</p>", "<p class=\"dim\">Зелий на складе: ${potN()}</p>")

# ---- быстрый свиток ----
d.rep("if(!((S.store.scroll||0)>0)){toast('Свитка возврата нет:", "if(!scrN()){toast('Свитка возврата нет:")
d.rep("if((S.store.scroll||0)>0)c.push(['s',S.store.scroll]);", "if(scrN())c.push(['s',scrN()]);")
d.rep("function runGo(fn){if(!S)return;if((S.store.scroll||0)>0){fn();return}", "function runGo(fn){if(!S)return;if(scrN()){fn();return}")
d.rep("rch={c:rcAdd(P),t:0,n:0};", "const sk=scrK()||'scroll';rch={c:rcAdd(P),t:0,n:0,k:sk,f:sk==='scrF'?2:1};")
d.rep("`Свиток читают ${RECALL_T} секунд. Стойте на месте:", "`Свиток читают ${RECALL_T/rch.f} ${rch.f>1?'секунды':'секунд'}. Стойте на месте:")
d.rep("q=Math.max(0,Math.ceil(RECALL_T-c.t)),t=(me?'Свиток возврата':", "f=me&&rch?rch.f:1,q=Math.max(0,Math.ceil((RECALL_T-c.t)/f)),t=(me?f>1?'Быстрый свиток возврата':'Свиток возврата':")
d.rep("else{r.t+=dt;r.c.t=r.t;", "else{r.t+=dt*r.f;r.c.t=r.t;")
d.rep("S.store.scroll--;sfx('recall');", "S.store[r.k]--;sfx('recall');")

# ---- сумка полевого лекаря ----
d.rep("if((S.store.kit||0)>0&&!P.kitted){S.store.kit--;P.kitted=1;P.hp=P.max*.4;P.inv=1.6;sfx('revive');floater(P.pos,'Набор лекаря!','crit');toast('Набор лекаря поднял героя. Второй раз за поход он не поможет');",
      "const kb=(S.store.kit||0)>0&&!(P.kitted&1)?0:(S.store.kitB||0)>0&&!(P.kitted&2)?1:-1;if(kb>=0){S.store[kb?'kitB':'kit']--;P.kitted|=kb+1;P.hp=P.max*(kb?.8:.4);P.inv=1.6;sfx('revive');floater(P.pos,kb?'Сумка лекаря!':'Набор лекаря!','crit');toast(kb?'Сумка полевого лекаря подняла героя. Второй раз за поход она не поможет':'Набор лекаря поднял героя. Второй раз за поход он не поможет');")
d.rep("P.rcd=0;P.kitted=1;P.gather=null;", "P.rcd=0;P.kitted=3;P.gather=null;")

# ---- окно рун и эликсиров: сверху зелья ----
d.rep(" const R=RNS.filter(k=>(S.store[k]||0)>0),E=ELS.filter(k=>(S.store[k]||0)>0);if(!R.length&&!E.length){toast('Рун и эликсиров нет. Руны пишут у пюпитра писца, эликсиры варят в котле алхимика');return}\n modal('Руны и эликсиры',`${R.length?",
      " const R=RNS.filter(k=>(S.store[k]||0)>0),E=ELS.filter(k=>(S.store[k]||0)>0),Z=HLK.filter(k=>(S.store[k]||0)>0);if(!R.length&&!E.length&&!Z.length){toast('Зелий, рун и эликсиров нет. Руны пишут у пюпитра писца, остальное варят в котле алхимика');return}\n"
      " modal('Зелья, руны и эликсиры',`${Z.length?`<h4 class=\"bsh\">Зелья лечения${isTouch()?'':' <kbd>Q</kbd>'}</h4>${Z.map(k=>`<div class=\"fdr\"><span class=\"fdi\" style=\"--c:${HLZ[k].b}\">${resPix(k)}<b>${S.store[k]}</b></span><div><b>${rname(k)}</b><br><span class=\"sm dim\">${HLZ[k].s}</span></div><button class=\"btn\" data-pu=\"${k}\" ${inD?'':'disabled'}>Выпить</button><button class=\"btn ${S.qp===k?'':'ghost'}\" data-ps=\"${k}\">${S.qp===k?'В слоте':'В слот'}</button></div>`).join('')}<p class=\"sm dim\">${S.qp&&Z.includes(S.qp)?'В слоте одно зелье. Нажмите «В слоте» ещё раз, и игра снова будет выбирать сама.':'Игра сама берёт подходящее: малое при лёгкой ране, великое при тяжёлой.'}</p>`:''}${R.length?")
d.rep(" $$('#modal [data-bu]').forEach(b=>b.onclick=()=>{closeModal();useBoost(b.dataset.bu)});", " $$('#modal [data-pu]').forEach(b=>b.onclick=()=>{closeModal();if(cur===views.dungeon)cur.potion(b.dataset.pu);updUtil()});$$('#modal [data-ps]').forEach(b=>b.onclick=()=>{S.qp=S.qp===b.dataset.ps?null:b.dataset.ps;sfx('click');UK='';save();openBoost()});$$('#modal [data-bu]').forEach(b=>b.onclick=()=>{closeModal();useBoost(b.dataset.bu)});")
d.rep("${BST[k]?' bst':''}${BST[k]&&qkB(BST[k].r)===k?' on':''}\" data-res=\"${k}\" data-rsrc=\"bag\"", "${BST[k]||HLZ[k]?' bst':''}${BST[k]&&qkB(BST[k].r)===k||S.qp===k?' on':''}\" data-res=\"${k}\" data-rsrc=\"bag\"")
d.rep("${BST[k]?` · ${BST[k].d}`:''}\">${resPix(k)}<b>${a2+b2}</b>", "${BST[k]?` · ${BST[k].d}`:HLZ[k]?` · ${HLZ[k].s}`:MIXD[k]?` · ${MIXD[k]}`:''}\">${resPix(k)}<b>${a2+b2}</b>")

# ---- тексты и достижения ----
d.rep("d:'Зелья лечения и семь эликсиров у котла алхимика дома. Эликсир действует 10 минут похода.',u:['Слизь','Яд','Эссенции'],ex:['Котёл зелий','Эликсир титана']", "d:'Зелья лечения и двенадцать эликсиров у котла алхимика дома. Из двух зелий выходит большое, из двух эликсиров двойной.',u:['Слизь','Яд','Вытяжка'],ex:['Великое зелье','Эликсир дракона']")
d.rep("12 ступеней, от меди до сердца гор, вещи до 88 уровня.',u:['Руды','Осколки стражей'],ex:['Звёздная руда','Сердце гор']", "16 ступеней, от меди до вечной стали, вещи до 145 уровня.',u:['Руды','Слитки','Осколки стражей'],ex:['Сердце гор','Вечная сталь']")
d.rep("Чары на оружии меняют цвет удара.',u:['Эссенции','Мифрил'],ex:['Чары пламени','Чары удачи']", "Чары на оружии меняют цвет удара. Великие чары почти вдвое сильнее.',u:['Эссенции','Пыль','Руны'],ex:['Чары пламени','Великие чары удачи']")
d.rep("d:'Свитки возврата, карты этажей и шесть боевых рун у пюпитра писца.',u:['Травы','Эссенции'],ex:['Руна стужи','Карта этажа']", "d:'Свитки возврата, карты этажей и девять боевых рун у пюпитра писца. Две руны сливаются в одну двойную.',u:['Травы','Эссенции','Чернила'],ex:['Руна берсерка','Быстрый свиток']")
d.rep("d:'Кожаная броня и плащи у кожевенной рамы: 12 ступеней, вещи до 88 уровня.',u:['Шкуры','Осколки стражей'],ex:['Лунная кожа','Кожа глубин']", "d:'Кожаная броня и плащи у кожевенной рамы: 16 ступеней, вещи до 145 уровня.',u:['Шкуры','Нити','Осколки стражей'],ex:['Кожа глубин','Вечная кожа']")
d.rep("Готовая еда лежит в сумке и едится по H в подземелье.',u:['Мясо','Урожай'],ex:['Жареное мясо','Овощной суп']", "Готовая еда лежит в сумке и едится по H в подземелье. Из двух блюд выходит обед с двумя эффектами.',u:['Мясо','Урожай','Бульон'],ex:['Обед воителя','Королевский пир']")
d.rep("u:['Руды','Мифрил','Кварц'],ex:['Звёздное кольцо','Кольцо небес']", "u:['Руды','Мифрил','Камни'],ex:['Кольцо небес','Кольцо вечности']")
d.rep("d:'Мази и отвары у котла алхимика. Зелья лечения сразу идут в запасы.", "d:'Мази, большие зелья и сумка, которая поднимает павшего героя, у котла алхимика. Всё сразу идёт в запасы.")
d.rep("d:'Кольца до 88 уровня для любого класса у стола чар'", "d:'Кольца до 145 уровня для любого класса у стола чар'")
d.rep("['c100','Мастер своего дела','Создайте 100 предметов','craft',100,700],", "['c100','Мастер своего дела','Создайте 100 предметов','craft',100,700],['mx10','Смешал и попробовал','Создайте 10 заготовок или смешанных рецептов','mix',10,200],['mx100','Мастер смешения','Создайте 100 заготовок или смешанных рецептов','mix',100,1500],")
d.rep("l75:24,l100:40,l125:45,", "l75:24,mx10:4,mx100:20,l100:40,l125:45,")

# ---- удобрение: над каждой грядкой зелёный вихрь и свой звук. Заодно звук готового дома: он был назван именем, которого нет ----
d.rep("  gather:()=>{noise(", "  grow:()=>{[392,494,587,784,988].forEach((f,i)=>{tone(f,'triangle',.012,.34,.1,f*1.06,i*.08);noise('bandpass',2100+i*260,1.4,.004,.1,.1,null,i*.08+.02)})},\n  gather:()=>{noise(")
d.rep("views.home={sc,cam,ui:'#ui-home',", "function fert(L){P.h.userData.cs=.32;for(const i of L){const x=BEDP[i][0],z=BEDP[i][1];burst(sc,new V3(x,.5,z),0x8affa0,18,1.5,3.6,.13,1.1,-1);burst(sc,new V3(x,.9,z),0xffe88a,9,1.1,2.6,.1,.9,-1)}}\n views.home={sc,cam,ui:'#ui-home',fert,")
d.rep("raiseHs(.62,()=>{sfx('level');", "raiseHs(.62,()=>{sfx('lvl');")

# ---- мастер с двумя профессиями (Ниара) показывал один и тот же разговор дважды, лавка открывалась со второго раза ----
d.rep("for(const k in PROFS){const sh=PROFS[k].tr,orig=SHOPS[sh];SHOPS[sh]=()=>profTalk(sh,orig)}", "for(const sh of new Set(Object.values(PROFS).map(p=>p.tr))){const orig=SHOPS[sh];SHOPS[sh]=()=>profTalk(sh,orig)}")

# ---- вид окна крафта ----
d.rep("</style>", rd('craft55.css') + "\n</style>")
d.save(sys.argv[2])
