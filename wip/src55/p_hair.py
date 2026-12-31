# p_hair.py <вход> <выход> : у мужчин и у женщин свои причёски, лысой головы нет, длинные хвосты качаются
import sys, os
D0 = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, D0)
from lib import Doc
d = Doc(sys.argv[1], 'hair')
js = open(os.path.join(D0, 'hair55.js'), encoding='utf-8').read()
# таблицы и новые модели: перед «Женским обликом», где уже есть все помощники лепки
d.rep("// ===== Женский облик: лицо, причёски и фигура. Суставы и приёмы общие, броня садится по фигуре =====", js + "// ===== Женский облик: лицо, причёски и фигура. Суставы и приёмы общие, броня садится по фигуре =====")
d.rep("const APH=[['short','Короткая'],['fringe','Чёлка'],['long','Длинные'],['tail','Хвост'],['bob','Каре'],['braid','Коса'],['waves','Волны'],['twin','Два хвоста'],['bun','Пучок'],['bald','Без волос']],\n APHC=[0x221d22,0x3a2416,0x5a3a20,0x8a5a2e,0xd8b060,0xf0dca0,0x8a3a1e,0xc85a2a,0xd8d8d8,0x6a7a8a],",
      "const APHC=[0x221d22,0x3a2416,0x5a3a20,0x8a5a2e,0xd8b060,0xf0dca0,0x8a3a1e,0xc85a2a,0xd8d8d8,0x6a7a8a,0xf4f1ec,0xc8283a,0xd8608e,0x7a48b8,0x3a62c0,0x2f8a6a],")
# выбор в окне внешности: список своего пола
d.rep("<div class=\"aprow\"><b>Причёска</b>${APH.map(([k,n])=>bt('h',k,n)).join('')}</div>", "<div class=\"aprow\"><b>Причёска</b><div class=\"aphg\">${(D.g==='f'?APHF:APHM).map(([k,n])=>hairBtn(D,k,n)).join('')}</div></div>")
d.rep("function appUI(a,ng){const D=h3App(C,a),", "function appUI(a,ng){hairFill();const D=h3App(C,a),")
d.rep("else a[k]=(k==='h'||k==='g')?v:+v;fn()})}", "else a[k]=(k==='h'||k==='g')?v:+v;if(k==='h')HSEE={y:HYAW[v]||.45,t:2.4};fn()})}")
d.rep("if(PV.drag==null&&invTab==='hero')PV.rot+=.006;draw();", "if(PV.drag!=null)HSEE=null;else if(invTab==='hero')PV.rot=hTurn(PV.rot,dt,.006);draw();")
d.rep("</style>", ".aphg{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;flex:1 1 100%;min-width:0}.aph{padding:4px 2px 5px;border-radius:10px;border:1px solid var(--ln);background:#1b1624;color:var(--ink);font-size:11.5px;line-height:1.15;cursor:pointer;text-align:center;min-width:0}.aph img{display:block;width:62px;height:62px;margin:0 auto 3px;border-radius:7px;background:#241c30}.aph span{display:block}.aph.on{border-color:var(--c,#e0b04a);background:#2a2034;box-shadow:0 0 0 1px var(--c,#e0b04a)}@media(max-height:520px){.aphg{grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:5px}.aph{font-size:10.5px}.aph img{width:52px;height:52px}}\n</style>")
# облик героя: причёска всегда из списка своего пола
d.rep("return{g:W?'f':'m',h:a.h||(W?W[1]:D[1]),", "return{g:W?'f':'m',h:hNorm(W?'f':'m',a.h||(W?W[1]:D[1])),")
# шапка волос: новые причёски, выбритые бока, хвост отдельно
d.rep("function hHair(v,o){const H=o.H,st=o.sty;if(st==='bald')return;", "function hHair(v,o){const H=o.H,st=o.sty,T=o.tl||v,crop=st==='viking'||st==='mohawk';if(st==='bald')return;if(crop)hCrop(v,o);")
d.rep("const long=st==='long'||st==='waves',bob=st==='bob',tail=st==='tail',nape=long?-1:bob?0:tail||st==='braid'||st==='twin'||st==='bun'?2:1;\n for(let x=-12;x<=11;x++)for(let y=nape;y<=20;y++)for(let z=-11;z<=9;z++){",
      "const long=st==='long'||st==='waves'||st==='hime'||st==='mbraid',bob=st==='bob',tail=st==='tail',nape=long?-1:bob?0:st==='short'||st==='fringe'||st==='slick'||st==='dreads'?1:2;\n if(!crop)for(let x=-12;x<=11;x++)for(let y=nape;y<=20;y++)for(let z=-11;z<=9;z++){")
d.rep("bun:[4,6,10,11,12,12,13,13,13,12,12,12,11,11,10,9,6,4]}[st]||[];", "bun:[4,6,10,11,12,12,13,13,13,12,12,12,11,11,10,9,6,4],slick:[5,8,12,13,14,14,14,14,14,14,14,14,14,14,13,12,8,5],curly:[4,6,9,10,11,11,12,11,11,12,11,12,11,11,10,9,6,4],mtail:[4,6,10,12,12,13,13,12,12,13,13,13,12,12,11,10,6,4],mbraid:[2,4,9,11,12,13,13,13,14,14,13,13,13,12,11,9,4,2],dreads:[4,6,10,11,12,12,13,12,13,13,12,13,12,12,11,10,6,4],knot:[5,8,12,13,14,14,14,14,14,14,14,14,14,14,13,12,8,5],pixie:[3,4,5,6,6,7,8,9,10,11,12,12,12,11,10,8,5,3],hime:[1,1,6,10,10,10,10,10,10,10,10,10,10,10,10,6,1,1],htail:[3,5,9,11,11,12,13,13,14,14,13,12,12,11,10,9,5,3],odango:[3,4,7,9,10,11,12,13,14,14,13,12,11,10,9,7,4,3],sbraid:[3,4,7,8,9,10,11,12,13,13,13,12,12,11,10,8,5,3],crown:[4,5,8,10,11,12,13,14,14,14,14,13,12,11,10,8,5,4]}[st]||Array(18).fill(30);")
d.rep(" hHairF(v,o,st,tone,G);\n if(st==='long'){", " hHairF(v,o,st,tone,G,T);hHairN(v,T,o,st,tone,G);if(o.low&&HLOW[st])hLowT(T,st,H);\n if(st==='long'){")
d.rep("if(y<-10+Math.floor(HN(x,5,2)*4))continue;v.s(x,y,z,y<-6?H.l:tone(x,Math.min(y,11),z))}\n  for(const s of[-1,1]){const X=q=>s>0?q:-q;LCK(v,[[X(8.2),12,3.5]", "if(y<-10+Math.floor(HN(x,5,2)*4))continue;(y<0?T:v).s(x,y,z,y<-6?H.l:tone(x,Math.min(y,11),z))}\n  for(const s of[-1,1]){const X=q=>s>0?q:-q;LCK(v,[[X(8.2),12,3.5]")
d.rep("zc=-6+up*1.4,dz=(z+.5-zc)/(3.9-Math.max(0,-y)*.1-up*.2);","zc=-6+up*1.4,dz=(z+.5-zc+hRel(x))/(3.9-Math.max(0,-y)*.1-up*.2);")
d.rep("dz=(z+.5+6.2-up*1.4)/(4.3+q*.4-Math.max(0,-y-4)*.12-up*.3);","dz=(z+.5+6.2-up*1.4+hRel(x)*.8)/(4.3+q*.4-Math.max(0,-y-4)*.12-up*.3);")
# прежние длинные причёски тоже висят на суставе
d.rep("function hHairF(v,o,st,tone,G){const H=o.H,", "function hHairF(v,o,st,tone,G,T){const H=o.H,")
d.rep("if(y<-13+Math.floor(HN(x,5,2)*4))continue;v.s(x,y,z,y<-9?H.l:", "if(y<-13+Math.floor(HN(x,5,2)*4))continue;(y<0?T:v).s(x,y,z,y<-9?H.l:")
d.rep("const y=7-i*2.3,z=-9.6-Math.sin(i/8*PI)*1.2,r=2.8-i*.15,q=i%2?1:-1;LCK(v,", "const y=7-i*2.3,z=-9.6-Math.sin(i/8*PI)*1.2,r=2.8-i*.15,q=i%2?1:-1;LCK(y<6?T:v,")
d.rep("LAY(v,-15,-14,()=>[0,-9.4,1.9,1.9,2.2],RB);LCK(v,[[0,-15,-9.4],[.3,-17,-9.6],[-.4,-19,-9]],1.7,.6,H.l);", "LAY(T,-15,-14,()=>[0,-9.4,1.9,1.9,2.2],RB);LCK(T,[[0,-15,-9.4],[.3,-17,-9.6],[-.4,-19,-9]],1.7,.6,H.l);")
d.rep("else if(st==='twin'){two((X,s)=>{LCK(v,[[X(7.4),12.6,-4.6]", "else if(st==='twin'){two((X,s)=>{if(!o.low)LCK(T,[[X(7.4),12.6,-4.6]")
# --- висящая часть волос на двух суставах под головой ---
d.rep("u.hd.scale.setScalar(P.hs);u.skF=put(up,0,0,0,'skF');", "u.hd.scale.setScalar(P.hs);if(!mt){u.tl0=put(u.hd,0,0,0,'tl0');u.tl1=put(u.tl0,0,0,0,'tl1');u.ta=u.tav=u.tz=u.tzv=0}u.skF=put(up,0,0,0,'skF');")
d.rep("CH=A.chest,HD=A.head,HA=A.hands,LG=A.legs,FT=A.feet;", "CH=A.chest,HD=A.head,HA=A.hands,LG=A.legs,FT=A.feet;\n // TQ: суставы хвоста этой причёски. Под шлемом хвост выходит у шеи, под глухим капюшоном его не видно\n const TQ=u.tl0&&HTL[ap.h]?HD&&HLOW[ap.h]?HTL.low:HTL[ap.h]:null,hc=HD&&(HD.cuts&&HD.cuts[L.head.c]||HD.cut),tOn=TQ&&(!HD||L.head.a==='plate'||L.head.a==='cloth'&&!(hc<0)||hc>0&&L.head.a!=='scarf');let tv=null;if(TQ){ho.low=HD?1:0;ho.tl=VB()}\n const tail=()=>{if(!tv){tv=VB();hHair(VB(),Object.assign({},ho,{tl:tv}))}return tv.m.values()};\n if(u.tl0){u.tlq=tOn?TQ:null;if(tOn){u.tl0.position.set(0,TQ[0]*HZ,(TQ[1]-(L.back&&TQ[5]||0))*HZ);u.tl1.position.set(0,(TQ[2]-TQ[0])*HZ,(TQ[3]-TQ[1])*HZ)}for(const i of[0,1])h3Set(u,'tl'+i,tOn?`t${i}|${ap.h}|${ap.hc}|${HD?1:0}`:null,v=>{for(const[x,y,z,c]of tail())if((y<TQ[2]?1:0)===i)v.s(x,y-(i?TQ[2]:TQ[0]),z-(i?TQ[3]:TQ[1]),c)})}")
d.rep("h3Set(u,'hd',`h|${K('head')}|${ap.sk}|${ap.hc}|${ap.ec}|${ap.h}|${ap.b?1:0}|${ap.brow}|${ap.g}`,", "h3Set(u,'hd',`h|${K('head')}|${ap.sk}|${ap.hc}|${ap.ec}|${ap.h}|${ap.b?1:0}|${ap.brow}|${ap.g}|${TQ?1:0}`,")
d.rep("const HBN=24,HBI=", "const HBN=28,HBI=")
# хвост отстаёт от движения головы, взлетает на бегу и при падении, качается на шагах и поворотах
d.rep("if(u.hd)u.hd.rotation.set(hx-lean*.4,hy,0);\n", "if(u.hd)u.hd.rotation.set(hx-lean*.4,hy,0);if(u.tlq)tailTick(h,u,dt,r,w,lean);\n")
d.rep("// ===== Женский облик: лицо, причёски и фигура.", '''// пружина хвоста: угол назад (ta) и вбок (tz). Назад он не проходит сквозь спину
function tailTick(h,u,dt,r,w,lean){const k=u.tlq[4],d=Math.min(dt,.05),yw=h.rotation.y;let dy=u.ty==null?0:yw-u.ty;u.ty=yw;dy-=Math.round(dy/(PI*2))*PI*2;const fl=u.air?Math.max(-.12,-(u.vy||0)/9.2):0,run=r*w*Math.sqrt(w);
 u.tw=(u.tw||0)+d;const a=(.03+run*(.6+Math.sin(u.t)*.09)+fl*.85+(u.fl2||0)*.5)*k-lean*.35+Math.sin(u.tw*1.7)*.02,z=Math.max(-.6,Math.min(.6,-dy/Math.max(.004,dt)*.055))*k+Math.sin(u.t*.5)*.13*r*k+Math.sin(u.tw*1.1)*.015;
 u.tav+=((a-u.ta)*62-u.tav*7.5)*d;u.ta+=u.tav*d;u.tzv+=((z-u.tz)*48-u.tzv*6.5)*d;u.tz+=u.tzv*d;const A=Math.max(0,Math.min(1.45,u.ta)),Z=Math.max(-.7,Math.min(.7,u.tz));if(u.ta<-.2){u.ta=-.2;u.tav=0}
 u.tl0.rotation.set(A-u.hd.rotation.x,0,Z);u.tl1.rotation.set(Math.max(-.35,Math.min(.8,A*.3+u.tav*.035)),0,Z*.45+u.tzv*.03)}
// ===== Женский облик: лицо, причёски и фигура.''')
# косы, которые лежат на груди, видны под любым шлемом
d.rep("hHair(w,o);for(const[x,y,z,c]of w.m.values()){if(o.sty==='twin'&&y>1&&Math.abs(x+.5)>9.4)continue;", "hHair(w,o);const fb=o.sty==='mbraid'||o.sty==='sbraid';for(const[x,y,z,c]of w.m.values()){if(fb&&y<1&&z>1){v.s(x,y,z,c);continue}if(o.sty==='twin'&&y>1&&Math.abs(x+.5)>9.4)continue;")
# создание героя: после выбора причёски герой поворачивается так, чтобы её было видно
d.rep(" let rot=0,show=0;\n let cGen=null;", " let rot=0,show=0,crY=0;\n let cGen=null;")
d.rep("update(dt){cview();rot+=dt*.5;show+=dt;P.h.rotation.y=Math.sin(rot)*.9;", "update(dt){cview();rot+=dt*.5;show=HSEE?0:show+dt;if(HSEE)crY=hTurn(crY,dt,0);else{let q=Math.sin(rot)*.9-crY;q-=Math.round(q/(PI*2))*PI*2;crY+=q*Math.min(1,dt*4)}P.h.rotation.y=crY;")
d.save(sys.argv[2])
