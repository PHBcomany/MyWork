# v46, часть 6: герой уходит по ступеням и через портал, а не пропадает на месте
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src46/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
rep("function moveP(dt,blocked,spd,slip){",rd('step.js')+"function moveP(dt,blocked,spd,slip){if(P.step)return stepTick(dt);")
rep("function dust(sc,dt){","function dust(sc,dt){if(P.step&&P.step.sc<1)P.h.scale.multiplyScalar(P.step.sc);")
rep("function nearest(list){","function nearest(list){if(P.step)return null;")
rep("function jump(){if(!cur||!cur.walk||paused||P.dead||","function jump(){if(!cur||!cur.walk||paused||P.dead||P.step||")
rep("function dodge(){if(!cur||!cur.walk||paused||P.dead||","function dodge(){if(!cur||!cur.walk||paused||P.dead||P.step||")
rep("function attack(){if(paused||P.dead||","function attack(){if(paused||P.dead||P.step||")
rep("function cast(i){if(paused||P.dead||","function cast(i){if(paused||P.dead||P.step||")
rep("if(P.y<.7&&!P.dead)pushOut(","if(P.y<.7&&!P.dead&&!P.step)pushOut(")
rep("P.h.rotation.set(0,0,0);P.h.position.y=0;P.y=0;","P.h.rotation.set(0,0,0);P.h.position.y=0;P.step=null;P.y=0;")
rep(" function clear(){clearParts();"," function clear(){clearParts();if(P.step){P.step=null;P.y=0}")
# ---- подземелье: спуск и портал ----
rep("const st=stairsAt(L.far);inter.push({p:exit,r:1.9,label:`Спуститься на этаж ${f+1}`,act(){descend()}})","const st=stairsAt(L.far);inter.push({p:exit,r:1.9,label:`Спуститься на этаж ${f+1}`,act(){leaveBy('stairs',exit,st.rotation.y,()=>descend(),0,1.35)}})")
rep("act(){portalHome()},o:g})","act(){leaveBy('gate',p,P.pos.z<p.z?PI:0,()=>portalHome(),.55,1)},o:g})")
rep("xray.visible=!P.dead;","xray.visible=!P.dead&&!P.step;")
rep("BL.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const H of CO.list)","if(!(P.y<0))BL.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const H of CO.list)")
# ---- столица и двор: перед дорогой герой входит в вихрь ----
rep("function goL(v,arg){const t=","function goL(v,arg){const G=gateNear();if(G){leaveBy('gate',{x:G[0],z:G[1]},P.pos.z<G[1]?PI:0,()=>goL1(v,arg),G[2],G[3]);if(P.step)P.step.c=G[4]}else goL1(v,arg)}\nfunction goL1(v,arg){const t=")
rep("views.city={sc,cam,ui:'#ui-city',","views.city={sc,cam,ui:'#ui-city',gate:[5.6,77,.87,1.3,0xc49aff],")
rep("if(arg==='tp'){P.pos.set(3,0,75.6);P.face=PI}else if(","if(arg==='tp'){P.pos.set(5.6,0,79.3);P.face=0}else if(")
rep("P.dead=false;cam.position.copy(P.pos).add(off);\n   const ch=DB.chars[DB.cur];$('#ccname')","P.dead=false;cam.position.copy(P.pos).add(off);if(arg==='tp')arriveBy({x:5.6,z:77},0,.87,2.3);\n   const ch=DB.chars[DB.cur];$('#ccname')")
rep("views.home={sc,cam,ui:'#ui-home',","views.home={sc,cam,ui:'#ui-home',gate:[0,17.5,.75,1.3,0x9ff4ff],")
# ---- друзья тоже видят, как герой сходит вниз ----
rep("if(P.y>.03)o.y=r2(P.y);","if(P.y>.03||P.y<-.03)o.y=r2(P.y);");rep("p.ty=N1(r.y,0,4);","p.ty=N1(r.y,-1.5,4);")
# ---- звуки: шаг по камню и вихрь ----
rep("  coin:()=>{tone(1567,","  stone:()=>{const j=J();noise('lowpass',760*j,1,.002,.07,.42,170);tone(118*j,'sine',.002,.07,.26,58);noise('bandpass',2400*j,1.4,.001,.025,.1)},\n  warp:()=>{tone(196,'sine',.06,.5,.26,1180);tone(294,'triangle',.1,.42,.1,1760);noise('bandpass',420,1.3,.1,.46,.38,3800)},\n  coin:()=>{tone(1567,")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p6 ok',len(s.encode()))
