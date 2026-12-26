# версия 49, часть 1: зима в праздники. Снег на земле, крышах, деревьях и на всём, что стоит под небом. Вне праздника игра прежняя
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
D='/tmp/qa/town/src49/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
rep("const GAMEV=48;","const GAMEV=49;")
# --- какой сейчас праздник: считается один раз при запуске
rep("const V3=THREE.Vector3,PI=Math.PI,","// Праздник: с 20 декабря по 14 января. NYR: год, который встречаем, вне праздника 0\nconst NYR=(()=>{const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20?d.getFullYear()+1:m===0&&k<=14?d.getFullYear():0})();\nconst V3=THREE.Vector3,PI=Math.PI,")
# --- земля
W=open(D+'winter.js',encoding='utf-8').read()
rep("const TEXC={};const GTC={};function groundTex(kind){if(GTC[kind]!==undefined)return GTC[kind];const cv=document.createElement('canvas'),N0=128;",W+"const TEXC={};const GTC={};function groundTex(kind){if(GTC[kind]!==undefined)return GTC[kind];const cv=document.createElement('canvas'),win=/^w/.test(kind),N0=win?kind==='wgrass'?256:512:128;")
rep(" if(kind==='grass'){x.fillStyle='#4c7a3c';"," if(win)winTex(kind,x,N0,rr,wrap);\n if(kind==='grass'){x.fillStyle='#4c7a3c';")
rep("function gPlane(geo,kind,rep,col,y){const t=groundTex(kind);let m;if(t){","// зимой вся земля одного вида рисуется одним материалом, а рисунок по ней раскладывает snowUV\nfunction gPlane(geo,kind,rep,col,y){const t=groundTex(NYR?'w'+kind:kind);let m;if(NYR){m=GTC['m'+kind];if(!m){m=GTC['m'+kind]=new THREE.MeshStandardMaterial({color:t?0xffffff:SNC,roughness:1,map:t});m.userData.wld=1}}else if(t){")
# --- деревья: шапка снега на каждой ветке, которую видно сверху
rep(" if(seed%2)for(let i=0;i<4;i++)v.s(Math.floor(rnd(-3,5)),Math.floor(rnd(6,10)),4,0xd23a2a);return vgeo(v,1/8)}",
    " if(seed%2)for(let i=0;i<4;i++)v.s(Math.floor(rnd(-3,5)),Math.floor(rnd(6,10)),4,0xd23a2a);\n if(NYR)for(const q of[...v.m.values()])if(q[1]>4&&!v.has(q[0],q[1]+1,q[2]))q[3]=pick([0xb9cadb,0xb0c3d4,0xc0d0df]);return vgeo(v,1/8)}")
# --- строитель домов кладёт снег сам
rep("function HB(){const P=[],","function HB(sn){const P=[],")
rep(" const B={X,Y,Z,get size(){return P.length/3},"," const B={X,Y,Z,sn:sn==null?HBS:sn,get size(){return P.length/3},")
rep("if(k===7&&LMC&&(col===0x6a4a20||col===0xffb050))LMC.push([c[0],c[1],c[2],lu,col,B]);const m=(o&&o.m)||63,","if(k===7&&LMC&&(col===0x6a4a20||col===0xffb050))LMC.push([c[0],c[1],c[2],lu,col,B]);let m=(o&&o.m)||63;\n  // под небом: на широкой грани лежит слой снега, узкая просто белая\n  if(B.sn&&m&16&&v[1]>.95&&k!==7&&k!==1&&!(o&&o.ns)){const y=c[1]+lv/2,q=Math.min(lu,lw);if(y>.52&&q>.15){m&=47;if(q>.33)B.snow([c[0],y,c[2]],u,w,lu,lw);else B.ob([c[0],y,c[2]],u,v,w,lu,.012,lw,snC(.015),4,{m:16,ns:1,k:1/gnd(y)})}}\n  const ")
rep(" box(x,y,z,w,h,d,col,k,o){return B.ob("," // неровный слой снега на прямоугольнике lu на lw: длинный лежит кусками разной высоты, местами сдут\n snow(c,u,w,lu,lw){const a=lu>=lw,l=a?lu:lw,q=a?lw:lu,n=l>1.5?Math.min(7,Math.round(l/rnd(.9,1.3))):1,k=1/gnd(c[1]),h0=q>.7?.12:.085;for(let i=0;i<n;i++){if(n>2&&Math.random()<.1)continue;const h=n>1?h0*rnd(.6,1.4):h0,e=l/n+(n>1?.01:.05),t=(i+.5)*l/n-l/2,g=q+.05-(n>1?rnd(0,.12):0),i0=a?t:0,j0=a?0:t;B.ob([c[0]+u[0]*i0+w[0]*j0,c[1]+h/2-.005,c[2]+u[2]*i0+w[2]*j0],u,Y,w,a?e:g,h,a?g:e,snC(.012),8,{m:31,ns:1,k})}return B},\n box(x,y,z,w,h,d,col,k,o){return B.ob(")
# --- своя фактура снега: пологие бугорки. Зимой лист фактур домов на ряд выше
rep("plain:4,brick:5,glass:6,lamp:7};","plain:4,brick:5,glass:6,lamp:7,snow:8},HKV=NYR?.125:.25;")
rep("A=mk(512,256),E=mk(512,256),","A=mk(512,NYR?512:256),E=mk(512,NYR?512:256),")
rep("a.fillStyle='#fff';a.fillRect(0,0,512,256);e.fillStyle='#000';e.fillRect(0,0,512,256);","a.fillStyle='#fff';a.fillRect(0,0,512,512);e.fillStyle='#000';e.fillRect(0,0,512,512);")
rep(" cell(HK.brick,(x,f)=>{f(132,"," if(NYR)cell(HK.snow,(x,f)=>{const n=8,q=Float32Array.from({length:n*n},r),h=(i,j)=>{const X=((i+64)%64)/8,Y=((j+64)%64)/8,p=X|0,o=Y|0,b=X-p,d=Y-o,s=b*b*(3-2*b),t=d*d*(3-2*d),P=(p+1)%n,O=(o+1)%n;return(q[o*n+p]*(1-s)+q[o*n+P]*s)*(1-t)+(q[O*n+p]*(1-s)+q[O*n+P]*s)*t};for(let j=0;j<N;j+=2)for(let i=0;i<N;i+=2)f(239+7*Math.max(-3,Math.min(2,Math.round((h(i-3,j-3)-h(i+3,j+3))*4.6+(r()-.5)*.8))),i,j,2,2);for(let i=0;i<22;i++)f(255,r()*N|0,r()*N|0,1,1)});\n cell(HK.brick,(x,f)=>{f(132,")
rep("org=k=>[(k%4)*.25+.0625,(k<4?.5:0)+.125];","org=k=>[(k%4)*.25+.0625,NYR?1-((k>>2)*128+96)/512:(k<4?.5:0)+.125];")
rep("fit=o.fit||k>5,","fit=o.fit||k>5&&k<8,")
rep(":k===3||k===4?Math.random()*2:",":k===3||k===4||k===8?Math.random()*2:")
rep("cx+(sw?p2:p1)*.125,cy+(sw?p1:p2)*.25,l0*(a0+(a1-a0)*t/lv)*gnd(y))}","cx+(sw?p2:p1)*.125,cy+(sw?p1:p2)*HKV,l0*(a0+(a1-a0)*t/lv)*gnd(y)*(k===8?1+.045*Math.sin(s*1.05+al*3)*Math.sin(t*1.25+ac*5):1))}")
rep("cy+Math.min(1,(v[1]-y0)/2)*.25,f);","cy+Math.min(1,(v[1]-y0)/2)*HKV,f);")
rep("cy+h*.25,f);","cy+h*HKV,f);",2)
# --- крыши: толстый слой с неровным краем, снизу видна черепица, по карнизу сосульки
rep("  if(q.barge!==0)for(const[r,d]of[[A,-1],[Z,1]])for(const g of[1,-1]){const nn=","""  if(B.sn){const L=Math.hypot(hw,hw*s),lo=q.row?.16:.28,hi=q.row?.55:1.35,c0=sd(SNR,1+rnd(-.015,.015));for(const g of[1,-1]){const up=[-g*K[0]*hw/L,hw*s/L,-g*K[2]*hw/L],nr=[g*K[0]*hw*s/L,hw/L,g*K[2]*hw*s/L],u=crs(up,nr),ph=rnd(0,6),
     lay=(r,w,a,b,th)=>{const f=(a+b)/2/L,m=pt(r+w/2,g*hw*(1-f),y0+hw*s*f);for(let j=0;j<3;j++)m[j]+=nr[j]*(.16+th/2);B.ob(m,u,up,nr,w,b-a,th,sd(c0,1+rnd(-.007,.007)),8,{m:1|4|8|32,a0:.95,a1:1.02})};
    // верх лежит одним пластом, рваный только край; на пласте несколько пологих наносов
    lay(A-.05,Z-A+.1,hi,L+.06,.17);if(!q.row)for(let i=0,n=Math.round((Z-A)*(L-hi)/9);i<n;i++){const w=rnd(.9,2.4),b=rnd(.5,1.3);const e=rnd(hi+.05,Math.max(hi+.06,L-b));lay(rnd(A+.1,Math.max(A+.2,Z-w-.1)),w,e,Math.min(L,e+b),.17+rnd(.025,.05))}
    for(let r=A-.05;r<Z+.04;){let w=rnd(.3,.75);if(Z+.05-r-w<.3)w=Z+.05-r;const x=r+w/2,t=Math.max(lo,(lo+hi)/2+(hi-lo)*(.34*Math.sin(x*.9+ph)+.2*Math.sin(x*2.3+ph*2)+rnd(-.16,.16)));if(t<hi-.02)lay(r,w,t,hi,.17);if(!q.row)lay(r,w,Math.min(t,hi)-rnd(.12,.26),Math.min(t,hi)+.02,.09);r+=w}
    if(!q.row&&g*K[2]>-.5&&GFXT!=='low')for(let r=A+.2;r<Z-.1;r+=rnd(.24,.75))if(Math.random()<.62){const h=rnd(.16,.5),c=pt(r,g*(hw+ov+.02),y0-ov*s*.62-h/2-.03);B.box(c[0],c[1],c[2],.075,h,.075,0xc4e0f6,4,{m:1}).box(c[0],c[1]-h/2-.05,c[2],.04,.12,.04,0xd8edfb,4,{m:1})}}
   for(let r=A-.07;r<Z+.06;){let w=rnd(.7,1.6);if(Z+.07-r-w<.6)w=Z+.07-r;const c=pt(r+w/2,0,yr+.36+rnd(0,.05));B.ob(c,R,Y,crs(R,Y),w,.16,.6,sd(c0,1+rnd(-.007,.007)),8,{m:31,ns:1});r+=w}}
  if(q.barge!==0)for(const[r,d]of[[A,-1],[Z,1]])for(const g of[1,-1]){const nn=""")
# шатры и шпили: чем ближе к вершине, тем меньше черепицы видно
rep("n=[n0[0]*h/l,hw/l,n0[2]*h/l];for(let i=0;i<R;i++){const w0=hw*(1-i/R)+.07,","n=[n0[0]*h/l,hw/l,n0[2]*h/l];for(let i=0;i<R;i++){const sw=B.sn&&Math.random()<(i?.95:.4),w0=hw*(1-i/R)+.07,")
rep("p(w1,w1,y1),p(-w1,w1,y1),n,jc(i%2?sd(col,.9):col,.03),1)}}","p(w1,w1,y1),p(-w1,w1,y1),n,sw?snC():jc(i%2?sd(col,.9):col,.03),sw?4:1)}}")
rep("B.quad(p(r0*L0,y0,f-a),p(r1*L0,y0,f-a),p(r1*L1,y1,f-b),p(r0*L1,y1,f-b),n,jc(i%2?sd(col,.9):col,.05),1)}}}","const sw=B.sn&&Math.random()<(i?i===1?.8:1:.3);B.quad(p(r0*L0,y0,f-a),p(r1*L0,y0,f-a),p(r1*L1,y1,f-b),p(r0*L1,y1,f-b),n,sw?sd(snC(),i%2?.95:1):jc(i%2?sd(col,.9):col,.05),sw?4:1)}}}")
rep("spire=(B,x,z,y,r,h,col,R)=>{ring8(B,x,z,y-.02,r-.3,y-.02,r+.12,sd(col,.4),4,-1);for(let i=0;i<R;i++)ring8(B,x,z,y+h*i/R-.04,r*(1-i/R)+.1,y+h*(i+1)/R,Math.max(.02,r*(1-(i+1)/R)),i%2?sd(col,.9):col,1);","spire=(B,x,z,y,r,h,col,R)=>{ring8(B,x,z,y-.02,r-.3,y-.02,r+.12,sd(col,.4),4,-1);for(let i=0;i<R;i++)ring8(B,x,z,y+h*i/R-.04,r*(1-i/R)+.1,y+h*(i+1)/R,Math.max(.02,r*(1-(i+1)/R)),i%2?sd(col,.9):col,1,0,B.sn?i?i===1?.6:.82:.25:0);")
rep("ring8=(B,x,z,y0,r0,y1,r1,col,k,d)=>{","ring8=(B,x,z,y0,r0,y1,r1,col,k,d,sn)=>{")
rep("if(f>0)B.quad(q(r0,i,y0),q(r0,i+1,y0),q(r1,i+1,y1),q(r1,i,y1),n,jc(col,.03),k);","const w=sn&&Math.random()<sn;if(f>0)B.quad(q(r0,i,y0),q(r0,i+1,y0),q(r1,i+1,y1),q(r1,i,y1),n,w?snC(.05):jc(col,.03),w?4:k);")
# снег мягкий: торцы и нижние края снежных кусков повёрнуты к свету почти как верх, без чёрных чёрточек
rep("  if(m&1)B.face(p(-a,-b,d),u,v,lu,lv,w,col,k,o);if(m&2)B.face(p(a,-b,-d),neg(u),v,lu,lv,neg(w),col,k,o);if(m&4)B.face(p(a,-b,d),neg(w),v,lw,lv,u,col,k,o);if(m&8)B.face(p(-a,-b,-d),w,v,lw,lv,neg(u),col,k,o);\n  if(m&16)B.face(p(-a,b,d),u,neg(w),lu,lw,v,col,k,o);if(m&32)B.face(p(-a,-b,-d),u,w,lu,lw,neg(v),col,k,o);return B},",
"  const q8=m&16?v:w,S=k===8?f=>{if(f===q8)return f;const x=f[0]+q8[0]*1.2,y=f[1]+q8[1]*1.2,z=f[2]+q8[2]*1.2,r=Math.hypot(x,y,z)||1;return[x/r,y/r,z/r]}:f=>f;\n  if(m&1)B.face(p(-a,-b,d),u,v,lu,lv,S(w),col,k,o);if(m&2)B.face(p(a,-b,-d),neg(u),v,lu,lv,S(neg(w)),col,k,o);if(m&4)B.face(p(a,-b,d),neg(w),v,lw,lv,S(u),col,k,o);if(m&8)B.face(p(-a,-b,-d),w,v,lw,lv,S(neg(u)),col,k,o);\n  if(m&16)B.face(p(-a,b,d),u,neg(w),lu,lw,v,col,k,o);if(m&32)B.face(p(-a,-b,-d),u,w,lu,lw,S(neg(v)),col,k,o);return B},")
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p1 ok',len(s))
