# p_chest.py <вход> <выход> : сундуки на этажах и мимики
import sys,os,re
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a));s=s.replace(a,b)
# модели: сразу после моделей разбиваемых предметов
j=open(D+'/chestprop.js',encoding='utf-8').read().rstrip('\n')
b0=open(D+'/brkprop.js',encoding='utf-8').read().rstrip('\n')
t=b0[-260:];assert s.count(t)==1,s.count(t);s=s.replace(t,t+'\n'+j)
# враг
rep("const MOB={ tot:{","const MOB={ mimic:{n:'Мимик',mim:1,hp:150,dmg:12,sp:3.1,rng:1.9,wind:.55,cd:1.15,h:2.1,armor:.15,agile:1,sight:14,col:0x8a5a3a,loot:['ess']},  tot:{")
rep("bat,spider,shroom,skel,imp,goblin,shaman,wraith,wolf,beetle,toad,yeti,hound,mummy,ghoul,shade,eye,treant,wasp,thorn,crysg,crawler,prism}))MAKE[k]=()=>mob(k,()=>f());","bat,spider,shroom,skel,imp,goblin,shaman,wraith,wolf,beetle,toad,yeti,hound,mummy,ghoul,shade,eye,treant,wasp,thorn,crysg,crawler,prism}))MAKE[k]=()=>mob(k,()=>f());\n MAKE.mimic=()=>{const bi=BIO.indexOf(B);return mob('mimic'+bi,()=>mimic(bi))};")
rep("(e.id>fbase?.25:1)/Math.min(64,24+3*F)","(e.id>fbase&&!e.D.mim?.25:1)/Math.min(64,24+3*F)")
# сам код
j=open(D+'/chest.js',encoding='utf-8').read().rstrip('\n')
rep(" const mob=(k,f)=>{if(GFXT!=='high')k+='~';",j+"\n const mob=(k,f)=>{if(GFXT!=='high')k+='~';")
# этаж
rep("function clear(){clearParts();clearPcs();brks=[];","function clear(){clearParts();clearPcs();brks=[];chs=[];")
rep("RS(14);placeBrk(L,edge,f);openWay(L.st[1]*N+L.st[0]);numBrk();ringSolid();","RS(14);placeChest(L,edge,f);RS(15);placeBrk(L,edge,f);openWay(L.st[1]*N+L.st[0]);numBrk();numChest();ringSolid();")
rep("for(const b of brks){H(b.x*50);H(b.z*50)}\n","for(const b of brks){H(b.x*50);H(b.z*50)}for(const c of chs){H(c.p.x*50);H(c.p.z*50);H(c.kd*2+c.mim)}\n")
rep("const it=I0[i];if(!it||it.off)continue;it.off=1;if(it.o)lvl.remove(it.o);","const it=I0[i];if(!it||it.off)continue;if(it.ch){chestDone(it);continue}it.off=1;if(it.o)lvl.remove(it.o);")
# открывание: время, искры замка, поза, подсказка
rep("if(P.gather){const g=P.gather;g.t+=dt*(g.it.rv?1:1+tal('gsp')/100);","if(P.gather&&P.gather.it.ch){const g=P.gather;g.t+=dt;g.chip-=dt;if(g.chip<=0){g.chip=.26;burst(lvl,g.it.p.clone().setY(GH(g.it.p.x,g.it.p.z)+.62),g.it.kd===2?0xffe9a0:0xffd890,3,1.1,2,.06,.45,3)}if(g.it.off)P.gather=null;else if(g.t>=g.d){P.gather=null;openChest(g.it)}}\n  else if(P.gather){const g=P.gather;g.t+=dt*(g.it.rv?1:1+tal('gsp')/100);")
rep("animHero(P.h,dt,mv,!!P.gather);dust(lvl,dt)","animHero(P.h,dt,mv,P.gather?P.gather.it.ch?2:1:0);dust(lvl,dt)")
rep("P.gather?`${P.gather.it.rv?'Поднимаю':'Собираю'}…","P.gather?`${P.gather.it.rv?'Поднимаю':P.gather.it.ch?'Открываю':'Собираю'}…")
rep(" if(gath){const k=Math.sin(u.t*4);lean=.5;aR=-1.3+k*.9;aL=-.7;hx=.35}"," if(gath===2){const k=Math.sin(u.t*3.4);lean=.52;aR=-1.02+k*.16;aL=-1.02-k*.16;hx=.3}else if(gath){const k=Math.sin(u.t*4);lean=.5;aR=-1.3+k*.9;aL=-.7;hx=.35}")
rep(" if(gath){kL=kR=.45;eR=-.7+Math.sin(u.t*4)*.4;eL=-.9}"," if(gath===2){kL=kR=.55;eR=-.5+Math.sin(u.t*3.4)*.22;eL=-.5-Math.sin(u.t*3.4)*.22}else if(gath){kL=kR=.45;eR=-.7+Math.sin(u.t*4)*.4;eL=-.9}")
rep("function nearest(list){if(P.step)return null;let b=null,bd=1e9;for(const it of list){if(it.off)continue;","function nearest(list){if(P.step)return null;let b=null,bd=1e9;for(const it of list){if(it.off||it.hid)continue;")
# каждый кадр
rep("  updBrk(dt);updChips(dt);updCP(dt);","  updBrk(dt);updChest(dt);updChips(dt);updCP(dt);")
# мимик двигается и погибает
rep("  else if(K==='bi'){const t=e.t,s=sn(ph)*st,","""  // мимик скачет на коротких лапах и хлопает крышкой. Замах: пасть распахнута, потом бросок и укус
  else if(K==='mim'){const a=Math.abs(sn(ph)),h=st*a,s=sn(ph)*st,sq=1-.09*st*(1-a)+(w?.1*A-.14*Z:0);u.L.forEach((l,i)=>l.rotation.x=(i===0||i===3?1:-1)*s*.62+(w?.35*A-.9*Z:0));bd.position.y=h*.15+id*sn(ph*.8)*.012+(w?.3*sn(Z*PI):0);bd.rotation.z=s*.09;bd.rotation.x=w?lerp(-.3*A,.3,Z):-.05*h;bd.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
   u.lid.rotation.x=w?(wk<.65?-1.3*A:lerp(-1.3,.03,ease(Math.min(1,Z/.55)))):-(.14+st*.5*a+id*Math.max(0,sn(ph*.7))*.14);u.tg.rotation.x=w?lerp(-.45*A,-.1,Z):.18+sn(ph*1.1)*.1+st*.12;u.tg2.rotation.x=w?lerp(.25,-.15,Z):.5+sn(ph*1.1+1)*.22;u.tg.rotation.y=sn(ph*.8)*.22*(1-A);u.tg2.rotation.y=sn(ph*.8-.9)*.34*(1-A);if(w)go(wk<.65?-.2*A:lerp(-.2,.85,Z))}
  else if(K==='bi'){const t=e.t,s=sn(ph)*st,""")
rep("  else if(K==='fly'||K==='float'){bd.position.y=Math.max(.15,","  else if(K==='mim'){u.lid.rotation.x=-2.1*f;bd.position.y=-.17*f;u.L.forEach((l,i)=>l.rotation.z=(i%2?1:-1)*1.25*f);u.tg.rotation.x=.35*f;u.tg2.rotation.x=.8*f;bd.rotation.z=Math.sin(T*46)*.07*(1-q);e.o.scale.setScalar(s)}\n  else if(K==='fly'||K==='float'){bd.position.y=Math.max(.15,")
rep("hitstop=Math.max(hitstop,.04);\n  if(Math.random()<.1+F*.005){const it=lootItem(F,F*.01);","hitstop=Math.max(hitstop,.04);if(e.D.mim){mimLoot(e);renderBag();return}\n  if(Math.random()<.1+F*.005){const it=lootItem(F,F*.01);")
# снаряд будит мимика и не задевает спрятанное
rep("if(!hit)for(const b of brks)if(!b.off&&nearB(b,s.m.position.x,s.m.position.z,.24)","if(!hit&&!s.vis&&hitMim(b=>nearB(b,s.m.position.x,s.m.position.z,.1))){hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col)}\n   if(!hit)for(const b of brks)if(!b.off&&!b.hid&&nearB(b,s.m.position.x,s.m.position.z,.24)")
# игра вместе
rep("return{t:q(TC,10),a,k,b,r:brkMask()}},","return{t:q(TC,10),a,k,b,r:brkMask(),c:mimMask()}},")
rep("   if(typeof w.r==='string')brkApply(w.r);\n","   if(typeof w.r==='string')brkApply(w.r);if(typeof w.c==='string')mimApply(w.c);\n")
rep("   // друг разбил предмет или поджёг бочку\n","   if(t==='mm'){const it=I0[n(2,0,999)|0];if(it&&it.ch&&it.mim)mimEv(it,n(3,0,1),p);return}\n   // друг разбил предмет или поджёг бочку\n")
# карта
rep("else if(/сундук/i.test(t)){m.k='ch';m.n='Сундук стража'}","else if(it.ch){m.k='ch';m.n=CHN[it.kd];m.t=CHN[it.kd]}else if(/сундук/i.test(t)){m.k='ch';m.n='Сундук стража'}")
rep("for(const it of I.inter){if(it.off)continue;const t=it.label,","for(const it of I.inter){if(it.off||it.hid)continue;const t=it.label,")
rep("row('pw','pw','Зверёныш, можно приручить');","if(f%10)row('ch','ch','Сундук с добычей');row('pw','pw','Зверёныш, можно приручить');")
# названия нужны и карте: переносим их наружу
rep(" const CHN=['Деревянный сундук','Окованный сундук','Золотой сундук'],CHL="," const CHL=")
rep("function nearest(list){","const CHN=['Деревянный сундук','Окованный сундук','Золотой сундук'];\nfunction nearest(list){")
# звуки: замок, крышка, дыхание и рык мимика
rep("  bwood:o=>{","""  chlock:o=>{const k=o&&o.k||0;for(let i=0;i<3+k;i++){const t=i*.17+rnd(0,.03);noise('bandpass',rnd(2400,3400),5,.001,.035,.26,null,t);tone(rnd(900,1300)*(k===2?1.4:1),'square',.001,.03,.03,null,t+.02)}},
  chopen:o=>{const k=o&&o.k||0,j=J();noise('bandpass',1500*j,3,.001,.05,.5);tone(180*j,'triangle',.002,.1,.35,80);for(let i=0;i<5;i++)tone(rnd(260,330)+i*26,'sawtooth',.02,.07,.035,rnd(380,460)+i*20,.06+i*.055);noise('lowpass',700,1,.004,.16,.4,160,.34);
   (k===2?[784,988,1175,1568,1976]:k?[659,880,1109]:[587,784]).forEach((f,i)=>{tone(f,'sine',.004,k===2?.7:.4,.11,null,.3+i*.07);tone(f*2,'sine',.004,.25,.03,null,.31+i*.07)});if(k)noise('highpass',6200,.7,.02,.5,.08,null,.32)},
  mimb:()=>{noise('bandpass',420,5,.05,.22,.12,260);tone(rnd(210,250),'sawtooth',.04,.16,.022,170)},
  mimic:()=>{const j=J();noise('lowpass',700*j,1.4,.01,.5,.8,150,0,drive);tone(96*j,'sawtooth',.02,.5,.34,46);tone(143*j,'sawtooth',.03,.4,.16,70);noise('bandpass',2600,2,.001,.05,.6,null,.4);noise('lowpass',900,1,.001,.09,.7,200,.41,drive);tone(170,'triangle',.001,.08,.4,70,.41)},
  bwood:o=>{""")
# достижения и задание на день
rep("['bm3','Большой бум',","['ch10','Кладоискатель','Откройте 10 сундуков в подземельях','chest',10,100],['ch100','Хранитель ключей','Откройте 100 сундуков в подземельях','chest',100,600],['mim1','Не всё то сундук','Победите мимика','mimk',1,120],['mim20','Гроза мимиков','Победите 20 мимиков','mimk',20,500],['bm3','Большой бум',")
rep("['brk','Разбейте ящиков и кувшинов',25,60],","['brk','Разбейте ящиков и кувшинов',25,60],['chest','Откройте сундуки',3,80],")
open(sys.argv[2],'w',encoding='utf-8').write(s)
