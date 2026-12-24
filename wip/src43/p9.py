# двор: постройки за печати очага, таблички «Продаётся», общий счёт и копилка
import re,sys
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read();D='/tmp/qa/town/src43/'
def cut(s,a,b,new,cnt=1):
    assert s.count(a)==cnt,(a[:90],s.count(a));i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
def rep(s,a,b,n=1):
    c=s.count(a);assert c==n,(a[:110],c);return s.replace(a,b)
R=lambda f:open(D+f,encoding='utf-8').read()
# общий счёт сразу после загрузки сохранения и после облака
s=rep(s,"||DB}\nlet S=null,C=CL[0],createC=0;","||DB}\nlet S=null,C=CL[0],createC=0;\n"+R('acc.js'))
s=rep(s,"const apply=()=>{DB=d;try","const apply=()=>{DB=d;accNorm();try")
# построитель домов нужен раньше города: переносим его к началу дома
a=s.index("const HK={stone:0,shingle:1");b=s.index("// ===== Столица Арвендел: кварталы",a);hb=s[a:b];s=s[:a]+s[b:]
home="(()=>{const sc=new THREE.Scene();sc.background=new THREE.Color(0x252848)"
s=rep(s,home,hb+home)
i0=s.index(home);i1=s.index("function openMail(){",i0);H=s[i0:i1]
# террасы огородов теперь часть покупки; пол в доме и крыльцо наконец держат героя на досках
H=cut(H," const TER=[[-2.9,2.9"," const terG=[]",""" const LOT={},TER=[[-2.9,2.9,15.3,19.7,.3,0x8a8478,0x9a9488],[8,12.9,-5.5,-1.4,.3,0x6a6460,0x55783f],[8.8,12.2,-4.9,-2.1,.6,0x77716a,0x5f8445]];
 const homeGH=(x,z)=>{let h=0;for(const t of TER)if(x>t[0]&&x<t[1]&&z>t[2]&&z<t[3])h=Math.max(h,t[4]);if(x>-6.25&&x<6.25&&z>-5&&z<3.75)h=.125;else if(Math.abs(x)<2.5&&z>=3.75&&z<5.9)h=.15;for(const k in LOT){const L=LOT[k];if((L.h||L.ht)&&x>L.x0&&x<L.x1&&z>L.z0&&z<L.z1&&own(k))h=Math.max(h,L.ht?L.ht(x-L.cx,z-L.cz):L.h)}return h};
 // места построек и дорожки к ним: здесь не растёт трава
 const PLT=[[-12.4,-7.9,3.8,10.2],[-18.6,-14,3.8,10.2],[-18.6,-14,12.2,18.6],[6,12,4.5,11],[13.5,19,4.5,11],[13.1,15.9,-4,-.6],[-11.6,-8,-4.4,-1.5],[-15.7,-12.3,-4.3,-.9],[-15.5,-12.5,-.2,2.2]],
  PTH=[[-7.4,8.2,-7.4,3.2],[-7.4,3.2,-8.6,.4],[-8.6,.4,-11.8,.4],[-11.8,.4,-12.6,-.55],[-12.6,-.55,-14.6,-.55],[-11.9,.9,-13.2,3.2],[-13.2,3.2,-13.2,15.6],[-13,10.9,-7.4,10.9],[3.9,5.2,6.2,4.75],[6.2,4.75,7.4,3.95],[7.4,3.95,17.2,3.95],[14.5,3.6,14.5,.1],[12.3,3.6,11.6,-.9]],
  onPath=(x,z,w)=>PTH.some(([a,b,c,d])=>{const X=c-a,Z=d-b,t=Math.max(0,Math.min(1,((x-a)*X+(z-b)*Z)/(X*X+Z*Z)));return Math.hypot(x-a-X*t,z-b-Z*t)<w}),onPlot=(x,z)=>PLT.some(p=>x>p[0]-.12&&x<p[1]+.12&&z>p[2]-.12&&z<p[3]+.12);
""")
H=rep(H,"||(x>-11.7&&x<-8.7&&z>4.1&&z<9.9)||(x>-17.8&&x<-14.8&&((z>4.1&&z<9.9)||(z>12.5&&z<18.3)))||(x>-3&&x<3&&z>15.3&&z<19.7)||(x>13.2&&x<16&&z>-3.6&&z<-.6)||(x>-15&&x<-8.8&&z>-4.2&&z<-2.2)||","||(x>-3&&x<3&&z>15.3&&z<19.7)||onPlot(x,z)||onPath(x,z,.62)||")
# дом заново: снаружи и внутри; помощники рисования стоят перед ним
hj=R('home.js').replace(" const LOT={},CF="," const CF=");hk=hj.index(" const CF=new V3(-4.6");HLP,YRD=hj[:hk],hj[hk:]
H=cut(H," const hs=new THREE.Group(),up="," // фонарные столбы, бочки",HLP+R('house.js'))
H=cut(H," const houseFx=(dt,T)=>{","  for(const m of smoke){m.userData.t+=",""" const houseFx=(dt,T)=>{const p=P.pos,inn=p.x>-6.4&&p.x<6.4&&p.z<3.95&&p.z>-5.2;sc.userData.inn=inn;const tg=inn?0:1;if(HOP!==tg){HOP=tg>HOP?Math.min(tg,HOP+dt*5):Math.max(tg,HOP-dt*6);HUM.opacity=HOP;HUM.transparent=HOP<1;HUM.depthWrite=HOP>.5;up.visible=HOP>.01;ROOM.visible=HOP<.99;up.children.forEach(o=>o.castShadow=HOP>.5)}
""")
H=rep(H,"m.position.set(3.75+Math.sin(k*6+T)*.3+k*1.1,7.3+k*3.5,-5.7-k*.5)","m.position.set(3.75+Math.sin(k*6+T)*.3+k*1.1,7.6+k*3.5,-5.5-k*.5)")
H=rep(H,"try{up.traverse(o=>{if(o!==up&&o.isGroup)mergeStatic(o,1,1)});mergeStatic(up,1,1);for(const l of LAN)","try{for(const l of LAN)")
H=rep(H,"for(const c of sc.children)if((c===up||!STC.has(c))&&!c.userData.dyn)","for(const c of sc.children)if(!STC.has(c)&&!c.userData.dyn)")
H=cut(H,"const old=new Set(FM),f=new Set();","}catch(e){console.warn(e)}}T+=dt;","")
H=rep(H,"0xff5a18,1.5,-4.02]","0xff5a18,1.5,-3.95]");H=rep(H,"0xffa030,1.7,-3.98]","0xffa030,1.7,-3.91]");H=rep(H,"0xffe48a,1.8,-3.94]","0xffe48a,1.8,-3.87]")
# бочки за дом, к задней стене: у западной стены теперь дорожка
H=rep(H,"brl(-7.5,2.3);brl(-8.2,2.6);brl(-7.5,1.5);brl(-7.85,2.45,.76);","brl(-7.2,-3.9);brl(-7.25,-3.2);brl(-7.2,-3.55,.76);")
H=cut(H," {const fg=new THREE.Group();{const fv=VB()"," {const wl=new THREE.Group(),SCw=","")
H=cut(H," {const k=new THREE.Group(),W2=0x7a5638"," function petModal(){","")
H=cut(H," const BEDP=[[-10.2,5]"," const mb=new THREE.Group();mb.add(at(box(.12,1,.12,wd)",YRD)
H=cut(H," // станции кожевника, зачарователя и писца"," const walls=[[-14.6","")
H=cut(H," const walls=[[-14.6"," let animals=[];",""" const walls=[[-6.6,6.6,-5.4,-4.8],[-6.6,-6,-5,3.75],[6,6.6,-5,3.75],[-6.6,-1.2,3.45,4.1],[1.2,6.6,3.45,4.1],[-2.42,-2.18,3.9,5.85],[2.18,2.42,3.9,5.85],[-1.24,-1.16,4.1,5.2],[3,4.5,-6.1,-5],[-5.5,-3.4,4.1,4.66],[3.4,5.5,4.1,4.66],
  // мебель: кровать, тумба, шкаф, сундук, стол с копилкой, книги, камин, обеденный стол, стойка, кадки
  [-5.95,-4.3,-.9,1.85],[-5.95,-5.25,-1.6,-1.05],[-6,-5.12,-3.45,-1.9],[-5.05,-3.72,-4.6,-3.78],[-2.87,-1.13,-4.5,-3.55],[-.8,.9,-4.8,-4.34],[2.5,5,-4.95,-3.98],[2.95,5.8,1.25,1.85],[3.55,5.15,.75,2.35],[4.15,4.55,.15,.8],[-5.85,-5.25,2.15,3.35],[1.55,1.9,3.05,3.4],[-1.9,-1.55,3.05,3.4],[5.4,5.7,3,3.3],[-4.45,-4.15,3.05,3.35],
  [3.3,3.9,5.9,6.5],[-7.5,-6.95,-4.2,-2.9],[7.1,8.1,-1.1,.75],[8.5,10.7,1,2.6],...LP.map(([x,z])=>[x-.15,x+.15,z-.15,z+.15]),[9.7,11.1,-4.2,-2.8],[-2.1,2.1,17.2,17.8],[-2.2,-1.3,17.1,17.9],[1.3,2.2,17.1,17.9]];
 const blocked=(x,z)=>{if(x<-26.2||x>26.2||z<-11.6||z>29.2)return true;for(const w of WL)if(x>w[0]-.3&&x<w[1]+.3&&z>w[2]-.3&&z<w[3]+.3)return true;return false};
 // каменные плиты дорожек одним вызовом
 {const B=HB();for(const[a,b,c,d]of PTH){const X=c-a,Z=d-b,l=Math.hypot(X,Z),n=Math.max(1,Math.round(l/.58));for(let i=0;i<=n;i++)for(const e of[-1,1]){if(Math.random()<.14)continue;const t=Math.min(1,(i+(e>0?.5:0))/n),x=a+X*t-Z/l*e*.3+rnd(-.07,.07),z=b+Z*t+X/l*e*.3+rnd(-.07,.07);if(Math.hypot(x+4.6,z-10.2)<2.7||Math.hypot(x+5.3,z-6.3)<2.3)continue;lb(B,x,z,rnd(-.3,.3))(0,.012,0,rnd(.4,.58),.05,rnd(.36,.52),hv(pick([0xe2d8c2,0xcfc4ae,0xd8cdb8]),.07),0,31)}}const m=B.mesh();m.castShadow=false;m.userData.dyn=1;sc.add(m)}
""")
# звери и питомец: место есть только у купленных загонов и будки
H=rep(H,"<p>Звери растут, только когда сыты. Кормите их через кормушку рядом, они едят сами.</p>","<p>Звери растут, только когда сыты. Кормите их через кормушку рядом, они едят сами. Занято мест: <b>${S.tamed.length} из ${penN()}</b>.${S.tamed.length>=penN()&&!own('p2')?' Второй загон продаётся рядом.':''}</p>")
H=rep(H,"...(S.tamed.length<10?['hen','sheep','cow']","...(S.tamed.length<penN()?['hen','sheep','cow']")
H=rep(H,"if(kk&&S.tamed.length<10&&","if(kk&&S.tamed.length<penN()&&")
H=rep(H,"pb=PENS[i%2];b.position.set","pw=PENS.filter((_,j)=>own('p'+(j+1))),pb=pw.length?pw[i%pw.length]:PENS[0];b.position.set")
H=rep(H,"homePet.position.set(14.5,0,-.9);homePet.rotation.y=.2;","{const o=own('pet');homePet.position.set(o?14.5:2.7,o?.05:0,o?-1.25:7.5)}homePet.rotation.y=.2;")
# котёл над костром
H=rep(H," at(KTL,.3,.22,0);KTL.visible=false;cf.add(KTL);"," at(KTL,.34,.27,0);KTL.visible=false;KTL.userData.dyn=1;LOT.cook.g.add(KTL);")
# точки действия: общие всегда, у построек только после покупки
H=rep(H," const inter=[\n {p:new V3(6.2,0,18.6)"," const inter=[],baseI=[\n {p:new V3(6.2,0,18.6)")
H=rep(H," {p:new V3(10.5,0,pz0-.8),r:2.2,get label(){const h=S.tamed",""" {p:new V3(-2,0,-3.1),r:1.5,get label(){return`Копилка: ${DB.acc.gold} золота для всех героев`},act(){goldBox()}},
 {p:new V3(0,0,17.2),r:2.6,label:'Камень телепорта: в город',act(){goL('city','tp')}}],
 feedW=()=>{modal('Кормушка',`<p>Звери едят сами, когда проголодаются. Один корм наполняет сытость зверя полностью, его хватает примерно на 45 минут. Без еды зверь слабеет, а умирает только через 30 минут голода. Детёныш вырастает за 15 минут.</p><p>В кормушках: <b>${S.feeder}</b> корма. Взрослые сытые звери иногда приносят детёнышей.</p>`,
  [...FEEDK.filter(k=>(S.store[k]||0)>0).map(k=>{const n=S.store[k];return[`${rname(k)} → корм (${n})`,()=>{S.feeder+=n;S.store[k]=0;toast(`+${n} корма`);renderStore();save()}]}),['Закрыть',null,'ghost']])},
 LOTI={p1:[{p:new V3(11.1,0,4.75),r:1.7,get label(){const h=S.tamed""")
H=rep(H,"},act(){penModal()}},{p:new V3(14.6,0,pz0-.8),r:2.2,get label(){return 'Второй загон'},act(){penModal()}},{p:new V3(16.2,0,4.6),r:1.4,get label(){return `Кормушка: ${S.feeder} корма`},act(){toast(`В кормушках ${S.feeder} корма. Пополнить можно у первой кормушки`)}},","},act(){penModal()}},{p:FD.clone(),r:1.5,get label(){return`Кормушка: ${S.feeder} корма`},act(){feedW()}}],\n p2:[{p:new V3(14.35,0,4.75),r:1.5,label:'Второй загон',act(){penModal()}},{p:FD2.clone(),r:1.3,get label(){return`Кормушка: ${S.feeder} корма`},act(){feedW()}}],")
H=cut(H," {p:FD.clone(),r:1.7,get label(){return `Кормушка"," {p:CF.clone(),r:1.9,"," cook:[")
H=rep(H," {p:CA.clone(),r:1.7,","],\n alch:[{p:CA.clone(),r:1.7,")
H=rep(H," {p:AN.clone(),r:1.6,label:'Наковальня: кузнечное дело',act(){openCraft('smith',CH)}},","],\n smith:[{p:AN.clone(),r:1.7,label:'Наковальня: кузнечное дело',act(){openCraft('smith',CH)}}],")
H=rep(H,"  {p:new V3(-9.8,0,-2.7),r:1.6,label:'Кожевенная рама: кожевничество',act(){openCraft('skin',CH)}},"," skin:[{p:new V3(-9.7,0,-1.9),r:2,label:'Кожевня: кожевничество',act(){openCraft('skin',CH)}}],")
H=rep(H,"  {p:new V3(-14,0,-2.4),r:1.6,label:'Стол чар: наложение чар',act(){openCraft('ench',CH)}},{p:new V3(-14,0,.8),r:1.6,label:'Пюпитр писца: начертание',act(){openCraft('insc',CH)}},"," ench:[{p:new V3(-14,0,-2.1),r:1.9,label:'Стол чар: наложение чар',act(){openCraft('ench',CH)}}],\n insc:[{p:new V3(-14,0,1.5),r:1.7,label:'Пюпитр писца: начертание',act(){openCraft('insc',CH)}}],")
H=rep(H,"  {p:new V3(14.5,0,-1.2),r:1.8,get label(){return S.cpet?`Место питомца: ${S.cpet.n}${S.petBuff?' (сыт)':''}`:'Место питомца'},act(){petModal()}}];"," pet:[{p:new V3(14.5,0,-1),r:1.8,get label(){return S.cpet?`Дом питомца: ${S.cpet.n}${S.petBuff?' (сыт)':''}`:'Дом питомца'},act(){petModal()}}]};")
H=rep(H," beds.forEach((b,i)=>inter.push({p:new V3(BEDP[i][0],0,BEDP[i][1]),"," beds.forEach((b,i)=>(LOTI['g'+((i/3|0)+1)]=LOTI['g'+((i/3|0)+1)]||[]).push({p:new V3(BEDP[i][0],0,BEDP[i][1]),")
assert "],\n alch:[" in H
# что не склеивать, свет ночью
H=rep(H,"for(const b of beds)b.userData.sp.userData.dyn=1;for(const o of[cry,disk,vort,liq,kLiq,KTL,spoon,meat,fdFill,flag,...orb,...flames,...smoke,...LAN])","for(const o of[cry,disk,vort,flag,...orb,...smoke,...LAN])")
H=rep(H,"G.push([CF.x,.6,CF.z,5.4,0xffbc70,.6],[-5.3,.8,5.8,3.4,0xffa858,.55],[0,2,18.6,6,0x58e8d8,.18]);H.push([CF.x,.7,CF.z,2.4,0xff7a30],[-1.75,1.2,-3.6,.9,0xffc070]);","G.push([0,2,18.6,6,0x58e8d8,.18]);H.push([-1.75,1.2,-3.6,.9,0xffc070]);YL.G=G;YL.H=H}catch(e){console.warn(e)}\n/*END*/")
i=H.index("/*END*/");j=H.index(" views.home={sc,cam",i);H=H[:i]+H[j:]
# вход и такт
H=rep(H,"enter(){setHero(sc);groundH=homeGH;","enter(){setHero(sc);groundH=homeGH;if(LK.filter(own).join()!==LOTK)yard();")
H=rep(H,"restoreSpot('home')){P.pos.set","restoreSpot('home')||blocked(P.pos.x,P.pos.z)){P.pos.set")
H=rep(H,"update(dt){if(!sc.userData.tx)","lots:LOT,buy:k=>buyLot(k),lotModal:k=>lotModal(k),pic:k=>lotPic(k),yard:()=>yard(),update(dt){if(!sc.userData.tx)")
H=rep(H,"T+=dt;const mv=moveP(dt,blocked,mods().spd);","T+=dt;const mv=moveP(dt,blocked,mods().spd);raiseTick(dt);")
H=rep(H,"   flames.forEach((f,i)=>{f.scale.y=1+Math.sin(T*14+i*1.7)*.35;f.position.y=.3+Math.sin(T*9+i)*.04});cfl.intensity=.9+Math.sin(T*15)*.2+(cook?.3:0);","""   const oc1=own('cook'),os1=own('smith'),oe1=own('ench');if(oc1)flames.forEach((f,i)=>{f.scale.set(1+Math.sin(T*11+i*2)*.08,1+Math.sin(T*(13+i*3)+i*1.7)*.22,1);f.rotation.y=Math.sin(T*(2+i)+i)*.3});cfl.intensity=oc1?.9+Math.sin(T*15)*.2+(cook?.3:0):0;
   fgl.intensity=os1?.65+Math.sin(T*9)*.12+Math.sin(T*23)*.06:0;if(os1){coal.scale.y=1+Math.sin(T*7)*.12;if(Math.random()<dt*2.2)burst(sc,new V3(-6.05+rnd(-.3,.3),.6,6.35),0xffa040,1,.35,1.7,.05,.8,-.2);if(Math.random()<dt*3)burst(sc,new V3(-6.05,2.75,5.7),0x8a8a96,1,.15,1,.16,1.5,-.35)}
   if(oe1){crys.rotation.y=T*1.1;crys.position.y=1.76+Math.sin(T*1.7)*.09;runeG.scale.y=1+Math.sin(T*2.2)*.02;if(Math.random()<dt*5){const a=rnd(0,PI*2);burst(sc,new V3(-14+Math.cos(a)*1.3,.35,-2.5+Math.sin(a)*1.3),0xb070ff,1,.1,1.1,.06,1.3,-.25)}}
   if(own('g3')){bees.rotation.y=T*1.9;bees.position.y=1.25+Math.sin(T*3.1)*.1}""")
H=rep(H,"0x6af0e0,1,.1,1.5,.07,1.4,-.3);burst(sc,CF.clone()","0x6af0e0,1,.1,1.5,.07,1.4,-.3);if(oc1)burst(sc,CF.clone()")
H=rep(H,"   if(brew){brew.t+=dt;","   if(!own('alch'));else if(brew){brew.t+=dt;")
H=rep(H,"spoon.position.x=.1*Math.cos(T*4);spoon.position.z=.1*Math.sin(T*4);","spoon.position.x=-.6+.12*Math.cos(T*4);spoon.position.z=.15+.12*Math.sin(T*4);")
a=H.index("const sp=beds[i].userData.sp,v=S.beds[i];");b=H.index("   fdFill.visible=S.feeder>0;",a)
H=H[:a]+"""const m=beds[i],v=S.beds[i],on=v>=0&&own('g'+((i/3|0)+1));m.visible=on;if(!on)return;const st=v>=1?2:v>.45?1:0,k=pk?S.bedK[i]:'carrot',q=k+st;if(m.userData.q!==q){m.userData.q=q;m.geometry=plantGeo(k,st)}
    m.matrix.set(1,Math.sin(T*1.7+i*1.3)*.09,0,m.userData.x,0,st>1?1:st?.72+.28*(v-.45)/.55:.45+.55*v/.45,0,.58,0,Math.sin(T*1.2+i)*.05,1,m.userData.z,0,0,0,1);m.matrixWorldNeedsUpdate=true;if(st>1&&Math.random()<dt*.8)burst(sc,new V3(m.userData.x+rnd(-1.1,1.1),1,m.userData.z+rnd(-.4,.4)),0xffe890,1,.1,.7,.06,.9,-.1)});
"""+H[b:]
H=rep(H,"   fdFill.visible=S.feeder>0;fdFill.scale.y=Math.min(1,S.feeder/6)+.2;\n   let died=null;S.tamed.forEach(t=>{","   for(const f of fdFill){f.visible=S.feeder>0;f.scale.y=Math.min(1,S.feeder/6)*.8+.2}\n   let died=null;const penOn=penN()>0;if(penOn)S.tamed.forEach(t=>{")
H=rep(H,"   breed+=dt;if(breed>240)","   if(penOn)breed+=dt;if(breed>240)")
H=H.replace("beds.forEach((b,i)=>inter.push","beds.forEach((b,i)=>inter.push")
H=rep(H,"S.beds.forEach((t,i)=>{if(!beds[i])return;const pk=","S.beds.forEach((t,i)=>{if(!beds[i])return;const pk=")
s=s[:i0]+H+s[i1:]
# карта двора: таблички другим цветом
s=rep(s,"ctx.fillStyle=/Врата|Дорога/.test(it.label)?'#7ad0ff':'#ffd040';","ctx.fillStyle=/Врата|Дорога/.test(it.label)?'#7ad0ff':it.lot?'#ff9a5a':'#ffd040';")
# звуки покупки
s=rep(s,"  thud:()=>impact(.8,false),","""  thud:()=>impact(.8,false),
  build:()=>{[0,.17,.31,.5,.66,.86,1.02,1.2].forEach((t,i)=>{const j=rnd(.86,1.16);noise('bandpass',(i%2?820:1250)*j,3.2,.001,.055,.5,null,t);tone((i%2?150:205)*j,'sine',.001,.09,.5,70,t);if(i%3===2)noise('lowpass',420,1,.004,.18,.4,90,t)})},
  seal:()=>{[784,1175,1568,2349].forEach((f,i)=>{tone(f,'sine',.003,.5,.1,null,i*.07);tone(f*2.01,'sine',.003,.28,.03,null,i*.07)});tone(392,'triangle',.004,.4,.1,null,.02);noise('highpass',6500,.6,.02,.4,.05)},""")
# кошелёк под портретом и вид окна покупки
s=rep(s,'<div class="ubar xp" title="Опыт"><i id="uxp"></i></div></div></div>','<div class="ubar xp" title="Опыт"><i id="uxp"></i></div></div></div>\n  <div id="pur"><span title="Золото героя"><i class="coin"></i><b id="pgold">0</b></span><span title="Печати очага: на них обустраивают дом. Общие для всех героев"><i class="seal"></i><b id="pseal">0</b></span></div>')
s=rep(s,"#unit.on{display:flex}","""#unit.on{display:flex}
#pur{position:absolute;left:100px;top:112px;display:none;gap:6px;z-index:4;pointer-events:none}#unit.on~#pur{display:flex}#pur[hidden]{display:none!important}
#pur span{position:relative;display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px 0 6px;border-radius:13px;background:#140f1be6;border:1px solid #6a5130;font:600 14px Rubik,system-ui,sans-serif;color:#ffe9bf;font-variant-numeric:tabular-nums}
#pur span::after{content:attr(data-d);position:absolute;left:60%;top:100%;color:#a8f08a;font-weight:700;opacity:0;text-shadow:0 1px 3px #000}#pur span.bump::after{animation:purb 1.5s ease-out}#pur span.bump.less::after{color:#ffb08a}#pur span.bump{animation:purp .35s}
@keyframes purb{0%{opacity:0;transform:translateY(-4px)}15%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translateY(16px)}}@keyframes purp{40%{transform:scale(1.12);border-color:var(--gold)}}
i.seal,i.coin{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.28em;background:center/contain no-repeat;flex:none}
i.seal{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12.6' r='11' fill='%237a4a12'/%3E%3Ccircle cx='12' cy='11.6' r='10.6' fill='%23f0b83c'/%3E%3Ccircle cx='12' cy='11.6' r='8.2' fill='%23c9652a'/%3E%3Cpath d='M12 4.8c4 3.4 5.4 5.600 5 8.200-.4 2.700-2.500 4.200-5 4.200s-4.800-1.600-5-4.200c-.1-1.900.9-3.200 2.200-4.200.2 1.300.7 2 1.400 2.300C10.400 8.700 10.800 6.600 12 4.800z' fill='%23fff0c0'/%3E%3C/svg%3E")}
i.coin{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12.6' r='11' fill='%238a5a10'/%3E%3Ccircle cx='12' cy='11.6' r='10.6' fill='%23ffd04a'/%3E%3Ccircle cx='12' cy='11.600' r='7.8' fill='%23f0b22c'/%3E%3Cpath d='M12 6.500l1.700 3.300 3.600.5-2.600 2.500.6 3.600-3.300-1.700-3.300 1.700.6-3.600-2.600-2.500 3.600-.5z' fill='%23fff0b0'/%3E%3C/svg%3E")}
body.touch #pur{left:81px;top:91px;transform:scale(.8);transform-origin:0 0}body.pon #party{top:150px}body.touch.pon #party{top:122px}body:has(#modal.on) #pur,body:has(#inv.on) #pur,body:has(#crw.on) #pur,body:has(#vend.on) #pur,body:has(#bigmap.on) #pur{display:none!important}
.lotp{display:block;width:100%;aspect-ratio:12/7;object-fit:cover;border-radius:10px;border:1px solid #6a5130;margin:4px 0 10px}.lotc{font-size:22px;margin:10px 0 6px}.lotc .dim{font-size:15px;margin-left:8px}.lotc i.seal{vertical-align:-.22em}
.slist{list-style:none;margin:10px 0;padding:0;display:grid;gap:6px}.slist li{display:grid;grid-template-columns:46px 24px 1fr;align-items:center;padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.05)}.slist li b{text-align:right;padding-right:6px;color:#ffd77a}""")
s=rep(s,"if((UIT-=dt)<=0){UIT=.2;updUnit()}","if((UIT-=dt)<=0){UIT=.2;updUnit();purse()}")
open(out,'w',encoding='utf-8').write(s);print('p9 ok',len(s))
