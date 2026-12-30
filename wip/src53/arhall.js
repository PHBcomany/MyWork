 // ===== Арена: круглое поле, трибуны, ворота и зрители =====
 // поле лежит вокруг нуля, запад (−x) у синих, восток (+x) у красных. Всё неподвижное собрано в восемь секторов
 const ANR=13,ANRB=16,ANBL=0x3f6fd6,ANRD=0xc9402c,ANGL=0xe9b961;
 const ANE={blue:["............",".....yyy....","...yyyy.....","..yyyy......","..yyy...ww..",".yyyy...ww..",".yyyy.......","..yyy.......","..yyyy......","...yyyyy.y..",".....yyyy...","............"],
  red:[".....r......","....rr......","....rrr.r...","..r.rrrrr...","..rrrrrrr...","..rryyrrr...",".rryyyyrr...",".rrywwyyrr..",".rrywwwyrr..","..rrwwyyr...","...rryyrr...",".....rr....."]};
 const ANP={blue:{y:0xffe08a,w:0xfff6d8},red:{r:0xff8a2a,y:0xffd860,w:0xfff6c8}};
 // свою сторону каждый видит синей: ANX=1, если герой выходит из восточных ворот
 let ANX=0;
 const anH=(x,y,s)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177)|0;h=Math.imul(h^h>>>13,1103515245);return((h^h>>>16)>>>0)/4294967296};
 const anSm=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,p=a*a*(3-2*a),q=b*b*(3-2*b);return(anH(i,j,s)*(1-p)+anH(i+1,j,s)*p)*(1-q)+(anH(i,j+1,s)*(1-p)+anH(i+1,j+1,s)*p)*q};
 // пол: песок с граблями, каменное кольцо у стены, в середине мозаика из синей и красной половин. Кисть 6 см
 const anFM={};function anFloorM(R){if(anFM[R*2+ANX])return anFM[R*2+ANX];const Z=512,K=16,cv=document.createElement('canvas');cv.width=cv.height=Z;const x=cv.getContext&&cv.getContext('2d'),m=new THREE.MeshLambertMaterial({color:0xffffff});if(!x||!x.createImageData)return anFM[R*2+ANX]=m;
  const im=x.createImageData(Z,Z),D=im.data,M=R>14?5.4:4.7,q=M-.95,W=R-1.55,nS=Math.round(2*PI*(R-.75)/1.15),nL=Math.round(2*PI*(M-.58)/.62),hex=c=>[c>>16&255,c>>8&255,c&255],
   SA=[[0xa47a4c,0xb18956,0xbd9763,0xc8a470]].map(l=>l.map(hex))[0],ST=[0xa99a86,0x9c8d7a,0xb5a792,0xa3907a].map(hex),BL=[0x2f57b0,0x3a68c8,0x2a4c9e,0x4a7ad8].map(hex),RD=[0xa8332a,0xc04234,0x962a24,0xd05440].map(hex),GD=[0xd9a441,0xe9b961,0xc89234].map(hex),DK=[0x2a2c38,0x333646,0x24252f].map(hex),GR=[0x9ab04a,0xb8c45a].map(hex);
  const pic=(rows,X,Y,cx,cy)=>{const i=Math.floor((X-cx)*K/3+6),j=Math.floor((Y-cy)*K/3+6);return i>=0&&j>=0&&i<12&&j<12?rows[j][i]:'.'};
  for(let j=0;j<Z;j++)for(let i=0;i<Z;i++){const X=(i+.5)/K-Z/K/2,Y=(j+.5)/K-Z/K/2,r=Math.hypot(X,Y),a=Math.atan2(Y,X)+PI,o=(j*Z+i)*4;let c,f=1;
   if(r>W){// каменные плиты вдоль стены
    const row=r>R-.8?1:0,rr=row?r-(R-.8):r-W,h=row?.95:.75,n=row?nS:nS-6,t=a/(2*PI)*n+(row?.5:0),k=Math.floor(t),u=(t-k)*2*PI*r/n,L=2*PI*r/n;c=ST[anH(k%n,row,3)*4|0];f=.86+.2*anH(k%n,row,9)+.07*(anH(i>>1,j>>1,5)-.5);if(u<.07||rr<.07)f*=.55;else if(u<.13||rr<.13)f*=1.12;else if(L-u<.07||h-rr<.07&&row===0)f*=.82;if(anH(i>>1,j>>1,77)<.02)f*=.8;if(r<W+.07)f*=.8}
   else if(r>W-.22){const n=Math.round(2*PI*W/.3),t=a/(2*PI)*n,k=Math.floor(t);c=k%3?DK[k%2]:GD[1];f=t-k<.16?.6:1}
   else if(r<M){const rim=M-r;
    if(rim<.2){const n=Math.round(2*PI*M/.42),t=a/(2*PI)*n,k=Math.floor(t);c=ST[k%4];f=(t-k<.12?.6:1.12)*(rim<.06?.8:1)}
    else if(rim<.28||rim>.88&&rim<.95){c=GD[(i>>1^j>>1)&1];f=1}
    else if(rim<.88){// венок: пары золотых листьев бегут по кругу
     const t=a/(2*PI)*nL,k=Math.floor(t),s=t-k,v=(rim-.58)/.3,e=Math.abs(Math.abs(v)-s*.8);c=DK[anH(i>>1,j>>1,1)*3|0];if(Math.abs(v)<.12){c=GD[2]}else if(s>.08&&e<.34*Math.sin(Math.min(1,s*1.05)*PI)){c=v>0?GD[1]:GR[k%2];f=e<.1?1.12:.95}}
    else{// волна делит середину: синие с запада, красные с востока
     const d1=Math.hypot(X,Y-q/2)-q/2,d2=Math.hypot(X,Y+q/2)-q/2,blue=d1<0?1:d2<0?0:X<0,ed=X>=0&&Y>=0?Math.abs(d1):X<=0&&Y<=0?Math.abs(d2):Math.min(Math.abs(d1),Math.abs(d2),9),w=X>=0&&Y>=-.05||X<=0&&Y<=.05?ed:9;
     const ri=Math.floor(r/.26),nk=Math.max(5,Math.round(2*PI*(ri+.5)*.26/.3)),t=a/(2*PI)*nk+anH(ri,0,8),k=Math.floor(t),jn=(t-k)*2*PI*r/nk<.055||r/.26-ri<.2;
     {const own=blue?!ANX:!!ANX;c=(own?BL:RD)[anH(ri,k%nk,blue?11:12)*4|0];f=(.9+.16*anH(ri,k,4))*(jn?.7:1);
     const p=pic(ANE[own?'blue':'red'],X,Y,blue?-q*.5+.02:q*.5,blue?q*.03:-q*.03);if(p!=='.'){c=hex(ANP[own?'blue':'red'][p]);f=jn?.86:1}}
     if(w<.1){c=GD[1];f=jn?.85:1.05}
     if(r<1.5){// пятиконечная звезда в медальоне
      const g=2*PI/5,b=Math.abs(((Math.atan2(X,-Y)%g)+g*1.5)%g-g/2),R1=1.2,x2=.52*Math.cos(g/2),y2=.52*Math.sin(g/2),px=r*Math.cos(b),py=r*Math.sin(b),S5=(x2-R1)*py-y2*(px-R1)>0;
      if(r>1.36){c=GD[(i>>1^j>>1)&1];f=1}else{c=DK[anH(i>>1,j>>1,2)*3|0];f=1;if(S5){c=GD[1];f=(b*r<.05?1.1:.92)+anH(i>>1,j>>1,3)*.1}}}}}
   else{// песок: мягкие пятна, следы граблей по кругу, камешки, у ворот натоптано
    let v=anSm(X*.42+40,Y*.42+40,2)*.62+anSm(X*1.5+9,Y*1.5+9,6)*.38;const g=(r*1.15+anSm(X*.3+7,Y*.3+3,21)*1.6)%1;if(g<.13&&anSm(a*r*.55,r,31)>.34)v-=.17;else if(g<.24&&anSm(a*r*.55,r,31)>.34)v+=.1;if(Math.abs(Y)<1.5+anSm(X*.8+3,1,14)*.7&&Math.abs(X)>M)v-=.1;
    v+=(anH(i>>1,j>>1,17)-.5)*.13;c=SA[Math.max(0,Math.min(3,v*4.4|0))];f=.97+.06*anH(i,j,18);const e=anH(i>>1,j>>1,23);if(e<.004){c=ST[1];f=.9}else if(e<.006)f=.7}
   const s=1-.3*Math.max(0,Math.min(1,(r-(R-1.7))/1.7));D[o]=Math.min(255,c[0]*f*s);D[o+1]=Math.min(255,c[1]*f*s);D[o+2]=Math.min(255,c[2]*f*s);D[o+3]=255}
  x.putImageData(im,0,0);const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;m.map=t;return anFM[R*2+ANX]=m}
 // зритель: рубаха белая, её красит цвет каждого, всё остальное своего цвета. k: 0 смотрит, 1 руки вверх, 2 с флажком
 const ANCG=[];function anMan(k){if(ANCG[k])return ANCG[k];const v=VB(),W=0xffffff,S=[0xe0a878,0xc98e60,0xecbc90][k],H=[0x4a3020,0x2c2226,0xa87838][k];
  v.b(-3,0,-1,6,2,5,0x4a3a34).b(-3,2,-2,6,5,4,W).b(-2,7,-1,4,1,2,S).b(-2,8,-2,4,4,4,S).b(-2,11,-2,4,2,4,H).b(-2,9,-3,4,3,1,H).s(-1,9,2,0x2a1a14).s(1,9,2,0x2a1a14);
  if(k===1)v.b(-4,5,-1,1,2,2,W).b(-5,7,-1,1,4,2,W).b(-5,11,-1,1,1,2,S).b(3,5,-1,1,2,2,W).b(4,7,-1,1,4,2,W).b(4,11,-1,1,1,2,S);
  else{v.b(-4,3,-1,1,4,2,W).b(-4,2,0,1,1,2,S);if(k===2)v.b(3,5,-1,1,2,2,W).b(4,6,-1,1,3,2,W).b(4,9,-1,1,1,2,S).b(4,10,0,1,8,1,0x7a5230).b(5,14,0,5,4,1,0xf2f2f2).b(5,15,0,1,1,1,0xf2f2f2);else v.b(3,3,-1,1,4,2,W).b(3,2,0,1,1,2,S)}
  const g=vgeoM(v,1/10),c=g.attributes.color,n=c.count,A=new Float32Array(n);for(let i=0;i<n;i++)A[i]=Math.abs(c.getX(i)-c.getZ(i))<.02&&c.getX(i)>.45?1:0;g.setAttribute('aM',new THREE.BufferAttribute(A,1));return ANCG[k]=g}
 const ANU={t:{value:0},c:{value:0}};let ANCM=null;const anCrowdM=()=>{if(ANCM)return ANCM;const m=new THREE.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uT=ANU.t;s.uniforms.uC=ANU.c;
   s.vertexShader='attribute float aM;uniform float uT,uC;\n'+s.vertexShader.replace('#include <color_vertex>','vColor=vec3(1.);\n#ifdef USE_COLOR\nvColor*=color;\n#endif\n#ifdef USE_INSTANCING_COLOR\nvColor*=mix(vec3(1.),instanceColor,aM);\n#endif')
    .replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=fract(instanceMatrix[3][0]*.37+instanceMatrix[3][2]*.73);float hp=abs(sin(uT*(4.+ph*2.5)+ph*6.28));transformed.y+=hp*(.02+uC*(.12+.26*ph));transformed.x+=sin(uT*(1.3+ph)+ph*9.)*.03*transformed.y;\n#endif');
   THREE.Material.prototype.onBeforeCompile.call(m,s)};m.customProgramCacheKey=()=>'crowd';return ANCM=m};
 let ANH=null;
 function anDrop(){if(!ANH)return;const H=ANH;ANH=null;if(H.g.parent)H.g.parent.remove(H.g);H.g.traverse(o=>{if(o.isInstancedMesh&&o.dispose)o.dispose();if(o.geometry&&!o.userData.keep)o.geometry.dispose()})}
 function anHall(R){if(ANH&&ANH.R===R&&ANH.q===GFXT&&ANH.x===ANX)return ANH;anDrop();const LO=GFXT==='low',G=new THREE.Group(),n=R>14?40:32,st=2*PI/n,B8=[];for(let i=0;i<8;i++)B8.push(HB(0));const gt=n/2,Y=[0,1,0],rows=LO?5:6,r0=R+.78,dr=1.02,up=.7;
  const S1=[0xb7a184,0xab9477,0xc2ad8f],S2=0x8f7a62,S3=0xb9a789,WD=0x8a5f38,PL=0x6e2f44,hgt=a=>{const s=Math.sin(a);return s>.55?1.15:s>.1?1.55:2.05};
  const put=(b,a,r,y,lu,lv,lw,col,k,m,o,du)=>{const s=Math.sin(a),c=Math.cos(a);du=du||0;return b.ob([c*r-s*du,y,s*r+c*du],[-s,0,c],Y,[-c,0,-s],lu,lv,lw,col,k==null?0:k,Object.assign({m:m||63},o||{}))};
  const seats=[];
  for(let i=0;i<n;i++){const a=i*st,b=B8[Math.floor(((i+.5)/n*8+.5)%8)],T=2*Math.tan(st/2),H=hgt(a),e=(i&1)*.008,dg=Math.min(i,n-i),dw=Math.abs(i-gt),gate=dg<2||dw<2,near=dg<=1||dw<=1,col=i%2?S1[0]:S1[1],nor=Math.abs(i-n*.75)<2.5,tk=(Math.cos(a)<0)!==!!ANX?'blue':'red',team=tk==='blue'?ANBL:ANRD;
   if(!gate){// стена, цоколь, карниз и полотнище на ней
    put(b,a,R+.36,H/2,T*(R+.7)+.02,H,.66,col,0,1|16);put(b,a,R+.3,.16,T*(R+.64)+.02,.32,.8,S2,0,1|16);put(b,a,R+.34,H+.09,T*(R+.8)+.02,.2+e,.9,S3,4,1|2|16);
    if(nor){}else if(i%2===0){const h=H-.42;put(b,a,R-.005,H-.1-h/2,1.02,h,.05,team,4,1|4|8|32);put(b,a,R-.02,H-.13,1.16,.1,.09,ANGL,4,1|4|8|16|32);put(b,a,R-.02,H-.1-h,1.02,.07,.07,ANGL,4,1|4|8|32);if(H>1.4){const s=Math.sin(a),c=Math.cos(a);b.emb([c*(R-.035),H-.18-h/2,s*(R-.035)],[-s,0,c],Y,[-c,0,-s],ANE[tk],ANP[tk],.92)}}
    // ряды: ступень, скамья и просвет под ней
    for(let j=0;j<rows;j++){const r=r0+j*dr,y=H+j*up,L=T*(r+dr);put(b,a,r+dr/2,y-up/2+.0+e,L+.02,up,dr,S1[(i+j)%3],0,1|16,{k:.92,a0:.72});
     if(i%4===1){for(let s=1;s<3;s++)put(b,a,r-.16*(3-s)*1.1+.0,y-up+s*.235-.117,1.05,.235,.34,S3,0,1|16|4|8)}// лестница
     else{put(b,a,r+.62,y+.3,L*.955,.09,.44,i%2?WD:0x7d5431,2,1|4|8|16);put(b,a,r+.66,y+.13,L*.93,.26,.3,0x4a3626,4,1|4|8);const N=2;for(let s=0;s<N;s++)if(!nor||j>2)seats.push([a+((s+.5)/N-.5)*st*.86,r+.6,y+.35,i,j,s])}}
    {const r=r0+rows*dr,y=H+(rows-1)*up;put(b,a,r+.3,y+.72,T*(r+.6)+.02,1.44,.6,col,0,1|2,{k:.95});put(b,a,r+.3,y+1.52,T*(r+.75)+.02,.2+e,.86,S3,4,1|2|16);put(b,a,r-.03,y+.62,T*r*.5,.8,.06,0x3a2c26,4,1);if(i%4===2){put(b,a,r+.3,y+3,.1,2.8,.1,0x6a4a30,2);put(b,a,r+.3,y+3.75,1.25,.72,.05,team,4,63,{},.68);put(b,a,r+.3,y+4.44,.2,.2,.2,ANGL,4)}}}
   // пилястра на стыке сегментов
   const a2=a+st/2,g2=dg<2&&i!==1||dw<2&&i!==gt+1;if(!(dg<2&&i!==1&&i!==n-2)&&!(dw<2&&i!==gt+1&&i!==gt-2)||0){const H2=Math.max(H,hgt(a+st));put(b,a2,R+.26,H2/2+.12,.5,H2+.24,.92,S1[2],0,1|4|8|16);put(b,a2,R+.22,H2+.3,.66,.16,1.06,S3,4,1|4|8|16|32);put(b,a2,R+.2,.24,.62,.48,1.04,S2,0,1|4|8|16)}}
  // ворота на запад и восток: две башни, арка, герб над ней
  const gates=[];for(const w of[1,0]){const a=w?PI:0,b=B8[w?4:0],s=0,c=w?-1:1,tk=!!w!==!!ANX?'blue':'red',tc=tk==='blue'?ANBL:ANRD,X=[0,0,c],W=[-c,0,0],bx=(u,r,y,lu,lv,lw,col,k,m,o)=>put(b,a,r,y,lu,lv,lw,col,k,m,o,u);
   for(const q of[-1,1]){bx(q*2.72,R+1.15,2.35,2.1,4.7,2.3,S1[q>0?0:1],0,1|4|8|16);bx(q*2.72,R+1.05,.25,2.34,.5,2.5,S2,0,1|4|8|16);bx(q*2.72,R+1.15,4.78,2.4,.26,2.6,S3,4);for(const p of[-.9,0,.9])bx(q*2.72+p,R+.05,5.2,.52,.62,.5,S1[2],0,1|2|4|8|16);for(const p of[-.9,.9])bx(q*2.72+p,R+2.2,5.2,.52,.62,.5,S1[2],0,1|4|8|16);
    bx(q*2.72,R-.03,2.9,1.15,2.7,.06,tc,4,1|4|8|32);bx(q*2.72,R-.05,4.28,1.34,.12,.12,ANGL,4,1|4|8|16|32);bx(q*2.72,R-.05,1.58,1.15,.09,.09,ANGL,4,1|4|8|32);b.emb([c*(R-.07),3,q*2.72*c],X,Y,W,ANE[tk],ANP[tk],1.05)}
   for(const q of[-1,1]){const rc=w?[0x2f55ae,0x3a66c8]:[0xa8372a,0xc04a38];for(let e=0;e<5;e++)bx(q*2.72,R+1.15,5.62+e*.3,1.75-e*.36,.3,1.95-e*.4,rc[e&1],1,1|2|4|8|16);bx(q*2.72,R+1.15,7.2,.2,.34,.2,ANGL,4)}
   bx(0,R+1.15,3.95,3.36,1.3,1.9,S1[0],0,1|16|32);for(let e=0;e<7;e++)bx(-1.44+e*.48,R+1.15,4.86,.44,.1,1.7,e%2?0xd8caa8:tc,4,1|2|4|8|16);bx(0,R+.1,3.38,3.36,.18,.3,S3,4,1|32);bx(0,R+1.1,4.7,3.4,.24,2.2,S3,4,1|16|32);for(const q of[-1,1]){bx(q*1.42,R+.3,3.05,.52,.5,.5,S3,0,1|4|8|32);bx(q*1.62,R+.3,1.5,.2,3,.5,S2,0,1|4|8)}
   bx(0,R+.13,4.05,1.1,1.1,.16,0x2a2c38,4,1|4|8|16|32);bx(0,R+.06,4.05,.9,.9,.1,tc,4,1);b.emb([c*(R-.0),4.05,0],X,Y,W,ANE[tk],ANP[tk],.8);
   bx(0,R+2.6,1.6,3.4,3.4,.1,0x0c090c,4,1);bx(-1.66,R+1.5,1.6,.06,3.3,2.2,0x1a1416,4,8|4);bx(1.66,R+1.5,1.6,.06,3.3,2.2,0x1a1416,4,8|4);
   for(const i of w?[gt-1,gt,gt+1]:[n-1,0,1]){const A=i*st,T=2*Math.tan(st/2),H=2.05;for(let j=2;j<rows;j++){const r=r0+j*dr+.55,y=H+j*up+1.1;if(y<4.6&&r<R+2.4)continue;put(b,A,r+dr/2,y-up,T*(r+dr)+.04,up*2,dr,S1[(i+j)%3],0,1|16,{k:.9});for(let s=0;s<2;s++)if(r>R+2.6)seats.push([A+((s+.5)/2-.5)*st*.8,r+.5,y+.12,i,j,s])}}
   // створка из досок уходит вверх
   const d=HB(0);for(let i=0;i<7;i++)d.box(-1.38+i*.46,1.55,0,.45,3.1,.16,i%2?0x7a5230:0x6c4728,2,{m:1|2|4|8|32});for(const y of[.5,1.6,2.7]){d.box(0,y,.1,3.2,.2,.07,0x3a3a44,4,{m:1|16|32});for(let i=0;i<7;i++)d.box(-1.38+i*.46,y,.15,.1,.1,.05,ANGL,4,{m:1|4|8|16|32})}const dm=d.mesh(dhouse());dm.position.set(c*(R+.5),0,0);dm.rotation.y=w?PI/2:-PI/2;G.add(dm);gates.push(dm)}
  // царская ложа на севере: помост, навес и трон
  {const b=B8[6],z=-(R+.1),H=2.05;b.box(0,H+.02,z-1.3,9.6,.34,2.9,S3,4).box(0,H-.35,z+.02,9.6,.12,.2,ANGL,4);for(let i=-4;i<=4;i++)b.box(i*1.14,H+.52,z+.02,.16,.72,.16,S3,4);b.box(0,H+.94,z+.02,9.5,.14,.28,ANGL,4);
   for(const s of[-1,1]){b.box(s*3.1,H+1.75,z-.2,.2,3.2,.2,ANGL,4).box(s*3.1,H+1.95,z-2.5,.2,3.4,.2,ANGL,4);b.box(s*3.9,H-1,z+.13,1.3,1.75,.06,PL,4).box(s*3.9,H-1.9,z+.15,1.3,.09,.08,ANGL,4)}
   for(let i=0;i<8;i++)b.ob([-2.95+i*.843,H+3.5,z-1.35],[1,0,0],[0,.98,-.2],[0,.2,.98],.843,.1,2.7,i%2?0xf0e2c4:PL,4);for(let i=0;i<8;i++)b.box(-2.95+i*.843,H+3.05,z-.03,.7,.42,.07,i%2?0xf0e2c4:PL,4);b.box(0,H+3.27,z-.02,6.8,.12,.14,ANGL,4);
   b.box(0,H-1.02,z+.13,2.5,1.75,.06,PL,4).box(0,H-1.92,z+.15,2.5,.09,.08,ANGL,4).box(0,H-.12,z+.15,2.7,.12,.12,ANGL,4);b.emb([0,H-1,z+.17],b.X,b.Y,b.Z,["............","y....y....y.","yy..yyy..yy.","yyy.yyy.yyy.","yyyyyyyyyyy.","yyyyyyyyyyy.",".yryyryyry..",".yyyyyyyyy..","............",".yyyyyyyyy..",".yyyyyyyyy..","............"],{y:ANGL,r:0xc9402c},1.4);
   b.box(0,H+.75,z-1.9,1.5,1.1,.9,PL,4).box(0,H+1.7,z-2.3,1.7,2.1,.24,0x7a5230,2).box(0,H+1.75,z-2.16,1.2,1.5,.08,PL,4).box(0,H+2.85,z-2.3,1.9,.2,.32,ANGL,4);for(const s of[-1,1])b.box(s*.82,H+1.15,z-1.85,.24,.3,1,ANGL,4).box(s*.82,H+3.05,z-2.3,.26,.3,.3,ANGL,4)}
  for(const b of B8)if(b.size){const m=b.mesh(dhouse());m.castShadow=GFXT==='high';m.receiveShadow=true;m.userData._cr=1e9;G.add(m)}
  // пол и тёмная земля за трибунами
  {const g=new THREE.CircleGeometry(R+.55,72);g.rotateX(-PI/2);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/32+.5,.5-p.getZ(i)/32);const f=new THREE.Mesh(g,anFloorM(R));f.receiveShadow=true;f.userData._cr=1e9;G.add(f);const o=new THREE.Mesh(new THREE.RingGeometry(R+.4,90,48,1),new THREE.MeshLambertMaterial({color:0x4a3a40}));o.geometry.rotateX(-PI/2);o.position.y=-.04;o.userData._cr=1e9;G.add(o)}
  // колонны на поле: две целые с огнём, остальные обломаны. За ними можно укрыться от выстрела
  const pil=[],fl=[],np=R>14?6:4,rp=R>14?9.6:7.7;for(let i=0;i<np;i++){const a=(i+.5)/np*2*PI,x=Math.round(Math.cos(a)*rp*10)/10,z=Math.round(Math.sin(a)*rp*10)/10,b=HB(0),full=z<-3,h=full?2.35:[1.15,1.75,1.4][i%3],ob8=(y,w,hh,c,k)=>{b.box(0,y,0,w,hh,w*.62,c,k).box(0,y,0,w*.62,hh,w,c,k).ob([0,y,0],[.7071,0,.7071],Y,[-.7071,0,.7071],w*.98,hh,w*.6,c,k,{m:1|2|4|8|16}).ob([0,y+.004,0],[.7071,0,.7071],Y,[-.7071,0,.7071],w*.6,hh,w*.98,c,k,{m:1|2|4|8|16})};
   b.box(0,.14,0,1.5,.28,1.5,S2,0).box(0,.36,0,1.3,.18,1.3,S3,4);ob8(.45+h/2,.98,h,S1[1],0);ob8(.62,1.12,.18,S3,4);
   if(full){ob8(.45+h-.1,1.12,.16,S3,4);b.box(0,.45+h+.1,0,1.36,.24,1.36,S3,4).box(0,.45+h+.32,0,.9,.22,.9,0x3a3a44,4).box(0,.45+h+.46,0,.62,.1,.62,0xffb050,7);fl.push([x,.45+h+.45,z,1.5])}
   else{b.box(.12,.45+h+.12,-.1,.66,.26,.6,S1[0],0).box(-.2,.45+h+.05,.18,.36,.14,.4,S1[2],0);b.ob([1.05,.2,.5],[.8,0,.6],Y,[-.6,0,.8],.7,.4,.5,S1[1],0).ob([-.7,.13,1.05],[.6,0,-.8],Y,[.8,0,.6],.42,.26,.34,S1[2],0).ob([-1.02,.1,-.4],[.9,0,.43],Y,[-.43,0,.9],.3,.2,.3,S1[0],0)}
   const m=b.mesh(dhouse());m.position.set(x,0,z);G.add(m);pil.push([x,z,.74])}
  // огни на стене и у ворот
  for(const s of[-1,1])for(const q of[-1,1])fl.push([s*(R+.05),5.05,q*2.72,0]);for(let i=0;i<n;i+=4){const a=(i+2.5)*st,H=hgt(a);if(Math.sin(a)>.55||Math.abs(Math.cos(a))>.96)continue;const b=HB(0),x=Math.cos(a)*(R+.2),z=Math.sin(a)*(R+.2),y=Math.max(hgt(a-st/2),hgt(a+st/2))+.38;b.box(0,.16,0,.42,.32,.42,0x3a3a44,4).box(0,.38,0,.74,.16,.74,0x4a4a56,4).box(0,.48,0,.54,.08,.54,0xffb050,7);const m=b.mesh(dhouse());m.position.set(x,y,z);G.add(m);fl.push([x,y+.46,z,1.15])}
  const flames=[];for(const[x,y,z,s]of fl){if(!s)continue;const f=propM('flame');f.castShadow=f.receiveShadow=false;f.scale.setScalar(s);f.position.set(x,y,z);f.userData.s=s;f.userData._cr=1e9;G.add(f);flames.push(f)}
  {const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),GLM,flames.length),m=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.atan2(14,9.5),0,0)),v=new V3(),z=new V3(),c=new THREE.Color(0xff9a40);flames.forEach((f,i)=>{m.compose(v.set(f.position.x,f.position.y+.35,f.position.z),q,z.setScalar(f.userData.s*2.6));im.setMatrixAt(i,m);im.setColorAt(i,c)});im.userData.nolit=1;im.renderOrder=5;im.userData._cr=1e9;im.frustumCulled=false;G.add(im)}
  // зрители: на первых рядах гуще, с каждой стороны свои цвета
  const cap=LO?90:GFXT==='mid'?200:320,CL3=[[],[],[]],bcl=[0x4a78d8,0x6a94e0,0x3a5aa8,0x8aa8d8],rcl=[0xd8503a,0xe07a4a,0xa8382c,0xd89a5a],ncl=[0xe8dcc0,0x7a9a58,0xc8a050,0x8a6a9a,0x5a8a90];
  seats.sort((p,q)=>p[4]-q[4]);const den=Math.min(.86,cap/Math.max(1,seats.length)*1.02);let cnt=0;for(const s of seats){if(anH(s[3]*7+s[5],s[4],41)>den+(s[4]<2?.12:0)||cnt>=cap)continue;cnt++;const k=anH(s[3],s[4]*3+s[5],43);CL3[k<.5?0:k<.8?1:2].push(s)}
  CL3.forEach((L,k)=>{if(!L.length)return;const im=new THREE.InstancedMesh(anMan(k),anCrowdM(),L.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new V3(),z=new V3(),c=new THREE.Color();L.forEach((s,i)=>{const[a,r,y,x,j,e]=s,cs=Math.cos(a),h=anH(x+e*50,j,47);q.setFromEuler(new THREE.Euler(0,Math.atan2(-cs,-Math.sin(a))+(h-.5)*.5,0));m.compose(v.set(cs*r,y,Math.sin(a)*r),q,z.setScalar(.92+h*.2));im.setMatrixAt(i,m);const P0=Math.abs(cs)<.3||h<.3?ncl:cs<0?bcl:rcl;im.setColorAt(i,c.setHex(P0[anH(x,j+e*9,53)*P0.length|0]))});im.frustumCulled=false;im.userData._cr=1e9;im.userData.dyn=1;im.userData.keep=1;im.castShadow=false;G.add(im)});
  return ANH={R,x:ANX,q:GFXT,g:G,gates,flames,pil,door:0,n:cnt}}
 // свет арены: золотой вечер. Огни подземелья гаснут, низкое солнце светит с юго-запада и тянет длинные тени
 let ANS=null,anLit=0;
 function anLight(on){if(on){if(!ANS){ANS=new THREE.DirectionalLight(0xffc98c,.86);ANS.shadow.mapSize.set(1024,1024);Object.assign(ANS.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:60});sc.add(ANS);sc.add(ANS.target)}
   ANS.castShadow=GFXT!=='low';ANS.visible=true;tl.forEach(l=>{l.visible=false;l.intensity=0;l.userData.s=null});LTS=[];const c=0x3b2a38;sc.background.setHex(c);sc.fog.color.setHex(c);sc.fog.density=.0125;hemi.color.setHex(0xffe6cc);hemi.groundColor.setHex(0x6a4c4a);hemi.intensity=.66;plight.intensity=.35;anLit=1}
  else if(anLit){anLit=0;if(ANS)ANS.visible=false;tl.forEach((l,i)=>l.visible=i<TLN());plight.intensity=1.4}}
 const anSun=()=>{if(!ANS)return;const x=Math.round(P.pos.x*4)/4,z=Math.round(P.pos.z*4)/4;ANS.position.set(x-13,17,z+11);ANS.target.position.set(x,0,z)};
 // что живёт само: огни, зрители, створки
 function anAmb(dt){const H=ANH;if(!H)return;ANU.t.value+=dt;H.flames.forEach((f,i)=>{const k=f.userData.s;f.scale.y=k*(1+Math.sin(T*12+i)*.12+Math.sin(T*7.3+i*2)*.07);f.rotation.y=Math.sin(T*2.6+i)*.5});H.gates.forEach(g=>{const y=H.door*3.05;g.position.y+=(y-g.position.y)*Math.min(1,dt*3.2);g.visible=g.position.y<2.95})}
