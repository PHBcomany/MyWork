// ===== Герой одним вызовом: все части тела, одежда и оружие сливаются в одну сетку, у каждой точки записан номер сустава.
// Сами суставы остаются в сцене и двигаются как раньше, а их положения уходят в шейдер прямо перед отрисовкой.
// Нужен там, где героев много: на арене двадцать бойцов рисуются двадцатью вызовами вместо четырёхсот =====
const HBN=24,HBI=new THREE.Matrix4(),HBM=new THREE.Matrix4();
function hbShade(h,uJ,uG){h.uniforms.uJ=uJ;h.vertexShader='attribute vec4 aj;uniform vec4 uJ['+HBN*3+'];\n'+h.vertexShader.replace('#include <begin_vertex>','int j3=int(aj.x+.5)*3;vec4 p4=vec4(position,1.);vec3 transformed=vec3(dot(uJ[j3],p4),dot(uJ[j3+1],p4),dot(uJ[j3+2],p4));'+(uG?'vGA=aj.yz/255.;':''));if(!uG)return;
 h.uniforms.uG=uG;h.vertexShader='varying vec2 vGA;\n'+h.vertexShader.replace('#include <beginnormal_vertex>','int n3=int(aj.x+.5)*3;vec3 objectNormal=vec3(dot(uJ[n3].xyz,normal),dot(uJ[n3+1].xyz,normal),dot(uJ[n3+2].xyz,normal));');
 h.fragmentShader='varying vec2 vGA;uniform float uG;\n'+h.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=vGA.y;').replace('#include <tonemapping_fragment>','gl_FragColor.rgb=mix(gl_FragColor.rgb,diffuseColor.rgb*uG,vGA.x);\n#include <tonemapping_fragment>')}
// ответ: 1, если герой собран. Не получилось (слишком много суставов, пустая сетка): герой рисуется по-старому
function heroBake(h){const u=h.userData;if(u.hb)return 1;for(const o of[u.W,...(u.OH||[])])if(o)blade(o,TQST[u.cls]);h.updateMatrixWorld(true);
 const S=new Set([h]);for(const k in u){const q=u[k];for(const n of Array.isArray(q)?q:[q])if(n&&n.isObject3D)S.add(n)}
 const J=[],L=[];let nv=0,ni=0,tr=false;h.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.geometry)return;const a=n.geometry.attributes;if(!a.position||!a.position.count||!a.color||!n.visible)return;let j=n;while(!S.has(j))j=j.parent;let i=J.indexOf(j);if(i<0)i=J.push(j)-1;
  const m=n.material,gl=!m.emissive;if(m.transparent)tr=true;L.push([n,i,gl?255:0,m.transparent?Math.round(m.opacity*255):255]);nv+=a.position.count;ni+=n.geometry.index?n.geometry.index.count:a.position.count});
 if(!L.length||J.length>HBN)return 0;
 const inv=J.map(j=>new THREE.Matrix4().copy(j.matrixWorld).invert()),P=new Float32Array(nv*3),N=new Int8Array(nv*4),C=new Uint8Array(nv*4).fill(255),A=new Uint8Array(nv*4),X=new(nv>65535?Uint32Array:Uint16Array)(ni),v=new THREE.Vector3(),nm=new THREE.Matrix3(),M=new THREE.Matrix4();let o=0,k=0;
 for(const[n,j,gl,al]of L){const g=n.geometry,a=g.attributes,c=a.position.count,Q=a.color.array,cs=a.color.itemSize,f=a.color.normalized?1:255;M.multiplyMatrices(inv[j],n.matrixWorld);nm.getNormalMatrix(M);
  for(let i=0;i<c;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(M).toArray(P,(o+i)*3);v.fromBufferAttribute(a.normal,i);if(a.normal.normalized)v.multiplyScalar(1/127);v.applyMatrix3(nm).normalize();const q=(o+i)*4;N[q]=Math.round(v.x*127);N[q+1]=Math.round(v.y*127);N[q+2]=Math.round(v.z*127);for(let e=0;e<3;e++)C[q+e]=Math.max(0,Math.min(255,Math.round(Q[i*cs+e]*f)));A[q]=j;A[q+1]=gl;A[q+2]=al}
  if(g.index)for(let i=0;i<g.index.count;i++)X[k++]=g.index.array[i]+o;else for(let i=0;i<c;i++)X[k++]=o+i;o+=c;n.layers.mask=0}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,4,true));G.setAttribute('color',new THREE.BufferAttribute(C,4,true));G.setAttribute('aj',new THREE.BufferAttribute(A,4));G.setIndex(new THREE.BufferAttribute(X,1));G.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.1,0),2.6);
 const B=new Float32Array(HBN*12),uJ={value:B},uG={value:1},m=VM({roughness:.74,transparent:tr}),d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});
 m.onBeforeCompile=s=>{hbShade(s,uJ,uG);THREE.Material.prototype.onBeforeCompile.call(m,s)};m.customProgramCacheKey=()=>'hb';d.onBeforeCompile=s=>hbShade(s,uJ);d.customProgramCacheKey=()=>'hbd';
 const q=new THREE.Mesh(G,m);q.castShadow=q.receiveShadow=true;q.customDepthMaterial=d;q.userData.hb=1;
 // невидимая часть (стрела вне руки, снятый щит) уходит в ноль и не рисуется
 q.onBeforeRender=()=>{HBI.copy(q.matrixWorld).invert();for(let i=0;i<J.length;i++){let n=J[i],on=1;while(n&&n!==h){if(!n.visible){on=0;break}n=n.parent}const e=i*12;if(!on){B.fill(0,e,e+12);continue}const E=HBM.multiplyMatrices(HBI,J[i].matrixWorld).elements;for(let r=0;r<3;r++)for(let c=0;c<4;c++)B[e+r*4+c]=E[c*4+r]}};
 h.add(q);u.hb=q;u.hbB=B;u.mats=[m];u.gw=uG;return 1}
// отпечаток собранного героя: та же сетка в застывшей позе
function hbGhost(h,mat){const q=h.userData.hb;q.onBeforeRender();const uJ={value:h.userData.hbB.slice()},m=mat.clone();m.onBeforeCompile=s=>hbShade(s,uJ);m.customProgramCacheKey=()=>'hbg';const c=new THREE.Mesh(q.geometry,m);c.matrixAutoUpdate=false;c.matrix.copy(q.matrixWorld);c.userData.keep=1;return c}
const hbDrop=h=>{const q=h&&h.userData.hb;if(q){q.geometry.dispose();q.material.dispose();q.customDepthMaterial.dispose()}};
