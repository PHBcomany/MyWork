// Тень-убийца: капюшон, шарф, рваный плащ, два кривых клинка из тёмного света. Гард нет
function shade2(){const C=TN(0x54438a),D=TN(0x2c2348),K=TN(0x1a1530),A=TN(0x8a62d0),LT=TN(0x3e3560),IR=TN(0x9490b8),P=0xc48aff;
 return FBI({mo:{transparent:true,opacity:.94},P:{hip:14,lx:2.7,th:6.4,sh:26.4,ax:6.9,ua:6.6,hy:28,hz:.7,cy:27.4,cz:-4},
  legU:v=>{LAY(v,-7,1,PF([[-7,2.2,2.3],[1,2.8,3]],2.5),hCl(D,-7,2));LAY(v,-4,-3,PF([[-4,2.9,3],[-3,2.9,3.1]],2.5),(x,y)=>y===-3?LT.l:LT.b,1.3)},
  legS:v=>{LAY(v,-7,1,PF([[-7,1.9,2],[-3,2.2,2.4],[1,2.1,2.2]],2.5),(x,y,z)=>((y+(x>>1)+20)%3)===0?LT.b:D.b);LAY(v,-8,-7,PF([[-8,2.5,4.6,1.5],[-7,2.2,3.4,.8]],2.6),K.l);v.s(-1,-7,6,K.l).s(0,-7,6,K.l)},
  armU:v=>{LAY(v,-7,2,PF([[-7,1.8,1.9],[-2,2.3,2.4],[1,2.4,2.5],[2,1.7,1.8]],2.4),hCl(D,-8,3));for(const[y,r]of[[2,3],[0,3.5],[-2,3.7]])LAY(v,y-1,y+1,PF([[y-1,r,r+.1],[y+1,r-.9,r-.8]],2.4),(x,Y)=>Y===y-1?A.b:LT.b,1.3)},
  armF:(v,g)=>{LAY(v,-6,1,PF([[-6,1.8,1.9],[-2,2.2,2.3],[1,1.8,1.9]],2.4),(x,y,z)=>((y+(z>>1)+20)%3)===0?LT.l:D.l);LAY(v,-5,-2,PF([[-5,2.5,2.6],[-2,2.7,2.8]],2.5),(x,y)=>y===-2||y===-5?IR.s:LT.b,1.2);for(let i=0;i<4;i++)v.s(2+(i>1?1:0),-4+i,-1,IR.b);LAY(v,-9,-6,PF([[-9,1.8,2.1,.2],[-7,2.2,2.4,.2],[-6,1.8,1.9]],2.7),K.l)},
  body:(v,g)=>{LAY(v,13,27,PF([[13,4.6,3.5],[17,4.3,3.3],[22,5.3,3.9,.2],[26,5.6,3.6],[27,4.2,3]],2.6),hCl(C,13,27));
   // запах на груди, пояс, один ремень с метательными иглами
   for(let y=19;y<=26;y++){const e=(y-18)*.42;for(let x=-4;x<=3;x++)if(Math.abs(x+.5)<e)hFr(v,x,y,K.b);else if(Math.abs(x+.5)<e+1)hFr(v,x,y,A.b,1)}
   LAY(v,14,16,PF([[14,5.2,4.1],[16,5.1,4]],2.6),(x,y)=>y===16?LT.h:y===14?LT.b:LT.l,1.3);hPlq(v,-2,13,4,4,(x,y)=>(x===-2||x===1)&&(y===13||y===16)?null:IR.b,1);g.s(-1,14,6,P).s(0,14,6,P).s(-1,15,6,0xf0dcff).s(0,15,6,0xe0c0ff);for(const x of[-5,3])hB(v,x,11,2,2,3,2,(X,y)=>y===13?LT.l:LT.s);
   for(let x=-4;x<=3;x++){const h=6+Math.floor(HN(x>>1,4,2)*6);for(let y=0;y<h;y++){v.s(x,13-y,3+(y>4?1:0),y>h-2?K.b:(x&1)?C.s:C.b);v.s(x,13-y,-4-(y>4?1:0),y>h-2?K.b:C.s)}}
   LAY(v,25,29,PF([[25,6,4.8,.3],[27,6.3,5,.4],[29,4.6,3.9,.2]],2.4),(x,y,z)=>((y*2+Math.round(Math.atan2(z,x)*3)+30)%5)<2?A.s:y===29?A.l:A.b,1.9)},
  cape:v=>{LCK(v,[[2.4,0,-1],[4,-1,-5],[5,-5,-9],[8,-7,-12]],1.7,1,(t)=>t>.85?A.d:(Math.floor(t*12)&1)?A.s:A.b);for(let x=-7;x<=6;x++){const e=Math.abs(x+.5),h=19+Math.floor(HN(x,2,9)*7)-(e>5?4:0);for(let y=1;y<h;y++){if(y>13&&HN(x>>1,y>>1,5)<.16)continue;const z=-1-Math.round(y*.13)-(((x+9)%4)<2?0:1);v.s(x,-y,z,y>h-3?K.b:((x+9)%4)<2?D.b:C.s)}}},
  head:(v,g)=>{const hd=(x,y,z,o)=>(Math.abs(x+.5)/(7+o))**2.5+(Math.abs(y-6)/(7+o))**2.5+(Math.abs(z+.6)/(6.8+o))**2.5<=1;for(let x=-9;x<=8;x++)for(let y=-2;y<=14;y++)for(let z=-9;z<=8;z++){if(!hd(x,y,z,.3))continue;const o=((x+.5)/4.9)**2+((y-6)/4.7)**2;if(z>0&&o<1){if(z<=4)v.s(x,y,z,y<4?(y===3?LT.l:((y+x)&3)===0?LT.s:LT.b):K.d);continue}v.s(x,y,z,z>0&&o<1.5?A.b:y>11?C.l:HN(x>>1,y>>1,z>>1)<.14?C.s:C.b)}
   LCK(v,[[0,12,1],[0,15.4,-3],[0,15,-8],[0,11,-11.4]],2.9,.7,(t)=>t>.75?C.s:C.b);for(let z=5;z>-6;z--)for(let y=15;y>9;y--)if(v.has(0,y,z)){v.s(0,y+1,z,A.s);v.s(-1,y+1,z,A.s);break}
   for(const k of[0,1]){const X=q=>k?q:-q-1;for(const[x,y,c]of[[1,5,0xb87aff],[2,5,0xe8ccff],[3,6,0xffffff],[2,6,0xf4e4ff],[4,6,0xd8a8ff],[4,7,0xb87aff],[3,5,0xd8a8ff]])g.s(X(x),y,5,c)}},
  extra:(R,s,J,dr)=>{R.u.el=[-1,-.9];for(const[e,k]of[[R.u.eR,-1],[R.u.eL,1]]){const h=J(e,0,-8,.6);h.rotation.x=PI/2-.2;dr(h,(v,g)=>{for(let y=-4;y<=2;y++)hB(v,-1,y,-1,2,1,2,y&1?IR.d:LT.b);v.s(-1,-5,0,IR.b).s(0,-5,0,IR.b);for(let y=3;y<=19;y++){const t=(y-3)/16,b=Math.sin(t*2.6)*3.4*k,w=t>.82?1:t>.6?2:3;for(let i=0;i<w;i++)g.s(Math.round(b-w/2+i),y,0,i===(k>0?0:w-1)?0xf4e4ff:t>.7?0xd8a8ff:P)}},1,.1)}}})}

// Парящее око: веки с шипами, стебельки с малыми глазами, щупальца с присосками
function eye2(){const R=RIG('float'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),P=TN(0x8d4ea8),L=TN(0xd8a0e0),D=TN(0x562e72),B0=10.6;u.tt=[];
 dr(bd,(v,g)=>{for(let x=-12;x<12;x++)for(let y=-12;y<12;y++)for(let z=-12;z<12;z++){const X=x+.5,Y=y+.5,Z=z+.5,r=Math.hypot(X,Y,Z);if(r>B0)continue;const o=(X/8.6)**2+(Y/6.6)**2;if(Z>2&&o<1){const q=Math.hypot(X,Y),a=Math.atan2(Y,X);
    v.s(x,y,z,q<5.4&&Math.abs(X)<1.9*(1-Math.abs(Y)/6)?0x170b18:q<3?0xffe27a:q<4.4?(HN(Math.round(a*7),1,2)<.4?0xffb83a:0xffd05a):q<5.4?(HN(Math.round(a*7),2,2)<.4?0xe07a24:0xf49a30):q<6.2?0x7a3018:HN(Math.round(a*5.5),3,1)<.26&&q>6.6?0xe0685c:q>7.6?0xe8c8c0:0xfaf0e2);continue}
   if(Z>1&&o<1.42){v.s(x,y,z,Y>0?P.d:D.b);continue}v.s(x,y,z,y<-6?D.l:HN(x>>1,y>>1,z>>1)<.15?P.s:HN(x>>1,y>>1,z>>1)>.9?P.l:P.b)}
  // веки валиком, сверху тяжелее, на них шипы
  for(let i=0;i<=60;i++){const a=i/60*PI*2,up=Math.sin(a)>0,X=Math.cos(a)*9,Y=Math.sin(a)*(up?6:7.2),Z=Math.sqrt(Math.max(0,B0*B0-X*X-Y*Y));ELL(v,X,Y,Z,up?1.9:1.5,up?1.9:1.4,1.7,(x,y,z)=>up?(y>Y+.4?P.h:P.l):P.s)}
  for(const[x,y]of[[-6,6],[-3,8],[0,8.6],[3,8],[6,6]]){const z=Math.sqrt(Math.max(0,B0*B0-x*x-y*y));LCK(v,[[x,y,z],[x*1.15,y+2.4,z+1.6],[x*1.25,y+5,z+1.4]],1.3,.6,(t)=>t>.5?0xfff2dc:0xe4cfae)}
  for(const[a,b,r]of[[2.5,.4,2],[-2.6,.9,1.8],[1.9,-.3,1.7],[-1.9,-.2,2.1],[3,-.5,1.9],[-3,.2,1.6]]){const q=Math.cos(b)*10;ELL(v,Math.sin(a)*q,Math.sin(b)*10,Math.cos(a)*q,r,r,r,(x,y)=>y>Math.sin(b)*10?L.b:L.s)}
  g.s(1,2,10,0xffffff).s(2,2,10,0xffffff).s(1,3,10,0xffffff).s(2,3,10,0xffffff).s(-3,-3,10,0xffe8b0)});
 // щупальца
 for(const[x,z,n,b]of[[-5,-1.6,13,-1],[5,-1.6,13,1],[0,-5.4,15,0],[-2.6,3.4,10,-.5],[2.8,3.4,10,.5]]){const t=J(bd,x,-8.4,z);dr(t,v=>{LCK(v,[[0,1,0],[b*1.4,-n*.35,.6],[b*2.6,-n*.7,-.4],[b*1.6,-n,1.6]],2.2,.7,(q,X,y,Z)=>q>.85?L.b:((y%3)+3)%3===0?P.s:P.b);for(let y=-1;y>-n+2;y-=2){let Z=4;while(Z>-4&&!v.has(Math.round(b*1.6*-y/n*1.6-.5),y,Z))Z--;if(Z>-4)v.s(Math.round(b*1.6*-y/n*1.6-.5),y,Z+1,L.l)}});u.tt.push(t)}
 // стебельки с малыми глазами
 for(const[x,z,h,b]of[[-7,-2,7,-3],[-2.6,-4,9,-1],[3,-4.6,8,1.4],[7.2,-1,6,3]]){const y=Math.sqrt(Math.max(0,B0*B0-x*x-z*z))-1,t=J(bd,x,y,z);dr(t,(v,g)=>{LCK(v,[[0,0,0],[b*.5,h*.5,-.6],[b,h,.4]],1.5,1.1,(q,X,Y)=>((Y%3)+3)%3===0?P.s:P.l);const X=Math.floor(b);ELL(v,X,h+2,1,2.95,2.95,2.95,(x,y,Z)=>y>h+3?(y>h+4?P.l:P.b):y<h?0xd8c8c0:0xf6ecdc);let Z=8;while(Z>-3&&!v.has(X,Math.floor(h+2),Z))Z--;for(const[i,j]of[[-1,0],[0,0],[-1,1],[0,1]])g.s(X+i,Math.floor(h+1)+j,Z+1,j?0xffd84a:0xff9a2a)});u.tt.push(t)}
 u.fy=1.15;return R.g}

// Древень: кора с бороздами, крона шапками, дупло со светом, грибы и плющ
function treant2(){const B=TN(0x8a6640),D=TN(0x563d26),LF=TN(0x5fae42),L2=TN(0x3f8436),L3=TN(0x93cf55),M=TN(0x7aa044),MR=TN(0xd8703c),
  bk=(x,y,z)=>{const a=Math.round((Math.atan2(z+.5,x+.5)+PI)*5+HN(1,y>>2,3)*1.6),k=((a%4)+4)%4;return k===0?D.l:HN(x>>1,y>>2,z>>1)<.12?B.s:k===2&&HN(a,y>>2,1)<.4?B.l:B.b},
  crown=(v,cx,cy,cz,r,h)=>ELL(v,cx,cy,cz,r,h,r,(x,y,z,q)=>{if(q>.62&&HN(x,y,z)<.13)return null;const t=(y-cy)/h,n=HN(x>>1,y>>1,z>>1);return t>.45?(n<.3?LF.l:L3.b):t<-.25?(n<.3?L2.s:L2.b):n<.2?L2.l:n>.84?L3.s:LF.b}),
  leaf=(v,x,y,z,r)=>crown(v,x,y,z,r,r*.8);
 return FBI({s:1/20,P:{hip:12,lx:4.6,th:5,sh:27,ax:10.4,ua:8.6,hy:26.6,hz:1.4},
  legU:v=>LAY(v,-6,2,PF([[-6,3.4,3.6],[2,4,4.3]],2.3),bk),
  legS:v=>{LAY(v,-7,1,PF([[-7,4.6,4.9],[-4,3.7,3.9],[1,3.5,3.7]],2.2),bk);for(const[x,z]of[[-3,5],[1.5,6],[4.6,2],[-4.8,-1],[2,-5]])LCK(v,[[x*.5,-4,z*.5],[x,-6,z],[x*1.5,-6.6,z*1.4]],1.6,.8,(t,X,Y)=>Y<-6?D.b:B.s);for(let y=-6;y<0;y++)if(HN(y,1,1)<.6)hFr(v,-2+(y&1),y,M.b)},
  armU:v=>{LAY(v,-9,3,PF([[-9,2.8,2.9],[-2,3.3,3.4],[3,3.6,3.7]],2.3),bk);leaf(v,1.6,3,0,5.6);leaf(v,3,-.6,2,3.6);LCK(v,[[2,-4,-1],[5,-3,-3],[7,-1,-4]],1,.7,D.l);leaf(v,7,0,-4,2)},
  armF:v=>{LAY(v,-9,1,PF([[-9,4,4.2],[-5,3.6,3.8],[1,2.8,2.9]],2.3),bk);for(const[x,z,X,Z]of[[-2,3,-3,5],[0,3.6,.6,6],[2.4,2,4,4],[-1,-3,-2,-4]])LCK(v,[[x,-8,z],[X,-12,Z],[X*.8,-15.6,Z+1]],1.35,.7,(t)=>t>.8?B.h:t>.3?D.l:B.s);for(let y=-8;y<0;y++){const a=y*.8,x=Math.round(Math.cos(a)*4-.5),z=Math.round(Math.sin(a)*4.2-.5);v.s(x,y,z,L2.l);if(y%2===0)hB(v,x,y,z,2,1,2,LF.b)}},
  body:(v,g)=>{LAY(v,10,30,PF([[10,7,5.6],[14,7.4,6],[20,8.4,6.6,.3],[26,9,6.4],[30,6.6,5]],2.3),bk);
   // дупло, внутри тёплый свет
   for(let x=-4;x<=3;x++)for(let y=14;y<=22;y++){const q=((x+.5)/3.4)**2+((y-18)/4)**2;if(q>1.5)continue;let z=16;while(z>-3&&!v.has(x,y,z))z--;if(q<1){for(let i=0;i<3;i++)v.s(x,y,z-i,null);v.s(x,y,z-3,0x2a1c14);if(q<.62)g.s(x,y,z-2,q<.2?0xfff2b0:0xffc04a)}else v.s(x,y,z+1,B.l)}
   // полки грибов, мох на плечах, плющ наискось
   for(const[x,y,z,r]of[[7,16,3,3],[7.6,20,1,2.4],[-7.4,22,3.4,2.6]])ELL(v,x,y,z,r,1.5,r,(X,Y)=>Y<y?0xf4e6cc:Y>y+.6?MR.l:MR.b);TOPC(v,(x,y,z)=>y>23&&HN(x>>1,2,z>>1)<.7?(HN(x,1,z)<.3?M.l:M.b):null);
   for(let i=0;i<26;i++){const a=i*.36-1.2,y=11+i*.62,r=PF([[10,7,5.6],[14,7.4,6],[20,8.4,6.6],[26,9,6.4],[30,6.6,5]],2.3)(y),x=Math.round(Math.sin(a)*(r[2]+.6)-.5),z=Math.round(Math.cos(a)*(r[3]+.6)-.5);v.s(x,Math.round(y),z,L2.b);if(i%3===0)hB(v,x,Math.round(y),z,2,2,2,i%2?LF.b:LF.l);if(i%8===4)hB(v,x,Math.round(y)+1,z,2,2,2,0xf4a8c8)}
   for(const[x,z]of[[-6,-5],[5,-5]])LCK(v,[[x,24,z],[x*1.3,28,z-3],[x*1.7,33,z-4]],1.5,.8,(t)=>t>.6?B.l:D.l);leaf(v,-10.4,34,-9.4,3.4);leaf(v,8.8,34,-9.4,3)},
  head:(v,g)=>{LAY(v,-1,10,PF([[-1,5,4.6],[2,6.6,6],[7,6.8,6.2],[10,6,5.4]],2.4),bk);
   const F=(x,y,c,o)=>hFr(v,x,y,c,o),two=(x,y,c,o)=>{F(x,y,c,o);F(-x-1,y,c,o)};for(const[x,y]of[[1,4],[2,4],[3,4],[4,4],[1,5],[2,5],[3,5],[4,5],[5,5],[1,6],[2,6],[3,6],[4,6],[5,6]])two(x,y,0x2a1a10);GEY(v,g,[[2,4,0xffb03a],[3,4,0xffc84a],[2,5,0xffe27a],[3,5,0xfff8c8],[4,5,0xffe27a],[4,6,0xffc84a],[3,6,0xffd85a]]);
   for(const k of[0,1]){const X=q=>k?q:-q-1;for(let i=0;i<6;i++){const y=6+Math.round(i*.5);let z=16;while(z>0&&!v.has(X(1+i),y,z))z--;hB(v,X(1+i),y+1,z,1,2,2,i<2?B.s:B.l)}}
   LCK(v,[[0,4,5],[0,3,8],[.4,1.4,9]],1.7,1.1,(t)=>t>.7?B.l:B.b);for(let x=-3;x<=2;x++){F(x,0,0x2a1a10);if(x&1)F(x,1,0x2a1a10)}
   for(let x=-6;x<=5;x++){const h=[2,4,5,4,6,7,7,6,4,5,3,2][x+6];for(let y=0;y<h;y++){let z=16;while(z>-2&&!v.has(x,Math.max(-1,0-y),z))z--;hB(v,x,-y-1,Math.max(3,z-(y>>1)),1,1,2,y>h-2?M.s:(x&1)?M.b:M.l)}}
   crown(v,0,13,-1,9.4,6.6);crown(v,-6.6,11.4,1.4,5.2,4.4);crown(v,6.8,11,-1,5.4,4.6);crown(v,1,18.4,-2,6,4.6);crown(v,-1,11.6,-7,6,5);
   for(const[x,y,z]of[[-7,9,6],[5,14,7],[9,9,2],[-3,18,3],[-9,13,-3],[4,20,2]]){hB(v,x,y,z,2,2,2,0xe04a3a);v.s(x,y+1,z+1,0xff8a6a).s(x,y+2,z,0x3a6a28)}},
  extra:R=>{R.u.el=[-.4,-.4]}})}
