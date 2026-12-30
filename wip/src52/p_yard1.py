# Двор, часть 1: дом живёт в своей группе и может стоять где угодно; земля, трава и мощёные площадки подстраиваются
import sys
sys.path.insert(0, '/tmp/qa/town/src52')
from lib import Doc
d = Doc(sys.argv[1], 'двор1')
rep, cut = d.rep, d.cut

# ---- земля: площадка перед домом и дорожки кладутся заново, когда двор меняется ----
cut(" {const cr=gPlane(new THREE.PlaneGeometry(7.2,11.6),'cobble',[3.6,5.8],0x7a4a3e,-.052);", " // террасы, ступени\n",
r''' // дорога от ворот к порталу лежит всегда, остальное мощение появляется вместе с домом и постройками
 {const p2=gPlane(new THREE.PlaneGeometry(2.2,14.6),'slab',[1.1,7.3],0x8a8478,-.04);p2.position.set(0,-.037,22.7);sc.add(p2)}
 // HS: дом из счёта [x,z,вид] или 0, если дома ещё нет. Всё, что к нему относится, живёт в группе HSG, а числа ниже отсчитаны от его середины
 let HS=0,HX=0,HZ=0;const hsRead=()=>{HS=DB.acc.hs||0;HX=HS?HS[0]:0;HZ=HS?HS[1]:0};hsRead();
 const HSG=new THREE.Group();HSG.userData.dyn=HSG.userData.fix=1;sc.add(HSG);
 {const dz=gPlane(new THREE.PlaneGeometry(13,2),'slab',[6.5,1],0x8a8478,-.045);dz.position.set(0,-.045,-6.3);dz.userData.dyn=1;HSG.add(dz)}
''')

rep("if(x>-6.25&&x<6.25&&z>-5&&z<3.75)h=.125;else if(Math.abs(x)<2.5&&z>=3.75&&z<5.9)h=.15;for(const k in LOT)",
    "if(HS){const a=x-HX,b=z-HZ;if(a>-6.25&&a<6.25&&b>-5&&b<3.75)h=.125;else if(Math.abs(a)<2.5&&b>=3.75&&b<5.9)h=.15}for(const k in LOT)")

# ---- места построек и дорожек больше не записаны заранее ----
cut(" // места построек и дорожки к ним: здесь не растёт трава\n", " const terG=[];", "")
cut(" const noG=(x,z)=>(x>-7.3&&x<7.3&&z>-7.4&&z<6.9)", " {const bl=bladeGeo(",
r''' // трава растёт по всему двору, а под домом, постройками и дорожками прячется (litHide)
 const noG=(x,z)=>(x>-3&&x<3&&z>15.3&&z<19.7)||Math.abs(x)<1.25&&z>19.6||Math.abs(x)>26||z<-11.6||z>29;
''')
rep("[-1,2,6]]),NT=720,tm=", "[-1,2,6]]),NT=990,tm=")
rep("x*0,1/16),NF=168,fm=" if False else "1/16),NF=168,fm=", "1/16),NF=230,fm=")
rep("for(let i=0;i<16;i++){const x=rnd(-25.5,25.5)", "for(let i=0;i<22;i++){const x=rnd(-25.5,25.5)")
rep("for(let i=0;i<(NYR?22:30);i++){const x=rnd(-25,25)", "for(let i=0;i<(NYR?30:41);i++){const x=rnd(-25,25)")

# ---- дом: низ, верх, комната и всё живое в одной группе ----
rep("up.userData.dyn=1;sc.add(up);let ROOM=null,HOP=1;", "up.userData.dyn=1;HSG.add(up);let HOP=1;const ROOM=new THREE.Group();ROOM.userData.dyn=1;ROOM.visible=false;HSG.add(ROOM);")
d.save(sys.argv[2])
