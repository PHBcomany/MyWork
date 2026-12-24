# дом: цвет материалов запекается в вершины, поэтому бруски разных цветов рисуются одним вызовом
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
rep("function mergeStatic(root,dir){root.updateMatrixWorld(true);const groups=new Map(),rm=[];",
"""// bake: материалы без свечения, которые не меняются в игре, отличаются только цветом. Их цвет уходит в вершины, материал остаётся один
const canBake=m=>m.isMeshStandardMaterial&&!m.userData.mut&&m.side===THREE.FrontSide&&!m.emissiveMap&&!m.normalMap&&!m.alphaTest&&!(m.emissive&&m.emissive.r+m.emissive.g+m.emissive.b>.001);
function mergeStatic(root,dir,bake){root.updateMatrixWorld(true);const groups=new Map(),rm=[];""")
rep("const ck=Math.floor(_cw.x/28)+','+Math.floor(_cw.z/28);const sig=m.uuid+'|'+(g.attributes.uv?1:0)+(g.attributes.color?1:0)+'|'+(o.castShadow?1:0)+'|'+ck;let a=groups.get(sig);if(!a)groups.set(sig,a={m,list:[],cs:o.castShadow,uv:!!g.attributes.uv,col:!!g.attributes.color});a.list.push(o)});",
"const bk=bake&&canBake(m),ck=bake&&!m.vertexColors?'':Math.floor(_cw.x/28)+','+Math.floor(_cw.z/28),sig=(bk?'b'+(m.map?m.map.uuid:'')+'|'+Math.round(m.roughness*10)+'|'+Math.round(m.metalness*10)+(m.transparent?'t'+m.opacity:'')+(m.flatShading?'f':''):bake&&m.isMeshStandardMaterial&&!m.userData.mut&&!m.map&&!m.vertexColors?'e'+[m.color.getHex(),m.emissive.getHex(),m.emissiveIntensity,m.roughness,m.metalness,m.transparent?m.opacity:9,m.side,m.flatShading]:m.uuid)+'|'+(g.attributes.uv?1:0)+(bk?'b':g.attributes.color?1:0)+'|'+(o.castShadow?1:0)+'|'+ck;let a=groups.get(sig);if(!a)groups.set(sig,a={m,bk,list:[],cs:o.castShadow,uv:!!g.attributes.uv,col:bk||!!g.attributes.color});a.list.push(o)});")
rep("if(C2&&g.attributes.color){const ca=g.attributes.color;for(let i=0;i<ca.count;i++){C2[(vo+i)*3]=ca.getX(i);C2[(vo+i)*3+1]=ca.getY(i);C2[(vo+i)*3+2]=ca.getZ(i)}}",
"if(C2){const ca=o.material.vertexColors||!a.bk?g.attributes.color:null,q=a.bk?o.material.color:WHITE1;for(let i=0;i<pa.count;i++){C2[(vo+i)*3]=q.r*(ca?ca.getX(i):1);C2[(vo+i)*3+1]=q.g*(ca?ca.getY(i):1);C2[(vo+i)*3+2]=q.b*(ca?ca.getZ(i):1)}}")
rep("const mm=new THREE.Mesh(G2,a.m);mm.castShadow=a.cs;","if(a.bk){const q=a.m;a.m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,map:q.map||null,roughness:q.roughness,metalness:q.metalness,flatShading:q.flatShading,transparent:q.transparent,opacity:q.opacity});a.m.userData.bk=1}\n  const mm=new THREE.Mesh(G2,a.m);mm.castShadow=a.cs;")
rep("const canBake=m=>","const WHITE1={r:1,g:1,b:1},canBake=m=>")
# список неподвижных групп дома снимается до появления героя и животных
rep(" views.home={sc,cam,ui:'#ui-home',"," const STC=new Set(sc.children);for(const b of beds)b.userData.sp.userData.dyn=1;for(const o of[cry,disk,vort,liq,kLiq,KTL,spoon,meat,fdFill,flag,...orb,...flames,...smoke,...LAN])o.userData.dyn=1;banner.userData.mut=1;\n views.home={sc,cam,ui:'#ui-home',")
rep("try{mergeStatic(hs,1);mergeStatic(up,1);terG.forEach(g=>mergeStatic(g,1));penG.forEach(g=>mergeStatic(g,1));mergeStatic(treeG,1)}catch(e){console.warn(e)}}",
"try{up.traverse(o=>{if(o!==up&&o.isGroup)mergeStatic(o,1,1)});mergeStatic(up,1,1);for(const l of LAN)mergeStatic(l,1,1);const tmp=[];for(const c of sc.children)if((c===up||!STC.has(c))&&!c.userData.dyn){c.userData.dyn=1;tmp.push(c)}mergeStatic(sc,0,1);for(const c of tmp)c.userData.dyn=0;const old=new Set(FM),f=new Set();sc.traverse(o=>{if(o.isMesh&&o.material.transparent&&(old.has(o.material)||o.material.userData.bk))f.add(o.material)});FM.length=0;FM.push(...f)}catch(e){console.warn(e)}}")
open(p,'w',encoding='utf-8').write(s);print('patch5 ok',len(s))
