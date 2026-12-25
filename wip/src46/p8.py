# v46, часть 8: трава, цветы и мелочь рисуются только там, где их видит камера. Раньше брался круг в 40 метров, почти вдесятеро больше кадра
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rep("function imCull(o,px,pz){const u=o.userData;","""// cam, off: камера этажа и её сдвиг от героя. На полу она видит трапецию, запас четыре метра на рывок
function imCull(o,px,pz,cam,off){const u=o.userData,h=cam.fov*PI/360,H=Math.hypot(off.y-.8,off.z),cy=(off.y-.8)/H,cz=off.z/H,a=Math.asin(cy),z0=off.z-off.y/Math.tan(Math.max(.12,a-h))-4,z1=off.z-off.y/Math.tan(a+h)+4,d0=off.y*cy+off.z*cz,hx=Math.tan(h)*cam.aspect;""")
rep("C=o.instanceColor?o.instanceColor.array:null,R2=40*40;let k=0;","C=o.instanceColor?o.instanceColor.array:null;let k=0;")
rep("if(dx*dx+dz*dz>R2)continue;const d=k*16;","if(dz<z0||dz>z1||Math.abs(dx)>(d0-cz*dz)*hx+4)continue;const d=k*16;")
rep("o.count=k;o.instanceMatrix.needsUpdate=true;if(C)o.instanceColor.needsUpdate=true}","o.count=k;if(!k)return;o.instanceMatrix.updateRange.count=k*16;o.instanceMatrix.needsUpdate=true;if(C){o.instanceColor.updateRange.count=k*3;o.instanceColor.needsUpdate=true}}")
rep("imCull(o,px,pz);continue","imCull(o,px,pz,cam,off);continue")
rep("dcullT=.3;const px=P.pos.x","dcullT=.2;const px=P.pos.x")
# трава и цветы на слабых и средних настройках без скруглённых рёбер, как и всё остальное
rep("bl=vgeo(VB().b(0,0,0,1,3,1,0xffffff)","bl=fgeo(VB().b(0,0,0,1,3,1,0xffffff)")
rep("fg=vgeo(VB().b(0,0,0,1,4,1,0x5a9a48)","fg=fgeo(VB().b(0,0,0,1,4,1,0x5a9a48)")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p8 ok',len(s.encode()))
