#!/usr/bin/env python3
# mkpage.py <game/index.html> <страница.html> : страница для проверок в облаке.
# three.min.js берётся рядом (cdnjs здесь закрыт), внутренности игры доступны как window.__dbg и window.__hx.
# В саму игру эти крючки не попадают: меняйте game/index.html, а страницу собирайте заново.
import sys
src=open(sys.argv[1],encoding='utf-8').read(); miss=[]
cdn='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
meta='<head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">'
def rep(a,b):
    global src
    n=src.count(a)
    if n!=1: miss.append((a[:90],n)); return
    src=src.replace(a,b,1)
rep("enter(){setHero(sc);groundH=decGH;","enter(){window.__dbg={npcModel,VB,vgeo,P,off,cam,go,R,views,animHero,parts,renderChars,tal,TALS,mods,profTalk,PROFS,hasProf,dishAdd,dungeonGate,MOB,RES,useChar,save,allRecs,PLANTS,get paused(){return paused},get DB(){return DB},get S(){return S},get C(){return C},get cur(){return cur},get SET(){return SET},get GFXT(){return GFXT}};setHero(sc);groundH=decGH;")
rep("views.city={sc,cam,ui:'#ui-city',","views.city={sc,cam,ui:'#ui-city',__hud:()=>hud,__gold:()=>gold,__vPay:(n)=>vPay(n),__qReward:(q)=>qReward(q),__openVendor:(v)=>openVendor(v),__off:off,__hides:h=>{cityGHs=cityGH(P.pos.x,P.pos.z);return hides(h)},__gh:cityGH,__blocked:blocked,__doorsL:()=>MAP,__npcs:()=>npcs,__inter:()=>inter,__houses:()=>houses,__doors:()=>typeof __DOORS!=='undefined'?__DOORS:null,__nodes:()=>({NODES,EDG}),")
rep("views.dungeon={coop,","views.dungeon={__hurt:(d,q)=>hurtP(d,q),__hurtFoe:(e,d)=>hurtFoe(e,d),__hurtBoss:d=>hurtBoss(d),__descend:()=>descend(),__nodes:()=>nodes,__torches:()=>torches,__hud:()=>hud,obst:()=>obst,tl:()=>tl,LTS:()=>LTS,"+"coop,")
rep("views.home={sc,cam,ui:'#ui-home',","views.home={__FM:()=>FM,__anim:()=>animals,sc,cam,ui:'#ui-home',")
rep(cdn,'<script src="three.min.js"></script>')
src=src.replace('<head>',meta,1)
L0="function loadS(t,fn){if(LDN)return;"
if L0 not in src: # с версии 43.1 экран загрузки есть и при запуске, проверкам он не нужен
    L0="function loadS(t,fn){if(LDN&&LDN!==3)return;";rep("LDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000);","if(window.__load){LDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000)}else $('#load').classList.remove('on');")
L1="function loadS(t,fn,ad){if(LDN&&LDN!==3)return;" # с версии 57 перед новым местом бывает реклама
if L1 in src: rep(L1,L1.replace("{","{if(!window.__load&&!ad){fn();return}",1))
else: rep(L0,L0.replace("{","{if(!window.__load){fn();return}",1))
rep('window.__dbg={npcModel,','window.__dbg={SFX,XF,heroFace,faceShot,CO,MP,NET,goL,toast,makeItem,addItem,openInv,npcModel,')
rep('__FM:()=>FM,','__roof:()=>HOP,')
rep('art:WART,','art:WART,blockedAt:(x,z)=>blocked(x,z),wayFrom:(x,z)=>typeof wayTo==="function"?wayTo(x,z):null,traps:()=>traps,solid:()=>solid,propM,propG:(...a)=>propG(...a),PROP,PSET,BIO,MAKE,golem,BOSSES,rigBake,rigCopy,addFoe,animFoe:(...a)=>animFoe(...a),dieFoe:(...a)=>dieFoe(...a),')
rep('// ===== Мобы =====','// ===== Мобы =====\nsetTimeout(()=>{try{window.__MOB=MOB}catch(e){}try{try{window.__farm=farmMove}catch(e){}try{window.__itemPix=itemPix}catch(e){}window.runTo_=(d,m)=>runTo(d,m);window.runOpen_=(d,m)=>runOpen(d,m);window.GATE_=()=>GATE;window.setMode_=(h,e)=>{HEROIC=!!h;EPIC=!!e};window.runK_=()=>[RUNK,RUNT];window.BM_=()=>BM;window.MPV_=()=>MPV;window.bmW_=(x,y)=>bmW(x,y);window.miniMap_=e=>miniMap(e);window.bmDraw_=()=>bmDraw();window.bmOpen_=()=>bmOpen();window.bmClose_=()=>bmClose();window.yardN_=()=>homeMapN;window.__hx={vgeoM,noPlus:typeof noPlus==="undefined"?null:noPlus,hEdge,pgeo,fgeo,RIGG:{rigBake,rigCopy},decG:(...q)=>decG(...q),DPROP,PRM,PV,dwLive:(...q)=>dwLive(...q),WVW:()=>WVW,decWin:k=>decWin(k),dwOff:()=>dwOff(),DECO,DKEY,cozy:()=>cozy(),decNorm,statG:p=>statG(p),sfx:(k,o)=>SFX.play(k,o),TQ,TQL,tqGo,tqAt,lookParse,sd,HN,PI,VMS,VM,grp,G,hero,dressHero,sheathe,CL,makeItem,animHero,assemble,weapon,rebuildWeapon,VB,vgeo,vmesh,H3G,HZA,folk,mentor,FKP,FKR,FKT,npcModel,h3App,clsLook,hero3,h3Wear,getS:()=>S,setS:x=>{S=x}};window.__beasts=typeof BEAF==="undefined"?{hen,cow,sheep,boar,bear}:Object.fromEntries(Object.keys(BEAF).map(k=>[k,()=>beastOf(k)]))}catch(e){console.warn("hx",e)}});')
rep('window.__hx={','window.__dots=()=>{updDot();updJDot()};window.__AR=()=>[AR,ARS,GPUC,GFXT,AAON];window.__hx={')
# крючки нужны и до первого входа в дом
i=src.find('window.__dbg={')
if i>=0:
    j=src.index('};',i)+2; d=src[i:j]
    g=d.replace('off,cam,','').replace('P,','P,runGo,openEat,dishEat,eatSnack,fsTick,addSeals,achCheck,openJournal,sealsInfo,goldBox,',1)
    e='if(DB.cur>=0&&DB.chars[DB.cur])useChar(DB.cur);else DB.cur=-1;\nrenderWho();'
    if src.count(e)==1: src=src.replace(e,g+'\n'+e).replace(d,'')
    else: miss.append(('запуск игры',src.count(e)))
open(sys.argv[2],'w',encoding='utf-8').write(src); print('страница готова,',len(src),'знаков')
for m in miss: print('нет места для крючка:',m)
