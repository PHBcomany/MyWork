# v47, часть 3: двор. Украшения стоят, освещают, мешают пройти, на них сидят
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
# ---- трава и цветы запоминают свои места, старые камни, грибы и кусты заменены новыми ----
rep(" // трава, цветы, кусты, камни\n const noG="," // трава, цветы, кусты, камни. LITT: что прячется под украшениями, LITP: места камней, грибов и кустов\n const LITB=[[-23,-9],[23,-7],[-24,14],[23,17],[-16,26],[16,27]],LITT=[],litE=(im,n,r)=>({im,n,r,b:im.instanceMatrix.array.slice()});let LITP={lst:[],lmu:[],bsh:LITB.map(([x,z])=>[x,z,rnd(1,1.45)])},GT=null;\n const noG=")
rep("tm.count=n;tm.castShadow=false;tm.receiveShadow=true;sc.add(tm);","tm.count=n;tm.castShadow=false;tm.receiveShadow=true;sc.add(tm);LITT.push(litE(tm,n,.22));")
rep("fm.count=n;sc.add(fm);\n","fm.count=n;sc.add(fm);LITT.push(litE(fm,n,.2));\n")
i=s.index("  const bush=VB();for(let x=-4;x<=4;x++)");j=s.index("  for(let i=0;i<13;i++){const x=rnd(-25.5,25.5)",i);s=s[:i]+s[j:]
i=s.index("  for(let i=0;i<13;i++){const x=rnd(-25.5,25.5)");e="g.position.set(x,homeGH(x,z),z);sc.add(g)}}\n";j=s.index(e,i)+len(e)
assert j-i<1500,j-i
s=s[:i]+"  for(let i=0;i<16;i++){const x=rnd(-25.5,25.5),z=rnd(-11,28.5);if(!noG(x,z))LITP.lst.push([x,z,rnd(.7,1.25)])}\n  for(let i=0;i<30;i++){const x=rnd(-25,25),z=rnd(-10,28);if(!noG(x,z))LITP.lmu.push([x,z,rnd(.75,1.2)])}}\n"+s[j:]
# ---- портал: как в столице ----
i=s.index(" const pt=new THREE.Group(),PS=[0x6a6676,");j=s.index(" const pl=new THREE.PointLight(0x4ae0d0,1.8,9,1.4);",i)
s=s[:i]+s[j:]
rep("new THREE.PointLight(0x4ae0d0,1.8,9,1.4)","new THREE.PointLight(0xa878ff,1.5,9,1.4)")
rep("[-2.1,2.1,17.2,17.8],[-2.2,-1.3,17.1,17.9],[1.3,2.2,17.1,17.9]];","[-1.65,1.65,17.1,17.9]];")
rep("for(const o of[cry,disk,vort,flag,...orb,...smoke,...LAN])","for(const o of[flag,...smoke,...LAN])")
rep("G.push([0,2,18.6,6,0x58e8d8,.18]);","G.push([0,2,18.4,6,0xb48aff,.3]);")
i=s.index("   cry.rotation.y+=dt;cry.position.y=");j=s.index("fire.intensity=1+Math.sin(T*13)*.12",i);s=s[:i]+"   "+s[j:]
rep("burst(sc,new V3(rnd(-1,1),.4,12.5+rnd(-1,1)),0x6af0e0,1,.1,1.5,.07,1.4,-.3);","")
rep("gate:[0,17.5,.75,1.3,0x9ff4ff],walk:1,","gate:[0,17.5,.87,1.3,0xc49aff],walk:1,")
# ---- двор: стены, дела и свет вместе с украшениями ----
rep(" const WL=[];\n function yard(){"," const WL=[],WLB=[];\n function yard(){")
rep("L.g.visible=o}signs();\n  WL.length=0;WL.push(...walls);for(const k of LK){const L=LOT[k];if(own(k))WL.push(...L.wl);else{const x=L.cx+L.sx,z=L.cz+L.sz;WL.push([x-.8,x+.8,z-.2,z+.1])}}","L.g.visible=o}signs();yardSt()}\n function yardSt(){\n  WLB.length=0;WLB.push(...walls);for(const k of LK){const L=LOT[k];if(own(k))WLB.push(...L.wl);else{const x=L.cx+L.sx,z=L.cz+L.sz;WLB.push([x-.8,x+.8,z-.2,z+.1])}}WL.length=0;WL.push(...WLB,...DWL);")
rep("act(){lotModal(k)}})}\n  homeMapCv=null;yardLight()}","act(){lotModal(k)}})}\n  decInter();homeMapCv=null;yardLight()}")
rep("   const u=sc.userData,z=own('alch')?[[3.3,.6,-2,3,0x90e070,.35]]:[];","   const u=sc.userData,z=own('alch')?[[3.3,.6,-2,3,0x90e070,.35]]:[];for(const t of DIT){const g=(t.D.g||[]).slice(),h=(t.D.h||[]).slice();if(t.k==='braz'){const c=BRZ[(t.q[4]||0)%4][1];g.push([0,1,0,4.4,c,1]);h.push([0,1.2,0,1.9,c])}for(const q of g){const a=rot4(t.r,q[0],q[2]);(t.D.in?z:G).push([t.x+a[0],q[1],t.z+a[1],q[3],q[4],q[5]])}for(const q of h){const a=rot4(t.r,q[0],q[2]);H.push([t.x+a[0],t.y+q[1],t.z+a[1],q[3],q[4]])}}")
rep("if(u.hal){sc.remove(u.hal);u.hal.geometry.dispose()}u.hal=halos(sc,H)}","const hm=u.hal&&u.hal.material;if(u.hal){sc.remove(u.hal);u.hal.geometry.dispose()}u.hal=halos(sc,H,hm)}")
# питомец без будки ложится на свободное место
rep("{const o=own('pet');homePet.position.set(o?14.5:2.7,o?.05:0,o?-1.25:7.5)}","{const o=own('pet'),q=o?[14.5,-1.25]:[[2.7,7.5],[-2.7,7.6],[3.4,8.6],[-3.6,8.4],[2.6,10],[-2,12],[2.6,12.6]].find(q=>!DIT.some(t=>rHit(t.F,[q[0]-.5,q[0]+.5,q[1]-.6,q[1]+.6],0)))||[0,7.2];homePet.position.set(q[0],o?.05:0,q[1])}")
# крыша открывается и тогда, когда ставят вещь в комнату, стоя у дома
rep("const p=P.pos,inn=p.x>-6.4&&p.x<6.4&&p.z<3.95&&p.z>-5.2;","const p=P.pos,inn=p.x>-6.4&&p.x<6.4&&p.z<3.95&&p.z>-5.2||decIn();")
# ---- код украшений ----
rep(" views.home={sc,cam,ui:'#ui-home',",rd('decor_y.js')+rd('decor_a.js')+" views.home={sc,cam,ui:'#ui-home',")
rep("onInv:renderStore,enter(){setHero(sc);groundH=homeGH;if(LK.filter(own).join()!==LOTK)yard();","onInv(){renderStore();decSync()},dec:{mode:decMode,on:()=>!!DM,off:decOff,back(){if(!DM)return false;decCan();return true},key:decKey,tap:decTap,poke:decPoke,anim:decAnim,body:decBody,items:()=>DIT,why:decWhy,way:decWay,put:decPut,turn:decTurn,store:decStore,sync:decSync,seat:()=>P.seat,sub:()=>homeSub(),dm:()=>DM},leave(){seatEnd();decOff()},enter(){setHero(sc);groundH=decGH;litMk();if(LK.filter(own).join()!==LOTK)yard();decSync();")
rep("$('#hsub').textContent=`${C.n} · ${(n=>n<1?'двор ждёт хозяина':n<4?'двор понемногу оживает':n<8?'хозяйство растёт':n<12?'крепкое хозяйство':'настоящая усадьба')(HOMEK.filter(own).length)}`;syncAnimals();","homeSub();syncAnimals();")
rep("T+=dt;const mv=moveP(dt,blocked,mods().spd);raiseTick(dt);","T+=dt;const mv=P.seat?seatTick(dt):moveP(dt,blocked,mods().spd);raiseTick(dt);")
rep("placeHero(sc);animHero(P.h,dt,mv,false);dust(sc,dt);follow(cam,off,Math.min(1,dt*5));\n   fire.intensity","placeHero(sc);animHero(P.h,dt,mv,false);decSeatPose();dust(sc,dt);follow(cam,DM?offD:off,Math.min(1,dt*5));CUTP.value.set(P.pos.x,(P.gh||0)+P.y+(P.seat?1.9:1),P.pos.z);CUTE.value.copy(cam.position);decTick(dt);decAimTick(dt);\n   fire.intensity")
rep("const off=new V3(0,13,10);\n sc.add(new THREE.HemisphereLight(0xa8b8ff,0x3a2a20,.5));","const off=new V3(0,13,10),offD=new V3(0,15.5,11);\n sc.add(new THREE.HemisphereLight(0xa8b8ff,0x3a2a20,.5));")
rep("   const n=nearest(inter);this.near=n;showHint($('#hhint'),n)}};\n $('#crb').onclick","   const n=DM?null:P.seat?SEATI:nearest(inter);this.near=n;showHint($('#hhint'),n)}};\n $('#crb').onclick")
# ---- герой сидит и лежит ----
rep(" // приём накладывается поверх обычной позы\n"," // герой сидит: колени согнуты, руки на коленях. Лежит в гамаке: руки за головой\n if(u.sit>0){const j=u.sit,b=idle*.02;if(u.lie){lL=lerp(lL,.02,j);lR=lerp(lR,-.2,j);kL=lerp(kL,.08,j);kR=lerp(kR,.5,j);aL=lerp(aL,-2.7+b,j);aR=lerp(aR,-2.7+b,j);aLz=lerp(aLz,.42,j);aRz=lerp(aRz,0,j);eL=lerp(eL,-1.9,j);eR=lerp(eR,-1.9,j);lean=lerp(lean,0,j);hx=lerp(hx,.16,j)}else{const q=Math.sin(u.t*.8)*.05;lL=lerp(lL,-1.02+q,j);lR=lerp(lR,-1.02-q,j);kL=lerp(kL,1.42+q*2,j);kR=lerp(kR,1.42-q*2,j);aL=lerp(aL,-.62+b,j);aR=lerp(aR,-.62-b,j);aLz=lerp(aLz,.08,j);aRz=lerp(aRz,0,j);eL=lerp(eL,-.72,j);eR=lerp(eR,-.72,j);lean=lerp(lean,-.05+b,j);hx=lerp(hx,.06,j)}twist=lerp(twist,0,j);roll=lerp(roll,0,j)}\n // приём накладывается поверх обычной позы\n")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p3 ok',len(s.encode()))
