// ===== Некромант: коса с черепом, рваный саван, капюшон под костяным венцом. Отделка из кости, глаза черепов показывают редкость =====
const hBN=TN(0xe4dabf),hBNK=0x231c24;
// череп лицом к +z, n полширина. Рисунок лица сверху вниз: b кость, E глаз, N нос, t щель между зубами
const SKM={4:['..bbbb..','.bbbbbb.','bbbbbbbb','bbbbbbbb','bEEbbEEb','bEEbbEEb','bbbNNbbb','.bbbbbb.','.btbbtb.'],3:['.bbbb.','bbbbbb','bbbbbb','bEbbEb','bEbbEb','bbNNbb','.btbt.']};
function hSkl(n,put,T){T=T||hBN;const M=SKM[n],H=M.length;M.forEach((r,j)=>{const y=H-1-j;for(let i=0;i<2*n;i++){const c=r[i];if(c==='.')continue;const x=i-n,sx=Math.abs(x+.5)/(n+.8),sy=y>=3?(y+.5-H*.55)/(H*.6):.2,q=Math.sqrt(Math.max(.1,1-sx*sx*.8-sy*sy*.75)),zf=Math.round((n+.4)*q),zb=y<3?-Math.round(n*.4):-Math.round((n+.8)*q);
  for(let z=zb;z<=zf;z++){if(c==='E'&&z>=zf-1){if(z===zf)put(x,y,z,null);else put(x,y,z,hBNK,1);continue}put(x,y,z,z===zf&&c!=='b'?hBNK:y>H-3?T.h:y<2?T.s:HN(x,y,z)<.18?T.b:T.l)}}})}
HARM.necro=o=>{const{v,gl,K,W,u,R}=o,ST=TN(hMix(o.ST.b,0xe6f2f4,.4)),B=hBN,DW=TN(0x46343c),CT=TN(0x2c5a58),sk=(n,y0,z0)=>hSkl(n,(x,y,z,c,e)=>{v.s(x,y+y0,z+z0,c);if(e)gl.s(x,y+y0,z+z0,0)});
 if(K===1){ // черепной жезл: череп держат костяные пальцы, над темечком огонёк души
  hRod(v,-6,9,DW);hGrip(v,-3,3,CT);hPom(v,-6.4,B,1.5);for(const y of[4,8])hRng(v,y,y,1.8,B);
  sk(4,11,0);for(let k=0;k<4;k++){const a=k*PI/2+PI/4,q=(r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];LCK(v,[q(1.4,9),q(3.4,10.4),q(4.7,13)],.95,.5,t=>t>.75?B.h:B.b)}
  for(const[x,y,z]of[[-1,20,-1],[0,20,-1],[-1,20,0],[0,20,0],[-1,21,-1],[0,21,0],[0,21,-1],[-1,21,0],[-1,22,-1],[0,22,-1],[0,23,-1],[-2,20,0],[1,21,-1]])gl.s(x,y,z,0)}
 else if(K===2){ // костяной посох: хребет вместо древка, рука скелета держит шар душ
  for(let y=-15;y<=14;y++){const m=((y%3)+3)%3,r=m===0?1.35:1.95;LAY(v,y,y,()=>[0,0,r,r,2.4],(x,q,z)=>m===0?B.d:m===1?B.b:HN(x,q,z)<.3?B.b:B.l);if(m===1&&(y>4||y<-5)){v.s(-3,y,0,B.l).s(2,y,0,B.l).s(-1,y,-3,B.s).s(0,y,-3,B.s)}}
  hGrip(v,-3,3,CT);LAY(v,14,17,PF([[14,1.9,1.8],[16,3,2.4],[17,2.7,2.2]],2.6),(x,y,z)=>HN(x,y,z)<.2?B.b:y>15?B.l:B.b);
  [[-.75,1],[.3,1.06],[1.35,1.02],[2.4,.94],[3.9,.74]].forEach(([a,h],i)=>{const q=(r,y,d)=>[Math.cos(a+(d||0))*r,y,Math.sin(a+(d||0))*r],P=[q(2,16),q(4.7,19.4),q(5.3,16+7.4*h,.06),q(3.7,16+11.4*h,.16)];LCK(v,P,1.05,.62,t=>t>.86?B.h:(t*13|0)%4===0?B.s:B.b);for(const k of[1,2])LCK(v,[P[k],[P[k][0],P[k][1]+.01,P[k][2]]],1.35,1.35,B.l)});
  for(let x=-4;x<=3;x++)for(let y=17;y<=25;y++)for(let z=-4;z<=3;z++)if(Math.hypot(x+.5,y+.5-21.4,z+.5)<=3.25)gl.s(x,y,z,0)}
 else{ // коса: большой полумесяц над черепом, лезвие с внутренней стороны, у лучших оно горит
  hRod(v,-15,24,DW);LCK(v,[[0,-15,0],[0,-18,0]],1.35,.4,B.b);for(const y of[-15,-14,-6,7])hRng(v,y,y,1.9,B);hGrip(v,-3,3,CT);
  for(let z=-6;z<=21;z++)for(let y=3;y<=27;y++){const Y=y+.5,Z=z+.5,a=Math.hypot(Z-2,Y-8.4),b=Math.hypot(Z-3,Y-1.8);if(a>18||b<17.3)continue;const g=Math.atan2(Y-8.4,Z-2);if(g<-.2||g>1.9)continue;const e=b<18.2,c=e?HWHT:b<19.2?ST.h:a>17?ST.d:a>16?ST.s:HN(1,y>>1,z>>1)<.2?ST.l:ST.b;if(e&&R>2)gl.s(0,y,z,0);else v.s(0,y,z,c);if(!e)v.s(-1,y,z,c)}
  LCK(v,[[0,22.6,-3],[0,24.6,-7.4],[0,23,-12]],1.7,.35,t=>t>.7?B.h:t<.2?B.s:B.b);LAY(v,20,25,()=>[0,-.4,2.1,2.5,3],(x,y)=>y===25||y===20?B.b:y===23?B.d:B.s);
  sk(3,11,1.1);LAY(v,18,18,()=>[0,0,1.9,1.9,2.4],B.s);
  // лоскуты савана на древке
  LCK(v,[[-.4,19.6,-2.4],[-1.4,15.6,-4.2],[-.2,11,-3.6],[-1,7.6,-4.4]],1.15,.5,(t,x,y,z)=>HN(x,y>>1,z)<.35?CT.s:CT.b,1.4);LCK(v,[[.8,19.8,-2.2],[1.8,16.6,-3.4],[1,13,-4]],1,.45,CT.d,1.4);
  if(R>2)for(const g of[.36,.6,.84,1.08,1.32]){const r=18-3.9*Math.sin(g+.1),z=Math.floor(2+Math.cos(g)*r),y=Math.floor(8.4+Math.sin(g)*r);for(const x of[0,-1]){gl.s(x,y,z,0);if(g>.7)gl.s(x,y+1,z,0)}}}
 o.staff();u.wy0=[-.6,-.35,0][K]||0;W.rotation.y=u.wy0;
 // гримуар на поясе за спиной
 if(u.v3){const k=VB(),L=TN(0x4b2f45),P=TN(0xeadfc4),c=(u.or|0)?RTRIM[Math.min(4,u.or|0)]:HGEM.necro;hB(k,-5,-5,1,9,11,1,L.s);hB(k,-4,-4,-1,8,9,2,(x,y)=>y%2?P.b:P.s);hB(k,-5,-5,-2,9,11,1,(x,y)=>x===-5||y===-5||y===5?L.s:L.b);hB(k,3,-5,-2,1,11,4,L.d);
  SKM[3].forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.')k.s(i-4,3-j,-3,q==='E'?c:q==='b'?j<2?hBN.h:hBN.l:hBNK)}));for(const[x,y]of[[-5,-5],[-4,-5],[-5,-4],[-5,5],[-4,5],[-5,4]])k.s(x,y,-3,hBN.b);
  const q=new THREE.Group();q.add(hMesh(hEdge(k,.08)));u.quiv=q;u.qq=[-2.2,-1.4,-.7,0,0,-.16];if(u.cz==null)u.cz=-5.4;hSlg(u,q,u.qq)}};
{const C0=Object.assign({},HZA.cloth),is=L=>L.c==='necro';
 HZA.cloth.head=(v,L,o)=>{if(!is(L))return C0.head(v,L,o);const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),d=Math.min(3,L.D);
  // глубокий капюшон: тёмная подкладка у лица, рваный край на плечах
  hShl(v,2.3,2.8,-5,21,(x,y,z,s)=>{const w=7.1-Math.max(0,y-8)*.72;if(z>1&&s<w&&y<12.5)return null;if(y<0&&(z>0||s>8.9+y*.2))return null;if(y<-2&&HN(x>>1,3,z>>1)<(-1-y)*.17)return null;const rim=z>1&&s<w+1.4&&y<14.4;return rim?(y>11?D.b:s<w+.6?D.d:D.b):y<-1?B.s:HN(x>>1,y>>1,z>>1)<.16?B.s:y>15?B.l:B.b});
  for(let x=-6;x<=5;x++){const s=Math.abs(x+.5),n=Math.round(3.2-s*s*.08);for(let q=1;q<=n;q++)for(let y=12-(q>1?1:0);y<=14-(q>>1);y++)v.s(x,y,7+q,y===12-(q>1?1:0)?D.d:q===n?B.l:B.b)}
  LCK(v,[[0,15.5,-8],[0,15.4,-13],[0,11,-16],[0,4.6,-16]],4,.9,(t,x,y,z)=>t>.86?D.b:HN(x>>1,y>>1,z>>1)<.25||y<10?B.s:B.b);
  // костяной венец облегает ткань: обруч и зубцы, у лучших вещей зубцы выше, а по бокам рога
  const edge=(a,y)=>{let r=6;while(r<16&&inS(Math.floor(Math.cos(a)*r),y,Math.floor(Math.sin(a)*r),2.3,2.8))r+=.25;return r},Y0=15;
  for(let i=0;i<150;i++){const a=i/150*PI*2;for(const y of[Y0,Y0+1]){const r=edge(a,y);for(const q of[0,.8]){const x=Math.floor(Math.cos(a)*(r+q)),z=Math.floor(Math.sin(a)*(r+q));v.s(x,y,z,y>Y0?G.h:HN(x>>1,1,z>>1)<.25?G.s:G.b)}}}
  for(let i=-3;i<=3;i++){if(!i&&L.D>=1)continue;const a=PI/2+i*.52,m=Math.abs(i),h=5.4-m*.9+d*.9,r=edge(a,Y0)+.5,X=Math.cos(a)*r,Z=Math.sin(a)*r;LCK(v,[[X,Y0+1,Z],[X*1.1,Y0+1+h*.5,Z*1.1],[X*1.08,Y0+1+h,Z*1.08]],1.3,.4,t=>t>.7?G.h:t<.25?G.s:G.l)}
  if(L.D>=1){const H=SKM[3];H.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='.')return;const x=i-3,y=18-j;let z=12;for(;z>4;z--)if(v.has(x,y,z)&&z<12)break;v.s(x,y,Math.max(z,11)+1,q==='E'?(L.D>=2?L.gem:hBNK):q==='b'?j<2?G.h:G.l:hBNK);v.s(x,y,Math.max(z,11),G.s)}))}
  if(L.D>=3)hTwo(X=>LCK(v,[[X(9),15.4,-1],[X(13.4),16.6,-1.4],[X(16),20.4,-2.2],[X(14.8),25.4,-2.6],[X(12),28,-2]],2,.4,(t,x,y,z)=>t>.8?0x5a4a4a:(t*22|0)%4===0?G.s:t>.55?G.b:G.l))};
 HZA.cloth.chest=(v,L,o)=>{if(!is(L))return C0.chest(v,L,o);const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);
  LAY(v,1,12,PF([[1,5.8,4.1],[4,5.8,4.2],[8,6.4,4.6],[11,6.4,4.4],[12,5.6,3.9]],3.2),hCl(B,0,13));
  for(let y=4;y<=12;y++){const e=1.1+Math.max(0,y-6)*.5;for(let x=-6;x<=5;x++){const s=Math.abs(x+.5);if(s<e)hFr(v,x,y,D.d);else if(s<e+1)hFr(v,x,y,D.b)}}
  // рёбра поверх ткани
  for(let y=4;y<=11;y++)for(const x of[-1,0])hFr(v,x,y,y%2?G.b:G.l,1);
  for(const[y0,n]of[[10,5],[8,5],[6,4]])for(let i=1;i<=n;i++){const y=y0-Math.round(i*i*.075);for(const x of[i,-i-1])hFr(v,x,y,i===n?G.s:i<3?G.l:G.b,1)}
  LAY(v,12,17,PF([[12,5.4,4.6],[14,6.3,5.4,-.5],[17,7.4,6.4,-1.2]],2.6),(x,y,z)=>{if(z>0&&Math.abs(x+.5)<4+(y-12)*.5)return null;if(y>15&&HN(x>>1,y>16?5:2,z>>1)<(y-15)*.3)return null;return y>14?B.l:y>13?B.b:B.s},1.6);
  LAY(v,-1,3,PF([[-1,6.5,4.7],[1,6.2,4.6],[3,6.2,4.6]],3),(x,y)=>y===-1||y===3?G.s:(x+y)%4===0?D.l:D.b);
  // пряжка: череп
  hPlq(v,-3,-2,6,7,(x,y)=>{const q=SKM[3][4-y][x+3];return q==='.'?null:q==='E'?(L.D>=1?L.gem:hBNK):q==='b'?y>2?G.h:G.l:hBNK});
  if(L.D>=2)for(const s of[-1,1])LCK(v,[[s*4.6,0,4.8],[s*5,-4.4,5.6]],.7,.45,t=>t>.7?L.gem:G.b)};
 HZA.cloth.skirt=(v,L,o,fb)=>{if(!is(L))return C0.skirt(v,L,o,fb);const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),n=o.P.hip-3;
  LAY(v,-n,0,PF([[-n,9.4,8.2],[-n+4,8.2,7],[-4,6.6,5],[0,6,4.3]],2.7),(x,y,z)=>{if(fb>0?z<-1:z>0)return null;const s=Math.abs(x+.5),a=Math.round(Math.atan2(z,x)*5.5),k=HN(a,1,4),h=-n+Math.floor(HN(a,7,2)*5.4);if(y<h)return null;
   if(fb>0&&s<2.6&&z>0){if(s>1.6)return y<h+2?G.s:(y+40)%5===0?G.h:G.b;return y<-n+5?D.d:D.b}
   if(y<h+2)return D.b;if(y<h+3)return D.l;return k<.3?B.s:k>.8?B.l:y>-4?B.s:B.b},1.7)};
 HZA.cloth.arm=(v,L,o)=>{if(!is(L))return C0.arm(v,L,o);const B=TN(L.base),D=TN(L.dk),G=TN(L.tr),n=o.P.ua;
  LAY(v,-n-1,3,PF([[-n-1,2.7,2.7],[-3,3.2,3.2],[0,4,4],[2,3.4,3.4],[3,2.1,2.1]]),hCl(B,-n,3));LAY(v,-4,-3,PF([[-4,3.7,3.7],[-3,3.9,3.9]]),(x,y,z)=>y===-4&&HN(x,2,z)<.4?null:D.b,1.5);
  // наплечник череп: пустые глазницы, у редких вещей в них огонь
  if(L.D>=1){hSkl(4,(x,y,z,c,e)=>v.s(x+1,y-1,z,e&&L.D>=2?L.gem:c),{h:G.h,l:G.l,b:G.b,s:G.s,d:G.d});if(L.D>=3)for(const[z,h]of[[-2,4.4],[0,6],[2,4.4]])LCK(v,[[2.4,6.4,z],[4.4,6.4+h*.6,z],[4.2,6.4+h,z]],1.05,.4,t=>t>.6?G.h:G.b)}
  else LAY(v,2,4,PF([[2,4.1,4.1],[4,2.9,2.9]]),(x,y)=>y===2?G.s:D.b)};
 HZA.cloth.sleeve=(v,L,o)=>{if(!is(L))return C0.sleeve(v,L,o);const B=TN(L.base),D=TN(L.dk),G=TN(L.tr);LAY(v,-7,0,PF([[-7,4.9,5.3,-.7],[-5,4.3,4.7,-.5],[-3,3.4,3.7,-.2],[0,2.8,2.8]],2.8),(x,y,z)=>{const h=-7+Math.floor(HN(Math.round(Math.atan2(z,x)*3),4,1)*3);return y<h?null:y<h+1?D.d:y===-3?G.b:hCl(B,-6,1)(x,y,z)},1.3)}}
HZA.cloth.cuts.necro=-1;
