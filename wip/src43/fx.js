// ===== Частицы: кубики, искры, огоньки и вспышки =====
// Каждый вид рисуется одним вызовом, сколько бы частиц ни летело. Раньше каждая частица была отдельной сеткой
let parts=[];const PFREE=[],pcap=()=>GFXT==='low'?200:GFXT==='mid'?420:760,PMUL=()=>GFXT==='low'?.5:GFXT==='mid'?.8:1;
const TLN=()=>GFXT==='low'?4:6;
const fxTex=(w,f,near)=>{const cv=document.createElement('canvas');cv.width=cv.height=w;f(cv.getContext('2d'),w);const t=new THREE.CanvasTexture(cv);if(near){t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false}return t};
// Свет ложится поверх и не выбеливает картинку: чем ярче слой, тем сильнее он закрывает то, что под ним. На светлом льду почти полностью
const FXOC={value:.6},FXNB=s=>{s.uniforms.uOc=FXOC;s.fragmentShader='uniform float uOc;\n'+s.fragmentShader.replace('#include <premultiplied_alpha_fragment>','gl_FragColor.rgb*=gl_FragColor.a;gl_FragColor.a=uOc*max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));')};
const fxAdd=o=>{const m=new THREE.MeshBasicMaterial(Object.assign({color:0xffffff,transparent:true,premultipliedAlpha:true,depthWrite:false,side:THREE.DoubleSide,fog:false},o));m.onBeforeCompile=FXNB;return m};
const FXT={};const fxT=k=>FXT[k]||(FXT[k]=({
 // мягкое сияние
 glow:()=>fxTex(64,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.16,'rgba(255,255,255,.72)');g.addColorStop(.45,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w)}),
 // кольцо ударной волны: резкий внешний край и лучи внутрь
 ring:()=>fxTex(128,(x,w)=>{const c=w/2,im=x.createImageData(w,w);for(let j=0;j<w;j++)for(let i=0;i<w;i++){const dx=i+.5-c,dy=j+.5-c,r=Math.hypot(dx,dy)/c,a=Math.atan2(dy,dx),n=.6+.4*Math.abs(Math.sin(a*11+Math.sin(a*5)*2)),v=r>1?0:r>.9?1-(r-.9)*4:r>.42?Math.pow((r-.42)/.48,2.2)*n:0,k=(j*w+i)*4;im.data[k]=im.data[k+1]=im.data[k+2]=255;im.data[k+3]=v*255}x.putImageData(im,0,0)}),
 // трещины в земле: тёмные и светящиеся по одним и тем же линиям
 crack:()=>fxTex(160,(x,w)=>crackDraw(x,w,'#0e0906',1.25),1),crackHot:()=>fxTex(160,(x,w)=>crackDraw(x,w,'#ffffff',.6),1),
 scorch:()=>fxTex(64,(x,w)=>{let q=77;const r=()=>(q=(q*16807)%2147483647)/2147483647,c=w/2;for(let j=0;j<w;j+=2)for(let i=0;i<w;i+=2){const d=Math.hypot(i+1-c,j+1-c)/c,a=Math.max(0,1-d*(.9+r()*.45));if(a>0){x.fillStyle=`rgba(14,8,6,${Math.min(.85,a*1.3)})`;x.fillRect(i,j,2,2)}}},1)
}[k])());
function crackDraw(x,w,col,k){let q=52711;const r=()=>(q=(q*16807)%2147483647)/2147483647,c=w/2;x.strokeStyle=x.fillStyle=col;x.lineCap='butt';x.lineJoin='miter';
 // трещина: прямые куски с резкими изломами, к концу тоньше
 const ln=(X,Y,a0,L,wd,dep)=>{let px=X,py=Y,a=a0;const n=Math.max(2,Math.round(L/11));for(let i=0;i<n;i++){a=a0+(i%2?1:-1)*(.12+r()*.34);const st=L/n,nx=px+Math.cos(a)*st,ny=py+Math.sin(a)*st,w0=wd*(1-i/n)*k,w1=wd*(1-(i+1)/n)*k,ex=-Math.sin(a),ey=Math.cos(a);x.beginPath();x.moveTo(px+ex*w0,py+ey*w0);x.lineTo(nx+ex*w1,ny+ey*w1);x.lineTo(nx-ex*w1,ny-ey*w1);x.lineTo(px-ex*w0,py-ey*w0);x.fill();x.lineWidth=.8*k+.2;x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();px=nx;py=ny;if(dep<1&&i&&i<n-1&&r()<.75)ln(px,py,a0+(r()<.5?1:-1)*(.55+r()*.4),L*(1-i/n)*.5,wd*.45,dep+1)}};
 for(let i=0;i<9;i++)ln(c,c,i/9*PI*2+(r()-.5)*.35,w*(i%2?.48:.33)*(.85+r()*.15),3.6,0);x.beginPath();for(let i=0;i<9;i++){const a=i/9*PI*2,R=(5+r()*4)*(k<1?.7:1);x[i?'lineTo':'moveTo'](c+Math.cos(a)*R,c+Math.sin(a)*R)}x.fill()}
// вспышка удара: плоская звезда из неровных лучей, к краям гаснет
const starGeo=()=>{const pos=[],col=[],L=[1,.42,.74,.36,.9,.5,.62,.4,.8],n=L.length;for(let i=0;i<n;i++){const a=i/n*PI*2,b=.11,c=[Math.cos(a),Math.sin(a)],e=[-c[1],c[0]],l=L[i]*.5;pos.push(0,0,0,c[0]*.13+e[0]*b*.5,c[1]*.13+e[1]*b*.5,0,c[0]*l,c[1]*l,0,0,0,0,c[0]*l,c[1]*l,0,c[0]*.13-e[0]*b*.5,c[1]*.13-e[1]*b*.5,0);for(const v of[1,.8,.12,1,.12,.8])col.push(v,v,v)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return g};
const PB=[];let PBS=null;
function pbOf(k){if(PB[k])return PB[k];const geo=k<2?PGEO:k===2?new THREE.PlaneGeometry(1,1):starGeo(),mat=k===0?new THREE.MeshBasicMaterial({color:0xffffff}):k===1?fxAdd():k===2?fxAdd({map:fxT('glow')}):fxAdd({vertexColors:true}),cap=[760,420,260,60][k],im=new THREE.InstancedMesh(geo,mat,cap);
 im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.instanceColor.setUsage(THREE.DynamicDrawUsage);im.count=0;im.visible=false;im.frustumCulled=false;im.renderOrder=k?5:0;Object.assign(im.userData,{dyn:1,keep:1,_cr:1e9});im.cap=cap;return PB[k]=im}
// частицы живут в той сцене, где их выпустили последними
function pbTo(par){let r=par;while(r.parent)r=r.parent;if(PBS===r)return;for(let i=parts.length;i--;)PFREE.push(parts[i]);parts=[];PBS=r;for(let k=0;k<4;k++){const im=pbOf(k);im.count=0;im.visible=false;r.add(im)}}
const pbAdd=(k,p,c,l)=>{const q=PFREE.pop()||{};q.k=k;q.x=p.x;q.y=p.y;q.z=p.z;q.r=(c>>16&255)/255;q.g=(c>>8&255)/255;q.b=(c&255)/255;q.l=q.L=l;q.vx=q.vy=q.vz=0;q.gr=0;q.a=rnd(0,6.28);q.s2=null;q.oA=null;q.fl=0;parts.push(q);return q};
// частицы кружат вокруг A: радиус от r0 к r1, высота от y0 к y1, w оборот в секунду (радианы). k: 0 кубики, 1 искры, 2 огоньки; fl плоские листья
function orbit(par,A,c,n,o){pbTo(par);const cap=pcap(),cs=Array.isArray(c)?c:[c];if(n>2)n=Math.max(3,Math.round(n*PMUL()));for(let i=0;i<n&&parts.length<cap;i++){const q=pbAdd(o.k||0,A.pos,cs[i%cs.length],(o.life||.7)*(n>1?rnd(.75,1):1)),j=n>1?1:0;q.oA=A;q.fl=o.fl||0;q.a0=(o.ph||0)+(i+j*rnd(-.35,.35))/n*(o.arc||PI*2);q.r0=o.r0*(1+j*rnd(-.12,.12));q.r1=o.r1*(1+j*rnd(-.2,.1));q.ow=o.w*(1+j*rnd(-.12,.12));q.y0=o.y0+j*rnd(-.05,.12);q.y1=o.y1*(1+j*rnd(-.3,.1));q.s=o.k===1?(o.s||.055):(o.s||.14)*rnd(.7,1.2);q.s2=o.k===1?(o.len||.045):o.k===2?q.s*.35:null;q.x+=Math.sin(q.a0)*q.r0;q.z+=Math.cos(q.a0)*q.r0;q.y=(A.gh||0)+(A.y||0)+q.y0}}
function burst(par,p,c,n,sp,up,sz,life,gr){pbTo(par);const cap=pcap();if(parts.length>=cap)return;n=Math.max(1,Math.round(n*PMUL()));for(let i=0;i<n&&parts.length<cap;i++){const q=pbAdd(0,p,c,life*rnd(.6,1)),a=rnd(0,PI*2),v=rnd(.3,1)*sp;q.L=life;q.vx=Math.cos(a)*v;q.vy=rnd(.4,1)*up;q.vz=Math.sin(a)*v;q.s=sz*rnd(.6,1.2);q.gr=gr==null?9:gr}}
// искры летят по направлению d с разбросом cone, вытягиваются по скорости и гаснут
function sparks(par,p,c,n,o){pbTo(par);o=o||{};const cap=pcap(),d=o.d,cn=o.cone==null?.7:o.cone,cs=Array.isArray(c)?c:[c];n=Math.max(1,Math.round(n*PMUL()));for(let i=0;i<n&&parts.length<cap;i++){const q=pbAdd(1,p,cs[i%cs.length],(o.life||.3)*rnd(.55,1)),v=(o.sp||8)*rnd(.45,1);let x,y,z;if(d){x=d.x+rnd(-cn,cn);y=(d.y||0)+rnd(-cn*.5,cn);z=d.z+rnd(-cn,cn)}else{const a=rnd(0,PI*2);x=Math.cos(a);z=Math.sin(a);y=rnd(-.15,.8)}
  const l=Math.hypot(x,y,z)||1;q.vx=x/l*v;q.vy=y/l*v+(o.up||0);q.vz=z/l*v;q.gr=o.gr==null?14:o.gr;q.s=(o.w||.05)*rnd(.7,1.2);q.s2=o.len||.045;q.x+=q.vx*.012;q.y+=q.vy*.012;q.z+=q.vz*.012}}
// огонёк: мягкое пятно света, растёт от s0 до s1 и гаснет
let PFO=0;function puff(par,p,c,s0,s1,life,vy){pbTo(par);if(parts.length>=pcap()||GFXT==='low'&&s1>1.2&&(PFO^=1))return null;const q=pbAdd(2,p,c,life);q.s=s0;q.s2=s1;q.vy=vy||0;return q}
function star(par,p,c,s,life){pbTo(par);const q=pbAdd(3,p,c,life||.14);q.s=s;return q}
const _pbn=[0,0,0,0];
function updParts(dt){if(!PBS)return;const cam=cur&&cur.cam,E=cam?cam.matrixWorld.elements:null;_pbn[0]=_pbn[1]=_pbn[2]=_pbn[3]=0;
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt;if(q.l<=0){PFREE.push(q);const li=parts.length-1;parts[i]=parts[li];parts.pop();continue}
  if(q.oA){const e=1-q.l/q.L,A=q.oA,r=q.r0+(q.r1-q.r0)*e,a=q.a0+q.ow*(q.L-q.l),x=A.pos.x+Math.sin(a)*r,z=A.pos.z+Math.cos(a)*r,y=(A.gh||0)+(A.y||0)+q.y0+(q.y1-q.y0)*e;if(dt>1e-4){q.vx=(x-q.x)/dt;q.vy=(y-q.y)/dt;q.vz=(z-q.z)/dt}q.x=x;q.y=y;q.z=z}
  else{q.vy-=q.gr*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.gr>0&&q.y<.04){q.y=.04;q.vy*=-.3;q.vx*=.7;q.vz*=.7}}
  const im=PB[q.k],j=_pbn[q.k];if(j>=im.cap)continue;_pbn[q.k]++;const M=im.instanceMatrix.array,C=im.instanceColor.array,o=j*16,k=q.l/q.L;let f=1;
  if(q.k===0){const s=Math.max(.001,q.s*k),a=q.a+(1-k)*5*q.L,b=a*.8,ca=Math.cos(a)*s,sa=Math.sin(a)*s,cb=Math.cos(b),sb=Math.sin(b);M[o]=cb*s;M[o+1]=sa*sb;M[o+2]=-ca*sb;M[o+4]=0;M[o+5]=ca;M[o+6]=sa;M[o+8]=sb*s;M[o+9]=-sa*cb;M[o+10]=ca*cb;if(q.fl){M[o+5]*=.2;M[o+6]*=.2;M[o]*=1.4;M[o+1]*=1.4;M[o+2]*=1.4}}
  else if(q.k===1){const v=Math.hypot(q.vx,q.vy,q.vz)||1,zx=q.vx/v,zy=q.vy/v,zz=q.vz/v,h=Math.hypot(zx,zz)||1e-3,w=q.s*(.35+.65*k),L=Math.max(w,v*q.s2*(.4+.6*k)),xx=zz/h,xz=-zx/h;const d=Math.max(0,1-dt*3.2);q.vx*=d;q.vy*=d;q.vz*=d;f=Math.min(1,k*1.8);M[o]=xx*w;M[o+1]=0;M[o+2]=xz*w;M[o+4]=zy*xz*w;M[o+5]=(zz*xx-zx*xz)*w;M[o+6]=-zy*xx*w;M[o+8]=zx*L;M[o+9]=zy*L;M[o+10]=zz*L}
  else if(E){let s;if(q.k===2){const e=1-k;s=q.s+(q.s2-q.s)*(1-(1-e)*(1-e));f=k*k*(3-2*k)}else{const e=1-k;s=q.s*(e<.3?.45+e/.3*.55:1-(e-.3)*.35);f=Math.min(1,k*1.7)}const c=Math.cos(q.a)*s,n=Math.sin(q.a)*s;for(let t=0;t<3;t++){M[o+t]=E[t]*c+E[4+t]*n;M[o+4+t]=E[4+t]*c-E[t]*n;M[o+8+t]=E[8+t]}}
  M[o+3]=M[o+7]=M[o+11]=0;M[o+15]=1;M[o+12]=q.x;M[o+13]=q.y;M[o+14]=q.z;C[j*3]=q.r*f;C[j*3+1]=q.g*f;C[j*3+2]=q.b*f}
 for(let k=0;k<4;k++){const im=PB[k],n=_pbn[k];im.visible=n>0;if(n||im.count){im.count=n;for(const a of[im.instanceMatrix,im.instanceColor]){a.updateRange.count=n*a.itemSize;a.needsUpdate=true}}}}
function clearParts(){for(const q of parts)PFREE.push(q);parts=[];for(const im of PB)if(im){im.count=0;im.visible=false}}

// ===== След клинка =====
// Лента идёт по настоящему пути лезвия: кромка в цвет оружия, ближе к острию белая сердцевина
function trNew(){const N=72,g=new THREE.BufferGeometry(),ix=[];for(let i=0;i<N-1;i++){const a=i*3;for(let j=0;j<2;j++)ix.push(a+j,a+j+1,a+j+3,a+j+1,a+j+4,a+j+3)}for(const k of['position','color'])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(N*9),3).setUsage(THREE.DynamicDrawUsage));g.setIndex(ix);g.setDrawRange(0,0);const m=new THREE.Mesh(g,fxAdd({vertexColors:true}));m.frustumCulled=false;m.renderOrder=4;m.visible=false;Object.assign(m.userData,{_cr:1e9,keep:1,ol:1});return{m,S:[],N}}
const _tv=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Color()];
// концы лезвия у предмета в руке, в его собственных координатах
function blade(o,staff){const u=o.userData;if(u._bl)return u._bl;let y0=1e9,y1=-1e9;o.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.attributes.position){m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;y0=Math.min(y0,b.min.y+m.position.y);y1=Math.max(y1,b.max.y+m.position.y)}});if(y1<y0)y0=y1=0;const L=y1-y0;return u._bl=[y1-L*(staff?.2:.58),y1]}
function trail(u,h,i,o,on,col,wide,dt,staff){const T=u.tr||(u.tr=[]);let t=T[i];if(!t){if(!on)return;t=T[i]=trNew()}const S=t.S,LF=.17;for(const q of S)q.t+=dt;while(S.length&&S[0].t>LF)S.shift();
 if(on&&o&&h.parent){o.updateWorldMatrix(true,false);const b=blade(o,staff),p=_tv[0].set(0,b[0],0).applyMatrix4(o.matrixWorld),q=_tv[1].set(0,b[1]+(b[1]-b[0])*(wide||0),0).applyMatrix4(o.matrixWorld),l=S[S.length-1];if(!l||Math.hypot(l.e[3]-q.x,l.e[4]-q.y,l.e[5]-q.z)>.015)S.push({t:0,e:[p.x,p.y,p.z,q.x,q.y,q.z]});if(S.length>20)S.shift();if(t.m.parent!==h.parent)h.parent.add(t.m)}
 const m=t.m,g=m.geometry;if(S.length<2){m.visible=false;if(!S.length&&!on&&m.parent)m.parent.remove(m);return}
 const A=g.attributes.position.array,C=g.attributes.color.array,c=_tv[2].setHex(col);let n=0;const put=(e,k)=>{if(n>=t.N)return;const o9=n*9;for(let j=0;j<3;j++){A[o9+j]=e[j];A[o9+3+j]=e[j]+(e[3+j]-e[j])*.74;A[o9+6+j]=e[3+j]}const v=k*k;C[o9]=c.r*v*.1;C[o9+1]=c.g*v*.1;C[o9+2]=c.b*v*.1;for(let j=0,a=[c.r,c.g,c.b];j<3;j++){C[o9+3+j]=(a[j]*.45+.42)*v;C[o9+6+j]=a[j]*v}n++};
 const e=new Array(6);for(let i=0;i<S.length-1;i++){const a=S[Math.max(0,i-1)].e,b=S[i].e,d=S[i+1].e,f=S[Math.min(S.length-1,i+2)].e,L=Math.hypot(d[3]-b[3],d[4]-b[4],d[5]-b[5]),z=Math.max(1,Math.min(6,Math.ceil(L/.16)));for(let s=0;s<z;s++){const x=s/z,x2=x*x,x3=x2*x;for(let j=0;j<6;j++)e[j]=.5*(2*b[j]+(d[j]-a[j])*x+(2*a[j]-5*b[j]+4*d[j]-f[j])*x2+(3*b[j]-a[j]-3*d[j]+f[j])*x3);put(e,Math.max(0,1-lerp(S[i].t,S[i+1].t,x)/LF))}}
 put(S[S.length-1].e,1-S[S.length-1].t/LF);g.setDrawRange(0,(n-1)*12);g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;m.visible=true}

// ===== Взмах: дуга энергии, по ней видно, докуда достаёт удар =====
let SWG=null;const SWF=[];
const SWV='uniform vec4 uS;uniform float uF;varying vec2 vQ;void main(){float a=mix(uS.z,uS.w,position.x);float t=uS.y*mix(pow(max(sin(position.x*3.14159),0.),.6),1.,uF);float r=uS.x-t*(1.-position.y);vQ=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(sin(a)*r,0.,cos(a)*r,1.);}',
 SWP='uniform vec3 uC,uK;uniform float uT,uN,uA,uV,uOc;varying vec2 vQ;void main(){vec2 c=vec2(floor(vQ.x*uN),floor(vQ.y*8.)),q=vec2((c.x+.5)/uN,(c.y+.5)/8.);float d=uT-q.x;if(d<0.)discard;float t=uV<0.?1.-clamp(d/.92,0.,1.):uV,n=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.545);float a=t*t*(.1+.9*q.y*q.y)*(.55+.45*n)*uA;if(a<.012)discard;vec3 g=mix(uC,uK,smoothstep(.5,1.,q.y)*t)*a;gl_FragColor=vec4(g,uOc*max(g.r,max(g.g,g.b)));}';
function swNew(){if(!SWG){const N=48,p=[],ix=[];for(let i=0;i<=N;i++){p.push(i/N,0,0,i/N,1,0);if(i<N){const b=i*2;ix.push(b,b+1,b+2,b+1,b+3,b+2)}}SWG=new THREE.BufferGeometry();SWG.setAttribute('position',new THREE.Float32BufferAttribute(p,3));SWG.setIndex(ix)}
 const m=new THREE.Mesh(SWG,new THREE.ShaderMaterial({uniforms:{uS:{value:new THREE.Vector4()},uF:{value:0},uC:{value:new THREE.Color()},uK:{value:new THREE.Color()},uT:{value:0},uN:{value:20},uA:{value:1},uV:{value:-1},uOc:FXOC},vertexShader:SWV,fragmentShader:SWP,transparent:true,premultipliedAlpha:true,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=4;Object.assign(m.userData,{_cr:1e9,keep:1,dyn:1});m.visible=false;return m}
// наконечник выпада: длинный клин света
let LNG=null;function lanceGeo(){if(LNG)return LNG;const p=[],c=[],T=(a,b,d,x,y,z)=>{p.push(...a,...b,...d);c.push(x,x,x,y,y,y,z,z,z)};for(const[x,y]of[[1,0],[0,1]])for(const s of[-1,1])T([0,0,0],[x*s,y*s,.7],[0,0,1],0,.34,1),T([0,0,0],[x*s*.35,y*s*.35,.78],[0,0,1],.05,1,1);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return LNG=g}

// ===== Круги рун =====
// Рисунок у каждого класса свой, всё кольцо помещается на две картинки вместо сотни мелких сеток
const RNC={};function runeTex(cls){if(RNC[cls])return RNC[cls];const W=160,c=W/2,Q={warrior:[3,1,0],paladin:[8,3,1],mage:[9,4,2],priest:[12,5,1],hunter:[10,3,3],rogue:[4,1,0],druid:[7,3,3],bard:[5,1,4]}[cls]||[9,4,2];
 const st=(x,w)=>{x.strokeStyle=x.fillStyle='#fff';x.lineWidth=w},cir=(x,r,w)=>{st(x,w);x.beginPath();x.arc(c,c,r,0,7);x.stroke()};
 const o=fxTex(W,x=>{cir(x,c-3,4);cir(x,c-9,1.5);let q=cls.length*911+cls.charCodeAt(0)*37;const r=()=>(q=(q*16807)%2147483647)/2147483647,n=16;for(let k=0;k<n;k++){x.save();x.translate(c,c);x.rotate(k/n*PI*2);x.translate(0,-(c-19));st(x,2);
   // руна: ломаная из трёх-четырёх черт
   x.beginPath();let px=-3+r()*6,py=-6;x.moveTo(px,py);for(let i=1;i<4;i++){px=(r()<.5?-1:1)*(1+r()*4);py=-6+i*4;x.lineTo(px,py)}x.stroke();if(r()<.5){x.beginPath();x.moveTo(-4,r()*6-3);x.lineTo(4,r()*6-3);x.stroke()}x.restore()}cir(x,c-29,2.5)});
 const i=fxTex(W,x=>{const R0=c-34,[n,s,k]=Q;st(x,2.6);x.beginPath();for(let a=0;a<=n;a++){const t=a*s/n*PI*2-PI/2;x[a?'lineTo':'moveTo'](c+Math.cos(t)*R0,c+Math.sin(t)*R0)}x.stroke();if(n%s===0&&s>1)for(let g=1;g<s;g++){x.beginPath();for(let a=0;a<=n/s;a++){const t=(a*s+g)/n*PI*2-PI/2;x[a?'lineTo':'moveTo'](c+Math.cos(t)*R0,c+Math.sin(t)*R0)}x.stroke()}
  if(k===0){for(let a=0;a<n;a++){const t=(a+.5)/n*PI*2-PI/2;x.beginPath();x.moveTo(c+Math.cos(t-.35)*R0*.95,c+Math.sin(t-.35)*R0*.95);x.lineTo(c+Math.cos(t)*R0*.5,c+Math.sin(t)*R0*.5);x.lineTo(c+Math.cos(t+.35)*R0*.95,c+Math.sin(t+.35)*R0*.95);x.stroke()}}
  if(k===1)for(let a=0;a<24;a++){const t=a/24*PI*2,l=a%2?.62:.8;x.lineWidth=a%2?1.5:2.6;x.beginPath();x.moveTo(c+Math.cos(t)*R0*.42,c+Math.sin(t)*R0*.42);x.lineTo(c+Math.cos(t)*R0*l,c+Math.sin(t)*R0*l);x.stroke()}
  if(k===2)for(let a=0;a<6;a++){const t=a/6*PI*2;x.beginPath();x.arc(c+Math.cos(t)*R0*.72,c+Math.sin(t)*R0*.72,4,0,7);x.stroke()}
  if(k===3)for(let a=0;a<n;a++){const t=(a+.5)/n*PI*2-PI/2;x.save();x.translate(c+Math.cos(t)*R0*.62,c+Math.sin(t)*R0*.62);x.rotate(t+PI/2);x.beginPath();x.moveTo(0,-9);x.quadraticCurveTo(7,-1,0,9);x.quadraticCurveTo(-7,-1,0,-9);x.moveTo(0,-9);x.lineTo(0,9);x.stroke();x.restore()}
  if(k===4)for(let a=0;a<3;a++){x.lineWidth=2;x.beginPath();for(let t=0;t<=60;t++){const f=t/60*PI*2,r=R0*(.45+a*.14)+Math.sin(f*6+a)*4;x[t?'lineTo':'moveTo'](c+Math.cos(f)*r,c+Math.sin(f)*r)}x.stroke()}
  cir(x,R0*.3,2.5);x.beginPath();x.arc(c,c,R0*.1,0,7);x.fill()});
 return RNC[cls]=[o,i]}
const QG=new THREE.PlaneGeometry(2,2);QG.rotateX(-PI/2);
// плоская картинка на земле
const flat=(tex,col,add)=>{const m=new THREE.Mesh(QG,add===0?new THREE.MeshBasicMaterial({map:tex,color:col,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}):fxAdd({map:tex,color:col}));m.userData.keep=1;m.renderOrder=add===0?1:3;return m};
// кубики ровным кольцом наружу: пыль от удара по земле, брызги волны
function ringBurst(par,p,c,n,r0,sp,up,sz,life,gr){pbTo(par);const cap=pcap(),cs=Array.isArray(c)?c:[c];n=Math.max(4,Math.round(n*PMUL()));for(let i=0;i<n&&parts.length<cap;i++){const a=(i+rnd(-.3,.3))/n*PI*2,s=Math.sin(a),z=Math.cos(a),q=pbAdd(0,p,cs[i%cs.length],life*rnd(.65,1)),v=sp*rnd(.7,1.1);q.L=life;q.x+=s*r0;q.z+=z*r0;q.vx=s*v;q.vz=z*v;q.vy=up*rnd(.3,1);q.s=sz*rnd(.6,1.25);q.gr=gr==null?9:gr}}
