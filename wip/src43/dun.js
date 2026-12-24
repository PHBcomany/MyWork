 // ==== облик этажа: пол, скала, кладка и украшения стен собраны в несколько крупных сеток ====
 const LTX=(()=>{const t=new THREE.DataTexture(new Uint8Array(N*N*16),N*2,N*2,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;return t})();
 // запечённый свет ложится мягкой картой на всё сразу: на пол, стены, героев и врагов
 const dlight=()=>{LMU.map.value=LTX;LMU.rc.value.set(-N,-N,.5/N,.5/N);LMU.w.value=.5;LMU.a.value=1+Math.sin(T*7.3)*.03+Math.sin(T*12.7)*.025};
 // рисунок пола и скалы: свой у каждого вида подземелья, 4×4 метра, 64 точки на метр. Второй холст светится сам
 const DTX={},DMT={};
 function dtex(bi,rock){const key=bi+(rock?'r':'f');if(DTX[key])return DTX[key];const Z=256,mk=()=>{const c=document.createElement('canvas');c.width=c.height=Z;return c},A=mk(),E=mk(),a=A.getContext&&A.getContext('2d'),e=E.getContext&&E.getContext('2d');if(!a||!e)return DTX[key]={};
  let s0=1013*(bi+3)+(rock?77:0),glow=0;const r=()=>(s0=(s0*16807)%2147483647)/2147483647,D=BIO[bi],FL=D.floor,WL=D.wall,P=q=>q[r()*q.length|0];
  const wr=(x,c,X,Y,w,h)=>{x.fillStyle=typeof c==='number'?hexs(c):c;X=Math.round(X);Y=Math.round(Y);w=Math.round(w);h=Math.round(h);for(const i of[-Z,0,Z])for(const j of[-Z,0,Z])if(X+i<Z&&X+i+w>0&&Y+j<Z&&Y+j+h>0)x.fillRect(X+i,Y+j,w,h)},f=(c,X,Y,w,h)=>wr(a,c,X,Y,w,h),g=(c,X,Y,w,h)=>{glow=1;wr(e,c,X,Y,w,h);wr(a,c,X,Y,w,h)};
  e.fillStyle='#000';e.fillRect(0,0,Z,Z);
  const walk=(X,Y,n,d,tw,fn)=>{for(let i=0;i<n;i++){fn(X,Y,i);d+=(r()-.5)*tw;X+=Math.cos(d)*2;Y+=Math.sin(d)*2}},crack=(X,Y,n,c)=>walk(X,Y,n,r()*6.3,1.5,(x,y)=>f(c,x,y,2,1+(r()*2|0)));
  const blob=(X,Y,R,cs,dn)=>{let n=R*R*(dn||.4)|0;for(let k=0;k<5;k++){const x0=X+(r()-.5)*R*1.6,y0=Y+(r()-.5)*R*1.6,a=R*(.3+r()*.5),b=R*(.25+r()*.35);for(let i=0;i<n/4;i++){const q=Math.pow(r(),.7),t=r()*6.3;f(P(cs),x0+Math.cos(t)*q*a,y0+Math.sin(t)*q*b,2+(r()<.3?2:0),2)}}};
  // один камень: светлая кромка сверху, тень снизу, крошка и сколы по углам
  const stone=(X,Y,w,h,c,J)=>{f(c,X+1,Y+1,w-2,h-2);f(sd(c,1.2),X+2,Y+1,w-4,2);f(sd(c,1.09),X+1,Y+2,1,h-4);f(sd(c,.74),X+2,Y+h-4,w-3,3);f(sd(c,.86),X+w-3,Y+3,2,h-6);
   for(let i=0;i<w*h/90;i++)f(sd(c,.88+r()*.26),X+4+r()*(w-10),Y+5+r()*(h-12),1+r()*3,1+r()*2);for(const[q,t]of[[0,0],[1,0],[0,1],[1,1]]){const k=2+(r()<.3?2:0);f(J,q?X+w-k:X,t?Y+h-k:Y,k,k)}};
  const MOSS=bi===1?[0x2a8a72,0x37a886,0x1f6f5e]:bi===6?[0x4a7a34,0x5f9440,0x3b6a2c]:[0x44683a,0x557d44,0x385a32];
  if(!rock){
   if(bi===6){const E0=[0x4a3c26,0x55452c,0x413421];f(E0[0],0,0,Z,Z);for(let i=0;i<90;i++)f(sd(P(E0),.9+r()*.2),r()*Z,r()*Z,12+r()*30,6+r()*14);for(let i=0;i<12;i++)blob(r()*Z,r()*Z,18+r()*26,FL.concat(MOSS),.32);for(let i=0;i<26;i++){const X=r()*Z,Y=r()*Z,w=8+r()*12|0,c=sd(0x8a8474,.7+r()*.4);f(sd(c,.5),X,Y+2,w+1,w*.7);f(c,X,Y,w,w*.66);f(sd(c,1.2),X+1,Y,w-3,2)}
    for(let i=0;i<5;i++)walk(r()*Z,r()*Z,70,r()*6.3,.5,(x,y)=>{f(0x2c2014,x,y+3,6,3);f(0x6a4c2c,x,y,6,4);f(0x86643c,x+1,y,3,1)});for(let i=0;i<260;i++)f(P(MOSS),r()*Z,r()*Z,2,3+r()*3)}
   else{const U=32,n=8,oc=new Uint8Array(64),J=sd(FL[2],bi===2?.72:.4),[wm,hm]=[[3,2],[2,2],[4,3],[2,2],[2,2],[2,2],[2,2],[3,2]][bi],tile=bi===4||bi===5;f(J,0,0,Z,Z);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(oc[j*n+i])continue;let w=tile?2:1+(r()*wm|0),h=tile?2:1+(r()*hm|0);const fr=(w,h)=>{if(i+w>n||j+h>n)return false;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(oc[(j+y)*n+i+x])return false;return true};while(!fr(w,h)){if(w>=h&&w>1)w--;else h--}for(let y=0;y<h;y++)for(let x=0;x<w;x++)oc[(j+y)*n+i+x]=1;
     const X=i*U,Y=j*U,W=w*U,H=h*U,c=sd(P(FL),(tile&&(i+j)/2&1?.84:1)*(.88+r()*.26));stone(X,Y,W,H,c,J);
     if(tile){const q=sd(c,.8);f(q,X+8,Y+8,W-16,2);f(q,X+8,Y+H-10,W-16,2);f(q,X+8,Y+8,2,H-16);f(q,X+W-10,Y+8,2,H-16)}
     if(bi===2){for(let q=0;q<3;q++)f(sd(c,1.1),X+6+r()*(W-26),Y+6+r()*(H-14),8+r()*12,2)}
     else if(r()<.3)crack(X+W*(.2+r()*.6),Y+H*(.2+r()*.6),10+r()*10,sd(c,.55));
     }
    if(bi===3)for(let i=0;i<4;i++)walk(r()*Z,r()*Z,26+r()*20,r()*6.3,.9,(x,y)=>{f(0x140806,x-1,y-1,5,5);if(r()<.86)g(r()<.35?'#ffb23c':r()<.6?'#ff7a1e':'#d84a14',x,y,2+(r()<.3?1:0),2)});
    if(bi===2)for(let i=0;i<9;i++){let X=r()*Z,Y=r()*Z;walk(X,Y,26,r()*6.3,1.1,(x,y)=>{f('rgba(236,250,255,.75)',x,y,2,1);f('rgba(60,110,160,.35)',x,y+1,2,1)});if(i<7){const X=r()*Z,Y=r()*Z,R=30+r()*44;for(let k=0;k<R*R*.16;k++){const q=Math.pow(r(),.5)*R,t=r()*6.3;f('rgba(226,242,255,.1)',X+Math.cos(t)*q*1.2,Y+Math.sin(t)*q*.8,6+(r()*10|0),2+(r()*2|0)*2)}}}
    if(bi===1)for(let i=0;i<11;i++)blob(r()*8*U|0,r()*8*U|0,9+r()*15,MOSS,.42);
    if(bi===0||bi===4)for(let i=0;i<9;i++)blob(r()*Z,r()*Z,6+r()*9,bi?MOSS:[0x4a4148,0x5a5058,0x3c353c],.35);
    if(bi===7)for(let i=0;i<7;i++)walk(r()*Z,r()*Z,30,r()*6.3,.9,(x,y)=>{if(r()<.8)g(r()<.3?'#9af4ff':'#2f9ac0',x,y,2,1)});
    if(bi===5)for(const[X,Y]of[[64+20,64+18],[192+20,128+18]])['..x..','.x.x.','x.x.x','.x.x.','..x..','..x..'].forEach((q,y)=>[...q].forEach((t,x)=>{if(t==='x')g('#7a3ad0',X+x*5,Y+y*5,4,4)}))}}
  else{const J=sd(WL[1],.42);f(J,0,0,Z,Z);
   if(bi===6){f(0x3a2c1c,0,0,Z,Z);for(let i=0;i<120;i++)f(sd(P(WL),.75+r()*.4),r()*Z,r()*Z,16+r()*34,6+r()*10);for(let i=0;i<30;i++){const w=12+r()*20,h=8+r()*10,X=r()*Z,Y=r()*Z,c=sd(0x7a7060,.75+r()*.4);f(sd(c,.5),X,Y+2,w+1,h);f(c,X,Y,w,h);f(sd(c,1.2),X+1,Y,w-3,2)}for(let i=0;i<6;i++)walk(r()*Z,r()*Z,80,1.57,.35,(x,y)=>{f(0x20160c,x+4,y,3,4);f(0x644628,x,y,5,4);f(0x86643c,x+1,y,1,4)})}
   else{let Y=0;while(Y<Z){let h=16+(r()*3|0)*8;if(Z-Y-h<16)h=Z-Y;const X0=r()*40|0;let X=X0;while(X<X0+Z){let w=24+(r()*42|0);if(X0+Z-X-w<20)w=X0+Z-X;stone(X,Y,w,h,sd(P(WL),.84+r()*.34),J);if(r()<.22)crack(X+w*.5,Y+h*.4,8+r()*8,sd(WL[1],.5));if(bi===2&&r()<.7)f('rgba(240,250,255,.8)',X+3,Y+1,w-6,3);X+=w}Y+=h}
    if(bi===1||bi===4)for(let i=0;i<16;i++)blob(r()*Z,r()*Z,6+r()*12,MOSS,.4);
    if(bi===3)for(let i=0;i<4;i++)walk(r()*Z,r()*Z,34,r()*6.3,.9,(x,y)=>{if(r()<.85)g(r()<.4?'#ffb23c':'#e8541a',x,y,2,2)});
    if(bi===7)for(let i=0;i<7;i++)walk(r()*Z,r()*Z,18,r()*6.3,.8,(x,y)=>g(r()<.35?'#aef8ff':'#3aa6d0',x,y,2,2));
    if(bi===5)for(let i=0;i<3;i++)walk(r()*Z,r()*Z,24,r()*6.3,.9,(x,y)=>{if(r()<.8)g(r()<.3?'#b07aff':'#5a2aa0',x,y,2,2)})}}
  const mt=c=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=2;return t};
  return DTX[key]={map:mt(A),em:glow?mt(E):null}}
 const dmat=(bi,rock)=>{const key=bi+(rock?'r':'f');if(DMT[key])return DMT[key];const t=dtex(bi,rock),m=new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true,map:t.map||null});if(t.em){m.emissive.setHex(0xffffff);m.emissiveMap=t.em}return DMT[key]=rock?cutMat(m):m};
 let DHM=null,DGM=null;const dhouse=()=>{if(!DHM){const h=houseMat();DHM=cutMat(new THREE.MeshLambertMaterial({vertexColors:true,map:h.map,emissive:0xffffff,emissiveMap:h.emissiveMap}))}return DHM},dglow=()=>DGM||(DGM=new THREE.MeshBasicMaterial({vertexColors:true}));
 // лава: тёмная корка и светящиеся жилы между плитами. Рисунок 4×4 метра, края сходятся
 let LVM=null;const lavaMat=()=>{if(LVM)return LVM;const Z=128,cv=document.createElement('canvas');cv.width=cv.height=Z;const x=cv.getContext&&cv.getContext('2d');let t=null;
  if(x){let s=4211;const r=()=>(s=(s*16807)%2147483647)/2147483647,S=Array.from({length:16},(_,i)=>[(i%4+.1+r()*.8)*32,((i>>2)+.1+r()*.8)*32]);
   for(let j=0;j<Z;j+=2)for(let i=0;i<Z;i+=2){let a=1e9,b=1e9,k=0;S.forEach((q,n)=>{let u=Math.abs(i-q[0]),v=Math.abs(j-q[1]);if(u>64)u=Z-u;if(v>64)v=Z-v;const d=Math.hypot(u,v);if(d<a){b=a;a=d;k=n}else if(d<b)b=d});
    const e=b-a+(r()-.5)*2;x.fillStyle=e<1.8?'#ffe88a':e<4?'#ffb63e':e<6.6?'#ff8420':e<9.4?'#d64c10':e<12?'#8a2a0a':hexs(sd(0x541c10,.8+k%3*.15+r()*.22));x.fillRect(i,j,2,2)}
   t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter}
  LVM=new THREE.MeshBasicMaterial({map:t,vertexColors:true});LVM.onBeforeCompile=()=>{};return LVM};
 // на берегу лава остывает, в середине озера ярче. Свет от неё ложится на стены и пол вокруг
 function lavaMesh(){const L=GB(),is=(x,z)=>x>=0&&z>=0&&x<N&&z<N&&(lava[z*N+x]||water&&water[z*N+x])?1:0,br=(i,j)=>{let n=0;for(const a of[-1,0])for(const b of[-1,0])n+=is(Math.floor((i+a)/2),Math.floor((j+b)/2));return .62+n*.12};
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){if(!is(x,z))continue;for(let a=0;a<2;a++)for(let b=0;b<2;b++){const i=x*2+a,j=z*2+b,X=i-N,Z=j-N;L.q([[X,-.1,Z+1],[X+1,-.1,Z+1],[X+1,-.1,Z],[X,-.1,Z]],[0,1,0],0xffffff,[br(i,j+1),br(i+1,j+1),br(i+1,j),br(i,j)])}if((x+z)%2===0)LTS.push({x:wx(x),z:wx(z),y:.2,c:0xff7a26,k:1.1,r:4.6})}
  return L.mesh(lavaMat())}
 // арена босса: каменные кольца, лучи и светящаяся звезда в середине. Один рисунок на весь круг, 32 на 32 метра
 let ARM=null;function arenaMat(bi){if(ARM&&ARM.userData.bi===bi)return ARM;if(ARM){for(const k of['map','emissiveMap'])if(ARM[k])ARM[k].dispose();ARM.dispose()}const Z=512,mk=()=>{const c=document.createElement('canvas');c.width=c.height=Z;return c},A=mk(),E=mk(),a=A.getContext&&A.getContext('2d'),e=E.getContext&&E.getContext('2d');ARM=new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true});ARM.userData.bi=bi;if(!a||!e||!a.createImageData)return ARM;
  const D=BIO[bi],I=a.createImageData(Z,Z),J=e.createImageData(Z,Z),rgb=c=>[c>>16&255,c>>8&255,c&255],F0=D.floor.map(rgb),TR=rgb(sd(D.wall[2],1.12)),GD=rgb(bi===2?0xdcecfa:0xa8843c),GC=rgb(D.flame||D.torch),hs=(p,q)=>{const v=Math.sin(p*127.1+q*311.7+bi*17.3)*43758.5453;return v-Math.floor(v)},np=[5,6,6,4,8,7,5,6][bi],TA=PI*2;
  for(let j=0;j<Z;j++)for(let i=0;i<Z;i++){const x=(i+.5)/16-16,y=(j+.5)/16-16,r=Math.hypot(x,y),o=(j*Z+i)*4;let t=Math.atan2(y,x)/TA;if(t<0)t+=1;const n0=hs(i,j);let c,k=.9+n0*.16,g=0;
   if(r<4){// звезда: ребро между внешней и внутренней вершиной
    const u=(((t+.25)*np)%1+1)%1,f=Math.abs(u-.5)*2,an=(1-f)*PI/np,R=3.5,q=1.55,px=r*Math.cos(an),py=r*Math.sin(an),ex=q*Math.cos(PI/np)-R,ey=q*Math.sin(PI/np),d=(ex*py-ey*(px-R))/Math.hypot(ex,ey);
    c=TR;if(r>3.72){c=GD;k*=.95}else if(Math.abs(d)<.1){c=F0[0];g=1}else if(d<0){k*=.62;if(Math.floor(r/.7)%2)k*=.93}else{k*=.95+hs(Math.floor(((t+.25)%1)*np*2),3)*.16;if(r<.75){c=GD;if(r<.45){g=.9;c=GC}}}}
   else{const w=1.3,m=Math.floor((r-4)/w),q=(r-4)-m*w,n=Math.max(8,Math.round(TA*(4+m*w+w/2)/1.9)),v=t*n+(m%2)*.5,id=Math.floor(v),fr=v-id,ed=Math.min(fr,1-fr)/n*TA*r;c=F0[Math.floor(hs(m+5,id%n)*2.99)];k*=.86+hs(m,id%n)*.3;
    if(q<.08||ed<.05)k*=.45;else if(q<.16)k*=.84;else if(q>w-.09)k*=1.18;
    // светлые лучи по восьми сторонам, пояс с золотом и светящаяся нить
    const s8=Math.abs(((t*8)%1+1)%1-.5),ray=(.5-s8)/8*TA*r;if(r<14.2&&ray<.34){c=TR;k=(.9+n0*.14)*(ray>.27?.6:1)}if(m===3){c=TR;k=(.86+n0*.14)*(q<.1||q>w-.1?.55:1);const z=((t*48)%1+1)%1;if(q>.42&&q<.88&&z>.3&&z<.7){c=GD;k=.95+n0*.1}}
    if(Math.abs(r-7.75)<.07&&((t*32)%1+1)%1<.72)g=.85;if(r>14.2&&r<14.42){c=GD;k=.8+n0*.16}}
   if(n0>.985)k*=.75;for(let z=0;z<3;z++){I.data[o+z]=Math.min(255,c[z]*k);J.data[o+z]=GC[z]*g}I.data[o+3]=J.data[o+3]=255}
  a.putImageData(I,0,0);e.putImageData(J,0,0);const mt=c=>{const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=2;return t};ARM.map=mt(A);ARM.emissive.setHex(0xffffff);ARM.emissiveMap=mt(E);ARM.emissiveIntensity=.8;return ARM}
 // простые панели с яркостью в каждом углу: для пола и скалы
 const GB=()=>{const P=[],Q=[],U=[],K=[],I=[],cl=new THREE.Color();return{q(p,n,c,k,t){cl.setHex(c);const b=P.length/3;for(let i=0;i<4;i++){const v=p[i],s=k[i];P.push(v[0],v[1],v[2]);Q.push(n[0],n[1],n[2]);if(t){const a=t(v[0],v[2]);U.push(a[0],a[1])}else U.push((n[0]?v[2]:v[0])/4,(n[1]?-v[2]:v[1])/4);K.push(cl.r*s,cl.g*s,cl.b*s)}
   if(k[0]+k[2]>=k[1]+k[3])I.push(b,b+1,b+2,b,b+2,b+3);else I.push(b+1,b+2,b+3,b+1,b+3,b)},
  mesh(m){if(!I.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);g.computeBoundingSphere();const o=new THREE.Mesh(g,m);o.receiveShadow=true;return o}}};
 // DV: всё, что нужно деталям этажа. S: кладка и дерево, W: светящиеся части, L: брусок в своих осях
 let DV=null;
 function shell(L){const bi=BIO.indexOf(B),boss=F%10===0,CH={},chunk=(x,z)=>{const k=Math.floor((x+N)/32)+','+Math.floor((z+N)/32);return CH[k]||(CH[k]={f:GB(),r:GB(),s:HB(),g:HB()})};
  const op=(x,z)=>{const k=z*N+x;return x>=0&&z>=0&&x<N&&z<N&&(grid[k]?1:water&&water[k]?2:0)},nl=Array.from({length:18*18},()=>Math.random()),ns=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,a=(p,q)=>nl[((j+q)%18+18)%18*18+((i+p)%18+18)%18];return lerp(lerp(a(0,0),a(1,0),u),lerp(a(0,1),a(1,1),u),v)};
  const S=(x,z)=>chunk(x,z).s,W=(x,z)=>chunk(x,z).g,at3=(G,x,y,z,r)=>{const c=Math.cos(r||0),s=Math.sin(r||0);return(lx,ly,lz,w,h,d,col,k,m)=>{G.ob([x+lx*c+lz*s,y+ly,z-lx*s+lz*c],[c,0,-s],G.Y,[s,0,c],w,h,d,col,k==null?0:k,m?{m}:null)}};
  DV={bi,boss,op,ns,S,W,at3,H:new Float32Array(N*N)};
  // кольца скалы вокруг открытых клеток: чем дальше, тем темнее
  const ring=new Uint8Array(N*N).fill(9);let q=[];for(let z=0;z<N;z++)for(let x=0;x<N;x++)if(op(x,z)){ring[z*N+x]=0;q.push(z*N+x)}for(let d=1;d<=5;d++){const nx=[];for(const k of q){const x=k%N,z=k/N|0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const X=x+a,Y=z+b;if(X>=0&&Y>=0&&X<N&&Y<N&&ring[Y*N+X]===9){ring[Y*N+X]=d;nx.push(Y*N+X)}}}q=nx}
  const rk=(x,z)=>x<0||z<0||x>=N||z>=N?6:ring[z*N+x]===9?6:ring[z*N+x],TF=[.8,.62,.34,.17,.07,.02,0,0],tf=(i,j)=>{const v=(rk(i-1,j-1)+rk(i,j-1)+rk(i-1,j)+rk(i,j))/4,n=Math.floor(v);return lerp(TF[n],TF[n+1],v-n)};
  const H=DV.H,WL=B.wall;for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x;if(ring[k]>0&&ring[k]<9)H[k]=(boss?2.75:2.1)+(boss||bi===4||bi===5?0:Math.floor(ns(x/3.2,z/3.2)*3.4)*.28)+(bi===4||bi===5?0:(x*7+z*13)%3*.04)}
  const X=[1,0,0],Yv=[0,1,0];
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x,d=ring[k];if(!d||d>5)continue;const x0=wx(x)-1,x1=x0+2,z0=wx(z)-1,z1=z0+2,h=H[k],C=chunk(x0+1,z0+1),tint=.94+.12*ns(x/2+3,z/2+5);
   C.r.q([[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0]],Yv,0xffffff,[tf(x,z+1),tf(x+1,z+1),tf(x+1,z),tf(x,z)].map(v=>v*tint));
   // боковые грани: к зрителю и в стороны. Спиной к камере стены не видны никогда
   for(const[dx,dz]of[[0,1],[1,0],[-1,0]]){const X2=x+dx,Z2=z+dz,o=op(X2,Z2),nh=o?0:rk(X2,Z2)<9&&X2>=0&&X2<N&&Z2<N?H[Z2*N+X2]:h;if(!o&&nh>=h-.01)continue;const y0=o===2?-.5:o?0:nh,n=[dx,0,dz],P0=dz?[x0,z1]:dx>0?[x1,z1]:[x0,z0],u=dz?[1,0]:dx>0?[0,-1]:[0,1],ys=o?[y0,Math.min(h,1.05),h]:[y0,h];
    // темнее у пола и во внутренних углах
    const side=e=>{const a=x+(dz?e:dx),b=z+(dz?1:0)+(dz?0:dx>0?-e:e);return op(a,b)?1:.72},s0=side(-1),s1=side(1),yk=y=>o?(y<=0?.5:y<h-.1?.94:1.06):.85*TF[Math.min(6,d)];
    for(let i=0;i<2;i++)for(let j=0;j<ys.length-1;j++){const e=(t,y)=>[P0[0]+u[0]*t,y,P0[1]+u[1]*t],kx=t=>t===0?s0:t===2?s1:1;C.r.q([e(i,ys[j]),e(i+1,ys[j]),e(i+1,ys[j+1]),e(i,ys[j+1])],n,0xffffff,[kx(i)*yk(ys[j]),kx(i+1)*yk(ys[j]),kx(i+1)*yk(ys[j+1]),kx(i)*yk(ys[j+1])].map(v=>v*tint))}}
   if(d===1)rim(x,z,h,C)}
  // пол: угол темнеет у стен и у подножия возвышений. Квадрат рисунка 4×4 метра лежит в одном из восьми поворотов
  const turn=(X0,Z0)=>{const i=Math.floor(X0/4),j=Math.floor(Z0/4),h=nl[((i*7+j*31)%324+324)%324]*8|0;return(X,Y)=>{let u=X/4-i,v=Y/4-j;if(h&1)u=1-u;if(h&2)v=1-v;return h&4?[v,u]:[u,v]}};
  const solid=(i,j)=>{const X=Math.floor(i/2),Z=Math.floor(j/2);return op(X,Z)?0:1},gy=(i,j)=>{const X=Math.floor(i/2),Z=Math.floor(j/2);return X>=0&&Z>=0&&X<N&&Z<N?gh[Z*N+X]:0},AO=[1,.74,.56,.48,.42];
  const ao=(i,j,y)=>{let n=0,l=0;for(const a of[-1,0])for(const b of[-1,0]){n+=solid(i+a,j+b);if(gy(i+a,j+b)>y+.05)l++}return AO[n]*(1-l*.1)*(.86+.28*ns(i/9+7,j/9+2))};
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x;if(!grid[k]||lava&&lava[k])continue;const y=gh[k],C=chunk(wx(x),wx(z)),ar=boss&&(x-N/2)**2+(z-N/2)**2<64,Q=ar?(CH.ar=CH.ar||{f:GB(),r:GB(),s:HB(),g:HB(),m:arenaMat(bi)}).f:C.f;for(let a=0;a<2;a++)for(let b=0;b<2;b++){const i=x*2+a,j=z*2+b,X0=i-N,Z0=j-N;Q.q([[X0,y,Z0+1],[X0+1,y,Z0+1],[X0+1,y,Z0],[X0,y,Z0]],Yv,0xffffff,[ao(i,j+1,y),ao(i+1,j+1,y),ao(i+1,j,y),ao(i,j,y)],ar?(X,Y)=>[(X-1)/32+.5,.5-(Y-1)/32]:turn(X0,Z0))}
   edges(x,z,y,C)}
  return CH}
 // верхняя кромка стен: ряд камней над открытыми клетками, у каждого вида подземелья свой
 const RIM=[[1.45,0],[1.3,0],[1.25,4],[1.5,0],[1.5,0],[1.9,0],[1.1,4],[1.4,0]];
 function rim(x,z,h,C){const{op,bi}=DV,X=wx(x),Z=wx(z),G=C.s,[t,kd]=RIM[bi],nat=bi!==4&&bi!==5,w=.5,ho=.1;
  const col=()=>bi===2?pick([0xe2eefa,0xd2e4f6,0xc6dcf0]):bi===6?pick([0x4f7d38,0x5f9440,0x437034]):sd(pick(B.wall),t*rnd(.9,1.12));
  for(const[dx,dz,m]of[[0,1,1|16|4|8],[0,-1,2|16|4|8],[1,0,4|16|1|2],[-1,0,8|16|1|2]]){if(!op(x+dx,z+dz))continue;const n=nat?2:1,l=2/n;for(let i=0;i<n;i++){const o=-1+l*(i+.5),j=nat?rnd(-.05,.09):0,hh=.26+j,ww=w+(nat?rnd(-.08,.12):0),off=1-ww/2+ho;G.box(X+(dx?dx*off:o),h+hh/2-.06,Z+(dz?dz*off:o),dx?ww:l+.02,hh+(dx?.006:0),dz?ww:l+.02,col(),kd,{m})}}
  for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])if(op(x+a,z+b)&&!op(x+a,z)&&!op(x,z+b))G.box(X+a*(1-w/2+ho),h+.07,Z+b*(1-w/2+ho),w,.28,w,col(),kd,{m:31})}
 // кромки пола: берег воды, край лавы, ступени возвышений
 function edges(x,z,y,C){const{op,bi}=DV,X=wx(x),Z=wx(z),k=z*N+x,G=C.s,c0=()=>sd(pick(B.floor),rnd(1.1,1.3));for(const[dx,dz,m]of[[0,1,1],[0,-1,2],[1,0,4],[-1,0,8]]){const X2=x+dx,Z2=z+dz,kk=Z2*N+X2,o=op(X2,Z2);if(!o)continue;const lv=lava&&lava[kk],lo=o===2?-.55:lv?-.2:gh[kk];if(lo>=y-.01)continue;const hh=y-lo;
   // вертикаль под кромкой и сама кромка
   if(dz>=0)G.box(X+dx*.92,lo+hh/2-.04,Z+dz*.92,dx?.16:2,hh-.08,dz?.16:2,lv?0x3a1a12:sd(B.floor[1],.8),0,{m});
   for(let i=0;i<2;i++){const s=-.5+i,j=o===2?rnd(-.04,.06):0;G.box(X+(dx?dx*(.86+j):s),y-.05,Z+(dz?dz*(.86+j):s),dx?.34:1.01,.14+(dx?.004:0),dz?.34:1.01,lv?pick([0x4a2016,0x5a2a1a]):bi===2?0xc4dcf0:c0(),0,{m:16|m|(dx?3:12)})}}}
 // украшения: столбы, жаровни, факелы и детали стен. В конце каждый квартал этажа становится четырьмя сетками
 function dress(CH,cols,rb0,tsel){const{bi,boss,op,S,W,at3,H}=DV,wc=k=>sd(pick(B.wall),k*1.6),flame=(x,y,z,s)=>{const f=at(box(.16*s,.26*s,.16*s,G(bi===1?B.torch:B.flame||0xffa040,2.5)),x,y,z);lvl.add(f);torches.push(f);return f};
  cols.forEach((p,i)=>SV(101+i,()=>column(p)));
  function column(p){const G=S(p.x,p.z),h=rnd(1.5,2.9),b=at3(G,p.x,0,p.z,0),c=wc(1),br=Math.random()<.4;b(0,.16,0,1.16,.32,1.16,sd(c,.82),0,31);b(0,.4,0,.94,.18,.94,sd(c,1.12),0,31);for(let y=.49;y<h;y+=.62){const l=Math.min(.62,h-y),w=.72-Math.random()*.05;b(rnd(-.02,.02),y+l/2,rnd(-.02,.02),w,l,w,sd(c,rnd(.92,1.1)),0,31)}
   if(!br){b(0,h+.1,0,.96,.2,.96,sd(c,1.18),0);b(0,h+.27,0,.8,.14,.8,sd(c,.96),0,31)}else for(let k=0;k<4;k++)b(rnd(-1.1,1.1),.12,rnd(-1.1,1.1),rnd(.22,.46),rnd(.16,.3),rnd(.22,.46),sd(c,rnd(.8,1.05)),0,31)}
  for(const o of rb0){const G=S(o.p.x,o.p.z),b=at3(G,o.p.x,o.top,o.p.z,0),c=wc(1);b(0,.14,0,1.1,.28,1.1,sd(c,.9),0,31);b(0,.62,0,.62,.7,.62,c,0,15);b(0,1.06,0,1.02,.2,1.02,sd(c,1.2),0);b(0,1.24,0,.8,.18,.8,0x2c2830,4,31);const f=flame(o.p.x,o.top+1.52,o.p.z,2.3);f.scale.set(1.1,1,1.1);for(let k=0;k<4;k++){const a=k/4*PI*2+PI/4;b(Math.cos(a)*1.3,.26,Math.sin(a)*1.3,.34,.52,.34,sd(c,1.05),0,31);b(Math.cos(a)*1.3,.56,Math.sin(a)*1.3,.42,.1,.42,sd(c,1.25),0,31)}}
  for(const s of tsel){const dx=s.t[1],dz=s.t[2],x=s.p.x+dx*CS*.5,z=s.p.z+dz*CS*.5,b=at3(S(s.p.x,s.p.z),x,0,z,dz?0:dx>0?-PI/2:PI/2);
   if(bi===1){b(0,1.5,.12,.2,.34,.24,0xd8d0c0,4);const f=flame(x-dx*.2,1.78,z-dz*.2,1);f.scale.set(2.8,.6,2.8)}
   else{b(0,1.42,.05,.26,.5,.1,0x2c2830,4);b(0,1.5,.2,.1,.1,.32,0x2c2830,4);b(0,1.66,.32,.14,.42,.14,0x5a3e28,2);b(0,1.88,.32,.24,.1,.24,0x2c2830,4);flame(x-dx*.32,2.04,z-dz*.32,1.15)}
   LTS.push({x:x-dx*.41,z:z-dz*.41,y:1.95,dx:-dx,dz:-dz,c:bi===1?B.torch:B.flame||B.torch,k:2.4,r:6.4,g:2.6,t:1})}
  wallArt(tsel);
  for(const k in CH){const c=CH[k];for(const m of[c.f.mesh(c.m||dmat(bi,0)),c.r.mesh(dmat(bi,1)),c.s.size?c.s.mesh(dhouse()):null,c.g.size?c.g.mesh(dglow()):null])if(m){m.castShadow=false;lvl.add(m)}}}
 // детали на стенах, обращённых к зрителю. b: брусок у подножия стены (x вдоль стены, z от неё), g: то же, но светится
 const WFT={
  // шахтная крепь с фонарём
  mine(b,g,h,L){const w=0x7a5434;for(const e of[-1,1]){b(e*.84,h/2-.05,.14,.22,h-.1,.26,sd(w,rnd(.9,1.1)),2);b(e*.84,.12,.16,.34,.24,.36,sd(pick(B.wall),.9),0)}b(0,h-.16,.17,2.2,.26,.34,sd(w,1.08),2);b(0,h-.42,.12,1.5,.14,.16,sd(w,.85),2);b(.42,h-.52,.3,.03,.24,.03,0x2c2830,4);b(.42,h-.66,.3,.2,.05,.2,0x2c2830,4);b(.42,h-.8,.3,.15,.22,.15,0x6a4a20,7);b(.42,h-.93,.3,.2,.05,.2,0x2c2830,4);L(.42,h-.8,0xffb45a,1.7,4.6,1.5)},
  // доски с инструментом
  tools(b,g,h){for(let i=0;i<3;i++)b(rnd(-.06,.06),.62+i*.3,.07,1.5,.24,.08,sd(0x8a6240,rnd(.85,1.1)),2);b(-.35,.95,.15,.07,.9,.07,0x6a4a2c,2);b(-.35,1.36,.16,.62,.1,.1,0x8a8c96,4);b(.38,.92,.15,.07,.8,.07,0x6a4a2c,2);b(.38,1.34,.15,.3,.26,.06,0x8a8c96,4)},
  // рудная жила
  vein(b,g,h){for(let i=0;i<6;i++){const x=rnd(-.8,.8),y=rnd(.4,h-.5),s=rnd(.14,.3);b(x,y,.03,s*1.6,s*1.3,.12,sd(pick(B.wall),.72),0);b(x,y,.1,s,s*.8,.1,pick([0xd8903a,0xc87a34,0xe8b04a]),4)}},
  shelf(b,g,h,L){for(let i=0;i<5;i++){const x=-.8+i*.4+rnd(-.1,.1),y=rnd(.45,h-.45),s=rnd(.34,.62),c=pick([0x5affd0,0x7a9aff,0xff7ad0]);if(i===2)L(0,1.1,c,1,3.4,2.2);b(x,y-.09,.1,s*.4,.12,.2,0xd8d0c0,4);g(x,y,.16,s,.09,.32,c);g(x,y+.07,.13,s*.6,.06,.2,sd(c,1.25))}},
  vines(b,g,h){const c=bi1()?[0x2f9a7a,0x3fb48c,0x24755e]:[0x4a7d34,0x5f9a42,0x39642a];for(let i=0;i<6;i++){const x=-.88+i*.35+rnd(-.08,.08),l=rnd(.4,h*.8);b(x,h+.02-l/2,.05,.08,l,.07,c[2],4);for(let y=h-.1;y>h-l;y-=.24)b(x+rnd(-.09,.09),y,.09,rnd(.16,.26),.15,.09,pick(c),4)}},
  icicle(b,g,h){for(let i=0;i<9;i++){const x=-.92+i*.23+rnd(-.05,.05),l=rnd(.16,.75),c=pick([0xd8f0ff,0xc0e4fc,0xeaf8ff]);b(x,h-l*.3,.12,.14,l*.6,.14,c,4);b(x,h-l*.78,.12,.08,l*.44,.08,c,4)}},
  block(b,g,h,L){L(0,.7,0x9ad8ff,.6,3);for(const[x,y,w,q]of[[-.4,.35,.8,.7],[.5,.28,.62,.56],[-.1,.88,.6,.42]]){b(x,y,.16,w,q,.3,pick([0xbfe2fa,0xa8d4f4,0xd0ecff]),4);b(x,y+q/2,.17,w-.06,.05,.28,0xf8fcff,4)}},
  forge(b,g,h,L){L(0,1,0xff7a2a,1.3,3.8,2);for(let i=0;i<5;i++){const x=rnd(-.8,.8);let y=0;for(let k=0;k<4;k++){const l=rnd(.16,.34);g(x+(k%2?.06:-.04),y+l/2,.012,.07,l,.03,pick([0xff7a1e,0xffb23c,0xe8541a]));y+=l*.92}}for(const e of[-.5,.5])for(let y=h-.2;y>h-1.2;y-=.18)b(e,y,.1,(y*50|0)%2?.05:.14,.16,(y*50|0)%2?.14:.05,0x3a3036,4)},
  niche(b,g,h,L){L(0,.8,0xffc070,1.3,3.6,1.3);const c=sd(pick(B.wall),1.4);b(0,1.12,.02,.86,1.06,.05,0x0c0b0a,4,1);for(const e of[-1,1])b(e*.52,1.12,.09,.18,1.24,.18,c,0);b(0,1.74,.11,1.32,.2,.24,sd(c,1.1),0);b(0,.52,.15,1.32,.16,.32,sd(c,1.1),0);b(0,.84,.15,.34,.3,.26,0xd8d0bc,4);b(0,.67,.15,.24,.12,.22,0xc8bfa8,4);for(const e of[-1,1]){b(e*.08,.86,.285,.09,.09,.02,0x14100c,4);const l=rnd(.12,.26);b(e*.32,.6+l/2,.18,.08,l,.08,0xe8dcc0,4);g(e*.32,.66+l,.18,.06,.11,.06,0xffd890)}},
  banner(b,g,h){const c=boss1()?0x9a2432:bi5()?0x4a2a7a:0x3a5a4a,l=rnd(.9,1.3);b(0,h-.28,.16,1.3,.08,.08,0x2c2830,4);for(const e of[-1,1])b(e*.66,h-.28,.16,.1,.14,.14,GLT0,4);b(0,h-.34-l/2,.12,1.04,l,.05,c,4);b(0,h-.42,.125,1.04,.1,.055,GLT0,4);b(0,h-.34-l*.55,.13,.42,.42,.05,GLT0,4);b(0,h-.34-l*.55,.14,.22,.22,.05,c,4);for(let i=0;i<4;i++){const q=rnd(.1,.42);b(-.39+i*.26,h-.34-l-q/2,.12,.24,q,.05,sd(c,.9),4)}},
  grate(b,g,h){b(0,.86,.02,1.2,1.72,.04,0x08080a,4,1);const c=sd(pick(B.wall),1.35);for(const e of[-1,1])b(e*.7,.9,.09,.24,1.8,.2,c,0);b(0,1.84,.1,1.72,.26,.26,sd(c,1.08),0);for(let i=0;i<5;i++)b(-.44+i*.22,.86,.09,.07,1.7,.07,0x3a3c44,4);for(const y of[.4,1.2])b(0,y,.1,1.16,.07,.06,0x3a3c44,4)},
  rune(b,g,h,L){L(0,1.1,0xa06aff,1.2,3.8,2);const c=sd(pick(B.wall),1.25),R=pick([['..x..','.xxx.','x.x.x','..x..','.x.x.'],['xxx..','x.x..','xxxxx','..x.x','..xxx'],['x...x','.x.x.','..x..','.x.x.','xxxxx']]);b(0,1.06,.07,1.16,1.7,.14,sd(c,.72),0);b(0,1.96,.1,1.32,.16,.22,c,0);b(0,.12,.1,1.32,.24,.22,c,0);R.forEach((q,y)=>[...q].forEach((t,x)=>{if(t==='x')g(-.32+x*.16,1.42-y*.16,.15,.14,.14,.03,pick([0xb07aff,0x9a5aff,0xc89aff]))}))},
  roots(b,g,h){for(let i=0;i<4;i++){let x=rnd(-.8,.8);const d=rnd(-.2,.2),w=rnd(.13,.24),c=pick([0x6a4a2c,0x5a3e24,0x7a5834]);for(let y=h;y>-.1;y-=.36){b(x,y-.2,.08+(h-y)*.05,w,.46,w,c,2);x+=d+rnd(-.08,.08)}}for(let i=0;i<5;i++)b(rnd(-.9,.9),h-rnd(-.05,.3),.14,rnd(.2,.36),rnd(.14,.26),.2,pick([0x4a7d34,0x5f9a42,0x6faa4c]),4)},
  crys(b,g,h,L,x,z){L(0,.7,0x7ad8ff,1.1,3.8,2);for(let i=0;i<5;i++){const t=rnd(-.6,.6),c=Math.cos(t),s=Math.sin(t),w=rnd(.12,.24),l=rnd(.45,1.15),X=x-.5+i*.25;g.G.ob([X-s*l*.4,l*.42,z+.2],[c,s,0],[-s,c,0],[0,0,1],w,l,w,pick([0x7af0ff,0x9a8aff,0xbff8ff,0x5ac8f0]),4)}b(0,.12,.2,1.3,.24,.34,sd(pick(B.wall),.9),0)},
  // рельеф логова: череп с горящими глазами, рога, факелы по бокам. Смотрит на вход
  lair(b,g,h,L){const c=0x8f8674,fc=B.flame||B.torch,st=sd(pick(B.wall),1.5),q=.17,R=['..#########..','.###########.','#############','#############','##...###...##','##...###...##','###.##.##.###','.#####.#####.','..#########..','..#.#.#.#.#..','..#.#.#.#.#..'];
   b(0,h/2,.05,4.4,h,.1,sd(st,.62),0,1);for(const e of[-1,1]){b(e*2.2,h/2,.14,.34,h+.1,.28,st,0);b(e*2.2,h+.1,.16,.5,.18,.36,sd(st,1.15),0);b(e*2.2,.14,.18,.5,.28,.38,sd(st,.9),0)}b(0,h+.06,.14,4.2,.2,.28,sd(st,1.1),0);
   R.forEach((r,y)=>[...r].forEach((t,x)=>{const X=(x-6)*q,Y=h*.5+.9-y*q;if(t==='#')b(X,Y,.2+((y>2&&y<8)?.05:0),q+.004,q+.004,.2,sd(c,.86+((x*7+y*5)%4)*.05),4,31);else if(y===4||y===5)g(X,Y,.14,q,q,.06,fc)}));
   for(const e of[-1,1])for(let i=0;i<5;i++)b(e*(1.12+i*.13),h*.5+.72+i*i*.05,.2,.18,.24-i*.03,.18-i*.02,sd(0x4c4034,1.15-i*.06),4,31);for(const e of[-1,1])L(e*3,1.4,fc,1.5,5,0)},
  spore(b,g,h){for(let i=0;i<7;i++)g(rnd(-.9,.9),rnd(.3,h-.3),.03,.07,.07,.05,pick([0x5affd0,0x9affe8]))}};
 const GLT0=0xd8a448,bi1=()=>DV.bi===1,bi5=()=>DV.bi===5,boss1=()=>DV.boss;
 const WSET=[['mine','mine','tools','vein'],['shelf','vines','shelf','spore'],['icicle','icicle','block'],['forge','forge','vein'],['niche','grate','vines','banner'],['rune','banner','rune','grate'],['roots','roots','vines'],['crys','crys','vein']];
 const WART=[];function wallArt(tsel){const{bi,boss,op,S,W,at3,H}=DV,set=boss?WSET[bi].concat('banner','banner','banner'):WSET[bi],last=WART;last.length=0;
  const put=(kd,X,Z,h)=>{last.push([X,Z,kd]);const b=at3(S(X,Z),X,0,Z,0),wg=W(X,Z),g1=at3(wg,X,0,Z,0),g=(a,y,c,w,hh,d,col)=>g1(a,y,c,w,hh,d,col,4),L=(a,y,c,k,r,g)=>LTS.push({x:X+a,z:Z+.45,y,dx:0,dz:1,c,k,r,g:g||0});g.G=wg;WFT[kd](b,g,h,L,X,Z)};if(boss)put('lair',wx(N/2),wx(N/2-7)-1,H[(N/2-8)*N+N/2]);
  for(let z=1;z<N;z++)for(let x=1;x<N-1;x++){if(op(x,z)!==1||op(x,z-1)||op(x-1,z-1)||op(x+1,z-1)||!op(x-1,z)||!op(x+1,z))continue;const X=wx(x),Z=wx(z)-1;if(tsel.some(s=>s.t[2]===-1&&Math.abs(s.p.x-X)<2.2&&Math.abs(s.p.z-1-Z)<.5)||last.some(q=>Math.abs(q[0]-X)<(q[2]==='lair'?4:3.9)&&Math.abs(q[1]-Z)<1)||Math.random()>.62)continue;put(pick(set),X,Z,H[(z-1)*N+x])}}
