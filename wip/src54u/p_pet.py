# p_pet.py <вход> <выход> : питомцы: виды, окрасы, выбор спутника, гибель навсегда
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'pet')
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()

# ---- модели ----
# волк-питомец: стоячие уши без высунутого языка, цвет глаз свой
d.rep("eye=0xffc02e,X={}){const XP=X.pet,", "eye=0xffc02e,X={}){const XP=X.pet,UPE=X.up,EYC=X.ey||0x5a341e,EGL=X.gl,")
d.rep("  if(XP){hB(v,-1,-3,11,2,1,3,0xe07a86);hB(v,-1,-6,13,2,3,1,0xf09aa2)}else for(const x of[-3,2])", "  if(XP&&!X.up){hB(v,-1,-3,11,2,1,3,0xe07a86);hB(v,-1,-6,13,2,3,1,0xf09aa2)}else if(!XP)for(const x of[-3,2])")
d.rep("of XP?[[2,3,0x5a341e],[3,3,0x5a341e],[2,4,0x1c100c],[3,4,0x1c100c],[2,5,0xffffff],[3,5,0x1c100c]]:", "of XP?[[2,3,EYC],[3,3,EYC],[2,4,0x1c100c],[3,4,0x1c100c],[2,5,0xffffff],[3,5,0x1c100c]]:")
d.rep("while(!v.has(X(x),y,z))z--;(XP?v:g).s(X(x),y,z,q)}", "while(!v.has(X(x),y,z))z--;(XP&&!(EGL&&y===3)?v:g).s(X(x),y,z,q)}")
d.rep("   if(XP){for(let j=0;j<8;j++){const w=[3,4,4,4,4,4,3,2][j];", "   if(XP&&!UPE){for(let j=0;j<8;j++){const w=[3,4,4,4,4,4,3,2][j];")
# медведь: окрас и панда
d.rep("function bear(){const[R,bd,u,J,dr]=BRIG(),F=TN(0x85593a),D=TN(0x5e3d28),L=TN(0xc79c70),NS=0x1c1418,CW=TN(0xe8dcc0);",
      "function bear(K){const[R,bd,u,J,dr]=BRIG(),F=TN(K?K[1]:0x85593a),D=TN(K?K[2]:0x5e3d28),L=TN(K?K[3]:0xc79c70),NS=0x1c1418,CW=TN(0xe8dcc0),Q=K&&K[5]?TN(K[5]):0,LG=Q||F,LD=Q||D;")
d.rep("FFR(v,2,12,B,1.2,15,6,(x,y,z,X,Y)=>Y>.5?(z<1?D.s:D.b):Y<-.6?L.s:z<1?F.s:F.l);FFR(v,-9,-7,B,.9,14,5,(x,y,z,X,Y)=>Y>.6?D.b:Y<-.6?null:F.s);\n  COLR(v,11,()=>[0,20.4,7.2,8,2.6],0xc03a3a)}",
      "FFR(v,2,12,B,1.2,15,6,(x,y,z,X,Y)=>Q?(z>9?F.b:z<3?Q.s:Q.b):Y>.5?(z<1?D.s:D.b):Y<-.6?L.s:z<1?F.s:F.l);FFR(v,-9,-7,B,.9,14,5,(x,y,z,X,Y)=>Y>.6?D.b:Y<-.6?null:F.s);\n  COLR(v,11,()=>[0,20.4,7.2,8,2.6],K?K[4]:0xc03a3a)}")
d.rep("const fl=v=>{LAY(v,-6,4,PF([[-6,3.1,3.3],[-1,4,4.6],[4,3.2,4]],2.6),PL2(F));LAY(v,-10,-6,PF([[-10,3.2,3.3,.2],[-6,3.1,3.3]],2.8),(x,y,z)=>y<-8?D.b:y===-8&&(x&1)?D.b:F.s)},",
      "const fl=v=>{LAY(v,-6,4,PF([[-6,3.1,3.3],[-1,4,4.6],[4,3.2,4]],2.6),PL2(LG));LAY(v,-10,-6,PF([[-10,3.2,3.3,.2],[-6,3.1,3.3]],2.8),(x,y,z)=>y<-8?LD.b:y===-8&&(x&1)?LD.b:LG.s)},")
d.rep("[4,3.4,4.6,.4]],2.6),PL2(F));LAY(v,-10,-6,PF([[-10,3.1,3.2,-.2],[-6,3,3.2,-.8]],2.8),(x,y,z)=>y<-8?D.b:y===-8&&(x&1)?D.b:F.s)},",
      "[4,3.4,4.6,.4]],2.6),PL2(LG));LAY(v,-10,-6,PF([[-10,3.1,3.2,-.2],[-6,3,3.2,-.8]],2.8),(x,y,z)=>y<-8?LD.b:y===-8&&(x&1)?LD.b:LG.s)},")
d.rep("(x,y)=>y===-12?D.s:D.b);for(const x of[-3,-1,1])hB(v,x,-12,5,1,1,2,CW.b),hB(v,x,-11,4,1,1,1,D.l);", "(x,y)=>y===-12?LD.s:LD.b);for(const x of[-3,-1,1])hB(v,x,-12,5,1,1,2,CW.b),hB(v,x,-11,4,1,1,1,LD.l);")
d.rep("for(let x=2;x<6;x++)for(let y=1;y<6;y++)hFr(v,X(x),y,F.l);hFr(v,X(3),6,D.b);hFr(v,X(4),6,D.b);", "for(let x=2;x<6;x++)for(let y=Q?0:1;y<6;y++)hFr(v,X(x),y,Q?Q.b:F.l);hFr(v,X(3),6,Q?F.b:D.b);hFr(v,X(4),6,Q?F.b:D.b);")
d.rep("v.s(X(5+i),6+j,1-z,z===0&&d<1.75&&j>0?L.s:z===0?F.s:D.b)}}}\n  HEYE(v,3,2)},1,.07);", "v.s(X(5+i),6+j,1-z,Q?(z===0&&d<1.75&&j>0?Q.l:Q.b):z===0&&d<1.75&&j>0?L.s:z===0?F.s:D.b)}}}\n  HEYE(v,3,2)},1,.07);")
# вепрь: окрас, ошейник, у рудного светятся кристаллы на загривке
d.rep("function boar(kid){const[R,bd,u,J,dr]=BRIG(),F=TN(kid?0xb87a48:0x7c543a),D=TN(kid?0x80502f:0x4a3322),L=TN(kid?0xeccf9c:0xa98560),",
      "function boar(kid,K){const[R,bd,u,J,dr]=BRIG(),F=TN(K?K[1]:kid?0xb87a48:0x7c543a),D=TN(K?K[2]:kid?0x80502f:0x4a3322),L=TN(K?K[3]:kid?0xeccf9c:0xa98560),")
d.rep(" dr(bd,v=>{LAZ(v,-12,10,B,FUR3(D,F,L,.62,-.6));", " dr(bd,(v,g)=>{LAZ(v,-12,10,B,FUR3(D,F,L,.62,-.6));")
d.rep("hB(v,-1,y,z-1,2,n,2,D.s);hB(v,-1,y+n,z-2,2,1,2,D.b)}},1,.08);\n u.st=8/24;", "hB(v,-1,y,z-1,2,n,2,D.s);hB(v,-1,y+n,z-2,2,1,2,D.b)}if(K){COLR(v,9,()=>[0,14.4,7,7.6,2.6],K[4]);if(K[6])for(const[x,y,z,a,l]of[[2.4,20,5,.35,8],[-2.6,19.6,2,-.4,7],[2.2,18.8,-2,.3,6.4],[-2,18.4,-5,-.32,5.6],[.4,19,8,0,6]])CRY(g,x,y,z,a,1,-.3,l*.62,1.5,t=>t>.8?0xfff2c0:hMix(0xd8741a,K[6],Math.min(1,t*1.3)))}},1,.08);\n u.st=8/24;")
d.rep("// готовое тело вида хранится одно, копия стоит доли миллисекунды\n", rd('petm54.js') + "// готовое тело вида хранится одно, копия стоит доли миллисекунды\n")
d.rep("beastOf=(k,kl=1)=>{let p=BEAP.get(k);if(!p)BEAP.set(k,p=rigBake(BEAF[k]()));return rigCopy(p,kl)};", "beastOf=(k,kl=1)=>{let p=BEAP.get(k);if(!p)BEAP.set(k,p=rigBake(BEAF[k]()));return rigCopy(p,kl)},petOf=(k,c,kl)=>{if(!PETM[k])k='wolf';c=PETC[k][c]?c:0;const q='@'+k+c;if(!BEAF[q])BEAF[q]=()=>petMk(k,c);return beastOf(q,kl)};")
# ---- данные, старые сохранения ----
PT = rd('pet54.js')
def part(a, b):
    i = PT.index(a) + len(a); return PT[i:PT.index(b, i)].lstrip('\n')
HEAD_AT = PT.index('// в S.cpet тот, кто идёт с героем')
DATA = PT[HEAD_AT:PT.index('//@dungeon')]
HM = rd('peth54.js')
def hpart(a, b):
    i = HM.index(a) + len(a); return HM[i:HM.index(b, i)].lstrip('\n')
DATA += '// ===== Повадки питомцев: одинаковы в подземелье, дома и в окне =====\n' + '\n'.join(l[1:] if l.startswith(' ') else l for l in part('//@pose', '//@upd').split('\n')) + hpart('//@glob', '//@yard')
d.rep("// готовое тело вида хранится одно, копия стоит доли миллисекунды\n", DATA + "// готовое тело вида хранится одно, копия стоит доли миллисекунды\n")
# виды питомцев нужны уже при первом чтении сохранения, поэтому таблица стоит до него
d.rep("function accNorm(){const old=", PT[:HEAD_AT] + "function accNorm(){const old=")
d.rep("function accNorm(){const old=", "function accNorm(){for(const c of Array.isArray(DB.chars)?DB.chars:[])if(c&&c.S&&typeof c.S==='object')petNorm(c.S);const old=")
d.rep("tamed:[],gear:{w:0,a:0}", "tamed:[],pets:[],gear:{w:0,a:0}")
d.rep("if(s.cpet)a.own.pet=1;", "if(s.cpet||(s.pets||[]).length)a.own.pet=1;")
d.rep("if(s.cpet)own.pet=1;if(s.kOwned)own.cook=1}", "if(s.cpet||Array.isArray(s.pets)&&s.pets.length)own.pet=1;if(s.kOwned)own.cook=1}")

# ---- подземелье: спутник ----
d.cut(" const CPD={wolf:{n:'Волк'", " function updBuffs(dt){", part('//@dungeon', '//@pose'))
d.cut(" // лапы идут в такт пройденному пути, тело чуть пружинит, хвост и голова живут своей жизнью\n function petPose(", " // питомец потерялся совсем: появляется рядом.", '')
d.cut(" function updCP(dt){updBuffs(dt);updDruid(dt);", " // детёныш кабана семенит за героем с другой стороны", part('//@upd', '//@cub'))
d.cut(" function addCub(p,k){const o=cpModel(k);", " // кого бить: ближайшего живого героя.", part('//@cub', '//@mate'))
d.cut(" // боевой питомец друга: здесь только его вид, укусы считает хозяин\n const mpet=new Set();", " function fallen(on){", part('//@mate', '//@end'))
d.rep("addCub(cpos(cand.shift()),Math.random()<.5?'wolf':'bear');", "addCub(cpos(cand.shift()),cubOf(Math.random()));")
d.rep("if(cub&&!cub.off){cub.ph+=dt;cub.o.userData.tail.rotation.y=Math.sin(cub.ph*7)*.5;cub.o.rotation.y=Math.sin(cub.ph*.6)*1.2}if(cub&&cub.run){cub.o.position.y-=dt*2;if(cub.o.position.y<-1){lvl.remove(cub.o);cub.run=0}}", "cubTick(dt);")
# враги выбирают питомца: своего или питомца друга
d.rep("const onPet=!!(CP&&S.cpet&&e.st==='chase'&&!(e.tnT>TT)&&(e.taunt>0||H===P&&CP.p.distanceTo(e.pos)+1.5<e.pos.distanceTo(P.pos)*(TNK[C.id]?.6:1))),TP=onPet?CP.p:H.pos,d=e.pos.distanceTo(TP);e.onPet=onPet;",
      "const TP=petT(e,H)||H.pos,onPet=e.onPet>0,d=e.pos.distanceTo(TP);")
d.rep("(e.onPet&&CP?CP.p:H.pos).clone()", "(e.onPet===1&&CP?CP.p:e.onPet===2&&e.ptH.cv||H.pos).clone()")
d.rep("  if(e.onPet&&CP&&!D.aoe){if(e.pos.distanceTo(CP.p)<D.rng+.6)hurtCP(e.dmg);return}", "  if(e.onPet===1&&CP&&!D.aoe){if(e.pos.distanceTo(CP.p)<D.rng+.6)hurtCP(e.dmg);return}\n  if(e.onPet===2&&!D.aoe){CO.push('a',e.id,e.ptH.peer,2);return}")
d.rep("e.chg=0;if(e.onPet)hurtCP(e.dmg*1.5);else if(H===P)", "e.chg=0;if(e.onPet===1)hurtCP(e.dmg*1.5);else if(e.onPet===2)CO.push('a',e.id,e.ptH.peer,3);else if(H===P)")
d.rep("else if(a[3]===CO.me){if(a[4])foeRam(f);else foeBite(f)}}", "else if(a[3]===CO.me){if(a[4]>1){if(CP&&f.pos.distanceTo(CP.p)<f.D.rng+1.3)hurtCP(f.dmg*(a[4]>2?1.5:1))}else if(a[4])foeRam(f);else foeBite(f)}}")
d.rep("   if(t==='tn'){tauntFx(p);return}", "   if(t==='tn'){tauntFx(p);return}\n   if(t==='pd'){mateFall(p);return}\n   if(t==='pt'){if(CO.own&&p.co)for(const e of foes)if(e.hp>0&&Math.hypot(e.pos.x-p.co.position.x,e.pos.z-p.co.position.z)<6.3){e.taunt=4.5;e.tpH=p;aggro(e,p)}return}")
# удары стража и круги на полу достают и питомца
d.rep("if(s.t>1.3){if(P.pos.distanceTo(s.p)<3){", "if(s.t>1.3){petArea(s.p.x,s.p.z,3,(26+F)*BR);if(P.pos.distanceTo(s.p)<3){")
d.rep("if(v.length()<5.4&&da<PI*.31){const ev=evade();", "if(CP){const x=CP.p.x-b.pos.x,z=CP.p.z-b.pos.z;if(Math.hypot(x,z)<5.4&&Math.abs(((Math.atan2(x,z)-b.sw.a+PI*5)%(PI*2))-PI)<PI*.31)hurtCP((20+F)*BR)}if(v.length()<5.4&&da<PI*.31){const ev=evade();")
d.rep("shake=.7;if(b.pos.distanceTo(P.pos)<7.5){", "shake=.7;petArea(b.pos.x,b.pos.z,7.5,(18+F)*(b.rage?3:1)*BDX(F)*.7);if(b.pos.distanceTo(P.pos)<7.5){")
d.rep("else{if(d<z.r){const ev=P.inv>0?'Уклонение':null;", "else{if(!(CP&&CP.D.fly))petArea(z.p.x,z.p.z,z.r,z.dmg);if(d<z.r){const ev=P.inv>0?'Уклонение':null;")
d.rep("  if(d<z.r&&P.y<.3&&!P.dead){z.tick-=dt;", "  if(CP&&!CP.D.fly&&Math.hypot(CP.p.x-z.p.x,CP.p.z-z.p.z)<z.r&&(z.pk=(z.pk||0)-dt)<=0){z.pk=.6;hurtCP(z.dmg*.7)}\n  if(d<z.r&&P.y<.3&&!P.dead){z.tick-=dt;")
# волчий вой, золото с лисой
d.rep("tbV('crs')+tbV('trans'))/100", "tbV('crs')+tbV('trans')+tbV('howl'))/100")
d.rep("function alGot(p,a){const k=num(a[2],0,4)|0;", "function alGot(p,a){const k=num(a[2],0,5)|0;if(k===5){if(!P.dead&&p.pos.distanceTo(P.pos)<9)tbOn('howl',num(a[4],0,8),num(a[3],0,15));return}")
d.rep("S.bag.gold=(S.bag.gold||0)+Math.round((rnd(1,3)+F*.6)*luckM());", "S.bag.gold=(S.bag.gold||0)+Math.round((rnd(1,3)+F*.6)*luckM()*petG());")
d.rep("  hot:['Лечение','heart',", "  howl:['Вой волка','up','#4a6a9a',v=>`урон +${v}%`],hot:['Лечение','heart',")
d.rep("for(const k of['rage','frenzy','wing',", "for(const k of['howl','rage','frenzy','wing',")
# панель спутника: значок окраса, тревога при малом здоровье, приказ «к ноге»
d.rep("const t=`${c.n} · ${Math.max(0,Math.round(c.hp))}/${Math.round(c.max)}`;if(el._t!==t+c.k){el._t=t+c.k;$('#cpn').innerHTML=mico(c.k==='bear'?'bear':'wolf')+esc(t)}$('#cpb').style.width=Math.max(0,c.hp/c.max*100)+'%'",
      "const t=`${c.n} · ${Math.max(0,Math.round(c.hp))}/${Math.round(c.max)}`,q=t+c.k+c.c+(c.hold?1:0),lo=c.hp<c.max*.35;if(el._t!==q){el._t=q;$('#cpn').innerHTML=petIco(c.k,c.c)+`<span>${esc(t)}</span><em class=\"${c.hold?'on':''}\">${c.hold?'к ноге':'в бою'}<kbd>Z</kbd></em>`}if(el._lo!==lo){el._lo=lo;el.classList.toggle('lo',lo)}$('#cpb').style.width=Math.max(0,c.hp/c.max*100)+'%'")
d.rep("if(e.code==='KeyX'&&!e.repeat)views.dungeon.taunt()}", "if(e.code==='KeyX'&&!e.repeat)views.dungeon.taunt();if(e.code==='KeyZ'&&!e.repeat)views.dungeon.petHold()}")
d.rep("feedPet,food:()=>pasRow()", "feedPet,petHold,food:()=>pasRow()")
d.rep("P.petBuff=S.petBuff||null;if(S.petBuff&&S.cpet)toast(`Питомец сыт: ${S.petBuff.n}`);S.petBuff=null;", "P.petBuff=S.petBuff||null;if(S.petBuff&&S.cpet)toast(`Питомец сыт: ${S.petBuff.n}`);if(S.cpet){S.petBuff=null;P.petMd=S.cpet.md||0;S.cpet.md=0;S.cpet.hold=0}else P.petMd=0;")
# карта и сеть
d.rep("m.n=/кабан/.test(t)?'Кабанчик':'Зверёныш'", "m.n=it.k&&PET[it.k]?it.rare?'Редкий зверёныш':'Зверёныш':'Кабанчик'")
d.rep("o.cp=[S.cpet.k==='bear'?1:0,r2(c.p.x),r2(c.p.z),r2(c.o.rotation.y),c.at>0?1:0];", "o.cp=[PETK.indexOf(S.cpet.k),r2(c.p.x),r2(c.p.z),r2(c.o.rotation.y),c.sp?2:c.lp?3:c.at>0?1:c.tg?4:0,S.cpet.c];")
d.rep("p.cp=Array.isArray(r.cp)?[r.cp[0]?1:0,N1(r.cp[1],-200,200),N1(r.cp[2],-200,200),N1(r.cp[3],-1e4,1e4),r.cp[4]?1:0]:null;", "p.cp=Array.isArray(r.cp)?[N1(r.cp[0],0,5)|0,N1(r.cp[1],-200,200),N1(r.cp[2],-200,200),N1(r.cp[3],-1e4,1e4),N1(r.cp[4],0,4)|0,N1(r.cp[5],0,4)|0]:null;")
d.rep("price:15,fn:()=>{S.cpet.hp=S.cpet.max;toast(`${S.cpet.n} здоров`)}", "price:15,fn:()=>{S.cpet.hp=S.cpet.max;toast(`${S.cpet.n}: здоровье полное`)}")
# голоса
d.rep("  v_bear:()=>{for(const d of[1,1.02])", "  v_howl:()=>{const j=rnd(.95,1.05);tone(290*j,'triangle',.14,.42,.2,500*j,0);tone(500*j,'triangle',.05,1.1,.2,390*j,.5);tone(292*j,'sawtooth',.14,.42,.035,503*j,0);tone(503*j,'sawtooth',.05,1,.035,392*j,.5)},\n  v_fox:()=>{const j=rnd(.94,1.06);for(const t of[0,.15]){tone(720*j,'triangle',.008,.08,.2,1050*j,t);noise('bandpass',1700,2,.004,.05,.16,900,t)}},\n  v_cat:()=>{const j=rnd(.94,1.06);noise('bandpass',620*j,2.4,.03,.3,.42,240,0,drive);tone(190*j,'sawtooth',.03,.3,.13,96*j,0,drive)},\n  v_owl:()=>{const j=rnd(.96,1.04);tone(395*j,'sine',.05,.16,.3,360*j,0);tone(398*j,'sine',.06,.46,.34,330*j,.27);tone(796*j,'sine',.06,.3,.05,660*j,.27)},\n  petdie:()=>{[[622,0],[523,.3],[415,.6],[311,.95]].forEach(([f,t],i)=>{tone(f,'triangle',.03,i>2?1.3:.5,.17,f*.985,t);tone(f/2,'sine',.03,i>2?1.3:.5,.12,null,t)})},\n  v_bear:()=>{for(const d of[1,1.02])")
d.rep("</style>", """.cpet{pointer-events:auto;cursor:pointer}.cpet #cpn{display:flex;align-items:center}.cpet #cpn .pix{flex:none;margin-right:5px}.cpet #cpn span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cpet em{flex:none;font-style:normal;font-size:11px;margin-left:6px;padding:1px 5px;border-radius:5px;background:#0005;color:#c9b594}.cpet em.on{color:#ffd9a0;background:#5a3a1a}.cpet em kbd{margin-left:4px;font-size:10px;padding:0 3px}body.touch .cpet em kbd{display:none}
.cpet.lo #cpn span{color:#ff8a7a}.cpet.lo .hp b{background:linear-gradient(90deg,#b02a2a,#ff6a4a)!important;animation:cplo .7s ease-in-out infinite alternate}@keyframes cplo{from{opacity:1}to{opacity:.45}}
</style>""")
# ---- дом: все питомцы во дворе, выбор спутника, уход ----
d.cut("// питомец у будки: сперва поворачивает голову", "function golem(BK){", '')
d.cut(" function adoptPet(k,cost){", " const ANT={hen:", '')
d.cut(" const petRow=()=>", " function penModal(){", '')
d.rep("function penModal(){const T=S.tamed,c=S.cpet,full=", "function penModal(){const T=S.tamed,full=")
d.cut("   ${c?`<div class=\"sec\">Боевой питомец</div>", "  const M=$('#modal');petBind(penModal);", "`,\n   [['Кормушка',feedAsk],['Питомцы',()=>petWin(),'ghost'],['Закрыть',null,'ghost']]);\n")
d.rep("  const M=$('#modal');petBind(penModal);", "  const M=$('#modal');")
d.cut(" let homePet=null;function syncPetHome(){", " let T=0,ember=0,cook=null,", hpart('//@yard', '//@css'))
d.rep("litHide();if(homePet)syncPetHome()}", "litHide();syncPetHome()}")
d.rep("if(homePet)homePet.visible=k!=='@pet';yardSt()}", "for(const h of HPT)h.o.visible=h.me||k!=='@pet';yardSt()}")
d.rep("if(homePet)homePet.visible=true}", "for(const h of HPT)h.o.visible=true}")
d.rep("crowd:()=>[...animals,homePet,up]", "pets:petApi,crowd:()=>[...animals,...HPT.map(h=>h.o),up]")
d.rep("if(homePet)petIdle(homePet,dt,S.cpet&&S.cpet.k);", "petYard(dt);")
d.rep("P.seat?SEATI:nearest(inter);this.near=n;showHint($('#hhint'),n)", "P.seat?SEATI:nearest(inter)||petNear();this.near=n;showHint($('#hhint'),n)")
d.rep("b.put(a.position.x,.01,a.position.z,blobR(a));b.end()", "b.put(a.position.x,.01,a.position.z,blobR(a));for(const h of HPT)if(h.o.visible)b.put(h.o.position.x,(h.gy||0)+.01,h.o.position.z,h.kd==='bear'?.95:.72);b.end()")
d.cut(" function petModal(){const c=S.cpet;", " let skT=0;const houseFx=", '')
d.rep("pet:['Дом питомца',10,'Будка и миска боевого питомца. Накормите его перед походом, и он станет сильнее.','Дом питомца'],", "pet:['Дом питомца',10,'Место для пяти питомцев. Здесь выбирают, кто пойдёт с вами в поход, заводят новых, кормят и дают имена.','Дом питомца'],")
d.rep("get label(){return S.cpet?`Дом питомца: ${S.cpet.n}${S.petBuff?' (сыт)':''}`:'Дом питомца'},act(){petModal()}", "get label(){const n=petAll(S).length;return n?`Дом питомца: питомцы, ${n} из 5`:'Дом питомца: завести питомца'},act(){petWin()}")
d.rep("<span>Питомцы</span><b>${ch.S.tamed.length}</b>", "<span>Питомцы</span><b>${petAll(ch.S).length}</b>")
# живой показ: общая сцена для вещей и питомцев
d.rep("function dwLive(el,k){if(!pvInit())return;const X=WVW||(WVW=(()=>{", "function wvScene(){return WVW||(WVW=(()=>{")
d.rep("return{sc,f,cam:new THREE.PerspectiveCamera(26,1,.1,80),lp:0}})());\n if(X.t)X.sc.remove(X.t.g);", "return{sc,f,cam:new THREE.PerspectiveCamera(26,1,.1,80),lp:0}})())}\nfunction dwLive(el,k){if(!pvInit())return;const X=wvScene();if(PTV&&PTV.g.parent)PTV.g.parent.remove(PTV.g);\n if(X.t)X.sc.remove(X.t.g);")
d.rep("</style>", hpart('//@css', '//@end') + "</style>")
d.save(sys.argv[2])
