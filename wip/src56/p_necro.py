# p_necro.py <вход> <выход> : девятый класс, Некромант. Запись класса, таблицы, модель, приёмы, звуки, умения, таланты
import sys, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib import Doc

d = Doc(sys.argv[1], 'necro')
rd = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()


# добавить пару «necro:…» в таблицу, которая кончается на этот кусок. a: конец таблицы, где стоит последняя запись; знак ¦ отмечает место вставки
def add(a, v, n=1):
    i = a.index('¦')
    d.rep(a.replace('¦', ''), a[:i] + v + a[i + 1:], n)


# ---------- значок и запись класса ----------
SK = 'M12 2.5c5 0 8.5 3.4 8.5 8 0 3-1.4 5-3.5 6.3V21H7v-4.2C4.9 15.5 3.5 13.5 3.5 10.5c0-4.6 3.5-8 8.5-8zM8.6 9.3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2zm6.8 0a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2z'
SCY = 'M4 2.5c8.6-1.5 15.5 2.6 17 10.5-3.9-4.900-8.6-6.6-13.4-6.1l-.4 1.1L17 21.2l-1.700 1.3L5.3 8.7 3.5 5.5z'.replace('00-', '-').replace('00 ', ' ')
d.rep("cube:'M12 1l10 5.5", "skull:'%s',scythe:'%s',cube:'M12 1l10 5.5" % (SK, SCY))
d.rep("thorns:'burst'},BI=", "thorns:'burst',raise:'skull',curse:'skull'},BI=")
d.rep("const STN=['Здоровье'", """CL.push({id:'necro',n:'Некромант',role:'Призыв, урон издалека',ba:'ranged',col:0x2f8f7a,trim:0xd8d0b8,cape:0x1f2f33,w:'Коса',a:'Саван',wn:'Коса Последнего Вздоха',an:'Саван Тихих Склепов',ic:'skull',hair:0xd8dce4,pants:0x2a2a34,boot:0x221f28,
 d:'Повелевает душами и костями: поднимает скелетов, которые сражаются за него, метит врагов смертью и косит тех, кто подошёл слишком близко.',st:[5,2,9,4,5],
 sk:[['Костяное копьё','Летит насквозь и ранит всех врагов на пути',2,'bolt',1.6],['Поднять скелета','Скелет 20 с сражается за вас, сразу до трёх',6,'raise',1],['Метка смерти','8 с враги в точке прицела получают на 20% больше урона и бьют на 15% слабее. Погибшие встают скелетами',9,'curse',1],['Жатва душ','Взмах косой вокруг. Каждый задетый враг лечит вас',9,'nova',1.8],['Армия мёртвых','Встают четыре скелета, и 10 с все скелеты бьют вдвое чаще',24,'raise',3]],
 ps:[['Сила смерти','+15% к урону','atk',1.15],['Костяная защита','−15% входящего урона','def',.85]]});
const STN=['Здоровье'""")

# ---------- таблицы ----------
add("druid:[7,3,3],bard:[5,1,4]¦}[cls]", ",necro:[6,1,5]")
d.rep("  cir(x,R0*.3,2.5);x.beginPath();x.arc(c,c,R0*.1,0,7);x.fill()});",
      "  if(k===5)for(let a=0;a<n;a++){const t=(a+.5)/n*PI*2-PI/2,X=c+Math.cos(t)*R0*.62,Y=c+Math.sin(t)*R0*.62;x.lineWidth=2;x.beginPath();x.arc(X,Y-1.5,6.6,.75,PI-.75,true);x.lineTo(X-3.4,Y+8);x.lineTo(X+3.4,Y+8);x.closePath();x.stroke();x.fillRect(X-4,Y-3,3,3);x.fillRect(X+1,Y-3,3,3)}\n"
      "  cir(x,R0*.3,2.5);x.beginPath();x.arc(c,c,R0*.1,0,7);x.fill()});")
add("druid:330,bard:520¦}[c]||640", ",necro:290")
add("druid:['Ветвь','Тотем'],¦bard:", "necro:['Черепной жезл','Костяной посох'],")
add("druid:[{},{sp:.75,dm:.78},{sp:1.3,dm:1.45,big:1}],¦bard:", "necro:[{},{sp:.75,dm:.78},{sp:1.3,dm:1.45,big:1}],")
add("druid:[['st1','dr2','dr3']],¦", "necro:[['nc1','nc2','nc3']],")
add("const TQST={mage:1,priest:1,druid:1¦};", ",necro:1")
add("rogue:'leather',druid:'leather'¦};", ",necro:'cloth'")
add("druid:['Идол','hp']¦};", ",necro:['Гримуар','crit']")
add("bard:['charm','flameorb','stormorb']¦},OPIX={", ",necro:['scythe','skullwand','bonestaff']")
add("rogue:'dirk',druid:'idol'¦};", ",necro:'grimoire'")
add("rogue:'r',druid:'u'¦};", ",necro:'n'")
add("druid:[[0x6e7e38,0x3c471b],[0x7e5e3a,0x48331d],[0x427056,0x233e2f]]¦};", ",necro:[[0x35585a,0x1c3036],[0x4e4560,0x2a2434],[0x5c684e,0x31392b]]")
add("druid:'друида'¦};", ",necro:'некроманта'")
add("druid:[0x5a3a20,'long',1]¦};", ",necro:[0xf4f1ec,'long',0]")
add("druid:0x2aa070¦};", ",necro:0x2fd8a0")
add("druid:[0x8a5a2e,'twin']¦};", ",necro:[0xf4f1ec,'hime']")
add("druid:'Друидесса'¦};", ",necro:'Некромантка'")
add("druid:[0x8a9a52,0x5a4a34,0x4a3a28]¦};", ",necro:[0x54686a,0x33323e,0x2a2630]")
add("[2.4,-3,-3,0,0,.42]]]¦};", ",\n necro:[[[2.4,-1,-2,0,-PI/2,.42,'ZYX'],[-6.6,0,0,PI+.25,0,.16],[2.4,-1,-2,0,0,.42]]]")
add("druid:0x8af05a¦};", ",necro:0x5cf5b8")
d.rep("m.rotation.set(q[3],q[4],q[5])};\nfunction sheathe", "m.rotation.set(q[3],q[4],q[5],q[6]||'XYZ')};\nfunction sheathe")
d.rep("if(u.quiv)hSlg(u,u.quiv,HQUI)", "if(u.quiv)hSlg(u,u.quiv,u.qq||HQUI)")
d.rep("const g=H3TR[L.a]||H3TR.plate;", "const g=L.c==='necro'?0xdcd3ba:H3TR[L.a]||H3TR.plate;")
d.rep("HZA.leather.cuts={bard:10,druid:99};HZA.cloth.cuts={priest:-1};", "HZA.leather.cuts={bard:10,druid:99};HZA.cloth.cuts={priest:-1};\n" + rd('nmodel56.js'))
add("bard:0,rogue:0,druid:2¦},HKH", ",necro:0")
add("bard:1,druid:1¦};", ",necro:1")
add("rogue:{g:'f',h:'bob',b:0,hc:0x2a2230}¦};", ",necro:{h:'long',b:1,hc:0xf4f1ec}")
add("['Выстрел','Быстрый выстрел','Выстрел с колена']¦};", ",necro:['Взмах','Косой взмах','Большая жатва']")
add("druid:0x7ad04a,hunter:0x7aff6a¦};", ",necro:0x5cf5b8")
add("druid:['#b8ff7a','#2a5a1a']¦};", ",necro:['#8affd0','#123c3c']")
add("druid:0x7ad04a¦}[C.id]", ",necro:0x5cf5b8")
add("rogue:.92,druid:1.5¦};", ",necro:1.05")
add("druid:.96,bard:.95¦};", ",necro:.8")
add("cls_bard:'note',¦castle:'crown'", "cls_necro:'skull',")
d.rep('wolf:[["s', 'skull:[["...wwwwww...","..wwwwwwww..",".wwwwwwwwww.",".wwwwwwwwww.",".wwkkwwkkww.",".wkggwwggkw.",".wwkkwwkkww.","..wwwkkwww..","...wwwwww...","...wkwwkw...","...wkwwkw...","............"],{w:0xe8dfc8,k:0x2a2230,g:0x5cf5b8}],\nwolf:[["s')

# ---------- значки снаряжения ----------
d.rep("const WPIXK={", rd('nicons56.js') + "const WPIXK={")

# ---------- приёмы, позы, посох в руке ----------
d.rep(" // бафер: голые руки, на третий раз разворот с обеими ладонями\n", rd('ntech56.js') + " // бафер: голые руки, на третий раз разворот с обеими ладонями\n")
d.rep("\n };\n for(const k in Q){const q=TQ[k]=Q[k];q.id=k;q.skill=1;", ",\n" + rd('nposes56.js') + " };\n for(const k in Q){const q=TQ[k]=Q[k];q.id=k;q.skill=1;")
add("druid:[['kPlant',.66,.21],['kWhip',.54,.18],['kTree',.95,.4],['kThorn',.62,.22],['kWrath',1.05,.46]]¦};", ",\n necro:[['kBone',.44,.17],['kRaise',.8,.32],['kMark',.7,.26],['kReap',.76,.27],['kArmy',1.1,.5]]")
d.rep("(u.cls==='mage'||u.cls==='priest'||u.cls==='druid')){let T=.05+.1*r;", "TQST[u.cls]){let T=.05+.1*r;")
d.rep("u.W.rotation.x=u._st-(lean+aR+u.jk[3])}", """u.W.rotation.x=u._st-(lean+aR+u.jk[3]);
  // коса поворачивает лезвие туда, куда идёт взмах
  if(u.wy0!=null){let y=u.wy0;const q=tqw&&u.tq&&!u.wk&&u.tq.q.wy;if(q){const p=Math.min(1,u.tq.t/u.tq.d);let v=q[0][1];for(let i=1;i<q.length;i++){if(p<=q[i][0]){v=lerp(q[i-1][1],q[i][1],ease((p-q[i-1][0])/(q[i][0]-q[i-1][0])));break}v=q[i][1]}y=v}u.W.rotation.y=lerp(u.W.rotation.y,y,Math.min(1,dt*(q?40:16)))}}""")
d.rep("   else if(cl==='druid'){const w=Math.sin(k*PI*2);", "   else if(cl==='druid'||cl==='necro'){const w=Math.sin(k*PI*2);")

d.save(sys.argv[2])
