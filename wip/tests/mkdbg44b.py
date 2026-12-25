import sys
src=open(sys.argv[1],encoding='utf-8').read()
cdn='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
meta='<head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">'
def rep(a,b):
    global src
    assert src.count(a)==1,(a,src.count(a))
    src=src.replace(a,b,1)
rep(cdn,'<script src="three.min.js"></script>')
src=src.replace('<head>',meta,1)
rep("enter(){setHero(sc);groundH=homeGH;","enter(){window.__dbg={npcModel,VB,vgeo,P,off,cam,go,R,views,animHero,parts,renderChars,tal,TALS,mods,profTalk,PROFS,hasProf,dishAdd,dungeonGate,MOB,RES,useChar,save,allRecs,PLANTS,get paused(){return paused},get DB(){return DB},get S(){return S},get C(){return C},get cur(){return cur},get SET(){return SET},get GFXT(){return GFXT}};setHero(sc);groundH=homeGH;")
rep("views.city={sc,cam,ui:'#ui-city',","views.city={sc,cam,ui:'#ui-city',__hud:()=>hud,__gold:()=>gold,__vPay:(n)=>vPay(n),__qReward:(q)=>qReward(q),__openVendor:(v)=>openVendor(v),__off:off,__hides:h=>{cityGHs=cityGH(P.pos.x,P.pos.z);return hides(h)},__gh:cityGH,__blocked:blocked,__doorsL:()=>MAP,__npcs:()=>npcs,__inter:()=>inter,__houses:()=>houses,__doors:()=>typeof __DOORS!=='undefined'?__DOORS:null,__nodes:()=>({NODES,EDG}),")
rep("views.dungeon={coop,","views.dungeon={__hurt:(d,q)=>hurtP(d,q),__hurtFoe:(e,d)=>hurtFoe(e,d),__hurtBoss:d=>hurtBoss(d),__descend:()=>descend(),__nodes:()=>nodes,__torches:()=>torches,__hud:()=>hud,obst:()=>obst,tl:()=>tl,LTS:()=>LTS,"+"coop,")
rep("views.home={sc,cam,ui:'#ui-home',","views.home={__FM:()=>FM,__anim:()=>animals,sc,cam,ui:'#ui-home',")
L0="function loadS(t,fn){if(LDN)return;"
if L0 not in src: # с версии 43.1 экран загрузки есть и при запуске, проверкам он не нужен
    L0="function loadS(t,fn){if(LDN&&LDN!==3)return;";rep("LDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000);","if(window.__load){LDN=3;LDT++;loadOn('Данженс');loadEnd(LDT,12000)}else $('#load').classList.remove('on');")
rep(L0,L0.replace("{","{if(!window.__load){fn();return}",1))
open(sys.argv[2],'w',encoding='utf-8').write(src)
print('ok',len(src))
