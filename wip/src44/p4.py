# v44, часть 4: лавки внутри. Вместо одинаковых кубиков товары по делу лавки
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src44/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
W=open(D+'wares.js',encoding='utf-8').read().rstrip('\n')+'\n'+open(D+'wfurn.js',encoding='utf-8').read().rstrip('\n')+'\n'
i=s.index(" const barrel=(B,x,z,y,s,col)=>{");j=s.index("\n",i)
# barrel может занимать несколько строк: вставляем товары прямо перед первым местом, где он уже объявлен полностью
k=s.index("\n const ",j)+1;s=s[:k]+W+s[k:]
rep("const gp=o.goods||[0xd04a3a,0xe8c860,0x6ad07a,0x6ab0ff,0xc07bff,0xb08a5a],ca=(x0+2)*VZ","const ca=(x0+2)*VZ")
rep("   for(let x=ca+.35;x<cb-.3;x+=rnd(.42,.7)){if(Math.random()<.35)continue;const w=rnd(.2,.36),h=rnd(.14,.34);L.box(x,2.03+h/2,cz+rnd(-.12,.12),w,h,rnd(.2,.32),pick(gp),4)}\n","   wRow(IN,o.id,ca+.5,cb-.45,cz,2.03,.62,1);\n")
rep("   for(const y of[1.47,2.07])for(let x=sa+.28;x<sb-.2;x+=rnd(.3,.52)){if(Math.random()<.16)continue;const w=rnd(.18,.34),h=rnd(.18,.42);L.box(x,y+h/2,bz+rnd(-.04,.08),w,h,rnd(.2,.32),pick(gp),4,{m:63-34})}\n","   for(const y of[1.465,2.065])wRow(IN,o.id,sa,sb,bz+.03,y,.44,0);\n")
rep("barrel(L,bx,b2,1.02,1.08);const cx=(x1-1)*VZ;L.box(cx,1.44,b2,.88,.88,.88,0x9a7046,2).box(cx,1.44,b2+.45,.9,.12,.04,0x6a4626,4).box(cx-.08,2.12,b2-.05,.5,.46,.5,0xa87c50,2)}","const q=keep?3.4:0;wBig(IN,o.id,0,bx+q*VZ,1.02,b2);wBig(IN,o.id,1,(x1-1-q)*VZ,1.02,b2);V.sd=wWalls(IN,o.id,V)}")
# всё, что внутри лавки, отдельной деталью: рисуется, только пока крыша открыта
rep("L=HB(),U=HB(),NW=HB(),LW=enter?L:U","L=HB(),U=HB(),NW=HB(),IN=HB(),LW=enter?L:U")
rep("   L.box(cc,1.46,cz,cw,.92,.44,0x7a5232,2,{m:15}).box(","   IN.box(cc,1.46,cz,cw,.92,.44,0x7a5232,2,{m:15}).box(")
rep("for(let x=ca+.1;x<=cb;x+=(cw-.2)/Math.round(cw/1.3))L.box(","for(let x=ca+.1;x<=cb;x+=(cw-.2)/Math.round(cw/1.3))IN.box(")
rep("for(const y of[1.42,2.02])L.box(","for(const y of[1.42,2.02])IN.box(")
rep("x+=(sb-sa-.12)/Math.round((sb-sa)/2.2))L.box(","x+=(sb-sa-.12)/Math.round((sb-sa)/2.2))IN.box(")
rep("for(const x of[ca+.3,cb-.3])L.box(x,2.09","for(const x of[ca+.3,cb-.3])IN.box(x,2.09")
rep("V.nw=enter?NW.mesh():null;","V.nw=enter?NW.mesh():null;V.inn=enter?IN.mesh():null;")
rep("w.add(V.nw);w.userData.dyn=1;g.add(w);V.nw=w}","w.add(V.nw);w.userData.dyn=1;g.add(w);V.nw=w}if(V.inn){const w=new THREE.Group();w.add(V.inn);w.userData.dyn=1;w.visible=false;g.add(w);V.inn=w}")
rep("houses.push({o,g:hg,hi:V.hi,nw:V.nw,hx,","houses.push({o,g:hg,hi:V.hi,nw:V.nw,inn:V.inn,hx,")
rep("if(h.nw)h.nw.visible=h.op>.5||h.ins}","if(h.nw)h.nw.visible=h.op>.5||h.ins;if(h.inn)h.inn.visible=h.op<1}")
rep("for(const bx of[V.x0+1,V.x1-2])lrect(bx*t,(bx+2)*t,(V.z1-2)*t,V.z1*t);","for(const bx of o.keep?[V.x0+4.4,V.x1-5.4]:[V.x0+1,V.x1-2])lrect(bx*t,(bx+2)*t,(V.z1-2)*t,V.z1*t);for(const q of V.sd||[])lrect(...q);")
rep("2.6,.05,rb-ra-.4,o.rug||0x8a2a3a,4)","2.6,.05,rb-ra-.4,o.rug||WRG[o.id]||0x8a2a3a,4)")
rep("sd(o.rug||0x8a2a3a,1.35),4)","sd(o.rug||WRG[o.id]||0x8a2a3a,1.35),4)")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p4 ok',len(s.encode()))
