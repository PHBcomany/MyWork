 // ===== Украшения: где стоят, как выглядят и что с ними делают. Склад и уют общие на всех героев =====
 // t: одно украшение. q запись в счёте, D строка каталога, g группа, F место на земле, B твёрдые части
 const DGR=new THREE.Group(),DIT=[],DWL=[],DGY=-.04,DRM=[-5.95,5.95,-4.75,3.42];DGR.userData.dyn=1;sc.add(DGR);let DTT=0,DSG='',DM=null,DXY=null;
 const rot4=(r,x,z)=>r===1?[z,-x]:r===2?[-x,-z]:r===3?[-z,x]:[x,z],
  rRc=(r,x,z,b)=>{const a=rot4(r,b[0],b[2]),c=rot4(r,b[1],b[3]);return[x+Math.min(a[0],c[0]),x+Math.max(a[0],c[0]),z+Math.min(a[1],c[1]),z+Math.max(a[1],c[1])]},
  decFp=(D,x,z,r)=>rRc(r,x,z,[-D.w,D.w,-D.d,D.d]),decRs=(D,x,z,r)=>(D.b||[[-D.w,D.w,-D.d,D.d]]).map(b=>rRc(r,x,z,b)),
  rHit=(a,b,m)=>a[0]<b[1]-m&&a[1]>b[0]+m&&a[2]<b[3]-m&&a[3]>b[2]+m;
 // пол беседки и ковёр чуть выше земли
 const decGH=(x,z)=>{let h=homeGH(x,z);for(const t of DIT){const dx=Math.abs(x-t.x),dz=Math.abs(z-t.z);if(t.D.fl){if(Math.max(dx,dz,(dx+dz)*.7071)<2.05)h=Math.max(h,t.y+t.D.fl)}else if(t.D.up&&x>t.F[0]&&x<t.F[1]&&z>t.F[2]&&z<t.F[3])h=Math.max(h,t.y+.06)}return h};
 // где украшений не бывает: дом, крыльцо, портал, указатель, кусты
 const DZN=[[-7.35,7.35,-6.3,4.75,'Здесь дом'],[-2.7,2.7,4.75,6.3,'Здесь крыльцо'],[-2.95,2.95,15.2,19.8,'Здесь портал'],[5.4,7.7,18,19.2,'Здесь дорожный указатель'],...LITB.map(([x,z])=>[x-.6,x+.6,z-.6,z+.6,'Здесь растёт куст'])];
 const unRipe=q=>Math.max(0,APLH-(Date.now()/1000-(q[4]||0))),BRZ=[[0,0xffa04a,'оранжевое'],[1,0x50e8c0,'бирюзовое'],[2,0x70b8ff,'синее'],[5,0xb878ff,'лиловое']];
 // ---- вид: сама вещь и её подвижные части ----
 function decBody(t,mt){const{k,D,g,q}=t,ms=(G,c)=>{const m=new THREE.Mesh(G,mt);m.castShadow=c!==0;m.receiveShadow=true;m.userData.keep=1;return m},mk=(n,c,bi,sh)=>ms(decG(n,c,bi),sh),pv=(x,y,z,...o)=>{const p=new THREE.Group();p.position.set(x,y,z);p.add(...o);g.add(p);return p};
  while(g.children.length)g.remove(g.children[0]);const v=q[4]||0;t.sw=t.fl=t.fs=t.pd=null;t.rp=k==='appl'&&unRipe(q)<=0;
  if(D.bi!=null){g.add(mk('tped',0,D.bi));t.main=mk('trop',0,D.bi);t.main.position.y=17/16}else{t.main=mk(k,k==='flag'?C.col:0,k==='appl'&&!t.rp?1:0);t.main.position.set(-(D.ox||0),0,-(D.oz||0))}g.add(t.main);
  if(k==='swing')t.sw=pv(0,37/16,0,mk('swingS'));
  if(k==='braz')t.fl=[[0,0,1.5],[-.2,.1,1],[.2,-.1,1.12]].map(([x,z,s])=>{const f=ms(propG('flame',BRZ[v%4][0],0),0);f.position.set(x,.97,z);f.userData.s=s;g.add(f);return f});
  if(k==='pond')t.fs=[0,1,2].map(i=>{const f=mk('fish',0,i,0);f.scale.setScalar(1-i*.12);g.add(f);return f});
  if(k==='aqua')t.fs=[0,1,2].map(i=>{const f=mk('fish',0,i+3,0);f.scale.setScalar(.62);g.add(f);return f});
  if(k==='clock'){t.hh=pv(0,34.5/16,5.12/16,ms(dHand(),0));t.mh=pv(0,34.5/16,5.36/16,ms(dHandM(),0));t.pd=pv(0,24/16,1.9/16,ms(dPend(),0));t.hr=null}
  if(k==='stat'){t.st=ms(statG(v%4));t.st.position.y=18/16;g.add(t.st)}}
 function decAdd(q,fall){const k=q[0],x=q[1],z=q[2],r=q[3],D=DECO[k],g=new THREE.Group(),y=D.in?.125:homeGH(x,z)||DGY,t={q,k,D,x,z,r,y,g,F:decFp(D,x,z,r),B:decRs(D,x,z,r),t:fall?0:1,ph:Math.abs(x*7+z*3)%6};
  decBody(t,PRM);g.position.set(x,fall?y+1.6:y,z);g.rotation.y=r*PI/2;(D.in?ROOM:DGR).add(g);DIT.push(t);return t}
 // весь двор по записям счёта. Записи, которым не нашлось места (старое сохранение), уходят на склад
 const decSig=()=>GFXT+LK.filter(own).join()+DB.acc.dec.map(q=>q.slice(0,4).join()).join('|');
 function decSync(){litMk();const A=DB.acc,sk=statKey();if(sk!==STGK){STGK=sk;for(const t of DIT)if(t.k==='stat'||t.k==='flag')decBody(t,PRM)}if(decSig()===DSG)return false;
  for(const t of DIT)t.g.parent&&t.g.parent.remove(t.g);DIT.length=0;for(const q of A.dec.slice()){if(decWhy(q[0],q[1],q[2],q[3],q)){A.dec.splice(A.dec.indexOf(q),1);A.decS[q[0]]=decSt(q[0])+1;CZV=-1;continue}decAdd(q)}decDone();return true}
 function decDone(){DSG=decSig();DWL.length=0;for(const t of DIT)DWL.push(...t.B);yardSt();litHide();if(homePet)syncPetHome()}
 // трава, цветы, камни и грибы под украшениями прячутся
 function litHide(){for(const L of LITT){const m=L.im.instanceMatrix,a=m.array;a.set(L.b);for(let i=0;i<L.n;i++){const x=L.b[i*16+12],z=L.b[i*16+14];for(const t of DIT)if(!t.D.in&&x>t.F[0]-L.r&&x<t.F[1]+L.r&&z>t.F[2]-L.r&&z<t.F[3]+L.r){for(let j=0;j<11;j++)a[i*16+j]=0;break}}m.needsUpdate=true}}
 // камни, грибы и кусты: рисуются при первом входе, каждый вид одним вызовом
 function litMk(){if(LITP){const L=LITP;LITP=null;const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new V3(0,1,0),p=new V3(),s=new V3();for(const[k,n,r]of[['lst',3,.35],['lmu',2,.18],['bsh',3,.5]])for(let v=0;v<n;v++){const a=L[k].filter((_,i)=>i%n===v);if(!a.length)continue;const im=new THREE.InstancedMesh(decG(k,0,v),PRM,a.length);a.forEach(([x,z,e],i)=>im.setMatrixAt(i,m4.compose(p.set(x,(homeGH(x,z)||DGY)-.01,z),q.setFromAxisAngle(up,rnd(0,6.3)),s.setScalar(e))));im.castShadow=k!=='lmu';im.receiveShadow=true;im.frustumCulled=false;im.userData.dyn=im.userData.keep=1;sc.add(im);if(k!=='bsh')LITT.push(litE(im,a.length,r))}
   {const a=LP.map(([x,z])=>m4.compose(p.set(x,DGY,z),q.setFromAxisAngle(up,x<0?0:PI),s.setScalar(1)).clone()),im=new THREE.InstancedMesh(decG('lamp'),PRM,a.length),sg=new THREE.Mesh(decG('sgn'),PRM);a.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;sg.position.set(6.2,DGY,18.6);sg.rotation.y=-.22;for(const o of[im,sg]){o.castShadow=o.receiveShadow=true;o.userData.dyn=o.userData.keep=1;sc.add(o)}}
   GT=gateMesh(1,0xc8a8ff,0xf2e6ff);GT.scale.setScalar(1.25);GT.position.set(0,.3,17.5);GT.userData.dyn=1;sc.add(GT)}}
 // ---- можно ли поставить сюда: место свободно, ровно и ничего не перегораживает ----
 function decWhy(k,x,z,r,skip){const D=DECO[k],F=decFp(D,x,z,r);
  if(D.in){if(F[0]<DRM[0]||F[1]>DRM[1]||F[2]<DRM[2]||F[3]>DRM[3])return x>-6.5&&x<6.5&&z>-5.3&&z<4?'Мешает стена':'Это ставится в комнате';if(!D.up&&rHit(F,[-.5,.5,.5,1.5],0))return'Здесь герой входит в игру'}
  else{if(x>-6.6&&x<6.6&&z>-5.4&&z<4.1)return'Это ставится во дворе';if(F[0]<-26.75||F[1]>26.75||F[2]<-11.95||F[3]>29.85)return'Здесь забор';for(const q of DZN)if(rHit(F,q,0))return q[4];
   const h=homeGH(x,z);for(const a of[0,1])for(const b of[2,3])if(Math.abs(homeGH(F[a],F[b])-h)>.01)return'Место неровное'}
  if(!D.up){for(const n of LK){const L=LOT[n];if(rHit(F,[L.x0,L.x1,L.z0,L.z1],0))return own(n)?`Мешает: ${HOMEB[n][0].toLowerCase()}`:`Место для постройки: ${HOMEB[n][0].toLowerCase()}`}for(const w of walls)if(rHit(F,w,.02))return'Здесь уже что-то стоит'}
  for(const t of DIT)if(t.q!==skip&&!!t.D.up===!!D.up&&rHit(F,t.F,.03))return`Мешает: ${t.D.n.toLowerCase()}`;return''}
 // проходы: с дорожки у крыльца должны остаться доступны все дела, вход в дом и сам герой. Герой шириной .6, проход нужен чуть просторнее: .72
 const FGX=-26.25,FGZ=-11.75,FGW=211,FGH=165,FGB=new Uint8Array(FGW*FGH),FGQ=new Int32Array(FGW*FGH);
 function decFlood(rs,skip,fu){FGB.fill(0);for(let i=0;i<FGW;i++)FGB[i]=FGB[(FGH-1)*FGW+i]=1;for(let j=0;j<FGH;j++)FGB[j*FGW]=FGB[j*FGW+FGW-1]=1;
  const put=w=>{const a=Math.max(0,Math.floor((w[0]-.36-FGX)*4)+1),b=Math.min(FGW-1,Math.ceil((w[1]+.36-FGX)*4)-1),c=Math.max(0,Math.floor((w[2]-.36-FGZ)*4)+1),d=Math.min(FGH-1,Math.ceil((w[3]+.36-FGZ)*4)-1);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)FGB[j*FGW+i]=1};
  for(const w of WLB)put(w);if(fu)for(const n of LK)if(!own(n))for(const w of LOT[n].wl)put(w);for(const t of DIT)if(t.q!==skip)for(const w of t.B)put(w);for(const w of rs)put(w);
  const s=75*FGW+105;if(FGB[s])return false;let n=0,e=0;FGQ[e++]=s;FGB[s]=2;while(n<e){const c=FGQ[n++];for(const d of[1,-1,FGW,-FGW])if(!FGB[c+d]){FGB[c+d]=2;FGQ[e++]=c+d}}return true}
 const decSee=(x,z,r)=>{const R2=r*r;for(let j=Math.max(0,Math.ceil((z-r-FGZ)*4));j<=Math.min(FGH-1,(z+r-FGZ)*4);j++)for(let i=Math.max(0,Math.ceil((x-r-FGX)*4));i<=Math.min(FGW-1,(x+r-FGX)*4);i++)if(FGB[j*FGW+i]===2&&(FGX+i/4-x)**2+(FGZ+j/4-z)**2<R2)return true;return false};
 const decR=D=>Math.max(D.w,D.d)+.75;
 function decWay(k,x,z,r,skip,fu){const D=DECO[k],rs=decRs(D,x,z,r),nm=it=>it.lot?HOMEB[it.lot][0]:it.dec?it.dec.D.n:String(it.label).split(/[:(·.]/)[0].trim();if(!rs.length)return'';if(!decFlood(rs,skip,fu))return'Закроет выход из дома';
  const bad=[];if(!decSee(0,1,.4))bad.push([0,1,.4,'вход в дом']);const IL=fu?inter.concat(...LK.filter(n=>!own(n)).map(n=>LOTI[n]||[])):inter;for(const it of IL)if(!(it.dq&&it.dq===skip)&&!decSee(it.p.x,it.p.z,it.r-.12))bad.push([it.p.x,it.p.z,it.r-.12,nm(it).toLowerCase()]);
  if(D.a&&!decSee(x,z,decR(D)-.12)){if(!fu)return'К этой вещи не подойти';decFlood([],skip);if(decSee(x,z,decR(D)-.12))return'Когда рядом появится постройка, сюда не пройти'}
  {const i=Math.round((P.pos.x-FGX)*4),j=Math.round((P.pos.z-FGZ)*4);if(!fu&&FGB[j*FGW+i]===0&&!P.seat)return'Герой окажется взаперти'}
  if(bad.length){decFlood([],skip,fu);const w=bad.find(b=>decSee(b[0],b[1],b[2]));if(w)return(fu?'Когда построите всё, закроет проход: ':'Закроет проход: ')+w[3]}return''}
 // герой внутри только что поставленной вещи: отпрыгивает на свободное место
 function decHop(){if(P.seat||!blocked(P.pos.x,P.pos.z))return;let b=null;for(let r=.3;r<7&&!b;r+=.25)for(let i=0;i<20;i++){const a=PI/2+(i%2?1:-1)*(i>>1)*PI/10,x=P.pos.x+Math.cos(a)*r,z=P.pos.z+Math.sin(a)*r;if(!blocked(x,z)){b=[x,z];break}}if(b)HOPA={x0:P.pos.x,z0:P.pos.z,x1:b[0],z1:b[1],t:0}}
 // ---- расстановка: призрак вещи под мышкой, под пальцем или перед героем, внизу кнопки ----
 let PRG=null;const DGG=new THREE.Group(),DGS=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x7aff8a,transparent:true,opacity:.34,depthWrite:false})),
  DGN=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');if(x){x.fillStyle='#fff';x.globalAlpha=.8;for(let i=0;i<=20;i++){const p=Math.min(510,i*25.6);x.fillRect(p,0,2,512);x.fillRect(0,p,512,2)}x.globalAlpha=1;x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(256,256,60,256,256,256);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,512,512)}
   const m=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.42,depthWrite:false}));m.rotation.x=-PI/2;return m})();
 DGS.rotation.x=-PI/2;DGS.renderOrder=3;DGN.renderOrder=2;DGG.userData.dyn=1;DGG.visible=false;DGG.add(DGN,DGS);sc.add(DGG);
 // k: вид, без него только выбор вещи. o.src: запись, которую переставляют, o.st: вещь со склада, o.ed: потом вернуться к выбору
 function decMode(k,o){if(P.seat)seatEnd();const s=o&&o.src,r=s?s[3]:DM&&DM.k===k?DM.r:0;DM={k:k||null,src:s||null,st:o&&o.st?1:0,r,x:null,z:0,why:'',pin:null,key:'',ed:o&&o.ed?1:0,hv:null,dr:null};decGhost(k);document.body.classList.add('dmode');DGG.visible=true;P.hold=false;decBar();sfx('click')}
 function decGhost(k){for(const c of DGG.children.slice())if(c!==DGN&&c!==DGS)DGG.remove(c);for(const t of DIT)t.g.visible=!(DM&&DM.src===t.q);if(!DM||!k)return;if(!PRG)PRG=[prmMk(0x7aff8a),prmMk(0xff5a4a)];const g=new THREE.Group(),t={k,D:DECO[k],g,q:DM.src||[k,0,0,0,0]};decBody(t,PRG[0]);g.rotation.y=DM.r*PI/2;g.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=false;m.renderOrder=4}});DGG.add(g);DM.t=t}
 function decOff(){if(!DM)return;DM=null;decGhost(null);DGG.visible=false;document.body.classList.remove('dmode')}
 function decCan(){if(!DM)return;sfx('click');if(DM.src&&DM.ed)decMode(null,{ed:1});else decOff()}
 const decPay=()=>DM&&DM.k&&!DM.src&&!DM.st?DECO[DM.k].c:0,decIn=()=>!!(DM&&DM.k&&DECO[DM.k].in&&Math.abs(P.pos.x)<16&&P.pos.z>-14&&P.pos.z<16);
 function decPut(){if(!DM)return;const A=DB.acc;if(!DM.k){const t=DM.hv;if(!t){toast('Подойдите к вещи, которую хотите переставить');return}decMode(t.k,{src:t.q,ed:1});return}
  if(DM.x==null)return;if(DM.fu>0)decFut();if(DM.why){sfx('click');toast(DM.why);return}const k=DM.k,D=DECO[k],c=decPay();if(c>A.seals){toast(`Не хватает: ${c-A.seals} ${plS(c-A.seals)}`);return}
  const{ed,src,st}=DM,now=Math.floor(Date.now()/1000);let q=src;if(src){src[1]=DM.x;src[2]=DM.z;src[3]=DM.r}else{if(A.dec.length>=DECMX){toast(`Во дворе и в доме помещается ${DECMX} украшений`);return}if(st){A.decS[k]--;if(!(A.decS[k]>0))delete A.decS[k]}else A.seals-=c;q=[k,DM.x,DM.z,DM.r,k==='appl'?(st?now:now-APLH):0];A.dec.push(q)}CZV=-1;
  const i=DIT.findIndex(t=>t.q===src);if(src&&i>=0){DIT[i].g.parent.remove(DIT[i].g);DIT.splice(i,1)}decAdd(q,1);decDone();P.h.userData.cs=.32;decHop();save();homeSub();
  const more=!src&&D.c<=4&&A.dec.length<DECMX&&(st?decSt(k)>0:A.seals>=D.c&&decAll(k)<(D.mx||6));if(more){DM.key='';DM.pin=null;decBar()}else if(ed)decMode(null,{ed:1});else decOff();
  setTimeout(()=>{try{achCheck()}catch(e){}},900)}
 function decTurn(d){if(!DM||!DM.k)return;DM.r=(DM.r+(d||1)+4)%4;DM.key='';sfx('click')}
 function decStore(){if(!DM||!DM.src)return;const q=DM.src,A=DB.acc,i=A.dec.indexOf(q),ed=DM.ed;if(i<0)return;A.dec.splice(i,1);A.decS[q[0]]=decSt(q[0])+1;CZV=-1;const j=DIT.findIndex(t=>t.q===q);if(j>=0){const t=DIT[j];burst(sc,new V3(t.x,t.y+.5,t.z),0xe8dcc0,14,2,2.4,.1,.5,3);t.g.parent.remove(t.g);DIT.splice(j,1)}decDone();save();sfx('place');toast(`${DECO[q[0]].n}: теперь на складе`);if(ed)decMode(null,{ed:1});else decOff();homeSub()}
 // клавиши и щелчки в расстановке. Ответ true значит, что дальше их никто не слушает
 function decKey(e){if(!DM)return false;const c=e.code;if(c==='KeyF'||c==='KeyE'||c==='Enter')decPut();else if(c==='KeyR')decTurn(e.shiftKey?-1:1);else if(c==='KeyX'||c==='Delete')decStore();else if(c==='Escape'||c==='KeyB')decCan();else return!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight'].includes(c);e.preventDefault();return true}
 function decTap(e){if(!DM)return false;if(paused)return true;const p=groundAt(e);if(e.pointerType==='mouse'){DXY=[e.clientX,e.clientY];if(e.button===2)decTurn();else if(e.button===0){decAim();decAimTick(0);decPut()}return true}
  if(!p)return true;if(!DM.k){const t=decAt(p.x,p.z);if(t)decMode(t.k,{src:t.q,ed:1});return true}
  const nr=DM.x!=null&&Math.hypot(p.x-DM.x,p.z-DM.z)<Math.max(1.5,Math.max(DECO[DM.k].w,DECO[DM.k].d)+.6);DM.dr=e.pointerId;DM.dx=nr?DM.x-p.x:0;DM.dz=nr?DM.z-p.z:0;DM.pin=[p.x+DM.dx,p.z+DM.dz];try{cv.setPointerCapture(e.pointerId)}catch(_){}return true}
 function decPoke(x,y){if(!DM)return;const p=groundAt({clientX:x,clientY:y});if(!p)return;if(DM.k){DM.pin=[p.x,p.z];return}const t=decAt(p.x,p.z);if(t)decMode(t.k,{src:t.q,ed:1})}
 cv.addEventListener('pointermove',e=>{if(!DM)return;if(e.pointerType==='mouse')DXY=[e.clientX,e.clientY];else if(DM.dr===e.pointerId){const p=groundAt(e);if(p)DM.pin=[p.x+DM.dx,p.z+DM.dz]}});{const up=e=>{if(DM&&DM.dr===e.pointerId)DM.dr=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
 cv.addEventListener('wheel',e=>{if(DM&&DM.k&&!paused)decTurn(e.deltaY>0?1:-1)},{passive:true});
 const decAt=(x,z)=>{let b=null,bd=1e9;for(const t of DIT){if(t.D.in&&!sc.userData.inn)continue;const dx=Math.max(t.F[0]-x,0,x-t.F[1]),dz=Math.max(t.F[2]-z,0,z-t.F[3]),d=Math.hypot(dx,dz)+(t.D.up?.6:0)+Math.hypot(t.x-x,t.z-z)*.01;if(d<bd&&d<1.1){bd=d;b=t}}return b};
 function decAim(){const D=DM.k&&DECO[DM.k];let p=null;const ms=!isTouch()&&DXY;if(ms){const g=groundAt({clientX:DXY[0],clientY:DXY[1]});if(g)p=[g.x,g.z]}
  if(!DM.k){DM.hv=p?decAt(p[0],p[1]):decAt(P.pos.x+Math.sin(P.face)*.8,P.pos.z+Math.cos(P.face)*.8);return}
  if(!ms){if(DM.pin&&DM.dr==null&&P.joy&&Math.hypot(P.joy.x,P.joy.z)>.3)DM.pin=null;if(DM.pin)p=DM.pin;else{const o=Math.max(D.w,D.d)+1.05;p=[P.pos.x+Math.sin(P.face)*o,P.pos.z+Math.cos(P.face)*o]}}if(!p)return;
  DM.x=Math.max(-26.5,Math.min(26.5,Math.round(p[0]*4)/4));DM.z=Math.max(-11.75,Math.min(29.5,Math.round(p[1]*4)/4))}
 function decAimTick(dt){if(!DM)return;if(DM.src&&!DB.acc.dec.includes(DM.src)){decOff();return}decAim();
  if(!DM.k){const t=DM.hv;DGS.visible=!!t;DGN.visible=false;if(t){DGG.position.set(t.x,0,t.z);DGS.position.set(0,t.y+.1,0);DGS.scale.set(t.F[1]-t.F[0]+.16,t.F[3]-t.F[2]+.16,1);DGS.material.color.setHex(0xffd76a);DGS.material.opacity=.34+Math.sin(DTT*5)*.12}const n=t?t.q:null;if(DM.key!==n){DM.key=n;decBar()}return}
  if(DM.x==null)return;const D=DECO[DM.k],y=D.in?.125:homeGH(DM.x,DM.z)||DGY,key=DM.x+','+DM.z+','+DM.r;DGS.visible=DGN.visible=true;
  if(DM.key!==key){DM.key=key;decCol(decWhy(DM.k,DM.x,DM.z,DM.r,DM.src)||decWay(DM.k,DM.x,DM.z,DM.r,DM.src));DM.fu=DM.why?0:.16}
  else if(DM.fu>0&&(DM.fu-=dt)<=0)decFut();
  const F=decFp(D,0,0,DM.r),g=DGG.position,k=Math.min(1,dt*22);if(Math.abs(g.x-DM.x)>3||Math.abs(g.z-DM.z)>3||g.y)g.set(DM.x,0,DM.z);g.x=lerp(g.x,DM.x,k);g.z=lerp(g.z,DM.z,k);DGS.position.set(0,y+.07,0);DGS.scale.set(F[1]-F[0],F[3]-F[2],1);DGS.material.opacity=.34;DGN.position.set(Math.round(g.x*2)/2-g.x,y+.05,Math.round(g.z*2)/2-g.z);
  if(DM.t){decAnim(DM.t,dt);const a=DM.t.g;a.position.y=y+.03+Math.abs(Math.sin(DTT*3))*.05;let d=DM.r*PI/2-a.rotation.y;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;a.rotation.y+=d*Math.min(1,dt*16)}}
 // цвет призрака по причине отказа. Когда он постоял на месте, смотрим вперёд: не закроет ли вещь проход, когда хозяин построит остальное
 function decCol(w){DM.why=w;const m=PRG[w?1:0];if(DM.t)DM.t.g.traverse(o=>{if(o.isMesh)o.material=m});DGS.material.color.setHex(w?0xff5a4a:0x7aff8a);decBar()}
 function decFut(){DM.fu=0;if(LK.every(own))return;const w=decWay(DM.k,DM.x,DM.z,DM.r,DM.src,1);if(w)decCol(w)}
 // значки кнопок на телефоне: там место дороже слов
 const DIC={'Повернуть':'<path d="M19.5 12a7.500 7.500 0 1 1-2.300-5.400"/><path d="M19.800 2.800v5h-5"/>','На склад':'<path d="M3.500 9.500L6 4.500h12l2.500 5v10h-17zM3.500 9.500h17M9.500 9.500v3.500h5V9.500"/>','Отмена':'<path d="M8 4.500L3 9.500l5 5"/><path d="M3 9.500h11a5.200 5.200 0 0 1 0 10.400H9"/>','Готово':'<path d="M4.500 12.500l5 5L19.500 7"/>'};
 function decBar(){if(!DM)return;const t=isTouch(),D=DM.k&&DECO[DM.k],c=decPay(),st=DM.k&&!DM.src?decSt(DM.k):0,B=[];
  $('#dbn').textContent=D?D.n:DM.hv?DM.hv.D.n:'Переставить вещи';$('#dbw').textContent=D?DM.why||(DM.src?'Выберите новое место':DM.st?`Со склада, осталось ${st}`:t?'Ведите вещь пальцем по земле':'Здесь можно поставить'):DM.hv?'Взять и перенести':t?'Подойдите к вещи или коснитесь её':'Наведите на вещь или подойдите к ней';$('#dbar').classList.toggle('bad',!!(D&&DM.why));
  if(D){B.push(['put',c?`Поставить · ${c} ${SEAL}`:'Поставить',DM.why?'off':'','F'],['rot','Повернуть','ghost','R']);if(DM.src)B.push(['st','На склад','ghost','X']);B.push(['no',DM.src?'Отмена':'Готово','ghost','Esc'])}else B.push(['put','Взять',DM.hv?'':'off','F'],['no','Готово','ghost','Esc']);
  const h=B.map((b,i)=>t&&i?`<button class="btn ${b[2]} ic2" data-d="${b[0]}"><svg viewBox="0 0 24 24">${DIC[b[1]]||DIC['На склад']}</svg><span>${b[1]}</span></button>`:`<button class="btn ${b[2]}" data-d="${b[0]}">${b[1]}${t?'':` <kbd>${b[3]}</kbd>`}</button>`).join(''),e=$('#dbb');if(e._h!==h){e._h=h;e.innerHTML=h;e.querySelectorAll('button').forEach(b=>b.onclick=()=>{b.blur();({put:decPut,rot:()=>decTurn(),st:decStore,no:decCan})[b.dataset.d]()})}}
