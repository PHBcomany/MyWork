# версия 47, часть 7: карты. Большая карта в подземелье, во дворе и в городе, увеличение, метки собранного исчезают
import sys,re
f=sys.argv[1];s=open(f,encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
def cut(a,b,new):  # от a до b, само b остаётся
    global s
    assert s.count(a)==1,(a[:80],s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
rd=lambda n:open(D+n,encoding='utf-8').read()
# данные этажа для карты: вода, помосты, столбы, свет. Открытое помнится для каждого этажа похода, друзья открывают карту вместе
cut(" let seenA=null;function mapInfo(){"," let trees=[],thz=[],CP=null","""\
 const SEEN=new Map();let seenA=null,seenV=0,seenL='';
 function seeAt(p){const pi=ci(p.x),pj=ci(p.z);for(let j=pj-6;j<=pj+6;j++)for(let i=pi-6;i<=pi+6;i++)if(i>=0&&j>=0&&i<N&&j<N&&!seenA[j*N+i]&&(i-pi)**2+(j-pj)**2<=37){seenA[j*N+i]=1;seenV++}}
 function mapInfo(){if(!grid)return null;if(!seenA||seenA.g!==grid){seenA=SEEN.get(CO.fk)||new Uint8Array(N*N);seenA.g=grid;SEEN.delete(CO.fk);SEEN.set(CO.fk,seenA);if(SEEN.size>20)SEEN.delete(SEEN.keys().next().value);seenL='';seenV++}
  let k=ci(P.pos.x)+'.'+ci(P.pos.z);for(const H of CO.list)k+='|'+ci(H.pos.x)+'.'+ci(H.pos.z);if(k!==seenL){seenL=k;seeAt(P.pos);for(const H of CO.list)seeAt(H.pos)}
  return{N,CS,grid,seen:seenA,v:seenV,fk:CO.fk,foes,boss,inter,lava,water,gh,obst,lights:LTS,B,F}}
""")
# карты
rep("// ===== Мини-карта дома и подземелья, красный экран при низком здоровье =====","// ===== Карты: мини-карта в углу и большая карта с увеличением =====")
cut("let gmapT=0,homeMapCv=null,lowT=0,beatT=0;","function updLowHP(dt)","let gmapT=0,homeMapCv=null,lowT=0,beatT=0,cityAir=null;\n"+rd('cair.js').rstrip('\n')+"\n"+rd('maps.js').rstrip('\n')+"\n// красный экран при низком здоровье\n")
# город: план теперь снимок из игры, старые прямоугольники не нужны
cut(" let mapCv=null;const MS=2.2;"," const PZm=-72;let mapT=0;","")
cut(" function renderMap(){const el=$('#cmap')"," function hud(){"," const renderMap=()=>miniMap($('#cmap'));\n")
rep("cull.push([o,c.x,c.z,o.geometry.boundingSphere.radius])}});drawMap()}","cull.push([o,c.x,c.z,o.geometry.boundingSphere.radius])}})}")
rep("inter:()=>inter,bigMap,info:()=>","inter:()=>inter,info:()=>")
rep("$('#cmap').onclick=bigMap;","")
rep("info:()=>({MAP,npcs,cW,cC})","info:()=>({MAP,npcs,cW,cC,POIG,hearthFree})")
rep("mapT-=dt;if(mapT<=0){mapT=.1;renderMap()}","mapT-=dt;if(mapT<=0&&!BM.on){mapT=.1;renderMap()}")
rep("if(e.code==='KeyM'&&cur===views.city)views.city.bigMap();","if(e.code==='KeyM'&&!e.repeat)bmOpen();")
rep(" if($('#crw').classList.contains('on')){if(e.code==='Escape')closeCraft();return}\n"," if($('#crw').classList.contains('on')){if(e.code==='Escape')closeCraft();return}\n if(BM.on){if(e.code==='Escape'||e.code==='KeyM'&&!e.repeat)bmClose();else if(e.code==='Equal'||e.code==='NumpadAdd')bmZoom(1.45,BM.w/2,BM.h/2);else if(e.code==='Minus'||e.code==='NumpadSubtract')bmZoom(1/1.45,BM.w/2,BM.h/2);return}\n")
rep("if(on('#bigmap')){$('#bigmap').click();return 1}","if(BM.on){bmClose();return 1}")
rep("{const bm=$('#bigmap');if(bm)bm.classList.remove('on');const gm=","{bmHide();const gm=")
rep("function closeModal(){$('#modal').classList.remove('on');paused=dwOn()}","function closeModal(){$('#modal').classList.remove('on');paused=dwOn()||!!BM.on}")
rep("if(!dwOn()||!(WFRM=(WFRM+1)%4))R.render(cur.sc,cur.cam)","if(!dwOn()&&!BM.on||!(WFRM=(WFRM+1)%4))R.render(cur.sc,cur.cam)")
rep("inter:()=>inter,blk:(x,z)=>blocked(x,z),renderStore,","inter:()=>inter,blk:(x,z)=>blocked(x,z),crowd:()=>[...animals,homePet,up],room:()=>ROOM,renderStore,")
rep("function build(f,st){offs.set(","function build(f,st){if(BM.on)bmClose();offs.set(")
# стили
cut("#cmap{cursor:pointer}#bigmap{position:absolute;",".pix.mi{","")
rep("body:has(#bigmap.on) #cmap{display:none!important}","body:has(#bigmap.on) #cmap,body:has(#bigmap.on) #gmap{display:none!important}")
i=s.index('</style>');s=s[:i]+rd('maps.css')+s[i:]
# подсказки
rep("<b>B</b> — украсить двор и комнату</div>","<b>B</b> — украсить двор и комнату · <b>M</b> — карта</div>")
rep("<b>F</b> — говорить и торговать<br>","<b>F</b> — говорить и торговать · <b>M</b> — карта<br>")
rep("<b>G</b> — покормить питомца<br>","<b>G</b> — покормить питомца · <b>M</b> — карта<br>")
open(f,'w',encoding='utf-8').write(s);print('p7 ok',len(s))
