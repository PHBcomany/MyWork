# версия 49, часть 8: в столице и во дворе герой сам обходит фонари, ящики, скамейки и углы домов. У широкой стены и у того, с чем можно поговорить, стоит, как и раньше
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
rep("dcd:0,food:null,lavaT:0};\nconst DCD=1.3;","dcd:0,food:null,lavaT:0,wt:0,wq:0,wx:0,wz:0};\nconst DCD=1.3;")
rep("function moveP(dt,blocked,spd,slip){","""// герой упёрся: ищем проход рядом, не дальше 1,15 м в сторону, и огибаем помеху по кратчайшему пути. Ответ 1, если герой сдвинулся
function sideWay(blocked,vx,vz,dt){const v=Math.hypot(vx,vz),x=P.pos.x,z=P.pos.z,it=cur.near;if(v<.5)return 0;const ux=vx/v,uz=vz/v;
 if(it&&blocked(it.p.x,it.p.z)){const a=it.p.x-x,b=it.p.z-z,l=Math.hypot(a,b);if(l<1.7&&a*ux+b*uz>l*.55)return 0}
 const len=q=>{for(let s=.1;s<1.16;s+=.15){const a=x-uz*q*s,b=z+ux*q*s;if(blocked(a,b))return 9;if(!blocked(a+ux*.25,b+uz*.25)&&!blocked(a+ux*.5,b+uz*.5))return s}return 9};
 if(P.wt<=0||len(P.wq)>8){const A=len(1),B=len(-1);if(A>8&&B>8)return 0;P.wq=A<=B?1:-1}P.wt=.3;
 for(let i=1;i<10;i++){const a=i*PI/18*P.wq,c=Math.cos(a),s=Math.sin(a),k=v*dt*.88;P.wx=ux*c-uz*s;P.wz=uz*c+ux*s;if(!blocked(x+P.wx*k,z+P.wz*k)){P.pos.x=x+P.wx*k;P.pos.z=z+P.wz*k;return 1}}return 0}
function moveP(dt,blocked,spd,slip,way){""")
rep("const nx=P.pos.x+P.vel.x*dt,nz=P.pos.z+P.vel.z*dt;if(!blocked(nx,P.pos.z))P.pos.x=nx;else P.vel.x*=-.2;if(!blocked(P.pos.x,nz))P.pos.z=nz;else P.vel.z*=-.2;\n if(d&&!P.dead&&P.lock<=0&&P.dodge<=0){const a=Math.atan2(d.x,d.z);",
"const nx=P.pos.x+P.vel.x*dt,nz=P.pos.z+P.vel.z*dt;let w=0;P.wt-=dt;\n if(way&&d&&!P.dead&&P.dodge<=0&&blocked(nx,nz)){const f=!blocked(nx,P.pos.z),g=!blocked(f?nx:P.pos.x,nz);if((f?Math.abs(P.vel.x):0)+(g?Math.abs(P.vel.z):0)<Math.hypot(P.vel.x,P.vel.z)*.4)w=sideWay(blocked,P.vel.x,P.vel.z,dt)}\n if(!w){if(!blocked(nx,P.pos.z))P.pos.x=nx;else P.vel.x*=-.2;if(!blocked(P.pos.x,nz))P.pos.z=nz;else P.vel.z*=-.2}\n if(d&&!P.dead&&P.lock<=0&&P.dodge<=0){const a=w?Math.atan2(d.x+P.wx*1.2,d.z+P.wz*1.2):Math.atan2(d.x,d.z);")
rep("P.seat?seatTick(dt):moveP(dt,blocked,mods().spd);","P.seat?seatTick(dt):moveP(dt,blocked,mods().spd,0,1);")
rep("const mv=moveP(dt,blocked,mods().spd);P.lock-=dt;placeHero(sc);cityGHs=","const mv=moveP(dt,blocked,mods().spd,0,1);P.lock-=dt;placeHero(sc);cityGHs=")
open(sys.argv[2],'w',encoding='utf-8').write(s)
