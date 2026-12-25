// Кобольд-шаман: костяная маска, венец из перьев, балахон с узором, посох с черепом и живым огнём
function shaman2(){const RB=TN(0x7a4aa6),R2=TN(0x4a2c70),SK=TN(0xb0804e),TR=TN(0xe4b84c),BN=TN(0xf2e6c8),RD=TN(0xd0503a),TL=TN(0x2fb8a0),LT=TN(0x6e4a30),FU=TN(0x9a7a58),WD=TN(0x8a6240);
 return FBI({P:{hip:10,lx:2.7,th:4.6,sh:21.4,ax:6.4,ua:5.6,hy:22.4,hz:.8},
  legU:v=>LAY(v,-5,1,PF([[-5,2.5,2.5],[1,2.7,2.8]],2.6),hCl(R2,-6,2)),
  legS:v=>{LAY(v,-3,0,PF([[-3,1.8,1.8],[0,2.1,2.1]],2.4),(x,y,z)=>y===-2?LT.l:SK.b);LAY(v,-5,-4,PF([[-5,2.8,4.6,1.4],[-4,2.4,3.7,1]],2.6),(x,y)=>y===-5?SK.s:SK.b);for(const x of[-3,-1,1])v.s(x,-5,5,0xf4ecd8).s(x+1,-5,5,null)},
  armU:v=>{LAY(v,-6,2,PF([[-6,2.9,2.9],[-2,2.8,2.9],[1,2.9,3],[2,1.9,2]],2.6),(x,y,z)=>y===-6?TR.b:hCl(RB,-6,3)(x,y,z))},
  armF:v=>{LAY(v,-5,1,PF([[-5,3.9,4],[-2,3.2,3.3],[1,2.4,2.4]],2.7),(x,y,z)=>y===-5?TR.l:y===-4?TR.s:hCl(RB,-5,2)(x,y,z),1.7);LAY(v,-7,-3,PF([[-7,1.5,1.5],[-3,1.7,1.7]],2.4),SK.b);LAY(v,-9,-7,PF([[-9,2,2.3,.2],[-7,2.1,2.2]],2.8),(x,y)=>y===-9?SK.s:SK.b);for(const z of[-1,1])v.s(-2,-9,z,0xf4ecd8)},
  body:(v,g)=>{ // балахон книзу шире, по подолу узор из ромбов
   LAY(v,4,21,PF([[4,7.4,6.2],[6,7,5.9],[12,5.6,4.6],[18,5.4,4.2],[21,3.6,3]],2.7),(x,y,z,dx)=>{if(y===4||y===9)return TR.b;if(y>4&&y<9){const a=Math.round((Math.atan2(z+.5,x+.5)+PI)*7.0),q=((a%6)+6)%6,d=Math.abs(q-3)+Math.abs(y-6.5);return d<1.6?TL.l:R2.b}return hCl(RB,9,21)(x,y,z,dx)});
   for(let x=-7;x<7;x++)if(HN(x,1,5)<.4)hFr(v,x,3+(x&1),null);
   LAY(v,12,13,PF([[12,6.2,5.1],[13,6.2,5.1]],2.7),(x,y)=>y===13?LT.l:LT.b,1.4);hPlq(v,-2,11,4,4,(x,y)=>(x===-2||x===1)&&(y===11||y===14)?null:y>12?BN.l:BN.b,1);TWO(v,[[0,12,0x3a2430]],0);
   for(const[x,y,c]of[[-5,9,TL],[-4,8,RD],[4,9,RD],[5,8,TL]])hB(v,x,y,5,1,3,1,c.b);
   // меховой ворот и бусы, на груди светящийся камень
   LAY(v,19,22,PF([[19,6.4,5.2,.2],[20,7.4,6,.2],[22,5.4,4.5]],2.4),(x,y,z)=>{const q=HN(Math.round(Math.atan2(z,x)*6),1,2);return y===19&&q<.45?null:q<.3?FU.s:q>.75?FU.l:FU.b},2.4);
   for(let i=0;i<9;i++){const x=-4+i,y=Math.round(15.6+Math.abs(x)*.62);hFr(v,x,y,i&1?RD.l:BN.l,1)}hPlq(v,-2,13+1,4,3,(x,y)=>x===-2||x===1?TR.b:TR.l,1);g.s(-1,15,7,0x7affb0).s(0,15,7,0xb8ffd8).s(-1,14,7,0x4ae08a).s(0,14,7,0x6af0a0);
   // хвост ящерицы
   LCK(v,[[0,7,-5],[1,4,-9],[3,2.4,-12],[6.4,3,-13.4]],2.3,.7,(t,x,y,z)=>HN(x,y,z)<.14?SK.s:y>4?SK.b:SK.l)},
  head:(v,g)=>{for(let x=-8;x<=7;x++)for(let y=0;y<=12;y++)for(let z=-7;z<=6;z++)if((Math.abs(x+.5)/7)**2.8+(Math.abs(y-5.6)/5.9)**2.8+(Math.abs(z+.5)/6)**2.8<=1)v.s(x,y,z,HN(x,y,z)<.06?SK.s:SK.b);
   // уши-гребни
   for(const k of[0,1])for(let i=0;i<6;i++){const h=5-i,X=k?6+i:-7-i;for(let j=0;j<h;j++)v.s(X,5+j+(i>>1),-1-(i>>1),j===h-1?SK.l:i&1?SK.s:SK.b)}
   // маска: вытянутый щит с полосами краски, под ней пасть
   const mk=(x,y)=>Math.abs(x+.5)<(y>10?6.4-(y-10)*1.1:y>5?6.6:6.6-(5-y)*.8);for(let y=-2;y<=13;y++)for(let x=-7;x<=6;x++)if(mk(x,y)){const e=!mk(x+Math.sign(x+.5),y)||y===-2||y===13,Z=6+(Math.abs(x+.5)<4?1:0);for(let z=4;z<=Z;z++)v.s(x,y,z,e?BN.s:HN(x>>1,y>>1,1)<.14?BN.s:BN.b)}
   const F=(x,y,c,o)=>hFr(v,x,y,c,o),two=(x,y,c,o)=>{F(x,y,c,o);F(-x-1,y,c,o)};
   for(const[x,y]of[[1,6],[2,6],[3,6],[4,6],[1,7],[2,7],[3,7],[4,7],[5,7],[2,8],[3,8],[4,8],[5,8]])two(x,y,0x2a1c24);GEY(v,g,[[2,6,0x3ae88a],[3,6,0x3ae88a],[2,7,0x8affc0],[3,7,0xe0fff0],[4,7,0x8affc0],[3,8,0x6affac],[4,8,0x6affac]]);
   for(const[x,y]of[[1,8],[2,9],[3,9],[4,9],[5,9]])two(x,y,BN.h,1);for(const[x,y]of[[5,4],[5,3],[4,2],[5,5]])two(x,y,RD.b);for(const y of[10,11,12])two(0,y,RD.b);two(2,11,TL.b);two(3,11,TL.b);two(2,12,TL.b);
   hB(v,-1,3,7,2,4,2,(x,y)=>y===3?BN.s:BN.l);for(let x=-3;x<=2;x++){F(x,0,0x2a1c24);F(x,1,x&1?BN.h:0x2a1c24);F(x,-1,x&1?0x2a1c24:BN.h)}
   for(const k of[-1,1])LCK(v,[[6*k,0,5],[8*k,1,7],[8.6*k,4,8.4]],1.2,.7,(t)=>t>.7?0xfffaf0:BN.b);
   // венец: пять перьев, у каждого светлая ость и тёмный кончик
   LAY(v,10,12,PF([[10,7.9,7],[12,7.3,6.4]],2.8),(x,y)=>y===11?TR.b:LT.b,1.4);for(const[a,h,c,b]of[[0,12,TR,-1.6],[-.42,11,TL,-1.8],[.42,11,TL,-1.8],[-.84,9,RD,-2],[.84,9,RD,-2]])for(let i=0;i<=h;i++){const t=i/h,w=t<.2?1:t>.86?1:2-(t>.7?1:0),X=Math.sin(a)*(5+i*.95),Y=11+Math.cos(a)*i*.96,Z=-1+b*t*t*1.8;for(let q=-w;q<=w;q++)v.s(Math.floor(X+q*Math.cos(a)),Math.floor(Y-q*Math.sin(a)*.8-Math.abs(q)*.7),Math.floor(Z),t>.86?c.d:q===0?c.h:q<0?c.b:c.s)}},
  extra:(R,s,J,dr)=>{R.u.el=[-1.15,-1.05];const a=R.u.stf=J(R.u.eR,0,-8,.8);a.rotation.x=2.1;a.rotation.z=.2;dr(a,v=>{LCK(v,[[0,-11,0],[.4,-4,.3],[-.3,8,0],[0,19,0]],1.15,1.05,(t,x,y,z)=>HN(x,y>>1,z)<.2?WD.s:WD.b);for(const y of[-3,0,3])LAY(v,y,y,()=>[0,0,1.9,1.9,2.4],y?RD.b:TR.b);
    for(const k of[-1,1])LCK(v,[[0,17,0],[3.4*k,19,0],[5*k,23,0],[2.6*k,27.4,0]],1.4,.7,(t)=>t>.8?WD.l:WD.b);for(const[x,y,c]of[[-3,14,RD],[-2,12,TL],[2,13,TL],[3,15,RD]])hB(v,x,y,0,1,4,1,(X,Y)=>Y===y?c.d:c.b);hB(v,-2,16,1,4,3,2,(x,y)=>y===16&&(x&1)?0x3a2430:BN.b);for(const x of[-2,1])v.s(x,18,2,0x3a2430)});
   const o=R.u.orb=J(a,0,23,0);dr(o,(v,g)=>ELL(g,0,0,0,3.1,3.1,3.1,(x,y,z,q)=>q<.32?0xf0fff4:HN(x,y,z)<.3?0x9affc0:0x5cf09a))}})}

// Призрак: рваный балахон, в капюшоне пусто, только глаза. На поясе цепь, в груди огонёк
function wraith2(){const R=RIG('ghost',{transparent:true,opacity:.88}),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),C=TN(0x9db4f2),D=TN(0x5a6cb4),K=TN(0x343c70),IC=TN(0xdfeaff),IR=TN(0x8a94ac);
 const fold=(x,z)=>{const a=Math.round((Math.atan2(z+.5,x+.5)+PI)*4.2);return((a%4)+4)%4};
 dr(bd,(v,g)=>{LAY(v,9,33,PF([[9,7.6,6.2],[14,7,5.6],[20,6,4.8],[26,6.6,4.8],[31,6.4,4.4],[33,4.2,3.4]],2.4),(x,y,z)=>{const f=fold(x,z);return y>30?C.l:f===0?D.b:f===2&&y<28?C.l:y<13?D.l:C.b},2.2);
  // разрез на груди, внутри темнота и холодный огонёк
  for(let y=18;y<=30;y++){const w=y>27?1:y<20?0:1;for(let x=-1-w;x<=w;x++)hFr(v,x,y,K.d)}g.s(-1,25,5,0xc8f4ff).s(0,25,5,0xf0fdff).s(-1,24,5,0x8adcff).s(0,24,5,0xc8f4ff).s(-1,26,5,0x8adcff).s(0,23,5,0x6ac0f4);
  LAY(v,16,17,PF([[16,6.9,5.6],[17,6.8,5.5]],2.4),(x,y,z)=>(x+z)&1?IR.b:IR.d,1.3);for(let i=0;i<7;i++)hB(v,3+(i>>2),15-i*2,5+(i&1),1,2,1,i&1?IR.l:IR.s);hB(v,3,0,5,3,3,3,(x,y,z)=>y===2?IR.l:IR.b);
  // оплечье с рваным краем
  LAY(v,28,34,PF([[28,8.8,6.6],[31,7.8,5.9],[34,4.6,4]],2.3),(x,y,z)=>{const q=HN(Math.round(Math.atan2(z,x)*5),2,4);return y<28+q*3?null:y===34?IC.b:fold(x,z)===1?C.b:C.l},1.9)},1,.1);
 const t=u.tl=J(bd,0,10,0);dr(t,v=>{for(let x=-8;x<8;x++)for(let z=-7;z<7;z++){const q=((x+.5)/7.6)**2+((z+.5)/6.2)**2;if(q>1||q<.5)continue;const a=Math.round((Math.atan2(z+.5,x+.5)+PI)*3.2),h=5+Math.floor(HN(a,1,3)*8)-(q>.8?0:2);for(let y=0;y<h;y++)v.s(x,-y,z,y>h-3?K.l:fold(x,z)===0?D.s:y>4?D.b:C.s)}},1,.1);
 const h=u.hd=J(bd,0,32.5,0);dr(h,(v,g)=>{const hd=(x,y,z,o)=>(Math.abs(x+.5)/(7.6+o))**2.4+(Math.abs(y-6.6)/(7.8+o))**2.4+(Math.abs(z+1)/(7.4+o))**2.4<=1;
  for(let x=-9;x<=8;x++)for(let y=-2;y<=15;y++)for(let z=-10;z<=8;z++){if(!hd(x,y,z,0))continue;const o=((x+.5)/5)**2+((y-6)/5.6)**2;if(z>0&&o<1){if(z<=3)v.s(x,y,z,z===3?0x0c0d1c:0x14162c);continue}v.s(x,y,z,z>0&&o<1.5?IC.b:fold(x,z)===0?D.l:y>12?C.l:C.b)}
  LCK(v,[[0,13,-3],[0,16.4,-7],[1,15,-12],[2,11,-14.6]],2.9,.8,(q)=>q>.8?D.b:q>.5?C.s:C.b);
  for(const k of[0,1]){const X=q=>k?q:-q-1;for(const[x,y,c]of[[1,6,0x7ad8ff],[2,6,0xc8f6ff],[3,6,0x7ad8ff],[1,7,0xa8ecff],[2,7,0xffffff],[3,7,0xd8faff],[4,7,0x7ad8ff],[3,8,0xa8ecff],[4,8,0xa8ecff]])g.s(X(x),y,4,c)}for(const[x,y]of[[-2,2],[-1,1],[0,1],[1,2]])g.s(x,y,4,0x5a90d8)},1,.1);
 for(const k of[1,-1]){const a=J(bd,k*7.6,31,0);dr(a,v=>{LAY(v,-14,2,PF([[-14,4.4,4.4,.4],[-9,3.5,3.6,.2],[-2,2.9,3],[1,2.9,3],[2,1.9,2]],2.3),(x,y,z)=>{const q=HN(Math.round(Math.atan2(z,x)*4),k,2);return y<-14+q*3?null:y<-12?D.l:fold(x,z)===0?D.b:y>-3?C.l:C.b},1.7);
   LAY(v,-17,-11,PF([[-17,1.6,2],[-14,1.3,1.4],[-11,1.3,1.4]],2.2),IC.b);for(const[x,z]of[[-2,1],[0,2],[1,1],[-1,-2]]){hB(v,x,-20,z,1,4,1,IC.b);v.s(x,-21,z,IC.h).s(x,-22,z+(z>0?-1:1),IC.h)}if(k>0)for(let i=0;i<6;i++)hB(v,2,-13-i*2,-2+(i&1),1,2,1,i&1?IR.l:IR.s)},k,.1);u[k>0?'aL':'aR']=a}
 return R.g}

// Каменный жук: панцирь из плит со мхом в швах, рог, шесть ног
function beetle2(){const R=RIG('bug'),s=HZ,{bd}=R,dr=FPT(R,s),C=TN(0x7d8798),D=TN(0x474c5c),K=TN(0x2c2e3a),M=TN(0x6e9a42),BN=TN(0xd8c08c),pl=PLT(SPH(26,5),0,8,-3,12.4,9.4,13);
 dr(bd,(v,g)=>{ELL(v,0,7.4,-3,12.2,9.8,13,(x,y,z)=>{if(y<4)return y<2?K.b:K.l;if(x===-1||x===0)return K.b;const[d,k]=pl(x,y,z);if(d<.075)return HN(x>>1,y>>1,z>>1)<.42?M.b:D.d;const q=HN(k,2,4),T=q<.3?C.s:q>.72?C.l:C.b;return HN(x,y,z)<.07?D.l:T});
  // выпуклые плиты и кустики мха
  for(const[x,z,r]of[[-6,-7,3],[5,-9,2.8],[-5,2,2.8],[6,0,3],[-2.6,-12,2.4],[3,4,2.2]]){let y=20;while(y>4&&!v.has(Math.floor(x),y,Math.floor(z)))y--;ELL(v,x,y,z,r,1.9,r,(X,Y,Z)=>Y>y?C.h:C.l)}
  for(let i=0;i<34;i++){const x=Math.floor(HN(i,1,2)*20-10),z=Math.floor(HN(i,5,2)*22-14);let y=20;while(y>8&&!v.has(x,y,z))y--;if(y>9&&HN(x>>2,3,z>>2)<.42)v.s(x,y+1,z,i%3?M.b:M.l)}
  // переднеспинка и голова
  LAZ(v,7,13,PZ([[7,7,9.6,6],[10,6.8,9,5.4],[13,6.2,7,4.2]],2.7),(x,y,z,X,Y)=>Y>.62?(HN(x>>1,1,z)<.3?C.s:C.b):z===13?D.s:Y<-.2?K.l:HN(x>>1,y>>1,z>>1)<.2?D.b:D.l);LAZ(v,12,18,PZ([[12,5.4,5.6,3.9],[16,5,4.8,3.4],[18,4.6,3.4,2.6]],2.7),(x,y,z,X,Y)=>Y>.5?D.l:K.l);
  LCK(v,[[0,8,15],[0,10,19],[0,14,21.4],[0,19,20.6]],2.3,.8,(t,x,y,z)=>t>.8?0xfff2d0:(Math.floor(t*14)%4)===0?BN.s:BN.b);for(const k of[-1,1]){LCK(v,[[3.6*k,3.4,17],[5.4*k,3,20],[3.6*k,3,22.6]],1.3,.7,(t)=>t>.8?BN.l:K.l);LCK(v,[[3*k,8,17],[5.6*k,10,19.4],[8.4*k,9.6,21]],.8,.6,D.l)}
  GEY(v,g,[[3,6,0xff7a4a],[4,6,0xff5a3a],[3,7,0xffc09a],[4,7,0xff7a4a]],20);TWO(v,[[2,6,K.d],[2,7,K.d],[3,8,K.d],[4,8,K.d],[3,5,K.d],[4,5,K.d]],0,20)},1,.1);
 const l=hEdge(LCK(VB(),[[0,0,0],[4.4,2.4,0],[7.4,1,0],[9,-6.6,0]],1.9,1,(t,x,y)=>t>.93?K.d:t>.45&&t<.58?C.b:t>.58?K.l:K.b),.13);BUGL(R,3,8.4,6.6,6,6.6,.4,l,s);return R.g}

// Болотная жаба: бородавки, широкая пасть, светящийся зоб, глаза на макушке
function toad2(){const R=RIG('beast'),s=HZ,{bd,u}=R,J=(p,x,y,z)=>R.j(p,x*s,y*s,z*s),dr=FPT(R,s),C=TN(0x6f9e44),D=TN(0x48702e),L=TN(0xe2dca0),Y=TN(0xc8d05a);u.legs4=[];u.hopy=1;
 dr(bd,(v,g)=>{const n=(x,y,z)=>HN(x>>1,y>>1,z>>1);
  ELL(v,0,8.6,-2.4,12,8.4,12.4,(x,y,z)=>y<5?L.b:y<6?L.s:n(x,y,z)<.13?D.b:y>13?C.l:C.b);LAZ(v,5,14,PZ([[5,8.4,11.2,7],[10,7.8,10.4,5.6],[14,7,8.2,3.6]],2.8),(x,y,z,X,Yy)=>y<7?(y<4?L.s:L.b):n(x,y,z)<.13?D.b:Yy>.6?C.l:C.b);
  // пасть от щеки до щеки, под ней светящийся зоб
  for(let z=4;z<=15;z++)for(const k of[0,1])for(let x=13;x>=0;x--){const X=k?x:-x-1;if(v.has(X,7,z)&&!v.has(X,7,z+1)||v.has(X,7,z)&&!v.has(k?X+1:X-1,7,z)){v.s(X,7,z,0x4a1c20);if(z>9&&v.has(X,8,z))v.s(X,8,z,C.h)}}
  ELL(v,0,3.6,10.6,6.6,3.6,3.6,(x,y,z)=>L.l);for(const[x,y]of[[-3,3],[-1,4],[1,3],[3,4],[0,2],[-2,1],[2,1]]){let z=16;while(z>6&&!v.has(x,y,z))z--;g.s(x,y,z,y>3?0xd8ff6a:0xa8f04a)}
  for(const x of[-4,3])v.s(x,6,13,0xfffaf0),v.s(x,5,13,0xf0e6d0);for(const x of[-2,1]){let z=16;while(z>6&&!v.has(x,10,z))z--;v.s(x,10,z,D.d)}
  // бородавки
  for(const[x,z,r]of[[-6,-3,2],[5,-6,2.2],[-3,-9,1.9],[3,-1,1.7],[8,-1,1.6],[-9,-7,1.7],[0,-5,1.6],[-1,2,1.4],[7,-10,1.6],[-5,-12,1.6]]){let y=20;while(y>4&&!v.has(x,y,z))y--;ELL(v,x+1,y+.4,z+1,r,r*.8,r,(X,Yy)=>Yy>y?Y.l:Y.b)}
  // глаза на буграх: веко, жёлтый белок, щель зрачка
  for(const k of[0,1]){const c=k?6:-6;ELL(v,c,15,5.4,3.7,3.6,3.7,(x,y,z)=>y>16?D.b:C.b);const X=q=>k?q:-q-1;for(const[x,y,q]of[[4,14,0xffb42a],[5,14,0xffc83a],[6,14,0xffc83a],[7,14,0xffb42a],[4,15,0xffd84a],[5,15,0xfff0a0],[7,15,0xffd84a],[5,16,0xffe07a],[7,16,0xffc83a]]){let z=12;while(z>2&&!v.has(X(x),y,z))z--;g.s(X(x),y,z,q)}for(const[x,y]of[[6,15],[6,16],[6,14]]){let z=12;while(z>2&&!v.has(X(x),y,z))z--;v.s(X(x),y,z,0x1c1410);g.s(X(x),y,z,null)}
   for(let x=4;x<=7;x++){let z=12;while(z>2&&!v.has(X(x),17,z))z--;v.s(X(x),17,z+1,D.d)}}},1,.1);
 const web=(v,y,z,w)=>{for(let x=-w;x<w;x++)for(let q=0;q<5;q++){const f=(x+w)%3===0;if(q>2&&!f)continue;v.s(x,y,z+q,f?C.l:D.l)}},
  f=v=>{LAY(v,-4,1,PF([[-4,2,2.1],[1,2.8,3]],2.4),(x,y,z)=>HN(x,y,z)<.12?D.b:C.b);web(v,-5,-1,3);hB(v,-2,-4,0,4,1,2,D.b)},b=v=>{ELL(v,0,1,-1,3.6,4.6,5.6,(x,y,z)=>HN(x>>1,y>>1,z>>1)<.2?D.b:y>3?C.l:C.b);LAY(v,-4,-2,q=>[0,-1,2.2,3.4,2.6],D.l);web(v,-5,-1,4);hB(v,-2,-4,-2,4,1,4,D.b)};
 for(const[x,z]of[[8,6.6],[-8,6.6],[9.8,-7],[-9.8,-7]]){const l=J(bd,x,5,z);dr(l,z>0?f:b,x<0?-1:1,.1);u.legs4.push(l)}return R.g}
