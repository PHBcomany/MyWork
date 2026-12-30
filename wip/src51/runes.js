// ===== Круги заклинаний на полу: руны из кубиков-пикселей. Знаки ломаные, перекрестий в них нет =====
// строки сверху вниз, x: клетка светится
const RNGL=['x..x xx.x x.xx x..x x..x ...x','xxx. x..x x..x xxx. x... x...','x... xx.. x.x. x..x x... x...','...x ..x. .x.. ..x. .x.. x...','xxxx ...x ..x. .x.. x... xxxx','x..x x..x .xx. .x.. .x.. .x..','xx.. x.x. x..x x.x. xx.. x...','.xx. x..x ...x ..x. .... ..x.','x..x x.x. xx.. x... x... x...','.x.. x.x. x..x x..x x..x x..x'].map(s=>s.split(' ').map(r=>[...r].map(c=>c==='x'?1:0)));
const RUNQ={};
// k: recall большой круг свитка, seal печать рока. Радиус круга 1, дальше его растягивает масштаб
function runeGeo(k){if(RUNQ[k])return RUNQ[k];const P=[],I=[],q=(a,b,c,d)=>{const n=P.length/3;for(const p of[a,b,c,d])P.push(p[0],0,p[1]);I.push(n,n+1,n+2,n,n+2,n+3)},at=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r],
  // дуга от a до b шириной от r0 до r1
  arc=(a,b,r0,r1,n)=>{for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n;q(at(u,r0),at(u,r1),at(v,r1),at(v,r0))}},
  // знак g стоит лицом к середине круга: середина знака на радиусе r, клетка c
  glyph=(g,a,r,c)=>{const s=Math.sin(a),o=Math.cos(a),pt=(x,y)=>[s*(r+y)+o*x,o*(r+y)-s*x];g.forEach((row,j)=>row.forEach((v,i)=>{if(!v)return;const x=(i-2)*c,y=(2-j)*c,e=-c*.01;q(pt(x+e,y+e),pt(x+e,y+c-e),pt(x+c-e,y+c-e),pt(x+c-e,y+e))}))},T=PI*2;
 if(k==='seal'){for(let i=0;i<9;i++){const a=i/9*T;arc(a+.05,a+T/9-.05,.94,1,3);glyph(RNGL[(i*3+1)%RNGL.length],a+T/18,.795,.043)}arc(0,T,.6,.635,36);for(let i=0;i<7;i++){const a=i/7*T,b=a+T/7,m=(a+b)/2;q(at(a,.6),at(a,.55),at(b,.55),at(b,.6));q(at(m-.09,.5),at(m,.3),at(m,.3),at(m+.09,.5))}}
 else{for(let i=0;i<18;i++){const a=i/18*T;arc(a+.025,a+T/18-.025,.98,1,3);glyph(RNGL[(i*7+2)%RNGL.length],a+T/36,.9,.0245)}arc(0,T,.795,.81,60);for(let i=0;i<9;i++){const a=i/9*T,b=a+T/9;q(at(a,.79),at(a,.768),at(b,.768),at(b,.79))}for(let i=0;i<9;i++)glyph(RNGL[(i*4)%RNGL.length],i/9*T,.65,.019)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);return RUNQ[k]=g}
function runeMesh(k,col,op){const m=new THREE.Mesh(runeGeo(k),fxAdd({color:col}));m.material.opacity=op==null?1:op;m.userData.keep=1;m.renderOrder=2;return m}
// столб света: внизу яркий, кверху тает. Радиус 1, высота 5
let RCPG=null;function shaft(col,op){if(!RCPG){const g=new THREE.CylinderGeometry(1,1,5,20,1,true);g.translate(0,2.5,0);const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)c[i*3]=c[i*3+1]=c[i*3+2]=p.getY(i)>2?0:1;g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));RCPG=g}
 const m=new THREE.Mesh(RCPG,fxAdd({color:col,vertexColors:true}));m.material.opacity=op==null?1:op;m.userData.keep=1;m.renderOrder=3;return m}
// свиток в руках: развёрнутый лист, два валика, строки светятся. Начало координат в середине листа, лист смотрит на героя
let SCRG=null;function scrollProp(){if(!SCRG){const v=VB(),g=VB();for(let x=-6;x<6;x++)for(let y=-4;y<4;y++){const c=x===-6||x===5?0xd2bb84:HN(x,y,3)>.82?0xe2cf9e:0xf0e2ba;v.s(x,y,0,c)}for(const X of[-8,6]){BX(v,X,-5,-1,2,10,3,(x,y)=>y<-4||y>3?0xc98e2e:0xdcc48e);BX(v,X,-6,0,2,1,1,0x6a4020);BX(v,X,5,0,2,1,1,0x6a4020)}
  for(const[y,L]of[[2,[-4,-3,-2,0,1,3]],[0,[-4,-2,-1,1,2,3]],[-2,[-4,-3,-1,0,2]]])for(const x of L){g.s(x,y,-1,0xb48aff);g.s(-x-1,y,1,0xb48aff)}SCRG=[vgeo(v,1/22),vgeo(g,1/22)]}
 const o=new THREE.Group(),a=new THREE.Mesh(SCRG[0],VMS),b=new THREE.Mesh(SCRG[1],MGL);a.userData.keep=b.userData.keep=1;a.castShadow=true;o.add(a,b);o.userData.gl=b;return o}
