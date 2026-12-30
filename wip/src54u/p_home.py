# p_home.py <вход> <выход> : дом: звери, грядки, растения и украшения, у каждой вещи своё дело
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'home')
SRC = open(os.path.join(H, 'home54.js'), encoding='utf-8').read()
def part(a, b):
    i = SRC.index(a) + len(a); return SRC[i:SRC.index(b, i)].lstrip('\n')

d.rep("function golem(BK){", part('//@glob', '//@home') + "function golem(BK){")
d.rep(" let T=0,ember=0,cook=null,", " let NEG=null;\n" + part('//@home', '//@end') + " let T=0,ember=0,cook=null,")

# ---- загон: в калитку можно войти ----
d.cut("  B.one(()=>{for(let i=0;i<5;i++)b(gx-.46+i*.23,.52,-hd+.1,.2,", "  // навес\n", '')
d.rep("lot('p1',6,12,5.5,11,penD(1),{wl:[[5.8,12.2,5.3,11.2],[9,10.2,4.75,5.25]]});lot('p2',13.5,19,5.5,11,penD(2),{wl:[[13.3,19.2,5.3,11.2],[14.8,16,4.75,5.25]]});",
      "lot('p1',6,12,5.5,11,penD(1),{wl:[[5.85,10.36,5.45,5.72],[11.84,12.15,5.45,5.72],[5.85,6.16,5.45,11.15],[11.84,12.15,5.45,11.15],[5.85,12.15,10.8,11.15],[6,8.9,5.7,7.4],[10.9,11.6,8.95,10.35],[6.66,6.94,10.06,10.34],[9,10.2,4.75,5.25]]});"
      "lot('p2',13.5,19,5.5,11,penD(2),{wl:[[13.35,13.61,5.45,5.72],[15.09,19.15,5.45,5.72],[13.35,13.66,5.45,11.15],[18.84,19.15,5.45,11.15],[13.35,19.15,10.8,11.15],[16.1,18.9,5.7,7.4],[13.9,14.6,8.95,10.35],[18.06,18.34,10.06,10.34],[14.8,16,4.75,5.25]]});")
# звери: готовое ждёт хозяина, время идёт и без него
d.rep("const FD2=FARM[t.k||'boar'];if(FD2&&FD2.prod&&t.g>=100&&t.food>30){t.pt=(t.pt||0)+dt;if(t.pt>=FD2.pt){t.pt=0;S.store[FD2.prod]=(S.store[FD2.prod]||0)+1;toast(`${FD2.n}: +1 ${rname(FD2.prod).toLowerCase()}`);renderStore();save()}}}});",
      "if(t.food>30&&farmMake(t,dt)&&t.pd===1)toast({hen:'Курица снесла яйцо, оно лежит в гнезде',cow:'Корову можно подоить',sheep:'Овца обросла, её можно остричь',boar:'Кабан откопал грибы, их можно забрать'}[t.k||'boar'])}});")
d.rep("S.growAt=gNow;S.beds.forEach(", "S.growAt=gNow;if(gdt>20&&penN()>0&&S.tamed.length){const r=gotT(farmAway(gdt-dt));if(r&&gdt>90)toast(`Пока вас не было, во дворе готово: ${r}`,4600)}S.beds.forEach(")
d.rep("a.scale.setScalar(.6+.6*t.g/100);if(u.kid", "a.scale.setScalar((.6+.6*t.g/100)*(t.k==='sheep'&&t.pd>0?1.1:1));farmFx(a);if(u.kid")
d.rep("u.tm+=dt;u.mt-=dt;if(u.mt<=0){const r=Math.random();u.md=hun?", "u.tm+=dt;u.mt-=dt;if(u.hold>0){u.hold-=dt;u.md=3;u.mt=.6;u.fr=0}if(u.mt<=0){const r=Math.random();u.md=hun?")
d.rep("if(k==='hen'&&dh<1.9&&u.fr<=0){", "if(k==='hen'&&dh<1.35&&P.mv>.8&&u.fr<=0&&!(u.hold>0)){")
d.rep("farmPart(a,b,q,u,dt);if(B.tr)farmPart(a,B.tr,q,u,dt);", "farmPart(a,b,q,u,dt);if(B.tr)farmPart(a,B.tr,q,u,dt);if(B.ns)farmPart(a,B.ns,q,u,dt);if(dh<2.2&&!(u.hold>0)&&P.y<.5)farmPart(a,FHER,q,u,dt);")
d.rep("let FVO=6;", "let FVO=6;const FHER={get position(){return P.pos},rotation:{y:0},scale:{x:1},userData:{t:{k:'me'}}};")
# окно загона
d.rep("<b>${g?F.n:t.n}</b>${g?ANT[k]:`растёт, ${Math.round(t.g)}%`}", "<b>${g?F.n:t.n}</b>${g?t.pd>0?`<u class=\"rdy\">готово: ${rname(F.prod).toLowerCase()} ×${t.pd}</u>`:nz(t.food,100)>30?`${PRDV[k][1]} через ${tmS(F.pt-(t.pt||0))}`:'от голода ничего не даёт':`растёт, ${Math.round(t.g)}%`}")
d.rep("Сытая пара взрослых иногда приносит детёныша.</p>`", "Сытая пара взрослых иногда приносит детёныша. Зайдите в калитку: корову можно подоить, овцу остричь, яйца лежат в гнезде.</p>`")
d.rep("[['Кормушка',feedAsk],['Питомцы',()=>petWin(),'ghost'],", "[...(T.some(t=>t.pd>0)?[['Собрать всё',()=>{farmAll();penModal()}]]:[]),['Кормушка',feedAsk,T.some(t=>t.pd>0)?'ghost':''],['Питомцы',()=>petWin(),'ghost'],")
d.rep("const ANT={hen:'несёт яйца',cow:'даёт молоко',sheep:'даёт шерсть',boar:'мясо и шкура'}", "const ANT={hen:'несёт яйца',cow:'даёт молоко',sheep:'даёт шерсть',boar:'находит грибы'}")
d.rep("Сытые звери дают яйца, молоко и шерсть.','Загон']", "Сытые звери дают яйца, молоко и шерсть. В загон можно войти.','Загон']")

# ---- грядки: полив и сбор ----
d.rep("`${nm}: растёт… ${Math.round(t*100)}% · осталось ${fmtT((1-t)*(PLANTS[k]?PLANTS[k][2]:480))}`", "`${nm}: ${bedWet(i)?'растёт':'полить'} · осталось ${fmtT((1-t)*(PLANTS[k]?PLANTS[k][2]:480))}`")
d.rep("  if(t<0){sowWin(i);return}\n  else if(t>=1){const k=S.bedK[i]||'carrot',", "  if(t<0){sowWin(i);return}if(t<1){bedWater(i);return}\n  homeDo(BEDP[i][0],BEDP[i][1],.55,()=>{if(!(S.beds[i]>=1))return;const k=S.bedK[i]||'carrot',")
d.rep("S.beds[i]=-1;S.bedK[i]=null;P.h.userData.cs=.32;burst(sc,new V3(BEDP[i][0],.8,BEDP[i][1]),pl[1],14,2,3,.1,.7);", "S.beds[i]=-1;S.bedK[i]=null;if(S.bedW)S.bedW[i]=0;sfx('gather');burst(sc,new V3(BEDP[i][0],.8,BEDP[i][1]),pl[1],14,2,3,.1,.7);")
d.rep("семена ×${sd2} · травничество +${addXP('herb',20)}`);renderStore();save()}}}));", "семена ×${sd2} · травничество +${addXP('herb',20)}`);renderStore();save()},n=>spl(BEDP[i][0],.75,BEDP[i][1],0x6a4a30,2,.8))}}));")
d.rep("S.beds[j]=0;S.bedK[j]=k;n++;", "S.beds[j]=0;S.bedK[j]=k;if(S.bedW)S.bedW[j]=0;n++;")
d.rep("m.visible=on;if(!on)return;const st=v>=1?2:v>.45?1:0,", "m.visible=on;bedFx(i);if(!on)return;const st=v>=1?2:v>.45?1:0,")
d.rep("[/^Грядка|растёт|собрать урожай/,'sprout']", "[/^Грядка|растёт|полить|собрать урожай/,'sprout']")

# ---- украшения ----
d.rep("function decInter(){for(const t of DIT){const a=t.D.a;if(!a)continue;const o={p:new V3(t.x,0,t.z),r:decR(t.D),dq:t.q,dec:t,act(){DAC[a](t)}};Object.defineProperty(o,'label',{get(){return DLB[a](t)}});inter.push(o)}}",
      "function decInter(){for(const t of DIT){const a=t.D.a,v=t.D.v;if(!a&&!v)continue;const o={p:new V3(t.x,0,t.z),r:a?decR(t.D):Math.min(2.1,decR(t.D)),dq:t.q,dec:t,act(){(a?DAC:DVA)[a||v](t)}};Object.defineProperty(o,'label',{get(){return(a?DLB:DVL)[a||v](t)}});"
      "if(v==='lie')Object.defineProperty(o,'off',{get(){return DIT.some(q=>q!==t&&q.D.in&&!q.D.up&&rHit(q.F,[t.x-.5,t.x+.5,t.z-.3,t.z+.3],0))}});inter.push(o)}}")
d.rep("lie:D.a==='lie',vis}", "lie:D.a==='lie'||D.v==='lie',vis}")
d.rep("t.main=mk(k,k==='flag'?C.col:0,k==='appl'&&!t.rp?1:0);", "t.main=mk(k,k==='flag'?FLC[v%FLC.length]||C.col:0,k==='appl'?t.rp?0:1:PCD[k]==='lamp'?v?1:0:k==='garl'||k==='topi'?v%4:0);")
d.rep("const g=(t.D.g||[]).slice(),h=(t.D.h||[]).slice();if(t.k==='braz')", "const[g,h]=decLit(t);if(t.k==='braz')")
d.rep("if(NYR)nyDecor(k,v,h,g);G=pgeo(", "if(NYR)nyDecor(k,v,h,g);if(bi)decVar(k,bi,v,h,g);G=pgeo(")
d.rep("function decG(k,c,bi){", """// погашенный свет темнеет, у гирлянды меняются огни
function decVar(k,b,v,h,g){const off=PCD[k]==='lamp'||k==='garl'&&b===3;if(!off&&k!=='garl')return;if(off){for(const q of[...g.m.values(),...h.m.values()])v.s(q[0],q[1],q[2],hMix(q[3],0x241c30,k==='flamp'?.42:.6));g.m.clear();h.m.clear();return}
 const P=b===1?[0xffc24a,0xfff2c8]:[0x7ad0ff,0xeefaff],lu=c=>(c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11;for(const q of[...g.m.values()])g.s(q[0],q[1],q[2],lu(q[3])>206?P[1]:P[0])}
function decG(k,c,bi){""")
d.cut(" topi:{f(v,h,g,r){", " rose:{hv:1,", """ topi:{f(v,h,g,r,c,bi){const T=TN(0xb8643a),LC=(y,R)=>(X,Y,Z,q)=>q>.86&&HN(X,Y,Z)<.16?null:Y>y+R*.5?(HN(X,Y,Z)<.4?DLV[4]:DLV[2]):Y<y-R*.5?DLV[3]:HN(X>>1,Y>>1,Z>>1)<.32?DLV[1]:DLV[0],E=(x,y,z,a,b,e)=>ELL(v,x,y,z,a,b||a,e||a,LC(y,b||a));
  dCyl(v,0,0,0,9,y=>4.6+y*.32+(y>6?.9:0),(x,y,z,d,k)=>y>6?(d<k-2&&y>7?0x4a3022:T.l):x<-2?T.s:T.b);hB(v,-1,8,-1,2,bi===3?5:bi===1?6:32,2,DK.b);
  if(bi===1){dCyl(v,0,0,11,48,y=>9.2*Math.pow(1-(y-11)/37,.8)+.8,(x,y,z,d,k)=>d>k-1&&HN(x,y,z)<.13?null:x+z>k*.6?(HN(x,y,z)<.4?DLV[4]:DLV[2]):x+z<-k*.7?DLV[3]:HN(x>>1,y>>1,z>>1)<.32?DLV[1]:DLV[0]);return}
  if(bi===2){for(let i=0;i<=34;i++){const a=i*.42,k=i/34,R=6.2*(1-k*.72);E(Math.cos(a)*R*.62,13+i*.98,Math.sin(a)*R*.62,3.6-k*1.5,2.5-k*.6)}E(0,48,0,2.6);return}
  if(bi===3){E(0,18,0,8.4,8.6,7.6);E(0,31.5,2,6,5.6,5.8);E(0,14.5,-7.6,3,3,2.6);for(const s of[-1,1]){LCK(v,[[s*2.8,35,1],[s*3.6,41,.4],[s*4.6,48,-.6]],2.3,1.5,(t,x,y,z)=>t>.2&&t<.85&&z>1&&HN(x,y,z)<.8?DLV[4]:HN(x,y,z)<.35?DLV[1]:DLV[0]);E(s*4.4,11,5.6,2.8,2.4,3.4);E(s*4.6,20,6,2.2,3,2.4);hB(v,s>0?2:-4,32,7,2,2,1,0x2a1c14)}hB(v,-1,30,8,2,1,1,0xd87a8a);return}
  for(const[y,R]of[[17,8.4],[30,6.2],[40,4.2]])ELL(v,0,y,0,R,R*.96,R,LC(y,R));ELL(v,0,45.4,0,1.6,1.8,1.6,DLV[4])}},
""")
d.rep("DM.r,k==='appl'?(st?now:now-APLH):0]", "DM.r,k==='appl'||PCK[k]?(st?now:0):0]")
d.rep("   if(t.fl){if(d<fir&&!far)fir=d;", "   if(PCD[k]==='pick'&&!far&&d<13&&ch(.6)&&pckL(t.q)<=0)burst(sc,new V3(t.x+rnd(-.6,.6)*Math.min(1,t.D.w),t.y+rnd(.5,1.5),t.z+rnd(-.3,.45)),0xffe890,1,.1,.7,.055,.9,-.1);\n   if(t.fl){if(d<fir&&!far)fir=d;")
d.rep("if(t.k==='pond'&&t.fs)t.fs.forEach((f,i)=>{const s=i%2?-1:1,w=T*(.34+i*.07)*s+i*2.1,rx=1.02-i*.16,rz=.62-i*.12;", "if(t.k==='pond'&&t.fs)t.fd=Math.max(0,(t.fd||0)-dt),t.fq=lerp(t.fq||0,t.fd>0?1:0,Math.min(1,dt*2)),t.fs.forEach((f,i)=>{const s=i%2?-1:1,w=T*(.34+i*.07)*s+i*2.1,fk=1-.66*t.fq,rx=(1.02-i*.16)*fk,rz=(.62-i*.12)*fk;")
d.rep("dThrow=(a,b,c,fn)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.04),", "dThrow=(a,b,c,fn,s)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(s||.12,s||.12,s||.04),")

# ---- кадр: наклон, ближайшее дело, калитки ----
d.rep("placeHero(sc);animHero(P.h,dt,mv,false);decSeatPose();", "placeHero(sc);animHero(P.h,dt,mv,homeTick(dt));decSeatPose();gateFx(dt);")
d.rep("P.seat?SEATI:nearest(inter)||petNear();", "P.seat?SEATI:homeNear();")
d.rep("leave(){seatEnd();decOff();", "leave(){HAC=null;seatEnd();decOff();")
# окно «Ваш дом готов» ждёт, пока игрок не закончит ставить
d.rep("if(first)setTimeout(()=>{if(cur===views.home&&!paused)modal('Ваш дом готов',", "if(first)setTimeout(function w(){if(cur!==views.home)return;if(paused||DM){setTimeout(w,700);return}modal('Ваш дом готов',")
d.rep("</style>", ".qbd .rdy{text-decoration:none;color:#9be08a}\n</style>")
d.save(sys.argv[2])
