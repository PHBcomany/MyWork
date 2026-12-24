 // ---- стены, башни, ворота и дворец: те же бруски и фактуры, что у домов. Верх прячется, когда закрывает героя ----
 EMB.crown=[["............",".g...gg...g.",".g...gg...g.",".gg..gg..gg.",".gg.gggg.gg.",".gggggggggg.",".gggggggggg.",".grggbbggrg.",".gggggggggg.",".oooooooooo.","............","............"],{g:0xf0c050,r:0xd03a4a,b:0x6ad0ff,o:0xb8862a}];
 const FP=(T,a,y,e)=>[T.p[0]+T.a[0]*a+T.n[0]*e,y,T.p[1]+T.a[1]*a+T.n[1]*e],FV=T=>[T.a[0],0,T.a[1]],FN=T=>[T.n[0],0,T.n[1]];
 const FB=(B,T,a,y,e,da,dy,de,c,k,m)=>B.ob(FP(T,a,y,e),FV(T),B.Y,FN(T),da,dy,de,c,k==null?0:k,m?{m}:null);
 const WS=0x9a9282,CUT=1.4;
 // часть, которую можно спрятать: строится вокруг своей точки
 const hidden=(x,z,U,q)=>{const g=new THREE.Group(),hm=houseMat().clone(),hi=U.mesh(hm);g.add(hi);g.position.set(x,0,z);g.userData.dyn=1;sc.add(g);houses.push({o:{x,z},g,hi,hx:new THREE.Group(),W:q.w,D:q.d,hm,op:1,s:1,c:1,n:0,H:q.h,pit:q.pit||0,keep:0,tw:q.tw||0,y0:q.y0||CUT,hold:0,r:Math.max(q.w,q.d)/2});return g};
 // пролёт стены: T смотрит наружу, l: длина, h: высота, t: толщина. lo: всегда на месте, hi: выше среза
 const span=(lo,hi,T,l,h,t,q)=>{q=q||{};const e0=q.ends?4|8:0,cap=jc(sd(WS,1.12),.03),In={p:T.p,a:[-T.a[0],-T.a[1]],n:[-T.n[0],-T.n[1]]},yb=h-.62;
  FB(lo,T,0,CUT/2,0,l,CUT,t,sd(WS,.96),0,1|2|16|e0);FB(lo,T,0,.36,0,l,.72,t+.5,sd(WS,.82),0,1|2|16|e0);
  FB(hi,T,0,(CUT+yb)/2,0,l,yb-CUT,t,WS,0,1|2|e0);FB(hi,T,0,yb-.95,0,l,.2,t+.22,cap,0,1|2|16|32|e0);
  FB(hi,T,0,yb+.14,0,l,.3,t+.95,cap,0,1|2|16|32|e0);const nc=Math.round(l/1.2);for(let i=0;i<nc;i++)for(const S of[T,In])FB(hi,S,-l/2+(i+.5)*l/nc,yb-.16,t/2+.18,.34,.34,.4,sd(WS,.84),0,1|4|8);
  FB(hi,T,0,yb+.52,t/2+.26,l,.46,.4,WS,0,1|2|16|e0);FB(hi,T,0,yb+.4,-t/2-.3,l,.24,.3,WS,0,1|2|16|e0);
  const nm=Math.max(1,Math.round(l/1.75));for(let i=0;i<nm;i++){const a=-l/2+(i+.5)*l/nm;FB(hi,T,a,yb+1.08,t/2+.26,.98,.66,.42,jc(WS,.05),0,63-32);FB(hi,T,a,yb+1.46,t/2+.26,1.08,.12,.54,cap,0)}
  if(q.but)for(const S of[T,In]){FB(lo,S,-l/2,CUT/2,t/2+.3,1,CUT,.6,sd(WS,1.04),0,1|4|8);FB(hi,S,-l/2,(CUT+yb-1.3)/2,t/2+.3,1,yb-1.3-CUT,.6,sd(WS,1.04),0,1|4|8);FB(hi,S,-l/2,yb-1.25,t/2+.2,1.1,.16,.5,cap,0,63-34)}
  // знамёна и факелы на лице, которое видит игрок
  const V=q.view===1?T:q.view===-1?In:null;if(V){if(q.ban){FB(hi,V,0,yb-1.05,t/2+.2,1.7,.1,.1,IRON,4);FB(hi,V,0,yb-2.2,t/2+.18,1.4,2.2,.05,q.ban,4,1|4|8|32);FB(hi,V,0,yb-1.22,t/2+.21,1.4,.1,.03,GLD,4,1|16);FB(hi,V,0,yb-3.24,t/2+.21,1.4,.1,.03,GLD,4,1|32);hi.emb(FP(V,0,yb-2.1,t/2+.215),FV(V),hi.Y,FN(V),...EMB[q.em||'crown'],1.1)}
   else if(q.fire){const y=Math.min(yb-1.4,2.5);FB(hi,V,0,y,t/2+.16,.12,.5,.32,IRON,4);FB(hi,V,0,y+.3,t/2+.34,.34,.12,.34,IRON,4);FB(hi,V,0,y+.5,t/2+.34,.2,.3,.2,0xffb050,7);FB(hi,V,0,y+.72,t/2+.34,.1,.18,.1,0xffe0a0,7)}}};
 const LEG=7.2,wallRun=(ax,a0,a1,c,out,q)=>{q=q||{};const h=q.h||5.2,t=1.4,L=a1-a0,n=Math.max(1,Math.round(L/LEG)),l=L/n;for(let i=0;i<n;i++){const m=a0+(i+.5)*l,x=ax==='x'?m:c,z=ax==='x'?c:m,mk=(px,pz)=>({p:[px,pz],a:ax==='x'?[out,0]:[0,-out],n:ax==='x'?[0,out]:[out,0]}),qq={but:i>0,view:q.view,ban:q.ban&&i%2===(q.odd||0)?q.ban:0,fire:!(q.ban&&i%2===(q.odd||0)),em:q.em};
   if(q.hide){const lo=HB(),U=HB();span(lo,U,mk(0,0),l,h,t,{...qq,ends:1});const s=lo.mesh();s.position.set(x,0,z);sc.add(s);hidden(x,z,U,{w:ax==='x'?l:t+1.4,d:ax==='x'?t+1.4:l,h:h+.7})}
   else{const B=SB(x,z);span(B,B,mk(x,z),l,h,t,qq)}}
  if(ax==='x')rect(a0-t/2,a1+t/2,c-1.35,c+1.35);else rect(c-1.35,c+1.35,a0-t/2,a1+t/2)};
 // восьмигранник: стенка, кольцо и шатёр
 const T8=Math.tan(PI/8),oct=(B,x,z,y0,y1,r,col,k,o)=>{for(let i=0;i<8;i++){const a=i*PI/4,s=Math.sin(a),c=Math.cos(a),L=2*r*T8;B.face([x+s*r-c*L/2,y0,z+c*r+s*L/2],[c,0,-s],B.Y,L,y1-y0,[s,0,c],col,k,o)}},
  ring8=(B,x,z,y0,r0,y1,r1,col,k,d)=>{const q=(r,j,y)=>{const a=j*PI/4-PI/8,R=r/Math.cos(PI/8);return[x+Math.sin(a)*R,y,z+Math.cos(a)*R]},l=Math.hypot(r1-r0,y1-y0)||1;for(let i=0;i<8;i++){const a=i*PI/4,ny=(r0-r1)/l,nh=(y1-y0)/l,f=d===-1?-1:1,n=[Math.sin(a)*nh*f,ny*f,Math.cos(a)*nh*f];if(f>0)B.quad(q(r0,i,y0),q(r0,i+1,y0),q(r1,i+1,y1),q(r1,i,y1),n,jc(col,.03),k);else B.quad(q(r0,i+1,y0),q(r0,i,y0),q(r1,i,y1),q(r1,i+1,y1),n,col,k)}},
  spire=(B,x,z,y,r,h,col,R)=>{ring8(B,x,z,y-.02,r-.3,y-.02,r+.12,sd(col,.4),4,-1);for(let i=0;i<R;i++)ring8(B,x,z,y+h*i/R-.04,r*(1-i/R)+.1,y+h*(i+1)/R,Math.max(.02,r*(1-(i+1)/R)),i%2?sd(col,.9):col,1);B.box(x,y+h+.3,z,.14,.9,.14,TBD,2).box(x,y+h+.8,z,.3,.3,.3,GLD,4)};
 const tower=(x,z,r=2.4,h=8.5,roof=0x34477a,flag=0x3a5aa8,col=WS,q)=>{q=q||{};const lo=HB(),U=HB(),hh=q.solid?SB(x,z):U,X=q.solid?x:0,Z=q.solid?z:0,rr=r-.15,cp=sd(col,1.12),L=2*rr*T8;
  const B0=q.solid?hh:lo;oct(B0,X,Z,0,CUT,rr,sd(col,.96),0);oct(B0,X,Z,0,.95,rr+.35,sd(col,.82),0);ring8(B0,X,Z,.95,rr+.35,1.1,rr-.02,cp,0);if(!q.solid)ring8(B0,X,Z,CUT,rr,CUT,.05,sd(col,.6),0);
  oct(hh,X,Z,CUT,h,rr,col,0);for(let y=3.6;y<h-2;y+=4.2){oct(hh,X,Z,y,y+.24,rr+.12,cp,0);ring8(hh,X,Z,y+.24,rr+.12,y+.24,rr-.05,cp,0)}
  ring8(hh,X,Z,h-1.1,rr-.02,h-.6,rr+.42,sd(col,.8),0,1);oct(hh,X,Z,h-.6,h+.5,rr+.42,col,0);ring8(hh,X,Z,h+.5,rr+.5,h+.5,rr-.25,cp,0);oct(hh,X,Z,h+.34,h+.5,rr+.5,cp,0);
  for(let i=0;i<8;i++){const a=i*PI/4,s=Math.sin(a),c=Math.cos(a),P=(R,y)=>[X+s*R,y,Z+c*R],u=[c,0,-s],n=[s,0,c],L2=2*(rr+.42)*T8;hh.ob(P(rr+.28,h+.86),u,hh.Y,n,L2*.56,.72,.38,jc(col,.04),0,{m:63-32}).ob(P(rr+.28,h+1.27),u,hh.Y,n,L2*.62,.12,.5,cp,0);
   if(i%2===0)for(let y=i%4?3.4:2.4,k=0;y<h-2.2;y+=3.6,k++){hh.ob(P(rr+.02,y+.62),u,hh.Y,n,.72,1.5,.12,cp,0,{m:63-34}).face([X+s*(rr+.09)-c*.17,y,Z+c*(rr+.09)+s*.17],u,hh.Y,.34,1.2,n,0x3a3036,7)}}
  if(q.ban){const T={p:[X,Z],a:[1,0],n:[0,1]},y=h-1.5,w=Math.min(1.7,L*.9);FB(hh,T,0,y,rr+.16,w+.3,.1,.1,IRON,4);FB(hh,T,0,y-1.7,rr+.14,w,3.3,.05,q.ban,4,1|4|8|32);FB(hh,T,0,y-.15,rr+.17,w,.1,.03,GLD,4,1);FB(hh,T,0,y-3.3,rr+.17,w,.1,.03,GLD,4,1);hh.emb([X,y-1.5,Z+rr+.175],hh.X,hh.Y,[0,0,1],...EMB[q.em||'crown'],w*.82)}
  const rh=q.rh||r*2.1;spire(hh,X,Z,h+.7,rr+.02,rh,roof,Math.max(4,Math.round(rh*.9)));const ty=h+.7+rh+.7;if(!q.nf)hh.box(X,ty+.8,Z,.12,1.8,.12,IRON,4).box(X+.72,ty+1.25,Z,1.3,.75,.05,flag,4).box(X+1.5,ty+1.42,Z,.3,.4,.05,flag,4).box(X,ty+1.75,Z,.2,.2,.2,GLD,4);
  cC.push([x,z,r+.3]);if(q.solid)return;const s=lo.mesh();s.position.set(x,0,z);sc.add(s);return hidden(x,z,U,{w:2*rr,d:2*rr,h:h+.6,tw:1,pit:rh/rr})};
 // арка ворот между двумя башнями
 const gateway=(z,hw,y0,y1,t,q)=>{const U=HB(),T={p:[0,0],a:[1,0],n:[0,1]},c=q.col||WS,cp=sd(c,1.14);FB(U,T,0,(y0+y1)/2,0,2*hw,y1-y0,t,c,0,1|2|32);FB(U,T,0,y1+.1,0,2*hw,.24,t+.5,cp,0);FB(U,T,0,y0+.12,0,2*hw,.24,t+.2,cp,0,1|2|32);
  for(const s of[1,-1]){const S={p:[0,0],a:[s,0],n:[0,s]};for(let i=-3;i<=3;i++)FB(U,S,i*hw/3.5,y1+.5,t/2+.02,hw/5,.6,.4,jc(c,.04),0,63-32);for(let i=-4;i<=4;i++)FB(U,S,i*hw/4.6,y0+.3+(i===0?.12:0),t/2+.1,hw/5.2,i===0?.92:.62,.3,i===0?GLD:jc(cp,.05),i===0?4:0,63-34)}
  for(const s2 of[-1,1]){U.beam([s2*(hw-.05),y0-1.5,0],[s2*(hw-1.5),y0+.05,0],[0,0,1],.7,t*.8,cp,0)}
  for(let x=-hw+.5;x<hw-.2;x+=.62){U.box(x,y0-.55,0,.12,1.3,.12,IRON,4).box(x,y0-1.28,0,.07,.2,.07,sd(IRON,1.4),4)}for(const y of[.25,.8])U.box(0,y0-y,0,2*hw-.6,.12,.14,IRON,4);
  U.emb([0,(y0+y1)/2+.42,t/2+.06],U.X,U.Y,[0,0,1],...EMB.crown,1.9);for(const s2 of[-1,1])U.box(s2*2.2,y0-.35,t/2+.45,.08,.5,.08,IRON,4).box(s2*2.2,y0-.75,t/2+.45,.34,.42,.34,0x6a4a20,7).box(s2*2.2,y0-.5,t/2+.45,.44,.1,.44,IRON,4).box(s2*2.2,y0-1,t/2+.45,.4,.08,.4,IRON,4).box(s2*2.2,y0-.12,t/2+.25,.08,.08,.5,IRON,4);
  hidden(0,z,U,{w:2*hw,d:t+.6,h:y1+.7,y0:y0-1.4});
  // распахнутые створки
  const D=SB(0,z);for(const s2 of[-1,1]){const x=s2*(hw-.12),zz=z-t/2-1.7;D.box(x,1.9,zz,.18,3.8,3.2,0x6a4428,2);for(const y of[.7,1.9,3.1])D.box(x-s2*.12,y,zz,.06,.16,3.1,IRON,4);for(const k of[-1,1])D.box(x-s2*.13,1.9,zz+k*1.45,.06,3.6,.12,IRON,4)}};

 const CB=0x2a4a9a;// синий королевский
 wallRun('x',-XW,XW,ZN,-1,{view:-1,ban:CB});wallRun('z',ZN,ZS,-XW,-1,{view:-1,ban:0x7a2a3a,em:'shield'});wallRun('z',ZN,ZS,XW,1,{view:-1,ban:0x7a2a3a,em:'shield'});
 wallRun('x',-XW,-4,ZS,1,{hide:1,view:1,ban:CB});wallRun('x',4,XW,ZS,1,{hide:1,view:1,ban:CB,odd:1});
 for(const x of[-XW,-35,35,XW])for(const z of[ZS,ZN])tower(x,z,2.6,8.5,0x34477a,0x3a5aa8,WS,z===ZN?{solid:1}:null);for(const x of[-XW,XW])for(const z of[52,18,-16,-50])tower(x,z,2.6,8.5);
 tower(-6.4,ZS,2.6,9.8,0x8a3a30,0xb03a3a,WS,{ban:0x9a2a34});tower(6.4,ZS,2.6,9.8,0x8a3a30,0xb03a3a,WS,{ban:0x9a2a34});gateway(ZS,4,4.9,7.5,1.9,{});
 // ---- королевский замок ----
 const CST=0xb4aa96;wallRun('x',-26,-4.6,CZ,1,{hide:1,view:1,ban:CB});wallRun('x',4.6,26,CZ,1,{hide:1,view:1,ban:CB});wallRun('z',ZN,CZ,-26,-1,{view:-1,ban:CB});wallRun('z',ZN,CZ,26,1,{view:-1,ban:CB});
 tower(-26,CZ,2.4,8);tower(26,CZ,2.4,8);tower(-6.6,CZ,2.4,9.8,0x34477a,0xe9b961,WS,{ban:CB});tower(6.6,CZ,2.4,9.8,0x34477a,0xe9b961,WS,{ban:CB});gateway(CZ,4.3,5,7.8,1.8,{});
