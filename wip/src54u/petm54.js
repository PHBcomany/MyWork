// ===== Питомцы: шесть видов, у каждого пять окрасов. Окрас: имя, основной тон, тёмный верх, светлый низ, ошейник, добавочный тон или узор, свечение у редких =====
const PETC={
 wolf:[['Серый',0x7d7f8c,0x4c4d5e,0xd6d0c8,0xc03a3a,0xd8952e],['Бурый',0xb39874,0x7e6248,0xefe4d0,0xc03a3a,0x7a4a24],['Белый',0xe3e8ef,0xb3bfd0,0xffffff,0x3a6ab0,0x4a8ad0],['Чёрный',0x45434f,0x282631,0x7a7584,0xc08a2a,0xe0b030],['Лунный',0x4a64a0,0x2a3a6e,0xa9c8f2,0xdfe6f2,0x9af0ff,0x8ae6ff]],
 bear:[['Бурый',0x85593a,0x5e3d28,0xc79c70,0xc03a3a],['Чёрный',0x4a4349,0x2c282f,0xa0826a,0xc08a2a],['Белый',0xe6e9ec,0xbac6d2,0xfafcff,0x3a6ab0],['Медовый',0xc99350,0x94632f,0xf0d09a,0x3a7a4a],['Панда',0xf0ede6,0xd8d4cc,0xffffff,0x3a8a4a,0x2d2a35]],
 fox:[['Рыжая',0xd9762f,0xa84f1c,0xfaf0e0,0x3a6ab0,0x34262a],['Чернобурая',0x4c4d5a,0x2b2a34,0xc6ccd8,0xc03a3a,0x1f1d26],['Песец',0xe8edf4,0xbccadb,0xffffff,0xc03a3a,0xaab9cc],['Песочная',0xe0bd86,0xb98f58,0xfff4dc,0x3a7a6a,0x8a6238],['Огненная',0xc23a1c,0x7a1c14,0xffc86a,0xe0b040,0x3a1416,0xffa02a]],
 cat:[['Рысь',0xc99a62,0x8a5f38,0xf4e6d0,0xc03a3a,'s'],['Барс',0xccd0d8,0x555a69,0xf6f7fa,0x3a6ab0,'r'],['Пантера',0x3d3a49,0x25232e,0x5a5668,0xc08a2a,'n'],['Тигр',0xe38c34,0x33232a,0xfbf1e2,0x3a7a4a,'t'],['Призрачная',0x5a4690,0x36286a,0xa894e0,0xe0e6f0,'g',0xc79aff]],
 boar:[['Бурый',0x7c543a,0x4a3322,0xa98560,0xc03a3a],['Чёрный',0x4b454c,0x2a272e,0x7d7270,0xc08a2a],['Рыжий',0xb06a34,0x6e3a1e,0xe0ac74,0x3a6ab0],['Седой',0xc4c1c0,0x837f86,0xeeeae4,0xc03a3a],['Рудный',0x6c7480,0x434a58,0xa2aab4,0xe0b040,0,0xffb43a]],
 owl:[['Бурая',0x9a6e46,0x5f4028,0xecd9b4,0xc03a3a,0xffc23a],['Полярная',0xeef1f5,0x8d99aa,0xffffff,0x3a6ab0,0xffd23a],['Сипуха',0xd9a45c,0x8a6238,0xfff4e2,0x3a7a4a,0x3a2418],['Серая',0x7f828f,0x4a4c5a,0xd5d6dc,0xc08a2a,0xff9a2a],['Звёздная',0x3c3a7c,0x24224e,0x8a86d8,0xe0e6f0,0xa8f0ff,0xb8e8ff]]};
// светящаяся точка на боку: x самый дальний кубик этой высоты и длины, с двух сторон
const SIDE=(v,g,y,z,c)=>{for(const k of[0,1]){let x=14;while(x>0&&!v.has(k?x:-x-1,y,z))x--;if(x>0)g.s(k?x:-x-1,y,z,c)}};
// лапа: бедро, голень, стопа. h высота, r полуширина бедра, S тон носка, so до какой высоты носок, bk задняя с изломом
const PAWL=(v,h,r,F,S,so,bk)=>{const a=-Math.round(h*.42);
 LAY(v,a,2,PF(bk?[[a,r*.76,r*.9,-.6],[-1,r,r*1.45,.1],[2,r*.78,r*1.1,.4]]:[[a,r*.78,r*.84],[-1,r,r*1.18],[2,r*.8,r]],2.6),PL2(F));
 LAY(v,-h+1,a,PF(bk?[[-h+1,r*.66,r*.7,-.9],[-h*.66,r*.64,r*.74,-1.7],[a,r*.74,r*.84,-.7]]:[[-h+1,r*.66,r*.7],[a,r*.74,r*.8]],2.8),(x,y)=>y<so||y===so&&(x&1)?S.b:F.b);
 LAY(v,-h,-h+1,q=>[0,bk?.2:.8,r*.94,r*1.2-(q+h)*.4,3],(x,y)=>y===-h?S.s:S.l)};
function fox(K){const[R,bd,u,J,dr]=BRIG(),F=TN(K[1]),D=TN(K[2]),L=TN(K[3]),S=TN(K[5]),GW=K[6];
 const B=PZ([[-10,12.4,2.2,2.2],[-8,12.3,3.7,3.6],[-4,12,3.9,3.7],[0,12,4.1,4.1],[4,12.4,4.4,4.7],[7,13.6,4,4.4],[9,15,3,3.4]],2.5);
 dr(bd,(v,g)=>{LAZ(v,-10,9,B,FUR3(D,F,L,.74,-.42));FFR(v,4,9,B,1,12,4,(x,y,z,X,Y)=>Y<.05?(z<4?L.s:L.b):Y>.62?D.l:F.l);
  for(let i=0;i<4;i++)hB(v,-1,Math.round(15.6-i*.1),-i*3-1,2,1,3,D.b);
  for(const[x,w,h]of[[-1,2,5],[-3,2,3],[1,2,3]])for(let j=0;j<h;j++)hB(v,x,10-j,8-(j>>1),w,1,2,j>h-2?L.s:L.b);COLR(v,8,()=>[0,14.6,4.7,5,2.6],K[4])},1,.07);
 for(const[x,z]of[[2.9,5.2],[-2.9,5.2],[2.8,-6.4],[-2.8,-6.4]]){const l=J(bd,x,10,z);dr(l,v=>PAWL(v,10,2.35,F,S,-5,z<0),x<0?-1:1,.07);u.legs4.push(l)}
 const h=u.hd=J(bd,0,17.4,8.6);
 dr(h,(v,g)=>{LAZ(v,-3,6,PZ([[-3,-.8,3.6,3.8],[0,.5,5.4,4.6],[2,.6,5.7,4.5],[4,.2,5,3.8],[6,-.5,3.6,2.8]],2.7),(x,y,z,X,Y)=>Y<-.2||X>.7&&Y<.3?(Y<-.62?L.s:L.b):Y>.6?D.l:F.b);
  // щёки: светлые пряди в стороны и вниз
  for(const k of[0,1]){const X=q=>k?q:-q-1;for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)for(let q=0;q<2;q++)v.s(X(4+i),-j,1-j+q,j>2||i===3-j?L.s:L.b)}
  LAZ(v,6,12,PZ([[6,-1.3,3,2.4],[9,-1.7,2.2,1.8],[12,-1.9,1.6,1.3]],2.9),(x,y,z,X,Y)=>Y>.05?(Y>.6?F.l:F.b):L.b);hB(v,-1,-2,12,2,2,2,0x1c1822);v.s(-1,-1,13,0x5a5468).s(0,-1,13,0x5a5468);
  for(let z=8;z<12;z++)for(const k of[0,1])for(let x=4;x>0;x--)if(v.has(k?x:-x-1,-3,z)){v.s(k?x:-x-1,-3,z,0x3a1c20);break}
  HEYE(v,2,1,2,GW?0xffb040:0x8a4a1c);for(const k of[0,1]){const X=q=>k?q:-q-1;hFr(v,X(4),2,S.b);hFr(v,X(1),0,F.s);
   // уши: высокие, сзади тёмные, внутри светлые
   for(let j=0;j<8;j++){const w=[5,5,4,4,3,3,2,1][j],x0=[1,1,2,2,3,3,4,4][j];for(let i=0;i<w;i++){const n=i>0&&i<w-1&&j<6;if(n&&GW)g.s(X(x0+i),4+j,0,j>2?0xffd86a:0xff9a2a);else v.s(X(x0+i),4+j,0,n?L.s:j>4?S.b:F.b);v.s(X(x0+i),4+j,-1,j>3?S.b:F.s);if(j<4)v.s(X(x0+i),4+j,-2,F.s)}}}},1,.07);
 const t=u.tail=J(bd,0,13.6,-9.2),TL=PZ([[-21,5,1.3,1.3],[-18,3.6,3,3],[-12,1.6,4.5,4.5],[-7,.4,3.9,3.9],[-2,0,2,2],[2,0,1.6,1.6]],2.4);
 dr(t,(v,g)=>{LAZ(v,-21,2,TL,(x,y,z,X,Y)=>{const q=z-((x+y+40)&1);if(q<-15){if(GW){g.s(x,y,z,z<-19?0xfff0a0:z<-17?0xffc040:0xff8a2a);return F.b}return Y<-.4?L.s:L.b}return Y>.35?D.b:Y<-.45?F.l:F.b});FFR(v,-9,-6,TL,.8,10,3,(x,y,z,X,Y)=>Y>.3?D.b:F.l)},1,.07);t.rotation.x=.34;return R.g}
// дикая кошка: рысь, барс, пантера, тигр и призрачная. Узор шкуры ложится по дуге тела
function cat(K){const[R,bd,u,J,dr]=BRIG(),F=TN(K[1]),D=TN(K[2]),L=TN(K[3]),W=K[5],GW=K[6],lynx=W==='s',md=(a,n)=>((a%n)+n)%n;
 const pat=(x,y,z,cy,r)=>{if(W==='n')return 0;const a=Math.atan2(x+.5,y+.5-cy);if(Math.abs(a)>2.1)return 0;const s=Math.floor(a*r+40);if(W==='t')return Math.sin(z*1.05+Math.abs(a)*1.7+HN(s>>2,z>>2,3)*1.1)>.52&&Math.abs(a)<1.95;
   if(W==='r'){const i=md(z+((Math.floor(s/5)&1)?2:0),5),j=md(s,5);return HN(Math.floor(z/5),Math.floor(s/5),5)<.86&&(i<4&&(j===0||j===3)||j<4&&(i===0||i===3))&&!((i===0||i===3)&&(j===0||j===3))}
   return HN(z>>1,s>>1,W==='g'?9:7)<(W==='g'?.13:.2)};
 const skin=(cy,r,a,b)=>{const f=FUR3(D,F,L,a,b);return(x,y,z,X,Y)=>pat(x,y,z,cy,r)?(Y>.5?D.d:D.b):f(x,y,z,X,Y)},top=W==='n'||W==='g'?.6:1.4;
 const B=PZ([[-12,13.6,2.6,2.6],[-10,13.8,4.3,4.4],[-6,13.5,4.6,4.4],[-1,13.1,4.4,4.3],[4,13.5,5,5.1],[8,14.6,4.6,5],[10,15.8,3.6,4]],2.5);
 dr(bd,(v,g)=>{LAZ(v,-12,10,B,skin(13.5,4.7,top,-.56));if(W==='g')for(let z=-11;z<9;z++)for(let x=-7;x<7;x++)for(let y=9;y<20;y++)if(v.has(x,y,z)&&pat(x,y,z,13.5,4.7)&&(!v.has(x+Math.sign(x+.5),y,z)||!v.has(x,y+1,z)))g.s(x,y,z,GW);
  if(lynx)FFR(v,5,10,B,1,12,4,(x,y,z,X,Y)=>Y<-.1?L.b:Y>.6?D.l:F.l);for(let j=0;j<4;j++)hB(v,-2+(j>>1),11-j,9-(j>>1),4-(j>>1)*2,1,2,j>2?L.s:L.b);COLR(v,9,()=>[0,15.6,5.1,5.3,2.6],K[4])},1,.07);
 for(const[x,z]of[[3.2,6],[-3.2,6],[3.1,-7.6],[-3.1,-7.6]]){const l=J(bd,x,11,z);dr(l,v=>{PAWL(v,11,2.7,F,W==='n'||W==='g'?D:L,-9,z<0);if(W==='t')for(const y of[-2,-5,-7])for(let X=-3;X<=3;X++)for(let Z=-4;Z<=4;Z++)if(v.has(X,y,Z)&&!v.has(X+Math.sign(X+.5),y,Z)&&X>0)v.s(X,y,Z,D.b);if(W==='s'||W==='r')for(const[a,b]of[[-1,1],[-3,-1],[-5,1],[-7,0]])for(let X=4;X>0;X--)if(v.has(X,a,b)){v.s(X,a,b,D.b);break}},x<0?-1:1,.07);u.legs4.push(l)}
 const h=u.hd=J(bd,0,18.6,9.8);
 dr(h,(v,g)=>{LAZ(v,-4,6,PZ([[-4,-.6,4,4.2],[0,.4,5.9,5.3],[3,.4,6.1,5.1],[5,0,5.1,4.3],[6,-.4,4.2,3.5]],2.6),(x,y,z,X,Y)=>{if(W==='t'&&Y>.1&&z<5&&(Math.abs(x+.5)<1||md(Math.floor(Math.abs(x+.5)),3)===2&&Y>.45))return D.b;if(W==='t'&&X>.8&&md(y,3)===0&&z<5)return D.b;if((W==='s'||W==='r')&&Y>.3&&z<5&&HN(x>>1,y>>1,z>>1)<.24)return D.b;return Y<-.4?(Y<-.7?L.s:L.b):Y>.66?(W==='n'||W==='g'?D.l:F.l):F.b});
  LAZ(v,6,8,PZ([[6,-1.9,3.7,2.2],[8,-2,3.1,1.8]],2.8),(x,y,z,X,Y)=>Y<-.5?L.s:L.b);hB(v,-1,-1,8,2,1,2,0xd4747c);v.s(-1,-1,9,0xf0a0a4).s(0,-1,9,0xc0606a);for(const x of[-1,0])hFr(v,x,-3,0x4a262c);for(const x of[-3,-2,1,2])hFr(v,x,-3,x===-3||x===2?L.s:0x5a3238);
  const I=TN(W==='n'?0x9af06a:W==='r'?0x7ac8f6:W==='t'?0xf0b030:W==='g'?0xe8c8ff:0xb8c84a);
  for(const k of[0,1]){const X=q=>k?q:-q-1;let z=16;while(!v.has(X(3),1,z))z--;for(const[x,y,c]of[[2,0,I.s],[3,0,I.b],[2,1,0x18121e],[3,1,I.b],[2,2,0x18121e],[3,2,I.l],[4,1,I.s]]){if(GW&&c!==0x18121e)g.s(X(x),y,z,c);else v.s(X(x),y,z,c)}hFr(v,X(k?2:3),2,0xffffff);for(const x of[1,2,3,4])hFr(v,X(x),3,W==='n'?D.d:x>1?D.b:F.b);hFr(v,X(4),2,D.b);hFr(v,X(1),0,L.s);hFr(v,X(2),-1,L.b);hFr(v,X(3),-1,L.b);
   // уши: у рыси острые с кисточками, у остальных круглые
   if(lynx){for(let j=0;j<6;j++){const w=[5,4,4,3,2,1][j],x0=[1,2,2,3,4,4][j];for(let i=0;i<w;i++){v.s(X(x0+i),5+j,0,i>0&&i<w-1&&j<4?L.s:F.b);v.s(X(x0+i),5+j,-1,j>2?D.b:F.s);if(j<2)v.s(X(x0+i),5+j,-2,F.s)}}hB(v,k?4:-5,11,-1,1,3,1,D.d);
    for(let j=0;j<5;j++)for(let i=0;i<4-(j>>1);i++)v.s(X(5+(j>2?-1:0)+i),-1-j,1,i===3-(j>>1)?D.b:j>3?L.s:L.b)}
   else for(let j=0;j<4;j++){const w=[4,4,3,2][j],x0=[2,3,3,4][j];for(let i=0;i<w;i++){v.s(X(x0+i),4+j,-1,i>0&&i<w-1&&j<3?hMix(F.s,0xc88a90,.45):W==='t'||W==='r'?D.b:F.b);v.s(X(x0+i),4+j,-2,W==='n'||W==='g'?F.s:D.b)}}}},1,.07);
 const t=u.tail=J(bd,0,15,-11.4);
 dr(t,v=>{if(lynx)LCK(v,[[0,0,1],[0,.6,-2],[0,1.6,-5]],1.9,1.7,q=>q>.62?D.d:F.b);else LCK(v,[[0,0,1],[0,-2,-5],[0,-3.4,-10],[0,-1,-15],[0,4,-18],[0,7,-17]],2,1.6,(q,x,y,z)=>q>.88?D.b:W!=='n'&&W!=='g'&&md(Math.floor(q*26),4)===0?D.b:W==='r'?F.l:F.b)},1,.06);t.rotation.x=lynx?.3:.12;return R.g}
// сова: летит рядом с героем, дома сидит со сложенными крыльями
function owl(K){const[R,bd,u,J,dr]=BRIG(),F=TN(K[1]),D=TN(K[2]),L=TN(K[3]),Y=TN(0xeca534),EY=K[5],GW=K[6],barn=K[0]==='Сипуха';
 const fe=(T,p=3)=>(x,y,z)=>{const r=Math.floor((y-z*.3+60)/p),e=((y-z*.3+60)%p+p)%p,k=((x+(r&1)*2+40)%4+4)%4;return e<1?k===0?T.d:T.s:e>p-1.1?T.l:T.b};
 dr(bd,(v,g)=>{LAY(v,3,15,PF([[3,2.2,2.6,-1.6],[5,4.2,4.4,-.8],[9,5.4,5.1,-.1],[12,5,4.7,.2],[15,3.6,3.4,.5]],2.5),(x,y,z)=>z>1&&Math.abs(x+.5)<4.6?(((x+(y>>1&1)*2+40)%4===0&&y%2===0&&y<13)?(GW?F.l:D.l):y<5?L.s:L.b):fe(F)(x,y,z));
  if(GW)for(const[y,z]of[[7,-1],[10,-3],[9,1],[12,-1],[6,-3]])SIDE(v,g,y,z,GW);LAY(v,14,15,()=>[0,.4,4.9,4.7,2.6],(x,y,z)=>TN(K[4])[y===15?'l':'b']);hB(v,-2,11,5,4,3,1,0xe0b040);hB(v,-2,13,5,4,1,1,0xf6dc8a)},1,.07);
 for(const s of[-1,1]){const l=J(bd,2.3*s,4,.4);dr(l,v=>{LAY(v,-1,1,q=>[0,0,1.9+q*.3,2+q*.3,2.6],F.s);hB(v,-1,-3,-1,2,3,2,L.s);hB(v,-2,-4,-1,4,1,2,Y.b);for(const x of[-2,0,1])hB(v,x,-4,1,1,1,2,Y.l);hB(v,-1,-4,-2,1,1,1,Y.s)},s,.05);u.legs4.push(l);
  const w=J(bd,s*4.4,13.4,.2);dr(w,(v,g)=>{for(let j=0;j<6;j++){const z0=3-j*2,n=[7,10,13,15,14,11][j];for(let x=0;x<n;x++)for(let q=0;q<2;q++){const y=-Math.round((x/n)**2*1.6),e=x>n-2,c=e?D.b:x>n-4?D.l:j===5?D.s:(x+j)%4===0?F.s:q?F.b:F.l;v.s(x,y,z0-q,c);if(j<3&&x<n-3)v.s(x,y+1,z0-q,x%3===2?F.s:F.l)}if(GW&&j>1&&j<5)g.s(n-3,-Math.round(((n-3)/n)**2*1.6)+1,z0,GW)}},s,.05);u[s<0?'wR':'wL']=w}
 const t=u.tail=J(bd,0,6,-4.4);dr(t,v=>{for(const[x,n]of[[-3,6],[-2,8],[-1,9],[0,9],[1,8],[2,6]])hB(v,x,-1,-n,1,1,n,(X,y,z)=>z<-n+2?D.b:(z&3)===0?L.s:(x&1)?F.s:F.b)},1,.05);t.rotation.x=-.5;
 const h=u.hd=J(bd,0,15.4,.8);
 dr(h,(v,g)=>{LAZ(v,-5,5,PZ([[-5,4,3.6,3.4],[-2,4.6,6,5.2],[2,4.6,6.6,5.5],[5,4.4,5.6,4.6]],2.6),(x,y,z,X,Q)=>Q>.55&&z<4?D.l:fe(F)(x,y,z));
  // лицевой диск: светлые круги вокруг глаз с тёмным краем
  for(const k of[0,1]){const X=q=>k?q:-q-1;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const d=Math.hypot(i,j);if(d>4.1)continue;const x=X(3+i>=0?3+i:0),y=5+j;if(3+i<0)continue;hFr(v,x,y,d>3.3?(barn?D.l:D.b):L.b)}
   for(const[a,b]of[[2,4],[3,4],[4,4],[2,5],[3,5],[4,5],[2,6],[3,6],[4,6]]){let z=16;while(!v.has(X(a),b,z))z--;const pu=(a===3||a===(k?2:4)&&0)&&b<6||a===2&&b===5;if(GW&&!pu)g.s(X(a),b,z,EY);else v.s(X(a),b,z,pu?0x16121c:barn?0x2a1a14:EY)}hFr(v,X(k?2:4),6,0xffffff);
   if(!barn)LCK(v,[[(k?1:-1)*3.4,8,1],[(k?1:-1)*5,10.4,0],[(k?1:-1)*6.6,13,-.6]],1.5,.8,q=>q>.7?D.d:q>.35?D.b:F.b)}
  hB(v,-1,3,5,2,2,2,Y.b);hB(v,-1,2,6,2,1,1,Y.s);hB(v,-1,5,5,2,1,1,L.s)},1,.06);return R.g}
const PETM={
 wolf:K=>wolf(K[1],K[2],K[3],0,{pet:1,up:1,ey:K[5],gl:K[6],b:(v,g)=>{COLR(v,9,()=>[0,17,6.7,7.2,2.6],K[4]);if(K[6])for(const[y,z]of[[17,-10],[18,-9],[18,-8],[17,-7],[15,-5],[16,-4],[17,-3],[17,-2],[16,-1],[14,1],[15,2],[16,3],[17,4],[17,5],[16,6]])SIDE(v,g,y,z,K[6])},t:(v,g)=>{if(K[6])for(let z=-16;z<-12;z++)for(let x=-4;x<4;x++)for(let y=-3;y<8;y++)if(v.has(x,y,z))g.s(x,y,z,z<-14?0xe8fbff:K[6])},h:(v,g)=>{if(K[6])for(const[x,y]of[[-1,6],[0,6],[-2,5],[1,5],[-1,4],[0,4]])hFr(v,x,y,0xcfeaff)}}),
 bear:K=>bear(K),fox,cat,boar:K=>boar(0,K),owl};
const petMk=(k,c)=>PETM[k]((PETC[k]||PETC.wolf)[c]||PETC[k][0]);
