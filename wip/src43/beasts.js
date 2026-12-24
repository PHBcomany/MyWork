// ===== Домашние звери и питомцы: тело, голова, ноги, хвост и крылья на суставах, каждый рисуется одним вызовом =====
// глаз с бликом на передней стенке головы
const EYE=(v,x,y,z,h=2)=>v.b(x,y,z,1,h,1,0x16110f).s(x,y+h-1,z,0xf6f2ea);
function cow(){const R=RIG('beast'),s=1/20,{bd,u}=R,v=VB(),W=0xf6f1e8,B=0x4a3226,PK=0xeba9a0,HF=0x2c2420,HO=0xe8dcc0;u.legs4=[];
 const spot=(x,y,z)=>Math.sin(x*.42+z*.36+1.1)+Math.sin(z*.47-y*.33+.5)+Math.sin(y*.45+x*.33+2.4)>.62,k=(y,a,b)=>.86+.2*Math.max(0,Math.min(1,(y-a)/(b-a))),coat=(x,y,z)=>sd(spot(x,y,z)?B:W,k(y,9,21)*(.965+.07*HN(x,y,z)));
 RBX(v,-7,9,-12,14,12,23,coat,3);ELL(v,0,12,-1,7.4,5.6,9.5,(x,y,z)=>y<8?0xf0cfc4:coat(x,y,z));RBX(v,-5,10,9,10,11,4,coat,3);v.b(-1,21,-9,2,1,15,(x,y,z)=>sd(coat(x,y,z),.92));
 RBX(v,-3,6,-9,6,4,6,PK,1);for(const[x,z]of[[-2,-8],[1,-8],[-2,-5],[1,-5]])v.b(x,4,z,1,2,1,sd(PK,.86));R.m(bd,v,s);
 for(const[x,z]of[[4.4,7],[-4.4,7],[4.4,-9],[-4.4,-9]]){const l=R.j(bd,x*s,10*s,z*s);u.legs4.push(l);const q=VB(),i=u.legs4.length;RBX(q,-2,-10,-2,4,12,4,(a,y,b)=>y<-8?HF:sd(y>-3&&(i===1||i===4)?B:W,k(y,-10,1)*(.96+.07*HN(a+i*3,y,b))),1);q.b(-2,-6,1,4,2,1,sd(W,.93)).b(0,-10,2,1,2,1,0x18120f).b(-1,-10,2,1,2,1,HF).b(-2,-10,2,1,2,1,HF);R.m(l,q,s)}
 const h=u.hd=R.j(bd,0,18*s,11*s),q=VB();RBX(q,-4,-5,-2,8,9,6,(x,y,z)=>sd(W,k(y,-6,4)),2);q.b(-4,-5,1,8,1,2,0xb8342e).b(-5,-4,1,1,6,2,0xb8342e).b(4,-4,1,1,6,2,0xb8342e);
 RBX(q,-4,-1,3,8,8,8,(x,y,z)=>sd(Math.abs(x+.5)<1.6?W:B,.9+.03*y+.05*HN(x,y,z)),2);RBX(q,-4,-4,8,8,6,6,(x,y,z)=>y<-2?sd(PK,.9):PK,2);q.s(-3,0,13,0x7a4440).s(2,0,13,0x7a4440).s(-3,-1,13,0x7a4440).s(2,-1,13,0x7a4440).b(-2,-3,13,4,1,1,0xa8625c);
 EYE(q,-4,3,10);EYE(q,3,3,10);q.b(-4,5,10,1,1,1,sd(B,.7)).b(3,5,10,1,1,1,sd(B,.7));for(const g of[-1,1]){const x=g<0?-9:4;q.b(x,4,4,5,2,1,B).b(x+(g<0?0:1),3,4,4,1,1,sd(B,.85)).b(x+1,4,5,3,1,1,PK);const X=g<0?-4:2;q.b(X,7,4,2,1,2,HO).b(X+g,8,4,2,1,2,HO).b(X+g*2,9,4,1,2,2,HO).b(X+g*2,11,5,1,1,1,0x8a7a62)}
 q.b(-1,7,4,3,1,4,B).b(-1,6,10,2,2,1,sd(B,1.15)).s(0,5,11,B);q.b(-1,-7,2,3,2,2,GOLD).b(-2,-8,1,5,1,4,GOLD).s(0,-9,3,0x6a4a12);R.m(h,q,s);
 const t=u.tail=R.j(bd,0,19*s,-12*s);R.m(t,VB().b(-1,-9,-1,1,10,1,sd(W,.86)).b(-1,0,-1,2,1,1,W).b(-2,-13,-2,3,5,3,B).b(-1,-14,-1,1,1,1,sd(B,.8)),s);t.rotation.x=.16;return R.g}
function sheep(){const R=RIG('beast'),s=1/21,{bd,u}=R,v=VB(),W=0xf7f3ea,F=0x4c3e3a,F2=0x6a5852;u.legs4=[];
 const curl=(x,y,z)=>HN((x+80)>>1,(y+80)>>1,(z+80)>>1),wool=a=>(x,y,z,q)=>{const c=curl(x,y,z);return q>.66+.34*c?null:sd(W,(.82+.2*Math.max(0,Math.min(1,(y-a)/13)))*(.95+.09*c))};
 ELL(v,0,12.5,-1,8.4,7.6,11,wool(6));ELL(v,0,17,-6,5,3.4,5,wool(6));R.m(bd,v,s);
 for(const[x,z]of[[3.4,5],[-3.4,5],[3.4,-7],[-3.4,-7]]){const l=R.j(bd,x*s,8*s,z*s),q=VB();RBX(q,-1,-8,-1,3,8,3,(a,y,b)=>y<-6?0x241c1a:sd(F,.95+.1*HN(a,y,b)),0);ELL(q,.5,-1,.5,2.8,3,2.8,wool(-6));R.m(l,q,s);u.legs4.push(l)}
 const h=u.hd=R.j(bd,0,15*s,8*s),q=VB();RBX(q,-3,-4,1,6,8,6,(x,y,z)=>sd(F,.94+.02*y+.08*HN(x,y,z)),1);RBX(q,-3,-5,5,6,5,4,F2,1);q.b(-1,-3,9,2,1,1,0x2a1e1c).s(-2,-2,8,0x2a1e1c).s(1,-2,8,0x2a1e1c).b(-1,-5,8,2,1,1,0x3a2c2a);
 EYE(q,-3,0,6);EYE(q,2,0,6);q.s(-3,0,7,0x16110f).s(2,0,7,0x16110f);for(const g of[-1,1]){const x=g<0?-7:3;q.b(x,1,2,4,2,1,F).b(x+(g<0?0:1),0,2,3,1,1,F).b(x+1,1,3,2,1,1,0xb88a84)}ELL(q,0,4.4,2.4,4.6,3.2,4.2,wool(-2));ELL(q,0,-1,-1,4.4,5,3.4,wool(-6));R.m(h,q,s);
 const t=u.tail=R.j(bd,0,13*s,-11*s);R.m(t,ELL(VB(),0,0,-1,2.6,2.8,2.8,wool(-4)),s);return R.g}
function hen(){const R=RIG('beast'),s=1/24,{bd,u}=R,v=VB(),A=0xc9743a,N=0xeaa648,D=0x2f3a35,RD=0xd8352c,Y=0xeca534;u.legs4=[];
 const fe=(c,k=1)=>(x,y,z)=>sd(c,k*(((y+((z+40)>>1)+Math.abs(x))%3)?1.04:.86)*(.96+.08*HN(x,y,z)));
 ELL(v,0,9,0,5,4.8,6.6,(x,y,z)=>y<6?sd(N,.95):fe(A,.84+.03*(y-4))(x,y,z));ELL(v,0,10,4,3.8,4,3.4,fe(N,.96));for(let i=-2;i<=2;i++){const b=Math.abs(i);for(let j=0;j<7-b;j++)v.b(i,10+j,-6-Math.floor(j*.7)+(b>1?1:0),1,2,2,j>4-b?sd(D,.8):j>1?D:sd(A,.8))}R.m(bd,v,s);
 for(const g of[-1,1]){const l=R.j(bd,2*g*s,5*s,0),q=VB().b(-1,-1,-1,2,2,2,sd(A,.8)).b(0,-5,0,1,4,1,Y).b(-1,-5,0,3,1,1,Y).b(-1,-5,1,1,1,2,Y).b(1,-5,1,1,1,2,Y).b(0,-5,1,1,1,2,sd(Y,.9)).s(0,-5,-1,Y);R.m(l,q,s);u.legs4.push(l);
  const w=R.j(bd,g*4.6*s,11.5*s,2*s),p=VB(),x=g<0?-1:0;p.b(x,-3,-6,1,4,7,fe(A,1.06)).b(x,-4,-7,1,2,5,sd(A,.74)).b(x,-2,-8,1,2,2,D).b(x,-3,-7,1,1,2,D).b(x+g,-2,-4,1,3,5,fe(A,1.14));R.m(w,p,s);u[g<0?'wR':'wL']=w}
 const h=u.hd=R.j(bd,0,12*s,4.5*s),q=VB();RBX(q,-2,-2,-1,4,5,4,fe(N,1.02),1);RBX(q,-2,3,0,4,4,4,sd(N,1.05),1);q.b(-1,4,4,2,1,2,Y).b(-1,3,4,2,1,1,sd(Y,.8)).b(-1,1,4,1,2,1,RD).b(0,1,4,1,2,1,sd(RD,.86)).b(-1,7,0,2,1,4,RD).b(-1,8,0,2,1,1,RD).b(-1,8,2,2,2,1,RD).s(-1,8,4,RD).s(0,8,4,RD);for(const x of[-2,1])q.s(x,5,3,0x140f0d).s(x,6,3,0xf6f2ea);q.s(-2,4,3,0xe8604a).s(1,4,3,0xe8604a);R.m(h,q,s);return R.g}
function boar(kid){const R=RIG('beast'),s=1/22,{bd,u}=R,v=VB(),C=kid?0xb87a48:0x6e4a34,D=kid?0x7a4a2c:0x3c281e,L=kid?0xe8c894:0x9a7450,SN=0xc98d80,IV=0xf4ecd4;u.legs4=[];
 const co=(x,y,z)=>{if(kid&&z>-9&&z<6&&(y>13?(x+61)%3===0:y===12||y===9)&&(z+y*2+90)%8>0)return sd(L,1.02);const h=HN(x,y,z);return h>.93?sd(L,.9):sd(C,(.8+.28*Math.max(0,Math.min(1,(y-5)/11)))*(.92+.14*h))};
 RBX(v,-5,6,-10,10,10,17,co,3);if(!kid)ELL(v,0,11.5,3,6,6,6.6,co);v.b(-4,6,-7,8,1,12,sd(L,.92));if(!kid)for(let z=-9;z<8;z++){const H=1+Math.round(1.6*Math.sin((z+9)/17*PI)+HN(z,3,1)*1.4),y=z>-3?17:15;v.b(-1,y,z,2,H,1,sd(D,.9+.3*HN(z,1,2))).s(-2,y-(z>-3?1:0),z,D).s(1,y-(z>-3?1:0),z,D)}R.m(bd,v,s);
 for(const[x,z]of[[3.4,5],[-3.4,5],[3.4,-7],[-3.4,-7]]){const l=R.j(bd,x*s,7*s,z*s),q=VB();RBX(q,-2,-7,-2,4,9,4,(a,y,b)=>y<-5?0x1e1613:sd(y<-2?D:C,.9+.16*HN(a+x,y,b)),1);q.b(-1,-7,2,1,2,1,0x1e1613).b(0,-7,2,1,2,1,0x2c211c);R.m(l,q,s);u.legs4.push(l)}
 const h=u.hd=R.j(bd,0,12*s,7*s),q=VB();RBX(q,-4,-5,-1,8,9,6,(x,y,z)=>sd(C,(.86+.03*(y+5))*(.94+.12*HN(x,y,z))),2);RBX(q,-3,-5,4,6,7,4,(x,y,z)=>sd(C,.86+.04*(y+5)),1);q.b(-3,2,2,6,2,2,sd(C,1.1));RBX(q,-2,-5,7,5,5,4,sd(C,.8),1);q.b(-2,-5,11,5,4,1,SN).b(-1,-6,11,3,1,1,sd(SN,.8)).s(-1,-3,12,0x5a2e2a).s(1,-3,12,0x5a2e2a).b(-1,-1,11,3,1,1,SN);
 for(const x of[-3,2]){if(kid)q.b(x,2,4,1,2,1,0x140f0d).s(x,3,4,0xf6f2ea);else q.s(x,2,5,0x140f0d).b(x,2,4,1,1,1,0xffc85a).b(x,3,4,1,1,1,D).s(x+(x<0?1:-1),3,4,D)}for(const g of[-1,1]){const x=g<0?-5:3;q.b(x,3,0,2,3,1,D).b(x,3,1,2,2,1,sd(SN,.72)).s(x+(g<0?0:1),6,0,D);if(!kid){const X=g<0?-3:3;q.b(X,-5,8,1,1,3,IV).b(X+g,-4,9,1,2,1,IV).s(X+g,-2,8,IV).s(X+g,-1,8,0xfffaf0)}}if(!kid)for(let z=0;z<5;z++)q.b(-1,4,z,2,1+((z*3)%2),1,D);R.m(h,q,s);
 const t=u.tail=R.j(bd,0,13*s,-10*s);R.m(t,VB().b(-1,-1,-2,1,1,2,D).b(-1,-3,-3,1,3,1,D).b(-1,-5,-3,1,2,1,sd(D,.8)).s(-2,-5,-3,D).s(0,-5,-3,D),s);return R.g}
function bear(c=0x7a5236,dk=0x543422,lt=0xb48a60,collar=0xc03a3a){const R=RIG('beast'),s=1/18,{bd,u}=R,v=VB();u.legs4=[];
 const co=(x,y,z)=>sd(c,(.78+.32*Math.max(0,Math.min(1,(y-7)/14)))*(.92+.15*HN(x,y,z)));RBX(v,-6,8,-10,12,11,19,co,3);ELL(v,0,15,3,6.4,6.4,6.6,co);ELL(v,0,13,-7,6.4,6.6,5.4,co);RBX(v,-4,7,-7,8,2,14,sd(lt,.86),1);
 for(let i=0;i<4;i++){const y=11+i;v.b(-1-i>>0,y,9,1,1,1,0xf0e2c0).b(i,y,9,1,1,1,0xf0e2c0)}R.m(bd,v,s);
 for(const[x,z]of[[3.6,6],[-3.6,6],[3.8,-7],[-3.8,-7]]){const l=R.j(bd,x*s,9*s,z*s),q=VB();RBX(q,-2,-9,-2,5,11,5,(a,y,b)=>y<-7?dk:sd(c,(.8+.02*(y+9))*(.92+.15*HN(a+x*3,y,b))),1);q.b(-2,-9,3,5,2,1,dk);for(const a of[-2,0,2])q.s(a,-9,4,0xf0e8d4);R.m(l,q,s);u.legs4.push(l)}
 const h=u.hd=R.j(bd,0,16*s,8*s),q=VB();RBX(q,-4,-5,-2,9,9,4,co,2);RBX(q,-5,-4,1,10,10,8,(x,y,z)=>sd(c,(.88+.022*(y+4))*(.94+.12*HN(x,y,z))),2);RBX(q,-3,-4,8,6,6,4,(x,y)=>y>0?sd(lt,1.06):lt,1);q.b(-1,0,11,2,2,1,0x16100e).b(-2,1,11,4,1,1,0x16100e).s(-1,1,12,0x4a3a36).b(-1,-2,11,2,2,1,sd(lt,.62)).b(-2,-3,11,4,1,1,sd(lt,.62));
 EYE(q,-3,2,9);EYE(q,2,2,9);q.b(-4,4,8,2,1,1,dk).b(2,4,8,2,1,1,dk);for(const g of[-1,1]){const x=g<0?-4.5:4.5;ELL(q,x,6,3.5,2.3,2.6,1.6,dk);ELL(q,x,6,4.6,1.3,1.5,1,lt)}
 if(collar){BX(q,-6,-5,1,12,8,2,(x,y)=>x<-5||x>4||y<-4?(x<-5||x>4)&&y<-4?null:sd(collar,.9+.02*y):null);q.b(-1,-7,2,2,3,2,GOLD).s(0,-6,4,0xfff0b0)}R.m(h,q,s);
 const t=u.tail=R.j(bd,0,14*s,-11*s);R.m(t,ELL(VB(),0,0,0,2.2,2.2,2,dk),s);return R.g}
// готовое тело вида хранится одно, копия стоит доли миллисекунды
const BEAP=new Map(),BEAF={hen,cow,sheep,boar:()=>boar(),piglet:()=>boar(1),bear:()=>bear(),dog:()=>wolf(0x9a8f84,0x6e655c,0xc8beb2,0xc03a3a)},beastOf=(k,kl=1)=>{let p=BEAP.get(k);if(!p)BEAP.set(k,p=rigBake(BEAF[k]()));return rigCopy(p,kl)};
// шаг подогнан под скорость: ступня стоит на месте, пока тело едет над ней. st: длина ноги, am: размах, v: скорость шагом
const FRL={cow:{v:.5,st:.5,am:.42,hg:.98,r:.95,h:1.85},sheep:{v:.6,st:.38,am:.5,hg:.82,r:.72,h:1.5},hen:{v:.62,st:.21,am:.62,hg:.62,r:.42,h:1.2},boar:{v:.7,st:.32,am:.55,hg:.5,r:.74,h:1.4}};
const legRun=(u,ph,a)=>{const L=u.legs4;if(L.length<4){L.forEach((l,i)=>l.rotation.x=Math.sin(ph+(i?PI:0))*a);return}L[0].rotation.x=Math.sin(ph)*a;L[1].rotation.x=Math.sin(ph+PI)*a;L[2].rotation.x=Math.sin(ph+PI+.45)*a;L[3].rotation.x=Math.sin(ph+.45)*a};
let FVO=6;
// жизнь в загоне: ходит, щиплет траву, поднимает голову на героя; курица пугается и хлопает крыльями; голодный стоит понуро
function farmMove(a,dt,all){const u=a.userData,t=u.t,k=t.k||'boar',q=FRL[k],B=u.pb,sc=a.scale.x,dx=P.pos.x-a.position.x,dz=P.pos.z-a.position.z,dh=Math.hypot(dx,dz),hun=t.food<30,m=.25+q.r*sc,e=Math.min(1,dt*6);
 if(u.mt===undefined){u.mt=rnd(0,2);u.md=3;u.sp=u.ph=u.hx=u.hy=u.fr=u.vo=0;u.go=a.rotation.y;u.tm=rnd(0,9);u.rf=rnd(4,12)}
 u.tm+=dt;u.mt-=dt;if(u.mt<=0){const r=Math.random();u.md=hun?(r<.35?1:2):r<.46?1:r<.84?2:3;u.mt=u.md===1?rnd(1.8,4.4):rnd(2,5);if(u.md===1)u.go=a.rotation.y+rnd(-1.5,1.5)}
 if(k==='hen'&&dh<1.9&&u.fr<=0){u.fr=1.1;u.md=1;u.mt=1.1;u.go=Math.atan2(-dx,-dz)+rnd(-.5,.5);sfx('v_hen',{f:1})}
 if(u.fr>0)u.fr-=dt;const run=u.fr>0;u.sp+=((u.md===1?q.v*(run?3:hun?.6:1):0)-u.sp)*Math.min(1,dt*5);
 for(const b of all)if(b!==a&&b.userData.pb===B){const x=a.position.x-b.position.x,z=a.position.z-b.position.z,d=Math.hypot(x,z)||.01,w=(q.r*sc+FRL[b.userData.t.k||'boar'].r*b.scale.x)*.82;if(d<w){const f=Math.min(1,dt*1.4)*(w-d)/d;a.position.x+=x*f;a.position.z+=z*f;if(u.md===1&&Math.random()<dt*3)u.go=Math.atan2(x,z)}}
 a.rotation.y=lerpA(a.rotation.y,u.go,Math.min(1,dt*(run?9:2.4)));
 if(u.sp>.02){const nx=a.position.x+Math.sin(a.rotation.y)*u.sp*dt,nz=a.position.z+Math.cos(a.rotation.y)*u.sp*dt;if(nx>B[0]+m&&nx<B[1]-m&&nz>B[2]+m&&nz<B[3]-m){a.position.x=nx;a.position.z=nz}else{u.go=Math.atan2((B[0]+B[1])/2-a.position.x,(B[2]+B[3])/2-a.position.z)+rnd(-.6,.6)}}
 a.position.x=Math.max(B[0]+m,Math.min(B[1]-m,a.position.x));a.position.z=Math.max(B[2]+m,Math.min(B[3]-m,a.position.z));
 u.ph+=u.sp*dt*PI/(2*q.st*sc*Math.sin(q.am));const g=Math.min(1,u.sp/(q.v*.55)),A=q.am*g;legRun(u,u.ph,A);
 const eat=u.md===2&&u.sp<.15;let hx=0,hy=0,bx=0;if(eat){if(hun)hx=q.hg*.5+Math.sin(u.tm*1.1)*.04;else if(k==='hen'){const p=Math.max(0,Math.sin(u.tm*8.5));bx=.34;hx=q.hg+p*.55;hy=Math.sin(u.tm*1.7)*.35}else{hx=q.hg+Math.sin(u.tm*6.5)*.05;bx=.05;hy=Math.sin(u.tm*.9)*.3}}
 else if(u.md===3&&dh<6)hy=Math.max(-.95,Math.min(.95,lerpA(0,Math.atan2(dx,dz)-a.rotation.y,1)));else if(u.md===3)hy=Math.sin(u.tm*.8)*.6;else hx=Math.sin(u.ph*2)*.05*g;
 if(u.vo>0){u.vo-=dt;hx=-.34;hy*=.4}u.hx+=(hx-u.hx)*e*(k==='hen'?2.6:1);u.hy+=(hy-u.hy)*e*.7;u.hd.rotation.x=u.hx;u.hd.rotation.y=u.hy;
 u.bd.rotation.x+=(bx-u.bd.rotation.x)*e;u.bd.rotation.z=Math.sin(u.ph)*.03*g;u.bd.position.y=Math.abs(Math.sin(u.ph))*.022*g+Math.sin(u.tm*1.6)*.004;
 if(u.tail)k==='cow'?(u.tail.rotation.z=Math.sin(u.tm*2.2)*.2+Math.max(0,Math.sin(u.tm*.7)-.8)*3.4*Math.sin(u.tm*9),u.tail.rotation.x=.16+.1*Math.sin(u.tm*1.3)):(u.tail.rotation.y=Math.sin(u.tm*(eat?13:4))*(k==='sheep'?.3:.5));
 if(u.wL){u.rf-=dt;if(u.rf<-.6)u.rf=rnd(5,14);const f=run?.75+Math.sin(u.tm*34)*.65:u.rf<0?.3+Math.sin(u.tm*30)*.25:0;u.wL.rotation.z+=(f-u.wL.rotation.z)*Math.min(1,dt*22);u.wR.rotation.z=-u.wL.rotation.z;a.position.y=run?Math.abs(Math.sin(u.tm*9))*.16:Math.max(0,a.position.y-dt)}
 return dh}
// голоса: по одному и только рядом
function farmVoice(dt,L){if((FVO-=dt)>0||!L.length)return;FVO=rnd(8,20);const a=pick(L);if(Math.hypot(P.pos.x-a.position.x,P.pos.z-a.position.z)>9)return;a.userData.vo=.9;sfx('v_'+(a.userData.t.k||'boar'),{k:a.scale.x})}
// питомец у будки: сперва поворачивает голову, потом переступает и разворачивается сам; рад хозяину
function petIdle(o,dt,k){const u=o.userData,dx=P.pos.x-o.position.x,dz=P.pos.z-o.position.z,d=Math.hypot(dx,dz);u.tm=(u.tm||0)+dt;let w=Math.atan2(dx,dz)-o.rotation.y;w=Math.atan2(Math.sin(w),Math.cos(w));if(d>9)w=0;
 if(Math.abs(w)>1.05)u.tr=1;else if(Math.abs(w)<.12)u.tr=0;const tr=u.tr?1:0;if(tr)o.rotation.y+=Math.sign(w)*Math.min(Math.abs(w),dt*2.4);u.ta=(u.ta||0)+(tr-(u.ta||0))*Math.min(1,dt*8);legRun(u,u.tm*11,.34*u.ta);
 const near=d<3.4;if(near&&!u.nr){u.jy=.55;sfx('v_'+(k==='bear'?'bear':'dog'))}u.nr=d<5?(near||u.nr):0;if(u.jy>0)u.jy-=dt;const j=u.jy>0?Math.abs(Math.sin(u.jy/.55*PI*2))*.12:0;
 u.bd.position.y=j+Math.sin(u.tm*1.8)*.008;u.hd.rotation.y+=(Math.max(-.85,Math.min(.85,w))-u.hd.rotation.y)*Math.min(1,dt*6);u.hd.rotation.x+=((u.jy>0?-.3:near?-.12:Math.sin(u.tm*.7)*.06)-u.hd.rotation.x)*Math.min(1,dt*8);u.tail.rotation.y=Math.sin(u.tm*(near?17:5))*(near?.7:.35)}
