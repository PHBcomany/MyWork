# p5: комната стала светлой (стену закрывал тёмный щит), занавески и картина, звуки, цвет пламени, перезапуск
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# ---- тёмный щит за дверью виден только снаружи: внутри он закрывал стену с окном ----
rep("b(0,.045,-.62,12.2,.1,8.8,0x7a5230,2,16);b(0,1.6,-4.7,12,3.2,.1,0x3a2a22,3,1);","b(0,.045,-.62,12.2,.1,8.8,0x7a5230,2,16);")
rep("  // проём двери и открытая створка\n","  b(0,1.6,-4.5,12,3.2,.1,0x3a2a22,3,1);\n  // проём двери и открытая створка\n")
# ---- окно комнаты: занавески подхвачены лентой, за стеклом небо ----
a="for(let i=0;i<3;i++)b(-2.52+s*(1.02+i*.13),2.12,-4.7+(i%2)*.04,.13,1.5,.09,hv(0x9a3440,.05),3);b(-2.52+s*1.15,1.95,-4.63,.44,.08,.06,GDL,4)}b(-2.52,2.18,-4.79,.07,1.12,.08,TBL,2);b(-2.52,2.93,-4.68,3,.07,.07,IR,4);"
c="""for(let i=0;i<6;i++){const x=-2.52+s*(1.44-i*.13),z=-4.7+(i%2)*.045,c=sd(0x9a3440,i%2?1:.84),y0=i<2?1.36:[2.1,2.22,2.39,2.6][i-2];b(x,(y0+2.92)/2,z,.13,2.92-y0,.1,hv(c,.03),4);if(i===2||i===3){const h=[1.9,1.7][i-2];b(x,(1.36+h)/2,z,.13,h-1.36,.1,hv(c,.03),4)}if(i<4)b(x,1.4,z+.005,.132,.05,.1,GDL,4)}b(-2.52+s*1.375,2.02,-4.635,.27,.1,.13,GDL,4);b(-2.52+s*1.62,2.95,-4.68,.13,.13,.13,GDL,4)}b(-2.52,2.18,-4.79,.07,1.12,.08,TBL,2);b(-2.52,2.95,-4.68,3.2,.07,.07,IR,4);b(-2.52,1.5,-4.74,2.3,.07,.2,TBL,2);"""
rep(a,c)
rep("b(-2.52,2.18,-4.83,1.9,1.12,.04,GLS,6,1);for(const s of[-1,1]){b(-2.52,2.18+s*.62","for(const s of[-1,1]){b(-2.52,2.18+s*.62")
# ---- над камином картина ----
i=s.index("b(x,F+2.62,-4.58,.62,.74,.08,0x35609f,4);b(x,F+2.62,-4.53,.4,.5,.04,0xe8dcc0,4);");j=s.index("b(x+s*1.12,F+2.12,z+.2,.16,.12,.16,GDL,4)",i)
t=s[i:j];assert t.endswith("0xc8ccd6,4);"),t[-80:]
s=s[:i]+"""{const y=F+2.66,q=(lx,ly,w,h,c,d)=>b(x+lx,y+ly,-4.56+(d||0),w,h,.03,c,4,1);b(x,y,-4.59,1.36,.94,.06,0x6a4226,2,31);for(const s of[-1,1]){b(x,y+s*.43,-4.55,1.3,.07,.07,GDL,4);b(x+s*.62,y,-4.55,.07,.93,.07,GDL,4)}
   q(0,.2,1.17,.4,0x9fd3ee);q(0,-.03,1.17,.14,0xf6d9a8);q(.34,.2,.17,.17,0xffe28a,.004);q(-.3,.28,.3,.07,0xffffff,.004);q(-.2,.22,.24,.06,0xffffff,.004);
   for(const[lx,w0,h,c]of[[-.3,.62,.42,0x6f7fa6],[.12,.5,.32,0x8492b6]])for(let k=0;k<4;k++)q(lx,-.1+h*(k+.5)/4,w0*(1-k/4.6),h/4+.004,k===3?0xf4f8ff:c,.006+k*.001);
   q(0,-.17,1.17,.12,0x6fae5a,.014);q(0,-.27,1.17,.14,0x4f8f44,.016);q(.3,-.12,.13,.2,0xb8ac98,.018);q(.3,.02,.19,.07,0xc05a3a,.02);q(.3,.08,.1,.06,0xc05a3a,.02);q(.3,-.14,.04,.07,0xffd070,.022);q(-.2,-.3,.34,.06,0x5fb4d8,.02);q(-.08,-.25,.24,.05,0x5fb4d8,.02);for(const k of[-.46,-.38,.5])q(k,-.17,.07,.17,0x2f6a3a,.02)}for(const s of[-1,1]){"""+s[j:]
# ---- стойка у входа: клинки без перекладин ----
rep("b(x+.1,F+.48,q,.07,.05,.24,GDL,4);b(x+.1,F+.38,q,.05,.16,.05,0x5a3a22,4)","b(x+.1,F+.46,q,.075,.07,.085,GDL,4);b(x+.1,F+.36,q,.05,.16,.05,0x5a3a22,4);b(x+.1,F+.27,q,.07,.05,.07,GDL,4)")
# ---- окна дома: одна стойка посередине, без перекладины ----
rep("q(0,0,.07,.07,h,.07,TBL,2);q(0,h*.12,.07,w,.06,.07,TBL,2);","q(0,0,.07,.07,h,.07,TBL,2);")
# ---- небо в окне: днём облака и солнце, ночью звёзды и месяц ----
rep(" // дым из трубы, фонари у крыльца\n",""" // небо в окне комнаты: рисуется заново, только когда заметно меняется свет дня
 const SKW=38,SKH=22,skc=document.createElement('canvas'),skt=new THREE.CanvasTexture(skc);skc.width=SKW;skc.height=SKH;skt.magFilter=THREE.NearestFilter;skt.minFilter=THREE.LinearFilter;skt.generateMipmaps=false;let SKN=-1;
 {const m=at(new THREE.Mesh(new THREE.PlaneGeometry(1.94,1.16),new THREE.MeshBasicMaterial({map:skt})),-2.52,2.18,-4.81);m.userData.dyn=1;ROOM.add(m)}
 function skyWin(){const n=sc.userData.dn?1-(sc.userData.dn.k-.44)/.56:0;if(Math.abs(n-SKN)<.04)return;SKN=n;const x=skc.getContext('2d');if(!x)return;const mx=(a,b,k)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),k).getHexString(),f=(c,X,Y,w,h,al)=>{x.globalAlpha=al==null?1:al;x.fillStyle=c;x.fillRect(X,Y,w,h);x.globalAlpha=1},du=Math.max(0,1-Math.abs(n-.5)*2.4);
  [[0x58a6e4,0x0a1030],[0x74b8ea,0x101a42],[0x94cbf0,0x182654],[0xb8dff4,0x223266],[0xdcf0f6,0x2e4078]].forEach((c,i)=>f(mx(c[0],c[1],n),0,i*4,SKW,5));if(du>0)[.18,.42,.62].forEach((a,i)=>f('#ff9a4a',0,9+i*3,SKW,3,a*du));
  if(n<.7){const a=1-n/.7;f('#fff0b0',27,2,6,6,.5*a);f('#ffe27a',28,3,4,4,a);for(const[X,Y,w]of[[4,5,9],[6,4,5],[16,8,10],[18,7,5],[2,10,5]])f('#ffffff',X,Y,w,1.6,.9*a)}
  if(n>.35){const a=(n-.35)/.65;for(const[X,Y]of[[3,2],[9,5],[14,1],[21,4],[35,9],[25,9],[6,9],[17,10],[36,2],[12,8]])f('#ffffff',X,Y,1,1,a*(X%2?.95:.6));f('#fff4cc',28,2,4,6,a);f('#fff4cc',27,3,6,4,a);f(mx(0x74b8ea,0x101a42,n),26,2,4,4,a)}
  for(let X=0;X<SKW;X++){const h=4+Math.round(Math.sin(X*.23+.6)*1.6+Math.sin(X*.61)*.7);f(mx(0x7fb87a,0x16263a,n),X,SKH-h-2,1,h+2);const g=2+Math.round(Math.sin(X*.31+2.2)*1.2);f(mx(0x4f9246,0x0f1c26,n),X,SKH-g,1,g)}
  for(const X of[5,8,31])for(let k=0;k<4;k++)f(mx(0x2f6a3a,0x0a141c,n),X-(k>>1),SKH-6+k,1+(k>>1)*2,1);skt.needsUpdate=true}
 // дым из трубы, фонари у крыльца
""")
rep("ROOM.visible=HOP<.99;","ROOM.visible=HOP<.99;if(inn)skyWin();")
rep(" const houseFx=(dt,T)=>{"," let skT=0;const houseFx=(dt,T)=>{")
rep("  for(const m of smoke){m.userData.t+=dt*.22;","  if(ROOM.visible&&(skT-=dt)<0){skT=2;skyWin()}\n  for(const m of smoke){m.userData.t+=dt*.22;")
# ---- звуки: сесть и встать, пламя меняет цвет ----
rep("  seal:()=>{[784,1175,1568,2349]","""  sit:()=>{noise('bandpass',540,1.2,.02,.17,.3,260);tone(146,'triangle',.01,.12,.1,116,.05);tone(236,'triangle',.02,.16,.035,204,.1)},
  flare:()=>{noise('bandpass',420,1.1,.05,.55,.4,1900);noise('lowpass',300,1,.02,.45,.35,90,.05);for(let i=0;i<7;i++)noise('highpass',rnd(2400,4600),.9,.002,.05,.18,null,rnd(.08,.5))},
  seal:()=>{[784,1175,1568,2349]""")
rep("sfx('jump')","sfx('sit')",2);rep("sfx('cast')","sfx('flare')")
# ---- пламя склепа зелёное, Бездны теней лиловое: в цвет своих факелов ----
rep("[0x4a9ae0,0x9ad8ff,0xf6fcff]][bi===1?1:bi===2||bi===7?2:0];ELL(h,0,2.4,0","[0x4a9ae0,0x9ad8ff,0xf6fcff],[0x2a9a4a,0x7aff9a,0xf0fff0],[0x6a2ad0,0xb46aff,0xf4e6ff]][[0,1,2,0,3,4,0,2][bi]||0];ELL(h,0,2.4,0")
# ---- после сбоя видеокарты: дать браузеру дописать сохранение ----
rep("'Видеокарта перезапустилась, игра открылась заново')}catch(e){}location.reload()}","'Видеокарта перезапустилась, игра открылась заново')}catch(e){}setTimeout(()=>location.reload(),400)}")
# ---- вещи двора в новой манере: колодец на холмике, сено, телега, бочки, знамёна ----
rd=lambda n:open('/tmp/qa/town/src47/'+n,encoding='utf-8').read()
rep(" lst:{f(v,h,g,r,c,bi){const T=TN([0x8d8678",rd('decor_r.js')+" lst:{f(v,h,g,r,c,bi){const T=TN([0x8d8678")
def cut(a,e):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(e,i)+len(e);t=s[i:j];s=s[:i]+s[j:];return t
print(len(cut(" const brl=(x,z,y=0)=>{const g=new THREE.Group();g.add(at(box(.56,.74,.56,M(0x7a5232))","brl(-7.2,-3.55,.76);\n")),len(cut(" for(const[x,y,z]of[[7.6,0,-.6],[7.6,0,.3],[7.6,.5,-.15]])","sh(h);sc.add(h)}\n")),len(cut(" {const c=new THREE.Group();c.add(at(box(2,.14,1.2,M(0x7a5638)),0,.62,0)","sh(c);sc.add(c)}\n")),len(cut(" {const wl=new THREE.Group(),SCw=","sh(bn);sc.add(bn)}\n")))
rep(" const terG=[];for(const t of TER){"," const terG=[];for(const t of TER.slice(0,1)){")
rep(" // ===== Дом: каменный низ, фахверк, черепица."," // холмик у колодца: каменный край и та же трава, что на лужайке\n {const B=HB(),b=lb(B,0,0,0),e=(len,f)=>{let q=-len/2;while(q<len/2-.05){let l=rnd(.34,.62);if(len/2-q-l<.3)l=len/2-q;f(q+l/2,l-.02);q+=l}};for(const t of TER.slice(1)){const w=t[1]-t[0],d=t[3]-t[2],cx=(t[0]+t[1])/2,cz=(t[2]+t[3])/2,y=t[4]-.15,c=()=>hv(pick([0x9a9484,0x8a8478,0xa49c8a]),.07),p=gPlane(new THREE.PlaneGeometry(w-.2,d-.2),'grass',[w/4,d/4],0x3a5236,0);p.position.set(cx,t[4]+.004,cz);sc.add(p);b(cx,y-.02,cz,w-.2,.3,d-.2,0x6a5a42,4);\n   for(const s of[-1,1]){e(w,(q,l)=>b(cx+q,y+rnd(0,.035),cz+s*(d/2-.1),l,.33,.25,c(),0,31));e(d-.42,(q,l)=>b(cx+s*(w/2-.1),y+rnd(0,.035),cz+q,.25,.33,l,c(),0,31))}}const m=B.mesh();m.userData.dyn=1;sc.add(m)}\n // ===== Дом: каменный низ, фахверк, черепица.")
rep(" const banner=M(0xaa3333);banner.userData.mut=1;for(const x of[-1.95,1.95])up.add(at(box(.5,1.1,.04,banner),x,2.3,4.06));"," const WBN=[];for(const[x,y,z,k]of[[-1.95,1.98,4,.58],[1.95,1.98,4,.58],[1.7,1.36,-4.86,1]]){const m=at(new THREE.Mesh(new THREE.BufferGeometry()),x,y,z);m.scale.setScalar(k);m.userData.dyn=m.userData.keep=1;WBN.push(m);if(k<1)up.add(m)}")
rep("const rb=at(box(.9,1.3,.05,banner),1.72,2.2,-4.76);ROOM.add(rb,at(box(1.1,.08,.08,M(GOLD)),1.72,2.88,-4.74))}","ROOM.add(WBN[2])}")
rep("o.userData.dyn=1;banner.userData.mut=1;","o.userData.dyn=1;")
rep("banner.color.setHex(C.col);","for(const m of WBN){m.material=PRM;m.geometry=decG('wban',C.col)}")
rep("sg.position.set(6.2,DGY,18.6);sg.rotation.y=-.22;for(const o of[im,sg]){","sg.position.set(6.2,DGY,18.6);sg.rotation.y=-.22;const yd=new THREE.Mesh(decJoin([['well',10.4,.6,-3.5,0],['hayb',7.6,DGY,-.17,0],['wcart',9.6,DGY,1.8,-.2]]),PRM),bs=new THREE.Mesh(decG('brls'),PRM);bs.position.set(-7.22,DGY,-3.55);{const rm=new THREE.Mesh(decJoin([['rfern',-.37,2.475,-4.56,.4],['rjar',.47,2.475,-4.54,0],['rhour',4.37,2.18,-4.23,.3],['rbask',-5.58,2.205,-3.06,PI/2],['rplai',-5.58,2.205,-2.32,PI/2]]),PRM);rm.castShadow=rm.receiveShadow=true;rm.userData.dyn=rm.userData.keep=1;ROOM.add(rm)}for(const o of[im,sg,yd,bs]){")
rep("// часть из ровных брусков любого размера: стрелки и маятник.","// несколько неподвижных вещей одной сеткой. L: [вид,x,y,z,поворот]\nfunction decJoin(L){const A={position:[],normal:[],color:[]},I=[];let o=0;for(const[k,x,y,z,r]of L){const g=decG(k),c=Math.cos(r),s=Math.sin(r);for(const n in A){const a=g.attributes[n],q=a.array,w=a.itemSize,f=a.normalized?1/(2**(q.BYTES_PER_ELEMENT*8-(q instanceof Uint8Array||q instanceof Uint16Array?0:1))-1):1,O=A[n],p=n==='position'?1:0;for(let i=0;i<q.length;i+=w){const X=q[i]*f,Y=q[i+1]*f,Z=q[i+2]*f;if(n==='color')O.push(X,Y,Z,w>3?q[i+3]*f:1);else O.push(X*c+Z*s+p*x,Y+p*y,Z*c-X*s+p*z)}}for(const i of g.index.array)I.push(i+o);o+=g.attributes.position.count}const G=new THREE.BufferGeometry();for(const n in A)G.setAttribute(n,new THREE.Float32BufferAttribute(A[n],n==='color'?4:3));G.setIndex(I);G.computeBoundingSphere();G.userData.keep=1;return G}\n// часть из ровных брусков любого размера: стрелки и маятник.")
# ---- слабые устройства: травы во дворе меньше, цветы из слитых граней ----
rep("const fg=vgeo(VB().b(0,0,0,1,4,1,0x4a8a3a)","const fg=fgeo(VB().b(0,0,0,1,4,1,0x4a8a3a)")
rep("groundH=decGH;litMk();","groundH=decGH;litMk();LITT[0].im.count=Math.ceil(LITT[0].n*(GFXT==='low'?.6:1));")
# ---- сборка сеток быстрее вдвое: тот же результат до байта (проверяет geohash.js) ----
i=s.index("function vgeoM(v,s){const L=[...v.m.values()],lo=[1e9,1e9,1e9]");e="G.setIndex(I);G.computeBoundingSphere();return G}\n";j=s.index(e,i)+len(e);assert j-i<4600,j-i
s=s[:i]+'''function vgeoM(v,s){const L=[...v.m.values()],nq=L.length,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],X=[0,1,2].map(a=>{const o=new Int32Array(nq);let l=1e9,h=-1e9;for(let i=0;i<nq;i++){const t=o[i]=Math.round(L[i][a]);if(t<l)l=t;if(t>h)h=t}lo[a]=l;hi[a]=h;return o});
 const n=[0,1,2].map(a=>hi[a]-lo[a]+3),S=[n[1]*n[2],n[2],1],B=new Int32Array(n[0]*S[0]).fill(-1),A=new Int32Array(nq);for(let i=0;i<nq;i++){const t=A[i]=(X[0][i]-lo[0]+1)*S[0]+(X[1][i]-lo[1]+1)*S[1]+X[2][i]-lo[2]+1;B[t]=Math.floor(L[i][3])}
 const K=B.slice(),NB=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){const d=Math.abs(x)+Math.abs(y)+Math.abs(z);if(d===1||d===2)NB.push(x*S[0]+y*S[1]+z)}
 const near=(a,b)=>Math.abs((a>>16&255)-(b>>16&255))+Math.abs((a>>8&255)-(b>>8&255))+Math.abs((a&255)-(b&255))<84,T=new Int32Array(18),N=new Int32Array(18);
 for(let p=0;p<nq;p++){const i=A[p],c=B[i];let own=0,o=0;for(let d=0;d<18;d++){const e=B[i+NB[d]];if(e<0)o++;else if(e===c)own++}if(!o||own>2)continue;let k=0;for(let d=0;d<18;d++){const e=B[i+NB[d]];if(e<0)continue;let j=0;while(j<k&&T[j]!==e)j++;if(j===k){T[k]=e;N[k++]=0}N[j]++}let m=0;for(let j=1;j<k;j++)if(N[j]>N[m])m=j;if(k&&N[m]>=4&&near(c,T[m]))K[i]=T[m]}
 const P=[],Q=[],C=[],I=[],e=.012;
 // по каждой оси кубики разложены по слоям: слой без граней не просматривается, маска просматривается только там, где грани есть
 for(let a=0;a<3;a++){const u=(a+1)%3,w=(a+2)%3,W=n[u],H=n[w],M=new Int32Array(W*H),Xa=X[a],Xu=X[u],Xw=X[w],at=new Int32Array(n[a]+1),od=new Int32Array(nq);for(let i=0;i<nq;i++)at[Xa[i]-lo[a]+2]++;for(let k=1;k<=n[a];k++)at[k]+=at[k-1];{const q=at.slice();for(let i=0;i<nq;i++)od[q[Xa[i]-lo[a]+1]++]=i}
  for(const g of[1,-1]){const sh=a===0?.85:a===1?(g>0?.99:.6):g>0?.93:.79,dg=g*S[a];
  for(let k=1;k<n[a]-1;k++){let i0=1e9,i1=0,j0=1e9,j1=0;for(let t=at[k];t<at[k+1];t++){const q=od[t],r=A[q];if(B[r+dg]>=0)continue;const i=Xu[q]-lo[u]+1,j=Xw[q]-lo[w]+1;M[j*W+i]=K[r]+1;if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j}
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;){const c=M[j*W+i];if(!c){i++;continue}let x=1;while(M[j*W+i+x]===c)x++;let y=1;for(;j+y<=j1;y++){let f=0;while(f<x&&M[(j+y)*W+i+f]===c)f++;if(f<x)break}for(let q=0;q<y;q++)M.fill(0,(j+q)*W+i,(j+q)*W+i+x);
    const b=P.length/3,z=c-1,h=(k-1+lo[a]+(g>0?1:0))*s,u0=(i-1+lo[u]-e)*s,u1=(i-1+lo[u]+x+e)*s,w0=(j-1+lo[w]-e)*s,w1=(j-1+lo[w]+y+e)*s,R=Math.min(1,(z>>16&255)/255*sh),G=Math.min(1,(z>>8&255)/255*sh),L2=Math.min(1,(z&255)/255*sh),p1=g>0?u1:u0,r1=g>0?w0:w1,p3=g>0?u0:u1,r3=g>0?w1:w0;
    if(a===0){P.push(h,u0,w0,h,p1,r1,h,u1,w1,h,p3,r3);Q.push(g,0,0,g,0,0,g,0,0,g,0,0)}else if(a===1){P.push(w0,h,u0,r1,h,p1,w1,h,u1,r3,h,p3);Q.push(0,g,0,0,g,0,0,g,0,0,g,0)}else{P.push(u0,w0,h,p1,r1,h,u1,w1,h,p3,r3,h);Q.push(0,0,g,0,0,g,0,0,g,0,0,g)}
    C.push(R,G,L2,R,G,L2,R,G,L2,R,G,L2);I.push(b,b+1,b+2,b,b+2,b+3);i+=x}}}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.setIndex(I);G.computeBoundingSphere();return G}
'''+s[j:]
i=s.index("function noPlus(L){const has=");e="v.s(x+u[0]*i,Y,z+u[2]*i+w[2]*i*d,k)}}}}\n";j=s.index(e,i)+len(e);assert j-i<1400,j-i
s=s[:i]+'''function noPlus(L){let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;const rn=Math.round;for(const[v]of L)for(const q of v.m.values()){const x=rn(q[0]),y=rn(q[1]),z=rn(q[2]);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}if(x0>x1)return;
 const D=z1-z0+5,SX=(y1-y0+5)*D,ix=(x,y,z)=>(rn(x)-x0+2)*SX+(rn(y)-y0+2)*D+rn(z)-z0+2,B=new Uint8Array((x1-x0+5)*SX);for(const[v]of L)for(const q of v.m.values())B[ix(q[0],q[1],q[2])]=1;
 for(const[a,b,c]of PLD){const u=a?[0,0,1]:[1,0,0],w=b?[0,0,1]:[0,1,0],n=a*SX+b*D+c,p=u[0]*SX+u[2],t=w[1]*D+w[2],A=[];
  for(const[v]of L)for(const q of v.m.values()){const i=ix(q[0],q[1],q[2]);if(B[i+n]||!B[i+p]||!B[i-p]||!B[i+t]||!B[i-t]||B[i+p+n]||B[i-p+n]||B[i+t+n]||B[i-t+n]||B[i+p+t]||B[i+p-t]||B[i-p+t]||B[i-p-t])continue;A.push([v,q[0],q[1],q[2],q[3]])}
  for(const[v,x,y,z,k]of A){const d=(x+y+z)&1?1:-1;for(const i of[1,-1]){const X=x+u[0]*i,Y=y+w[1]*i*d,Z=z+u[2]*i+w[2]*i*d;if(Y>=0){v.s(X,Y,Z,k);B[ix(X,Y,Z)]=1}}}}}
'''+s[j:]
rep("const no=cut||((n,x,y)=>n[1]<-.5&&y<.002);","")
rep("if(no([w[a],w[a+1],w[a+2]],(p[a]+p[b]+p[d])/3,(p[a+1]+p[b+1]+p[d+1])/3,(p[a+2]+p[b+2]+p[d+2])/3))continue;","if(cut?cut([w[a],w[a+1],w[a+2]],(p[a]+p[b]+p[d])/3,(p[a+1]+p[b+1]+p[d+1])/3,(p[a+2]+p[b+2]+p[d+2])/3):w[a+1]<-.5&&(p[a+1]+p[b+1]+p[d+1])/3<.002)continue;")
# вместо цветных коробочек на шкафах и камине настоящие мелочи из кубиков
rep("b(x-.02,F+2.2,z+.3,.5,.24,.4,0xc8a878,3);b(x,F+2.16,z-.35,.4,.16,.4,0x8a5a34,2)}","}")
rep("b(x-.4,F+2.45,z,.3,.2,.26,0xb8643a,4);b(x-.4,F+2.62,z,.36,.18,.34,LF,4);b(x+.4,F+2.42,z,.26,.16,.26,0x3a6a9a,4)}","}")
rep("b(x+.62,F+2.17,z+.22,.26,.22,.2,0x4a8a9a,4);","")
# пирог на огне: полоски теста в одну сторону, без перекрестий
rep("if(R<5.9&&(R>4.4||x%3===0||z%3===0))","if(R<5.9&&(R>4.4||(x+z&3)===0))")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p5 ok',len(s.encode()))
