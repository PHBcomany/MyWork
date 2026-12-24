(function(){
 // ---- дома: каменный низ, фахверк, черепица рядами. Низ стоит всегда, верх прячется, когда закрывает героя ----
 const VZ=.5,YC=2.7,TBR=0x64442c,TBD=0x452e1e,IRON=0x2c2830,GLD=0xe0aa48,jc=(c,k)=>sd(c,1+rnd(-k,k));
 // двускатная крыша: R: ось конька, C: поперёк, r0..r1: длина вдоль конька, hw: половина пролёта, s: уклон
 const gableRoof=(B,c,R,r0,r1,hw,y0,s,ov,so,col,q)=>{q=q||{};const Y=B.Y,K=[R[2],0,-R[0]],pt=(r,k,y)=>[c[0]+R[0]*r+K[0]*k,y,c[1]+R[2]*r+K[2]*k],A=r0-so,Z=r1+so,yr=y0+hw*s,prof=[[hw+ov,y0-ov*s*.62],[hw,y0]],n=Math.max(1,Math.round(Math.hypot(hw,hw*s)/(q.row||.92)));for(let i=1;i<=n;i++)prof.push([hw*(1-i/n),y0+hw*s*i/n]);
  const crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  for(const g of[1,-1])for(let i=0;i<prof.length-1;i++){const[k0,h0]=prof[i],[k1,h1]=prof[i+1],l=Math.hypot(k0-k1,h1-h0),up=[-g*K[0]*(k0-k1)/l,(h1-h0)/l,-g*K[2]*(k0-k1)/l],nr=[g*K[0]*(h1-h0)/l,(k0-k1)/l,g*K[2]*(h1-h0)/l],u=crs(up,nr),tint=sd(col,[1,.93,1.05][(i+(g>0?0:1))%3]);
   for(let r=A;r<Z-.01;){let w=rnd(2.4,4.4);if(Z-r-w<1.4)w=Z-r;const m=pt(r+w/2,g*(k0+k1)/2,(h0+h1)/2),lift=.1;for(let j=0;j<3;j++)m[j]+=nr[j]*lift-up[j]*.05;B.ob(m,u,up,nr,w,l+.12,.15,jc(tint,.045),1,{m:1|2|32|(r===A||r+w>=Z-.01?12:0)});r+=w}
   // тёмная кромка ряда даёт рельеф
   {const m=pt((A+Z)/2,g*k0,h0);for(let j=0;j<3;j++)m[j]+=nr[j]*.12-up[j]*.06;B.ob(m,u,up,nr,Z-A+.02,.12,.17,sd(col,.62),4,{m:1|32})}}
  for(let r=A-.04;r<Z;r+=.8){const w=Math.min(.76,Z+.04-r);if(w<.2)break;B.ob(pt(r+w/2,0,yr+.2),R,Y,crs(R,Y),w,.22,.5,jc(sd(col,.78),.06),4,{m:63-32})}
  if(q.barge!==0)for(const[r,d]of[[A,-1],[Z,1]])for(const g of[1,-1]){const nn=[R[0]*d,0,R[2]*d],a=pt(r+d*.03,g*(hw+ov+.02),y0-ov*s*.62-.02),b=pt(r+d*.03,g*hw,y0-.02),e=pt(r+d*.03,0,yr+.02);B.beam(a,b,nn,.32,.14,q.trim||TBR,2);B.beam(b,e,nn,.32,.14,q.trim||TBR,2)}
  if(q.fin)for(const r of[A,Z])B.box(...pt(r,0,yr+.55),.16,.9,.16,q.trim||TBR,2).box(...pt(r,0,yr+1.05),.28,.28,.28,GLD,4);
  return yr};
 // стена-фронтон под двускатной крышей
 const gableWall=(B,p,a,n,hw,y0,s,col,k)=>{const at=(x,y)=>[p[0]+a[0]*x,y,p[1]+a[2]*x];for(let y=y0;y<y0+hw*s-.02;y+=.5){const h=Math.min(.5,y0+hw*s-y),w0=hw-(y-y0)/s,w1=Math.max(0,hw-(y+h-y0)/s);if(w1>.02)B.face(at(-w1,y),a,B.Y,w1*2,h,n,col,k);B.tri(at(w1,y),at(w0,y),at(w1,y+h),n,col,k).tri(at(-w0,y),at(-w1,y),at(-w1,y+h),n,col,k)}};
 const pyramid=(B,x,z,y,hw,h,col,R)=>{for(let q=0;q<4;q++){const a=[[1,0,0],[0,0,-1],[-1,0,0],[0,0,1]][q],n0=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]][q],l=Math.hypot(hw,h),n=[n0[0]*h/l,hw/l,n0[2]*h/l];for(let i=0;i<R;i++){const w0=hw*(1-i/R)+.07,w1=hw*(1-(i+1)/R),y0=y+h*i/R-.03,y1=y+h*(i+1)/R,p=(e,w,yy)=>[x+a[0]*e+n0[0]*w,yy,z+a[2]*e+n0[2]*w];B.quad(p(-w0,w0,y0),p(w0,w0,y0),p(w1,w1,y1),p(-w1,w1,y1),n,jc(i%2?sd(col,.9):col,.03),1)}}
  B.box(x,y+h+.35,z,.12,.9,.12,TBD,2).box(x,y+h+.85,z,.26,.26,.26,GLD,4)};
 function thouse(o,enter){const wv=2*Math.round(o.w/VZ/2),dv=2*Math.round(o.d/VZ/2),hv=Math.round((o.h||4.4)/VZ),x0=-wv/2,x1=wv/2-1,z0=-dv/2,z1=dv/2-1,keep=!!o.keep,dw=keep?3:2,zc=z0+Math.max(4,Math.round(dv*.38));
  const W=wv*VZ,D=dv*VZ,H=hv*VZ,xf=W/2,zf=D/2,st=keep||!!o.stone,two=!keep&&H>=6.4,jt=two&&!st?.35:0,YF=4.45,dx=dw*VZ,DT=keep?4.5:3.6,L=HB(),U=HB(),X=L.X,Y=L.Y,V={zc,wv,dv,hv,dw,x0,x1,z0,z1};
  const SN=jc(o.stn||0xaaa090,.03),WL=o.wall||0xdccaa6,RF=o.roof||0x7a3e30,TR=o.trim||TBR,SH=o.shut||0x3a6a4a,FL=o.flow||[0xe84a5a,0xffd04a,0xc06aff,0xff8a3a,0xffffff];
  const four=j=>[{p:[0,zf+j],a:[1,0],n:[0,1],l:W},{p:[xf,0],a:[0,-1],n:[1,0],l:D+2*j},{p:[0,-zf-j],a:[-1,0],n:[0,-1],l:W},{p:[-xf,0],a:[0,1],n:[-1,0],l:D+2*j}],S=four(0),S2=jt?four(jt):S;
  const p3=(T,a,y,e)=>[T.p[0]+T.a[0]*a+T.n[0]*e,y,T.p[1]+T.a[1]*a+T.n[1]*e],av=T=>[T.a[0],0,T.a[1]],nv=T=>[T.n[0],0,T.n[1]];
  const put=(B,T,a,y,e,da,dy,de,c,k,m)=>B.ob(p3(T,a,y,e),av(T),Y,nv(T),da,dy,de,c,k==null?2:k,m?{m}:null),bm=(B,T,a0,q0,a1,q1,e,h,d,c,k)=>B.beam(p3(T,a0,q0,e),p3(T,a1,q1,e),nv(T),h,d,c,k),pan=(B,T,a0,a1,q0,q1,e,c,k,q)=>B.face(p3(T,a0,q0,e),av(T),Y,a1-a0,q1-q0,nv(T),c,k,q);
  const F=S[0],wk=st?0:3;
  // цоколь, ступень, пол, нижние стены
  S.forEach((T,i)=>{const fb=!(i&1);put(L,T,0,.46,.25,T.l+(fb?1:0),.92,.5,sd(SN,.8),0,1|4|8);put(L,T,0,.96,.26,T.l+(fb?1.14:.1),.13,.62,sd(SN,1.05),0,1|4|8|16);
   for(const[a,b]of i===0?[[-T.l/2,-dx],[dx,T.l/2]]:fb?[[-T.l/2,T.l/2]]:[[-T.l/2+.5,T.l/2-.5]]){const c=(a+b)/2,w=b-a;put(L,T,c,1.76,-.25,w,1.5,.5,SN,0,1|4|8);if(enter)put(L,T,c,1.76,-.25,w,1.5,.5,keep?sd(SN,.92):0x8e6844,keep?0:2,2);put(L,T,c,2.6,-.2,w+(fb?.12:0),.2,.66,st?sd(SN,.84):TR,st?0:2,63-32)}});
  L.box(0,.25,zf+.78,2*dx+1.2,.5,.56,sd(SN,1.02),0,{m:1|4|8|16});
  L.face([-xf+.4,enter?1:YC+.01,zf-.4],X,[0,0,-1],W-.8,D-.8,Y,enter?(keep?0x9a9488:0xa67a50):0x8a6846,enter&&keep?0:2);
  // окно: рама, свинцовый переплёт, подоконник, ставни, ящик с цветами
  const win=(T,a,y,w,h,q)=>{q=q||{};const fc=q.stone?sd(SN,1.1):TBD,k=q.stone?0:2;U.face(p3(T,a-w/2,y,.03),av(T),Y,w,h,nv(T),0x3a3036,6);for(const s2 of[-1,1])put(U,T,a+s2*(w/2+.08),y+h/2,.06,.17,h+.32,.2,fc,k,1|4|8|16);put(U,T,a,y+h+.08,.07,w+.3,.17,.22,fc,k,63-34);put(U,T,a,y-.1,.13,w+.52,.14,.34,q.stone?sd(SN,.95):TR,k,63-34);
   if(q.shut)for(const s2 of[-1,1]){const c=a+s2*(w/2+.4);put(U,T,c,y+h/2,.08,.46,h+.14,.1,SH,2,63-34);for(const v of[.24,.76])put(U,T,c,y+h*v,.15,.4,.1,.05,sd(SH,.66),4,1|16)}
   if(q.box){put(U,T,a,y-.3,.3,w+.3,.28,.32,0x7a4e30,2,63-34);const n=Math.round((w+.2)/.24);for(let i=0;i<n;i++){const c=a-(w+.2)/2+.12+i*.24,g=pick([0x4a8a3a,0x3a7a34,0x5a9a44]);put(U,T,c,y-.1+rnd(0,.05),.3+rnd(-.05,.05),.24,.2,.26,g,4,63-34);if(i%2===0||Math.random()<.4)put(U,T,c+rnd(-.04,.04),y+.06,.33+rnd(-.06,.06),.14,.14,.14,pick(FL),4,63-34)}}};
  const bays=l=>2*Math.round((l/2.9-1)/2)+1;
  // один этаж одной стороны: стойки, пояса, раскосы и окна по пролётам
  const floor=(T,i,ya,yb,up)=>{const n=bays(T.l),bw=T.l/n,mid=n>>1,front=i===0,dr=front&&!up,hh=yb-ya,wh=Math.min(up?1.3:1.35,hh-.62),wy=ya+(hh-wh)/2+(up?0:-.02);
   if(!st){for(let k=0;k<=n;k++){if(dr&&(k===mid||k===mid+1))continue;const e=k===0||k===n;put(U,T,-T.l/2+k*bw+(k===0?.16:k===n?-.16:0),ya+hh/2,.03,e?.34:.22,hh,.15,TR,2,1|4|8)}put(U,T,0,yb-.1,.05,T.l+.1,.24,.2,TR,2,1|4|8|16);if(up)put(U,T,0,ya+.12,.05,T.l+.1,.24,.2,TR,2,1|4|8|16)}
   for(let k=0;k<n;k++){const a=-T.l/2+(k+.5)*bw;if(dr&&k===mid)continue;if(up&&front&&o.bay&&Math.abs(a-o.bay)<2.6)continue;
    let isW=front?1:i===2?(k+(up?0:1))%2===0||n===1:up?k!==mid||n===1:k===mid;if(front&&up&&o.ban&&n>=5&&(k===1||k===n-2)){ban(T,a,yb-.35,1,2);continue}
    if(isW){const w=Math.min(1.5,bw-1.3);win(T,a,wy,Math.max(.85,w),wh,{stone:st,shut:!st&&bw>=2.35&&i!==2,box:front&&!st&&(!up||o.fbox)&&!o.awn});if(up&&!st)for(const s2 of[-1,1])bm(U,T,a+s2*(bw/2-.12),ya+.24,a+s2*(bw/2-.52),wy-.2,.03,.16,.1,TR)}
    else if(!st){const z=a<0?1:-1;if(up&&k===mid){bm(U,T,a-bw/2+.16,ya+.24,a+bw/2-.16,yb-.22,.03,.18,.1,TR);bm(U,T,a+bw/2-.16,ya+.24,a-bw/2+.16,yb-.22,.02,.18,.1,TR)}else bm(U,T,a-z*(bw/2-.16),ya+.06,a+z*(bw/2-.16),yb-.22,.03,.2,.1,TR)}
    else if(k!==mid)put(U,T,a,ya+hh/2,.03,.16,Math.min(1.5,hh*.6),.1,sd(SN,.6),4,1|4|8|16)}};
  const ban=(T,a,yt,w,h,e)=>{e=e||.2;put(U,T,a,yt,e+.02,w+.3,.09,.09,IRON,4);for(const s2 of[-1,1])put(U,T,a+s2*(w/2+.17),yt,e+.02,.12,.16,.16,GLD,4);put(U,T,a,yt-h/2-.05,e,w,h,.05,o.ban,4);put(U,T,a,yt-.18,e+.03,w,.1,.03,GLD,4,1|16);for(const s2 of[-1,1])U.tri(p3(T,a+s2*w/2,yt-h-.05,e+.02),p3(T,a,yt-h-.05,e+.02),p3(T,a+s2*w/4,yt-h-.4,e+.02),nv(T),o.ban,4);U.emb(p3(T,a,yt-h/2-.05,e+.04),av(T),Y,nv(T),...EMB[o.sign||'guild'],w*.78)};
  if(!keep){const y1=two?YF:H;
   S.forEach((T,i)=>{const h=T.l/2,q={a1:.82};if(i===0){pan(U,T,-h,-dx,YC,y1,0,WL,wk,q);pan(U,T,dx,h,YC,y1,0,WL,wk,q);pan(U,T,-dx,dx,DT,y1,0,WL,wk,q)}else pan(U,T,-h,h,YC,y1,0,WL,wk,q);floor(T,i,YC,two&&!st?y1-.28:y1,0)});
   if(two){const W2=o.wall2||WL;S2.forEach((T,i)=>{pan(U,T,-T.l/2,T.l/2,YF,H,0,W2,wk,{a1:.8});floor(T,i,YF,H,1);if(jt&&!(i&1))for(let a=-T.l/2+.4;a<T.l/2;a+=1.03)put(U,T,a,YF-.16,-.12,.2,.24,.56,TBD,2,1|4|8);if(st)put(U,T,0,YF,.06,T.l+.16,.22,.16,sd(SN,1.06),0,1|4|8|16)})}
   // каменные углы
   if(st)S.forEach((T,i)=>{for(const s2 of[-1,1])for(let k=0,y=YC+.24;y<H-.1;y+=.5,k++){const w=(k+(i&1))%2?.8:.48;put(U,T,s2*(T.l/2-w/2+.05),y,.03,w,.46,.14,jc(sd(SN,1.12),.05),0,1|4|8|16)}});
   // дверь
   const df=st?sd(SN,1.12):TBD,dk=st?0:2;for(const s2 of[-1,1]){put(L,F,s2*(dx+.17),1.85,.05,.36,1.7,.3,df,dk,1|4|8);put(U,F,s2*(dx+.17),(YC+DT)/2,.05,.36,DT-YC,.3,df,dk,1|4|8);bm(U,F,s2*(dx+.02),DT-.62,s2*(dx-.5),DT-.04,.04,.18,.24,df,dk)}put(U,F,0,DT+.12,.1,2*dx+1,.36,.4,df,dk,63-34);if(st)put(U,F,0,DT+.16,.2,.46,.6,.36,GLD,4,63-34);
   const leaf=(B,ya,yb)=>{if(enter)put(B,F,-dx-.02,(ya+yb)/2,.52,.12,yb-ya,.98,0x8a5a34,2);else put(B,F,0,(ya+yb)/2,-.06,2*dx,yb-ya,.14,0x7a4c2a,2,1)};leaf(L,1,YC);leaf(U,YC,DT-.06);
   if(!enter){for(const y of[1.5,2.4])put(L,F,0,y,.03,2*dx-.1,.12,.05,IRON,4,1|16);put(L,F,.62,1.95,.07,.14,.14,.12,GLD,4)}
   // фонари у входа
   for(const s2 of[-1,1]){const a=s2*(dx+.72);put(U,F,a,3.62,.26,.07,.07,.5,IRON,4);put(U,F,a,3.5,.46,.34,.08,.34,IRON,4);put(U,F,a,3.28,.46,.22,.34,.22,0x6a4a20,7);put(U,F,a,3.08,.46,.3,.07,.3,IRON,4)}
   // навес в полоску или козырёк
   if(o.awn){const aw=Math.min(W-1.2,o.aw||8.6),n=2*Math.round(aw/1.1)+1,w=aw/n,ya=two?4.2:Math.min(4.55,H-.55),yb=ya-.78,l=Math.hypot(1.5,.78),nr=[F.n[0]*.78/l,1.5/l,F.n[1]*.78/l];for(let i=0;i<n;i++){const a=-aw/2+(i+.5)*w,c=i&1?0xf2ead8:o.awn;U.beam(p3(F,a,ya,.04),p3(F,a,yb,1.54),nr,w,.07,jc(c,.02),4);put(U,F,a,yb-.13,1.55,w*.98,i&1?.24:.32,.06,sd(c,.92),4)}for(const s2 of[-1,1]){bm(U,F,s2*(aw/2-.15),ya-1.25,s2*(aw/2-.15),ya-1.2,.05,.1,.1,TBD);U.beam(p3(F,s2*(aw/2-.15),ya-1.3,.05),p3(F,s2*(aw/2-.15),yb-.02,1.4),av(F),.12,.12,TBD,2)}put(U,F,0,ya+.06,.08,aw+.1,.14,.16,TR,2,63-34)}
   else{const w=dx+.95,y=3.98,s=.5,l=1.45,y2=y+w*s;gableRoof(U,[F.p[0],F.p[1]],[0,0,1],-.1,l,w,y,s,.12,.12,o.proof||RF,{row:.62,trim:TR});gableWall(U,[0,zf+l-.12],X,[0,0,1],w-.1,y,s,WL,3);put(U,F,0,y-.04,l-.12,2*w-.1,.2,.2,TR);put(U,F,0,y+w*s*.45,l-.08,.18,w*s*.85,.12,TR);for(const s2 of[-1,1]){U.beam(p3(F,s2*(w-.25),2.95,.06),p3(F,s2*(w-.25),y-.1,l-.25),av(F),.16,.16,TR,2);put(U,F,s2*(w-.25),3.4,.08,.18,1.3,.16,TR,2)}}
   // крыша, фронтоны, слуховые окна, труба
   const hw=zf+jt,s=o.pitch||.86,RX=[1,0,0],yr=gableRoof(U,[0,0],RX,-xf,xf,hw,H+.02,s,.62,.55,RF,{trim:TR,fin:o.fin});
   for(const d of[-1,1]){const T=S2[d>0?1:3];gableWall(U,T.p,av(T),nv(T),hw,H,s,st?WL:(o.wall2||WL),wk);const gh=hw*s;if(!st){put(U,T,0,H+gh*.42,.04,.22,gh*.84,.14,TR,2,1|4|8);put(U,T,0,H+gh*.42,.06,hw*1.16-.1,.2,.14,TR,2,1|4|8|16);for(const g of[-1,1])bm(U,T,g*hw*.62,H+.1,g*.1,H+gh*.4,.04,.18,.1,TR)}win(T,0,H+(st?gh*.2:gh*.08),.8,Math.min(.9,gh*.32),{stone:st})}
   const dormer=(x,b)=>{const g=b?-1:1,zd=hw-1.15,yb=H+(hw-zd)*s-.1,w=.92,T={p:[x,g*zd],a:[g,0],n:[0,g],l:2*w};U.box(x,yb+.55,g*(zd-1),2*w,1.5,2,st?SN:WL,wk,{m:(b?2:1)|4|8});win(T,0,yb+.25,.95,.95,{stone:st});for(const s2 of[-1,1])put(U,T,s2*(w-.08),yb+.55,.03,.18,1.5,.12,TR,2,1|4|8);gableWall(U,T.p,av(T),nv(T),w,yb+1.3,.8,st?SN:WL,wk);gableRoof(U,[x,g*zd],[0,0,g],-2.4,.05,w,yb+1.3,.8,.26,.22,RF,{row:.62,trim:TR})};
   for(const x of o.dorm||[])dormer(x,0);for(const x of o.dormB||[])dormer(x,1);
   // выступ второго этажа со своим щипцом
   if(o.bay!=null&&two){const w=1.95,e=jt+.55,T={p:[o.bay,zf+e],a:[1,0],n:[0,1],l:2*w},y2=H+.35;U.box(o.bay,(YF+y2)/2-.05,zf+e-.6,2*w,y2-YF+.1,1.2,o.wall2||WL,wk,{m:1|4|8});for(const s2 of[-1,1]){put(U,T,s2*(w-.14),(YF+y2)/2,.03,.3,y2-YF,.16,TR,2,1|4|8);bm(U,T,s2*(w-.25),YF-1.1,s2*(w-.25),YF-.1,-e+.1,.2,.2,TR);U.beam(p3(T,s2*(w-.25),YF-1.05,-e+.05),p3(T,s2*(w-.25),YF-.08,-.12),av(T),.2,.2,TR,2)}put(U,T,0,YF,.05,2*w+.16,.28,.24,TR,2,63-34);put(U,T,0,y2-.05,.05,2*w+.16,.24,.22,TR,2,63-34);win(T,-.82,YF+.62,1.1,1.5,{});win(T,.82,YF+.62,1.1,1.5,{});gableWall(U,T.p,av(T),nv(T),w,y2,1.02,o.wall2||WL,wk);gableRoof(U,[o.bay,zf+e],[0,0,1],-Math.min(4.6,hw),0,w,y2,1.02,.42,.45,RF,{row:.8,trim:TR,fin:0});put(U,T,0,y2+.85,.05,.2,1.6,.14,TR,2,1|4|8);
    if(o.clock){const c=p3(T,0,y2+.82,.14);U.box(c[0],c[1],c[2],1.1,1.1,.12,GLD,4).box(c[0],c[1],c[2]+.05,.92,.92,.08,0xf6ecd2,4).box(c[0],c[1]+.16,c[2]+.11,.08,.36,.04,IRON,4).box(c[0]+.12,c[1],c[2]+.11,.28,.08,.04,IRON,4)}else U.emb(p3(T,0,y2+.75,.14),X,Y,[0,0,1],...EMB[o.sign||'guild'],.95)}
   if(o.chim){const cx=(x1-2)*VZ,cz=(z0+3)*VZ,ct=Math.max(yr+.7,H+2.4);U.box(cx,(H+ct)/2,cz,.96,ct-H,.96,0xb08672,5,{m:15}).box(cx,ct+.06,cz,1.2,.2,1.2,sd(SN,.8),0).box(cx-.2,ct+.3,cz,.3,.36,.34,0x9a5a40,4).box(cx+.22,ct+.26,cz,.26,.28,.3,0x8a5038,4);V.ch=[cx,ct+.6,cz]}
   // вывеска: доска над входом, а у домов боком к камере ещё и висячая
   if(o.sign){const yS=o.awn?(two?YF+.9:Math.min(4.55,H-.55)+.72):4.02+(dx+.95)*.5+.62,e=o.awn?.16:.12;if(!two||o.bay==null){const b=two?S2[0]:F;if(two||yS<H+.2){put(U,b,0,yS,e,1.5,1.1,.12,0x5a3a24,2);put(U,b,0,yS+.55,e+.03,1.66,.12,.16,GLD,4);put(U,b,0,yS-.55,e+.03,1.66,.12,.16,GLD,4);U.emb(p3(b,0,yS,e+.075),X,Y,[0,0,1],...EMB[o.sign],.98)}}
    if(o.rot){const a=dx+1.5+(o.awn?Math.min(W-1.2,o.aw||8.6)/2-dx-1.1:0),y=o.awn?3.05:3.5;put(U,F,a,y+.72,.66,.09,.09,1.3,IRON,4);for(const e2 of[.35,1.05])put(U,F,a,y+.6,e2,.04,.2,.04,IRON,4);put(U,F,a,y,.7,.12,1.06,1.06,0x6a4628,2);for(const s2 of[1,-1])U.emb(p3(F,a+s2*.075,y,.7),[-s2*F.n[0],0,-s2*F.n[1]],Y,[s2*F.a[0],0,s2*F.a[1]],...EMB[o.sign],.86)}}
  }else{// ---- оплот класса: каменный двор-замок с башнями, зубцами и цветной крышей ----
   S.forEach((T,i)=>{const h=T.l/2;if(i===0){pan(U,T,-h,-dx,YC,H,0,SN,0);pan(U,T,dx,h,YC,H,0,SN,0);pan(U,T,-dx,dx,DT,H,0,SN,0)}else pan(U,T,-h,h,YC,H,0,SN,0);
    put(U,T,0,YC+1.9,.05,T.l,.2,.16,sd(SN,1.1),0,1|16);put(U,T,0,H-.1,.12,T.l+.1,.3,.34,sd(SN,1.12),0,1|2|16);put(U,T,0,H+.32,-.02,T.l,.6,.44,SN,0,1|2|16);for(let a=-T.l/2+2.6;a<T.l/2-2.2;a+=1.12)put(U,T,a,H+.88,-.02,.62,.56,.44,jc(SN,.04),0,63-32);
    const n=bays(T.l-4),bw=(T.l-4)/n;for(let k=0;k<n;k++){const a=-(T.l-4)/2+(k+.5)*bw;if(i===0&&Math.abs(a)<2.3)continue;if(i===0&&Math.abs(a)<4.4&&o.ban){ban(T,a,H-.45,1.5,3,.16);continue}win(T,a,YC+2.3>H-2?YC+.9:YC+2.3,.62,1.5,{stone:1})}});
   U.face([-xf,H+.02,zf],X,[0,0,-1],W,D,Y,sd(SN,.7),0);
   for(const sx of[-1,1])for(const sz of[-1,1]){const cx=sx*(xf-.75),cz=sz*(zf-.75),t=H+2.3;L.box(cx,YC/2,cz,2.5,YC,2.5,sd(SN,.95),0,{m:15});L.box(cx,.4,cz,2.8,.8,2.8,sd(SN,.8),0,{m:31});U.box(cx,(YC+t)/2,cz,2.5,t-YC,2.5,sd(SN,.97),0,{m:15}).box(cx,t+.1,cz,3,.4,3,sd(SN,1.1),0);for(const q of[-1,1]){U.box(cx+q*1.3,t+.55,cz,.36,.5,.7,SN,0).box(cx,t+.55,cz+q*1.3,.7,.5,.36,SN,0);for(const r of[-1,1])U.box(cx+q*1.22,t+.6,cz+r*1.22,.55,.6,.55,SN,0)}pyramid(U,cx,cz,t+.32,1.36,2.5,RF,4);
    for(const[a,n,ex]of[[[1,0,0],[0,0,1],0],[[-1,0,0],[0,0,-1],0],[[0,0,-1],[1,0,0],1],[[0,0,1],[-1,0,0],1]])for(const y of[4.4,H+.7]){const c=[cx+n[0]*1.27,y,cz+n[2]*1.27];U.box(c[0],c[1]+.55,c[2],ex?.06:.62,1.4,ex?.62:.06,sd(SN,.62),4).face([c[0]-a[0]*.18+n[0]*.05,y,c[2]-a[2]*.18+n[2]*.05],a,Y,.36,1.1,n,0x3a3036,7)}}
   {const hw=zf-2.5,r=xf-2.9,y=H+.75;for(const T of[{p:[0,hw],a:[1,0],n:[0,1],l:2*r},{p:[0,-hw],a:[-1,0],n:[0,-1],l:2*r}])pan(U,T,-r,r,H,y,0,SN,0);const yr=gableRoof(U,[0,0],[1,0,0],-r,r,hw,y,.92,.4,.35,RF,{trim:sd(SN,.9),fin:1});for(const d of[-1,1]){const T={p:[d*r,0],a:[0,-d],n:[d,0],l:2*hw};pan(U,T,-hw,hw,H,y,0,SN,0);gableWall(U,T.p,av(T),nv(T),hw,y,.92,SN,0);win(T,0,y+.4,.9,1.1,{stone:1})}
    U.box(0,yr+1.5,0,.14,2.8,.14,TBD,2).box(.85,yr+2.4,0,1.6,.95,.06,o.ban||RF,4).emb([.85,yr+2.4,.05],X,Y,[0,0,1],...EMB[o.sign||'guild'],.8).emb([.85,yr+2.4,-.05],[-1,0,0],Y,[0,0,-1],...EMB[o.sign||'guild'],.8);V.top=yr}
   // ворота
   const fs=sd(SN,1.16);for(const s2 of[-1,1]){for(let y=1.25,k=0;y<DT;y+=.5,k++){const b=y<YC?L:U;put(b,F,s2*(dx+(k%2?.36:.28)),y,.12,k%2?.72:.56,.47,.42,jc(fs,.05),0,63-34)}bm(U,F,s2*dx,DT-.95,s2*(dx-.72),DT-.05,.1,.34,.3,fs,0)}for(let k=-3;k<=3;k++)put(U,F,k*.62,DT+.28+(k===0?.1:0),.14,.58,k===0?.86:.62,k===0?.56:.46,k===0?GLD:jc(fs,.05),k===0?4:0,63-34);for(let a=-dx+.25;a<dx;a+=.5)put(U,F,a,DT-.35,-.2,.1,.8,.1,IRON,4);put(U,F,0,DT-.5,-.2,2*dx,.1,.12,IRON,4);
   U.emb(p3(F,0,Math.min(H-.75,DT+1.5),.1),X,Y,[0,0,1],...EMB[o.sign||'guild'],1.25);for(const s2 of[-1,1]){const a=s2*(dx+1.15);put(U,F,a,3.75,.3,.1,.1,.6,IRON,4);put(U,F,a,3.95,.55,.4,.5,.4,0x6a4a20,7);put(U,F,a,3.66,.55,.46,.12,.46,IRON,4)}}
  // интерьер: прилавок, полки с товаром, бочки, ковёр, свет
  if(enter){const gp=o.goods||[0xd04a3a,0xe8c860,0x6ad07a,0x6ab0ff,0xc07bff,0xb08a5a],ca=(x0+2)*VZ,cb=(x1-1)*VZ,cw=cb-ca,cc=(ca+cb)/2,cz=(zc+.5)*VZ,bz=(z0+1.5)*VZ;
   L.box(cc,1.46,cz,cw,.92,.44,0x7a5232,2,{m:15}).box(cc,1.97,cz,cw+.2,.12,.66,0xb8875a,2);for(let x=ca+.1;x<=cb;x+=(cw-.2)/Math.round(cw/1.3))L.box(x,1.46,cz+.24,.14,.92,.08,0x5a3a22,2,{m:13});
   for(let x=ca+.35;x<cb-.3;x+=rnd(.42,.7)){if(Math.random()<.35)continue;const w=rnd(.2,.36),h=rnd(.14,.34);L.box(x,2.03+h/2,cz+rnd(-.12,.12),w,h,rnd(.2,.32),pick(gp),4)}
   const sa=(x0+1)*VZ,sb=x1*VZ;for(const y of[1.42,2.02])L.box((sa+sb)/2,y,bz,sb-sa,.09,.46,0x8a6240,2);for(let x=sa+.06;x<=sb;x+=(sb-sa-.12)/Math.round((sb-sa)/2.2))L.box(x,1.8,bz,.12,1.6,.48,0x5a3a22,2);
   for(const y of[1.47,2.07])for(let x=sa+.28;x<sb-.2;x+=rnd(.3,.52)){if(Math.random()<.16)continue;const w=rnd(.18,.34),h=rnd(.18,.42);L.box(x,y+h/2,bz+rnd(-.04,.08),w,h,rnd(.2,.32),pick(gp),4,{m:63-34})}
   {const bx=(x0+2)*VZ,b2=(z1-1)*VZ;L.box(bx,1.48,b2,.8,.96,.8,0x8a5e38,2).box(bx,1.24,b2,.86,.09,.86,IRON,4).box(bx,1.74,b2,.86,.09,.86,IRON,4).box(bx,1.97,b2,.64,.04,.64,0x5a3a22,2);const cx=(x1-1)*VZ;L.box(cx,1.44,b2,.88,.88,.88,0x9a7046,2).box(cx,1.44,b2+.45,.9,.12,.04,0x6a4626,4).box(cx-.08,2.12,b2-.05,.5,.46,.5,0xa87c50,2)}
   const ra=(zc+2)*VZ,rb=(z1-1)*VZ;L.box(0,1.03,(ra+rb)/2,3,.05,rb-ra,0xd8a850,4).box(0,1.045,(ra+rb)/2,2.6,.05,rb-ra-.4,o.rug||0x8a2a3a,4).box(0,1.06,(ra+rb)/2,1.1,.05,Math.max(.4,rb-ra-1.6),sd(o.rug||0x8a2a3a,1.35),4);
   for(const x of[ca+.3,cb-.3])L.box(x,2.09,cz,.2,.12,.2,IRON,4).box(x,2.28,cz,.16,.26,.16,0x6a4a20,7).box(x,2.44,cz,.22,.06,.22,IRON,4)}
  V.lo=L.mesh();const hm=houseMat().clone();V.hi=U.mesh(hm);V.hm=hm;V.H=H;V.pit=keep?.5:(o.pitch||.86);V.rh=keep?0:(zf+jt)*V.pit;return V}
 function bld(o){const g=new THREE.Group(),hg=new THREE.Group(),hx=new THREE.Group(),W=o.w,D=o.d,H=o.h||4.4,enter=!!o.id,V=thouse(o,enter);g.add(V.lo);
  if(V.ch)smokes.push([V.ch[0],V.ch[1],V.ch[2],'smoke',g]);
  if(o.ext&&EXT[o.ext]){const e=new THREE.Group();EXT[o.ext](e,o,W,D,H,(lx,lz,r)=>{const q=L2W(o,lx,lz);cC.push([q[0],q[1],r])});for(const m of e.children.slice())(m.position.y>YC+.2?hx:g).add(m)}
  // всё, что выше среза, прячется вместе с верхом дома
  if(hx.children.length){texify(hx);mergeStatic(hx,1);hg.add(hx)}hg.add(V.hi);hg.userData.dyn=1;g.add(hg);
  g.position.set(o.x,0,o.z);g.rotation.y=o.rot||0;sc.add(g);
  const lrect=(a0,a1,b0,b1)=>{const p=L2W(o,a0,b0),q=L2W(o,a1,b1);rect(p[0],q[0],p[1],q[1])};
  const sw=Math.abs(Math.sin(o.rot||0))>.5,hw=(sw?D:W)/2+.15,hd2=(sw?W:D)/2+.15;MAP.bld.push([o.x-hw,o.x+hw,o.z-hd2,o.z+hd2,o.id?1:0]);
  if(enter){const t=VZ,X0=V.x0*t,X1=(V.x1+1)*t,Z0=V.z0*t,Z1=(V.z1+1)*t,dx=V.dw*t;
   lrect(X0-.5,X1+.5,Z0-.5,Z0+t);lrect(X0-.5,X0+t,Z0,Z1+.5);lrect(X1-t,X1+.5,Z0,Z1+.5);lrect(X0,-dx,Z1-t,Z1+.5);lrect(dx,X1,Z1-t,Z1+.5);
   lrect((V.x0+2)*t,(V.x1-1)*t,V.zc*t,(V.zc+1)*t);lrect(X0,X1,Z0,(V.z0+2)*t);for(const bx of[V.x0+1,V.x1-2])lrect(bx*t,(bx+2)*t,(V.z1-2)*t,V.z1*t);
   if(o.keep)for(const cx of[V.x0-1,V.x1-2])for(const cz of[V.z0-1,V.z1-2])lrect(cx*t,(cx+5)*t,cz*t,(cz+5)*t)}
  else rect(o.x-hw-.35,o.x+hw+.35,o.z-hd2-.35,o.z+hd2+.35);
  houses.push({o,g:hg,hi:V.hi,hx,W,D,hm:V.hm,op:1,s:!enter,c:Math.cos(o.rot||0),n:Math.sin(o.rot||0),H:V.H,pit:V.pit,keep:!!o.keep,hold:0,r:Math.hypot(W,D)/2+2});
  for(const s of smokes)if(s[4]===g){const p=new V3(s[0],s[1],s[2]).applyAxisAngle(new V3(0,1,0),o.rot||0);s[0]=p.x+o.x;s[1]=p.y;s[2]=p.z+o.z;s[4]=null}
  const dp=new V3(0,0,D/2+1.3).applyAxisAngle(new V3(0,1,0),o.rot||0).add(new V3(o.x,0,o.z));
  if(o.id){const ip=L2W(o,0,V.zc*VZ-.55);doors.push({id:o.id,p:dp,face:(o.rot||0),name:o.name,inside:new V3(ip[0],0,ip[1])});MAP.poi.push([dp.x,dp.z,o.id,o.name])}return g}
 const E=PI/2,Wd=-PI/2;
 // торговый квартал: дома смотрят на улицу или во двор, между ними не меньше трёх шагов
 bld({id:'auction',name:'Аукционный дом',x:-24,z:19,w:14,d:12,h:7,rot:0,wall:0xe2d6bc,wall2:0xefe6d2,roof:0x46568a,sign:'gem',ban:0x3a4a7a,chim:1,bay:0,clock:1,fin:1,dorm:[-4.6,4.6],goods:[0xa05aff,0xe9b961,0x6ad0ff,0xd03a4a]});
 bld({id:'bank',name:'Королевский банк',x:24,z:19,w:14,d:12,h:7,rot:0,wall:0xd0c8b8,stn:0xc4bcaa,roof:0x3e4a5e,sign:'coins',stone:1,ban:0x2a4a9a,fin:1,dorm:[-4,0,4],goods:[0xe9b961,0xffd04a,0xc09030],rug:0x2a4a9a});
 bld({id:'tavern',name:'Таверна «Сытый грифон»',x:-24.5,z:40,w:13,d:10,h:7,rot:0,wall:0xe0cda6,wall2:0xeadbb8,roof:0x94462f,sign:'mug',chim:1,awn:0xb8483a,aw:6,bay:-3.9,dorm:[3.4],fbox:1,goods:[0xe0a030,0xc85a4a,0xf0e8d8,0x8a5a30]});
 bld({id:'goods',name:'Лавка товаров',x:24.5,z:40,w:13,d:10,h:6.5,rot:0,wall:0xe0d0b0,roof:0x7c4636,sign:'bag',awn:0x3a7a5a,aw:6,chim:1,bay:3.9,dorm:[-3.4]});
 bld({id:'flowers',name:'Цветы и семена',x:-24.5,z:-2,w:11,d:9,h:5,rot:0,wall:0xf2ead8,roof:0x5f7f52,sign:'leaf',shut:0x7a4a8a,trim:0x6e5038,dorm:[-3,3],goods:[0xe84a7a,0xffd04a,0xc06aff,0x5ab04a,0xffffff]});
 bld({id:'grocer',name:'Продуктовая лавка',x:24.5,z:-2,w:11,d:9,h:5,rot:0,wall:0xe8dcc0,roof:0x9a5638,sign:'bag',awn:0xd0a030,chim:1,dorm:[0],goods:[0xff8a2a,0xd8b050,0xc85a4a,0x8ad04a]});
 bld({id:'fruit',name:'Фруктовая лавка',x:-10,z:54,w:10,d:9,h:5,rot:E,wall:0xf0e2c0,roof:0x5a7a48,sign:'fruit',awn:0xd04a3a,ext:'fruit',dorm:[0],goods:[0xd83a3a,0xffa030,0xe8d040,0x7ad04a]});
 bld({id:'butcher',name:'Мясная лавка',x:-10,z:68,w:10,d:9,h:5,rot:E,wall:0xe8d8c8,roof:0x86382f,sign:'meat',awn:0xb0403a,ext:'butcher',chim:1,goods:[0xc05a4a,0xd86a6a,0xf0ece0]});
 bld({id:'reag',name:'Травы и реагенты',x:10,z:54,w:10,d:9,h:5,rot:Wd,wall:0xe0d8e4,roof:0x5e4a7c,sign:'shroom',shut:0x6a4a8a,ext:'reag',dorm:[0],goods:[0x9a4ad0,0x5a9a3a,0x6ad07a,0xc07bff]});
 bld({id:'buyer',name:'Скупка добычи',x:10,z:68,w:10,d:9,h:5,rot:Wd,wall:0xd8c8a8,roof:0x565464,sign:'coins',ext:'buyer',chim:1,shut:0x7a5a2a,goods:[0xd8c8a0,0xb08a5a,0x9aa0aa,0xe9b961]});
 bld({id:'seeds',name:'Семена и саженцы',x:-10,z:4,w:10,d:9,h:5,rot:E,wall:0xeee6d0,roof:0x74864a,sign:'sprout',awn:0x3a7ad0,ext:'seeds',goods:[0x5ab04a,0x8a5a30,0xd8b84a]});
 bld({id:'ore',name:'Руда и камни',x:10,z:4,w:10,d:9,h:5,rot:Wd,wall:0x9a948a,roof:0x54545e,stone:1,sign:'pick',ext:'ore',chim:1,goods:[0x7a7a86,0xd8903a,0x8ad0ff,0x6a6a72]});
 bld({x:-25,z:62,w:9,d:8,h:5,rot:0,wall:0xe8dcc0,roof:0x8c4a34,chim:1,dorm:[0]});bld({x:25,z:62,w:9,d:8,h:5,rot:0,wall:0xe0d0b0,roof:0x5a5a70,shut:0x3a5a7a,dorm:[0]});
 // квартал магов (запад)
 bld({id:'alch',name:'Лавка алхимика',x:-43,z:18,w:12,d:10,h:6.5,rot:Wd,wall:0xd8d0e8,wall2:0xe4def0,roof:0x5e4680,sign:'flask',shut:0x6a4a8a,chim:1,dorm:[0],goods:[0x6ad07a,0xd04a5a,0x6ab0ff,0xc07bff]});
 bld({id:'ench',name:'Лавка чар',x:-62,z:18,w:12,d:10,h:6.5,rot:E,wall:0xd0c8e8,wall2:0xdcd6f0,roof:0x4a4a86,sign:'gem',shut:0x4a4a8a,fin:1,dorm:[-3,3],goods:[0xa05aff,0x6ad0ff,0xe8d0ff]});
 bld({id:'healer',name:'Дом исцеления',x:-43,z:42,w:14,d:10,h:6.5,rot:Wd,wall:0xf4f0e6,roof:0x4a8068,sign:'heart',shut:0x4a7a8a,ban:0x3a7a5a,dorm:[0],goods:[0xd04a5a,0xf0ece0,0x6ad07a],rug:0x3a7a5a});
 bld({x:-43,z:62,w:10,d:9,h:5,rot:Wd,wall:0xd8d0e8,roof:0x5e4680,shut:0x4a4a8a,dorm:[0]});bld({x:-43,z:2,w:10,d:9,h:5,rot:Wd,wall:0xe0d8f0,roof:0x4a4a86,shut:0x6a4a8a,chim:1});bld({x:-79,z:18,w:9,d:8,h:5,rot:E,wall:0xd8d0e8,roof:0x5e4680,shut:0x4a4a8a});
 {const mt=tower(-79,0,4.6,22,0x5a3a8a,0x7a4aaa,Mc(0xc8c0d8));const cr=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),Gc(0xc07bff,2.4));cr.position.set(-79,36,0);cr.userData.dyn=1;sc.add(cr);spin.push(cr)}
 // старый город (восток)
 bld({id:'barracks',name:'Казармы стражи',x:43,z:18,w:14,d:10,h:6.5,rot:E,wall:0x9a948a,roof:0x4e566e,stone:1,ban:0x2a4a9a,sign:'shield',goods:[0x9aa0aa,0x2a4a9a,0x8a5a30]});
 bld({id:'armor',name:'Бронник',x:62,z:18,w:12,d:10,h:6.5,rot:Wd,wall:0xd8ceba,roof:0x5c6072,sign:'shield',chim:1,shut:0x5a4a3a,dorm:[0],goods:[0x9aa0aa,0xc8ccd4,0x6a727e]});
 bld({id:'weapon',name:'Оружейник',x:43,z:42,w:12,d:10,h:6.5,rot:E,wall:0xd8c0a0,roof:0x7c4234,sign:'axe',chim:1,awn:0x8a6a3a,goods:[0xc8ccd4,0x8a5a30,0x9aa0aa]});
 bld({x:43,z:62,w:10,d:9,h:5,rot:E,wall:0xdccaa6,roof:0x5a5a70,dorm:[0]});bld({x:43,z:2,w:10,d:9,h:5,rot:E,wall:0xd8ccae,roof:0x8c4a34,chim:1});bld({x:79,z:18,w:9,d:8,h:5,rot:Wd,wall:0xe0d0b0,roof:0x945038,chim:1});
 // оплоты классов
 for(const id in CLS){const c=CLS[id];bld(Object.assign({id:'cls_'+id,name:c.n,ext:'cls_'+id,keep:1},c))}
 // площадь героев и парк
 bld({id:'guild',name:'Гильдия искателей',x:-40,z:-42,w:18,d:12,h:7.5,rot:0,wall:0xe0d2ac,wall2:0xe8dcbc,roof:0x46568a,sign:'guild',ban:0x7a2a3a,chim:1,bay:0,fin:1,dorm:[-6,6],rug:0x7a2a3a});
 // ---- дворы торгового квартала: мелочи собраны в одну сетку на двор ----
 {const lb=(B,x,z,r)=>{const c=Math.cos(r||0),s=Math.sin(r||0);return(lx,y,lz,w,h,d,col,k,m)=>B.ob([x+lx*c+lz*s,y,z-lx*s+lz*c],[c,0,-s],B.Y,[s,0,c],w,h,d,col,k==null?2:k,m?{m}:null)},FLW=[0xe84a5a,0xffd04a,0xc06aff,0xff8a3a,0xffffff,0xff7ab0];
  const brl=(B,x,z,y,s)=>{y=y||0;s=s||1;for(const r of[.2,.2+PI/4]){const b=lb(B,x,z,r);b(0,y+.42*s,0,.62*s,.84*s,.62*s,0x8a5e38,2,31);b(0,y+.2*s,0,.67*s,.08*s,.67*s,IRON,4,15);b(0,y+.64*s,0,.67*s,.08*s,.67*s,IRON,4,15)}lb(B,x,z,.2)(0,y+.85*s,0,.5*s,.03,.5*s,0x5e3e26,2,16)};
  const crt=(B,x,z,y,s,r)=>{const b=lb(B,x,z,r||0);y=y||0;s=s||.9;b(0,y+s/2,0,s,s,s,0xa27648,2,31);for(const e of[-1,1]){b(e*(s/2-.06),y+s/2,s/2+.02,.12,s,.05,0x74502e,2,13);b(0,y+s/2+e*(s/2-.06),s/2+.02,s,.12,.05,0x74502e,2,49)}};
  const sack=(B,x,z,c)=>{const b=lb(B,x,z,rnd(0,3));b(0,.3,0,.62,.6,.5,c||0xc8aa74,4,31);b(0,.66,0,.3,.16,.26,sd(c||0xc8aa74,.85),4,31)};
  const table=(B,x,z,r)=>{const b=lb(B,x,z,r);b(0,.86,0,2.4,.12,1.05,0xa87a4c);for(const e of[-.9,.9])b(e,.42,0,.18,.84,.7,0x6a4629,2,13);for(const e of[-1,1]){b(0,.48,e*.95,2.3,.1,.42,0x92683f);for(const q of[-.85,.85])b(q,.22,e*.95,.14,.44,.34,0x6a4629,2,13)}for(let i=0;i<4;i++){const X=-.9+i*.6;b(X,1.03,rnd(-.3,.3),.2,.22,.2,pick([0xd8a03a,0xb07a3a,0xe8e0d0]),4,31);if(i%2)b(X+.25,.96,rnd(-.25,.25),.38,.07,.38,0xe8e0d0,4,31)}cC.push([x,z,1.15]);const c=Math.cos(r||0),s=Math.sin(r||0);cC.push([x-c*.85,z+s*.85,.95],[x+c*.85,z-s*.85,.95])};
  const bed=(B,x,z,w,d)=>{for(const e of[-1,1]){B.box(x,.18,z+e*(d/2-.1),w,.36,.2,0x9c9484,0,{m:31}).box(x+e*(w/2-.1),.18,z,.2,.36,d-.4,0x9c9484,0,{m:31})}B.box(x,.26,z,w-.4,.08,d-.4,0x5a3c26,4,{m:16});for(let i=0;i<w*d*2.6;i++){const X=x+rnd(-w/2+.3,w/2-.3),Z=z+rnd(-d/2+.3,d/2-.3),h=rnd(.2,.42);B.box(X,.3+h/2,Z,.22,h,.22,pick([0x4a8a3a,0x3f7a34,0x5a9a44]),4,{m:31});if(i%3)B.box(X,.36+h,Z,.2,.16,.2,pick(FLW),4,{m:31})}rect(x-w/2,x+w/2,z-d/2,z+d/2)};
  const well=(B,x,z)=>{for(let i=0;i<8;i++){const b=lb(B,x,z,i*PI/4);b(0,.45,.95,.86,.9,.34,sd(0xaaa090,i%2?.94:1.05),0,31);b(0,.95,.95,.94,.14,.46,0xb8ae9c,0,31)}lb(B,x,z,0)(0,.55,0,1.7,.04,1.7,0x2a5a8a,4,16);for(const e of[-1,1])B.box(x+e*1.05,1.35,z,.18,2.7,.18,TBR,2,{m:15});B.box(x,2.1,z,2.1,.14,.14,TBD,2).box(x+.1,1.5,z,.34,.36,.34,0x7a5232,2);gableRoof(B,[x,z],[1,0,0],-1.05,1.05,.75,2.6,.8,.2,.18,0x8c4a34,{row:.6});cC.push([x,z,1.3])};
  const cart=(B,x,z,r,load)=>{const b=lb(B,x,z,r);b(0,.82,0,2.9,.14,1.5,0x9a7046);for(const e of[-1,1]){b(0,1.12,e*.72,2.9,.46,.1,0x7a5232);for(const X of[-.85,.85])for(const q of[0,PI/4]){const c=Math.cos(q),s=Math.sin(q),C=Math.cos(r||0),Sn=Math.sin(r||0),lz=e*.9,px=x+X*C+lz*Sn,pz=z-X*Sn+lz*C;B.ob([px,.52,pz],[C*c,s,-Sn*c],[-C*s,c,Sn*s],[Sn,0,C],.92,.92,.12,0x5e4029,2).ob([px,.52,pz],[C*c,s,-Sn*c],[-C*s,c,Sn*s],[Sn,0,C],.3,.3,.2,0x8a8a94,4)}}b(-1.42,1.12,0,.1,.46,1.5,0x7a5232);for(const e of[-.45,.45])b(2.35,.78,e,1.9,.1,.1,0x6a4629);(load||[]).forEach(([X,Z,w,h,d,c],i)=>b(X,.89+h/2,Z,w,h,d,c,4,31));const c=Math.cos(r||0),s=Math.sin(r||0);for(const k of[-.8,.3])cC.push([x+c*k,z-s*k,1.05]);cC.push([x+c*2,z-s*2,.5])};
  const hay=(B,x,z,y,r)=>{const b=lb(B,x,z,r||0);b(0,(y||0)+.42,0,1.5,.84,.95,0xd8b04a,2,31);for(const e of[-.42,.42])b(e,(y||0)+.42,0,.08,.87,.98,0x8a6a2a,4,31)};
  const fence=(B,x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/1.7)),r=-Math.atan2(z1-z0,x1-x0);for(let i=0;i<=n;i++){const X=x0+(x1-x0)*i/n,Z=z0+(z1-z0)*i/n;B.box(X,.55,Z,.18,1.1,.18,0x74502e,2,{m:31})}const b=lb(B,(x0+x1)/2,(z0+z1)/2,r);for(const y of[.42,.82])b(0,y,0,l,.13,.09,0x8e6440);rect(Math.min(x0,x1)-.1,Math.max(x0,x1)+.1,Math.min(z0,z1)-.1,Math.max(z0,z1)+.1)};
  // гирлянда фонариков между столбами
  const garland=(B,pts)=>{for(const[x,z]of pts){B.box(x,.12,z,.5,.24,.5,0x9c9484,0,{m:31}).box(x,1.8,z,.16,3.4,.16,TBD,2,{m:15}).box(x,3.5,z,.3,.12,.3,GLD,4);cC.push([x,z,.3])}for(let i=0;i<pts.length;i++){const[a,b]=pts[i],[c,d]=pts[(i+1)%pts.length],l=Math.hypot(c-a,d-b),n=Math.max(4,Math.round(l/1.15));let q=null;for(let k=0;k<=n;k++){const t=k/n,p=[a+(c-a)*t,3.42-Math.sin(t*PI)*.75,b+(d-b)*t];if(q){const u=[p[0]-q[0],p[1]-q[1],p[2]-q[2]],m=Math.hypot(u[0],u[2])||1;B.beam(q,p,[-u[2]/m,0,u[0]/m],.04,.04,IRON,4)}if(k&&k<n)B.box(p[0],p[1]-.16,p[2],.17,.2,.17,0x6a4a20,7);q=p}}};
  // двор таверны: столы под гирляндой
  {const B=HB();plane(15,11.4,-23.3,51.4,'slab',-.1);for(const[x,z,r]of[[-28.2,50.2,.06],[-20.2,50.6,-.05],[-28,54.4,-.04],[-20.4,54.9,.08]])table(B,x,z,r);garland(B,[[-30.4,48],[-17.4,48],[-17.4,57],[-30.4,57]]);for(const[x,z,y]of[[-30.4,46.3,0],[-29.7,46.4,0],[-30.05,46.35,.86],[-18.9,46.4,0]])brl(B,x,z,y);cC.push([-30,46.3,.8],[-18.9,46.4,.45]);sc.add(B.mesh())}
  // двор лавки товаров: телега, ящики, мешки
  {const B=HB();plane(15,11.4,23.3,51.4,'slab',-.1);cart(B,28,52.6,.25,[[-.9,-.3,.7,.6,.6,0xa27648],[-.1,.25,.8,.5,.7,0xc8aa74],[.75,-.2,.6,.7,.6,0xa27648],[.1,-.4,.5,.4,.5,0x3a7a5a]]);crt(B,18.4,48.4,0,1);crt(B,19.5,48.5,0,.9,.2);crt(B,18.9,48.4,1,.8,.4);crt(B,18.3,49.6,0,.8,-.2);cC.push([18.9,48.8,1.25]);for(const[x,z]of[[30.4,47],[30.5,47.9]])brl(B,x,z);cC.push([30.4,47.4,.8]);for(const[x,z,c]of[[19,55.4,0xc8aa74],[19.8,55.8,0xb89a64],[18.9,56.2,0xd0b684]])sack(B,x,z,c);cC.push([19.2,55.8,.9]);well(B,22.6,54.8);sc.add(B.mesh())}
  // сад цветочницы и огород бакалейщика
  {const B=HB();plane(14.5,8.6,-23.2,7.6,'grass',-.1);plane(3,9,-24.5,7.6,'slab',-.095);bed(B,-28.8,6,3.2,1.6);bed(B,-28.8,9.4,3.2,1.6);bed(B,-20,6,3.2,1.6);bed(B,-20,9.4,3.2,1.6);fence(B,-30.8,11.6,-26.6,11.6);fence(B,-22.4,11.6,-18.2,11.6);sc.add(B.mesh());tree(-17,2.6,.7)}
  {const B=HB();plane(14.5,8.6,23.2,7.6,'grass',-.1);plane(3,9,24.5,7.6,'slab',-.095);for(const[x,z]of[[28.8,6],[28.8,9.2],[20,6],[20,9.2]]){for(const e of[-.55,.55])B.box(x,.12,z+e,3.4,.24,.5,0x5a3c26,4,{m:31});for(let i=0;i<6;i++)for(const e of[-.55,.55]){const X=x-1.4+i*.56,h=x>25?.34:.3;B.box(X,.24+h/2,z+e,h,h,h,x>25?pick([0xff8a2a,0xe8762a]):pick([0x7ac04a,0x5aa03a]),4,{m:31}).box(X,.28+h,z+e,.1,.12,.1,0x3f7a34,4,{m:31})}rect(x-1.7,x+1.7,z-.85,z+.85)}fence(B,26.6,11.6,30.8,11.6);fence(B,18.2,11.6,22.4,11.6);crt(B,18,2.4,0,.8,.1);crt(B,18.1,3.3,0,.7,-.2);cC.push([18.05,2.8,.85]);sc.add(B.mesh())}
  // у южных ворот: сеновал слева, сад справа
  {const B=HB();plane(21,9.4,-20,79.6,'grass',-.1);for(const[x,z,y,r]of[[-28.6,77.6,0,.05],[-28.5,78.8,0,-.05],[-28.6,78.2,.85,.1],[-26.7,77.8,0,1.5]])hay(B,x,z,y,r);cC.push([-28,78.1,1.7]);cart(B,-21.4,79.8,-.12,[[-.7,0,1.2,.7,1.1,0xd8b04a],[.6,.1,1,.5,1,0xc8a040]]);fence(B,-30.6,75.6,-24.4,75.6);fence(B,-18.6,75.6,-10,75.6);B.box(-14.6,.34,78,2.4,.68,.9,0x7a5232,2,{m:31}).box(-14.6,.66,78,2.1,.06,.64,0x3a7ab8,4,{m:16});rect(-15.8,-13.4,77.5,78.5);sc.add(B.mesh());tree(-29,82.4,.8);tree(-17.6,82.6,.8);tree(-10.8,81.6,.8)}
  {const B=HB();plane(19,9.4,21,79.6,'grass',-.1);plane(3,9.4,21,79.6,'slab',-.095);bed(B,15.6,78,3.6,1.6);bed(B,26.4,78,3.6,1.6);fence(B,12,75.6,19,75.6);fence(B,23,75.6,30.4,75.6);for(const x of[17.4,24.6]){const b=lb(B,x,81.4,x<21?PI/2:-PI/2);b(0,.52,0,2,.12,.6,0x92683f);b(0,.9,-.28,2,.4,.1,0x92683f);for(const e of[-.8,.8])b(e,.24,0,.14,.48,.5,0x9c9484,0,31);cC.push([x,81.4,.9])}sc.add(B.mesh());tree(13.4,82,.8);tree(29,82.2,.8);tree(29.6,77.4,.7)}
  // задние дворики у стены домов
  {const B=HB();for(const[x,z,r]of[[-15.7,51.4,.1],[-15.8,70,-.1],[15.8,52.2,.15],[15.7,66.4,0]]){crt(B,x,z,0,.85,r);cC.push([x,z,.6])}for(const[x,z]of[[-15.7,64.8],[15.8,70.6],[15.6,6.6]]){brl(B,x,z);cC.push([x,z,.42])}for(const[x,z]of[[49,36.5],[57,24.5],[-49,24.5]]){crt(B,x,z,0,.8,.1);cC.push([x,z,.5])}sc.add(B.mesh())}}
})
