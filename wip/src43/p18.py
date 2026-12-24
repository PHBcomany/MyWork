# Приёмы боя: серии из пяти ударов, вихрь, удар щитом, обманный удар, выпад с разбега, финт после уклона, удар в прыжке
import sys,re
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
D=__file__.rsplit('/',1)[0]+'/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
rep("function animHero(h,dt,mv,gath){",rd('moves.js').replace('/*УМЕНИЯ*/\n',rd('moves2.js'))+"function animHero(h,dt,mv,gath){")
rep("const f=u.sw>0||u.cs>0||u.hi>0;u.lf=","const f=u.sw>0||u.cs>0||u.hi>0||u.tq;u.lf=")
rep(" const sm=Math.min(1,dt*(sq>0||u.air?30:18));",""" // приём накладывается поверх обычной позы
 let aRy=0,aLy=0,aRr=-aLz+aRz,wR=0,wL=0,tH=0,tY=0;const B=TQB,stf=TQST[u.cls]&&u.W&&!u.sheath&&u.W.parent===u.hR;B[0]=lean;B[1]=twist;B[2]=roll;B[3]=hx;B[4]=hy;B[5]=aR;B[6]=0;B[7]=aRr;B[8]=eR;B[9]=stf?.05+.1*r:0;B[10]=aL;B[11]=0;B[12]=aLz;B[13]=eL;B[14]=0;B[15]=lL;B[16]=lR;B[17]=kL;B[18]=kR;B[19]=B[20]=B[21]=0;
 const tqw=tqTick(u,dt,r);if(tqw){const c=u.tqc;lean=c[0];twist=c[1];roll=c[2];hx=c[3];hy=c[4];aR=c[5];aRy=c[6];aRr=c[7];eR=c[8];wR=c[9];aL=c[10];aLy=c[11];aLz=c[12];eL=c[13];wL=c[14];lL=c[15];lR=c[16];kL=c[17];kR=c[18];tY=c[19];tH=c[20];if(u.root){u.root.rotation.y=u.rb+tY;u.root.position.y+=tH;u.root.position.z+=c[21]*Math.cos(u.rb||0);u.root.position.x+=c[21]*Math.sin(u.rb||0)}const q=u.tq&&u.tq.q.dr;if(q){const p=u.tq.t/u.tq.d;u.draw=p>q[0]&&p<q[1]}}
 u.fl2=lerp(u.fl2||0,Math.min(1,Math.abs(tY-(u._ly||0))/Math.max(dt,.004)/13),Math.min(1,dt*9));u._ly=tY;
 const sm=tqw?1:Math.min(1,dt*(sq>0||u.air?30:18));""")
rep("&&u.root&&(sq>0||u.dp>.001)){","&&u.root&&(sq>0||u.dp>.001||tqw)){")
rep("u.dp=sq>0?d*Math.min(1,sq*4):lerp(u.dp,0,Math.min(1,dt*16));","u.dp=sq>0?d*Math.min(1,sq*4):lerp(u.dp||0,tqw?d*tqw*(u.tq&&u.tq.q.full?1:1-r)*Math.max(0,1-tH*7):0,Math.min(1,dt*(tqw?26:16)));")
rep("u._st=u._st==null?T:lerp(u._st,T,Math.min(1,dt*22));u.W.rotation.x=","u._st=tqw?wR:u._st==null?T:lerp(u._st,T,Math.min(1,dt*22));u.W.rotation.x=")
rep(" u.aL.rotation.set(aL,0,aLz);u.aR.rotation.set(aR,0,-aLz+aRz);",""" if(!stf&&u.W&&!u.sheath&&(u.cls==='warrior'||u.cls==='paladin'||u.cls==='rogue')){u.W.rotation.x=PI/2+wR;if(u.OH&&u.OH[0]){if(u.cls==='rogue')u.OH[0].rotation.x=PI/2+wL;else u.OH[0].rotation.z=wL}}
 // лук всегда стоит прямо, куда бы ни смотрела рука
 if(u.cls==='hunter'&&u.OH&&u.OH[0]&&u.OH[0].parent===u.hL){const b=u.OH[0],a=-(lean+aL+u.jk[2])*Math.min(1,Math.max(u.tq||u.draw?1:0,Math.abs(aL)));b.rotation.set(a,0,wL);b.position.set(0,3*VS*Math.sin(a),-3*VS*Math.cos(a))}
 u.aL.rotation.set(aL,aLy,aLz);u.aR.rotation.set(aR,aRy,aRr);""")
rep("+Math.sin(u.tt*1.7+i)*.025*(1-r)+(u.air?.05*i+.13*i*fl:0);","+Math.sin(u.tt*1.7+i)*.025*(1-r)+(u.air?.05*i+.13*i*fl:0)+u.fl2*(.55+.16*i);")
rep(" bowTick(h,u);\n if(u.fl>0)"," if(u.tr||u.tq){const T=u.tq,q=T&&T.q.tr,p=T?T.t/T.d:9,on=q&&p>=q[0]&&p<=q[1]&&!u.sheath?q[2]:0,bd=u.cls==='bard',W0=bd?u.hR:u.W,W1=bd?u.hL:u.cls==='rogue'&&u.OH&&u.OH[0]&&u.OH[0].visible?u.OH[0]:null;trail(u,h,0,W0,on&1,T?T.c:0xffffff,bd?1.5:.12,dt,stf);if(W1||u.tr&&u.tr[1])trail(u,h,1,W1,W1&&on&2,T?T.c:0xffffff,bd?1.5:.12,dt,0)}\n bowTick(h,u);\n if(u.fl>0)")
# показ в окне создания: приёмы класса по очереди
rep("if(show>2.2){show=0;if(C.ba==='melee')u.sw=.34;else u.cs=.32}","if(show>(u.tq?9:1.5)||show>2.6){show=0;u.shw=(u.shw==null?-1:u.shw)+1;tqGo(u,tqAt(C.id,u.shw,u),0,{warrior:0xff5a3a,paladin:0xffd870,rogue:0x9a4aff,mage:0x6ab0ff,priest:0xffd870,bard:0xd04aff,druid:0x7ad04a}[C.id])}")
# движение: шаг в удар, ускорение вниз при ударе в прыжке, короткое окно для финта после уклона
rep("else if(P.dodge>0){P.dodge-=dt;if(P.dodge<=0)P.vel.multiplyScalar(.35)}","else if(P.dodge>0){P.dodge-=dt;if(P.dodge<=0){P.vel.multiplyScalar(.35);P.rip=(P.ctime||0)+.5}}else if(P.ln>0){P.ln-=dt;if(P.ln<=0)P.vel.multiplyScalar(.25)}")
rep("P.vy-=28*dt;P.y+=P.vy*dt;","P.vy-=(P.slam&&P.vy<4?64:28)*dt;P.y+=P.vy*dt;")
rep("P.dodge=.3;P.inv=.38;P.dcd=DCD-tal('dcd');","P.dodge=.3;P.ln=0;P.slam=null;if(P.h.userData.tq)P.h.userData.tq=null;P.inv=.38;P.dcd=DCD-tal('dcd');")
# подземелье
cut(" function attack(){if(paused||P.dead||P.acd>0||cur!==views.dungeon||P.dodge>0)return;const mel="," function cast(i){",rd('atk.js'))
rep("const mv=moveP(dt,blocked,m.spd,B.ice);placeHero(lvl);","const mv=moveP(dt,blocked,m.spd,B.ice);if(P.y<=0&&!(P.pre>0)){P.airAt=0;if(P.slam){const q=P.slam;P.slam=null;if(!P.dead)strike('airDn',q.dmg,q.Rr,q.col,q.sp,q.crit,wkT())}}placeHero(lvl);")
rep("const crit=Math.random()<critCh();","const crit=FCR>0||Math.random()<critCh();",2)
rep("function wProc(e,dmg){const w=S.eq.weapon;if(!w||e.hp<=0)return;","function wProc(e,dmg,pk){pk=pk||1;const w=S.eq.weapon;if(!w||e.hp<=0)return;")
rep("if(r>=3&&Math.random()<.2){","if(r>=3&&Math.random()<.2*pk){")
rep("if(r>=4&&Math.random()<.25){","if(r>=4&&Math.random()<.25*pk){")
rep("if(!s.vis){hurtFoe(e,s.dmg);if(s.pr)wProc(e,s.dmg)}","if(!s.vis){FCR=s.cr||0;hurtFoe(e,s.dmg);FCR=0;if(s.pr)wProc(e,s.b||s.dmg,s.pr)}")
rep("if(!s.vis)hurtBoss(s.dmg);hit=true}","if(!s.vis){FCR=s.cr||0;hurtBoss(s.dmg);FCR=0}hit=true;impact(s.m.userData.kind,s.m.position.clone(),s.col)}")
# друг на этаже: тот же приём
cut(" function attackVis(A,q){"," const BASEK={",""" function attackVis(A,q){const id=TQL[q[3]],u=A.h&&A.h.userData;if(!u||!id)return;A.face=q[4];const d=q[8]||TQ[id].d;
  if(!q[2])tqShow(A,id,d,q[5],q[6]);else shotShow(A,id,d,q[6],a=>{const f0=A.face;A.face=f0+a;shoot(null,0,q[6],q[5],q[7],BASEK[A.C.id]||'orb',A);A.face=f0})}
""")
rep("attackVis(p,[0,0,n(2)|0,n(3,0,2)|0,n(4,-10,10),n(5,.05,3),n(6,0,0xffffff)|0,n(7,0,40)])","attackVis(p,[0,0,n(2)|0,n(3,0,TQL.length-1)|0,n(4,-10,10),n(5,.05,3),n(6,0,0xffffff)|0,n(7,0,40),n(8,.1,2)])")
rep("if(t.spin)o.push('третий удар с разворота бьёт всех вокруг');if(t.stun)o.push('третий удар оглушает');","if(t.spin)o.push('вихрь в серии делает два оборота');if(t.stun)o.push('последний удар серии оглушает');")
# звуки приёмов
rep("  shoot:()=>{const j=J();","""  sw_l:()=>{const j=J();noise('bandpass',900*j,2.4,.008,.09,.42,4600);tone(420*j,'sine',.008,.07,.05,900)},
  sw_h:()=>{const j=J();noise('bandpass',220*j,1.5,.05,.24,.75,1700);tone(110*j,'sine',.05,.2,.16,240);noise('highpass',3000,.7,.06,.12,.12)},
  sw_t:()=>{const j=J();noise('bandpass',700*j,1.6,.03,.13,.6,5200);tone(300*j,'sine',.03,.12,.09,900);noise('lowpass',500,1,.01,.12,.3,140)},
  sw_s:()=>{const j=J();for(const t of[0,.13,.25])noise('bandpass',420*j,2,.04,.13,.5,2800,t);tone(180*j,'sine',.05,.34,.07,460)},
  clang:()=>{const j=J();noise('bandpass',420*j,1.4,.02,.12,.5,2400);[523,1187,1871,2960].forEach((f,i)=>tone(f*j,i?'sine':'triangle',.001,.26-i*.04,.13-i*.02,f*j*.985,.16));noise('bandpass',3200,1.2,.001,.05,.45,null,.16);tone(120,'sine',.002,.14,.6,50,.16)},
  slam:()=>{tone(92,'sine',.002,.42,1.1,28);tone(48,'triangle',.004,.5,.7,24);noise('lowpass',1400,1,.002,.3,.8,90,0,drive);for(let i=0;i<5;i++)noise('bandpass',rnd(500,1300),2,.002,.07,.28,null,.07+i*.05)},
  feint:()=>{const j=J();tone(880*j,'triangle',.002,.09,.1,1760);noise('highpass',4200,.8,.004,.12,.2)},
  shoot:o=>{const c=o&&o.c,j=J();if(c==='hunter'){tone(196*j,'triangle',.002,.16,.3,120,.27);noise('bandpass',2600,1.4,.002,.1,.35,900,.28);if(o.em)tone(90,'sine',.002,.2,.5,40,.3);return}if(c){const f={mage:620,priest:880,druid:330,bard:520}[c]||640,t=o.em?.34:.17;tone(f*.5*j,'sine',.09,.12,.09,f*j);tone(f*2*j,'triangle',.002,.14,.17,f*.6,t);noise('highpass',2600,.8,.003,.12,.2,null,t);if(o.em){tone(70,'sine',.004,.3,.6,34,t);tone(f*3*j,'sine',.002,.3,.07,f*1.5,t)}return}""")
rep("  wave(p,R*1.12,col,.42);const v=new V3(x,y+.12,z);","  sfx('slam');wave(p,R*1.12,col,.42);const v=new V3(x,y+.12,z);")
open(out,'w',encoding='utf-8').write(s);print('p18 ok',len(s))
