// ===== Зима в праздники =====
// земля под снегом: те же камни, а поверх сугробы, снег в швах и протоптанные места. Солнце светит с юго-востока, поэтому у сугробов есть светлый и тёмный край
const SNT=[[136,158,188],[151,172,197],[165,184,204],[177,194,210],[189,205,218]];
function winTex(kind,x,N,rr,wrap){
 const M=N>>1,H=new Float32Array(M*M);for(const[n,k]of[[5,.5],[12,.32],[29,.18]]){const a=Float32Array.from({length:n*n},rr);for(let j=0;j<M;j++)for(let i=0;i<M;i++){const X=i*n/M,Y=j*n/M,p=X|0,r=Y|0,f=X-p,g=Y-r,s=f*f*(3-2*f),t=g*g*(3-2*g),P=(p+1)%n,R=(r+1)%n;H[j*M+i]+=k*((a[r*n+p]*(1-s)+a[r*n+P]*s)*(1-t)+(a[R*n+p]*(1-s)+a[R*n+P]*s)*t)}}
 const h=(i,j)=>H[(j+M)%M*M+(i+M)%M];
 x.fillStyle='#a9bccc';x.fillRect(0,0,N,N);
 if(kind==='wcobble'){x.fillStyle='#8393a8';x.fillRect(0,0,N,N);const C0=['#8a5a4c','#7a4e44','#956454','#6e483f','#845e4e','#9a6e5c'];for(let row=0;row<N/16;row++)for(let col=0;col<N/16;col++){const w=13+rr()*3,h=13+rr()*3,cx=col*16+(row%2)*8+rr()*2,cy=row*16+rr()*2,c=C0[rr()*C0.length|0];
   wrap((dx,dy)=>{if(cx+dx>N||cy+dy>N||cx+dx<-20||cy+dy<-20)return;x.fillStyle=c;x.fillRect(cx+dx+1,cy+dy+1,w-2,h-2);x.fillRect(cx+dx+2,cy+dy,w-4,h);x.fillRect(cx+dx,cy+dy+2,w,h-4);x.fillStyle='rgba(200,216,232,.3)';x.fillRect(cx+dx+2,cy+dy+1,w-5,2);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(cx+dx+2,cy+dy+h-3,w-4,2)})}}
 if(kind==='wslab'){x.fillStyle='#93a4bb';x.fillRect(0,0,N,N);const C1=['#87847b','#7c7972','#918d84','#76736d','#95928a'];for(let row=0;row<N/32;row++){let cx=(row%2)*20;while(cx<N+20){const w=24+rr()*20,c=C1[rr()*C1.length|0],cy=row*32;wrap((dx,dy)=>{if(dy||cx+dx>N||cx+dx<-50)return;x.fillStyle=c;x.fillRect(cx+dx+1,cy+1,w-2,30);x.fillStyle='rgba(214,228,242,.28)';x.fillRect(cx+dx+1,cy+1,w-2,2);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(cx+dx+1,cy+29,w-2,2)});cx+=w}}}
 // какая часть земли под снегом: трава целиком, булыжник больше чем наполовину, дорожки расчищены
 const im=x.getImageData(0,0,N,N),d=im.data,g=kind==='wgrass',cut=g?-1:kind==='wcobble'?.46:.585;
 for(let j=0;j<M;j++)for(let i=0;i<M;i++){const q=h(i,j)-cut,l=h(i-2,j-2)-h(i+2,j+2),on=q>0,sh=!on&&h(i+2,j+2)>cut,dust=!on&&q>-.06&&rr()<(q+.06)*9;
  let c=null;if(on||dust){let t=2+Math.round(l*(g?15:12)+(rr()-.5)*.8);if(on&&!g&&q<.02)t=l>0?4:0;c=SNT[Math.max(0,Math.min(4,t))]}
  const k=c?0:(sh?.68:.95)+rr()*.08;for(let b=0;b<2;b++)for(let a=0;a<2;a++){const p=((j*2+b)*N+i*2+a)*4;if(c){d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2]}else{d[p]*=k;d[p+1]*=k;d[p+2]*=k+.03}}}
 x.putImageData(im,0,0);
 for(let i=0;i<(g?170:90);i++){x.fillStyle=rr()<.7?'#dfe9f2':'#8fa9c8';x.fillRect(rr()*N|0,rr()*N|0,1,1)}
 // сухая трава, которая торчит из снега
 if(g)for(let i=0;i<16;i++){const X=rr()*N|0,Y=rr()*N|0;for(let k=0;k<3;k++){x.fillStyle=rr()<.5?'#7d8a6c':'#94896a';x.fillRect(X+k*2,Y+(rr()*2|0),1,2+(rr()*2|0))}}}
// снег на крышах и на всём, что стоит под небом. HBS: включён у строителей снаружи
let HBS=0;const SNC=0xacbfce,SNR=0xb9cad8,snC=k=>sd(SNC,1+rnd(-(k||.03),k||.03));
// рисунок снега общий для всей местности: дорожки, площади и луга стыкуются без швов
function snowUV(sc){sc.updateMatrixWorld(true);const v=new V3();sc.traverse(o=>{if(!o.isMesh||!o.material.userData||!o.material.userData.wld)return;const p=o.geometry.attributes.position,u=o.geometry.attributes.uv;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);u.setXY(i,v.x/8,-v.z/8)}u.needsUpdate=true})}
