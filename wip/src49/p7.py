# версия 49, часть 7: двор героя зимой: снег на крышах, заборе, холмах, кустах и украшениях, снегопад
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
D='/tmp/qa/town/src49/'
R=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
i=s.index("(()=>{const sc=new THREE.Scene();sc.background=new THREE.Color(0x252848);");s=s[:i]+R('nyyard.js')+s[i:]
# --- украшения двора, колодец, телега, кусты
rep("DPROP[k].f(v,h,g,PSR(k.length*17+k.charCodeAt(1)),c||0xc8483e,bi||0);G=","DPROP[k].f(v,h,g,PSR(k.length*17+k.charCodeAt(1)),c||0xc8483e,bi||0);if(NYR)nyDecor(k,v,h,g);G=")
# --- трава сухая и редкая, вместо цветов ягоды из-под снега
rep("const cl=Math.sin(x*.7)+Math.cos(z*.6);if(cl<-.6&&Math.random()<.6)continue;","const cl=Math.sin(x*.7)+Math.cos(z*.6);if(cl<-.6&&Math.random()<.6||NYR&&Math.random()<.74)continue;")
rep("c.setHex(pick([0x5a9a40,0x4a8a3a,0x6aaa48,0x7ab84a,0x3f7a34,0x8ab858]));","c.setHex(pick(NYR?[0xe6d6a4,0xd8c690,0xcabb8c,0xf0e2b4]:[0x5a9a40,0x4a8a3a,0x6aaa48,0x7ab84a,0x3f7a34,0x8ab858]));")
rep("const fg=fgeo(VB().b(0,0,0,1,4,1,0x4a8a3a)","const fg=NYR?nyTwig():fgeo(VB().b(0,0,0,1,4,1,0x4a8a3a)")
rep("if(Math.random()<.4)continue;m4.compose(pv.set(x,homeGH(x,z),z)","if(Math.random()<(NYR?GFXT==='low'?.92:.86:.4))continue;m4.compose(pv.set(x,homeGH(x,z),z)")
rep("c.setHex([0xff6a7a,0xffe070,0x8ab0ff,0xffffff,0xd08aff][(ph+5)%5]);","c.setHex(NYR?SNR:[0xff6a7a,0xffe070,0x8ab0ff,0xffffff,0xd08aff][(ph+5)%5]);")
# --- каменная стена: шапки на зубцах, столбах и по верху кладки
rep("add(ax+dx*(t+.5),2.0,az+dz*(t+.5),dx?.5:.66,.34,dz?.5:.66,pick(SC2))}","add(ax+dx*(t+.5),2.0,az+dz*(t+.5),dx?.5:.66,.34,dz?.5:.66,pick(SC2));if(NYR&&!gate){const m=Math.floor(t)%2===0;add(ax+dx*(t+.5),(m?2.17:1.8)+.05,az+dz*(t+.5),dx?m?.54:1.02:rnd(.58,.72),rnd(.1,.16),dz?m?.54:1.02:rnd(.58,.72),SNR)}}")
rep("add(x,2.62,z,1.15,.25,1.15,0x5a5450)}}","add(x,2.62,z,1.15,.25,1.15,0x5a5450);if(NYR){add(x,2.82,z,1.06,.16,1.06,SNR);add(x+rnd(-.1,.1),2.94,z+rnd(-.1,.1),.62,.1,.62,SNR)}}}")
# --- холмы и горы за стеной
rep("M(pick([0x4a7a3a,0x55803f,0x3f6f34]))","M(pick(NYR?[SNC,SNR,sd(SNC,.96)]:[0x4a7a3a,0x55803f,0x3f6f34]))")
rep("M(0x8a90b0)),0,h/2+.6,0);m.add(cap)","M(NYR?0xb4c4da:0x8a90b0)),0,h/2+.6,0);m.add(cap)")
# --- дом: снег на скатах, мансардах и над крыльцом, еловые ветки в ящиках
rep("const flowers=(b,x,y,z,w,ax)=>{for(let i=0,n=Math.round(w/.17);i<n;i++){const t=-w/2+(i+.5)*w/n,q=rnd(-.07,.07),h=rnd(.1,.2),X=ax?x+q:x+t,Z=ax?z+t:z+q;","const flowers=(b,x,y,z,w,ax)=>{for(let i=0,n=Math.round(w/.17);i<n;i++){const t=-w/2+(i+.5)*w/n,q=rnd(-.07,.07),h=rnd(.1,.2),X=ax?x+q:x+t,Z=ax?z+t:z+q;if(NYR){b(X,y+h*.45,Z,.14,h*.9,.14,hv(pick([0x2f6a46,0x28603e,0x3a7650]),.08),4,31);const k=Math.random();if(k<.3)b(X,y+h+.02,Z,.09,.08,.09,0xd8323a,4,31);else if(k<.75)b(X,y+h+.01,Z,.17,.06,.17,SNR,4,31);continue}")
rep("B.ob([(x0+x1)/2,y0+rise*k+v[1]*(t/2+o),z0+s*run*(1-k)+v[2]*(t/2+o)],[s,0,0],v,d,x1-x0,t,q+.1,hv(r%2?sd(col,.93):col,.03),1)}};","B.ob([(x0+x1)/2,y0+rise*k+v[1]*(t/2+o),z0+s*run*(1-k)+v[2]*(t/2+o)],[s,0,0],v,d,x1-x0,t,q+.1,hv(r%2?sd(col,.93):col,.03),1)}if(NYR)snPitch(B,[(x0+x1)/2,y0+rise+(t+.05)*run/L,z0+s*(t+.05)*rise/L],[0,-rise/L,s*run/L],[0,run/L,s*rise/L],x1-x0,L)};")
rep("B.ob([x+d[0]*e/2+v[0]*t/2,y+h+d[1]*e/2+v[1]*t/2,z+d[2]*e/2+v[2]*t/2],u,v,d,l,t,e,col,1)}};","B.ob([x+d[0]*e/2+v[0]*t/2,y+h+d[1]*e/2+v[1]*t/2,z+d[2]*e/2+v[2]*t/2],u,v,d,l,t,e,col,1);if(NYR)snPitch(B,[x+v[0]*t,y+h+v[1]*t,z+v[2]*t],d,v,l-.06,e,Math.min(1,e/3))}};")
# конёк дома, мансард и крыльца
rep("b(0,6.5,-.62,14.1,.2,.42,0x7a3a28,2);for(let x=-6.6;x<7;x+=1.1)b(x,6.6,-.62,.34,.12,.5,hv(0x8a4430,.06),1);","b(0,6.5,-.62,14.1,.2,.42,0x7a3a28,2);for(let x=-6.6;x<7;x+=1.1)b(x,6.6,-.62,.34,.12,.5,hv(0x8a4430,.06),1);if(NYR)for(let x=-7;x<6.9;){let w=rnd(.8,1.7);if(7-x-w<.6)w=7-x;b(x+w/2,6.68+rnd(0,.04),-.62,w,.15,.6,snC(.01),8,31);x+=w}")
rep("b(x,6.24,1.4,.18,.12,3.2,0x7a3a28,2);","b(x,6.24,1.4,.18,.12,3.2,0x7a3a28,2);if(NYR)b(x,6.36,1.4,.3,.13,3.14,snC(.01),8,31);")
rep("b(0,4.28,4.75,.24,.14,3.2,0x7a3a28,2);","b(0,4.28,4.75,.24,.14,3.2,0x7a3a28,2);if(NYR)b(0,4.42,4.7,.38,.14,3.06,snC(.01),8,31);")
# труба: шапка по краям, дымоход чистый
rep("b(3.75,7.26,-5.5,1.2,.22,.8,0x9a5a44,5,31);","b(3.75,7.26,-5.5,1.2,.22,.8,0x9a5a44,5,31);if(NYR){for(const e of[-1,1]){b(3.75,7.2,-5.5+e*.53,1.84,.12,.26,snC(),8,31);b(3.75+e*.77,7.2,-5.5,.28,.11,.82,snC(),8,31)}}")
# --- постройки: столбики забора, навес загона, крыша будки, пугало и улей
rep("fnc(b,1,hd-.1,-hw+.1,hw-.1,0);fnc(b,0,-hw+.1,-hd+.1,hd-.1,0,{s0:1,s1:1});","B.sn=NYR?1:0;fnc(b,1,hd-.1,-hw+.1,hw-.1,0);fnc(b,0,-hw+.1,-hd+.1,hd-.1,0,{s0:1,s1:1});")
rep("  // навес\n  const nx=","  // навес\n  B.sn=0;const nx=")
rep("2.86,.12,2.02,0xa8583e,1);","2.86,.12,2.02,0xa8583e,1);if(NYR)snPitch(B,[nx,1.76+c*.06+s*1.01,nz+.02+s*.06-c*1.01],[0,-s,c],[0,c,s],2.82,2.02,.8);")
rep("pkt(b,1,-hd+.14,-hw+.2,hw-.2,H,.72);pkt(b,0,-hw+.14,-hd+.3,hd-.2,H,.72);","B.sn=NYR?1:0;pkt(b,1,-hd+.14,-hw+.2,hw-.2,H,.72);pkt(b,0,-hw+.14,-hd+.3,hd-.2,H,.72);")
rep("b(0,1.88,kz,.18,.13,1.8,0x5a2e20,2);","b(0,1.88,kz,.18,.13,1.8,0x5a2e20,2);if(NYR)b(0,1.99,kz,.28,.11,1.76,snC(.01),8,31);")
rep("pkt(b,1,-hd+.1,-hw+.1,hw-.1,0,.6,0xc89a62);","B.sn=NYR?1:0;pkt(b,1,-hd+.1,-hw+.1,hw-.1,0,.6,0xc89a62);")
rep("  for(const[x,z,c,f]of[[.95,.62,0xb8463a,0x7a4a2a],","  B.sn=0;for(const[x,z,c,f]of[[.95,.62,0xb8463a,0x7a4a2a],")
# участки, которые ещё продаются: снег лежит и на них
rep("hv(pick([0xa6865a,0x846643,0xb09268]),.06),4,16);","hv(pick([0xa6865a,0x846643,0xb09268]),.06),4,16);if(NYR)for(let i=0;i<9;i++)q(rnd(-w+.5,w-.5),.045+i*.0012,rnd(-h+.5,h-.5),rnd(.5,1.5),.03,rnd(.4,1.1),snC(.03),8,31);")
# --- вид из окна комнаты
rep("mx(0x7fb87a,0x16263a,n)","mx(NYR?0xe2ebf4:0x7fb87a,NYR?0x4a5c80:0x16263a,n)")
rep("mx(0x4f9246,0x0f1c26,n)","mx(NYR?0xc6d5e4:0x4f9246,NYR?0x344464:0x0f1c26,n)")
# --- рисунок снега на земле и снегопад. В комнате снег не идёт
rep(" views.home={sc,cam,ui:'#ui-home',"," if(NYR)snowUV(sc);let SNH=null;\n const nyYard=dt=>{const u=SNH.material.uniforms,a=sc.userData.inn?0:.9,k=sc.userData.dn&&sc.userData.dn.k||1;u.a.value+=(a-u.a.value)*Math.min(1,dt*6);SNH.visible=u.a.value>.03;u.t.value=(u.t.value+dt)%7200;u.o.value.set(cam.position.x-24,0,cam.position.z-31);u.px.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360));u.c.value.setRGB(.62+.38*k,.68+.32*k,.8+.2*k)};\n views.home={sc,cam,ui:'#ui-home',")
rep("enter(){setHero(sc);groundH=decGH;litMk();","enter(){setHero(sc);groundH=decGH;litMk();if(NYR&&!SNH)sc.add(SNH=nySnow(GFXT==='low'?170:GFXT==='mid'?320:560));")
rep("raiseTick(dt);houseFx(dt,T);","raiseTick(dt);houseFx(dt,T);if(SNH)nyYard(dt);")
# --- вместо грибов ёлочки-ростки, сугробы у стены и дома, куча снега с лопатой у дорожки
rep("lmu:{f(v,h,g,r,c,bi){","lmu:{hv:NYR?1:0,s:NYR&&GFXT!=='high'?1/8:0,f(v,h,g,r,c,bi){if(NYR){nyLit(v,bi);return}")
rep("for(let i=0;i<30;i++){const x=rnd(-25,25),z=rnd(-10,28);","for(let i=0;i<(NYR?22:30);i++){const x=rnd(-25,25),z=rnd(-10,28);")
rep("GT=gateMesh(1,0xc8a8ff,0xf2e6ff);","if(NYR){const D=[[],[]],W=26.75,qf=GFXT==='low'?1.35:1;for(let x=-23;x<25;x+=rnd(4.6,7.4)*qf)D[Math.random()<.5?0:1].push([x,-11.97,0,rnd(.85,1.3)]);for(const s of[-1,1])for(let z=-8;z<28;z+=rnd(5,8.4)*qf)D[Math.random()<.5?0:1].push([s*W,z,-s*PI/2,rnd(.85,1.25)]);D[0].push([5,4.02,0,.5],[-6.32,1.3,-PI/2,.72],[6.32,-3.6,PI/2,.7]);D[1].push([6.32,2.5,PI/2,.62],[-6.32,-1.6,-PI/2,.6],[-5.2,4.02,0,.42]);\n    D.forEach((L,i)=>{const im=new THREE.InstancedMesh(i?nyDrift(30,9,4,2.1):nyDrift(23,8,4.6,.4),VMS,L.length);L.forEach(([x,z,r,e],j)=>{im.setMatrixAt(j,m4.compose(p.set(x,DGY-.01,z),q.setFromAxisAngle(up,r),s.set(e,Math.min(1,e),e)));im.setColorAt(j,nyCo.setHex(0xffffff))});im.receiveShadow=true;im.castShadow=false;im.frustumCulled=false;im.userData.dyn=im.userData.keep=1;sc.add(im);LITT.push(litE(im,L.length,.5))});\n    for(const[x,z,r,h]of[[-2.15,12.7,.5,1],[2.05,8.35,-.4,0],[-5.9,13.1,1.2,0]]){const m=new THREE.InstancedMesh(nyPile(h),VMS,1);m.setMatrixAt(0,m4.compose(p.set(x,DGY-.01,z),q.setFromAxisAngle(up,r),s.setScalar(1)));m.setColorAt(0,nyCo.setHex(0xffffff));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.userData.dyn=m.userData.keep=1;sc.add(m);LITT.push(litE(m,1,.5))}}\n   GT=gateMesh(1,0xc8a8ff,0xf2e6ff);")
# --- огороды, загоны и будка: пятна снега по краям земли, снег на камнях бордюра
rep("  pkt(b,1,-hd+.14,-hw+.2,hw-.2,H,.72)" if False else "B.sn=NYR?1:0;pkt(b,1,-hd+.14,-hw+.2,hw-.2,H,.72);","if(NYR)nyRim(b,hw-.33,hd-.33,H+.012,15);if(NYR)for(let i=0;i<11;i++){const e=i%4,w=rnd(.4,1.25);if(e<2)b(rnd(-hw+.8,hw-.8),H+.062,(e?1:-1)*(hd-.14),w,.05,rnd(.2,.28),snC(.02),8,31);else b((e>2?1:-1)*(hw-.14),H+.062,rnd(-hd+.8,hd-.8),rnd(.2,.28),.05,w,snC(.02),8,31)}B.sn=NYR?1:0;pkt(b,1,-hd+.14,-hw+.2,hw-.2,H,.72);")
rep("hv([0x8e7048,0xb09468,0x7d9450][i%3],.06),4,16);","hv([0x8e7048,0xb09468,NYR?0x9c8258:0x7d9450][i%3],.06),4,16);if(NYR)nyRim(b,hw-.2,hd-.2,.06,20);")
rep("hv(i%2?0x9a7e56:0xc0a478,.06),4,16);\n  b(0,.09,kz,1.84,","hv(i%2?0x9a7e56:0xc0a478,.06),4,16);if(NYR)nyRim(b,hw-.15,hd-.15,.06,9);\n  b(0,.09,kz,1.84,")
# --- площадка портала: снег по углам
rep("sc.add(at(box(.94,.02,.94,M(pick([0x7a756a,0x958e80,0x6e6a60]))),x,pg[4]+.05,z))}","sc.add(at(box(.94,.02,.94,M(pick([0x7a756a,0x958e80,0x6e6a60]))),x,pg[4]+.05,z));if(NYR)for(const[x,z,w,d]of[[-2.3,18.9,1.1,1.4],[2.35,19.05,1,1.1],[-1.5,19.35,1.2,.55],[2.45,15.95,.8,1.1],[-2.45,16.1,.75,1.3],[1.5,19.4,.9,.45],[-2.5,17.6,.6,.9]])sc.add(at(box(w,.05,d,M(pick([SNC,SNR]))),x,pg[4]+.065+w*.01,z))}")
# --- зимний свет во дворе: белее и ярче. В комнате свет прежний
rep("sc.background=new THREE.Color(0x252848);sc.fog=new THREE.Fog(0x252848,28,70);","sc.background=new THREE.Color(NYR?0x51618c:0x252848);sc.fog=new THREE.Fog(NYR?0x51618c:0x252848,28,70);")
rep("nyYard=dt=>{const u=SNH.material.uniforms,a=sc.userData.inn?0:.9,k=sc.userData.dn&&sc.userData.dn.k||1;","NYL=[[.5,.65,0xa8b8ff,0xc0ceff],[.85,.93,0xffb880,0xffe4c8]],nyCo=new THREE.Color();let nyW=0;\n const nyLt=w=>{const D=sc.userData.dn,o=nyW;nyW=w;if(D){for(const L of D.L){const q=NYL[L[0]===sun?1:0];L[1]=q[0]+(q[1]-q[0])*w;L[2].setHex(q[2]).lerp(nyCo.setHex(q[3]),w)}D.k=-1}return o};\n const nyYard=dt=>{const u=SNH.material.uniforms,D=sc.userData.dn,a=sc.userData.inn?0:.9,k=D&&D.k>0?D.k:1,w=a?1:0;if(D&&nyW!==w)nyLt(w>nyW?Math.min(1,nyW+dt*5):Math.max(0,nyW-dt*6));")
# --- карта двора
rep("x.fillStyle='#4a6a3a';x.fillRect(0,0,w,h);homeMapCv=c;","x.fillStyle=NYR?'#dbe6f0':'#4a6a3a';x.fillRect(0,0,w,h);homeMapCv=c;")
rep("const hid=[],rm=V.room(),rv=rm&&rm.visible,","const hid=NYR?sc.children.filter(o=>o.isPoints&&o.visible&&(o.visible=false,1)):[],rm=V.room(),rv=rm&&rm.visible,")
rep("b:HAB,bg:'#26381f',","b:HAB,bg:NYR?'#8ea4ba':'#26381f',")
# снимок двора для карты делается при зимнем свете
rep(" views.home={sc,cam,ui:'#ui-home',"," views.home={sc,cam,ui:'#ui-home',nyl:NYR?nyLt:null,")
rep("f.near=1e5;f.far=1e6}SET.daynight=false;dayNight(sc);","f.near=1e5;f.far=1e6}SET.daynight=false;dayNight(sc);if(V.nyl){lw=V.nyl(1);dayNight(sc)}")
rep("const hid=NYR?sc.children","let lw=0;const hid=NYR?sc.children")
rep("f.far=fo[1]}SET.daynight=dn;dayNight(sc);","f.far=fo[1]}SET.daynight=dn;if(V.nyl)V.nyl(lw);dayNight(sc);")
# --- герой за домом: крыша и второй этаж убираются, иначе дом закрывает героя целиком (так было и раньше)
rep("sc.userData.inn=inn;const tg=inn?0:1;","sc.userData.inn=inn;const tg=inn||p.x>-7.3&&p.x<7.3&&p.z<=-5.2&&p.z>-10.4?0:1;")
# --- двор легче для видеокарты: треугольники, которых камера двора не видит никогда, не рисуются. Круглый год
rep("wm.castShadow=true;wm.receiveShadow=true;sc.add(wm);","wm.castShadow=true;wm.receiveShadow=true;wm.userData.fix=1;sc.add(wm);")
rep("mergeStatic(sc,0,1);for(const c of tmp)c.userData.dyn=0;}catch(e){console.warn(e)}}","mergeStatic(sc,0,1);for(const c of tmp)c.userData.dyn=0;sc.updateMatrixWorld(true);sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh&&!o.userData.fix)return;let f=o.userData.chunk||o.userData.fix;for(let q=o;q&&q!==sc;q=q.parent)if(q===up||q===ROOM)f=1;else if(q.userData.dyn&&!q.userData.fix)return;if(f)camSort(o,[14,13,7],HSV)})}catch(e){console.warn(e)}}")
rep("for(const o of[im,sg,yd,bs]){o.castShadow=o.receiveShadow=true;o.userData.dyn=o.userData.keep=1;sc.add(o)}}","for(const o of[im,sg,yd,bs]){o.castShadow=o.receiveShadow=true;o.userData.dyn=o.userData.keep=1;if(o!==im)o.userData.fix=1;sc.add(o)}}")
rep("m.userData.keep=1;L.g.add(m);return m}","m.userData.keep=1;L.g.add(m);m.updateMatrixWorld(true);camSort(m,[14,13,7],HSV);return m}")
# --- двор строится при загрузке: качество графики берём сразу из настроек, а не по одной модели видеокарты
rep("let GFXT=GFX0;","let GFXT=(()=>{try{const g=JSON.parse(localStorage.getItem('dungeons.set')||'{}').gfx;return g==='low'||g==='mid'||g==='high'?g:GFX0}catch(e){return GFX0}})();")
# пруд зимой: у берега лёд, посередине вода, рыбки плавают как раньше
rep("h.s(x,1,z,e>.86?0x7cc8e4:e>.7?(","h.s(x,1,z,NYR&&(e>.8||e>.62&&HN(x>>1,4,z>>1)<(e-.6)*4)?HN(x>>1,5,z>>1)<.4?0xc2dcec:0xd2e6f2:e>.86?0x7cc8e4:e>.7?(")
# --- прохожие в праздник: каждый третий в новогодней шапке
rep("const folk=id=>{const q=FKP[id]||FKR[id]&&FKR[id]()||FKR['Горожанин']();","const folk=id=>{const q=FKP[id]||FKR[id]&&FKR[id]()||FKR['Горожанин']();if(NYR&&!FKP[id]&&Math.random()<.36)q.E.head=FKT('ny',pick([0xc8323a,0xc8323a,0x2f62b4,0x2f7a4a]));")
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p7 ok',len(s))
