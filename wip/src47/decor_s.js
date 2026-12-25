// ===== Памятник герою: он застывает в позе, все его вещи сливаются в один камень. p: 0 стоит, 1 поднимает оружие, 2 ведёт за собой, 3 победа =====
const STM=new Map(),STO=[0x57514a,0x7a7368,0x9a9182,0xb9b09e,0xd6cdb9,0xeee6d3];let STGK='';
function statG(p){const key=`${statKey()}|${p}|${GFXT==='high'?1:0}`;let G=STM.get(key);if(G)return G;const h=hero(C,CVOX),u=h.userData;try{dressHero(h)}catch(e){}u.danger=1;try{sheathe(u,false)}catch(e){}
 for(let i=0;i<16;i++){if(p===1){u.alt=0;u.sw=.34*.7}else if(p===2){u.rc=1;u.csD=.32;u.cs=.32*.5}else if(p===3)u.hi=.25;animHero(h,.02,0,false)}
 h.position.set(0,0,0);h.rotation.set(0,0,0);h.updateMatrixWorld(true);const L=[],nm=new THREE.Matrix3(),v=new V3(),a=new THREE.Color(),b=new THREE.Color();let n=0,m=0;
 h.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry||!o.geometry.attributes.position||!o.geometry.attributes.normal)return;for(let q=o;q;q=q.parent)if(!q.visible)return;const t=Array.isArray(o.material)?o.material[0]:o.material;if(!t||t.transparent||t.blending===THREE.AdditiveBlending||t.name==='sh')return;const c=o.geometry.attributes.position.count;if(!c)return;L.push([o,t]);n+=c;m+=o.geometry.index?o.geometry.index.count:c});
 const P2=new Float32Array(n*3),N2=new Int8Array(n*4),C2=new Uint8Array(n*4),I=new(n>65535?Uint32Array:Uint16Array)(m);let o=0,e=0,y0=1e9;
 for(const[q,t]of L){const g=q.geometry,pa=g.attributes.position,na=g.attributes.normal,ca=t.vertexColors?g.attributes.color:null,k=t.color||{r:1,g:1,b:1},mw=q.matrixWorld;nm.getNormalMatrix(mw);
  for(let i=0;i<pa.count;i++){const j=o+i;v.fromBufferAttribute(pa,i).applyMatrix4(mw);P2[j*3]=v.x*1.2;P2[j*3+1]=v.y*1.2;P2[j*3+2]=v.z*1.2;if(v.y*1.2<y0)y0=v.y*1.2;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N2[j*4]=v.x*127;N2[j*4+1]=v.y*127;N2[j*4+2]=v.z*127;
   const l=Math.min(4.99,Math.pow(Math.max(0,(ca?ca.getX(i):1)*k.r*.3+(ca?ca.getY(i):1)*k.g*.59+(ca?ca.getZ(i):1)*k.b*.11),.72)*5.2),w=l|0;a.setHex(STO[w]).lerp(b.setHex(STO[w+1]),l-w);C2[j*4]=a.r*255;C2[j*4+1]=a.g*255;C2[j*4+2]=a.b*255;C2[j*4+3]=255}
  if(g.index)for(let i=0;i<g.index.count;i++)I[e++]=g.index.getX(i)+o;else for(let i=0;i<pa.count;i++)I[e++]=o+i;o+=pa.count}
 for(let i=0;i<n;i++)P2[i*3+1]-=y0;
 G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P2,3));G.setAttribute('normal',new THREE.BufferAttribute(N2,4,true));G.setAttribute('color',new THREE.BufferAttribute(C2,4,true));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();G.userData.keep=1;h3Drop(h);
 STM.set(key,G);if(STM.size>9){const q=STM.keys().next().value;STM.get(q).dispose();STM.delete(q)}return G}
// что на герое сейчас: по этой строке видно, что памятник пора вытесать заново
const statKey=()=>C.id+C.col+(CVOX?CVOX.id+(CVOX.flip?'f':''):'')+appKey()+(S&&S.eq?Object.keys(S.eq).map(s=>{const i=S.eq[s];return i?`${s}${i.k|0}.${i.r}.${i.l}.${i.a||''}.${i.c||''}`:''}).join():'')+JSON.stringify(S&&S.look||0);
