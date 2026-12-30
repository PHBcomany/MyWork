# p_brk.py <вход> <выход> : ящики, бочки и кувшины подземелий можно разбивать, пороховые бочки взрываются
import sys,os,re
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a));s=s.replace(a,b)
# модели
j=open(D+'/brkprop.js',encoding='utf-8').read()
a="for(const[k,q]of Object.entries({stal:.4,rock:.52,"
i=s.index(a);i=s.index('\n',i)+1;assert s.count(a)==1
s=s[:i]+j+s[i:]
# материал предметов: у пачек свой экземпляр, иначе видеокарта каждый кадр переключала бы программу
rep("const PRM=(()=>{const m=cutMat(VM({roughness:.88})),","const pmat=()=>{const m=cutMat(VM({roughness:.88})),")
rep("m.customProgramCacheKey=()=>'prop';return m})();","m.customProgramCacheKey=()=>'prop';return m},PRM=pmat(),PRMI=pmat();")
n=len(re.findall(r"new THREE\.InstancedMesh\((?:[^;]{0,80}?),PRM,",s));assert n==3,n
s=re.sub(r"(new THREE\.InstancedMesh\((?:[^;]{0,80}?),)PRM,",r"\1PRMI,",s)
# украшения, похожие на разбиваемые, больше не стоят просто так
rep("const PSET=[['stal','rock','crys','stal','crate','rock','stal','crys','rock'],","const PSET=[['stal','rock','crys','stal','rock','stal','crys','rock'],")
rep("['urn','grave','skull','stal','urn']","['grave','skull','stal','bones','grave']")
rep(" dbspore:{n:2,"," dbspore:{n:3,")
# твёрдость: доли круга считаются по одному предмету, чтобы пересчитать соседей разбитого
rep("function ringSolid(){for(const o of obst)if(o[2]<1)solid.push([o[0],o[1],o[2],null,null,null,0,1]);for(const o of solid){const R=o[2]+(o[7]?.2:.3),nb=solid.filter(q=>q!==o&&Math.hypot(o[0]-q[0],o[1]-q[1])<q[2]+R+.2);let m=0;for(let i=0;i<48;i++){const a=(i-1)*PI/24,x=o[0]+Math.cos(a)*R,z=o[1]+Math.sin(a)*R;if(blocked(x,z)||nb.some(q=>(x-q[0])**2+(z-q[1])**2<(q[2]+.2)**2))m|=1<<(i/3|0)}o[6]=m}}",
"function ringOf(o){const R=o[2]+(o[7]?.2:.3),nb=solid.filter(q=>q!==o&&!(q[3]&&q[3].off)&&Math.hypot(o[0]-q[0],o[1]-q[1])<q[2]+R+.2);let m=0;for(let i=0;i<48;i++){const a=(i-1)*PI/24,x=o[0]+Math.cos(a)*R,z=o[1]+Math.sin(a)*R;if(blocked(x,z)||nb.some(q=>(x-q[0])**2+(z-q[1])**2<(q[2]+.2)**2))m|=1<<(i/3|0)}return m}\n function ringSolid(){for(const o of obst)if(o[2]<1)solid.push([o[0],o[1],o[2],null,null,null,0,1]);for(const o of solid)o[6]=ringOf(o)}")
# сам код
j=open(D+'/brk.js',encoding='utf-8').read().rstrip('\n').replace('bkF','BKG').replace('let brks=[],BKG=0;','let brks=[],NCR=0;')
rep(" const mob=(k,f)=>{if(GFXT!=='high')k+='~';",j+"\n const mob=(k,f)=>{if(GFXT!=='high')k+='~';")
# золото, которое ещё летит к герою, не теряется при уходе
rep("function bagHome(){","let BKG=0;\nfunction bagHome(){if(BKG>0)S.bag.gold=(S.bag.gold||0)+BKG;BKG=0;")
rep("function clear(){clearParts();","function clear(){clearParts();clearPcs();brks=[];")
rep("S.petBuff=null;P.aura=null;S.bag={};","S.petBuff=null;P.aura=null;BKG=0;S.bag={};")
# этаж
rep("offs.set(CO.fk,I0.map((it,i)=>it.off?i:-1).filter(i=>i>=0));","offs.set(CO.fk,I0.map((it,i)=>it.off?i:-1).filter(i=>i>=0));if(brks.length){BROK.delete(CO.fk);BROK.set(CO.fk,brkMask());if(BROK.size>20)BROK.delete(BROK.keys().next().value)}")
rep("for(const t of traps){H(t.p.x*50);H(t.p.z*50);H(t.t*50)}\n","for(const t of traps){H(t.p.x*50);H(t.p.z*50);H(t.t*50)}for(const b of brks){H(b.x*50);H(b.z*50)}\n")
rep("if(it===babe)babe=null;if(it===cub)cub=null}\n","if(it===babe)babe=null;if(it===cub)cub=null}brkApply(BROK.get(CO.fk));\n")
rep("  openWay(L.st[1]*N+L.st[0]);ringSolid();","  RS(14);placeBrk(L,edge,f);openWay(L.st[1]*N+L.st[0]);numBrk();ringSolid();")
rep("m.visible=true;L.push(m)}\n  burst(lvl,q,0xffffff,1,.01,.01,.06,.16,0);","m.visible=true;L.push(m)}for(const n in PCS)PCS[n].L.push({x:p.x,y,z:p.z,vx:0,vy:0,vz:0,rx:0,ry:0,wx:0,wy:0,s:.1,t:.12,g:0});\n  burst(lvl,q,0xffffff,1,.01,.01,.06,.16,0);")
# удары и умения
rep("const crit=FCR>0||Math.random()<critCh();if(crit){d*=1.8;hitstop=Math.max(hitstop,.06)}","const crit=!NCR&&(FCR>0||Math.random()<critCh());if(crit){d*=1.8;hitstop=Math.max(hitstop,.06)}")
rep("if(boss&&boss.hp>0&&inArc(boss.pos,r+1.2,dot))hurtBoss(dmg*rnd(.9,1.1));return H}","if(boss&&boss.hp>0&&inArc(boss.pos,r+1.2,dot))hurtBoss(dmg*rnd(.9,1.1));hitBrk(b=>inArc(b.pos,r+b.r*.8,dot)&&los(P.pos,b.pos,1));return H}")
rep("if(boss&&boss.hp>0&&near(boss,1.2)){n++;hurtBoss(dmg*rnd(.9,1.1))}return n}","if(boss&&boss.hp>0&&near(boss,1.2)){n++;hurtBoss(dmg*rnd(.9,1.1))}hitBrk(b=>segB(b,p,q,w)||nearB(b,q.x,q.z,r));return n}")
rep("if(boss&&boss.hp>0&&Math.hypot(boss.pos.x-c.x,boss.pos.z-c.z)<=r+1.2){n++;hurtBoss(dmg*rnd(.9,1.1))}return n}","if(boss&&boss.hp>0&&Math.hypot(boss.pos.x-c.x,boss.pos.z-c.z)<=r+1.2){n++;hurtBoss(dmg*rnd(.9,1.1))}hitBrk(b=>nearB(b,c.x,c.z,r)&&los(c,b.pos,1),1,c);return n}")
rep("if(!z.vis&&boss&&!boss.dead&&boss.pos.distanceTo(z.p)<4.5)hurtBoss(z.dmg)}","if(!z.vis&&boss&&!boss.dead&&boss.pos.distanceTo(z.p)<4.5)hurtBoss(z.dmg);if(!z.vis)hitBrk(b=>nearB(b,z.p.x,z.p.z,2.8)&&los(z.p,b.pos,1),1,z.p)}")
rep("floater(boss.pos.clone().add(new V3(0,2.5,0)),'Корни','');hurtBoss(dmg)}sk(big?.5:.2)})}","floater(boss.pos.clone().add(new V3(0,2.5,0)),'Корни','');hurtBoss(dmg)}hitBrk(b=>nearB(b,c1.x,c1.z,R0*.85)&&los(c1,b.pos,1),1,c1);sk(big?.5:.2)})}")
# молния без врагов бьёт в предмет, который ближе всего к прицелу. Луч и молния ломают всё на своей линии
rep("  if(!t){const end=P.pos.clone().add(new V3(Math.sin(P.face)*8,1,Math.cos(P.face)*8));bolt3(src,end,.12,0x7ab8ff);","  if(t&&t.brk)t=null;if(!t){const q=nearBrk(9,P.face),end=q?q.pos.clone().setY(q.y+.5):P.pos.clone().add(new V3(Math.sin(P.face)*8,1,Math.cos(P.face)*8));bolt3(src,end,.12,0x7ab8ff);if(q)bumpBrk(q,1);else hitBrk(b=>segB(b,P.pos,end,.5)&&los(P.pos,b.pos,1));")
rep("if(pr>0&&pr<L+1&&v.clone().addScaledVector(dir,-pr).length()<1.8)hurtBoss(dmg)}shake=Math.max(shake,.3)}","if(pr>0&&pr<L+1&&v.clone().addScaledVector(dir,-pr).length()<1.8)hurtBoss(dmg)}hitBrk(q=>segB(q,P.pos,P.pos.clone().addScaledVector(dir,L+.4),.7));shake=Math.max(shake,.3)}")
rep("   if(hit||s.life<=0||blocked(s.m.position.x,s.m.position.z)){burst(lvl,s.m.position.clone(),s.col,6,2,2,.08,.35);lvl.remove(s.m);shots.splice(i,1)}}",
"   // лёгкие предметы снаряд пробивает насквозь, крепкие его останавливают\n   if(!hit)for(const b of brks)if(!b.off&&nearB(b,s.m.position.x,s.m.position.z,.24)&&!(s.bh||(s.bh=new Set())).has(b)){s.bh.add(b);if(BKD[b.k][0]>1||s.t===b){hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col)}if(!s.vis)bumpBrk(b,1,{x:b.x-s.dir.x,z:b.z-s.dir.z});if(hit)break}\n   if(hit||s.life<=0||blocked(s.m.position.x,s.m.position.z)){burst(lvl,s.m.position.clone(),s.col,6,2,2,.08,.35);lvl.remove(s.m);shots.splice(i,1)}}")
rep("  if(!b)b=nearFoe(range*.45);return{a:b?","  if(!b)b=nearFoe(range*.45)||nearBrk(proj?5.5:3.2,fa);return{a:b?")
# враги тоже ломают то, что попало под удар
rep("function foeBlast(e){const D=e.D;","function foeBlast(e){const D=e.D;if(CO.own)hitBrk(b=>nearB(b,e.pos.x,e.pos.z,D.aoe*.8),1,e.pos);")
rep("   if(e.dash>0){e.dash-=dt;","   if(e.dash>0){if(e.chg)hitBrk(b=>nearB(b,e.pos.x,e.pos.z,.55),1,{x:e.pos.x-e.dd.x,z:e.pos.z-e.dd.z});e.dash-=dt;")
# каждый кадр
rep("  updCP(dt);if(cub&&!cub.off)","  updBrk(dt);updChips(dt);updCP(dt);if(cub&&!cub.off)")
# игра вместе
rep("   return{t:q(TC,10),a,k,b}},","   return{t:q(TC,10),a,k,b,r:brkMask()}},")
rep("   for(const e of foes.slice())if(e.id>fbase&&!seen.has(e.id))killFoe(e,1);\n","   for(const e of foes.slice())if(e.id>fbase&&!seen.has(e.id))killFoe(e,1);\n   if(typeof w.r==='string')brkApply(w.r);\n")
rep("   if(t==='rv'){if(a[2]===CO.me)riseUp(p.nm);return}\n","   if(t==='rv'){if(a[2]===CO.me)riseUp(p.nm);return}\n   // друг разбил предмет или поджёг бочку\n   if(t==='bk'){const b=brks[n(2,0,999)|0],h=n(3,0,9);if(!b||b.off)return;const L=Math.hypot(b.x-p.pos.x,b.z-p.pos.z)||1;b.dx=(b.x-p.pos.x)/L;b.dz=(b.z-p.pos.z)/L;if(h<=0)smash(b,0);else if(b.k==='bomb'){b.hp=1;fuse(b,0)}else if(h<b.hp){b.hp=h;crackB(b)}return}\n")
# звуки
rep("  heart:()=>{tone(62,","""  bwood:o=>{const j=J(),v=o&&o.s?.55:1;noise('bandpass',1150*j,1.6,.001,.06,.6*v,420);noise('lowpass',620*j,1,.002,.14,.55*v,120,0,drive);tone(170*j,'triangle',.001,.09,.42*v,70);if(v<1)return;for(let i=0;i<4;i++){const t=.05+i*.045+rnd(0,.02);noise('bandpass',rnd(700,1900),4,.001,.04,.3,null,t);tone(rnd(190,330),'triangle',.001,.05,.12,110,t)}},
  bclay:()=>{const j=J();noise('highpass',2300*j,.8,.001,.07,.42);tone(780*j,'triangle',.001,.06,.16,420);noise('lowpass',900,1,.001,.07,.35,200);for(let i=0;i<7;i++){const t=.03+i*.03+rnd(0,.02);tone(rnd(1500,3300),'triangle',.001,.05,.07,null,t);noise('bandpass',rnd(2400,4600),5,.001,.03,.16,null,t)}},
  bice:o=>{const j=J(),v=o&&o.s?.6:1;noise('highpass',3600*j,.8,.001,.08,.4*v);[1760,2350,3140].forEach((q,i)=>tone(q*j*rnd(.97,1.04),'sine',.001,.22,.09*v,null,i*.02));tone(140*j,'sine',.001,.08,.4*v,60);if(v<1)return;for(let i=0;i<8;i++)tone(rnd(2100,4600),'sine',.001,.09,.05,null,.05+i*.035)},
  bstone:o=>{const j=J(),v=o&&o.s?.6:1;noise('lowpass',900*j,1,.002,.16,.75*v,120,0,drive);tone(105*j,'sine',.002,.14,.7*v,40);noise('bandpass',2600*j,1.4,.001,.04,.25*v);if(v<1)return;for(let i=0;i<4;i++)noise('bandpass',rnd(500,1100),2,.002,.07,.26,null,.07+i*.06);[2093,2637,3520].forEach((q,i)=>tone(q,'sine',.002,.4,.05,null,.06+i*.05))},
  bcloth:()=>{const j=J();noise('bandpass',900*j,1.1,.004,.11,.5,300);noise('lowpass',420,1,.003,.12,.5,110);noise('highpass',3200,.7,.01,.16,.12,null,.03)},
  bspore:()=>{const j=J();tone(150*j,'sine',.002,.12,.45,520);noise('bandpass',520*j,1.2,.006,.26,.5,2100);for(let i=0;i<5;i++)tone(rnd(700,1500),'sine',.004,.12,.05,rnd(1500,2300),.05+i*.05)},
  boom:()=>{const j=J();tone(74*j,'sine',.002,.75,1.25,22);tone(44,'triangle',.003,.9,.8,20);noise('lowpass',2400,.8,.001,.55,1,70,0,drive);noise('bandpass',900*j,.8,.002,.3,.5,160);for(let i=0;i<7;i++)noise('bandpass',rnd(500,1800),2.4,.002,.07,.2,null,.12+i*.07*rnd(.7,1.4))},
  fuse:()=>{noise('highpass',4200,.8,.03,.95,.16,6800);for(let i=0;i<12;i++)noise('bandpass',rnd(3000,6500),3,.001,.03,.14,null,i*.08+rnd(0,.03))},
  cn1:()=>{const j=rnd(.96,1.08);tone(1760*j,'square',.001,.045,.035);tone(2637*j,'sine',.001,.12,.06,null,.025)},
  orbh:o=>{const k=o&&o.m?.75:1;[523,784,1047].forEach((q,i)=>tone(q*k,'sine',.004,.2,.1,q*k*1.02,i*.05))},
  heart:()=>{tone(62,""")
# достижения и ежедневные задания
rep("if(t==='kill'||t==='gather'||t==='craft')S.st[t]=(S.st[t]||0)+n;","if(t==='kill'||t==='gather'||t==='craft'||t==='brk'||t==='chest')S.st[t]=(S.st[t]||0)+n;")
rep("function updJDot(){","// редкий подвиг: считается один раз за каждое событие\nconst feat=k=>{S.st=S.st||{};S.st[k]=(S.st[k]||0)+1;achCheck()};\nfunction updJDot(){")
rep(" ['nyst','Звезда Арвендела',"," ['bk50','Громила','Разбейте 50 ящиков и кувшинов','brk',50,80],['bk500','Ни одного целого','Разбейте 500 ящиков и кувшинов','brk',500,400],['bm3','Большой бум','Накройте трёх врагов взрывом одной бочки','boom3',1,120],\n ['nyst','Звезда Арвендела',")
rep("['craft','Создайте предметов',3,70],","['craft','Создайте предметов',3,70],['brk','Разбейте ящиков и кувшинов',25,60],")
open(sys.argv[2],'w',encoding='utf-8').write(s)
