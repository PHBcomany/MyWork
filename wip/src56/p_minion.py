# p_minion.py <вход> <выход> : некромант на арене: своими руками, у ботов и у друзей
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib import Doc
d = Doc(sys.argv[1], 'minion')
CODE = open(os.path.join(HERE, 'narena56.js'), encoding='utf-8').read()
# [прочность, сила] некроманта в боях 1, 2 и 5 на стороне
CT = {1: '[0.980,0.980]', 2: '[0.995,0.995]', 5: '[1.050,1.050]'}
d.rep('druid:[0.954,0.954]}', 'druid:[0.954,0.954],necro:%s}' % CT[1])
d.rep('druid:[0.957,0.957]}', 'druid:[0.957,0.957],necro:%s}' % CT[2])
d.rep('druid:[0.974,0.974]}', 'druid:[0.974,0.974],necro:%s}' % CT[5])
d.rep('rogue:.96,druid:1.08},anCh', 'rogue:.96,druid:1.08,necro:1.07},anCh')
d.rep("const ANKN=['plate','plate','cloth','cloth','leather','cloth','leather','leather'];", "const ANKN=['plate','plate','cloth','cloth','leather','cloth','leather','leather','cloth'];")
# метка некроманта держится дольше надлома воли и называется своим именем
d.rep("function anCC(f,k,a,qt){if(!AN||f.dead||f.inv>0)return 0;if(f.far){", "function anCC(f,k,a,qt){if(!AN||f.dead||f.inv>0)return 0;const mk=k==='vuln'&&!!a&&a.C.id==='necro',NM=mk?'Метка смерти':ANCC[k][1];if(f.far){")
d.rep("if(ANCC[k][1]&&!qt&&anTell(f,a))anTxt(f,ANCC[k][1],'',.7);return ANCC[k][0]}", "if(NM&&!qt&&anTell(f,a))anTxt(f,NM,'',.7);return ANCC[k][0]}")
d.rep("const d=ANCC[k][0]*(big?w.n?.5:1:1);", "const d=ANCC[k][0]*(big?w.n?.5:1:mk?1.5:1);if(mk){f.mkN=T+6.4;marksOn()}")
d.rep("if(ANCC[k][1]&&!qt&&anTell(f,a))anTxt(f,ANCC[k][1],f.me?'hurt':'',.7);", "if(NM&&!qt&&anTell(f,a))anTxt(f,NM,f.me?'hurt':'',.7);")
d.rep("if(q.vuln>0)vulnFx(f,dt);\n  if(!f.me)", "if(q.vuln>0&&!(f.mkN>T))vulnFx(f,dt);\n  if(!f.me)")
# снаряды: костяное копьё летит насквозь
d.rep("let hit=false;const R1=s.m.userData.kind==='wave'?1.1:.78;for(const e of anEn(f)){if(e.A.y>.9||Math.hypot(e.pos.x-sp.x,e.pos.z-sp.z)>R1)continue;hit=true;",
      "let hit=false;const kd=s.m.userData.kind,pc=kd==='bone'?s.hs||(s.hs=[]):null,R1=kd==='wave'?1.1:.78;for(const e of anEn(f)){if(e.A.y>.9||Math.hypot(e.pos.x-sp.x,e.pos.z-sp.z)>R1||pc&&pc.includes(e))continue;if(pc){pc.push(e);if(s.t===e)s.t=null}else hit=true;")
d.rep("if(anNearCam(sp))impact(s.m.userData.kind,sp.clone(),s.col);break}", "if(anNearCam(sp))impact(s.m.userData.kind,sp.clone(),s.col);if(!pc)break}")
# умения бота
d.rep("sp=k==='ice'?20:k==='arrow'||k==='poison'||k==='dagger'?19:15;at(()=>{anAim(", "sp=k==='bone'?22:k==='ice'?20:k==='arrow'||k==='poison'||k==='dagger'?19:15;at(()=>{anAim(")
d.rep("met?anRnd(f,c,4,u):anRnd(f,A.pos,big?4.5:3.4,u);if(anNearCam", "const n=met?anRnd(f,c,4,u):anRnd(f,A.pos,big?4.5:3.4,u);if(C.id==='necro')anReap(f,n);if(anNearCam")
d.rep("if(t==='tree')c=ahead(A,1.2).setY(0);", "if(t==='tree')c=ahead(A,1.2).setY(0);if(t==='raise')c=ahead(A,big?0:1.6).setY(0);")
d.rep("  if(t==='debuff')at(()=>anTeamHex(f,s[4]));\n", "  if(t==='debuff')at(()=>anTeamHex(f,s[4]));\n  if(t==='raise')at(()=>anRaise(f,c,big));\n  if(t==='curse')at(()=>anMark(f,c));\n")
d.rep("if(s[3]==='buff')anTeamBuff(f,s[4],s[0],1)}", "if(s[3]==='buff')anTeamBuff(f,s[4],s[0],1)}\n" + CODE.rstrip('\n'))
d.rep("   else if(t==='vine'){if(d<4.4)w=4}\n", "   else if(t==='vine'){if(d<4.4)w=4}\n   else if(t==='raise'){if(tg&&d<(big?9:12))w=big?6:4.4}\n   else if(t==='curse'){if(!(tg&&tg.q.vuln>1.5)){p=anSpot(f,3.2,9.6);if(p)w=3.4+p.n}}\n")
# своё умение: общий код арену не трогает, скелетов и метку добавляем здесь
d.rep("  if(AN)anMine(i)}", "  if(AN){anMine(i);if(t==='raise')at(()=>anRaise(AN.ME,c1,big));if(t==='curse')at(()=>anMark(AN.ME,c1))}}")
# кадр, тени, уборка
d.rep("anApart(dt);anStuns(dt);anShots(dt);anDruid(dt);", "anApart(dt);anStuns(dt);anShots(dt);anDruid(dt);if(!AN)return;if(ANBN.length)anBones(dt);")
d.rep("BL.put(f.pos.x,0,f.pos.z,1.35*Math.max(.45,1-(f.me?P.y:f.A.y)*.3));", "BL.put(f.pos.x,0,f.pos.z,1.35*Math.max(.45,1-(f.me?P.y:f.A.y)*.3));for(const m of ANBN)if(!(m.up>.5))BL.put(m.p.x,0,m.p.z,1.05);")
d.rep("trees=[];thz=[];for(const m of SWL)m.visible=false}", "trees=[];thz=[];for(const m of ANBN)lvl.remove(m.o,m.bar,m.rg);ANBN.length=0;for(const f of AN.F)f.mkN=0;for(const m of SWL)m.visible=false}")
# составы
d.rep("['mage','hunter','priest','druid']].map(a=>shk(a.map(ix)))", "['mage','hunter','necro','priest','druid']].map(a=>shk(a.map(ix)))")
d.rep("[Math.random()*8|0]:out;const need", "[Math.random()*CL.length|0]:out;const need")
d.rep("L=shk([0,1,2,3,4,5,6,7])", "L=shk(CL.map((_,i)=>i))")
d.rep("anBot(0,tm,AN.F.length%8,lv,sk,", "anBot(0,tm,AN.F.length%CL.length,lv,sk,")
# умение того, кого ведёт другой игрок: только вид
d.rep("shoot(null,0,fxColOf(f.C),.26,k==='ice'?20:", "shoot(null,0,fxColOf(f.C),.26,k==='bone'?22:k==='ice'?20:")
d.rep("  if(t==='debuff')at(()=>{for(const e of anEn(f))if(e.pos.distanceTo(A.pos)<", "  if(t==='raise')at(()=>anRaise(f,c0,big));if(t==='curse')at(()=>anMarkFx(anMarked(f,c0)));\n  if(t==='debuff')at(()=>{for(const e of anEn(f))if(e.pos.distanceTo(A.pos)<")
d.save(sys.argv[2])
