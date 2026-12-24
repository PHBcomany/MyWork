# плавность: воксельные модели собираются быстрее (те же вершины), при переходе между местами виден экран загрузки
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
a=s.index("const AOF=[.58,.74,.88,1];function vgeo(");b=s.index("const VM=o=>new THREE.MeshStandardMaterial(",a)
s=s[:a]+r"""const AOF=[.58,.74,.88,1];
// соседние кубики ищутся в плотной сетке байтов, а не по строковым ключам
function vgeo(v,s,jit){s=s||VS;jit=jit==null?.07:jit;const L=[...v.m.values()],n=L.length,ao=n<120000;let x0=0,y0=0,z0=0,x1=0,y1=0,z1=0;
 if(n){x0=x1=L[0][0];y0=y1=L[0][1];z0=z1=L[0][2]}for(let i=1;i<n;i++){const q=L[i],x=q[0],y=q[1],z=q[2];if(x<x0)x0=x;else if(x>x1)x1=x;if(y<y0)y0=y;else if(y>y1)y1=y;if(z<z0)z0=z;else if(z>z1)z1=z}
 const D=Math.ceil(z1-z0)+3,SX=(Math.ceil(y1-y0)+3)*D,O=new Uint8Array((Math.ceil(x1-x0)+3)*SX),K=new Int32Array(n);
 for(let i=0;i<n;i++){const q=L[i];O[K[i]=Math.round(q[0]-x0+1)*SX+Math.round(q[1]-y0+1)*D+Math.round(q[2]-z0+1)]=1}
 const F=FACES.map(([nx,ny,nz,vs,shd])=>{const u=nx?D:SX,w=nz?D:1;return{nx,ny,nz,vs,shd,o:nx*SX+ny*D+nz,e:vs.map(q=>{const a=nx?q[1]:q[0],b=nz?q[1]:q[2];return[a?u:-u,b?w:-w]})}});
 let m=0;for(let i=0;i<n;i++)for(let f=0;f<6;f++)if(!O[K[i]+F[f].o])m++;
 const P=new Float32Array(m*12),N=new Float32Array(m*12),C=new Float32Array(m*12),I=new(m*4>65536?Uint32Array:Uint16Array)(m*6),A=[1,1,1,1];let b=0,t=0,h=0;
 for(let i=0;i<n;i++){const[x,y,z,c0]=L[i],c=Math.floor(c0),r=(c>>16&255)/255,g=(c>>8&255)/255,l=(c&255)/255,j=1+((Math.abs(Math.round(x*7349+y*1931+z*5113))%97)/97-.5)*2*jit;
  for(let f=0;f<6;f++){const q=F[f],k=K[i]+q.o;if(O[k])continue;const w=j*q.shd;
   for(let e=0;e<4;e++){const p=q.vs[e];let a=1;if(ao){const u=q.e[e][0],d=q.e[e][1],s1=O[k+u],s2=O[k+d];a=AOF[s1&&s2?0:3-s1-s2-O[k+u+d]]}A[e]=a;
    P[t]=(x+p[0])*s;P[t+1]=(y+p[1])*s;P[t+2]=(z+p[2])*s;N[t]=q.nx;N[t+1]=q.ny;N[t+2]=q.nz;C[t]=Math.min(1,r*w*a);C[t+1]=Math.min(1,g*w*a);C[t+2]=Math.min(1,l*w*a);t+=3}
   I[h]=b;I[h+1]=b+1;I[h+5]=b+3;if(A[0]+A[2]>A[1]+A[3]){I[h+2]=b+3;I[h+3]=b+1;I[h+4]=b+2}else{I[h+2]=b+2;I[h+3]=b;I[h+4]=b+2}h+=6;b+=4}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();return G}
"""+s[b:]
open(p,'w',encoding='utf-8').write(s)
print('patch12 ok',len(s))
# ---- кубики хранятся под числовыми ключами: без склейки строк на каждый кубик ----
s=open(p,encoding='utf-8').read()
rep("function VB(){const m=new Map(),o={m,\n s(x,y,z,c){const k=x+','+y+','+z;if","const vkey=(x,y,z)=>{const a=x+512,b=y+512,c=z+512;return(a|0)===a&&(b|0)===b&&(c|0)===c&&a>=0&&a<1024&&b>=0&&b<1024&&c>=0&&c<1024?a<<20|b<<10|c:x+','+y+','+z};\nfunction VB(){const m=new Map(),o={m,\n s(x,y,z,c){const k=vkey(x,y,z);if")
rep(" has(x,y,z){return m.has(x+','+y+','+z)}};return o}"," at(x,y,z){return m.get(vkey(x,y,z))},\n has(x,y,z){return m.has(vkey(x,y,z))}};return o}")
rep("for(const k of v.m.keys()){const[x,y,z]=k.split(',').map(Number);if(z>=fr&&x>b.x0&&x<b.x1&&(y-b.y0)/b.H<top&&b0.has(x,y,z))v.s(x,y,z,b0.m.get(k)[3])}","for(const[x,y,z]of[...v.m.values()])if(z>=fr&&x>b.x0&&x<b.x1&&(y-b.y0)/b.H<top&&b0.has(x,y,z))v.s(x,y,z,b0.at(x,y,z)[3]);")
# ---- жители: форма класса строится один раз, каждому достаётся копия со своими красками ----
rep("const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));","const G=new THREE.BufferGeometry();if(GREC){const c=new Int32Array(m),f=new Float32Array(m*4);let u=0;for(let i=0;i<n;i++){const[x,y,z,c0]=L[i],j=1+((Math.abs(Math.round(x*7349+y*1931+z*5113))%97)/97-.5)*2*jit;for(let e=0;e<6;e++)if(!O[K[i]+F[e].o]){c[u]=Math.floor(c0);for(let q=0;q<4;q++)f[u*4+q]=j*F[e].shd;u++}}for(let i=0;i<m;i++)for(let q=0;q<4;q++)f[i*4+q]*=GAO[i*4+q];G.userData.rc={c,f}}G.setAttribute('position',new THREE.BufferAttribute(P,3));")
rep("const AOF=[.58,.74,.88,1];\n","const AOF=[.58,.74,.88,1];let GREC=0,GAO=null;\n")
rep("A=[1,1,1,1];let b=0,t=0,h=0;","A=[1,1,1,1];let b=0,t=0,h=0;if(GREC)GAO=new Float32Array(m*4);")
rep("a=AOF[s1&&s2?0:3-s1-s2-O[k+u+d]]}A[e]=a;","a=AOF[s1&&s2?0:3-s1-s2-O[k+u+d]]}A[e]=a;if(GREC)GAO[b+e]=a;")
rep("function npcModel(base,hue,o){","""const NPRO={};
function npcClone(T,pal){const map=new Map(),u0=T.userData,m0=u0.mats[0],mat=VM(),
 paint=g=>{const{c,f}=g.userData.rc,A=new Float32Array(f.length*3),G=new THREE.BufferGeometry();for(let i=0,t=0;i<c.length;i++){const q=pal.get(c[i]),h=q==null?c[i]:q,r=(h>>16&255)/255,l=(h>>8&255)/255,b=(h&255)/255;for(let e=0;e<4;e++,t++){const w=f[t];A[t*3]=Math.min(1,r*w);A[t*3+1]=Math.min(1,l*w);A[t*3+2]=Math.min(1,b*w)}}
  G.setAttribute('position',g.attributes.position);G.setAttribute('normal',g.attributes.normal);G.setAttribute('color',new THREE.BufferAttribute(A,3));G.setIndex(g.index);G.boundingSphere=g.boundingSphere;return G},
 copy=o=>{const n=o.isMesh?new THREE.Mesh(pal&&o.geometry.userData.rc?paint(o.geometry):o.geometry,o.material===m0?mat:o.material):new THREE.Group();n.castShadow=o.castShadow;n.receiveShadow=o.receiveShadow;n.position.copy(o.position);n.rotation.copy(o.rotation);n.scale.copy(o.scale);n.visible=o.visible;if(o.userData.vox)n.userData.vox=o.userData.vox;map.set(o,n);for(const k of o.children)n.add(copy(k));return n};
 const g=copy(T),u={},one=v=>v&&v.isObject3D?map.get(v)||null:v===m0?mat:v;for(const k in u0)u[k]=Array.isArray(u0[k])?u0[k].map(one):one(u0[k]);g.userData=u;return g}
function npcModel(base,hue,o){""")
rep("const pt=partsFromPack(X2);if(o.liv)livery(pt,LIV[o.liv]);const g=assemble(CL.find(c=>c.id===base)||CL[0],pt,pk[1]),u=g.userData;if(!o.armed){for(const h of[u.hL,u.hR])while(h.children.length)h.remove(h.children[0]);u.W=u.OH=u.bowS=u.orb=null}","""const cls=CL.find(c=>c.id===base)||CL[0],make=(X,bare)=>{const pt=partsFromPack(X);if(o.liv)livery(pt,LIV[o.liv]);const g=assemble(cls,pt,pk[1]),u=g.userData;if(bare){for(const h of[u.hL,u.hR])while(h.children.length)h.remove(h.children[0]);u.W=u.OH=u.bowS=u.orb=null}return g};
 let g;if(o.armed)g=make(X2);else if(o.liv){const k=key+'|'+o.liv;g=npcClone(NPRO[k]=NPRO[k]||make(X2,1))}
 else{const fk=i=>200<<16|i*5<<8;if(!NPRO[base]){GREC=1;try{NPRO[base]=make(Object.assign({},X,{pal:X.pal.map((c,i)=>fk(i))}),1)}finally{GREC=0}}
  const pal=new Map();X2.pal.forEach((c,i)=>{pal.set(fk(i),c);pal.set(sd(fk(i),.82),sd(c,.82))});g=npcClone(NPRO[base],pal)}
 const u=g.userData;""")
# ---- экран загрузки ----
rep('</style>','''#load{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:radial-gradient(circle at 50% 44%,#2c2140 0,#15101d 58%,#0a080e 100%);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .3s,visibility .3s}
#load.on{opacity:1;visibility:visible;pointer-events:auto;transition:none}
#load div{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:0 24px}
#load i{width:68px;height:68px;margin-bottom:8px;border-radius:50%;border:4px solid #3a2a40;border-top-color:#ffd070;border-right-color:#b06aff;animation:ldr 1s linear infinite;will-change:transform}
#load h2{font-size:30px;color:#f2e6c8;margin:0}#load span{font-size:15px;color:var(--dim);max-width:440px}
@keyframes ldr{to{transform:rotate(360deg)}}
</style>''')
rep('<button id="mtog" class="p"','<div id="load"><div><i></i><h2></h2><span></span></div></div><button id="mtog" class="p"')
rep("function dungeonGate(){","""const TIPS=['Сытый герой бьёт сильнее. Еду готовят у костра.','Выйти из подземелья можно через портал на пятом этаже или после победы над боссом.','Погибший герой теряет добычу похода, но сумку иногда присылают по почте.','Задания дают жители со знаком «!» и доска гильдии.','Профессиям учат мастера в столице.','Звери в загоне едят сами, пока в кормушке есть корм.','Ненужную добычу купят торговцы у фонтана.','Перед сильным ударом враг замахивается. Успейте отскочить.'];
let LDN=0;const SEEN={};
// новое место собирается не сразу: сначала показываем экран загрузки, потом строим
function loadS(t,fn){if(LDN)return;LDN=1;const L=$('#load');L.querySelector('h2').textContent=t;L.querySelector('span').textContent=pick(TIPS);L.classList.add('on');P.hold=false;const end=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{L.classList.remove('on');LDN=0}));requestAnimationFrame(()=>setTimeout(()=>{try{fn()}finally{end()}},50))}
function goL(v,arg){const t=v==='dungeon'?`${biome(arg).n}: этаж ${arg}`:v==='city'?'Столица Арвендел':'Ваш дом';if(v!=='dungeon'&&SEEN[v])go(v,arg);else loadS(t,()=>{SEEN[v]=1;go(v,arg)})}
function dungeonGate(){""")
rep("go('dungeon',f0)","goL('dungeon',f0)",3)
rep("act(){go('city')}","act(){goL('city')}")
rep("act(){go('city','tp')}","act(){goL('city','tp')}")
rep("()=>go('city','tp')]]),1100)","()=>goL('city','tp')]]),1100)")
rep("save();go('city','tp')}","save();goL('city','tp')}")
rep("b.ondblclick=()=>{useChar(+b.dataset.sel);go('home')}","b.ondblclick=()=>{useChar(+b.dataset.sel);goL('home')}")
rep("useChar(+b.dataset.play);go('home')}","useChar(+b.dataset.play);goL('home')}")
rep("toast(`${name} получает свой дом`);go('home')}","toast(`${name} получает свой дом`);goL('home')}")
rep("views.dungeon.coop.setSeed(L.dg.seed);go('dungeon',L.dg.f)","views.dungeon.coop.setSeed(L.dg.seed);goL('dungeon',L.dg.f)")
rep("function descend(){const b0=B;build(F+1);toast(B!==b0?`Этаж ${F}: ${B.n}`:`Этаж ${F}: враги стали сильнее`)}","function descend(){loadS(`${biome(F+1).n}: этаж ${F+1}`,()=>{const b0=B;build(F+1);toast(B!==b0?`Этаж ${F}: ${B.n}`:`Этаж ${F}: враги стали сильнее`)})}")
open(p,'w',encoding='utf-8').write(s)
print('patch12 b ok',len(s))
