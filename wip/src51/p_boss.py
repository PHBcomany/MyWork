# p_boss.py <вход> <выход> : бой с боссом (обряд с опорами, печать рока, настроение зала) и чтение свитка возврата в круге
import re,sys
s=open(sys.argv[1],encoding='utf-8').read(); D='/tmp/qa/town/src51/'
def src(f): return open(D+f,encoding='utf-8').read().rstrip('\n')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:170],s.count(a)); s=s.replace(a,b)
def cut(a,b,new):   # заменить кусок от a (включая) до b (не включая)
    global s
    assert s.count(a)==1,(a[:120],s.count(a)); i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]

# ---------- 1. свиток: общая часть ----------
cut("const RECALL_T=8,RECALL_R=4.5,RECALL_MAX=5;","function useRune()","""const RECALL_T=8,RECALL_R=4.5,RECALL_MAX=5;
// rch: герой читает свиток. MPR: последнее прочтение, его видят друзья: номер, кого забирает круг, этаж
let rch=null,MPR=null,rcN=0;
// подсказка, которую герой видит один раз
const tip1=(k,t)=>{const q=S.tp||(S.tp={});if(q[k])return;q[k]=1;toast(t,5600);save()};
function useScroll(){if(!S||cur!==views.dungeon||P.dead||P.step||!P.h)return;if(rch){cur.coop.readStop('вы отложили свиток');return}if(!((S.store.scroll||0)>0)){toast('Свитка возврата нет: его пишут у пюпитра писца или покупают у лавочницы Уты');return}if(P.y>.02||P.dodge>0){toast('Сначала встаньте на ноги');return}
 const u=P.h.userData;u.sw=u.cs=0;u.tq=null;P.lock=0;cur.coop.readGo()}
""")
rep("if(x==='s')modal('Свиток возврата','<p>Герой вернётся домой, вся добыча похода уйдёт на склад. Свиток исчезнет.</p>',[['Вернуться домой',()=>useScroll()],['Остаться',null,'ghost']]);","if(x==='s')useScroll();")
rep("""<div id="rcast" class="pn"><h3>Чтение свитка возврата</h3><div id="rcb"><i></i></div></div>""","""<div id="rcast" class="pn"><h3>Свиток возврата</h3><div id="rcb"><i></i></div><span></span></div>""")
i=s.index("#rcast{position:absolute;"); j=s.index("#bcast span{position:relative",i)
s=s[:i]+"""#rcast{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);width:min(340px,46%);text-align:center;display:none;padding:9px 14px 8px;z-index:4;border-color:#8a6ae0;background:linear-gradient(#241a3cf2,#140f22f2)}#rcast h3{font-size:16px;color:#d8c8ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rcast span{font-size:13px;color:#b8a8e0}#rcb{position:relative;height:12px;margin:6px 0 5px;border-radius:5px;background:#0d0a18;overflow:hidden;box-shadow:inset 0 0 0 1px #4a3a78}#rcb i{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#6a4ad0,#c4a8ff)}
body.touch #rcast{bottom:14px;width:36%;padding:6px 12px}body.touch #rcast h3{font-size:14px}
"""+s[j:]

i=s.index("</style>")   # узкий телефон: имя босса в одну строку, подсказки ниже полосы
s=s[:i]+"@media(max-width:740px){body.touch #bossbar h3{font-size:12.5px;line-height:1.15}body.touch #bossbar h3 .sm{display:block;font-size:10px}body.touch #bossbar{padding:4px 9px 6px;min-width:190px}body.touch #toast{top:88px}body.touch #bcast span{font-size:11px;white-space:nowrap}}\n"+s[i:]
# ---------- 2. круги рун, свиток в руках, модель опоры ----------
rep("const QG=new THREE.PlaneGeometry(2,2);QG.rotateX(-PI/2);","const QG=new THREE.PlaneGeometry(2,2);QG.rotateX(-PI/2);")
rep("// ===== Герой читает","// ===== Герой читает",0)
a="const HAZ={"; assert s.count("\n"+a)==1
s=s.replace("\n"+a,"\n"+src('runes.js')+"\n"+src('tot.js')+"\n"+a,1)
rep("const MOB={","const MOB={ tot:{n:'Опора',tot:1,hp:1,dmg:0,sp:0,rng:0,wind:0,cd:9,h:3.9,col:0x9a948a,loot:[]},")
rep("(([t,pul,rn,cur],i)=>Object.assign(BOSSES[i],{t,pul,rn,cur}));","(([t,pul,rn,cur],i)=>Object.assign(BOSSES[i],{t,pul,rn,cur}));\n// обряд босса и опоры, которые его питают\n[['Гнев камня','Рунные столбы'],['Великая спора','Материнские грибы'],['Вечная зима','Морозные обелиски'],['Огненный ливень','Жаровни'],['Пир мертвецов','Столбы черепов'],['Затмение','Теневые обелиски'],['Гнев чащи','Древние пни'],['Резонанс','Поющие кристаллы']].forEach(([rit,tn],i)=>Object.assign(BOSSES[i],{rit,tn}));")
rep("BX(v,-5,20,-1,10,2,2,0x8a6ac8);","BX(v,-2,20,-1,4,2,2,0x8a6ac8);")   # падающий клинок без гарды

# ---------- 3. герой читает: поза, листок в руках, оружие за спиной ----------
rep("u.lf=f?0:(u.lf==null?99:u.lf+dt);sheathe(u,!f&&!u.danger&&u.lf>4)}","u.lf=f?0:(u.lf==null?99:u.lf+dt);sheathe(u,!f&&(u.rd>0||!u.danger&&u.lf>4))}")
rep(" if(gath){const k=Math.sin(u.t*4);lean=.5;aR=-1.3+k*.9;aL=-.7;hx=.35}\n"," if(gath){const k=Math.sin(u.t*4);lean=.5;aR=-1.3+k*.9;aL=-.7;hx=.35}\n // герой читает свиток: лист перед грудью, голова опущена, взгляд идёт по строкам\n if(u.rd>0||u.rk>0){u.rk=lerp(u.rk||0,u.rd&&!u.air?1:0,Math.min(1,dt*8));if(!u.rd&&u.rk<.03)u.rk=0;const j=u.rk,b=idle*.03;aL=lerp(aL,-.72+b,j);aR=lerp(aR,-.72+b,j);aLz=lerp(aLz,-.16,j);aRz=lerp(aRz,0,j);lean=lerp(lean,.06,j);hx=lerp(hx,.42,j);hy=lerp(hy,Math.sin(u.t*.62)*.17,j);twist=lerp(twist,0,j);const o=u.scr||j>.1&&(u.scr=scrollProp());if(o){if(o.parent!==u.up)u.up.add(o);o.visible=j>.25;o.scale.setScalar(Math.max(.01,Math.min(1,(j-.2)*1.6)));o.position.set(0,.4+b*.3,.48);o.rotation.x=1.02}}\n")
rep(" if(gath){kL=kR=.45;eR=-.7+Math.sin(u.t*4)*.4;eL=-.9}\n"," if(gath){kL=kR=.45;eR=-.7+Math.sin(u.t*4)*.4;eL=-.9}\n if(u.rk>0){eL=lerp(eL,-1.02,u.rk);eR=lerp(eR,-1.02,u.rk)}\n")
rep("if(u.grip&&!u.air&&!(sw0>0)&&!(cs0>0)&&!(u.hi>0)){","if(u.grip&&!u.air&&!(sw0>0)&&!(cs0>0)&&!(u.hi>0)&&!(u.rk>.3)){")

# ---------- 4. столб света поднимает героя ----------
rep(" if(s.k==='stairs'){const r=s.r1-"," if(s.k==='lift'){P.y=s.y*q*q*(3-2*q);P.face+=dt*(3+15*q*q);s.sc=q<.62?1:Math.max(.04,1-(q-.62)/.38);if(Math.random()<dt*70){const a=rnd(0,PI*2);burst(cur.sc,new V3(s.x+Math.cos(a)*.7,(P.gh||0)+P.y+rnd(-.2,1.4),s.z+Math.sin(a)*.7),pick([0xc4a8ff,0xf0e8ff]),1,.3,2.4,.08,.6,-1)}if(q>=1)go()}\n else if(s.k==='stairs'){const r=s.r1-")

# ---------- 5. подземелье: чтение, обряд, печать ----------
rep("au.visible=false;lvl.add(au);boss.aura=au;","au.visible=false;lvl.add(au);boss.aura=au;MAKE.tot();")   # опору лепим при входе, а не посреди боя
rep("const bossUI=on=>{$('#bossbar').style.display=on?'block':'none';","const bossUI=on=>{TOMX=on?1:3;$('#bossbar').style.display=on?'block':'none';")
rep("function toast(t,ms){t=tkx(t);const d=document.createElement('div');d.textContent=t;{const q=$('#toast');while(q.children.length>(isTouch()?1:3))","let TOMX=3;function toast(t,ms){t=tkx(t);const d=document.createElement('div');d.textContent=t;{const q=$('#toast');while(q.children.length>(isTouch()?1:TOMX))")
rep("function clear(){clearParts();rch=null;$('#rcast').style.display='none';","function clear(){clearParts();rch=null;rcl=[];rit=null;MOOD=0;MOODQ=-1;HB0=null;rcUI(null);if(P.h)P.h.userData.rd=0;")
rep(" let zones=[];\n"," let zones=[];\n"+src('ruin.js')+"\n"+src('recall.js')+"\n")
rep("if(rch&&d>0)cancelRecall();","if(rch&&d>0)readStop('герой получил удар');")
# события
rep("   if(t==='sl'){if(a[2]===CO.me)sealHere();return}\n   if(t==='rs'){floater(p.pos.clone().add(new V3(0,2.2,0)),'Читает свиток','heal');return}\n   if(t==='rx'){floater(p.pos.clone().add(new V3(0,2.2,0)),'Чтение прервано','hurt');return}\n","")
rep("['soak','safe','mark','rock','pool'].includes(a[6])","['soak','safe','mark','rock','pool','seal'].includes(a[6])")
rep("else if(t==='c')castB(String(a[2]||'').slice(0,60),n(3,.2,10),","else if(t==='rf'){if(shut()){castOff();ruinHit(boss)}}\n   else if(t==='c')castB(String(a[2]||'').slice(0,60),n(3,.2,30),")
# снимок этажа: сколько осталось до удара обряда, чтобы щит увидел и тот, кто только вошёл
rep("Math.ceil(boss.en==null?360:boss.en)]:null;","Math.ceil(boss.en==null?360:boss.en),shut()?Math.max(1,q(boss.cast.d-boss.cast.t,10)):0]:null;")
rep("if(b[6]&&!boss.rage){boss.rage=1;shake=1}}","if(b[6]&&!boss.rage){boss.rage=1;shake=1}\n    const rt=num(b[8],0,RUD*10)/10;if(rt>0){if(!shut())castB(boss.bk.rit,RUD,'ruin');const c=boss.cast;c.z=0;if(Math.abs(c.d-c.t-rt)>.5)c.t=c.d-rt}else if(shut()&&(boss.cast.z=(boss.cast.z||0)+1)>14)castOff()}")
rep("  get wait(){return CO.wait},floor(){return biome(F).n}};","  readGo,readStop,rcPull,get rcl(){return rcl},get rit(){return rit},tots:()=>tots(),shut:()=>shut(),\n  get wait(){return CO.wait},floor(){return biome(F).n}};")
# опоры среди врагов
rep("function addFoe0(t,p,alerted){const D=MOB[t],o=MAKE[t](),s=1+.3*(F-1);","function addFoe0(t,p,alerted){const D=t==='tot'?totD():MOB[t],o=MAKE[t](),s=1+.3*(F-1);")
rep("o.position.copy(e.pos);lvl.add(o);foes.push(e);return e}","o.position.copy(e.pos);if(D.tot){e.max=e.hp=boss?boss.max*RUH:1;o.position.y=-3.8;e.sc=1.25;e.tr={off:0};solid.push([e.pos.x,e.pos.z,.86,e.tr]);e.bar.scale.set(1.8,1.7,1);if(boss)bf.material.color.setHex(boss.bk.core)}lvl.add(o);foes.push(e);return e}")
rep(",MAKE={slime:()=>",",MAKE={tot:()=>{const k=boss&&boss.bk?boss.bk.k:'stone';return mob('tot_'+k,()=>totem(k))},slime:()=>")
rep("const L=[];for(const e of foes)if(e.hp>0&&e.st==='chase'&&!(e.dash>0)","const L=[];for(const e of foes)if(e.hp>0&&!e.D.tot&&e.st==='chase'&&!(e.dash>0)")
rep("if(e.pos.distanceTo(P.pos)<8)near=true;if(!CO.own){showFoe(e,dt);return}","if(e.pos.distanceTo(P.pos)<8)near=true;if(e.D.tot){totTick(e,dt);return}if(!CO.own){showFoe(e,dt);return}")
rep("lvl.remove(e.bar);const nr=Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)<28;","if(e.D.tot){totDie(e,quiet);return}lvl.remove(e.bar);const nr=Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)<28;")
rep("if(boss&&boss.hp>0){const d=boss.pos.distanceTo(from)-1;if(d<bd)b=boss}return b}","if(boss&&boss.hp>0&&!(b&&shut())){const d=boss.pos.distanceTo(from)-1;if(d<bd)b=boss}return b}")
rep("const cand=foes.slice();if(boss&&boss.hp>0)cand.push(boss);","const cand=foes.slice();if(boss&&boss.hp>0&&!shut())cand.push(boss);")
# щит: босс почти не получает урона
rep("function hurtBoss(d){if(!boss||boss.dead||boss.hp<=0)return;boss.agg=1;","function hurtBoss(d){if(!boss||boss.dead||boss.hp<=0)return;boss.agg=1;if(shut()){d*=.1;if(!(boss.sht>T)){boss.sht=T+1.4;floater(boss.pos.clone().add(new V3(0,2.8,0)),'Щит! Бейте опоры','')}}")
rep("function castStop(){boss.cast=null;$('#bcast').classList.remove('on');boss.stun=2;","const castOff=()=>{boss.cast=null;$('#bcast').classList.remove('on')};\n function castStop(){const ru=shut();castOff();if(ru)return ruinWin();boss.stun=2;")
rep("const CF={pulse(b){","const CF={ruin(b){CO.push('rf');ruinHit(b)},pulse(b){")
rep("$('#bcast i').style.background=intr?'linear-gradient(90deg,#ffd76a,#ff5a2a)':'';","$('#bcast i').style.background=intr?'linear-gradient(90deg,#ffd76a,#ff5a2a)':f==='ruin'?'linear-gradient(90deg,#7a5ad0,#ff5aa8)':'';")
# печать рока
cut("  // печать рока: телеграф под героем","  // проклятие: снимается зельем","""  // печать рока: рунный круг под одним из героев
  b.sealT-=dt;if(b.sealT<=0&&!busy&&!zones.some(z=>z.kind==='seal')){b.sealT=ph===3?8:ph===2?11:14;const W=pick(CO.hs.filter(h=>!h.dead));if(W)addZone(W.pos.clone(),1.9,2.2,'seal',0,0,W)}
""")
rep("if(kind==='mark'&&who===P)floater(P.pos,'Метка! Отбегите от луж','crit');const zc={soak:0xffc23a,safe:0x4aff8a,mark:0xb05aff,rock:0xff5a2a,seal:0xd28cff}[kind]","if(kind==='seal')return sealAdd(p,r,tele,who);if(kind==='mark'&&who===P)floater(P.pos,'Метка! Отбегите от луж','crit');const zc={soak:0xffc23a,safe:0x4aff8a,mark:0xb05aff,rock:0xff5a2a}[kind]")
rep("const d=Math.hypot(P.pos.x-z.p.x,P.pos.z-z.p.z);\n  if(z.kind==='mark'&&z.who)","const d=Math.hypot(P.pos.x-z.p.x,P.pos.z-z.p.z);\n  if(z.kind==='seal'){if(sealTick(z,dt,d))zones.splice(i,1);continue}\n  if(z.kind==='mark'&&z.who)")
rep("else if(z.kind==='seal')hurtP(P.hp*.3,'seal',true);else hurtP(z.dmg)}","else hurtP(z.dmg)}")
# фирменные приёмы отдельно: во время обряда идут только они
i=s.index("  // фирменные приёмы боссов\n"); j=s.index("  // печать рока: рунный круг под одним из героев",i); blk=s[i:j]
s=s[:i]+"  bossSign(b,dt,ph,H,BR,rp,busy);\n"+s[j:]
k=s.index(" // механики босса: энрейдж"); s=s[:k]+" // фирменный приём у каждого босса свой\n function bossSign(b,dt,ph,H,BR,rp,busy){\n"+blk.split('\n',1)[1].rstrip('\n')+"}\n"+s[k:]
rep("if(!boss||boss.dead)return;burst(lvl,b.pos.clone().setY(1.5),0xb05aff,30,3,3,.12,.7);if(cell(tp.x,tp.z)){","if(!boss||boss.dead)return;burst(lvl,b.pos.clone().setY(1.5),0xb05aff,30,3,3,.12,.7);if(cell(tp.x,tp.z)&&!shut()){")
rep("  if(d>16)return;const busy=b.sl||b.sw||b.cast;","  if(b.rq&&!b.sl&&!b.sw&&!b.cast&&!(b.roar>0)&&d<17){b.rq=0;ruinGo(b);return}\n  if(shut()){bossSign(b,dt*.7,ph,H,BR,rp,0);return}\n  if(d>16)return;const busy=b.sl||b.sw||b.cast;")
# лекари: не больше 6% здоровья за волну
rep("{b.ad=22;for(let k=0;k<2;k++)","{b.ad=22;b.hw=0;for(let k=0;k<2;k++)")
rep("if(hl.length){b.hp=Math.min(b.max,b.hp+b.max*.0025*hl.length*dt);if(Math.random()","if(hl.length&&(b.hw||0)<b.max*.06){const h=Math.min(b.max-b.hp,b.max*.0025*hl.length*dt);b.hp+=h;b.hw=(b.hw||0)+h;if(Math.random()")
# фазы, середина зала, поза, конец обряда
rep("if(ph>1){shake=.9;b.cast=null;$('#bcast').classList.remove('on');","if(ph>1){shake=.9;castOff();if(own){ruinOff();b.rq=1}")
rep("toast(`Фаза 2 (70%): ${b.bk.addN.toLowerCase()} лечат босса, сбивайте «${b.bk.storm}» уроном!`);if(own)for(let k=0;k<3;k++){const a=k/3*PI*2,","later(7,()=>toast(`Фаза 2: ${b.bk.addN.toLowerCase()} лечат босса, сбивайте «${b.bk.storm}» уроном!`));if(own)for(let k=0;k<2;k++){const a=k*PI+.6,")
rep("else toast(`Фаза 3 (30%): ${b.bk.rn} и Обвал свода, ищите зелёный круг!`)}}","else later(7,()=>toast(`Фаза 3: ${b.bk.rn} и Обвал свода, ищите зелёный круг!`))}}\n  if(b.vuln>0){b.vuln-=dt;if(Math.random()<dt*12)puff(lvl,new V3(b.pos.x+rnd(-1.2,1.2),rnd(1.2,4.4),b.pos.z+rnd(-1.2,1.2)),pick([0xffd76a,0xff7a4a]),.5,.1,.6,1.2)}updRuin(b,dt);if(own&&shut())b.pos.lerp(MID(),Math.min(1,dt*2.4));")
rep("c.t+=dt;const k=Math.min(1,c.t/c.d);aL=aR=-2.6*ease(Math.min(1,k*1.5));u.bd.position.y+=.25*k;$('#bcast i').style.width=k*100+'%';","c.t+=dt;const k=Math.min(1,c.t/c.d),k2=c.f==='ruin'?Math.min(1,c.t):k;aL=aR=-2.6*ease(Math.min(1,k2*1.5));u.bd.position.y+=(c.f==='ruin'?.5+.12*Math.sin(T*2.4):.25)*k2;if(c.f==='ruin')u.gw.value+=.35+.35*Math.sin(T*(5+9*k));$('#bcast i').style.width=k*100+'%';")
rep("if(c.t>=c.d){b.cast=null;$('#bcast').classList.remove('on');CF[c.f](b)}}","if(c.t>=c.d&&(own||c.f!=='ruin')){castOff();CF[c.f](b)}}")
rep("  if(boss&&!boss.dead)near=updBoss(dt)||near;\n","  if(boss&&!boss.dead)near=updBoss(dt)||near;if(boss)bossMood(dt);\n")
rep("zones.forEach(z=>{lvl.remove(z.g);z.rock&&lvl.remove(z.rock)});zones=[];boss.aura.visible=false;","zones.forEach(z=>{lvl.remove(z.g);z.rock&&lvl.remove(z.rock)});zones=[];ruinOff();if(rit){lvl.remove(rit.o);rit=null}boss.aura.visible=false;")

# ---------- 6. сеть: друг видит чтение и попадает домой вместе с читающим ----------
rep("if(p.hi&&r.rc&&typeof r.rc==='object'&&r.rc.i!==p.rcDone){p.rcDone=r.rc.i;if(Array.isArray(r.rc.t)&&r.rc.t.includes(CO.me))recallFromLeader(r.rc.f)}else if(!p.hi)p.rcDone=r.rc&&r.rc.i;","{const q=Array.isArray(r.rc)?r.rc:null,n=q?q[0]|0:0;if(p.rcn==null)p.rcn=n;else if(n&&n!==p.rcn){p.rcn=n;try{views.dungeon.coop.rcPull(p,q[1],q[2]|0)}catch(e){console.warn(e)}}}")
rep("if(rcOut)o.rc=rcOut;","if(MPR)o.rc=MPR;")
rep("if(P.gather)o.ga=1;const c=views.dungeon.CP;","if(P.gather)o.ga=1;if(rch&&!rch.go)o.rd=1+Math.round(rch.c.t*10);const c=views.dungeon.CP;")
rep("p.ga=!!r.ga;","p.ga=!!r.ga;p.rdt=r.v==='dungeon'?N1(r.rd||0,0,200):0;")

# ---------- 7. звуки ----------
rep("  roar:o=>{const k=o&&o.k,","""  // свиток возврата: начало, счёт секунд, обрыв, столб света
  read:()=>{[392,587,784].forEach((f,i)=>tone(f,'sine',.45,1.5,.07,f*1.005,i*.12));noise('highpass',3800,.7,.05,.4,.1);noise('bandpass',900,1.2,.3,1.1,.08,2400)},
  readt:o=>{const f=440*Math.pow(2,[0,2,4,7,9,12,14,16,19][(o&&o.n||0)%9]/12);tone(f,'sine',.02,.7,.075);tone(f*2,'triangle',.01,.3,.02)},
  readx:()=>{tone(520,'triangle',.01,.4,.12,140);tone(390,'sine',.01,.5,.12,90);noise('bandpass',1800,1.2,.01,.25,.2,300)},
  recall:()=>{[392,494,587,784,988].forEach((f,i)=>tone(f,'sine',.08,1.1,.09,f*1.5,i*.05));noise('bandpass',300,1.1,.25,.9,.4,5200);tone(60,'sine',.02,.9,.5,180)},
  // печать рока растёт две секунды и бьёт
  doom:()=>{tone(233,'sawtooth',.05,.5,.05,220,0,drive);tone(110,'sine',1.9,.25,.26,440);tone(165,'triangle',1.9,.25,.07,660);noise('bandpass',300,3,1.8,.3,.16,2600)},
  doomx:()=>{tone(82,'sine',.002,.6,1,26);noise('lowpass',2400,1,.002,.4,.8,90,0,drive);[932,1397,1865].forEach((f,i)=>tone(f,'triangle',.001,.35,.08,f*.5,i*.03))},
  // обряд босса: щит встал, опора рухнула, щит разбит, удар по залу
  shon:()=>{tone(98,'sawtooth',.6,1.1,.16,196,0,drive);tone(147,'sine',.6,1.2,.2,294);noise('bandpass',400,2,.5,1.1,.22,2800);noise('lowpass',240,1,.05,1,.7,60,0,drive)},
  totx:()=>{noise('lowpass',1800,1,.002,.45,.9,120,0,drive);tone(120,'sine',.002,.35,.7,38);for(let i=0;i<6;i++)noise('bandpass',rnd(700,2600),3,.002,.08,.3,null,.04+i*.055)},
  shbrk:()=>{[1318,1760,2349,2960].forEach((f,i)=>tone(f,'triangle',.001,.5-.07*i,.09,f*.6,i*.025));noise('highpass',3000,.7,.002,.6,.4);tone(55,'sine',.005,.9,.9,28);noise('lowpass',900,1,.01,.7,.6,70,0,drive)},
  ruin:()=>{tone(44,'sine',.01,1.5,1.1,20);tone(66,'sawtooth',.02,1.2,.3,30,0,drive);noise('lowpass',1600,1,.01,1.4,1,50,0,drive);noise('highpass',4000,.6,.05,.9,.18)},
  roar:o=>{const k=o&&o.k,""")

# ---------- 8. достижение и тексты ----------
rep("['h1','Герой','Победите босса в героическом режиме','hboss',1,800],","['h1','Герой','Победите босса в героическом режиме','hboss',1,800],['ru3','Щит не спас','Разбейте все опоры и сбейте обряд босса 3 раза','ruin',3,300],")
rep("ball:20,h1:10,","ball:20,h1:10,ru3:5,")
rep("d:'В подземелье клавиша R или кнопка «Свиток»: герой возвращается домой, добыча уходит на склад. Пишется у пюпитра писца.'","d:'В подземелье клавиша R или кнопка «Свиток». Герой читает его 8 секунд, потом круг вернёт домой его и до четырёх друзей вместе с добычей. Удар врага или шаг прервёт чтение, свиток останется цел.'")
rep("['s','scroll','#4a5a9a','Свиток возврата: домой вместе с добычей','R']","['s','scroll','#4a5a9a','Свиток возврата: 8 секунд чтения, и все, кто в круге, дома с добычей','R']")
rep("Свиток возврата (R в подземелье) и руна силы (Y): +25% к урону на 60 секунд.","Свиток возврата (R в подземелье): 8 секунд чтения, и все в круге дома. Руна силы (Y): +25% к урону на 60 секунд.")
rep("'Свиток возврата вернёт героя домой вместе с добычей. Его продаёт лавочница Ута.'","'Свиток возврата вернёт героя домой вместе с добычей. Его продаёт лавочница Ута.','Свиток возврата читают восемь секунд. Друзья в круге, до четырёх, вернутся вместе с вами.','На 70% и 30% здоровья босс прячется под щит. Разбейте три опоры, и он останется без защиты.','Рунный круг под ногами: печать рока. Она снимает 30% здоровья, поэтому выйдите из круга сразу.'")
rep("<p>Свиток в любой момент вернёт героя домой вместе с добычей.","<p>Свиток вернёт героя домой вместе с добычей после восьми секунд чтения.")
# ---------- выстрел проходит сквозь закрытый щит: иначе стрелок не достанет опору за спиной босса ----------
rep("if(!hit&&boss&&boss.hp>0&&boss.pos.distanceTo(s.m.position.clone().setY(0))<1.6){if(!s.vis){FCR=s.cr||0;hurtBoss(s.dmg);FCR=0}hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col)}","if(!hit&&!s.gs&&boss&&boss.hp>0&&boss.pos.distanceTo(s.m.position.clone().setY(0))<1.6){if(!s.vis){FCR=s.cr||0;hurtBoss(s.dmg);FCR=0}if(shut()){s.gs=1;s.life=Math.max(s.life,.7);burst(lvl,s.m.position.clone(),boss.bk.core,5,2,2,.09,.35)}else{hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col)}}")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('бой и свиток: готово',len(s))
