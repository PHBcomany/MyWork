// ===== Новый год в столице: ёлка, гирлянды, снегопад =====
const NYC=[0xff5f4c,0xffcf52,0x5cbcff,0x86e676,0xff94d0],NYW=0x6a4a22;let NYL=[];
// ярусы ёлки: низ, высота, размах, число веток. Мерка: кубик NYS метра
const NYS=.118,NYT=[[8,14,24,13],[16,13,20,11],[24,12,16,10],[31,11,12,8],[38,11,8,7]],nyE=(q,y,a)=>(q[2]*Math.pow(Math.max(0,1-y/q[1]),.86)+.8)*(1+.13*Math.cos(a*q[3]+q[0]));
function nyFir(){const v=VB(),G=[0x1c4a34,0x27603f,0x33774f,0x43905f],W=[0xb9cadb,0xc6d5e3,0xaebfd2];
 for(let x=-3;x<3;x++)for(let z=-3;z<3;z++)if(Math.hypot(x+.5,z+.5)<3.3)for(let y=0;y<9;y++)v.s(x,y,z,HN(x,0,z)<.35?0x4a3222:0x5e412b);
 for(const q of NYT){const[y0,H,R,n]=q;for(let y=0;y<H;y++){const m=Math.ceil((R*Math.pow(1-y/H,.86)+.8)*1.13)+1;for(let x=-m;x<m;x++)for(let z=-m;z<m;z++){const X=x+.5,Z=z+.5,d=Math.hypot(X,Z),a=Math.atan2(Z,X),e=nyE(q,y,a);if(d>e)continue;const c=Math.cos(a*n+y0),up=d>nyE(q,y+1,a),dr=y<2&&c>.45&&d>e-2.6?1:0,N=HN(x>>1,y0+(y>>1),z>>1);
  // снег лежит на лапах сверху, между ними и по самому краю видна зелень
  const sn=up&&y>0&&y<H-2&&c+N*.5>.86;v.s(x,y0+y-dr,z,sn?W[HN(x>>1,y,z>>1)*3|0]:y<1?G[0]:up&&c>0?(N<.34?G[3]:G[2]):N<.3?G[2]:G[1]);if(sn&&c>.8&&y<H-4&&d<e-.8)v.s(x,y0+y-dr+1,z,W[HN(z,y,x)*2|0])}}}
 return v}
// камера в столице всегда смотрит на север и вниз: северные и нижние грани не видны никогда, их можно не рисовать
function nyCut(g){const N=g.attributes.normal.array,I=g.index.array,o=[];for(let i=0;i<I.length;i+=6){const v=I[i]*3;if(N[v+2]<-.5||N[v+1]<-.5)continue;for(let k=0;k<6;k++)o.push(I[i+k])}g.setIndex(new THREE.BufferAttribute(new(g.attributes.position.count>65535?Uint32Array:Uint16Array)(o),1));return g}
// шар: три бруса дают круглый бок, сверху золотой колпачок. Белым нарисован сам шар, цвет у каждого свой
function nyBall(){const P=[],N=[],C=[],I=[],bx=(x,y,z,w,h,d,c)=>{for(const[nx,ny,nz,vs]of FACES){const b=P.length/3,k=(ny>0?1.12:ny<0?.62:nz>0?1:nx>0?.94:.84)*c;for(const[i,j,l]of vs){P.push(x+(i-.5)*w,y+(j-.5)*h,z+(l-.5)*d);N.push(nx,ny,nz);C.push(k,k,k)}I.push(b,b+1,b+2,b,b+2,b+3)}};
 bx(0,0,0,1,.66,.66,.86);bx(0,0,0,.66,1,.66,.9);bx(0,0,0,.66,.66,1,1);bx(-.16,.17,.5,.2,.2,.03,1.9);bx(0,.56,0,.26,.16,.26,1.5);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g}
// огоньки мигают в самой видеокарте: у каждого свой сдвиг, на всю столицу один вызов
const NYU={value:0};
function nyBulbs(L){const n=L.length,g=new THREE.BoxGeometry(1,1.25,1),m=new THREE.MeshBasicMaterial({color:0xffffff}),im=new THREE.InstancedMesh(g,m,n),M=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new V3(),s=new V3(),c=new THREE.Color(),T=new Float32Array(n);
 m.onBeforeCompile=h=>{h.uniforms.nyT=NYU;h.vertexShader='attribute float tw;uniform float nyT;\n'+h.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nfloat nq=sin(nyT*1.7+tw*6.2832);vColor=mix(vColor*.42,min(vColor*1.12+.1,vec3(1.)),smoothstep(-.55,.3,nq));')};
 L.forEach((e,i)=>{const w=e[4]||.13;im.setMatrixAt(i,M.compose(v.set(e[0],e[1],e[2]),q,s.set(w,w,w)));im.setColorAt(i,c.setHex(NYC[e[3]%NYC.length]));T[i]=(e[3]%NYC.length)*.2+(i%7)*.031});
 g.setAttribute('tw',new THREE.InstancedBufferAttribute(T,1));im.frustumCulled=false;im.userData.dyn=1;return im}
// звезда на макушке: пять лучей с гранями
function nyStar(){const v=VB(),R=8.6,r=3.7,s=2*PI/5,bx=r*Math.cos(s/2),by=r*Math.sin(s/2),L=Math.hypot(bx-R,by);
 for(let x=-9;x<9;x++)for(let y=-9;y<10;y++){const X=x+.5,Y=y+.5,d=Math.hypot(X,Y),a=Math.atan2(X,Y),t=((a+s*5.5)%s)-s/2,q=((bx-R)*d*Math.sin(Math.abs(t))-by*(d*Math.cos(t)-R))/L;if(q<0)continue;const c=t<0?(Y>0?0xffe48a:0xf6c44a):(Y>0?0xe8a62e:0xc98420);for(let z=0;z<=Math.min(2,q/1.5|0);z++){v.s(x,y,z,z===2?hMix(c,0xfff6d0,.35):c);v.s(x,y,-z,c)}}return v}
// подарок: коробка, крышка, лента одной полосой и бант
function nyGift(b,x,y,z,w,h,d,c,t){b(x,y+h/2,z,w,h,d,c,4,31);b(x,y+h+.04,z,w+.07,.12,d+.07,sd(c,1.14),4);b(x,y+h/2,z,w*.2,h+.01,d+.03,t,4,31);b(x,y+h+.05,z,w*.2,.13,d+.1,t,4,31);for(const e of[-1,1])b(x+e*w*.17,y+h+.16,z,w*.2,.11,w*.16,sd(t,e<0?1:.86),4,31);b(x,y+h+.15,z,w*.12,.1,w*.12,sd(t,1.1),4,31)}
// салют: каждая искра это точка, у которой записаны начало, скорость и миг рождения. Полёт, хвосты и угасание считает видеокарта
let NYDIM=0;const NYF={v:0,c:new THREE.Color(1,1,1)};
function nyFire(n){const g=new THREE.BufferGeometry();for(const[k,w]of[['position',3],['vel',3],['col',3],['dat',4]]){const a=new THREE.BufferAttribute(new Float32Array(n*w),w);a.setUsage(THREE.DynamicDrawUsage);if(k==='dat')a.array.fill(-99);g.setAttribute(k,a)}
 const u={t:{value:0},px:{value:600}},p=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,premultipliedAlpha:true,
  vertexShader:'uniform float t,px;attribute vec3 vel,col;attribute vec4 dat;varying vec4 v;varying float c;void main(){float L=abs(dat.y),s=t-dat.x,q=s/L;v=vec4(0.);c=0.;if(s<0.||q>1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}vec3 p=position+vel*(1.-exp(-1.9*s))/1.9;p.y-=dat.w*s*s*.5/(1.+s*.7);float a=1.-smoothstep(.5,1.,q);if(dat.y<0.&&q>.35)a*=step(.42,fract(sin(dot(vel.xy,vec2(12.9,78.2)))*437.+t*8.));if(dat.z<0.)a=(1.-q)*(1.-q);else c=1.;v=vec4(mix(vec3(1.,.97,.9),col,smoothstep(0.,.16,q)),a);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(2.,px*abs(dat.z)*(dat.z<0.?1.:1.-.4*q)/-m.z);}',
  fragmentShader:'varying vec4 v;varying float c;void main(){if(v.a<.01)discard;vec2 d=gl_PointCoord-.5;float r=length(d),h=1.-smoothstep(.05,.5,r),k=c*step(max(abs(d.x),abs(d.y)),.23);vec3 x=v.rgb*h*(c>.5?.6:.75)+mix(v.rgb,vec3(1.),.3)*k;gl_FragColor=vec4(x*v.a,v.a*max(k,h*h*.5));}'}));p.frustumCulled=false;p.visible=false;p.renderOrder=11;p.userData.dyn=p.userData.noc=1;p.userData.u=u;p.userData.n=n;p.userData.i=0;return p}
// снегопад: хлопья кружат вокруг камеры, считает видеокарта
function nySnow(n){const P=new Float32Array(n*3),g=new THREE.BufferGeometry();for(let i=0;i<n*3;i++)P[i]=Math.random();g.setAttribute('position',new THREE.BufferAttribute(P,3));
 const u={t:{value:0},px:{value:600},a:{value:1},o:{value:new V3()},c:{value:new THREE.Color(1,1,1)}},p=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
  vertexShader:'uniform float t,px;uniform vec3 o;varying float v;void main(){vec3 B=vec3(48.,15.,36.),p=position*B;float s=fract(position.x*57.+position.z*31.);p.y-=t*(1.25+s*.9);p.x+=t*.5+sin(t*.9+s*40.)*.4;p.z+=cos(t*.7+s*23.)*.35;p=mod(p-o,B)+o;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*(.05+.06*s)/-q.z,1.5,14.);v=smoothstep(0.,.8,p.y)*smoothstep(2.,5.,-q.z)*(.6+.4*s);}',
  fragmentShader:'uniform float a;uniform vec3 c;varying float v;void main(){gl_FragColor=vec4(c,a*v);}'}));p.frustumCulled=false;p.renderOrder=9;p.userData.dyn=1;p.userData.u=u;return p}
