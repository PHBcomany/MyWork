# походка, плащ и прыжок по ключевым позам
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
a=s.index("function jumpPose(vy){");b=s.index("\n",a)
s=s[:a]+"""// ===== Прыжок по ключевым позам =====
// строка: доля полёта (0: отрыв, .5: вершина, 1: касание), бедро ведущей и толчковой ноги, колени, рука со стороны ведущей ноги и другая, разведение рук, локти, наклон, голова
const JRUN=[[0,-1.1,.62,1.2,.15,.7,-1.65,.1,.15,-.9,-.9,.2,-.12],[.25,-1.2,.62,1,.8,.45,-1.45,.3,.3,-.75,-.85,.14,-.08],[.5,-1.08,.46,.62,1.3,-.1,-1.05,.65,.5,-.55,-.65,.08,.02],[.78,-.78,.16,.3,1.1,-.55,-.7,.95,.85,-.4,-.45,.08,.14],[1,-.5,-.02,.14,.8,-.45,-.35,.7,.65,-.35,-.35,.15,.16]],
 JSTAND=[[0,.08,.14,.05,.08,-2.7,-2.6,.1,.12,-.15,-.2,-.05,-.28],[.22,-.34,-.12,.8,.65,-2.45,-2.35,.25,.28,-.25,-.3,.02,-.16],[.5,-.95,-.55,1.45,1.15,-1.45,-1.3,.7,.7,-.55,-.5,.15,.06],[.78,-.46,-.24,.55,.45,-.95,-.9,1.05,1.05,-.35,-.35,.1,.2],[1,-.26,-.14,.24,.18,-.7,-.65,.85,.85,-.3,-.3,.13,.2]],
 JROLL=[0,-1.75,-1.6,2.15,2.05,-1.15,-1.1,.15,.15,-1.5,-1.5,.7,.5],JP=new Float32Array(13);
function keyAt(K,p,i){let k=0;while(k<K.length-2&&p>K[k+1][0])k++;const a=K[k],b=K[k+1],h=b[0]-a[0],t=(p-a[0])/h,z=K[k-1],y=K[k+2],m=(b[i]-a[i])/h,m1=z?(b[i]-z[i])/(b[0]-z[0]):m,m2=y?(y[i]-a[i])/(y[0]-a[0]):m,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[i]+(t3-2*t2+t)*h*m1+(3*t2-2*t3)*b[i]+(t3-t2)*h*m2}
function jumpPose(u){const p=Math.max(0,Math.min(1,(1-(u.vy||0)/9.2)/2)),f=u.jr||0;for(let i=1;i<13;i++)JP[i]=u.roll?JROLL[i]:lerp(keyAt(JSTAND,p,i),keyAt(JRUN,p,i),f);return JP}"""+s[b:]
# темп и вес походки: шаг спокойнее бега
rep("u.t+=dt*(mv?9+4*mv:1.6);const s=Math.sin(u.t),c=Math.cos(u.t);",
"u.t+=dt*(mv?4.5+8.5*mv:1.6);if(mv||u.gait==null)u.gait=lerp(u.gait==null?1:u.gait,Math.min(1,mv||1),Math.min(1,dt*8));const w=u.gait;\n if(u.air&&!u.aw){u.js=Math.sin(u.t)<0?1:-1;u.jr=Math.min(1,u.run*w*1.1)}else if(!u.air&&u.aw&&mv)u.t=Math.round(u.t/(2*PI))*2*PI+(u.js>0?-.64:PI-.64);u.aw=u.air;const s=Math.sin(u.t),c=Math.cos(u.t);")
rep("let lL=s*.85*r,lR=-s*.85*r;","const am=(.4+.6*w)*r;let lL=s*.85*am,lR=-s*.85*am;")
rep("(Math.abs(c)*.07*r+(1-r)*idle*.015)","(Math.abs(c)*.07*am*w+(1-r)*idle*.015)")
rep("let lean=.16*r,twist=0,roll=s*.05*r,aL=-s*.6*r+(1-r)*idle*.04,aR=s*.6*r-(1-r)*idle*.04,aRz=0,aLz=-.04*(1-r)","let lean=.16*r*w*w,twist=0,roll=s*.05*am,aL=-s*.6*am+(1-r)*idle*.04,aR=s*.6*am-(1-r)*idle*.04,aRz=0,aLz=.05*(1-r)")
rep("if(u.jb>.001){const J=jumpPose(u.vy||0),j=u.jb;lL=lerp(lL,J.lL,j);lR=lerp(lR,J.lR,j);aL=lerp(aL,J.aL,j);aR=lerp(aR,J.aR,j);aLz=lerp(aLz,J.aLz,j);aRz=lerp(aRz,J.aRz,j);lean=lerp(lean,J.lean,j)}",
"""if(u.jb>.001){const J=jumpPose(u),j=u.jb,q=u.js>0?0:1,L=1+q,R=2-q;lL=lerp(lL,J[L]+.35*J[2+L],j);lR=lerp(lR,J[R]+.35*J[2+R],j);aL=lerp(aL,J[4+L],j);aR=lerp(aR,J[4+R],j);aLz=lerp(aLz,J[6+L],j);aRz=lerp(aRz,J[6+L]-J[6+R],j);lean=lerp(lean,J[11],j);hx=lerp(hx,J[12]+J[11]*.4,j)}
 // присед перед толчком и после приземления: колени гнутся, корпус опускается, стопы остаются на земле
 let sq=0;if(u.pre>0){const k=2*u.pre/.08-1;sq=(1-k*k)*(1-.4*r)}if(u.land>0){const k=u.land/(u.ld||.18);sq=Math.max(sq,(k>.72?(1-k)/.28:ease(k/.72))*(u.lw||1))}
 if(sq>0){lean=lerp(lean,lean+.42,sq);const b=u.pre>0?.9:-.55;aL=lerp(aL,b,sq*.9);aR=lerp(aR,b,sq*.9);if(!(u.pre>0))aLz=lerp(aLz,.55,sq);hx=lerp(hx,-.12,sq)}""")
rep("let kL=r*(.12+1.15*Math.max(0,-c))+(1-r)*.04,kR=r*(.12+1.15*Math.max(0,c))+(1-r)*.04,eL=-(.18+.55*r)-Math.max(0,-aL)*.35,eR=-(.18+.55*r)-Math.max(0,-aR)*.35;",
"const kb=.55+.6*w,eb=.18+.55*r*w*w;let kL=r*(.12+kb*Math.max(0,-c))+(1-r)*.04,kR=r*(.12+kb*Math.max(0,c))+(1-r)*.04,eL=-eb-Math.max(0,-aL)*.35,eR=-eb-Math.max(0,-aR)*.35;")
rep("twist+=-s*.12*r;","twist+=-s*.12*am;")
rep("if(u.jb>.001){const J=jumpPose(u.vy||0),j=u.jb;kL=lerp(kL,J.kL,j);kR=lerp(kR,J.kR,j);eL=lerp(eL,J.eL,j);eR=lerp(eR,J.eR,j)}if(u.pre>0){const q=Math.min(1,u.pre/.08);lL=lerp(lL,-.5,q);lR=lerp(lR,-.5,q);kL=lerp(kL,1,q);kR=lerp(kR,1,q);lean=lerp(lean,.22,q)}",
"if(u.jb>.001){const j=u.jb,q=u.js>0?0:1,L=1+q,R=2-q;kL=lerp(kL,JP[2+L],j);kR=lerp(kR,JP[2+R],j);eL=lerp(eL,JP[8+L],j);eR=lerp(eR,JP[8+R],j)}if(sq>0){kL=lerp(kL,1.6,sq);kR=lerp(kR,1.45,sq);lL=lerp(lL,-.36,sq);lR=lerp(lR,-.1,sq);eL=lerp(eL,-.45,sq);eR=lerp(eR,-.45,sq)}")
rep(" if(u.land>0){kL=kR=.9*u.land/.18}\n","")
rep("const sm=Math.min(1,dt*18);","const sm=Math.min(1,dt*(sq>0||u.air?30:18));")
rep(" u.lL.rotation.x=lL-u.jk[0]*.35;u.lR.rotation.x=lR-u.jk[1]*.35;\n",
""" u.lL.rotation.x=lL-u.jk[0]*.35;u.lR.rotation.x=lR-u.jk[1]*.35;
 if(!u.air&&u.kL&&u.root&&(sq>0||u.dp>.001)){const T=-u.kL.position.y,S2=u.lL.position.y-T,a=u.lL.rotation.x,b=u.lR.rotation.x,d=Math.max(0,T+S2-Math.max(T*Math.cos(a)+S2*Math.cos(a+u.jk[0]),T*Math.cos(b)+S2*Math.cos(b+u.jk[1])));u.dp=sq>0?d*Math.min(1,sq*4):lerp(u.dp,0,Math.min(1,dt*16));u.root.position.y-=u.dp}else u.dp=0;
""")
rep("const tgt=(i?0:.06+r*.42+(u.air?.5:0)-lean*.6)+r*(.1+.06*i)*(1+Math.sin(u.t*.5+i*1.3)*.4)+Math.sin(u.tt*1.7+i)*.025*(1-r)+(u.air?.15*i:0);",
"const cw=w*Math.sqrt(w),fl=u.air?Math.max(0,-(u.vy||0)/9.2):0,tgt=(i?0:.06+r*.42*cw+(u.air?.12+.75*fl:0)-lean*.6)+r*(.1+.06*i)*cw*(1+Math.sin(u.t*.5+i*1.3)*.4)+Math.sin(u.tt*1.7+i)*.025*(1-r)+(u.air?.05*i+.13*i*fl:0);")
rep("else if(u.cape)u.cape.rotation.x=.08+r*.5+Math.sin(u.t*2)*.06*r+(u.air?.6:0);","else if(u.cape)u.cape.rotation.x=.08+r*.5*w*w+Math.sin(u.t*2)*.06*am+(u.air?.6:0);")
rep("if(u.land>0){u.land=Math.max(0,u.land-dt);const k=u.land/.18;h.scale.set(1+.14*k,1-.2*k,1+.14*k)}else h.scale.set(1,1,1);",
"if(u.land>0)u.land=Math.max(0,u.land-dt);{const k=sq*.07-(u.air&&!u.roll?.06*Math.max(0,Math.abs(u.vy||0)/9.2-.3):0);h.scale.set(1+k*.7,1-k,1+k*.7)}")
rep("if(P.vy<-5&&P.h){P.h.userData.land=.18;P.landed=1}","if(P.vy<-5&&P.h){const u=P.h.userData,q=P.mv>.3;u.land=u.ld=q?.17:.3;u.lw=q?.5:1;P.landed=1}")
rep("u.vy=P.vy||0;u.pre=P.pre||0;","u.vy=P.vy||0;u.pre=P.pre||0;u.roll=P.dodge>0?1:0;")
# горожане идут шагом
rep("m.rotation.y=lerpA(m.rotation.y,Math.atan2(v.x,v.z),dt*6);mv=.55}}}}","m.rotation.y=lerpA(m.rotation.y,Math.atan2(v.x,v.z),dt*6);mv=.42}}}}")
open(p,'w',encoding='utf-8').write(s);print('patch3 ok',len(s))
