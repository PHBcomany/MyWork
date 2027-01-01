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


# куски файла между строками «//@имя»
def sec(n):
    o = {}; k = None
    for l in rd(n).split('\n'):
        if l.startswith('//@'): k = l[3:].strip(); o[k] = []
        elif k: o[k].append(l)
    return {a: '\n'.join(b).strip('\n') + '\n' for a, b in o.items()}


# ---------- значок и запись класса ----------
SK = 'M12 2.5c5 0 8.5 3.4 8.5 8 0 3-1.4 5-3.5 6.3V21H7v-4.2C4.9 15.5 3.5 13.5 3.5 10.5c0-4.6 3.5-8 8.5-8zM8.6 9.3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2zm6.8 0a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2z'
SCY = 'M4 2.5c8.6-1.5 15.5 2.6 17 10.5-3.9-4.900-8.6-6.6-13.4-6.1l-.4 1.1L17 21.2l-1.700 1.3L5.3 8.7 3.5 5.5z'.replace('00-', '-').replace('00 ', ' ')
d.rep("cube:'M12 1l10 5.5", "skull:'%s',scythe:'%s',cube:'M12 1l10 5.5" % (SK, SCY))
d.rep("thorns:'burst'},BI=", "thorns:'burst',raise:'skull',curse:'skull'},BI=")
d.rep("const STN=['Здоровье'", """CL.push({id:'necro',n:'Некромант',role:'Призыв, урон издалека',ba:'ranged',col:0x2f8f7a,trim:0xd8d0b8,cape:0x1f2f33,w:'Коса',a:'Саван',wn:'Коса Последнего Вздоха',an:'Саван Тихих Склепов',ic:'skull',hair:0xd8dce4,pants:0x2a2a34,boot:0x221f28,
 d:'Повелевает душами и костями: поднимает скелетов, которые сражаются за него, метит врагов смертью и косит тех, кто подошёл слишком близко.',st:[5,2,9,4,5],
 sk:[['Костяное копьё','Летит насквозь и ранит всех врагов на пути',2,'bolt',1.6],['Поднять скелета','Скелет 20 с сражается за вас, сразу до трёх. Если все на ногах, старший встаёт заново и 6 с бьёт вдвое чаще',6,'raise',1],['Метка смерти','8 с враги в точке прицела получают на 20% больше урона и бьют на 15% слабее. Погибшие встают скелетами',9,'curse',1],['Жатва душ','Взмах косой вокруг. Каждый задетый враг лечит вас',9,'nova',1.8],['Армия мёртвых','Встают четыре скелета, и 10 с все скелеты бьют вдвое чаще',24,'raise',3]],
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
d.rep("HZA.leather.cuts={bard:10,druid:99};HZA.cloth.cuts={priest:-1};", "HZA.leather.cuts={bard:10,druid:99};HZA.cloth.cuts={priest:-1};\n" + rd('nmodel56.js') + sec('nmin56.js')['model'])
add("bard:0,rogue:0,druid:2¦},HKH", ",necro:0")
add("bard:1,druid:1¦};", ",necro:1")
add("rogue:{g:'f',h:'bob',b:0,hc:0x2a2230}¦};", ",necro:{h:'long',b:1,hc:0xf4f1ec}")
add("['Выстрел','Быстрый выстрел','Выстрел с колена']¦};", ",necro:['Взмах','Косой взмах','Большая жатва']")
add("druid:0x7ad04a,hunter:0x7aff6a¦};", ",necro:0x5cf5b8")
add("druid:['#b8ff7a','#2a5a1a']¦};", ",necro:['#8affd0','#123c3c']")
add("druid:0x7ad04a¦}[C.id]", ",necro:0x5cf5b8")
add("rogue:.92,druid:1.5¦};", ",necro:1.3")
add("druid:.96,bard:.95¦};", ",necro:.84")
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


# ---------- звуки ----------
FX = sec('nfx56.js'); MI = sec('nmin56.js')
add("chord(h,[196,294,392],.03,.9,.08,'triangle')}]¦};", FX['snd'].rstrip('\n'))
add("paladin:[.95,1,1,1.4,1]¦};", ",necro:[1.1,1.1,1.2,1.1,.85]")
add("  ¦petdie:()=>{", "bones:()=>{for(let i=0;i<9;i++)noise('bandpass',rnd(1300,2600),5,.001,.05,rnd(.75,1.25),null,i*.034*rnd(.6,1.4));tone(180,'triangle',.002,.12,.26,90)},\n  ")

# ---------- эффекты и снаряды ----------
add("rogue:[0x9a4aff,0xff4a8a,0xd0a0ff]¦};", ",necro:[0x5cf5b8,0x2f8f7a,0xd8ffee]")
add("rogue:'dagger'¦}[id]||'orb')", ",necro:'bone'")
add("hunter:'arrow',druid:'thorn'¦};", ",necro:'reap'")
add("druid:['root0','root1','vine','thorn']¦};", ",necro:['nbone','nhand','nskull','nsoul']")
add("root1:[()=>rootGeo(3),()=>VMS,28,1]¦};", FX['prd'].rstrip('\n'))
add("const IMC={¦thorn:", "bone:[0x5cf5b8,0xe8dfc8,0xffffff],reap:[0x2fd8a0,0x8affd0,0xffffff],")
add("burst(lvl,p,0xffe08a,10,3,4,.15,.6,12)}¦else burst(lvl,p,cs[0],6,2.4,2.8,.09,.5)}", FX['imp'].strip())
add(" ¦if(kind==='thorn'){ori=1;", FX['proj'].strip() + "\n ")
add("pick([0x7ad04a,0x9aff6a]),1,.3,.3,.07,.4,.5)}¦else if(Math.random()<.6)burst(lvl,pp,s.col", FX['fly'].strip())
d.rep("const fxColOf=c=>c.id==='paladin'||c.id==='priest'?0xffd870:c.col", "const fxColOf=c=>c.id==='paladin'||c.id==='priest'?0xffd870:c.id==='necro'?0x5cf5b8:c.col")
add("¦ function leafSwirl(A){", FX['fn'])
add("lightHit(0x7ad04a,1.9,.45);shake=Math.max(shake,A===P?.6:.25)})}]¦};", FX['skf'].rstrip('\n'))

# ---------- умения ----------
d.rep("if(t==='root'&&!big||t==='thorns'||met){c1=aimPt(9.5,4.5);", "if(t==='root'&&!big||t==='thorns'||t==='curse'||met){c1=aimPt(t==='curse'?11:9.5,4.5);")
d.rep("  else if(!['heal','buff','debuff','tree','root'].includes(t)){ai=aim(", "  else if(t==='raise'){if(!big)c1=nkSpot(P.pos,P.face,1.7)}\n  else if(!['heal','buff','debuff','tree','root'].includes(t)){ai=aim(")
d.rep("else if(t==='thorns'&&Z>1)a.push(9,Z);CO.push(...a)}", "else if(t==='thorns'&&Z>1)a.push(9,Z);else if(id==='necro'&&Z>1)a.push(r2(Z));CO.push(...a)}")
d.rep("const go=k=>{if(met)hitRound(c1,4*Z,dmg*k);else hitRound(P.pos,(big?4.5:3.4)*Z,dmg*k);sk(big?.6:.3)};", "const go=k=>{const n=met?hitRound(c1,4*Z,dmg*k):hitRound(P.pos,(big?4.5:3.4)*Z,dmg*k);sk(big?.6:.3);return n};")
d.rep("   at(()=>{go(1);\n    if((q=tal('hl2'))&&i===2)", "   at(()=>{const hn=go(1);if(id==='necro')AN?anReap(AN.ME,hn):reapHeal(hn);\n    if((q=tal('hl2'))&&i===2)")
d.rep("const K=boltK(id,i),V=K==='ice'?20:", "const K=boltK(id,i),V=K==='bone'?22:K==='ice'?20:")
d.rep("o={pc:tal('pc'+i)||rt?1:0,", "o={pc:tal('pc'+i)||rt||K==='bone'?1:0,")
d.rep("  if(t==='thorns')at(()=>addThorns(c1,dmg,0,Z,Z>1?9:6));\n", "  if(t==='thorns')at(()=>addThorns(c1,dmg,0,Z,Z>1?9:6));\n  if(t==='raise'&&!AN)at(()=>big?nkArmy():nkRaise(c1,0));\n  if(t==='curse'&&!AN)at(()=>markIn(c1,3.2*Z,8));\n")
d.rep("A.face=f;skFx(A,i,c0);{const v=farV(A);", "A.face=f;const NZ=A.C.id==='necro'?num(e1||1,1,1.7):1;SKZ=NZ;skFx(A,i,c0);SKZ=1;{const v=farV(A);")
d.rep("shoot(null,0,fxColOf(A.C),.26,K==='ice'?20:", "shoot(null,0,fxColOf(A.C),.26,K==='bone'?22:K==='ice'?20:")
d.rep("  if(t==='debuff')later(h,()=>debuffOn(A,s[4]));\n", "  if(t==='debuff')later(h,()=>debuffOn(A,s[4]));\n  if(t==='curse')later(h,()=>markSee(markAt(c0,3.2*NZ),8));\n")
# знак метки рисует одна общая пачка
# ---------- скелеты: код, цели врагов, урон по ним, друзья ----------
add("¦ views.dungeon={coop,", MI['core'])
d.rep("const TP=petT(e,H)||H.pos,", "const TP=nkFor(e,H,petT(e,H))||H.pos,")
d.rep("const pd=pathDir(e,onPet?CP:H);", "const pd=pathDir(e,e.nk||(e.onPet===1?CP:null)||H);")
d.rep("e.chg=0;if(e.onPet===1)hurtCP(e.dmg*1.5);else if(e.onPet===2)", "e.chg=0;if(e.nk&&e.onPet===1)nkHurt(e.nk,e.dmg*1.5);else if(e.nk)CO.push('a',e.id,e.ptH.peer,4+e.nk.k);else if(e.onPet===1)hurtCP(e.dmg*1.5);else if(e.onPet===2)")
d.rep("eshot(e.pos.x,1.1,e.pos.z,(e.onPet===1&&CP?", "eshot(e.pos.x,1.1,e.pos.z,(e.nk?e.nk.p:e.onPet===1&&CP?")
d.rep("  if(e.onPet===1&&CP&&!D.aoe){", "  if(e.nk&&!D.aoe){const m=e.nk;if(e.onPet!==1)CO.push('a',e.id,e.ptH.peer,4+m.k);else if(e.pos.distanceTo(m.p)<D.rng+.8)nkHurt(m,e.dmg);return}\n  if(e.onPet===1&&CP&&!D.aoe){")
d.rep("else if(a[3]===CO.me){if(a[4]>1){", "else if(a[3]===CO.me){if(a[4]>=4){const m=NK.find(q=>q.k===a[4]-4);if(m&&f.pos.distanceTo(m.p)<f.D.rng+1.6)nkHurt(m,f.dmg)}else if(a[4]>1){")
d.rep("if(CP&&e.pos.distanceTo(CP.p)<D.aoe)hurtCP(e.dmg*.8);", "if(CP&&e.pos.distanceTo(CP.p)<D.aoe)hurtCP(e.dmg*.8);nkArea(e.pos.x,e.pos.z,D.aoe,e.dmg*.8);")
d.rep("hurtCP(d*(CP.D.fly?.5:1))};", "hurtCP(d*(CP.D.fly?.5:1));if(NK.length)nkArea(x,z,r,d)};")
d.rep("<z.r&&(z.pk=(z.pk||0)-dt)<=0){z.pk=.6;hurtCP(z.dmg*.7)}", "<z.r&&(z.pk=(z.pk||0)-dt)<=0){z.pk=.6;hurtCP(z.dmg*.7)}if(NK.length&&(z.nk=(z.nk||0)-dt)<=0){z.nk=.6;nkArea(z.p.x,z.p.z,z.r,z.dmg*.6)}")
d.rep("<PI*.31)hurtCP((20+F)*BR)}", "<PI*.31)hurtCP((20+F)*BR)}for(const m of NK.slice()){const x=m.p.x-b.pos.x,z=m.p.z-b.pos.z;if(Math.hypot(x,z)<5.4&&Math.abs(((Math.atan2(x,z)-b.sw.a+PI*5)%(PI*2))-PI)<PI*.31)nkHurt(m,(20+F)*BR)}")
d.rep("<.6){hurtCP(s.dmg);done=true}", "<.6){hurtCP(s.dmg);done=true}if(!done&&NK.length){const m=NK.find(q=>q.hp>0&&!(q.up>0)&&Math.hypot(s.m.position.x-q.p.x,s.m.position.z-q.p.z)<.6);if(m){nkHurt(m,s.dmg);done=true}}")
d.rep("updCP(dt);cubTick(dt);", "updCP(dt);nkTick(dt);cubTick(dt);")
d.rep("if(CP&&CP.p)BL.put(CP.p.x,GH(CP.p.x,CP.p.z),CP.p.z,1.2);", "if(CP&&CP.p)BL.put(CP.p.x,GH(CP.p.x,CP.p.z),CP.p.z,1.2);for(const m of NK)if(!(m.up>.5))BL.put(m.p.x,GH(m.p.x,m.p.z),m.p.z,m.big?1.9:1.15);for(const m of NKM)BL.put(m.p.x,GH(m.p.x,m.p.z),m.p.z,m.big?1.9:1.15);")
d.rep("CP=null;trees=[];thz=[];P.bf={};talReset();", "CP=null;trees=[];thz=[];NK.length=0;NKM.clear();nkR=0;MKP=null;P.lh=null;P.bf={};talReset();")
d.rep("function onHit(e,d,crit){if(ANON||e.D&&e.D.tot)return;", "function onHit(e,d,crit){if(ANON||e.D&&e.D.tot)return;P.lh=e;")
d.rep("function onKill(e){if(ANON||P.dead)return;", "function onKill(e){if(ANON||P.dead)return;markDie(e);")
d.rep("if(HK==='s'&&SKI===0&&e.hp/e.max<.334)m+=tal('fin0')/100;", "if(HK==='s'&&SKI===0&&e.hp/e.max<.334)m+=tal('fin0')/100;const mx=(e.mkT||0)>TT?tal('mkx'):0;if(mx)if(e===boss)m*=1.1;else if(e.hp/e.max<mx/100){m*=Math.max(60,e.hp*5/Math.max(1,baseD()));floater(e.pos.clone().add(new V3(0,1,0)),'Приговор!','crit')}")
d.rep("function defT(e){if(ANON)return 1;let m=1,q=tal('pack');", "function defT(e){if(ANON)return 1;let m=1,q=tal('skdr');if(q&&NK.length){let n=0;for(const k of NK)if(k.p.distanceTo(P.pos)<8)n++;m*=1-Math.min(6,n)*q/100}q=tal('pack');")
d.rep("  q=tal('angel');if(q){life(q);", "  q=tal('lbr');if(q&&NK.length){const m=NK.slice().sort((a,b)=>a.p.distanceTo(P.pos)-b.p.distanceTo(P.pos))[0];life(q);floater(P.pos,'Последний вздох!','crit');soulsFx([{pos:m.p.clone()}],P);nkDie(m);return true}\n  q=tal('angel');if(q){life(q);")
d.rep("DTC={fire:[0xff8a3a,'Горит'],", "DTC={soul:[0x5cf5b8,'Чёрная порча'],fire:[0xff8a3a,'Горит'],")
add("bard:'rot',druid:'choke'¦};", ",necro:'soul'")
d.rep("function fdGot(p,a){const k=num(a[2],0,7)|0,", "function fdGot(p,a){const k=num(a[2],0,9)|0,")
d.rep("else if(k===6)trailFx(q);else fruitFx(q)}", "else if(k===6)trailFx(q);else if(k===8)nkBoom(q);else if(k===9)markSee(markAt(q,r),t);else fruitFx(q)}")
add("const BFD={¦atk:", "nk:['Скелеты','skull','#1f5f50',v=>v>0?'сражаются за вас вдвое быстрее':'сражаются за вас'],")
d.rep("if(P.hot)add('hot',P.hot.t);", "if(NK.length){let t=0;for(const m of NK)t=Math.max(t,m.life);add('nk',t,nkR>TT?1:0,NK.length)}if(P.hot)add('hot',P.hot.t);")
d.rep(".fl.crit span{color:#ffd23a;font-size:26px}", ".fl.crit span{color:#ffd23a;font-size:26px}.fl.nk span{color:#8ef0c8;font-size:15px}")

# ---------- сеть: скелеты в снимке героя ----------
d.rep("c.sp?2:c.lp?3:c.at>0?1:c.tg?4:0,S.cpet.c];", "c.sp?2:c.lp?3:c.at>0?1:c.tg?4:0,S.cpet.c];const nk=views.dungeon.nk();if(nk.length)o.mn=nk;")
d.rep("N1(r.cp[4],0,4)|0,N1(r.cp[5],0,4)|0]:null;", "N1(r.cp[4],0,4)|0,N1(r.cp[5],0,4)|0]:null;p.mn=Array.isArray(r.mn)?r.mn.slice(0,7).filter(Array.isArray).map(q=>[N1(q[0],0,7)|0,N1(q[1],-200,200),N1(q[2],-200,200),N1(q[3],-10,10),N1(q[4],0,15)|0,N1(q[5],1,100)|0]):null;")
d.rep(" views.dungeon={coop,", " views.dungeon={coop,nk:nkSnap,get NK(){return NK},")
d.rep("build(f||1);fxFirst()},update:upd};", "build(f||1);fxFirst();if(C.id==='necro')nkWarm()},update:upd};")

# ---------- таланты ----------
add("['Буйство','«Удар лозы» бьёт всех вокруг, а не только впереди',{wild:1},1]]]]¦};", rd('ntal56.js').rstrip('\n'))

# ---------- значки умений, список приёмов ----------
d.rep("function skIcon(cid,i,s){", rd('nskic56.js') + "function skIcon(cid,i,s){")
d.rep(" if(ty==='arc')sym=`", " if(cid==='necro')sym=necIc(i,W,G,lt,dk);\n else if(ty==='arc')sym=`")
d.rep("calm=s[3]==='heal'||s[3]==='tree'||", "calm=s[3]==='heal'||s[3]==='tree'||s[3]==='raise'||s[3]==='curse'||")

d.save(sys.argv[2])
