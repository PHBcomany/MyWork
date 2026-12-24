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
rep("enter(){setHero(sc);groundH=homeGH;","enter(){window.__dbg={P,off,cam,go,R,views,PACKS,partsFromPack,npcModel,animHero,get DB(){return DB},get S(){return S},get C(){return C},get cur(){return cur},get SET(){return SET},get GFXT(){return GFXT}};setHero(sc);groundH=homeGH;")
rep("views.city={sc,cam,ui:'#ui-city',","views.city={sc,cam,ui:'#ui-city',__off:off,__hides:h=>{cityGHs=cityGH(P.pos.x,P.pos.z);return hides(h)},__gh:cityGH,__blocked:blocked,__doorsL:()=>MAP,__npcs:()=>npcs,__inter:()=>inter,__houses:()=>houses,__doors:()=>typeof __DOORS!=='undefined'?__DOORS:null,__nodes:()=>({NODES,EDG}),")
rep("views.dungeon={coop,","views.dungeon={obst:()=>obst,tl:()=>tl,LTS:()=>LTS,"+"coop,")
open(sys.argv[2],'w',encoding='utf-8').write(src)
print('ok',len(src))
