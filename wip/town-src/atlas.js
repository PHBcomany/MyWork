// ===== Дома столицы: атлас фактур и построитель из брусков =====
// Все фактуры дома лежат в одной картинке, поэтому дом рисуется двумя вызовами: низ и верх.
const HK={stone:0,shingle:1,wood:2,plaster:3,plain:4,brick:5,glass:6,lamp:7};
let HMAT=null;function houseMat(){if(HMAT)return HMAT;const N=64,CELL=128,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},A=mk(512,256),E=mk(512,256),a=A.getContext&&A.getContext('2d'),e=E.getContext&&E.getContext('2d');if(!a||!e)return HMAT=VM();
 let s0=4711;const r=()=>(s0=(s0*16807)%2147483647)/2147483647,g=v=>{v=Math.max(0,Math.min(255,v|0));return`rgb(${v},${v},${v})`};
 a.fillStyle='#fff';a.fillRect(0,0,512,256);e.fillStyle='#000';e.fillRect(0,0,512,256);
 // клетка 64×64 повторяется вокруг себя, чтобы соседние фактуры не подмешивались вдали
 const cell=(k,draw,em)=>{const t=mk(N,N),x=t.getContext('2d');draw(x,(c,X,Y,w,h)=>{x.fillStyle=typeof c==='number'?g(c):c;for(const d of[-N,0,N])x.fillRect(X+d,Y,w,h)});const q=em?e:a,cx=(k%4)*CELL,cy=(k>>2)*CELL;q.save();q.beginPath();q.rect(cx,cy,CELL,CELL);q.clip();for(const i of[-1,0,1])for(const j of[-1,0,1])q.drawImage(t,cx+32+i*N,cy+32+j*N);q.restore()};
 cell(HK.stone,(x,f)=>{f(128,0,0,N,N);[[22,18,24],[27,20,17],[17,26,21],[24,16,24]].forEach((ws,row)=>{let X=[0,11,5,15][row];const Y=row*16;for(const w of ws){const v=186+r()*46;f(v,X+1,Y+1,w-2,14);f(v+20,X+2,Y+1,w-4,2);f(v+8,X+1,Y+2,1,11);f(v-26,X+2,Y+13,w-3,2);f(v-14,X+w-2,Y+3,1,11);for(let i=0;i<5;i++)f(v-16+r()*28,X+3+r()*(w-7)|0,Y+4+r()*8|0,1+r()*2|0,1);X+=w}})});
 cell(HK.shingle,(x,f)=>{f(150,0,0,N,N);for(let row=0;row<4;row++)for(let i=0;i<4;i++){const X=i*16+(row&1)*8,Y=row*16,v=192+r()*46;f(v,X+1,Y,15,15);f(v-58,X+1,Y,15,2);f(v-28,X+1,Y+2,15,2);f(v+14,X+2,Y+12,13,2);f(v-62,X,Y+2,1,14);f(110,X+1,Y+15,15,1);f(120,X+1,Y+13,1,2);f(120,X+15,Y+13,1,2);for(let k=0;k<3;k++)f(v-18,X+3+r()*10|0,Y+5+r()*5|0,1,3)}});
 cell(HK.wood,(x,f)=>{for(let row=0;row<4;row++){const Y=row*16,v=204+r()*30;f(v,0,Y,N,16);for(let k=0;k<6;k++){let X=r()*N|0;const y=Y+1+r()*13|0;for(let q=0;q<3;q++){const w=8+r()*14|0;f(v-10-r()*22,X,y,w,1);X+=w+4+r()*8|0}}const kx=r()*56|0,ky=Y+4+r()*7|0;f(v-46,kx,ky,3,2);f(v-24,kx-1,ky-1,5,1);f(v+16,0,Y,N,1);f(108,0,Y+15,N,1);const jx=[9,41,25,55][row];f(118,jx,Y+1,1,14);f(96,jx-3,Y+4,1,1);f(96,jx-3,Y+11,1,1);f(96,jx+3,Y+4,1,1);f(96,jx+3,Y+11,1,1)}});
 cell(HK.plaster,(x,f)=>{f(236,0,0,N,N);for(let i=0;i<46;i++)f(226+r()*24,r()*N|0,r()*60|0,3+r()*9|0,2+r()*4|0);for(let i=0;i<90;i++)f(r()<.5?222:250,r()*N|0,r()*N|0,1,1);for(let c=0;c<3;c++){let X=r()*N|0,Y=r()*50|0;for(let i=0;i<9;i++){f(206,X,Y,1,1);X+=r()<.5?1:0;Y+=r()<.7?1:0}}});
 cell(HK.plain,(x,f)=>{f(244,0,0,N,N);for(let i=0;i<120;i++)f(234+r()*18,r()*N|0,r()*62|0,2,2)});
 cell(HK.brick,(x,f)=>{f(132,0,0,N,N);for(let row=0;row<8;row++)for(let i=0;i<4;i++){const X=i*16+(row&1)*8,Y=row*8,v=184+r()*56;f(v,X+1,Y+1,15,7);f(v+16,X+1,Y+1,15,1);f(v-26,X+1,Y+7,15,1)}});
 const lead=(f,c)=>{for(let i=0;i<N;i++){for(const o of[0,21,42]){f(c,(i+o)%N,i,2,1);f(c,(N*2-i+o)%N,i,2,1)}}f(c,0,0,N,2);f(c,0,62,N,2);f(c,0,0,2,N);f(c,62,0,2,N);f(c,31,0,3,N)};
 cell(HK.glass,(x,f)=>{f('#3a3040',0,0,N,N);lead(f,'#17131c')});
 cell(HK.glass,(x,f)=>{const q=x.createLinearGradient(0,0,0,N);q.addColorStop(0,'#c98436');q.addColorStop(.45,'#ffc86a');q.addColorStop(1,'#f0a448');x.fillStyle=q;x.fillRect(0,0,N,N);for(let i=0;i<26;i++){x.fillStyle=r()<.5?'rgba(255,236,180,.28)':'rgba(150,80,30,.25)';x.fillRect(r()*N|0,r()*N|0,6+r()*8|0,4+r()*6|0)}lead(f,'#1c1008')},1);
 cell(HK.lamp,(x,f)=>f(255,0,0,N,N));cell(HK.lamp,(x,f)=>{x.fillStyle='#ffc46a';x.fillRect(0,0,N,N)},1);
 const T=c=>{const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=2;return t};
 return HMAT=new THREE.MeshStandardMaterial({vertexColors:true,map:T(A),emissive:0xffffff,emissiveMap:T(E),roughness:.9,metalness:0})}
// Построитель: ob: брусок по трём осям, box: по осям мира, beam: брус между двумя точками, face: одна панель.
function HB(){const P=[],N=[],U=[],C=[],I=[],cl=new THREE.Color(),X=[1,0,0],Y=[0,1,0],Z=[0,0,1],neg=a=>[-a[0],-a[1],-a[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const cuts=(L,o)=>{const r=[0];for(let p=2-o%2;p<L-.001;p+=2)if(p>.001)r.push(p);r.push(L);return r},lit=n=>.9+.1*Math.max(0,n[1])+.05*n[2]*(1-Math.abs(n[1]))-.34*Math.max(0,-n[1]),gnd=y=>y<1.3?.7+.3*Math.max(0,y)/1.3:1;
 const vert=(x,y,z,n,u,v,f)=>{P.push(x,y,z);N.push(n[0],n[1],n[2]);U.push(u,v);C.push(Math.min(1,cl.r*f),Math.min(1,cl.g*f),Math.min(1,cl.b*f))},org=k=>[(k%4)*.25+.0625,(k<4?.5:0)+.125];
 const B={X,Y,Z,get size(){return P.length/3},
 face(a,u,v,lu,lv,n,col,k,o){o=o||{};cl.setHex(col);const sw=k===2&&lv>lu,fit=o.fit||k>5,al=Math.random()*2,ac=k===2?(Math.random()*4|0)*.5+((sw?lu:lv)<.45?.03:0):k===3||k===4?Math.random()*2:(Math.random()*4|0)*.5,ou=fit?0:sw?ac:al,ov=fit?0:sw?al:ac;
  const cu=fit?[0,lu]:cuts(lu,ou),cv=fit?[0,lv]:cuts(lv,ov),l0=lit(n)*(o.k||1),a0=o.a0||1,a1=o.a1||1,[cx,cy]=org(k);
  for(let i=0;i<cu.length-1;i++)for(let q=0;q<cv.length-1;q++){const b=P.length/3,s0=cu[i],s1=cu[i+1],t0=cv[q],t1=cv[q+1],fu=fit?0:((ou+s0+1e-4)%2)/2,fv=fit?0:((ov+t0+1e-4)%2)/2,gu=fit?1:fu+(s1-s0)/2,gv=fit?1:fv+(t1-t0)/2;
   for(const[s,t,p1,p2]of[[s0,t0,fu,fv],[s1,t0,gu,fv],[s1,t1,gu,gv],[s0,t1,fu,gv]]){const y=a[1]+u[1]*s+v[1]*t;vert(a[0]+u[0]*s+v[0]*t,y,a[2]+u[2]*s+v[2]*t,n,cx+(sw?p2:p1)*.125,cy+(sw?p1:p2)*.25,l0*(a0+(a1-a0)*t/lv)*gnd(y))}
   I.push(b,b+1,b+2,b,b+2,b+3)}return B},
 // m: какие грани нужны: 1 лицо, 2 тыл, 4 и 8 торцы, 16 верх, 32 низ
 ob(c,u,v,w,lu,lv,lw,col,k,o){const m=(o&&o.m)||63,p=(i,j,q)=>[c[0]+u[0]*i+v[0]*j+w[0]*q,c[1]+u[1]*i+v[1]*j+w[1]*q,c[2]+u[2]*i+v[2]*j+w[2]*q],a=lu/2,b=lv/2,d=lw/2;
  if(m&1)B.face(p(-a,-b,d),u,v,lu,lv,w,col,k,o);if(m&2)B.face(p(a,-b,-d),neg(u),v,lu,lv,neg(w),col,k,o);if(m&4)B.face(p(a,-b,d),neg(w),v,lw,lv,u,col,k,o);if(m&8)B.face(p(-a,-b,-d),w,v,lw,lv,neg(u),col,k,o);
  if(m&16)B.face(p(-a,b,d),u,neg(w),lu,lw,v,col,k,o);if(m&32)B.face(p(-a,-b,-d),u,w,lu,lw,neg(v),col,k,o);return B},
 box(x,y,z,w,h,d,col,k,o){return B.ob([x,y,z],X,Y,Z,w,h,d,col,k==null?4:k,o)},
 beam(p,q,n,h,d,col,k,o){const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(u[0],u[1],u[2])||1;u[0]/=l;u[1]/=l;u[2]/=l;return B.ob([(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],u,crs(n,u),n,l,h,d,col,k==null?2:k,o)},
 tri(p,q,r,n,col,k,o){const e=crs([q[0]-p[0],q[1]-p[1],q[2]-p[2]],[r[0]-p[0],r[1]-p[1],r[2]-p[2]]);if(e[0]*n[0]+e[1]*n[1]+e[2]*n[2]<0){const t=q;q=r;r=t}cl.setHex(col);const b=P.length/3,h=Math.abs(n[0])>.5?2:0,m=Math.min(p[h],q[h],r[h]),y0=Math.min(p[1],q[1],r[1]),f=lit(n)*((o&&o.k)||1),[cx,cy]=org(k);for(const v of[p,q,r])vert(v[0],v[1],v[2],n,cx+Math.min(1,(v[h]-m)/2)*.125,cy+Math.min(1,(v[1]-y0)/2)*.25,f);I.push(b,b+1,b+2);return B},
 quad(p,q,r,t,n,col,k){cl.setHex(col);const b=P.length/3,f=lit(n),[cx,cy]=org(k),l=Math.min(1,Math.hypot(q[0]-p[0],q[2]-p[2])/3.2),l2=Math.min(1,Math.hypot(r[0]-t[0],r[2]-t[2])/3.2),h=Math.min(1,Math.hypot((r[0]+t[0]-p[0]-q[0])/2,r[1]-p[1],(r[2]+t[2]-p[2]-q[2])/2)/2);vert(p[0],p[1],p[2],n,cx+(.5-l/2)*.125,cy,f);vert(q[0],q[1],q[2],n,cx+(.5+l/2)*.125,cy,f);vert(r[0],r[1],r[2],n,cx+(.5+l2/2)*.125,cy+h*.25,f);vert(t[0],t[1],t[2],n,cx+(.5-l2/2)*.125,cy+h*.25,f);I.push(b,b+1,b+2,b,b+2,b+3);return B},
 // пиксельный знак 12×12: рисунок из таблицы гербов
 emb(c,u,v,w,rows,pal,size){const s=size/12;rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='.')return;const a=(x-6)*s,b=(5-y)*s;B.face([c[0]+u[0]*a+v[0]*b,c[1]+u[1]*a+v[1]*b,c[2]+u[2]*a+v[2]*b],u,v,s,s,w,pal[ch],4)}));return B},
 mesh(mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeBoundingSphere();const m=new THREE.Mesh(g,mat||houseMat());m.castShadow=true;m.receiveShadow=true;return m},
 // то же, но сетка стоит в своей середине: иначе склейка по кварталам считает её стоящей в нуле
 wmesh(){const m=B.mesh(),c=m.geometry.boundingSphere.center,x=Math.round(c.x),z=Math.round(c.z);m.geometry.translate(-x,0,-z);m.position.set(x,0,z);return m}};return B}

