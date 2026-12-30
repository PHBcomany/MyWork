# p_lvl.py <вход> <выход> : медленные уровни до 100, очко таланта раз в 3 уровня, новые таланты, сила врагов и боссов по глубине
import sys
D='/tmp/qa/town/src51/'; s=open(sys.argv[1],encoding='utf-8').read(); src=lambda n:open(D+n,encoding='utf-8').read().rstrip('\n')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(a[:130],c); s=s.replace(a,b)
# ---------- 1. кривая опыта и очки талантов ----------
i=s.index("// Кривая опыта: медленный рост"); j=s.index("// таланты\nconst GEN=[",i); s=s[:i]+src('lvl.js')+"\n"+s[j:]
rep("const talSpent=()=>Object.values(S.tal||{}).reduce((a,b)=>a+b,0),talFree=()=>talEarned(S.lv)+(S.trn||0)-talSpent();\n","")
rep("function TALS(){",src('tal.js')+"\nfunction TALS(){")
rep("let v=encV(k)+bstV(k);if(!S.tal)return v;","let v=encV(k)+bstV(k)+(k==='dmgp'||k==='hpp'?lvB():0);if(!S.tal)return v;")
rep("aoep:'burst',foodp:'pot'};","aoep:'burst',foodp:'pot',bossd:'trophy',low:'shield',kheal:'heart',kmana:'orb',stund:'burst',thorn:'armor',regp:'sun',first:'bolt',far:'bolt',petd:'leaf',burn:'bolt',luck:'coin',gsp:'pick',rcdr:'rune',elt:'flask',sight:'tower'};")
rep("lv:1,hxp:0,tal:{},feeder:0,","lv:1,tv:1,hxp:0,tal:{},feeder:0,")
rep("Очко за каждый уровень и за тренировку в оплоте класса. Нижние таланты открываются, когда вложено достаточно в верхние.","${talNext(S.lv||1)?`Очко таланта даётся раз в ${TALENT_EVERY} уровня, следующее на ${talNext(S.lv||1)} уровне`:'Все очки за уровни получены'}. Ещё очки даёт тренировка в оплоте класса. Каждый уровень прибавляет 0,5% урона и здоровья.${talPool()>talEarned(S.lv||1)+(S.trn||0)+(S.tb||0)?' Очки из прежних версий сохранены, новые добавятся, когда уровень их догонит.':''}")
rep("function renderInv(){const el=$('#invb'),t=gstats();","function renderInv(){const el=$('#invb'),t=gstats();$('#inv').classList.toggle('wtal',invTab==='tal');")
rep(".tal{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:14px}",".tal{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:14px;align-items:start}@media(max-width:1299px){.tal{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:1300px){#inv.wtal .ibox{width:min(1440px,96vw)}}@media(max-width:700px){.tal{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:480px){.tal{grid-template-columns:1fr!important}}")
rep("aspect-ratio:1}.tal{grid-template-columns:1fr}}","aspect-ratio:1}.tal{grid-template-columns:repeat(3,minmax(0,1fr))}.tal .br{padding:9px 8px 10px;border-radius:12px}.tn{padding:8px 8px;gap:8px;grid-template-columns:40px 1fr}.tic{width:40px;height:40px}.brh{font-size:17px}.tn .ttx b{font-size:14px;line-height:1.2}.tn .ttx span{font-size:12px;line-height:1.3}}")
rep("trnCap=()=>1+Math.floor((S.lv||1)/2);","trnCap=()=>1+Math.floor((S.lv||1)/10);")
rep("const tn=S.trn||0,cap=trnCap(),","const tn=S.trn||0,cap=Math.max(tn,trnCap()),")
rep("Лимит растёт с уровнем героя.</p>","Ещё одна тренировка открывается каждые 10 уровней героя.</p>")
# достижения за уровни
rep("['l20','Ветеран','Достигните 20 уровня','lv',20,800],","['l20','Ветеран','Достигните 20 уровня','lv',20,800],['l35','Закалённый','Достигните 35 уровня','lv',35,1000],['l50','Гроза глубин','Достигните 50 уровня','lv',50,1500],['l75','Живая легенда','Достигните 75 уровня','lv',75,2200],['l100','Вершина','Достигните 100 уровня','lv',100,4000],")
rep("l20:12,m1000:3,","l20:12,l35:14,l50:18,l75:24,l100:40,m1000:3,")
# лавки: вещи по глубине, до которой герой дошёл, а не по одному уровню
rep("const L=Math.max(1,S.lv||1);S.stock=","const L=Math.max(1,Math.min(S.lv||1,(S.best||0)+3));S.stock=")
# ---------- 2. глубина: здоровье и урон врагов, броня, боссы ----------
rep(" function addFoe0(t,p,alerted){const D=t==='tot'?totD():MOB[t],o=MAKE[t](),s=1+.3*(F-1);",src('lvfx.js')+"\n function addFoe0(t,p,alerted){const D=t==='tot'?totD():MOB[t],o=MAKE[t](),s=FHP(F);")
rep("dmg:D.dmg*1.5*(1+.17*(F-1))*DMX()","dmg:D.dmg*1.5*FDM(F)*DMX()*(F%10?1:.7)")
# помощники босса слабее обычных врагов: иначе половина боя уходит на них
rep("const HPM=4*HPX(),e={o,t,D,","const HPM=(F%10?4:1.7)*HPX(),e={o,t,D,")
rep("(9000+1350*f)*HPX()","bossHP(f)*HPX()",2)
rep("d*=m.def*(50/(50+gstats().arm))*","d*=m.def*armK(F)*")
rep("const gearMul=()=>1+gstats().dmg/40+tal('dmgp')/100;","const gearMul=()=>(1+gstats().dmg/40)*(1+tal('dmgp')/100);")
rep("const critCh=()=>.1+(gstats().crit+tal('crit')+(wkT().crit||0))/100;","const critCh=()=>Math.min(.75,.1+(gstats().crit+tal('crit')+(wkT().crit||0))/100);")
rep("const BR=(b.rage?3:1)*1.4,","const BR=(b.rage?3:1)*1.4*BDX(F),")
rep(",BR=b.rage?3:1;",",BR=(b.rage?3:1)*BDX(F);")
rep("hurtP((18+F)*(b.rage?3:1))","hurtP((18+F)*(b.rage?3:1)*BDX(F))")
rep("hurtP((30+F*1.5)*(b.rage?3:1)*1.4)","hurtP((30+F*1.5)*(b.rage?3:1)*1.4*BDX(F))")
rep("'rock',16+F)","'rock',(16+F)*BDX(F))",2)
rep("'pool',4+F*.3,","'pool',(4+F*.3)*BDX(F)*.7,",2)
rep("hurtP(3+F*.3,'lava')","hurtP((3+F*.3)*BDX(F)*.7,'lava')")
rep("hurtP(3+F*.25,'lava')","hurtP((3+F*.25)*BDX(F)*.4,'lava')")
# ---------- 3. опыт ----------
rep("heroXP(e.max/4,1);","heroXP(foeXP(e),1);if(lvLow(F)<.7)tip1('lowxp','Этот этаж ниже уровня героя, опыта здесь меньше. Спускайтесь глубже');{const q=tal('kheal'),w=tal('kmana');if(q&&!P.dead)P.hp=Math.min(P.max,P.hp+P.max*q/100);if(w)P.mp=Math.min(P.mmax||100,(P.mp||0)+(P.mmax||100)*w/100)}")
rep("heroXP(300,1);","heroXP(bossXP(),1);")
# ---------- 4. новые таланты в бою ----------
rep("function hurtFoe(e,d){if(e.hp<=0)return;","function hurtFoe(e,d){if(e.hp<=0)return;d*=tgM(e);")
rep("if(tal('leech')&&!P.dead)P.hp=Math.min(P.max,P.hp+d*tal('leech')/100);","if(tal('leech')&&!P.dead)P.hp=Math.min(P.max,P.hp+Math.min(P.max*.04,d*tal('leech')/100));",2)
rep("aggro(e,P);floater(e.pos,Math.round(d)+(crit?'!':''),crit?'crit':'');\n","aggro(e,P);if(!e.D.tot&&Math.random()*100<tal('burn'))ignite(e,d);floater(e.pos,Math.round(d)+(crit?'!':''),crit?'crit':'');\n")
rep("if(boss.vuln>0)d*=1.3;d*=boss.bdr||1;","if(boss.vuln>0)d*=1.3;d*=(boss.bdr||1)*tgM(boss,1);if(Math.random()*100<tal('burn'))ignite(boss,d);")
rep("*(1-stat(3)*.02);P.hp-=d;","*(1-stat(3)*.02);if(!raw&&P.hp<P.max*.34)d*=1-Math.min(60,tal('low'))/100;P.hp-=d;if(src&&src.D&&src.hp>0)thornHit(src);")
rep("hurtP(e.dmg)","hurtP(e.dmg,e)",2)
rep("hurtP(e.dmg*1.5)","hurtP(e.dmg*1.5,e)")
rep("if(P.gather){const g=P.gather;g.t+=dt;","if(P.gather){const g=P.gather;g.t+=dt*(g.it.rv?1:1+tal('gsp')/100);")
rep("P.cd[i]=s[2]*(1-tal('cdr')/100);","P.cd[i]=s[2]*(1-Math.min(50,tal('cdr'))/100);")
rep("if(tg===boss)hurtBoss(D.dmg());else{hurtFoe(tg,D.dmg()*mods().atk*","const pd=D.dmg()*(1+.015*((S.lv||1)-1))*(1+tal('petd')/100);if(tg===boss)hurtBoss(pd);else{hurtFoe(tg,pd*mods().atk*")
rep("SEEN.set(CO.fk,seenA);","SEEN.set(CO.fk,seenA);if(hole>=0&&tal('sight'))for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)seenA[hole+j*N+i]=1;")
rep("boostTick(dt);auraTick(dt);","boostTick(dt);auraTick(dt);talTick(dt);")
rep("function clear(){clearParts();AUR.clear();","function clear(){clearParts();AUR.clear();BRN.clear();")
rep("if(b.r)P.rcd=RCD;if(b.t){if(b.r)P.rune={k,t:b.t,m:b.m||1};else P.elx={k,t:b.t}}","if(b.r)P.rcd=RCD-tal('rcdr');if(b.t){if(b.r)P.rune={k,t:b.t,m:b.m||1};else P.elx={k,t:b.t*(1+tal('elt')/100)}}")
rep("Между рунами ${RCD} секунд.","Между рунами ${RCD-tal('rcdr')} секунд.")
# ---------- 5. новый уровень: золотой столб света, его видят и друзья ----------
rep(" function boostFx(H,k){const b=BST[k];"," function boostFx(H,k){if(k==='lvl'){if(!lvl)return;const me=H===P,g=new THREE.Group(),a=runeMesh('recall',0xffd25a),s=shaft(0xffe49a,.01);g.add(a,s);g.userData._cr=1e9;addFx(g,1.7,(o,t)=>{o.position.set(H.pos.x,GH(H.pos.x,H.pos.z)+.06,H.pos.z);const e=1-Math.pow(1-Math.min(1,t*2.2),3),f=t<.5?1:1-(t-.5)/.5;a.scale.setScalar(Math.max(.01,2.1*e));a.rotation.y=t*2;a.material.opacity=f;s.scale.set(1.1,.2+1.1*e,1.1);s.material.opacity=.6*f});wave(H.pos.clone().setY(0),3.4,0xffd25a,.7);burst(lvl,H.pos.clone().setY(.6),0xffe08a,30,2.2,5.4,.12,1.2,-1);lightHit(0xffe0a0,2.2,.6);if(me){CO.push('ru','lvl');CO.now=1}else floater(H.pos.clone().add(new V3(0,1,0)),'Новый уровень!','crit');return}const b=BST[k];")
rep("if(Object.keys(BST).includes(k)&&p.h&&k!=='mapsc')boostFx(p,k);return}","if((k==='lvl'||Object.keys(BST).includes(k))&&p.h&&k!=='mapsc')boostFx(p,k);return}")
# ---------- 6. восстановление здоровья считается от его запаса, иначе на глубине оно ничего не значит ----------
rep("P.hp+dt*3);if(!P.dead)P.hp=Math.min(P.max,P.hp+m.regen*dt)}","P.hp+dt*Math.max(3,P.max*.018));if(!P.dead)P.hp=Math.min(P.max,P.hp+m.regen*dt*Math.max(1,P.max*.005))}")
rep("['Свет в крови','Восстанавливает 2 ед. в секунду','regen',2]","['Свет в крови','Восстанавливает 1% здоровья в секунду','regen',2]")
rep("['Тёплый свет','Восстанавливает 3 ед. в секунду','regen',3]","['Тёплый свет','Восстанавливает 1,5% здоровья в секунду','regen',3]")
rep("f.eff==='regen'?`+${f.val} здоровья в секунду`","f.eff==='regen'?`+${String(f.val/2).replace('.',',')}% здоровья в секунду`")
rep("views.dungeon={coop,","views.dungeon={coop,__bal:()=>({arm:armK(F),gm:gearMul(),db:dmgBase(),at:mods().atk,df:mods().def}),")
# один удар босса в обычном режиме снимает не больше трети здоровья
rep("if(!raw&&P.hp<P.max*.34)d*=1-Math.min(60,tal('low'))/100;P.hp-=d;","if(!raw&&P.hp<P.max*.34)d*=1-Math.min(60,tal('low'))/100;if(!raw&&F%10===0&&!HEROIC)d=Math.min(d,P.max*.33);P.hp-=d;")
# ярость через семь минут, а не через шесть: здоровья у боссов стало больше
rep("Math.ceil(boss.en==null?360:boss.en)","Math.ceil(boss.en==null?420:boss.en)")
rep("const en=num(b[7],0,360)","const en=num(b[7],0,420)")
rep("Math.ceil(b.en==null?360:b.en)","Math.ceil(b.en==null?420:b.en)")
rep("{en:b.en==null?360:b.en,so:16","{en:b.en==null?420:b.en,so:16")
# Костяной Король поднимает по одному мертвецу, в третьей фазе по двое: иначе жрец и бард не успевают до самого босса
rep("if(foes.filter(e=>e.summ).length<4)for(let k=0;k<2;k++){const e=addFoe(pick(['skel','ghoul'])","if(foes.filter(e=>e.summ).length<3)for(let k=0;k<(ph===3?2:1);k++){const e=addFoe(pick(['skel','ghoul'])")
# лужи не ложатся под самого босса: бойцу ближнего боя всегда есть где встать
rep("function addZone(p,r,tele,kind,dmg,life,who,loc){if(CO.own","function addZone(p,r,tele,kind,dmg,life,who,loc){if(kind==='pool'&&!loc&&boss&&!boss.dead){const v=p.clone().sub(boss.pos).setY(0),L=v.length();if(L<4.3){if(L<.1)v.set(1,0,0);v.setLength(4.3);const q=boss.pos.clone().add(v).setY(0);if(cell(q.x,q.z))p=q}}if(CO.own")
# помощники босса лечат только босса, не убегают и не копятся: погоня за ними съедала половину боя
rep("if(D.healer){e.hcd=","if(D.healer&&F%10){e.hcd=")
rep("else if(d<4)[mx,mz]=awayDir(e,dir)","else if(d<4&&F%10)[mx,mz]=awayDir(e,dir)")
rep("else if(Math.random()<.45){e.flee=1.4;","else if(F%10&&Math.random()<.45){e.flee=1.4;")
rep("if(b.ad<=0&&ph>1&&foes.filter(e=>e.summ).length<3)","if(b.ad<=0&&ph>1&&foes.filter(e=>e.summ&&e.hp>0).length<2)")
# новый уровень друга меняет только подпись: раньше заново собиралась вся модель, и свет уровня пропадал
rep("lv=Math.max(1,Math.min(99,r.lv|0));if(typeof r.ap==='string'&&r.ap.length<1500)p.ap=r.ap;const key=ci+'|'+nm+'|'+lv+'|'+(p.ap||'');","lv=Math.max(1,Math.min(MAXLV,r.lv|0));if(typeof r.ap==='string'&&r.ap.length<1500)p.ap=r.ap;const key=ci+'|'+nm+'|'+(p.ap||''),lb=nm+' · '+CL[ci].n+' '+lv;")
rep("if(p.key!==key){p.key=key;junk(p);p.lbl=nm+' · '+CL[ci].n+' '+lv}","if(p.key!==key){p.key=key;junk(p)}if(p.lbl!==lb){p.lbl=lb;relb(p)}")
rep("  function junk(p){drop(p);","  function relb(p){if(!p.lb)return;if(p.lb.parent)p.lb.parent.remove(p.lb);p.lb.material.map.dispose();p.lb.material.dispose();p.lb=null;if(p.h){p.lb=label(p.lbl,'#bfe8ff');p.h.add(p.lb)}}\n  function junk(p){drop(p);")
# ---------- старые герои: таланты сброшены один раз, об этом говорит окно ----------
rep("if(v!=='create'&&S){C=CL[S.c];const ch=DB.chars[DB.cur];","if(v!=='create'&&S){C=CL[S.c];talMig();const ch=DB.chars[DB.cur];")
rep("setTimeout(()=>{try{dailyRoll();achCheck();updJDot();","setTimeout(()=>{try{talHello();dailyRoll();achCheck();updJDot();")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('уровни: готово',len(s))
