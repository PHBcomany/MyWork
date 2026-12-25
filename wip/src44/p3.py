# v44, часть 3: в городе все одеты по своему делу
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
i=s.index('// ===== Горожане в стиле героев: модели классов, перекрашенные под жителей =====');j=s.index('// ===== Мини-карта дома и подземелья',i);s=s[:i]+s[j:]
i=s.index(" const BASES=['rogue','bard'");j=s.index("\n",i)+1;s=s[:i]+s[j:]
rep("const addN=(base,hue,o,p,face,role)=>{const m=npcModel(base,hue,o);m.position","const addN=(m,p,face,role)=>{m.position")
rep("const n=addN(pick(BASES),rnd(0,1),{sat:rnd(.4,.9),lum:rnd(.8,1.15),skin:rnd(.75,1.1),hat:pick([null,null,'straw','cap']),hc:pick([0x5a4a3a,0x3a5a6a,0x7a3a3a]),tool:pick([null,null,'basket','lantern','book'])},new V3(NODES[ni][0],0,NODES[ni][1]),0,'walk');n.ni=ni;n.name=pick(NMS);","const nm=NMS[i%NMS.length],n=addN(folk(nm),new V3(NODES[ni][0],0,NODES[ni][1]),0,'walk');n.ni=ni;n.name=nm;")
i=s.index(" const GUARD={hat:'helm'");j=s.index("\n",i)+1;s=s[:i]+s[j:]
rep("addN('paladin',0,GUARD,new V3(x,0,z),f,'guard')","addN(folk('guard'),new V3(x,0,z),f,'guard')")
rep("addN('paladin',0,RGUARD,new V3(","addN(folk('rguard'),new V3(")
rep("addN('warrior',0,GUARD,new V3(","addN(folk('guard'),new V3(")
def table(a,names):
    global s
    i=s.index(' const '+a+'={');j=s.index('};',i)+3
    s=s[:i]+' const '+a+'={'+','.join(k+":'"+v+"'" for k,v in names.items())+'};\n'+s[j:]
table('SHOPK',dict(auction='Аукционист Леопольд',bank='Казначей Эрих',tavern='Трактирщик Бруно',goods='Лавочница Ута',flowers='Цветочница Лея',grocer='Бакалейщик Петр',alch='Алхимик Зоран',ench='Чародейка Ниара',healer='Целительница Алина',barracks='Капитан стражи Ольгерд',armor='Бронник Гарт',weapon='Оружейница Рада',forge='Кузнец Дургал',guild='Мастер гильдии Корвин'))
rep("const n=addN(k[1],k[2],k[3],p,d.face,'shop');n.name=k[0];","const n=addN(folk(d.id==='barracks'?'captain':d.id),p,d.face,'shop');n.name=k;")
table('STK',dict(fruit='Торговка Агата',seeds='Садовник Мирон',buyer='Скупщик Рольф',reag='Травник Ильдар',butcher='Мясник Горан',ore='Рудокоп Фрол'))
rep("const n=addN(k[1],k[2],k[3]||{},p,d.face,'shop');n.name=k[0];","const n=addN(folk(d.id),p,d.face,'shop');n.name=k;")
rep("const n=addN(id,0,{armed:1},p,d.face,'shop');","const n=addN(mentor(id),p,d.face,'shop');")
rep(";try{weapon(CL.find(x=>x.id===id),n.m.userData,PACKS[id][1])}catch(e){}}","}")
for a in[",b:'hunter',h:.05,p:",",b:'druid',h:0,o:{tool:'basket'},p:",",b:'warrior',h:.1,o:{hat:'cap',hc:0xd8a030,tool:'hammer'},p:",",b:'bard',h:.05,o:{hat:'chef'},p:",",b:'mage',h:.1,o:{tool:'book'},p:"]:rep(a,",p:")
rep("const n=addN(g2.b,g2.h,g2.o||{},new V3(g2.p[0],0,g2.p[1]),0,'quest');","const n=addN(g2.id==='hunter'?mentor('hunter',{h:'short',b:1,hc:0x3a2416}):folk(g2.id),new V3(g2.p[0],0,g2.p[1]),0,'quest');")
rep("const king=addN('paladin',0,{hat:'crown',tool:'scepter',liv:'king'},new V3(","const king=addN(folk('king'),new V3(")
rep("const n=addN('priest',0,{robe:0xc64a2a},new V3(","const n=addN(folk('hearth'),new V3(")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p3 ok',len(s.encode()))
