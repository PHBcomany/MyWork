# p_town.py <вход> <выход> : оплот «Склеп некромантов» в столице: здание, погост, зал, наставник, карта, тренировка
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d = Doc(sys.argv[1], 'town')
H = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(H, 'ntown56.js'), encoding='utf-8').read()
part = lambda k: re.split(r'^//@\w+\n', src.split('//@' + k + '\n')[1], flags=re.M)[0].rstrip('\n')
# ---- таблица оплотов ----
d.rep("hi:'Чары плетутся пальцами, а держатся волей. Продолжим.'}};",
  "hi:'Чары плетутся пальцами, а держатся волей. Продолжим.'},\n"
  "  necro:{n:'Склеп некромантов',x:-72,z:-47,rot:0,w:16,d:13,h:7,wall:0x7f8a8c,stn:0x8b979e,roof:0x1f5050,stone:1,sign:'skull',ban:0x1c6a5e,t:'Хранитель праха Мортен',q:'kill',line:'Каждая павшая тварь пополняет наше войско. Отправь к нам новых рекрутов.',hi:'Смерть не конец, а новая служба. Продолжим урок.'}};")
# ---- снаружи ----
d.rep("H-.55,D/2+.5))}};\n // ---- дома: каменный низ", "H-.55,D/2+.5))},\n" + part('ext') + "};\n // ---- дома: каменный низ")
SK = '["............","...wwwwww...","..wwwwwwww..",".wwwwwwwwww.",".wwwwwwwwww.",".wggwwwwggw.",".wggwwwwggw.",".wwwwkkwwww.","..wwwwwwww..","...wkwwkw...","...wkwwkw...","............"]'
d.rep(" for(const k in EMB)if(!MIP[k])MIP[k]=[EMB[k][0],", " EMB.skull=[" + SK + ",{w:0xece4cf,g:0x1c6a5e,k:0x2a2a30}];\n for(const k in EMB)if(!MIP[k])MIP[k]=[EMB[k][0],")
# ---- огни душ ----
d.rep("for(const q of smokes)if(q[3]==='fire')G.push([q[0],q[1],q[2],7,0xffae50,1]);", "for(const q of smokes)if(q[3]==='fire')G.push([q[0],q[1],q[2],7,0xffae50,1]);else if(q[3]==='soul'||q[3]==='wisp')G.push([q[0],q[1],q[2],q[3]==='soul'?6.2:4.6,0x46e09a,.85]);")
d.rep("if(Math.random()<dt*(s2[3]==='fire'?6:2.5))burst(sc,new V3(s2[0]+rnd(-.2,.2),s2[1],s2[2]+rnd(-.2,.2)),s2[3]==='fire'?0xffa040:0x8a8a90,1,.2,1.6,s2[3]==='fire'?.08:.18,1.2,-.4)",
  "const sf=s2[3]==='fire',sg=s2[3]==='soul';if(s2[3]==='wisp')continue;if(Math.random()<dt*(sf||sg?6:2.5))burst(sc,new V3(s2[0]+rnd(-.2,.2),s2[1],s2[2]+rnd(-.2,.2)),sf?0xffa040:sg?0x62f0b8:0x8a8a90,1,.2,1.6,sf||sg?.08:.18,1.2,-.4)")
d.rep("for(const b of bob){b[0].rotation.y+=dt;", "for(const b of bob){if(!b[2])b[0].rotation.y+=dt;")
# огни у входа (паладины, некроманты) переезжают вместе с домом: раньше они горели у площади, в координатах дома
d.rep("for(const m of e.children.slice())(m.position.y>YC+.2?hx:g).add(m)}", "for(const s of smokes)if(s[4]===e)s[4]=g;for(const m of e.children.slice())(m.position.y>YC+.2?hx:g).add(m)}")
# пока задание оплота не выполнено, разговор с наставником открывает оплот с тренировкой, а не одно только «Как успехи?»
d.rep("if(n.q&&n.shop!=='hearth'&&S.quests.find(q=>q.src===n.qid)){npcQuest(n);return}", "if(n.q&&n.shop!=='hearth'&&S.quests.find(q=>q.src===n.qid&&(!n.cls||qReady(q)))){npcQuest(n);return}")
# ---- зал ----
d.rep("  map({b}){b(0,0,0,.42,.015,.3,0xecd9a8);", part('ware') + "\n  map({b}){b(0,0,0,.42,.015,.3,0xecd9a8);")
d.rep("cls_bard:['lute','drum','scroll','orb','lute']},", "cls_bard:['lute','drum','scroll','orb','lute'],cls_necro:['skull','urn','books','skull','candle','bones']},")
d.rep("cls_bard:['music','candel']};", "cls_bard:['music','candel'],cls_necro:['guard','skulls']};")
d.rep(" const WBIG={\n", " const WBIG={\n" + part('wbig') + "\n")
d.rep(" const WFUR={\n", " const WFUR={\n" + part('wfur') + "\n")
d.rep("cls_bard:['stage','sofa','books','relics']},", "cls_bard:['stage','sofa','books','relics'],cls_necro:['tomb','books','casket','lab']},")
d.rep("cls_rogue:0x4a2a5a,cls_bard:0x2a8a8a};", "cls_rogue:0x4a2a5a,cls_bard:0x2a8a8a,cls_necro:0x1f5a52};")
d.rep("stage:[1.2,1.4],", "stage:[1.2,1.4],tomb:[1.5,1.15],casket:[1.2,1.1],")
# ---- парк: цветы и деревья уступают место склепу, охотник стоит у дорожки ----
d.rep("[-80,-48,2],[-68,-50,1.8],[-72.5,-40,1.7],[-60,-42,1.6]", "[-58.5,-36.5,1.5],[-71,-57.6,1.5],[-82.6,-57,1.3],[-57.6,-42.5,1.5]")
d.rep("||Math.abs(z+70)<2.4||blocked(x,z))", "||Math.abs(z+70)<2.4||x<-60.4&&z>-55.5||Math.hypot(x+58,z+47.5)<4.6||blocked(x,z))")
d.rep("{id:'hunter',n:'Охотник Ярен',q:'kill',p:[-60,-48]", "{id:'hunter',n:'Охотник Ярен',q:'kill',p:[-58,-47.5]")
d.save(sys.argv[2])
