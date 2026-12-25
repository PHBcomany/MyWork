 // ===== Украшения: где стоят, как выглядят и что с ними делают. Склад и уют общие на всех героев =====
 // t: одно украшение во дворе. q запись в счёте, D строка каталога, g группа, F место на земле, B твёрдые части
 const DGR=new THREE.Group(),DIT=[],DWL=[],DGY=-.04,DRM=[-5.95,5.95,-4.75,3.42];DGR.userData.dyn=1;sc.add(DGR);let DTT=0,DSG='',DM=null,DXY=null;
 const rot4=(r,x,z)=>r===1?[z,-x]:r===2?[-x,-z]:r===3?[-z,x]:[x,z],
  rRc=(r,x,z,b)=>{const a=rot4(r,b[0],b[2]),c=rot4(r,b[1],b[3]);return[x+Math.min(a[0],c[0]),x+Math.max(a[0],c[0]),z+Math.min(a[1],c[1]),z+Math.max(a[1],c[1])]},
  decFp=(D,x,z,r)=>rRc(r,x,z,[-D.w,D.w,-D.d,D.d]),decRs=(D,x,z,r)=>(D.b||[[-D.w,D.w,-D.d,D.d]]).map(b=>rRc(r,x,z,b)),
  rHit=(a,b,m)=>a[0]<b[1]-m&&a[1]>b[0]+m&&a[2]<b[3]-m&&a[3]>b[2]+m;
 // пол беседки и ковёр чуть выше земли
 const decGH=(x,z)=>{let h=homeGH(x,z);for(const t of DIT){const f=t.D.fl;if(f&&Math.max(Math.abs(x-t.x),Math.abs(z-t.z),(Math.abs(x-t.x)+Math.abs(z-t.z))*.7071)<2.05)h=Math.max(h,t.y+f)}return h};
 // где украшений не бывает: дом, крыльцо, портал, указатель, кусты
 const DZN=[[-7.35,7.35,-6.3,4.75,'Здесь дом'],[-2.7,2.7,4.75,6.3,'Здесь крыльцо'],[-2.95,2.95,15.2,19.8,'Здесь портал'],[5.4,7.7,18,19.2,'Здесь дорожный указатель'],...LITB.map(([x,z])=>[x-.6,x+.6,z-.6,z+.6,'Здесь растёт куст'])];
 const unRipe=q=>Math.max(0,APH-(Date.now()/1000-(q[4]||0))),BRZ=[[0,0xffa04a,'оранжевое'],[1,0x50e8c0,'бирюзовое'],[2,0x70b8ff,'синее'],[5,0xb878ff,'лиловое']];
 // ---- вид: сама вещь и её подвижные части ----
 function decBody(t,mt){const{k,D,g,q}=t,mk=(n,c,bi)=>{const m=new THREE.Mesh(decG(n,c,bi),mt);m.castShadow=m.receiveShadow=true;m.userData.keep=1;return m},pv=(x,y,z,...o)=>{const p=new THREE.Group();p.position.set(x,y,z);p.add(...o);g.add(p);return p};
  while(g.children.length)g.remove(g.children[0]);const v=q[4]||0;t.rp=k==='appl'&&unRipe(q)<=0;t.main=mk(D.bi!=null?'trop':k,k==='flag'?C.col:0,D.bi!=null?D.bi:k==='appl'&&!t.rp?1:0);t.main.position.set(-(D.ox||0),0,-(D.oz||0));g.add(t.main);
  if(k==='swing')t.sw=pv(0,37/16,0,mk('swingS'));
  if(k==='braz'){t.fl=[[0,0,1.5],[-.2,.1,1],[.2,-.1,1.12]].map(([x,z,s])=>{const f=new THREE.Mesh(propG('flame',BRZ[v%4][0],0),mt);f.castShadow=false;f.position.set(x,.97,z);f.userData={s,keep:1};g.add(f);return f})}
  if(k==='pond')t.fs=[0,1,2].map(i=>{const f=mk('fish',0,i);f.castShadow=false;f.scale.setScalar(1-i*.12);g.add(f);return f});
  if(k==='aqua')t.fs=[0,1,2].map(i=>{const f=mk('fish',0,i+3);f.castShadow=false;f.scale.setScalar(.6);g.add(f);return f});
  if(k==='clock'){t.hh=pv(0,34.5/16,5.1/16,mk('hand',0,0));t.mh=pv(0,34.5/16,5.3/16,mk('hand',0,1));t.pd=pv(0,23.4/16,2.4/16,mk('pend'))}
  if(k==='stat'){const m=new THREE.Mesh(statG(v%4),mt);m.castShadow=m.receiveShadow=true;m.userData.keep=1;m.position.y=18/16;g.add(m);t.st=m}}
 function decAdd(q,fall){const k=q[0],x=q[1],z=q[2],r=q[3],D=DECO[k],g=new THREE.Group(),y=D.in?.125:homeGH(x,z)||DGY,t={q,k,D,x,z,r,y,g,F:decFp(D,x,z,r),B:decRs(D,x,z,r),t:fall?0:1,ph:(x*7+z*3)%6};
  decBody(t,PRM);g.position.set(x,fall?y+1.6:y,z);g.rotation.y=r*PI/2;(D.in?ROOM:DGR).add(g);DIT.push(t);return t}
 // весь двор по записям счёта. Записи с ошибкой места (старое сохранение, новая постройка) уходят на склад
 function decSync(){const sg=C.id+C.col+appKey()+(S.eq?['head','chest','hands','legs','feet','back','weapon','off'].map(s=>{const i=S.eq[s];return i?`${i.k|0}.${i.r}.${i.l}.${i.a||''}`:''}).join():'')+JSON.stringify(S.look||0);if(decSync.g!==GFXT){decSync.g=GFXT;DSG=''}
  const A=DB.acc,key=A.dec.map(q=>q.join()).join('|')+'#'+LK.filter(own).join()+'#'+sg;if(key===DSG)return;DSG=key;STGK=sg;
  for(const t of DIT)t.g.parent&&t.g.parent.remove(t.g);DIT.length=0;for(const q of A.dec.slice()){if(decWhy(q[0],q[1],q[2],q[3],q)){A.dec.splice(A.dec.indexOf(q),1);A.decS[q[0]]=decSt(q[0])+1;CZV=-1;continue}decAdd(q)}decDone()}
 function decDone(){DWL.length=0;for(const t of DIT)DWL.push(...t.B);yard();litHide()}
 // трава, цветы, камни и грибы под украшениями прячутся
 function litHide(){for(const L of LITT){const a=L.im.instanceMatrix.array,b=L.b;a.set(b);for(let i=0;i<L.n;i++){const x=b[i*16+12],z=b[i*16+14];for(const t of DIT)if(!t.D.in&&x>t.F[0]-L.r&&x<t.F[1]+L.r&&z>t.F[2]-L.r&&z<t.F[3]+L.r){for(let j=0;j<11;j++)a[i*16+j]=0;break}}L.im.instanceMatrix.needsUpdate=true}}
 // ---- можно ли поставить сюда: место свободно, ровно и ничего не перегораживает ----
 function decWhy(k,x,z,r,skip){const D=DECO[k],F=decFp(D,x,z,r);
  if(D.in){if(F[0]<DRM[0]||F[1]>DRM[1]||F[2]<DRM[2]||F[3]>DRM[3])return x>-6.5&&x<6.5&&z>-5.3&&z<4?'Мешает стена':'Это ставится в комнате';if(!D.up&&rHit(F,[-.55,.55,.45,1.55],0))return'Здесь герой входит в игру'}
  else{if(F[0]<-26.75||F[1]>26.75||F[2]<-11.95||F[3]>29.85)return'Здесь забор';for(const q of DZN)if(rHit(F,q,0))return q[4];if(S&&S.cpet&&!own('pet')&&rHit(F,[2.2,3.2,6.9,8.1],0))return'Здесь лежит питомец';
   const h=homeGH(x,z);for(const a of[0,1])for(const b of[2,3])if(Math.abs(homeGH(F[a],F[b])-h)>.01)return'Место неровное'}
  if(!D.up){for(const n of LK){const L=LOT[n];if(rHit(F,[L.x0,L.x1,L.z0,L.z1],0))return own(n)?`Мешает: ${HOMEB[n][0].toLowerCase()}`:`Место для постройки: ${HOMEB[n][0].toLowerCase()}`}for(const w of walls)if(rHit(F,w,.02))return'Здесь уже что-то стоит'}
  for(const t of DIT)if(t.q!==skip&&!!t.D.up===!!D.up&&rHit(F,t.F,.03))return`Мешает: ${t.D.n.toLowerCase()}`;return''}
 // проходы: из точки у крыльца должны остаться доступны все дела, вход в дом и сам герой
 const FGX=-26.25,FGZ=-11.75,FGW=211,FGH=165,FGB=new Uint8Array(FGW*FGH),FGQ=new Int32Array(FGW*FGH);
 function decFlood(rs,skip){FGB.fill(0);for(let i=0;i<FGW;i++)FGB[i]=FGB[(FGH-1)*FGW+i]=1;for(let j=0;j<FGH;j++)FGB[j*FGW]=FGB[j*FGW+FGW-1]=1;
  const put=w=>{const a=Math.max(0,Math.floor((w[0]-.3-FGX)*4)+1),b=Math.min(FGW-1,Math.ceil((w[1]+.3-FGX)*4)-1),c=Math.max(0,Math.floor((w[2]-.3-FGZ)*4)+1),d=Math.min(FGH-1,Math.ceil((w[3]+.3-FGZ)*4)-1);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)FGB[j*FGW+i]=1};
  for(const w of WL)put(w);for(const t of DIT)if(t.q!==skip)for(const w of t.B)put(w);for(const w of rs)put(w);
  const s=75*FGW+105;if(FGB[s])return false;let n=0,e=0;FGQ[e++]=s;FGB[s]=2;while(n<e){const c=FGQ[n++];for(const d of[1,-1,FGW,-FGW])if(!FGB[c+d]){FGB[c+d]=2;FGQ[e++]=c+d}}return true}
 const decSee=(x,z,r)=>{const R=r*r;for(let j=Math.max(0,Math.ceil((z-r-FGZ)*4));j<=Math.min(FGH-1,(z+r-FGZ)*4);j++)for(let i=Math.max(0,Math.ceil((x-r-FGX)*4));i<=Math.min(FGW-1,(x+r-FGX)*4);i++)if(FGB[j*FGW+i]===2&&(FGX+i/4-x)**2+(FGZ+j/4-z)**2<R)return true;return false};
 const decR=D=>Math.max(D.w,D.d)+.75;
 function decWay(k,x,z,r,skip){const D=DECO[k],rs=decRs(D,x,z,r),nm=it=>it.lot?HOMEB[it.lot][0]:String(it.label).split(/[:(·.]/)[0].trim();if(!rs.length)return'';if(!decFlood(rs,skip))return'Закроет выход из дома';
  const bad=[];if(!decSee(0,1,.4))bad.push([0,1,.4,'вход в дом']);for(const it of inter)if(!(it.dq&&it.dq===skip)&&!decSee(it.p.x,it.p.z,it.r-.12))bad.push([it.p.x,it.p.z,it.r-.12,nm(it).toLowerCase()]);
  if(D.a&&!decSee(x,z,decR(D)-.12))return'К этой вещи не подойти';
  {const i=Math.round((P.pos.x-FGX)*4),j=Math.round((P.pos.z-FGZ)*4);if(FGB[j*FGW+i]===0&&!P.seat)return'Герой окажется взаперти'}
  if(bad.length){decFlood([],skip);const w=bad.find(b=>decSee(b[0],b[1],b[2]));if(w)return`Закроет проход: ${w[3]}`}return''}
 // герой внутри только что поставленной вещи: отпрыгивает на свободное место
 function decHop(){if(P.seat||!blocked(P.pos.x,P.pos.z))return;let b=null;for(let r=.3;r<7&&!b;r+=.25)for(let i=0;i<20;i++){const a=PI/2+(i%2?1:-1)*(i>>1)*PI/10,x=P.pos.x+Math.cos(a)*r,z=P.pos.z+Math.sin(a)*r;if(!blocked(x,z)&&Math.hypot(x,z-1)>.01){b=[x,z];break}}if(b)HOPA={x0:P.pos.x,z0:P.pos.z,x1:b[0],z1:b[1],t:0}}
 // ---- расстановка: призрак вещи под мышкой или перед героем, внизу кнопки ----
 const PRG=[0x7aff8a,0xff5a4a].map(c=>prmMk(c)),DGG=new THREE.Group(),DGS=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x7aff8a,transparent:true,opacity:.34,depthWrite:false})),
  DGN=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');if(x){x.strokeStyle='#fff';x.lineWidth=2;x.globalAlpha=.8;for(let i=0;i<=20;i++){const p=i*25.6;x.beginPath();x.moveTo(p,0);x.lineTo(p,512);x.moveTo(0,p);x.lineTo(512,p);x.stroke()}x.globalAlpha=1;x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(256,256,60,256,256,256);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,512,512)}
   const m=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.42,depthWrite:false}));m.rotation.x=-PI/2;return m})();
 DGS.rotation.x=-PI/2;DGS.renderOrder=3;DGN.renderOrder=2;DGG.userData.dyn=1;DGG.visible=false;DGG.add(DGN,DGS);sc.add(DGG);
 const decUp=new Set();
 // k вид, o: {src запись, которую переставляют, st вещь со склада}. Без k только выбор вещи
 function decMode(k,o){if(P.seat)seatOut();decGhost(null);const t0=o&&o.src;DM={k:k||null,src:t0||null,st:o&&o.st?1:0,r:t0?t0[3]:DM&&DM.k===k?DM.r:decMode.r|0,x:null,z:0,why:'',pin:null,key:'',ed:o&&o.ed?1:0};if(k)decGhost(k);document.body.classList.add('dmode');DGG.visible=true;decBar();sfx('click')}
 function decGhost(k){for(const c of DGG.children.slice())if(c!==DGN&&c!==DGS)DGG.remove(c);for(const t of DIT)t.g.visible=!(DM&&DM.src===t.q);if(!DM)return;DM.t=null;if(!k)return;const g=new THREE.Group(),t={k,D:DECO[k],g,q:DM.src||[k,0,0,0,0]};decBody(t,PRG[0]);g.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false;m.renderOrder=4}});DGG.add(g);DM.t=t;for(const q of DIT)q.g.visible=q.q!==DM.src}
 function decOff(){if(!DM)return;decMode.r=DM.r;DM=null;decGhost(null);DGG.visible=false;document.body.classList.remove('dmode')}
 function decCan(){if(!DM)return;if(DM.src&&DM.ed){decMode(null,{ed:1});return}decOff();sfx('click')}
 const decPay=()=>DM&&DM.k&&!DM.src&&!DM.st?DECO[DM.k].c:0;
 function decPut(){if(!DM)return;const A=DB.acc;if(!DM.k){const t=DM.hv;if(!t){toast('Подойдите к вещи, которую хотите переставить');return}decMode(t.k,{src:t.q,ed:1});return}
  if(DM.x==null)return;if(DM.why){sfx('click');toast(DM.why);return}const k=DM.k,D=DECO[k],c=decPay();if(c>A.seals){toast(`Не хватает печатей: ${c-A.seals}`);return}
  const ed=DM.ed,src=DM.src,now=Math.floor(Date.now()/1000);let q=src;if(src){src[1]=DM.x;src[2]=DM.z;src[3]=DM.r}else{if(A.dec.length>=DECMX){toast(`Во дворе и в доме помещается ${DECMX} украшений`);return}if(DM.st){A.decS[k]--;if(A.decS[k]<=0)delete A.decS[k]}else A.seals-=c;q=[k,DM.x,DM.z,DM.r,k==='appl'?(DM.st?now:now-APH):0];A.dec.push(q)}CZV=-1;
  const old=DIT.findIndex(t=>t.q===src);if(old>=0){const t=DIT[old];t.g.parent.remove(t.g);DIT.splice(old,1)}decAdd(q,1);DSG='';decDone();DSG='';P.h.userData.cs=.32;decHop();save();
  const st=DM.st,more=!src&&D.c<=4&&(st?decSt(k)>0:A.seals>=D.c&&decAll(k)<(D.mx||6)&&A.dec.length<DECMX);if(more){DM.key='';DM.pin=null;decBar()}else if(ed)decMode(null,{ed:1});else decOff();
  setTimeout(()=>{try{achCheck()}catch(e){}},700);homeSub()}
 function decTurn(d){if(!DM||!DM.k)return;DM.r=(DM.r+(d||1)+4)%4;DM.key='';sfx('click')}
 function decStore(){if(!DM||!DM.src)return;const q=DM.src,A=DB.acc,i=A.dec.indexOf(q),ed=DM.ed;if(i<0)return;A.dec.splice(i,1);A.decS[q[0]]=decSt(q[0])+1;CZV=-1;const j=DIT.findIndex(t=>t.q===q);if(j>=0){const t=DIT[j];burst(sc,new V3(t.x,.5,t.z),0xe8dcc0,14,2,2.4,.1,.5,3);t.g.parent.remove(t.g);DIT.splice(j,1)}DSG='';decDone();DSG='';save();sfx('coin');toast(`${DECO[q[0]].n}: на складе`);if(ed)decMode(null,{ed:1});else decOff();homeSub()}
 // клавиши и щелчки в расстановке. true: дальше не передавать
 function decKey(e){if(!DM)return false;const c=e.code;if(c==='KeyF'||c==='KeyE'||c==='Enter')decPut();else if(c==='KeyR')decTurn(e.shiftKey?-1:1);else if(c==='KeyX'||c==='Delete')decStore();else if(c==='Escape'||c==='KeyB')decCan();else return!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight'].includes(c);e.preventDefault();return true}
 function decTap(e){if(!DM)return false;const p=groundAt(e);if(e.pointerType==='mouse'){DXY=[e.clientX,e.clientY];if(e.button===2){decTurn();return true}if(e.button===0){DM.key='';decAim();decPut()}return true}if(p&&DM.k)DM.pin=[p.x,p.z];else if(p){const t=decAt(p.x,p.z);if(t)decMode(t.k,{src:t.q,ed:1})}return true}
 cv.addEventListener('pointermove',e=>{if(DM&&e.pointerType==='mouse')DXY=[e.clientX,e.clientY]});cv.addEventListener('wheel',e=>{if(DM&&DM.k){decTurn(e.deltaY>0?1:-1)}},{passive:true});
 const decAt=(x,z)=>{let b=null,bd=1e9;for(const t of DIT){const dx=Math.max(t.F[0]-x,0,x-t.F[1]),dz=Math.max(t.F[2]-z,0,z-t.F[3]),d=Math.hypot(dx,dz)+(t.D.up?.6:0)+Math.hypot(t.x-x,t.z-z)*.01;if(d<bd&&d<1.1){bd=d;b=t}}return b};
 function decAim(){const D=DM.k&&DECO[DM.k];let p=null;const mouse=!isTouch()&&DXY;if(mouse){const g=groundAt({clientX:DXY[0],clientY:DXY[1]});if(g)p=[g.x,g.z]}
  if(!DM.k){DM.hv=p?decAt(p[0],p[1]):decAt(P.pos.x+Math.sin(P.face)*.8,P.pos.z+Math.cos(P.face)*.8);return}
  if(!mouse){if(DM.pin)p=DM.pin;else{const o=Math.max(D.w,D.d)+1.05;p=[P.pos.x+Math.sin(P.face)*o,P.pos.z+Math.cos(P.face)*o]}}if(!p)return;
  DM.x=Math.max(-26.5,Math.min(26.5,Math.round(p[0]*4)/4));DM.z=Math.max(-11.75,Math.min(29.5,Math.round(p[1]*4)/4))}
 function decAimTick(dt){if(!DM)return;if(DM.src&&!DB.acc.dec.includes(DM.src)){decOff();return}decAim();
  if(!DM.k){const t=DM.hv;DGS.visible=DGN.visible=!!t;if(t){const w=t.F[1]-t.F[0],d=t.F[3]-t.F[2];DGG.position.set(t.x,0,t.z);DGS.position.set(0,t.y+.1,0);DGS.scale.set(w+.16,d+.16,1);DGS.material.color.setHex(0xffd76a);DGS.material.opacity=.3+Math.sin(T*5)*.1;DGN.visible=false}const n=t?t.q:null;if(DM.key!==n){DM.key=n;decBar()}return}
  const D=DECO[DM.k],y=D.in?.125:Math.max(DGY,homeGH(DM.x,DM.z)),key=DM.x+','+DM.z+','+DM.r;DGS.visible=DGN.visible=true;
  if(DM.key!==key){DM.key=key;const w=DM.why=decWhy(DM.k,DM.x,DM.z,DM.r,DM.src)||decWay(DM.k,DM.x,DM.z,DM.r,DM.src);const m=PRG[w?1:0];if(DM.t)DM.t.g.traverse(o=>{if(o.isMesh)o.material=m});DGS.material.color.setHex(w?0xff5a4a:0x7aff8a);decBar()}
  const F=decFp(D,0,0,DM.r),g=DGG.position,k=Math.min(1,dt*22);if(Math.abs(g.x-DM.x)>3||Math.abs(g.z-DM.z)>3)g.set(DM.x,0,DM.z);g.x=lerp(g.x,DM.x,k);g.z=lerp(g.z,DM.z,k);DGS.position.set(0,y+.06,0);DGS.scale.set(F[1]-F[0],F[3]-F[2],1);DGS.material.opacity=.34;DGN.position.set(Math.round(g.x*2)/2-g.x,y+.045,Math.round(g.z*2)/2-g.z);
  if(DM.t){const a=DM.t.g;a.position.y=y+.03+Math.abs(Math.sin(T*3))*.05;let d=DM.r*PI/2-a.rotation.y;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;a.rotation.y+=d*Math.min(1,dt*16)}}
 function decBar(){if(!DM)return;const t=isTouch(),kb=k=>t?'':` <kbd>${k}</kbd>`,D=DM.k&&DECO[DM.k],c=decPay(),st=DM.k&&!DM.src?decSt(DM.k):0;
  $('#dbn').textContent=D?D.n:DM.hv?DM.hv.D.n:'Переставить вещи';$('#dbw').textContent=D?DM.why||(DM.src?'Выберите новое место':DM.st?`Со склада, осталось ${st}`:t?'Идите или коснитесь земли, куда поставить':'Место подходит'):DM.hv?'Взять и перенести':t?'Подойдите к вещи или коснитесь её':'Наведите на вещь или подойдите к ней';$('#dbar').classList.toggle('bad',!!(D&&DM.why));
  const B=[];if(D){B.push(['put',c?`Поставить за ${c}${SEAL}`:'Поставить',DM.why?'off':'','F'],['rot','Повернуть','ghost','R']);if(DM.src)B.push(['st','На склад','ghost','X']);B.push(['no',DM.src?'Отмена':'Готово','ghost','Esc'])}else B.push(['put','Взять',DM.hv?'':'off','F'],['no','Готово','ghost','Esc']);
  const h=B.map(b=>`<button class="btn ${b[2]}" data-d="${b[0]}">${b[1]}${kb(b[3])}</button>`).join(''),e=$('#dbb');if(e._h!==h){e._h=h;e.innerHTML=h;e.querySelectorAll('button').forEach(b=>b.onclick=()=>({put:decPut,rot:()=>decTurn(),st:decStore,no:decCan}[b.dataset.d]()))}}
