import sys,re
base,out=sys.argv[1],sys.argv[2]
D='/tmp/qa/town/src/'
s=open(base,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a))
    s=s.replace(a,b)
rd=lambda f:open(D+f,encoding='utf-8').read()
# 1. атлас и построитель перед секцией столицы
mark='// ===== Столица Арвендел: кварталы, каналы, мосты, королевский замок ====='
rep(mark,rd('atlas.js')+mark)
# 2. конструктор домов, bld и схема
a=s.index(' // ---- воксельные дома (вокс 0,5): нижняя часть стен статична');b=s.index(' for(let i=0;i<26;i++){let x,z;do{x=rnd(-84,-57)')
s=s[:a]+rd('house.js')+rd('walls.js')+rd('palace.js')+rd('scape.js')+rd('bld.js')+s[b:]
# 3. дворы вместо россыпи ящиков
a=s.index(' // ящики и бочки у лавок\n');b=s.index(' // ---- НПС ----\n');s=s[:a]+rd('yards.js')+s[b:]
# 4. фонари: не перед дверями и не внутри стен
old=s[s.index(' for(let z=85;z>-44;z-=10){if(Math.abs(z-30)<17'):s.index(' for(let a=0;a<8;a++){const an=a/8*PI*2+PI/8,x=Math.sin(an)*15.6')]
s=s.replace(old," for(const z of[84,75.4,61,47.6,10.6,-3.4,-22,-35])for(const sx of[-1,1])if(z!==75.4||sx<0)lamp(sx*4.2,z);for(const x of[18,30,42,56,79])for(const sx of[-1,1])for(const z of[26.6,33.4])if(x<79||z<30)lamp(sx*x,z);\n",1)
# 4а. фонарь: чугунный столб с тёплым стеклом, все фонари квартала в одной сетке
a=s.index(" const lamp=(x,z)=>{const g=new THREE.Group();");b=s.index("\n",a)
s=s[:a]+""" const LMP={},lamp=(x,z)=>{const k=Math.floor(x/44)+','+Math.floor(z/44),B=LMP[k]||(LMP[k]=HB()),I=0x2c2830;B.box(x,.14,z,.44,.28,.44,0x9c9484,0,{m:31}).box(x,.36,z,.28,.18,.28,I,4,{m:31}).box(x,1.55,z,.13,2.4,.13,I,4,{m:15}).box(x,2.62,z,.3,.08,.3,I,4).box(x,2.86,z,.26,.4,.26,0x6a4a20,7);for(const a of[-1,1])for(const b of[-1,1])B.box(x+a*.15,2.86,z+b*.15,.05,.42,.05,I,4,{m:15});B.box(x,3.1,z,.42,.09,.42,I,4).box(x,3.2,z,.24,.12,.24,I,4,{m:31}).box(x,3.32,z,.08,.14,.08,0xe0aa48,4,{m:31});cC.push([x,z,.3])};"""+s[b:]
rep(" // ---- здания ----\n"," for(const k in LMP)sc.add(LMP[k].mesh());\n // ---- здания ----\n")
# 4б. светлый камень не выгорает на солнце
rep("const LST=[0xd8d0c0,0xcfc6b4,0xe0d8c8]","const LST=[0xbfb6a5,0xb6ad9b,0xc8bfae]")
# 4в. фонари вокруг площади стоят чуть шире, между ними и клумбами свободно
rep("x=Math.sin(an)*15.6,z=30+Math.cos(an)*15.6;lamp(x,z)}","x=Math.sin(an)*16.5,z=30+Math.cos(an)*16.5;lamp(x,z)}")
# 5. дороги не проваливаются под брусчатку
rep("(r[2]+r[3])/2,'slab',-.05-ri*.016)","(r[2]+r[3])/2,'slab',-.05-ri*.008)")
# 6. жители ходят и во дворы
rep("[20,-30],[36,-30],[64,-30]];","[20,-30],[36,-30],[64,-30],[-17,61],[-17,48],[17,61],[17,48],[-15.6,11.2],[-21,6.4],[15.6,11.2],[21,6.4]];")
rep("[42,43],[43,36],[36,44]];","[42,43],[43,36],[36,44],[1,45],[45,46],[46,3],[1,47],[47,48],[48,9],[5,49],[49,50],[7,51],[51,52]];")
rep("p:[-6,67],line:'Таверна","p:[-24.8,53],line:'Таверна")
rep("if(arg==='tp'){P.pos.set(5,0,73.2);P.face=PI}else if(!restoreSpot('city')){P.pos.set(0,0,81);P.face=PI}","if(arg==='tp'){P.pos.set(3,0,75.6);P.face=PI}else if(!restoreSpot('city')||blocked(P.pos.x,P.pos.z)){P.pos.set(0,0,81);P.face=PI}")
# 7. высота пола только у домов, куда можно войти
rep("function cityGH(x,z){for(const h of houses){const dx","function cityGH(x,z){for(const h of houses){if(h.s)continue;const dx")
# 8. верх дома прячется, когда герой внутри или за домом
a=s.index("   for(const h of houses){const dx=P.pos.x-h.o.x,dz=P.pos.z-h.o.z;let inn=false;");b=s.index("   cullT-=dt;if(cullT<=0){cullT=.4;")
s=s[:a]+"   for(const h of houses){const hide=hides(h);if(hide){h.hold=.22;h.ins=hide===1}else if(h.hold>0)h.hold-=dt;const tg=hide||h.hold>0?0:1;if(h.op!==tg){h.op+=(tg-h.op)*Math.min(1,dt*10);if(Math.abs(h.op-tg)<.03)h.op=tg;const m=h.hm;m.opacity=h.op;m.transparent=h.op<1;h.g.visible=h.op>0;h.hx.visible=h.op>.5;h.hi.castShadow=h.op>.5}if(h.nw)h.nw.visible=h.op>.5||h.ins}\n"+s[b:]
rep(" views.city={sc,cam,ui:'#ui-city',",""" // дом закрывает обзор, если луч от камеры к герою, к его плечам или к мостовой перед ним проходит через стены выше среза или через крышу
 let cityGHs=0;const SEE=[[0,1.2,0],[0,.2,0],[-1.1,1,0],[1.1,1,0],[0,0,2.2]];
 function covers(h,dx,dz){const m=h.op<.95?1.05:.65,w=h.W/2+m,d=h.D/2+m,ox=off.x*h.c-off.z*h.n,oz=off.x*h.n+off.z*h.c;for(const[ex,ey,ez]of SEE){const x=dx+ex,z=dz+ez,X0=x*h.c-z*h.n,Z0=x*h.n+z*h.c,oy=P.y+cityGHs+ey;for(let t=.04;t<.98;t+=.045){const y=oy+off.y*t;if(y<2.7)continue;const X=Math.abs(X0+ox*t),Z=Math.abs(Z0+oz*t);if(X>w||Z>d)continue;let top=h.H+.6;if(h.keep)top=X>w-3.2&&Z>d-3.2?h.H+4.8:h.H+1.4+Math.max(0,d-3-Z)*.92;else top+=(d-Z)*h.pit;if(y<top)return true}}return false}
 function hides(h){const dx=P.pos.x-h.o.x,dz=P.pos.z-h.o.z;if(Math.abs(dx)>h.r+14||dz>h.r+2||dz<-h.r-(h.tw?24:14))return 0;const lx=dx*h.c-dz*h.n,lz=dx*h.n+dz*h.c;return!h.s&&Math.abs(lx)<h.W/2+.3&&lz>-h.D/2-.3&&lz<h.D/2+1.2?1:covers(h,dx,dz)?2:0}
 views.city={sc,cam,ui:'#ui-city',""")
rep("placeHero(sc);animHero(P.h,dt,mv,false);dust(sc,dt);follow(cam,off,Math.min(1,dt*5));\n   {const sx=Math.round(P.pos.x*8)/8","placeHero(sc);cityGHs=P.gh||0;animHero(P.h,dt,mv,false);dust(sc,dt);follow(cam,off,Math.min(1,dt*5));\n   {const sx=Math.round(P.pos.x*8)/8")
open(out,'w',encoding='utf-8').write(s)
print('ok',len(s))
