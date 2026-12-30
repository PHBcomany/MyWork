# Двор, часть 2: дом трёх видов, доска построек, стоянка новичка, дорожки, расстановка построек. Собирается из house.js, land.js, core.js и place.js
import sys
sys.path.insert(0, '/tmp/qa/town/src52')
from lib import Doc
D = '/tmp/qa/town/src52/'
d = Doc(sys.argv[1], 'двор2')
rep, cut = d.rep, d.cut
rd = lambda f: open(D + f, encoding='utf-8').read()


def one(s, a, b, n=1):
    c = s.count(a)
    if c != n:
        sys.exit('двор2: ожидалось %d, найдено %d: %s' % (n, c, a[:150]))
    return s.replace(a, b)


# ---------------------------------------------------------------- дом: старый вид становится видом 0
A0 = " // ===== Дом: каменный низ, фахверк, черепица. Верх исчезает"
A1 = " // небо в окне комнаты: рисуется заново"
i0 = d.s.index(A0)
old = d.s[i0:d.s.index(A1, i0)]
L = old.split('\n')
slope = next(x for x in L if x.startswith(' const slope='))
flow = next(x for x in L if x.startswith(' const flowers='))
k = "{const B=HB(),b=lb(B,0,0,0);\n"
a = old.index(k) + len(k)
low = old[a:old.index("const m=B.mesh();m.userData.dyn=1;sc.add(m)}", a)].rstrip()
a = old.index("ZF=3.75;\n", a) + len("ZF=3.75;\n")
upt = old[a:old.index("const m=B.mesh(HUM);up.add(m)}", a)].rstrip()
a = old.index("F=.125;\n", a) + len("F=.125;\n")
room = old[a:old.index("ROOM=B.mesh();", a)].rstrip()
# отделка комнаты у каждого вида своя
room = one(room, "hv(0xb07c4a,.09)", "hv(st.fl,.09)")
room = one(room, "hv(i%2?W1:0xa87646,.05),2,17)", "hv(st.pn[i%2?0:1],.05),2,17)")
room = one(room, "b(0,2.2,-4.88,12.1,2.1,.06,PLC,3,1);", "if(st.wl)st.wl(B,b);else b(0,2.2,-4.88,12.1,2.1,.06,st.pc||PLC,st.pk==null?3:st.pk,1);")
room = one(room, "for(const x of[-5.9,-4.1,-.95,1.05,2.35,5.15,5.9])b(x,2.2,", "if(!st.wl)for(const x of[-5.9,-4.1,-.95,1.05,2.35,5.15,5.9])b(x,2.2,")
room = one(room, "c=sd(0x9a3440,i%2?1:.84)", "c=sd(st.cu,i%2?1:.84)")
room = one(room, "0x6a1e30", "st.rg[0]")
room = one(room, "0x2f4272", "st.rg[1]", 2)
room = one(room, "0x8a2a3c", "st.rg[2]", 2)
room = one(room, "1.72,0x35609f,3,31)", "1.72,st.bl,3,31)")
f0 = room.index("  {const x=3.75,z=-4.45;")
f1 = room.index("  // обеденный стол и стулья")
fp = room[f0:f1].rstrip()
fp = one(fp, "0xa29a88", "st.fc[0]")
fp = one(fp, "0xb8ae9a", "st.fc[1]", 2)
fp = one(fp, "0x9a9280", "st.fc[2]")
if not (fp.startswith("  {const x=3.75") and fp.endswith("}")):
    sys.exit('двор2: камин вырезан неровно')
room = room[:f0] + "  if(st.fp)st.fp(B,b,F);else" + fp[2:] + "\n" + room[f1:]
h = rd('house.js')
h = one(h, "/*SLOPE*/", slope + "\n" + flow)
h = one(h, "\n  b(0,.14,-5.2,13.4,.28,.6,0x8a8272,0,31);/*LOW0*/};", "\n" + low + "};")
h = one(h, "/*UP0*/};", upt + "};")
h = one(h, "/*ROOM*/};", room + "};")
h = one(h, "bl:0x35609f}", "bl:0x35609f,fc:[0xa29a88,0xb8ae9a,0x9a9280]}")
cut(A0, A1, h)

# дым, фонари и огонь живут в группе дома
rep("3.75,7.5,-5.5);m.userData.t=i/9;sc.add(m);smoke.push(m)}", "3.75,7.5,-5.5);m.userData.t=i/9;HSG.add(m);smoke.push(m)}")
rep("l.position.set(x,2.42,5.68);sc.add(l);LAN.push(l)}", "l.position.set(x,2.42,5.68);HSG.add(l);LAN.push(l)}")
rep(" // фонарные столбы, бочки, сено, телега, кузнечный навес\n const LP=[[-3.2,9],[3.2,9],[-3.4,15],[3.4,15]];\n", "")
rep("const FLM=[[[2,4,3,6,8,6,7,4,2]", "const FLM=[[[2,4,3,6,8,6,7,4,2]")
rep("const m=at(vprop(v,.088,G(c,e)),3.75,.36,z);m.userData.dyn=1;sc.add(m);return m});", "const m=at(vprop(v,.088,G(c,e)),3.75,.36,z);m.userData.dyn=1;m.userData.z0=z;HSG.add(m);return m});")

# ---- дом в кадре: комната видна, когда герой внутри. Числа отсчитаны от середины дома ----
cut(" let skT=0;const houseFx=(dt,T)=>{const p=P.pos,inn=", " const FLM=", r''' let skT=0;const houseFx=(dt,T)=>{const mv=DM&&DM.L&&DM.src==='@house',rz=raising('@house'),x=P.pos.x-HX,z=P.pos.z-HZ,hid=(x,z)=>x>-7.3&&x<7.3&&z<=-5.2&&z>-10.4,inn=!!HS&&!mv&&(x>-6.4&&x<6.4&&z<3.95&&z>-5.2||decIn());sc.userData.inn=inn;porchL.intensity=1+Math.sin(T*7)*.05+Math.sin(T*13)*.04;if(!HS||mv)return;
  // герой за задней стеной: в стене открывается окошко, как у стен подземелья
  {const o=HMS[HS[2]].room,m=!inn&&hid(x,z)?RCM:houseMat();if(o.material!==m)o.material=m}
  const tg=inn||hid(x,z)||DM&&DM.x!=null&&hid(DM.x-HX,DM.z-HZ)?0:1;if(HOP!==tg){HOP=tg>HOP?Math.min(tg,HOP+dt*5):Math.max(tg,HOP-dt*6);HUM.opacity=HOP;HUM.transparent=HOP<1;HUM.depthWrite=HOP>.5;up.visible=HOP>.01;ROOM.visible=HOP<.99;if(inn)skyWin();up.children.forEach(o=>{if(!o.userData.keep||!rz)o.castShadow=HOP>.5})}
  if(ROOM.visible&&(skT-=dt)<0){skT=2;skyWin()}const sk=HTM[HS[2]].smk+.1;
  for(const m of smoke){m.visible=!rz;m.userData.t+=dt*.22;if(m.userData.t>1)m.userData.t-=1;const k=m.userData.t;m.position.set(3.75+Math.sin(k*6+T)*.3+k*1.1,sk+k*3.5,-5.5-k*.5);m.scale.setScalar(.6+k*1.6);m.material.opacity=.45*(1-k)}
  LAN.forEach((l,i)=>{l.visible=!rz;l.rotation.z=Math.sin(T*1.3+i)*.06});WBN[0].visible=WBN[1].visible=!rz;FLM.forEach(f=>f.visible=!rz)};
''')

# ---------------------------------------------------------------- постройки: середина по умолчанию и стены от неё
rep("LOT[k]=Object.assign({k,g,draw,cx,cz,x0,x1,z0,z1,", "LOT[k]=Object.assign({k,g,draw,cx,cz,dx:cx,dz:cz,x0,x1,z0,z1,")
rep(" const LK=Object.keys(LOT);\n", r''' const LK=Object.keys(LOT);for(const k of LK){const L=LOT[k];L.w0=L.wl.map(w=>[w[0]-L.cx,w[1]-L.cx,w[2]-L.cz,w[3]-L.cz])}
 // мощёный круг у костра и у кузницы переезжает вместе с ними
 for(const[k,r,x,y,z]of[['cook',2.7,0,-.047,0],['smith',2.3,-.2,-.043,.1]]){const c=gPlane(new THREE.CircleGeometry(r,28),'cobble',[r,r],0x7a4a3e,y);c.position.set(x,y,z);c.userData.dyn=1;LOT[k].g.add(c)}
''')

# ---------------------------------------------------------------- доска, участок и стоянка вместо табличек «Продаётся»
ld = rd('land.js')
a = ld.index("  for(let i=0;i<4;i++)lb(B,2.15,.12,.5)(")
z = ld.index("  B.one(()=>{const q=lb(B,-1.62,.1,.2);")
ld = ld[:a] + ld[z:]
ld = one(ld, "BRB=[-2.5,2.7,-.55,1.1]", "BRB=[-1.95,1.95,-.55,1.1]")
ld = one(ld, "const CP0=[-9.6,19.4],BRP=[-5.3,18.7];", "const CP0=[-10.6,19.6],BRP=[-5.2,18.7],CMI=[[1.75,-.3,1.7],[2,1.4,1.4],[-2.65,1.4,1.6],[-.95,1.3,1.5]];")
cut(" // ---- таблички «Продаётся»: одна доска", " // ---- покупка ----\n", ld)

# ---------------------------------------------------------------- покупка, стройка, дороги, свет
i = d.s.index(" const lotMat=()=>{")
lotmat = d.s[i:d.s.index("\n", i)]
co = one(rd('core.js'), "/*LOTMAT*/", lotmat)
cut(" // ---- покупка ----\n", " const mb=new THREE.Group();", co)

# ---------------------------------------------------------------- стены собирает wallsOf, дорожки кладёт roads
cut(" const walls=[[-6.6,6.6,-5.4,-4.8],", " const blocked=(x,z)=>{", "")
cut(" // каменные плиты дорожек одним вызовом\n", " let animals=[];", "")
rep("Второй загон продаётся рядом.", "Второй загон продаётся на доске построек.")

rep("const mb=new THREE.Group();mb.add(at(box(.12,1,.12,wd),0,.5,0),at(box(.5,.4,.7,M(0x355a9a)),0,1.1,0));const flag=at(box(.04,.3,.16,M(0xd23a2a)),.28,1.3,.1);mb.add(flag);mb.position.set(3.6,0,6.2);sh(mb);sc.add(mb);",
    "const mb=mkSg(mbD,1),flag=at(box(.04,.34,.16,M(0xd23a2a)),.28,1.3,.1);mb.visible=true;flag.castShadow=true;mb.add(flag);mb.position.set(3.6,0,6.2);")

# питомец лежит у своего домика, а без него у крыльца или у палатки
cut(" let homePet=null;function syncPetHome(){", " let T=0,ember=0,cook=null,", r''' let homePet=null;function syncPetHome(){if(homePet){sc.remove(homePet);homePet=null}const c=S.cpet;if(!c)return;homePet=beastOf(c.k==='bear'?'bear':'dog');{const o=own('pet'),X=HS?HX:CP0[0],Z=HS?HZ:CP0[1],q=o?[LOT.pet.cx,LOT.pet.cz+1.05]:(HS?[[2.7,7.5],[-2.7,7.6],[3.4,8.6],[-3.6,8.4],[2.6,10],[-2,12],[2.6,12.6],[-3,9.6],[0,8.4]]:[[.9,3.3],[-1.2,3.4],[2.6,3.2],[-3.9,.4],[-3.8,-1.4],[3.6,-.6],[.4,4.6]]).map(e=>[X+e[0],Z+e[1]]).find(q=>!blocked(q[0],q[1])&&!DIT.some(t=>rHit(t.F,[q[0]-.5,q[0]+.5,q[1]-.6,q[1]+.6],0))&&!LK.some(n=>own(n)&&!LOT[n].inn&&boxHit(ldR('@'+n,LOT[n].cx,LOT[n].cz),[q[0]-.4,q[0]+.4,q[1]-.4,q[1]+.4])))||[X,Z+(HS?7.2:3)];homePet.position.set(q[0],o?.05:0,q[1])}homePet.rotation.y=.2;homePet.userData.ph=0;sc.add(homePet)}
''')

# ---------------------------------------------------------------- дела во дворе: у дома или у палатки, доска и пустой участок
cut(" const inter=[],baseI=[\n", " feedW=()=>{", r''' const inter=[],BIT={road:{p:new V3(6.2,0,18.6),r:2.2,label:'Дорога в столицу',act(){goL('city')}},port:{p:new V3(0,0,17.2),r:2.6,label:'Портал: в столицу',act(){goL('city','tp')}},
  brd:{p:new V3(),r:2,label:'Доска построек: земля, дом, мастерские',act(){decWin('land')}},
  chest:{p:new V3(),r:2,label:'Сундук: сумка, экипировка и склад',act(){openInv('eq','stash')}},
  mail:{p:new V3(),r:1.8,get label(){return S.mail.length?`Почта: ${S.mail.length} новое письмо`:'Почтовый ящик'},act(){openMail()}},
  bank:{p:new V3(),r:1.5,get label(){return`Копилка: ${DB.acc.gold} золота для всех героев`},act(){goldBox()}},
  bed:{p:new V3(),r:1.5,get label(){const v=rstV(),t=HS?'Кровать':'Палатка';return(S.rst||0)>=v?`${t}: вы отдохнули, опыт +${S.rst}% на поход`:`${t}: отдохнуть, опыт +${v}% на поход`},act(){rest()}},
  plot:{p:new V3(),r:4.6,label:'Участок: выбрать дом',act(){hsWin()}}},
  // sk: что сейчас переносят, у этого дел нет
  baseI=sk=>{const A=DB.acc,L=[BIT.road,BIT.port,BIT.brd],s=(o,x,z,r)=>{o.p.set(x,0,z);o.r=r;L.push(o)},c=(o,i)=>s(o,CP0[0]+CMI[i][0],CP0[1]+CMI[i][1],CMI[i][2]);BIT.brd.p.set(BRP[0],0,BRP[1]+.9);
   if(!HS){c(BIT.chest,0);c(BIT.bank,1);c(BIT.mail,2);c(BIT.bed,3)}else if(sk!=='@house'){s(BIT.chest,HX-4.5,HZ-3,2);s(BIT.mail,HX+3.6,HZ+6.2,1.8);s(BIT.bank,HX-2,HZ-3.1,1.5);s(BIT.bed,HX-3.9,HZ+.6,1.5)}
   if(A.hp&&sk!=='@plot')s(BIT.plot,A.hp[0],A.hp[1]+4,4.6);return L},
''')
rep("{let k=0;" if False else " function sowWin(i){const free=", " for(const k of LK)LOT[k].p0=(LOTI[k]||[]).map(it=>[it.p.x-LOT[k].cx,it.p.z-LOT[k].cz,it.r]);\n function sowWin(i){const free=")
cut(" try{const G=[],H=[];for(const[x,z]of LP){const d=x<0?.56:-.56;", " // ===== Украшения: где стоят, как выглядят", "")

# ---------------------------------------------------------------- украшения: в комнате стоят относительно дома
cut(" // где украшений не бывает: дом, крыльцо, портал, указатель, кусты\n", " const unRipe=q=>", "")
rep("function decAdd(q,fall){const k=q[0],x=q[1],z=q[2],r=q[3],D=DECO[k],g=new THREE.Group(),", "function decAdd(q,fall){const k=q[0],D=DECO[k],x=q[1]+(D.in?HX:0),z=q[2]+(D.in?HZ:0),r=q[3],g=new THREE.Group(),")
rep("decBody(t,PRM);g.position.set(x,fall?y+1.6:y,z);g.rotation.y=r*PI/2;", "decBody(t,PRM);g.position.set(q[1],fall?y+1.6:y,q[2]);g.rotation.y=r*PI/2;")
rep("const decSig=()=>GFXT+LK.filter(own).join()+DB.acc.dec.map(", "const decSig=()=>GFXT+yardSig()+DB.acc.dec.map(")
rep("for(const q of A.dec.slice()){if(decWhy(q[0],q[1],q[2],q[3],q)){", "for(const q of A.dec.slice()){const I=DECO[q[0]].in;if(decWhy(q[0],q[1]+(I?HX:0),q[2]+(I?HZ:0),q[3],q)){")

# трава, цветы, камни и сугробы прячутся под украшениями, постройками, домом и дорогами
cut(" function litHide(){for(const L of LITT){", " // камни, грибы и кусты: рисуются при первом входе", r''' function litHide(){const D=DIT.filter(t=>!t.D.in).map(t=>t.F),hid=(x,z,r)=>{for(const F of D)if(x>F[0]-r&&x<F[1]+r&&z>F[2]-r&&z<F[3]+r)return true;for(const F of HID.r)if(x>F[0]-r*.6&&x<F[1]+r*.6&&z>F[2]-r*.6&&z<F[3]+r*.6)return true;for(const c of HID.c){const X=x-c[0],Z=z-c[1];if(X*X+Z*Z<c[2]*c[2])return true}
   for(const[a,b,c,d]of PTH){const X=c-a,Z=d-b,l=X*X+Z*Z,k=l?Math.max(0,Math.min(1,((x-a)*X+(z-b)*Z)/l)):0,ex=x-a-X*k,ez=z-b-Z*k;if(ex*ex+ez*ez<.384)return true}return false};
  for(const L of LITT){const m=L.im.instanceMatrix,a=m.array;a.set(L.b);for(let i=0;i<L.n;i++)if(hid(L.b[i*16+12],L.b[i*16+14],L.r))for(let j=0;j<11;j++)a[i*16+j]=0;m.needsUpdate=true}}
''')
rep("sc.add(im);if(k!=='bsh')LITT.push(litE(im,a.length,r))}", "sc.add(im);LITT.push(litE(im,a.length,r))}")
cut("   {const a=LP.map(([x,z])=>m4.compose(p.set(x,DGY,z)", "   if(NYR){const D=[[],[]],W=26.75,", r'''    {const ms=(g,x,y,z)=>{const m=new THREE.Mesh(g,PRM);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;m.userData.dyn=m.userData.keep=1;return m},fx=m=>{m.userData.fix=1;sc.add(m);return m};LAMPM=new THREE.InstancedMesh(decG('lamp'),PRM,4);LAMPM.count=0;LAMPM.frustumCulled=false;LAMPM.castShadow=LAMPM.receiveShadow=true;LAMPM.userData.dyn=LAMPM.userData.keep=1;sc.add(LAMPM);
     fx(ms(decG('sgn'),6.2,DGY,18.6)).rotation.y=-.22;fx(ms(decG('well'),10.4,.6,-3.5));
     // сено и телега уступают место постройкам: w стена, f место на земле
     SFT.push({w:[7.1,8.1,-1.1,.75],f:[7.4,8.1,-1.1,.75],m:fx(ms(decG('hayb'),7.6,DGY,-.17)),on:true},{w:[8.5,10.7,1,2.6],f:[8.5,10.7,1,2.6],m:fx(ms(decG('wcart'),9.6,DGY,1.8)),on:true});SFT[1].m.rotation.y=-.2;
     HSG.add(ms(decG('brls'),-7.22,DGY,-3.55));ROOM.add(ms(decJoin([['rfern',-.37,2.475,-4.56,.4],['rjar',.47,2.475,-4.54,0],['rhour',4.37,2.18,-4.23,.3],['rbask',-5.58,2.205,-3.06,PI/2],['rplai',-5.58,2.205,-2.32,PI/2]]),0,0,0))}
''')
# зимой сугробы у стен дома переезжают вместе с ним
rep("D[0].push([5,4.02,0,.5],[-6.32,1.3,-PI/2,.72],[6.32,-3.6,PI/2,.7]);D[1].push([6.32,2.5,PI/2,.62],[-6.32,-1.6,-PI/2,.6],[-5.2,4.02,0,.42]);\n    D.forEach((L,i)=>{const im=new THREE.InstancedMesh(i?nyDrift(30,9,4,2.1):nyDrift(23,8,4.6,.4),VMS,L.length);",
    "const DG=[nyDrift(23,8,4.6,.4),nyDrift(30,9,4,2.1)],HD=[[[5,4.02,0,.5],[-6.32,1.3,-PI/2,.72],[6.32,-3.6,PI/2,.7]],[[6.32,2.5,PI/2,.62],[-6.32,-1.6,-PI/2,.6],[-5.2,4.02,0,.42]]];\n    [...D,...HD].forEach((L,i)=>{const im=new THREE.InstancedMesh(DG[i%2],VMS,L.length);")
rep("im.frustumCulled=false;im.userData.dyn=im.userData.keep=1;sc.add(im);LITT.push(litE(im,L.length,.5))});", "im.frustumCulled=false;im.userData.dyn=im.userData.keep=1;if(i>1){HSG.add(im);return}sc.add(im);LITT.push(litE(im,L.length,.5))});")

# высота травы и камней от самой земли, а не от построек
rep("const homeGH=(x,z)=>{let h=0;for(const t of TER)if(x>t[0]&&x<t[1]&&z>t[2]&&z<t[3])h=Math.max(h,t[4]);if(HS){", "const terH=(x,z)=>{let h=0;for(const t of TER)if(x>t[0]&&x<t[1]&&z>t[2]&&z<t[3])h=Math.max(h,t[4]);return h},homeGH=(x,z)=>{let h=terH(x,z);if(HS){")
rep("m4.compose(pv.set(x,homeGH(x,z)-.02,z)", "m4.compose(pv.set(x,terH(x,z)-.02,z)")
rep("m4.compose(pv.set(x,homeGH(x,z),z)", "m4.compose(pv.set(x,terH(x,z),z)")
rep("m4.compose(p.set(x,(homeGH(x,z)||DGY)-.01,z)", "m4.compose(p.set(x,(terH(x,z)||DGY)-.01,z)")

# ---- можно ли поставить украшение ----
rep("if(D.in){if(F[0]<DRM[0]||F[1]>DRM[1]||F[2]<DRM[2]||F[3]>DRM[3])return x>-6.5&&x<6.5&&z>-5.3&&z<4?'Мешает стена':'Это ставится в комнате';if(!D.up&&rHit(F,[-.5,.5,.5,1.5],0))return'Здесь герой входит в игру'}",
    "if(D.in){if(!HS)return'Сначала постройте дом';const X=x-HX,Z=z-HZ;if(F[0]-HX<DRM[0]||F[1]-HX>DRM[1]||F[2]-HZ<DRM[2]||F[3]-HZ>DRM[3])return X>-6.5&&X<6.5&&Z>-5.3&&Z<4?'Мешает стена':'Это ставится в комнате';if(!D.up&&rHit(F,[HX-.5,HX+.5,HZ+.5,HZ+1.5],0))return'Здесь герой входит в игру'}")
rep("else{if(x>-6.6&&x<6.6&&z>-5.4&&z<4.1)return'Это ставится во дворе';", "else{if(HS&&x-HX>-6.6&&x-HX<6.6&&z-HZ>-5.4&&z-HZ<4.1)return'Это ставится во дворе';")
rep("if(!D.up){for(const n of LK){const L=LOT[n];if(rHit(F,[L.x0,L.x1,L.z0,L.z1],0))return own(n)?`Мешает: ${HOMEB[n][0].toLowerCase()}`:`Место для постройки: ${HOMEB[n][0].toLowerCase()}`}for(const w of walls)if(rHit(F,w,.02))return'Здесь уже что-то стоит'}",
    "if(!D.up){for(const n of LK){const L=LOT[n];if(own(n)&&rHit(F,[L.x0,L.x1,L.z0,L.z1],0))return`Мешает: ${HOMEB[n][0].toLowerCase()}`}for(const w of WLB)if(rHit(F,w,.02))return'Здесь уже что-то стоит'}")

# ---- проходы считаются от портала ----
cut(" // проходы: с дорожки у крыльца должны остаться доступны", " const FGX=-26.25,", " // проходы: от портала должны остаться доступны все дела, вход в дом и сам герой. Герой шириной .6, проход нужен чуть просторнее: .72\n")
rep("function decFlood(rs,skip,fu){FGB.fill(0);", "// base: стены двора, если они не нынешние. nin: вещи комнаты не считаются, они переезжают вместе с домом\n function decFlood(rs,skip,base,nin){FGB.fill(0);")
rep("for(const w of WLB)put(w);if(fu)for(const n of LK)if(!own(n))for(const w of LOT[n].wl)put(w);for(const t of DIT)if(t.q!==skip)for(const w of t.B)put(w);for(const w of rs)put(w);\n  const s=75*FGW+105;if(FGB[s])return false;",
    "for(const w of base||WLB)put(w);for(const t of DIT)if(t.q!==skip&&!(nin&&t.D.in))for(const w of t.B)put(w);for(const w of rs)put(w);\n  const s=123*FGW+105;if(FGB[s])return false;")
cut(" function decWay(k,x,z,r,skip,fu){", " // герой внутри только что поставленной вещи", r''' function decWay(k,x,z,r,skip){const D=DECO[k],A=DB.acc,rs=decRs(D,x,z,r),nm=it=>it.dec?it.dec.D.n:String(it.label).split(/[:(·.]/)[0].trim();if(!rs.length)return'';if(!decFlood(rs,skip))return'Закроет проход у портала';
   const bad=[],ch=(x,z,r,n)=>{if(!decSee(x,z,r))bad.push([x,z,r,n])};if(HS)ch(HX,HZ+1,.4,'вход в дом');if(A.hp)ch(A.hp[0],A.hp[1]+6.5,1.1,'участок под дом');for(const it of inter)if(!(it.dq&&it.dq===skip))ch(it.p.x,it.p.z,it.r-.12,nm(it).toLowerCase());
   if(D.a&&!decSee(x,z,decR(D)-.12))return'К этой вещи не подойти';
   {const i=Math.round((P.pos.x-FGX)*4),j=Math.round((P.pos.z-FGZ)*4);if(FGB[j*FGW+i]===0&&!P.seat)return'Герой окажется взаперти'}
   if(bad.length){decFlood([],skip);const w=bad.find(b=>decSee(b[0],b[1],b[2]));if(w)return'Закроет проход: '+w[3]}return''}
''')

# ---- режим расстановки: постройки рядом с украшениями ----
rep("function decMode(k,o){if(P.seat)seatEnd();const s=", "function decMode(k,o){if(P.seat)seatEnd();if(DM&&DM.L)decOff();const s=")
rep("function decOff(){if(!DM)return;DM=null;decGhost(null);DGG.visible=false;document.body.classList.remove('dmode')}\n function decCan(){if(!DM)return;sfx('click');if(DM.src&&DM.ed)decMode(null,{ed:1});else decOff()}",
    "function decOff(){if(!DM)return;const b=DM.L&&DM.src;DM=null;decGhost(null);DGG.visible=false;DGN.scale.setScalar(1);document.body.classList.remove('dmode');if(b)landBack()}\n function decCan(){if(!DM)return;sfx('click');const ed=DM.src&&DM.ed;if(!ed||DM.L)decOff();if(ed)decMode(null,{ed:1})}")
rep("const decPay=()=>DM&&DM.k&&!DM.src&&!DM.st?DECO[DM.k].c:0,decIn=()=>!!(DM&&DM.k&&DECO[DM.k].in&&Math.abs(P.pos.x)<16&&P.pos.z>-14&&P.pos.z<16);",
    "const decPay=()=>DM&&DM.k&&!DM.L&&!DM.src&&!DM.st?DECO[DM.k].c:0,decIn=()=>!!(HS&&DM&&DM.k&&!DM.L&&DECO[DM.k].in&&Math.abs(P.pos.x-HX)<16&&P.pos.z-HZ>-14&&P.pos.z-HZ<16);")
rep("decMode(t.k,{src:t.q,ed:1});return}\n  if(DM.x==null)return;if(DM.fu>0)decFut();if(DM.why){", "decTake(t);return}if(DM.L){landPut();return}\n  if(DM.x==null)return;if(DM.why){")
rep("let q=src;if(src){src[1]=DM.x;src[2]=DM.z;src[3]=DM.r}else{", "let q=src;const X=DM.x-(D.in?HX:0),Z=DM.z-(D.in?HZ:0);if(src){src[1]=X;src[2]=Z;src[3]=DM.r}else{")
rep("q=[k,DM.x,DM.z,DM.r,k==='appl'?", "q=[k,X,Z,DM.r,k==='appl'?")
rep("function decTurn(d){if(!DM||!DM.k)return;", "function decTurn(d){if(!DM||!DM.k||DM.L)return;")
rep("function decStore(){if(!DM||!DM.src)return;", "function decStore(){if(!DM||!DM.src)return;if(DM.L){if(DM.k==='@plot'){decOff();plotSell()}return}")
rep("if(!p)return true;if(!DM.k){const t=decAt(p.x,p.z);if(t)decMode(t.k,{src:t.q,ed:1});return true}\n  const nr=DM.x!=null&&Math.hypot(p.x-DM.x,p.z-DM.z)<Math.max(1.5,Math.max(DECO[DM.k].w,DECO[DM.k].d)+.6);",
    "if(!p)return true;if(!DM.k){const t=decAt(p.x,p.z);if(t)decTake(t);return true}\n  const nr=DM.x!=null&&(DM.L?landIn(p.x,p.z):Math.hypot(p.x-DM.x,p.z-DM.z)<Math.max(1.5,Math.max(DECO[DM.k].w,DECO[DM.k].d)+.6));")
rep("if(DM.k){DM.pin=[p.x,p.z];return}const t=decAt(p.x,p.z);if(t)decMode(t.k,{src:t.q,ed:1})}", "if(DM.k){DM.pin=[p.x,p.z];return}const t=decAt(p.x,p.z);if(t)decTake(t)}\n // взять вещь или постройку, на которую показали\n const decTake=t=>{if(t.land)landMode(t.land,{mv:1,ed:1});else decMode(t.k,{src:t.q,ed:1})};")
rep("if(d<bd&&d<1.1){bd=d;b=t}}return b};\n function decAim(){const D=DM.k&&DECO[DM.k];let p=null;", "if(d<bd&&d<1.1){bd=d;b=t}}return b||landAt(x,z)};\n function decAim(){const D=DM.k&&!DM.L&&DECO[DM.k];let p=null;")
rep("  if(!ms){if(DM.pin&&DM.dr==null&&P.joy&&Math.hypot(P.joy.x,P.joy.z)>.3)DM.pin=null;if(DM.pin)p=DM.pin;else{const o=Math.max(D.w,D.d)+1.05;",
    "  // предложенное место держится, пока мышь не сдвинули\n  if(DM.L&&ms&&DM.pin){if(!DM.p0)DM.p0=DXY.slice();if(Math.hypot(DXY[0]-DM.p0[0],DXY[1]-DM.p0[1])<14)p=DM.pin;else DM.pin=null}\n  if(!ms){if(DM.pin&&DM.dr==null&&P.joy&&Math.hypot(P.joy.x,P.joy.z)>.3)DM.pin=null;if(DM.pin)p=DM.pin;else if(DM.L){const b=ldBox(DM.k);p=[P.pos.x+Math.sin(P.face)*(b[1]+1.1),P.pos.z+Math.cos(P.face)*((b[3]-b[2])/2+1.1)-(b[2]+b[3])/2]}else{const o=Math.max(D.w,D.d)+1.05;")
rep("if(!p)return;\n  DM.x=Math.max(-26.5,", "if(!p)return;if(DM.L){landAim(p);return}\n  DM.x=Math.max(-26.5,")
rep("function decAimTick(dt){if(!DM)return;if(DM.src&&!DB.acc.dec.includes(DM.src)){decOff();return}decAim();", "function decAimTick(dt){if(!DM)return;if(DM.src&&!DM.L&&!DB.acc.dec.includes(DM.src)){decOff();return}decAim();if(DM.L){landTick(dt);return}")
rep("decCol(decWhy(DM.k,DM.x,DM.z,DM.r,DM.src)||decWay(DM.k,DM.x,DM.z,DM.r,DM.src));DM.fu=DM.why?0:.16}\n  else if(DM.fu>0&&(DM.fu-=dt)<=0)decFut();\n", "decCol(decWhy(DM.k,DM.x,DM.z,DM.r,DM.src)||decWay(DM.k,DM.x,DM.z,DM.r,DM.src))}\n")
cut(" // цвет призрака по причине отказа. Когда он постоял на месте", " // значки кнопок на телефоне: там место дороже слов", r''' // цвет призрака по причине отказа
 function decCol(w){DM.why=w;const m=PRG[w?1:0];if(DM.t)DM.t.g.traverse(o=>{if(o.isMesh)o.material=m});DGS.material.color.setHex(w?0xff5a4a:0x7aff8a);decBar()}
''')
rep("function decBar(){if(!DM)return;const t=isTouch(),D=DM.k&&DECO[DM.k],c=decPay(),st=DM.k&&!DM.src?decSt(DM.k):0,B=[];", "function decBar(){if(!DM)return;const t=isTouch(),B=[];if(DM.L){landBar(t,B);return}const D=DM.k&&DECO[DM.k],c=decPay(),st=DM.k&&!DM.src?decSt(DM.k):0;")
rep("$('#dbn').textContent=D?D.n:DM.hv?DM.hv.D.n:'Переставить вещи';", "$('#dbn').textContent=D?D.n:DM.hv?DM.hv.D.n:'Переставить';")
rep("DM.hv?'Взять и перенести':t?'Подойдите к вещи или коснитесь её':'Наведите на вещь или подойдите к ней';", "DM.hv?'Взять и перенести':t?'Коснитесь вещи, постройки или дома':'Наведите на вещь, постройку или дом';")
rep("['no','Готово','ghost','Esc']);\n  const h=B.map((b,i)=>t&&i?", "['no','Готово','ghost','Esc']);decBtn(t,B)}\n function decBtn(t,B){const h=B.map((b,i)=>t&&i?")

rep("'Готово':'<path d=\"M4.500 12.500l5 5L19.500 7\"/>'" if d.s.count("'Готово':'<path d=\"M4.500 12.500l5 5L19.500 7\"/>'") else "'Готово':'<path d=\"M4.5 12.5l5 5L19.5 7\"/>'", "'Продать':'<circle cx=\"12\" cy=\"12\" r=\"8.6\"/><path d=\"M12 8.2v7.6\"/>','Готово':'<path d=\"M4.5 12.5l5 5L19.5 7\"/>'")
# ---------------------------------------------------------------- расстановка построек
cut(" // ---- дела у украшений: посидеть, собрать яблоки", " function decInter(){", rd('place.js') + " // ---- дела у украшений: посидеть, собрать яблоки, бросить монету, сменить огонь или позу ----\n")

# ---------------------------------------------------------------- вид «двор»
rep("leave(){seatEnd();decOff()},enter(){setHero(sc);groundH=decGH;litMk();", "leave(){seatEnd();decOff();LKA=null;FOC.x=FOC.z=0;ofC.copy(off)},enter(){setHero(sc);groundH=decGH;litMk();")
rep("if(LK.filter(own).join()!==LOTK)yard();decSync();", "if(yardSig()!==LOTK)yard();decSync();")
rep("if(!restoreSpot('home')||blocked(P.pos.x,P.pos.z)){P.pos.set(0,0,1);P.face=PI}P.dead=false;P.food=null;", "if(!restoreSpot('home')||blocked(P.pos.x,P.pos.z)){if(HS){P.pos.set(HX,0,HZ+1);P.face=PI}else{P.pos.set(BRP[0]-.4,0,BRP[1]+2.7);P.face=PI;if(blocked(P.pos.x,P.pos.z))decHop()}}P.dead=false;P.food=null;P.rs=0;")
cut("  spot(k){if(k==='stone')return[0,18.5,2.7];", "  lots:LOT,buy:k=>buyLot(k),", r'''   // куда вести новичка: ещё не купленное продаётся на доске построек
   spot(k){if(k==='stone')return[0,18.5,2.7];if(k==='board')return[BRP[0],BRP[1]+.9,2.1];if(k==='plot')return DB.acc.hp?[DB.acc.hp[0],DB.acc.hp[1]+5.6,2.4]:null;if(k==='fire')return own('cook')?[CF.x,CF.z,2.3]:[BRP[0],BRP[1]+.9,2.1];if(k==='bed'){for(let i=0;i<9;i++)if(own('g'+((i/3|0)+1))&&S.beds[i]<0)return[BEDP[i][0],BEDP[i][1],1.4];return null}const L=LOT[k];return!L?null:own(k)?[L.cx,L.cz,2.1]:[BRP[0],BRP[1]+.9,2.1]},
   way(a){if(!HS)return a;const x=P.pos.x-HX,z=P.pos.z-HZ,b=[a[0]-HX,a[1]-HZ],i=Math.abs(x)<6.7&&z>-5.4&&z<4.2,o=Math.abs(b[0])<6.7&&b[1]>-5.4&&b[1]<4.2;if(i===o)return a;const q=i?(Math.abs(x)>1.1&&z<3?[0,2.6]:[0,5.6]):z>5||Math.abs(x)<1?[0,Math.abs(x)<1&&z<6.2?2.6:5.6]:[x<0?-7.6:7.6,6];return[q[0]+HX,q[1]+HZ]},
   // земля и дом: окно выбора, картинки, продажа пустого участка, режим переноса
   hs:{win:hsWin,build:hsBuild,pic:hsPic,sell:plotSell,plotPic,at:()=>HS,camp:()=>HS?null:CP0,board:()=>BRP},land:{mode:landMode,at:landAt,why:landWhy,way:landWay,spot:ldSpot,put:landPut},
''')
rep("lots:LOT,buy:k=>buyLot(k),lotModal:k=>lotModal(k),pic:k=>lotPic(k),yard:()=>yard(),", "lots:LOT,buy:k=>buyLot(k),pic:k=>lotPic(k),yard:()=>yard(),roads:()=>({PTH,HID,LP,WLB,cob:RDM&&RDM[0],slab:RDM&&RDM[1]}),")
rep("follow(cam,DM?offD:off,Math.min(1,dt*5));", r'''{const L=DM&&DM.L,K=DM?null:LKA,b=L?ldBig(DM.k):K&&K.b,e=Math.min(1,dt*3.2),f=K?.88:L&&DM.x!=null&&(DM.pin||DM.dr!=null||isTouch())?b?.82:.66:0;if(K){K.a+=dt;if(K.a>K.t||K.a>.7&&mv>.1)LKA=null}ofC.lerp(DM||K?L||K?b?offH:offL:offD:off,e);if(Math.abs(ofC.y-off.y)<.004&&!DM&&!K)ofC.copy(off);FOC.x=lerp(FOC.x,f?((K||DM).x-P.pos.x)*f:0,e);FOC.z=lerp(FOC.z,f?((K||DM).z-P.pos.z)*f:0,e);if(!f&&Math.abs(FOC.x)+Math.abs(FOC.z)<.01)FOC.x=FOC.z=0}follow(cam,ofC,Math.min(1,dt*5));''')
rep("offD=new V3(0,15.5,11);", "offD=new V3(0,15.5,11),offL=new V3(0,18,13),offH=new V3(0,24,17),ofC=off.clone();")
rep("fire.intensity=1+Math.sin(T*13)*.12+Math.sin(T*7)*.12;", "fire.intensity=HS&&!(DM&&DM.L&&DM.src==='@house')?1+Math.sin(T*13)*.12+Math.sin(T*7)*.12:0;")
rep("burst(sc,new V3(-6.05+rnd(-.3,.3),.6,6.35),", "burst(sc,new V3(LOT.smith.cx-.95+rnd(-.3,.3),.6,LOT.smith.cz+.15),")
rep("burst(sc,new V3(-6.05,2.75,5.7),", "burst(sc,new V3(LOT.smith.cx-.95,2.75,LOT.smith.cz-.5),")
rep("burst(sc,new V3(-14+Math.cos(a)*1.3,.35,-2.5+Math.sin(a)*1.3),", "burst(sc,new V3(LOT.ench.cx+Math.cos(a)*1.3,.35,LOT.ench.cz+.1+Math.sin(a)*1.3),")
rep("ember=.25;burst(sc,new V3(3+rnd(-.3,.3),.7,-3.2),0xffa040,1,.2,2.5,.06,1,-.5);", "ember=.25;if(HS&&sc.userData.inn)burst(sc,new V3(HX+3.75+rnd(-.3,.3),.7,HZ-3.2),0xffa040,1,.2,2.5,.06,1,-.5);")
rep("on=v>=0&&own('g'+((i/3|0)+1));m.visible=on;", "on=v>=0&&own('g'+((i/3|0)+1))&&!(DM&&DM.L&&DM.src&&DM.k==='@g'+((i/3|0)+1));m.visible=on;")
rep("for(const a of animals)b.put(a.position.x,.01,a.position.z,blobR(a));", "for(const a of animals)if(a.visible)b.put(a.position.x,.01,a.position.z,blobR(a));")
d.save(sys.argv[2])
