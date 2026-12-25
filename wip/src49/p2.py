# версия 49, часть 2: столица зимой: лёд на каналах, снег вместо цветов, чистые прилавки, зимний свет
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
# снаружи строители кладут снег, внутри домов его нет
rep(" function build(){\n const GC={}"," function build(){HBS=NYR?1:0;\n const GC={}")
rep("DT=keep?4.5:3.6,L=HB(),U=HB(),NW=HB(),IN=HB(),","DT=keep?4.5:3.6,L=HB(0),U=HB(),NW=HB(0),IN=HB(0),")
# конец стройки: строители дальше обычные
rep(" // ---- зубцы, текстуры, склейка ----\n for(const k in CELLB)sc.add(CELLB[k].wmesh());"," // ---- зубцы, текстуры, склейка ----\n HBS=0;for(const k in CELLB)sc.add(CELLB[k].wmesh());if(NYR)snowUV(sc);")
# ящики под окнами: вместо цветов еловые ветки и ягоды
rep("g=pick([0x4a8a3a,0x3a7a34,0x5a9a44]);put(U,T,c,y-.1+rnd(0,.05),.3+rnd(-.05,.05),.24,.2,.26,g,4,63-34);if(i%2===0||Math.random()<.4)put(U,T,c+rnd(-.04,.04),y+.06,.33+rnd(-.06,.06),.14,.14,.14,pick(FL),4,63-34)",
    "g=pick(NYR?[0x2f6a46,0x28603e,0x3a7650]:[0x4a8a3a,0x3a7a34,0x5a9a44]);put(U,T,c,y-.1+rnd(0,.05),.3+rnd(-.05,.05),.24,.2,.26,g,4,63-34);if(i%2===0||Math.random()<.4)put(U,T,c+rnd(-.04,.04),y+(NYR?.04:.06),.33+rnd(-.06,.06),NYR?.1:.14,NYR?.1:.14,NYR?.1:.14,NYR?pick([0xd8323a,0xe8464a,0xf0f5fc]):pick(FL),4,63-34)")
# клумбы: редкие сугробы и красные ягоды
rep("flower=(B,x,z,y,c,s)=>{s=s||1;","flower=(B,x,z,y,c,s)=>{s=s||1;if(NYR){const k=Math.random();if(k<.42){const w=rnd(.4,.75)*s,q=1.3/(.91+.3*Math.max(0,y));B.box(x,y+.05,z,w,.13,w*rnd(.7,1.1),SNC,4,{m:31,ns:1,k:q}).box(x+rnd(-.06,.06),y+.15,z+rnd(-.05,.05),w*.6,.12,w*.55,SNR,4,{m:31,ns:1,k:q})}else if(k<.56)B.box(x,y+.13*s,z,.07*s,.3*s,.07*s,0x6a4a36,4,{m:15}).box(x,y+.31*s,z,.17*s,.14*s,.17*s,0xd02c36,4,{m:31,ns:1});return}")
rep("ring8(B,x,z,.58,r-.3,.58,.02,0x5a3c26,4);","ring8(B,x,z,.58,r-.3,.58,.02,NYR?sd(SNC,1.18):0x5a3c26,4);")
# кувшинки зимой не растут, камыш сухой
rep("[-66,-14.4],[66,-13.6],[72,-14.3]]){const B=SB(x,z),r=rnd(.36,.52);","[-66,-14.4],[66,-13.6],[72,-14.3]])if(!NYR){const B=SB(x,z),r=rnd(.36,.52);")
rep("B.box(x,h/2,z,.07,h,.07,0x5f9440,4,{m:15})","B.box(x,h/2,z,.07,h,.07,NYR?0xa8966a:0x5f9440,4,{m:15})")
# газоны королевской аллеи и парка
rep("G.box(cx,.05,cz,w,.1,d,0x55953d,3,{m:16|15});","G.box(cx,.05,cz,w,.1,d,NYR?SNC:0x55953d,NYR?4:3,{m:16|15,ns:1});")
rep("G.box(cx,.06,cz,w,.12,d,0x4f8f3a,3,{m:1","G.box(cx,.06,cz,w,.12,d,NYR?SNC:0x4f8f3a,NYR?4:3,{m:1")
# лёд: светлый, с трещинами и снегом у берегов. Он не течёт
rep("if(x){let q=977;const r=()=>(q=(q*16807)%2147483647)/2147483647,f=(col,X,Y,w,h)=>{x.fillStyle=col;for(const d of[-64,0])x.fillRect(((X|0)%64+64)%64+d,Y|0,w,h)};",
    "if(x){let q=977;const r=()=>(q=(q*16807)%2147483647)/2147483647,f=(col,X,Y,w,h)=>{x.fillStyle=col;for(const d of[-64,0])x.fillRect(((X|0)%64+64)%64+d,Y|0,w,h)};if(NYR){x.fillStyle='#86b2d2';x.fillRect(0,0,64,64);for(let i=0;i<20;i++)f(r()<.5?'#7aa8ca':'#94bedb',r()*64,r()*58,8+r()*14|0,3+r()*5|0);for(let i=0;i<7;i++){let X=r()*64,Y=r()*60;const k=r()<.5?1:-1;for(let j=0;j<16;j++){f('#c6e0f1',X,Y,2,1);X+=r()<.75?1:2;Y+=r()<.55?k:0;if(Y<0||Y>62)break}}for(let i=0;i<9;i++){const X=r()*64,Y=r()*58,w=6+r()*12|0;f('#bccfe6',X,Y,w,2);f('#cfdef0',X+2,Y-1,Math.max(2,w-5),1)}}else{")
rep("if(r()<.5)f('#8fcbe8',X+1,Y,w>5?3:2,1)}WAT.map=","if(r()<.5)f('#8fcbe8',X+1,Y,w>5?3:2,1)}}WAT.map=")
rep("WAT.map.magFilter=THREE.NearestFilter;waterMap=WAT.map}else WAT.color.setHex(0x2c6a9c)}","WAT.map.magFilter=THREE.NearestFilter;if(NYR)WAT.emissiveIntensity=.12;else waterMap=WAT.map}else WAT.color.setHex(NYR?0x86b2d2:0x2c6a9c)}")
# под навесами снега нет: прилавки рынка, стойка Весты с жаровней, столы таверны, трон
rep("G=SB(x,z),b=LB(G,x,z,a),s=Math.sin(a),c=Math.cos(a),[c0,c1]=CLR[i];","G=SB(x,z),b=LB(G,x,z,a),s=Math.sin(a),c=Math.cos(a),[c0,c1]=CLR[i];G.sn=0;")
rep("b(q,2.7,-.77,.42,.24,.05,sd(col,.9),4)}}","b(q,2.7,-.77,.42,.24,.05,sd(col,.9),4)}if(HBS)for(let k=0;k<6;k++){const l=rnd(.34,.95),q=(k-2.5)*.5,e=-.83+l/2;G.ob([x+q*c+(e*cs+.05)*s,2.6-e*sn+.06,z-q*s+(e*cs+.05)*c],U,V,W,.51,.09,l,snC(.02),4,{m:63,ns:1})}}")
rep("b(e*1.72,.85,.1,.5,.04,.5,0x6a4224,2)}\n   cC.push([x,z,1.35])}}","b(e*1.72,.85,.1,.5,.04,.5,0x6a4224,2)}\n   G.sn=HBS;cC.push([x,z,1.35])}}")
# Веста: снег только на крыше навеса
rep("HOT=0x6a4a21,LMP=0x6a4a20;","HOT=0x6a4a21,LMP=0x6a4a20;B.sn=0;")
rep("B.ob([X,3.1,Z-.32],U,V,W,3.5,.12,1.5,sd(RF,1.1),1);","B.ob([X,3.1,Z-.32],U,V,W,3.5,.12,1.5,sd(RF,1.1),1);if(HBS)for(let i=0;i<5;i++){const w=.72,l=rnd(1.5,2.1);B.ob([X-1.44+i*.72,3.09-s*(-.02),Z-1.16+l/2*c+.02],U,V,W,w,.15,l,snC(.02),4,{m:63,ns:1})}")
rep("n=addN(folk('hearth'),new V3(-4.55,0,78.75),.75,'shop');","n=addN(folk('hearth'),new V3(-4.55,0,78.75),.75,'shop');B.sn=HBS;")
# столы таверны и трон
rep("table(B,x,z,r);garland(B,[[-30.5,48.6]","{B.sn=0;table(B,x,z,r);B.sn=HBS}garland(B,[[-30.5,48.6]")
rep("  // трон на возвышении\n","  // трон на возвышении\n  B.sn=0;\n")
# жаровни у замка
rep("for(const z of[-36,-42])for(const s of[-1,1]){const x=s*6,B=SB(x,z);","for(const z of[-36,-42])for(const s of[-1,1]){const x=s*6,B=SB(x,z);B.sn=0;")
rep("B.box(x,3.58,z,.3,.34,.3,0xe8702a,4).box(x,3.72,z,.18,.42,.18,0xffd080,7);","B.box(x,3.58,z,.3,.34,.3,0xe8702a,4).box(x,3.72,z,.18,.42,.18,0xffd080,7);B.sn=HBS;")
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p2 ok',len(s))
