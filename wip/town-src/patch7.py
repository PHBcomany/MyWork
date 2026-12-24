# подземелье: светлее и теплее. Свет всех факелов запекается в цвет плиток, живые огни переезжают к герою, вокруг пламени сияние
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
# 1. самые тёмные камни поднимаются до читаемой яркости, оттенок не меняется
rep("res:['mithril','mithril','frost','ess','ess'],tip:'призмы бьют лучами издалека'}];",
"res:['mithril','mithril','frost','ess','ess'],tip:'призмы бьют лучами издалека'}];\nfor(const b of BIO)for(const[k,t]of[['wall',84],['floor',62]]){const lm=c=>(c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11,f=Math.max(1,Math.min(2,t/(b[k].reduce((a,c)=>a+lm(c),0)/b[k].length)));b[k]=b[k].map(c=>[16,8,0].reduce((a,q)=>a|Math.min(255,Math.round((c>>q&255)*f))<<q,0))}")
# 2. рассеянный свет и туман
rep("sc.fog.density=B.dens||.04;hemi.color.setHex(B.hemi);hemi.intensity=B.hi||.45;",
"sc.fog.density=(B.dens||.04)*.55;hemi.color.setHex(B.hemi).lerp(WHT,.25);hemi.groundColor.setHex(B.wall[0]).multiplyScalar(.7);hemi.intensity=(B.hi||.45)*1.9;LTS=[];")
rep(" const tl=[];for(let i=0;i<6;i++){const l=new THREE.PointLight(0xff8a3a,1.5,10,1.5);sc.add(l);tl.push(l)}",
""" const tl=[];for(let i=0;i<6;i++){const l=new THREE.PointLight(0xff8a3a,1.5,10,1.5);sc.add(l);tl.push(l)}
 const WHT=new THREE.Color(0xffffff);let LTS=[],tlT=0;
 // запечённый свет: от каждого огня по открытым клеткам, стены его не пропускают
 function bakeLight(){const fl=B.floor[0],LK=Math.min(1,70/((fl>>16&255)*.3+(fl>>8&255)*.59+(fl&255)*.11)),M=N*2,L=new Float32Array(M*M*3),c=new THREE.Color(),seen=new Int32Array(N*N).fill(-1);
  LTS.forEach((s,si)=>{const R=s.r,k0=ci(s.z)*N+ci(s.x),S=Math.ceil(R/CS);c.setHex(s.c).lerp(WHT,.15);let q=[k0];seen[k0]=si;
   for(let st=0;st<=S&&q.length;st++){const nx=[];for(const k of q){const x0=wx(k%N),z0=wx(k/N|0);for(let a=0;a<2;a++)for(let b=0;b<2;b++){const w=1-Math.hypot(x0-.5+a-s.x,z0-.5+b-s.z)/R;if(w<=0)continue;const f=w*w*s.k*LK,o=(((k/N|0)*2+b)*M+(k%N)*2+a)*3;L[o]+=c.r*f;L[o+1]+=c.g*f;L[o+2]+=c.b*f}
     if(!(grid[k]||water&&water[k]))continue;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const kk=k+a+b*N;if(kk>=0&&kk<N*N&&seen[kk]!==si){seen[kk]=si;nx.push(kk)}}}q=nx}});
  for(const o of lvl.children){if(!o.isInstancedMesh||!o.instanceColor||o.userData.nolit)continue;const m=o.instanceMatrix.array,C2=o.instanceColor.array,w=o.userData.lit||1;for(let i=0;i<o.count;i++){const x=Math.floor(m[i*16+12]+N),z=Math.floor(m[i*16+14]+N);if(x<0||z<0||x>=M||z>=M)continue;const q=(z*M+x)*3,lum=C2[i*3]*.3+C2[i*3+1]*.59+C2[i*3+2]*.11;for(let j=0;j<3;j++)C2[i*3+j]+=(C2[i*3+j]*.45+lum*.55)*Math.min(3,L[q+j]*w)}o.instanceColor.needsUpdate=true}}
 // мягкое сияние вокруг пламени: одна сетка на весь этаж
 const GLT=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(.25,'rgba(255,255,255,.32)');g.addColorStop(.6,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)})();
 const GLM=new THREE.MeshBasicMaterial({map:GLT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.75});
 function glows(){const f=LTS.filter(s=>s.g);if(!f.length)return;const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),GLM,f.length),m=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.atan2(14,9.5),0,0)),v=new V3(),z=new V3(),c=new THREE.Color();f.forEach((s,i)=>{m.compose(v.set(s.x,s.y,s.z),q,z.setScalar(s.g));im.setMatrixAt(i,m);im.setColorAt(i,c.setHex(s.c))});im.userData.nolit=1;im.userData.glow=1;im.renderOrder=5;lvl.add(im)}
 // живые огни стоят у ближайших к герою факелов
 function pickTl(){const n=TLN(),fx5=tl[5].userData.fix?1:0,near=LTS.filter(s=>s.t).sort((a,b)=>(a.x-P.pos.x)**2+(a.z-P.pos.z)**2-(b.x-P.pos.x)**2-(b.z-P.pos.z)**2).slice(0,Math.min(n,6-fx5)),free=[];
  for(let i=0;i<Math.min(n,6-fx5);i++){const l=tl[i],j=near.indexOf(l.userData.s);if(j>=0)near.splice(j,1);else free.push(l)}
  for(const l of free){const s=near.shift();l.userData.s=s||null;l.userData.k=0;l.intensity=0;if(s)l.position.set(s.x+(s.dx||0)*.7,s.y+.3,s.z+(s.dz||0)*.7)}}""")
rep("tl.forEach((l,i)=>{l.color.setHex(B.torch);l.intensity=0;l.visible=i<TLN()});",
"tl.forEach((l,i)=>{l.color.setHex(B.torch);l.intensity=0;l.visible=i<TLN();l.userData.s=null;l.userData.fix=0});tlT=0;for(const o of rb0)LTS.push({x:o.p.x,z:o.p.z,y:o.top+1.6,c:B.flame||0xffa040,k:1.9,r:7,g:3,t:1});if(lc.length)for(const k of lc)LTS.push({x:wx(k%N),z:wx(k/N|0),y:0,c:0xff6a1a,k:.5,r:3.6});")
rep("if(i<6){tl[i].position.set(g.position.x-s.t[1]*.4,2,g.position.z-s.t[2]*.4);tl[i].intensity=1.5}});",
"LTS.push({x:g.position.x-s.t[1]*.25,z:g.position.z-s.t[2]*.25,y:1.95,dx:-s.t[1],dz:-s.t[2],c:B.deco==='shroom'?B.torch:B.flame||B.torch,k:2.4,r:6.4,g:2.6,t:1})});")
rep("const stoneC=B.floor.map(c=>sd(c,1.12)),rb=[];","const stoneC=B.floor.map(c=>sd(c,1.12)),rb=rb0;")
rep("  gh=new Float32Array(N*N);obst=[];{const stK=","  const rb0=[];gh=new Float32Array(N*N);obst=[];{const stK=")
# декор, который сам светится, тоже освещает пол
rep("if(i%3===2)deco('crys',p,G(0xb07aff,1.1));","if(i%3===2){const d=deco('crys',p,G(0xb07aff,1.1));LTS.push({x:d.position.x,z:d.position.z,y:.5,c:0xb07aff,k:1,r:3})}")
rep("b.position.copy(a.position);b.rotation.copy(a.rotation);b.scale.setScalar(s)}","b.position.copy(a.position);b.rotation.copy(a.rotation);b.scale.setScalar(s);LTS.push({x:a.position.x,z:a.position.z,y:.5,c:b.material.color.getHex(),k:.7,r:2+s*.7})}")
rep("if(i%3)deco('crys',p,pick([G(0x7af0ff,1.2),G(0x9a8aff,1.1),G(0xbff8ff,1)])).scale.setScalar(rnd(1,2.2));","if(i%3){const d=deco('crys',p,pick([G(0x7af0ff,1.2),G(0x9a8aff,1.1),G(0xbff8ff,1)]));d.scale.setScalar(rnd(1,2.2));LTS.push({x:d.position.x,z:d.position.z,y:.5,c:d.material.color.getHex(),k:.8,r:3})}")
# портал держит шестой огонь
rep("const l=tl[5];l.visible=true;l.color.setHex(0x4ae0d0);l.position.set(p.x,1.5,p.z);l.intensity=1.8;","const l=tl[5];l.visible=true;l.userData.fix=1;l.userData.s=null;l.color.setHex(0x4ae0d0);l.position.set(p.x,1.5,p.z);l.intensity=1.8;LTS.push({x:p.x,z:p.z,y:.6,c:0x4ae0d0,k:1.6,r:5,g:4});")
rep("  renderBag();save()}\n function addPortal(p)","  try{bakeLight();glows();pickTl()}catch(e){console.warn(e)}\n  renderBag();save()}\n function addPortal(p)")
rep("tl.forEach((l,i)=>{if(l.intensity>0&&l.color.getHex()!==0x4ae0d0)l.intensity=1.4+Math.sin(T*11+i*2)*.15});",
"tlT-=dt;if(tlT<=0){tlT=.3;pickTl()}tl.forEach((l,i)=>{const u=l.userData;if(u.s){u.k=Math.min(1,u.k+dt*2.5);l.intensity=(1.15+Math.sin(T*11+i*2)*.13)*u.k}});")
# кристаллы эссенции и пещерные кристаллы светятся цветом, а не белым пятном
rep("VB().b(-1,0,-1,3,4,3,0).b(0,4,0,1,1,1,0).b(0,-1,0,1,1,1,0),1/8,G(r[1],2));","VB().b(-1,0,-1,3,4,3,0).b(0,4,0,1,1,1,0).b(0,-1,0,1,1,1,0),1/8,G(r[1],.75));")
rep("const rg=at(box(.9,.04,.9,G(r[1],1)),0,.05,0);rg.rotation.y=PI/4;g.add(c,rg);","const rg=at(box(.9,.04,.9,G(r[1],.3)),0,.05,0);rg.rotation.y=PI/4;g.add(c,rg);LTS.push({x:p.x,z:p.z,y:.9,c:r[1],k:.9,r:3.2,g:2.2});")
rep("deco('crys',p,G(0xb07aff,1.1))","deco('crys',p,G(0xb07aff,.7))")
# мягкая тень под ногами героя, врагов, питомцев и босса: одна сетка
rep("const PFREE=[];","const BLT=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.45,'rgba(0,0,0,.42)');g.addColorStop(.8,'rgba(0,0,0,.1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)})();\nfunction mkBlobs(sc,cap){const g=new THREE.PlaneGeometry(1,1);g.rotateX(-PI/2);const im=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({map:BLT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),cap),m=new THREE.Matrix4();im.frustumCulled=false;im.count=0;im.renderOrder=1;im.userData.dyn=1;sc.add(im);return{im,n:0,begin(){this.n=0},put(x,y,z,r){if(this.n>=cap||!(r>0))return;m.makeScale(r,1,r);m.setPosition(x,y+.03,z);im.setMatrixAt(this.n++,m)},end(){im.count=this.n;im.visible=this.n>0;im.instanceMatrix.needsUpdate=true}}}\nconst _bsb=new THREE.Box3(),blobR=o=>{const u=o.userData;if(!u._br){_bsb.setFromObject(o);u._br=Math.max(.7,Math.min(4.5,Math.max(_bsb.max.x-_bsb.min.x,_bsb.max.z-_bsb.min.z)*1.05))}return u._br};\nconst PFREE=[];")
rep(" const WHT=new THREE.Color(0xffffff);let LTS=[],tlT=0;"," const WHT=new THREE.Color(0xffffff);let LTS=[],tlT=0;const BL=mkBlobs(sc,48);")
rep("  const n=nearest(inter);this.near=P.dead?null:n;showHint($('#dhint'),","  BL.begin();BL.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const e of foes)if(e.hp>0&&Math.abs(e.pos.x-P.pos.x)<20&&Math.abs(e.pos.z-P.pos.z)<16&&e.o.visible)BL.put(e.pos.x,GH(e.pos.x,e.pos.z),e.pos.z,blobR(e.o));if(boss&&!boss.dead)BL.put(boss.pos.x,0,boss.pos.z,4.6);if(P.pet)BL.put(P.pet.p.x,GH(P.pet.p.x,P.pet.p.z),P.pet.p.z,.9);if(CP&&CP.p)BL.put(CP.p.x,GH(CP.p.x,CP.p.z),CP.p.z,1.2);if(babe&&!babe.off)BL.put(babe.p.x,GH(babe.p.x,babe.p.z),babe.p.z,.9);if(cub&&!cub.off&&cub.p)BL.put(cub.p.x,GH(cub.p.x,cub.p.z),cub.p.z,1.1);BL.end();\n  const n=nearest(inter);this.near=P.dead?null:n;showHint($('#dhint'),")
rep("const n=nearest(inter);this.near=n;showHint($('#hhint'),n)}};","if(GFXT==='low'){this.bl=this.bl||mkBlobs(sc,16);const b=this.bl;b.begin();b.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const a of animals)b.put(a.position.x,.01,a.position.z,blobR(a));b.end()}else if(this.bl)this.bl.im.visible=false;\n   const n=nearest(inter);this.near=n;showHint($('#hhint'),n)}};")
rep("const n=nearest(inter);this.near=n;showHint($('#chint'),n)}};","if(GFXT==='low'){this.bl=this.bl||mkBlobs(sc,40);const b=this.bl;b.begin();b.put(P.pos.x,P.gh||0,P.pos.z,1.5*Math.max(.45,1-P.y*.3));for(const q of npcs)if(q.m.visible&&Math.abs(q.m.position.x-P.pos.x)<22&&Math.abs(q.m.position.z-P.pos.z)<18)b.put(q.m.position.x,q.m.position.y,q.m.position.z,1.4);b.end()}else if(this.bl)this.bl.im.visible=false;\n   const n=nearest(inter);this.near=n;showHint($('#chint'),n)}};")
# стена, колонна или дерево между камерой и героем становится сеткой, сквозь которую его видно
rep("const PFREE=[];","""const CUTP={value:new THREE.Vector3(0,-99,0)};
function cutMat(m){m.onBeforeCompile=s=>{s.uniforms.uHero=CUTP;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vCw;').replace('#include <project_vertex>','#include <project_vertex>\\nvec4 cw=vec4(transformed,1.);\\n#ifdef USE_INSTANCING\\ncw=instanceMatrix*cw;\\n#endif\\nvCw=(modelMatrix*cw).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vCw;uniform vec3 uHero;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\\nvec3 cr=vCw-uHero,cd=normalize(cameraPosition-uHero);float ct=dot(cr,cd);if(ct>.45){float cp=length(cr-cd*ct);if(cp<1.7){vec2 cq=mod(floor(gl_FragCoord.xy),2.);float cb=(cq.x==cq.y?cq.x*.5:.75-cq.x*.5)+.125;if(cb>smoothstep(.95,1.7,cp))discard;}}')};
 m.customProgramCacheKey=()=>'cut';return m}
const CMC={},MCUT=c=>CMC[c]||(CMC[c]=cutMat(M(c).clone()));let VMSC=null;
const PFREE=[];""")
rep("const wi=new THREE.InstancedMesh(ub,new THREE.MeshStandardMaterial({color:0xffffff,roughness:B.ice?.35:.9,metalness:B.ice?.1:0,map:pixTex(B.ice?'ice':B.lava?'basalt':B.deco==='shroom'||B.deco==='forest'?'moss':'brick')}),","const wi=new THREE.InstancedMesh(ub,cutMat(new THREE.MeshStandardMaterial({color:0xffffff,roughness:B.ice?.5:.9,metalness:B.ice?.05:0,map:pixTex(B.ice?'ice':B.lava?'basalt':B.deco==='shroom'||B.deco==='forest'?'moss':'brick')})),")
rep("new THREE.MeshStandardMaterial({color:0xffffff,roughness:B.ice?.25:.95,metalness:B.ice?.15:0,map:pixTex(B.ice?'ice':B.lava?'basalt':'flag')})","new THREE.MeshStandardMaterial({color:0xffffff,roughness:B.ice?.5:.95,metalness:B.ice?.05:0,map:pixTex(B.ice?'ice':B.lava?'basalt':'flag')})")
i=s.index("const hgt=rnd(1.2,3),g=new THREE.Group(),pc=pick(B.wall);");j=s.index("g.position.copy(p);sh(g);lvl.add(g)}}}",i);s=s[:i]+s[i:j].replace("M(","MCUT(")+s[j:]
i=s.index("rb.forEach(o=>{const g=new THREE.Group(),pc=pick(B.wall);");j=s.index("// трава и цветы на полу",i);s=s[:i]+s[i:j].replace("M(","MCUT(")+s[j:]
rep("const m=new THREE.Mesh(decoGeo(kind),mat||VMS);m.userData.keep=1;","const m=new THREE.Mesh(decoGeo(kind),mat||(VMSC=VMSC||cutMat(VMS.clone())));m.userData.keep=1;")
rep("plight.position.set(P.pos.x,3,P.pos.z+.5);","CUTP.value.set(P.pos.x,(P.gh||0)+P.y+1,P.pos.z);plight.position.set(P.pos.x,3,P.pos.z+.5);")
# вода и лава в подземелье: пиксельные волны, которые текут
rep(" const WHT=new THREE.Color(0xffffff);",""" const WAVT=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext&&c.getContext('2d');if(!x)return null;let q=977;const r=()=>(q=(q*16807)%2147483647)/2147483647,f=(col,X,Y,w,h)=>{x.fillStyle=col;for(const d of[-32,0])x.fillRect(((X|0)%32+32)%32+d,Y|0,w,h)};x.fillStyle='#a2a2a2';x.fillRect(0,0,32,32);for(let i=0;i<14;i++)f(r()<.5?'#8a8a8a':'#b6b6b6',r()*32,r()*30,5+r()*8|0,2+r()*3|0);for(let i=0;i<9;i++){const X=r()*32,Y=r()*31,w=3+r()*5|0;f('#dedede',X,Y,w,1);f('#dedede',X+w,Y+1,2,1);if(r()<.4)f('#ffffff',X+1,Y,2,1)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;return t})();
 const WHT=new THREE.Color(0xffffff);""")
rep("new THREE.MeshStandardMaterial({color:wcol,emissive:wcol,emissiveIntensity:B.lava?1.2:.35,transparent:true,opacity:B.ice?.9:.72,roughness:.1,metalness:.2})","new THREE.MeshStandardMaterial({color:wcol,emissive:wcol,map:WAVT,emissiveMap:WAVT,emissiveIntensity:B.lava?1.25:.3,transparent:true,opacity:B.ice?.9:.8,roughness:.45,metalness:.05})")
rep("li=new THREE.InstancedMesh(new THREE.BoxGeometry(.98,.1,.98),G(0xff6a1a,1.3),lc.length*4)","li=new THREE.InstancedMesh((g=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.5,u.getY(i)*.5);return g})(new THREE.BoxGeometry(1,.1,1)),Object.assign(G(0xff6a1a,1.3),{map:WAVT,emissiveMap:WAVT,flatShading:false}),lc.length*4)")
rep("if(lvl.userData.lava)lvl.userData.lava.material.emissiveIntensity=1.1+Math.sin(T*3)*.35;","if(lvl.userData.lava)lvl.userData.lava.material.emissiveIntensity=1.35+Math.sin(T*3)*.3;if(WAVT&&!B.ice){WAVT.offset.x=Math.floor(T*(B.lava?1.2:2.4))/32;WAVT.offset.y=Math.floor(T*(B.lava?.5:1.1))/32}")
open(p,'w',encoding='utf-8').write(s);print('patch7 ok',len(s))
