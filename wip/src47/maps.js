// Город нарисован заранее прямо из игры (CAIR), двор снимается сверху на месте, подземелье рисуется по клеткам и открывается по мере пути.
// Планы и метки считаются в метрах мира, поэтому мини-карта и большая карта берут одни и те же данные
const CAB=[-96,96,-105,94],HAB=[-30,30,-16,33],MRES=k=>hx(RES[k][1]);
// подписи значков при наведении курсора
let MTIPE=null;const tipEl=()=>MTIPE||(MTIPE=Object.assign(document.createElement('div'),{id:'maptip'}),document.body.appendChild(MTIPE),MTIPE);
function mapTip(cv,cx,cy,pad){const r=cv.getBoundingClientRect(),f=(cv._w||cv.width)/r.width,x=(cx-r.left)*f,y=(cy-r.top)*f;let b=null,bd=1e9;for(const p of cv._pts||[]){if(cv._rd&&Math.hypot(p.x-cv._w/2,p.y-cv._w/2)>cv._w/2-4)continue;const d=Math.hypot(p.x-x,p.y-y);if(d<=p.r+pad*f&&d<bd){bd=d;b=p}}
 const t=tipEl();if(!b||!b.t){t.classList.remove('on');return null}t.textContent=b.t;t.classList.add('on');t.style.left=Math.max(4,Math.min(innerWidth-t.offsetWidth-6,cx+16))+'px';t.style.top=Math.max(4,cy-12)+'px';return b}
// рисунки меток 24 на 24
const MIC={st:'M3 4.500h5.200v4h4.300v4h4.300v4H21v3.500H3z',ch:'M4 10.500V9c0-2.500 1.600-4 4-4h8c2.400 0 4 1.500 4 4v1.500h-6.200V9.200h-3.600v1.300zM4 12.200h6.200v2.600h3.600v-2.600H20V19H4z',bo:'M12 2.500c5 0 8.500 3.400 8.500 8 0 3-1.400 5-3.500 6.300V21H7v-4.200C4.900 15.500 3.500 13.500 3.500 10.500c0-4.600 3.500-8 8.500-8zM8.600 9.300a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 0 0 0-4.200zm6.800 0a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 0 0 0-4.200z',
 pw:'M12 11.800c3 0 5.400 2.500 5.400 5 0 1.900-1.300 3-3.100 3-.9 0-1.500-.4-2.300-.4s-1.400.4-2.300.4c-1.800 0-3.100-1.100-3.100-3 0-2.500 2.400-5 5.400-5zM5.200 8.800a2 2.500 0 1 0 0 5 2 2.500 0 0 0 0-5zM9.200 4a2 2.600 0 1 0 0 5.200 2 2.600 0 0 0 0-5.200zM14.800 4a2 2.600 0 1 0 0 5.200 2 2.600 0 0 0 0-5.200zM18.800 8.800a2 2.500 0 1 0 0 5 2 2.500 0 0 0 0-5z',
 ml:'M3 6h18v12H3zM5.200 7.800l6.800 5.300 6.800-5.300z'},MICP={};
const mPath=(x,ic,X,Y,s,c)=>{const p=MICP[ic]||(MICP[ic]=new Path2D(MIC[ic]||IP[ic]));x.save();x.translate(X-s/2,Y-s/2);x.scale(s/24,s/24);x.fillStyle=c;x.fill(p,'evenodd');x.restore()};
// картинка ресурса из сумки для метки на карте
const MIM={};function mResImg(k){let i=MIM[k];if(!i){const m=/src="([^"]+)"/.exec(resPix(k));i=MIM[k]=new Image();if(m)i.src=m[1]}return i.complete&&i.naturalWidth?i:null}

// ---- план этажа ----
// сглаженный контур области из клеток: вершины сетки становятся направляющими, поэтому лесенка превращается в плавный изгиб
function cellRing(N,has){const E=new Map(),K=(x,y)=>y*(N+1)+x,add=(a,b)=>{const l=E.get(a);if(l)l.push(b);else E.set(a,[b])},p=new Path2D(),X=k=>k%(N+1),Y=k=>k/(N+1)|0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(!has(i,j))continue;if(!has(i,j-1))add(K(i,j),K(i+1,j));if(!has(i+1,j))add(K(i+1,j),K(i+1,j+1));if(!has(i,j+1))add(K(i+1,j+1),K(i,j+1));if(!has(i-1,j))add(K(i,j+1),K(i,j))}
 for(const s of[...E.keys()])while(E.has(s)){const V=[s];let c=s,dx=0,dy=0;for(;;){const l=E.get(c);if(!l)break;let q=0;if(l.length>1)q=Math.max(0,l.findIndex(n=>X(n)-X(c)===-dy&&Y(n)-Y(c)===dx));const n=l.splice(q,1)[0];if(!l.length)E.delete(c);dx=X(n)-X(c);dy=Y(n)-Y(c);c=n;if(c===s)break;V.push(c)}
  const n=V.length;if(n<4)continue;let Q=V.map((v,i)=>{const w=V[(i+1)%n];return[(X(v)+X(w))/2,(Y(v)+Y(w))/2]});if(n>6)for(let t=0;t<2;t++)Q=Q.map((q,i)=>{const a=Q[(i+n-1)%n],b=Q[(i+1)%n];return[(a[0]+q[0]*2+b[0])/4,(a[1]+q[1]*2+b[1])/4]});
  const m=i=>[(Q[i%n][0]+Q[(i+1)%n][0])/2,(Q[i%n][1]+Q[(i+1)%n][1])/2];let c0=m(0);p.moveTo(c0[0],c0[1]);for(let i=1;i<=n;i++){c0=m(i);p.quadraticCurveTo(Q[i%n][0],Q[i%n][1],c0[0],c0[1])}p.closePath()}
 return p}
let FLR=null;const GLOW={};
function glowOf(c){let g=GLOW[c];if(!g){g=GLOW[c]=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32),h=[c>>16&255,c>>8&255,c&255].join();r.addColorStop(0,`rgba(${h},.62)`);r.addColorStop(.35,`rgba(${h},.24)`);r.addColorStop(1,`rgba(${h},0)`);x.fillStyle=r;x.fillRect(0,0,64,64)}return g}
function floorPlan(I){if(FLR&&FLR.g===I.grid)return FLR;const N=I.N,g=I.grid,B=I.B,at=(a,i,j)=>i>=0&&j>=0&&i<N&&j<N?a[j*N+i]:0,F=FLR={g,N,v:-1,n:0};
 F.fl=cellRing(N,(i,j)=>at(g,i,j)===1);F.wt=I.water?cellRing(N,(i,j)=>!!at(I.water,i,j)):null;F.lv=I.lava?cellRing(N,(i,j)=>at(g,i,j)===1&&!!at(I.lava,i,j)):null;F.h1=cellRing(N,(i,j)=>at(I.gh,i,j)>.1);F.h2=cellRing(N,(i,j)=>at(I.gh,i,j)>.5);
 F.ta=new Path2D();F.tb=new Path2D();let x0=N,x1=0,z0=N,z1=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(at(g,i,j)!==1)continue;F.n++;x0=Math.min(x0,i);x1=Math.max(x1,i);z0=Math.min(z0,j);z1=Math.max(z1,j);const h=Math.imul(i+1,73856093)^Math.imul(j+7,19349663),k=(h>>>7)%7;if(k<4&&at(g,i-1,j)&&at(g,i+1,j)&&at(g,i,j-1)&&at(g,i,j+1))(k<2?F.ta:F.tb).rect(i+.07,j+.07,.86,.86)}
 F.b=[x0-2,x1+3,z0-2,z1+3].map(v=>(v-N/2)*I.CS);F.co=I.obst.filter(o=>o[2]>.42&&o[2]<.7).map(o=>[o[0]/I.CS+N/2,o[1]/I.CS+N/2,o[2]/I.CS]);F.li=I.lights.filter(l=>!(l.y<.21)).map(l=>[l.x/I.CS+N/2,l.z/I.CS+N/2,Math.max(1.3,l.r/I.CS*.8),l.c]);
 const lum=c=>(c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11,to=(c,l)=>sd(c,l/Math.max(8,lum(c))),i=Math.max(0,BIO.indexOf(B)),fl=to(hMix(B.floor[0],B.hemi,.3),92),wl=to(hMix(B.wall[0],B.hemi,.35),150);
 F.c={rock:hx(to(B.wall[0],24)),rim:hx(wl),dk:hx(to(B.wall[0],10)),fl:hx(fl),a:hx(sd(fl,.86)),b:hx(sd(fl,1.13)),h1:hx(sd(fl,1.22)),h2:hx(sd(fl,1.45)),wt:hx([0x3a86b8,0x3ab8a0,0x8accf4,0xe0561a,0x3f9a72,0x5a3ec0,0x3aa088,0x3f8ee0][i]),ws:hx([0x7ac0e8,0x8af0d8,0xd8f2ff,0xffc04a,0x8ad0a8,0x9a7af0,0x8ae0c8,0x9acaff][i])};
 F.fog=document.createElement('canvas');F.fog.width=F.fog.height=N;return F}
// туман: где герой ещё не был, карта пустая, край тумана мягкий
function floorFog(I,F){if(F.v===I.v)return F.fog;F.v=I.v;const N=I.N,x=F.fog.getContext('2d'),im=x.createImageData(N,N),d=im.data,s=I.seen;F.o=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;let n=0;if(s[k]){if(I.grid[k]===1)F.o++;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=i+a,Y=j+b;if(X<0||Y<0||X>=N||Y>=N||s[Y*N+X])n++}}d[k*4]=12;d[k*4+1]=9;d[k*4+2]=16;d[k*4+3]=s[k]?Math.round((9-n)/9*300>255?255:(9-n)/9*300):255}
 x.putImageData(im,0,0);return F.fog}
function paintFloor(x,I){const F=floorPlan(I),c=F.c,N=I.N,cs=I.CS;x.save();x.scale(cs,cs);x.translate(-N/2,-N/2);x.lineJoin='round';x.fillStyle=c.rock;x.fillRect(0,0,N,N);
 x.strokeStyle=c.dk;x.lineWidth=1.7;x.stroke(F.fl);x.strokeStyle=c.rim;x.lineWidth=.72;x.stroke(F.fl);if(F.wt){x.strokeStyle=c.rim;x.stroke(F.wt);x.fillStyle=c.wt;x.fill(F.wt,'evenodd');x.strokeStyle=c.ws;x.lineWidth=.2;x.stroke(F.wt)}
 x.fillStyle=c.fl;x.fill(F.fl,'evenodd');x.fillStyle=c.a;x.fill(F.ta);x.fillStyle=c.b;x.fill(F.tb);
 x.fillStyle=c.h1;x.fill(F.h1,'evenodd');x.strokeStyle='#0006';x.lineWidth=.1;x.stroke(F.h1);x.fillStyle=c.h2;x.fill(F.h2,'evenodd');x.stroke(F.h2);
 if(F.lv){x.fillStyle='#e0561a';x.fill(F.lv,'evenodd');x.strokeStyle='#ffc04a';x.lineWidth=.2;x.stroke(F.lv)}
 x.strokeStyle='#0000004d';x.lineWidth=.42;x.stroke(F.fl);x.fillStyle=c.dk;for(const o of F.co){x.beginPath();x.arc(o[0],o[1],o[2]*1.25,0,7);x.fill()}x.fillStyle=c.rim;for(const o of F.co){x.beginPath();x.arc(o[0],o[1]-.05,o[2]*.85,0,7);x.fill()}
 x.globalCompositeOperation='lighter';for(const l of F.li)x.drawImage(glowOf(l[3]),l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2);x.globalCompositeOperation='source-over';x.restore()}

// ---- снимок двора сверху: днём, без героя и зверей ----
function yardAir(){const V=views.home,sc=V.sc,T=24*PI/180,k=GFXT==='low'?11:15,b=HAB,w=Math.round((b[1]-b[0])*k),h=Math.round((b[3]-b[2])*k),X=(b[0]+b[1])/2,Z=(b[2]+b[3])/2,H=(b[3]-b[2])/2*Math.cos(T),c=homeMapCv||document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#4a6a3a';x.fillRect(0,0,w,h);homeMapCv=c;
 const hid=[],rm=V.room(),rv=rm&&rm.visible,f=sc.fog,fo=f&&[f.near,f.far],dn=SET.daynight;let sun=null,so=null,rt=null;
 try{for(const o of[P.h,...V.crowd()])if(o&&o.visible){o.visible=false;hid.push(o)}if(rm)rm.visible=true;
  if(fo&&fo[1]){f.near=1e5;f.far=1e6}SET.daynight=false;dayNight(sc);
  sc.traverse(o=>{if(o.isDirectionalLight&&o.castShadow)sun=o});if(sun){const s=sun.shadow.camera;so=[s.left,s.right,s.top,s.bottom,sun.position.clone(),sun.target.position.clone()];const d=sun.position.clone().sub(sun.target.position);s.left=s.bottom=-34;s.right=s.top=34;s.updateProjectionMatrix();sun.target.position.set(X,0,Z);sun.position.copy(sun.target.position).add(d);sun.target.updateMatrixWorld();sun.updateMatrixWorld()}
  const cm=new THREE.OrthographicCamera(-(b[1]-b[0])/2,(b[1]-b[0])/2,H,-H,1,300);cm.position.set(X,Math.cos(T)*90,Z+Math.sin(T)*90);cm.lookAt(X,0,Z);cm.updateMatrixWorld(true);
  rt=new THREE.WebGLRenderTarget(w,h);R.shadowMap.needsUpdate=true;R.setRenderTarget(rt);R.render(sc,cm);const px=new Uint8Array(w*h*4);R.readRenderTargetPixels(rt,0,0,w,h,px);const im=x.createImageData(w,h);for(let j=0;j<h;j++)im.data.set(px.subarray((h-1-j)*w*4,(h-j)*w*4),j*w*4);let s=0;for(let i=3;i<im.data.length;i+=4){im.data[i]=255;s+=im.data[i-1]+im.data[i-2]+im.data[i-3]}if(s>w*h*12)x.putImageData(im,0,0)}catch(e){console.warn(e)}
 R.setRenderTarget(null);if(rt)rt.dispose();for(const o of hid)o.visible=true;if(rm)rm.visible=rv;if(fo&&fo[1]){f.near=fo[0];f.far=fo[1]}SET.daynight=dn;dayNight(sc);
 if(so){const s=sun.shadow.camera;s.left=so[0];s.right=so[1];s.top=so[2];s.bottom=so[3];s.updateProjectionMatrix();sun.position.copy(so[4]);sun.target.position.copy(so[5]);sun.target.updateMatrixWorld();sun.updateMatrixWorld()}R.shadowMap.needsUpdate=true}

// ---- что показывает карта в каждом месте ----
// метка: x, z, k вид, t подпись, r ресурс, id значок города, c цвет, n имя под значком
const HMK=[[/^Продаётся/,'coins'],[/^Портал|^Дорога/,'gate'],[/^Сундук/,'bag'],[/^Почт/,0,'ml'],[/^Копилка/,'piglet'],[/^Грядка|растёт|собрать урожай/,'sprout'],[/загон/i,0,'pw'],[/^Кормушка/,'basket'],[/питомца/,'bone'],[/^Костёр/,'fire'],[/^Котёл/,'flask'],[/^Наковальня/,'anvil'],[/^Кожевня/,'shield'],[/^Стол чар/,'gem'],[/^Пюпитр/,0,'scroll'],[/^Верстак|^Кузн/,'anvil']];
const MPV={
 city:{id:'city',b:CAB,bg:'#4aa7f6',k:190/80,min0:2.85,lo:2.85,max:15,t:()=>'Столица Арвендел',ready(){if(!cityAir){cityAir=new Image();cityAir.src='data:image/webp;base64,'+CAIR}return cityAir.complete&&cityAir.naturalWidth>0},key:()=>'c',paint(x){x.drawImage(cityAir,CAB[0],CAB[2],CAB[1]-CAB[0],CAB[3]-CAB[2])},
  marks(){const L=[],{MAP,npcs,hearthFree}=views.city.info();for(const q of MAP.poi)L.push({x:q[0],z:q[1],k:'poi',id:q[2],t:q[3],n:q[3],me:C&&q[2]==='cls_'+C.id});
   for(const n of npcs){if(!n.q||n.cls&&(!C||n.cls!==C.id))continue;const h=S.quests.find(q=>q.src===n.qid);if(h&&!qReady(h)||n.shop==='hearth'&&!h&&!hearthFree())continue;L.push({x:n.m.position.x,z:n.m.position.z,k:'q',s:h?'?':'!',t:(n.name||'Житель')+': '+(h?'сдать задание':'новое задание')})}return L},
  legend(L){const by=id=>L.filter(m=>m.id===id),G=views.city.info().POIG.map(([h,ids])=>({h,rows:ids.filter(id=>by(id).length).map(id=>({ic:mico(id),t:by(id)[0].t,me:by(id)[0].me,f:by(id)}))})),q=L.filter(m=>m.k==='q');if(q.length)G.unshift({h:'Задания',rows:q.map(m=>({ic:`<u class="bq">${m.s}</u>`,t:m.t,f:[m]}))});return G}},
 home:{id:'home',b:HAB,bg:'#26381f',k:190/34,min0:8,lo:8,max:34,t:()=>'Ваш двор',ready(){if(!homeMapCv){yardAir();homeMapN++}return true},key:()=>'h'+homeMapN,paint(x){x.drawImage(homeMapCv,HAB[0],HAB[2],HAB[1]-HAB[0],HAB[3]-HAB[2])},
  marks(){const L=[];for(const it of views.home.inter()){if(it.dec)continue;const t=it.label,q=HMK.find(q=>q[0].test(t));L.push({x:it.p.x,z:it.p.z,k:it.lot?'lot':'hm',id:q&&q[1]||'',ic:q&&q[2]||'',t,n:capF(t.replace(/^Продаётся: /,'').split(/[:·]/)[0].trim()),gt:/^Портал|^Дорога/.test(t)})}return L},
  legend(L){const R=new Map(),S=[],A=[];for(const m of L){const l=m.k==='lot'?S:A,k=m.k+m.n;let r=R.get(k);if(!r){r={ic:m.ic?mSvg(m.ic):mico(m.id),t:m.k==='lot'?m.t.replace(/^Продаётся: /,'').replace(/ \(.*/,''):m.n,f:[]};r.t=capF(r.t);R.set(k,r);l.push(r)}r.f.push(m)}return[{h:'Двор и дом',rows:A},{h:'Продаётся',rows:S}].filter(g=>g.rows.length)}},
 dungeon:{id:'dun',b:[-64,64,-64,64],bg:'#0c0910',k:190/56,min0:5,lo:3.5,max:26,t:()=>`Этаж ${views.dungeon.F}`,ready:()=>!!views.dungeon.mapInfo(),key(){const I=views.dungeon.mapInfo();return I.fk},paint(x){paintFloor(x,views.dungeon.mapInfo())},
  over(x){const I=views.dungeon.mapInfo();x.imageSmoothingEnabled=true;x.drawImage(floorFog(I,floorPlan(I)),-64,-64,128,128)},
  marks(){const I=views.dungeon.mapInfo(),L=[],at=(x,z)=>I.seen[Math.floor(z/I.CS+I.N/2)*I.N+Math.floor(x/I.CS+I.N/2)];
   for(const it of I.inter){if(it.off)continue;const t=it.label,m={x:it.p.x,z:it.p.z,it,kn:!!(it.kn||at(it.p.x,it.p.z)),t,k:'dot'};if(it.t&&RES[it.t]){m.k='res';m.r=it.t;m.t=RES[it.t][0]}else if(/^Спуст/.test(t)){m.k='st';m.n='Спуск'}else if(/^Портал/.test(t)){m.k='gt';m.n='Портал'}else if(/сундук/i.test(t)){m.k='ch';m.n='Сундук стража'}else if(/^Приручить/.test(t)){m.k='pw';m.n=/кабан/.test(t)?'Кабанчик':'Зверёныш'}L.push(m)}
   for(const e of I.foes)if(e.hp>0&&at(e.pos.x,e.pos.z))L.push({x:e.pos.x,z:e.pos.z,k:'foe',el:e.el,kn:1,t:(e.el?'Сильный враг: ':'Враг: ')+((e.D&&e.D.n)||'чудовище')});
   if(I.boss&&!I.boss.dead)L.push({x:I.boss.pos.x,z:I.boss.pos.z,k:'bo',kn:at(I.boss.pos.x,I.boss.pos.z),t:'Страж подземелья: '+I.boss.n,n:I.boss.n});
   const c=views.dungeon.CP;if(c&&S.cpet)L.push({x:c.p.x,z:c.p.z,k:'pet',kn:1,t:'Питомец: '+S.cpet.n});for(const H of CO.list)L.push({x:H.pos.x,z:H.pos.z,k:'fr',kn:1,edge:1,c:hx(H.C?H.C.col:0x5ad0ff),dead:H.dead,t:H.nm+(H.dead?': ждёт помощи':''),n:H.nm});return L},
  legend(L){const K=L.filter(m=>m.kn),of=k=>K.filter(m=>m.k===k),f=views.dungeon.F,E=[],G=[],row=(k,ic,t,no)=>{const l=of(k);if(l.length||no)E.push({ic:mSvg(ic),t:l.length?t:t+': ещё не найден',no:!l.length,f:l})};
   if(f%10)row('st','st',`Спуск на этаж ${f+1}`,1);if(f%5===0&&f%10)row('gt','ring','Портал в город',1);if(f%10===0){row('bo','bo','Страж подземелья');row('ch','ch','Сундук стража');row('gt','ring','Портал в город')}row('pw','pw','Зверёныш, можно приручить');
   const R=new Map();for(const m of of('res')){if(!R.has(m.r))R.set(m.r,[]);R.get(m.r).push(m)}for(const[k,l]of R)G.push({ic:resPix(k),t:RES[k][0],n:l.length,f:l});const W=of('foe'),M=of('fr').concat(of('pet')).map(m=>({ic:m.k==='pet'?mSvg('pw'):`<u class="bq" style="background:${m.c}"></u>`,t:m.t,f:[m]}));
   return[{h:'Дорога',rows:E},{h:'Можно собрать',rows:G,no:'Пока ничего не видно'},{h:'Рядом с вами',rows:M},{h:'Враги',rows:W.length?[{ic:'<u class="bq fo"></u>',t:'Враги в открытой части',n:W.length,f:W}]:[]}].filter(g=>g.rows.length||g.no)},
  sub(){const I=views.dungeon.mapInfo(),F=floorPlan(I);floorFog(I,F);return`${I.B.n}. Открыто ${Math.round(F.o/Math.max(1,F.n)*100)}% этажа`}}};
const capF=t=>t[0].toUpperCase()+t.slice(1),mSvg=k=>`<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${MIC[k]||IP[k]}"/></svg>`,mView=()=>!S||!cur?null:cur===views.city?MPV.city:cur===views.home?MPV.home:cur===views.dungeon?MPV.dungeon:null;

// ---- рисование меток: g 1 на большой карте, s размер ----
function mDisc(x,X,Y,r,bg,rim,w){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=bg;x.fill();if(rim){x.lineWidth=w||1.5;x.strokeStyle=rim;x.stroke()}}
function mStar(x,X,Y,r){x.beginPath();for(let i=0;i<10;i++){const t=i*PI/5-PI/2,d=i%2?r*.46:r;x[i?'lineTo':'moveTo'](X+Math.cos(t)*d,Y+Math.sin(t)*d)}x.closePath();x.fillStyle='#ffe27a';x.strokeStyle='#5a2a00';x.lineWidth=2;x.stroke();x.fill()}
// жёлтый кружок задания для мини-карты готовится один раз
const MQS={};function mQst(s){const k=s+(document.fonts?document.fonts.status:'');if(MQS[k])return MQS[k];const c=MQS[k]=document.createElement('canvas');c.width=c.height=20;const x=c.getContext('2d');x.scale(2,2);mDisc(x,5,5,3.8,'#ffd040','#4a2a00',1);x.fillStyle='#2a1400';x.font='800 7px Rubik,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s,5,5.5);return c}
function mDraw(x,m,X,Y,g,s){const D='#1a1220ee';let r=4;switch(m.k){
 case'poi':r=(g?13:8.5)*s+(m.me?1.5:0);mDisc(x,X,Y,r,m.me?'#e9b961':D,g?m.me?'#fff3cf':'#b8873a':0);miDraw(x,m.id,X,Y,g?20*s:14);break;
 case'q':if(!g){r=3.8;x.drawImage(mQst(m.s),X-5,Y-5,10,10);break}r=8.5*s;mDisc(x,X,Y,r,'#ffd040','#4a2a00',1.6);x.fillStyle='#2a1400';x.font=`800 ${13*s}px Rubik,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(m.s,X,Y+.8);break;
 case'hm':case'lot':r=g?13*s:3.4;if(!g){mDisc(x,X,Y,r,m.gt?'#7ad0ff':m.k==='lot'?'#ff9a5a':'#ffd040','#20140acc',1);break}mDisc(x,X,Y,r,D,m.gt?'#7ad0ff':m.k==='lot'?'#ff9a5a':'#b8873a');if(m.ic)mPath(x,m.ic,X,Y,16*s,'#ffe2a8');else if(m.id)miDraw(x,m.id,X,Y,20*s);else mDisc(x,X,Y,4*s,'#ffd040');break;
 case'res':if(!g){r=3.7;mDisc(x,X,Y,r,MRES(m.r),'#0b0710',1.3);break}r=12*s;{const i=mResImg(m.r);mDisc(x,X,Y,r,D,MRES(m.r),1.8);if(i){x.imageSmoothingEnabled=false;x.drawImage(i,X-9*s,Y-9*s,18*s,18*s);x.imageSmoothingEnabled=true}else mDisc(x,X,Y,5*s,MRES(m.r))}break;
 case'st':r=g?14*s:7;mDisc(x,X,Y,r,'#3a1e08','#ffb050',g?2:1.4);mPath(x,'st',X,Y,r*1.35,'#ffd08a');break;
 case'gt':r=g?14*s:7;mDisc(x,X,Y,r,'#0d2a44','#7ad0ff',g?2:1.4);mPath(x,'ring',X,Y,r*1.4,'#c8ecff');break;
 case'ch':r=g?14*s:7;mDisc(x,X,Y,r,'#3a2a08','#ffd77a',g?2:1.4);mPath(x,'ch',X,Y,r*1.35,'#ffe9a8');break;
 case'pw':r=g?12*s:6;mDisc(x,X,Y,r,'#12301a','#8ae07a',g?2:1.3);mPath(x,'pw',X,Y,r*1.4,'#c8f7bc');break;
 case'bo':r=g?16*s:7.5;mDisc(x,X,Y,r,'#5a0f0f','#ff5a4a',g?2.4:1.5);mPath(x,'bo',X,Y,r*1.35,'#ffd9cc');break;
 case'foe':r=(g?4.4*s:2.4)*(m.el?1.45:1);mDisc(x,X,Y,r,'#ff4a4a',m.el?'#ffd77a':'#1a0505',m.el?1.5:1);break;
 case'pet':r=g?6*s:2.9;mDisc(x,X,Y,r,'#8ae07a','#0c2a0c',1.3);break;
 case'fr':r=g?9*s:4.4;mDisc(x,X,Y,r,m.dead?'#8a8a8a':m.c,'#fff',g?2:1.3);break;
 default:r=g?5*s:3.4;mDisc(x,X,Y,r,'#ffd040','#20140a',1)}return r}
function mArrow(x,X,Y,s){x.save();x.translate(X,Y);x.rotate(-P.face+PI);x.scale(s,s);x.beginPath();x.moveTo(0,-7);x.lineTo(5,6);x.lineTo(0,3);x.lineTo(-5,6);x.closePath();x.lineJoin='round';x.strokeStyle='#120a04';x.lineWidth=2.4;x.stroke();x.fillStyle='#fff';x.fill();x.restore()}

// ---- мини-карта: готовый план в своём масштабе и метки поверх. Колесо мыши над ней меняет масштаб ----
// размер окна помним сами: спрашивать его у страницы каждый раз дорого, она заново раскладывает все надписи
const MBASE={};let homeMapN=0,MSZ=0;addEventListener('resize',()=>MSZ++);
function mBase(V,k){const o=MBASE[V.id]||(MBASE[V.id]={c:document.createElement('canvas')}),s=V.key()+'|'+k.toFixed(3);if(o.s===s)return o.c;const b=V.b,c=o.c;c.width=Math.ceil((b[1]-b[0])*k);c.height=Math.ceil((b[3]-b[2])*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.setTransform(k,0,0,k,-b[0]*k,-b[2]*k);V.paint(x,k);o.s=s;return c}
function miniMap(el){const V=mView(),x=el&&el.getContext&&el.getContext('2d');if(!V||!x)return;if(!el._rd){el._rd=1;el._w=190;el.style.pointerEvents='auto';el.addEventListener('mousemove',e=>mapTip(el,e.clientX,e.clientY,6));el.addEventListener('mouseleave',()=>tipEl().classList.remove('on'));el.addEventListener('click',()=>bmOpen());el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();SET.mz=Math.max(.6,Math.min(2.4,(SET.mz||1)*(e.deltaY<0?1.2:1/1.2)));gmapT=0;saveSet()},{passive:false})}
 const sz=MSZ+'|'+devicePixelRatio+isTouch();if(el._sz!==sz){el._sz=sz;const q=Math.max(1,Math.min(2,(el.clientWidth||190)*(devicePixelRatio||1)/190));el._q=q;el.width=el.height=Math.round(190*q)}
 const q=el._q,W=190,c=95,k=V.k*(SET.mz||1),px=v=>c+(v-P.pos.x)*k,pz=v=>c+(v-P.pos.z)*k,pts=el._pts=[],rd=v=>Math.round(v*q)/q;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,W);x.save();x.beginPath();x.arc(c,c,c-2,0,7);x.clip();x.fillStyle=V.bg;x.fillRect(0,0,W,W);
 if(V.ready()){const b=mBase(V,k*q),X=rd(px(V.b[0])),Z=rd(pz(V.b[2]));x.drawImage(b,X,Z,b.width/q,b.height/q);if(V.over){x.save();x.translate(px(0),pz(0));x.scale(k,k);V.over(x);x.restore()}
  const s=isTouch()?1.25:1;for(const m of V.marks()){let X=px(m.x),Z=pz(m.z);const d=Math.hypot(X-c,Z-c);if(d>c+8&&!m.edge)continue;if(m.it&&d<c-5)m.it.kn=1;if(m.edge&&d>c-10){X=c+(X-c)*(c-10)/d;Z=c+(Z-c)*(c-10)/d}const r=mDraw(x,m,X,Z,0,s);pts.push({x:X,y:Z,r,t:m.t})}}
 fsMark(x,px,pz,W,pts);mArrow(x,c,c,isTouch()?1.25:1);x.restore();
 x.drawImage(mRing(el,(V===MPV.dungeon?V.t():V===MPV.home?'Двор':'Карта')+(isTouch()?'':' · M'),q),0,0,W,W)}
// ободок, север и подпись меняются редко: рисуем их один раз на отдельный лист. Надписи на холсте дороги, в бою из-за них страница пересчитывалась восемь раз в секунду
function mRing(el,t,q){const o=el._ov||(el._ov=document.createElement('canvas')),s=t+q+(document.fonts?document.fonts.status:'');if(o._s===s)return o;o._s=s;o.width=o.height=el.width;const W=190,c=95,x=o.getContext('2d');x.setTransform(q,0,0,q,0,0);
 x.strokeStyle='#e9b961';x.lineWidth=3;x.beginPath();x.arc(c,c,c-2,0,7);x.stroke();x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e9b961';x.font='bold 12px Rubik,sans-serif';x.lineWidth=3;x.lineJoin='round';x.strokeStyle='#120d08';x.strokeText('С',c,11);x.fillText('С',c,11);
 x.font=`600 ${isTouch()?14:11}px Rubik,sans-serif`;const w=x.measureText(t).width/2+6,h=isTouch()?18:15;x.fillStyle='#000b';x.fillRect(c-w,W-25-h/2+7,w*2,h);x.fillStyle='#f2e6c8';x.fillText(t,c,W-17);return o}
function renderGMap(dt){const el=$('#gmap');if(!el)return;const show=(cur===views.home||cur===views.dungeon)&&!!S;if(el.classList.contains('on')!==show){el.classList.toggle('on',show);gmapT=0}if(BM.on)bmTick(dt);if(!show)return;gmapT-=dt;if(gmapT>0||BM.on)return;gmapT=.12;miniMap(el)}

// ---- большая карта: M, щелчок по мини-карте или касание. Колесо и два пальца меняют масштаб, карту можно тянуть ----
const BM={on:0,el:null,cv:null,x:null,V:null,q:1,w:1,h:1,x0:0,z0:0,k:4,kt:4,min:1,an:null,fl:null,fx:null,pt:new Map(),d:1,t:0,lt:0,lk:'',L:[],R:[],mv:0,zoom:{}};
function bmOpen(){if(BM.on){bmClose();return}const V=mView();if(!V||paused||P.dead)return;if(V===MPV.home)homeMapCv=null;if(!V.ready())return;tipEl().classList.remove('on');
 let el=BM.el;if(!el){el=BM.el=document.createElement('div');el.id='bigmap';el.className='pn';$('#stage').appendChild(el);el.innerHTML=`<div class="bmc"><canvas></canvas><p class="bmh"></p><div class="bmz"><button data-z="1.6" aria-label="Приблизить">+</button><button data-z=".625" aria-label="Отдалить">−</button><button data-z="0" aria-label="Показать героя" title="Показать героя">${mSvgMe}</button></div></div><div class="bms"><h2></h2><p class="sm dim"></p><div class="bml"></div></div><button class="mx" aria-label="Закрыть карту">✕</button>`;
  BM.cv=el.querySelector('canvas');BM.x=BM.cv.getContext('2d');el.querySelector('.mx').onclick=()=>{sfx('click');bmClose()};el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=+b.dataset.z;sfx('click');if(z)bmZoom(z,BM.w/2,BM.h/2);else bmFocus([{x:P.pos.x,z:P.pos.z}],1)});bmBind(BM.cv);el.addEventListener('pointerdown',e=>e.stopPropagation());
  el.querySelector('.bml').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const r=BM.R[+b.dataset.r];if(r&&r.f.length){sfx('click');bmFocus(r.f)}})}
 BM.V=V;BM.on=1;BM.fl=BM.fx=BM.an=null;BM.pt.clear();BM.lk='';el.classList.add('on');el.className='pn on v-'+V.id;paused=true;P.hold=false;el.querySelector('h2').textContent=V.t();el.querySelector('.bmh').textContent=isTouch()?'Двумя пальцами: увеличить':'Колесо: увеличить · тяните мышью · M: закрыть';
 bmSize();const F=V===MPV.dungeon?bmSeen():V.b;const k=BM.zoom[V.id];if(k){BM.k=BM.kt=Math.max(BM.min,Math.min(V.max,k));BM.x0=P.pos.x;BM.z0=P.pos.z}else{const f=Math.min(BM.w/(F[1]-F[0]),BM.h/(F[3]-F[2]));BM.k=BM.kt=Math.max(BM.min,Math.min(V===MPV.dungeon?11:V.max,Math.max(f,V.lo)));if(f<V.lo){BM.x0=P.pos.x;BM.z0=P.pos.z}else{BM.x0=(F[0]+F[1])/2;BM.z0=(F[2]+F[3])/2}}
 bmClamp();bmLegend(1);bmDraw();sfx('click')}
function bmClose(){if(!BM.on)return;BM.on=0;BM.B=null;BM.el.classList.remove('on');BM.pt.clear();BM.cv.classList.remove('dr');paused=dwOn();tipEl().classList.remove('on');gmapT=0}
const bmHide=()=>{if(BM.on){BM.on=0;BM.B=null;BM.el.classList.remove('on');BM.pt.clear();tipEl().classList.remove('on')}},mSvgMe='<svg viewBox="0 0 24 24"><path d="M12 2.500l7.500 18.500L12 16.800 4.500 21z"/></svg>';
// открытая часть этажа с небольшим запасом
function bmSeen(){const I=views.dungeon.mapInfo(),N=I.N,P0=v=>(v-N/2)*I.CS;let a=N,b=0,c=N,d=0;for(let k=0;k<N*N;k++)if(I.seen[k]&&I.grid[k]===1){const i=k%N,j=k/N|0;a=Math.min(a,i);b=Math.max(b,i);c=Math.min(c,j);d=Math.max(d,j)}return a>b?MPV.dungeon.b:[P0(a-3),P0(b+4),P0(c-3),P0(d+4)]}
const bmB=()=>BM.V===MPV.dungeon?floorPlan(views.dungeon.mapInfo()).b:BM.V.b;
function bmSize(){const c=BM.cv,r=c.parentNode.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);BM.w=Math.max(80,r.width);BM.h=Math.max(80,r.height);BM.q=q;c.width=Math.round(BM.w*q);c.height=Math.round(BM.h*q);c._w=BM.w;const b=bmB();BM.min=Math.min(BM.w/(b[1]-b[0]),BM.h/(b[3]-b[2]));BM.k=Math.max(BM.min,BM.k);BM.kt=Math.max(BM.min,BM.kt);BM.d=1}
addEventListener('resize',()=>{if(BM.on){bmSize();bmClamp()}});
// карта не уезжает за край: если она меньше окна, стоит по середине
function bmClamp(){const b=bmB(),f=(v,a,z,h)=>z-a<=h*2?(a+z)/2:Math.max(a+h,Math.min(z-h,v));BM.x0=f(BM.x0,b[0],b[1],BM.w/2/BM.k);BM.z0=f(BM.z0,b[2],b[3],BM.h/2/BM.k)}
const bmW=(X,Y)=>[BM.x0+(X-BM.w/2)/BM.k,BM.z0+(Y-BM.h/2)/BM.k];
function bmZoom(f,X,Y){BM.kt=Math.max(BM.min,Math.min(BM.V.max,BM.kt*f));BM.zoom[BM.V.id]=BM.kt;const w=bmW(X,Y);BM.an={X,Y,x:w[0],z:w[1]};BM.fl=null;BM.d=1}
// показать место: ближайшее к герою, повторное нажатие ведёт к следующему
function bmFocus(L,me){const s=L.slice().sort((a,b)=>Math.hypot(a.x-P.pos.x,a.z-P.pos.z)-Math.hypot(b.x-P.pos.x,b.z-P.pos.z));let i=0;if(BM.fx&&!me){const j=s.findIndex(m=>Math.hypot(m.x-BM.fx.x,m.z-BM.fx.z)<.5);if(j>=0)i=(j+1)%s.length}const m=s[i];BM.fx={x:m.x,z:m.z,t:performance.now()};BM.fl={x:m.x,z:m.z};BM.an=null;BM.kt=Math.max(BM.kt,Math.min(BM.V.max,BM.V.min0*1.7));BM.zoom[BM.V.id]=BM.kt;BM.d=1}
function bmBind(c){const at=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let g=null,tp=0;
 const start=()=>{const L=[...BM.pt.values()];if(L.length>1){const X=(L[0][0]+L[1][0])/2,Y=(L[0][1]+L[1][1])/2,w=bmW(X,Y);g={d:Math.max(20,Math.hypot(L[0][0]-L[1][0],L[0][1]-L[1][1])),k:BM.k,x:w[0],z:w[1]}}else if(L.length){const w=bmW(L[0][0],L[0][1]);g={d:0,x:w[0],z:w[1]}}else g=null};
 c.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(q){}BM.pt.set(e.pointerId,at(e));if(BM.pt.size===1){BM.mv=0;BM.dn=at(e)}BM.fl=BM.an=null;BM.kt=BM.k;start();c.classList.add('dr');tipEl().classList.remove('on')});
 c.addEventListener('pointermove',e=>{if(!BM.pt.has(e.pointerId)){if(e.pointerType==='mouse')mapTip(c,e.clientX,e.clientY,5);return}const p=at(e);BM.pt.set(e.pointerId,p);if(!g)return;if(BM.dn&&Math.hypot(p[0]-BM.dn[0],p[1]-BM.dn[1])>7)BM.mv=1;const L=[...BM.pt.values()];let X=p[0],Y=p[1];if(L.length>1){BM.mv=1;X=(L[0][0]+L[1][0])/2;Y=(L[0][1]+L[1][1])/2;BM.k=BM.kt=Math.max(BM.min,Math.min(BM.V.max,g.k*Math.hypot(L[0][0]-L[1][0],L[0][1]-L[1][1])/g.d));BM.zoom[BM.V.id]=BM.k}else if(!BM.mv)return;BM.x0=g.x-(X-BM.w/2)/BM.k;BM.z0=g.z-(Y-BM.h/2)/BM.k;bmClamp();BM.d=1});
 const up=e=>{if(!BM.pt.delete(e.pointerId))return;start();if(BM.pt.size)return;c.classList.remove('dr');if(e.type!=='pointerup'||BM.mv)return;const n=performance.now(),p=at(e);if(e.pointerType!=='mouse')mapTip(c,e.clientX,e.clientY,14);if(n-tp<320){tp=0;bmZoom(2,p[0],p[1])}else tp=n};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('mouseleave',()=>tipEl().classList.remove('on'));
 c.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();const p=at(e),d=e.deltaMode===1?e.deltaY*32:e.deltaY;bmZoom(Math.exp(-Math.max(-160,Math.min(160,d))*.0024),p[0],p[1]);tipEl().classList.remove('on')},{passive:false})}
function bmTick(dt){if(BM.V!==mView()||P.dead){bmClose();return}dt=Math.min(.05,dt||.016);const a=1-Math.exp(-dt*14);
 // стрелки и WASD двигают карту
 let mx=0,mz=0;if(keys.KeyA||keys.ArrowLeft)mx--;if(keys.KeyD||keys.ArrowRight)mx++;if(keys.KeyW||keys.ArrowUp)mz--;if(keys.KeyS||keys.ArrowDown)mz++;if(mx||mz){BM.fl=BM.an=null;BM.x0+=mx*dt*520/BM.k;BM.z0+=mz*dt*520/BM.k;bmClamp();BM.d=1}
 if(Math.abs(BM.kt-BM.k)>BM.k*.002){BM.k+=(BM.kt-BM.k)*a;if(BM.an){BM.x0=BM.an.x-(BM.an.X-BM.w/2)/BM.k;BM.z0=BM.an.z-(BM.an.Y-BM.h/2)/BM.k}bmClamp();BM.d=1}else if(BM.k!==BM.kt){BM.k=BM.kt;BM.an=null;bmClamp();BM.d=1}
 if(BM.fl){const dx=BM.fl.x-BM.x0,dz=BM.fl.z-BM.z0,ox=BM.x0,oz=BM.z0;BM.x0+=dx*a;BM.z0+=dz*a;bmClamp();if(Math.hypot(BM.x0-ox,BM.z0-oz)*BM.k<.05&&BM.k===BM.kt)BM.fl=null;BM.d=1}
 BM.t-=dt;if(BM.d||BM.t<=0){BM.t=.09;BM.d=0;bmDraw()}BM.lt-=dt;if(BM.lt<=0)bmLegend()}
function bmLegend(f){BM.lt=.6;const V=BM.V,L=V.legend(BM.L=V.marks()),R=[];let h='';for(const g of L){h+=`<h4>${g.h}</h4>`;if(!g.rows.length)h+=`<p class="sm dim">${g.no}</p>`;for(const r of g.rows){h+=`<button class="bl${r.me?' me':''}${r.no?' no':''}" data-r="${R.length}">${r.ic}<span>${esc(r.t)}</span>${r.n?`<b>${r.n}</b>`:''}</button>`;R.push(r)}}BM.R=R;if(h!==BM.lk||f){BM.lk=h;const e=BM.el.querySelector('.bml'),y=e.scrollTop;e.innerHTML=h;e.scrollTop=f?0:y}BM.el.querySelector('.bms p').textContent=V.sub?V.sub():V===MPV.home?'Вид сверху, как сейчас':'Нажмите на место в списке, и карта покажет его'}
// план лежит на отдельном листе с запасом вокруг экрана. Обычно двигается готовая картинка, а сотни контуров рисуются заново, только когда сменился масштаб или близко край листа
function bmBase(x,V,q,w,h,k){const B=BM.B||(BM.B={c:document.createElement('canvas')}),c=B.c,key=V.id+V.key(),hw=w/2/k,hh=h/2/k,b=V.b,x0=BM.x0,z0=BM.z0,r=k/(B.k||1e-9),
  cov=B.key===key&&B.q===q&&Math.max(b[0],x0-hw)>=B.x-B.hw-.001&&Math.min(b[1],x0+hw)<=B.x+B.hw+.001&&Math.max(b[2],z0-hh)>=B.z-B.hh-.001&&Math.min(b[3],z0+hh)<=B.z+B.hh+.001;
 if(!cov||(BM.k!==BM.kt?r>1.9||r<.6:Math.abs(r-1)>.001)){const y=c.getContext('2d'),K=k*q,W=Math.ceil(w*q*1.3),H=Math.ceil(h*q*1.3);if(c.width!==W||c.height!==H){c.width=W;c.height=H}Object.assign(B,{key,q,k,x:x0,z:z0,hw:W/2/K,hh:H/2/K});
  y.setTransform(1,0,0,1,0,0);y.fillStyle=V.bg;y.fillRect(0,0,W,H);y.imageSmoothingEnabled=true;y.imageSmoothingQuality='high';y.setTransform(K,0,0,K,W/2-x0*K,H/2-z0*K);V.paint(y,k)}
 const s=k/B.k,W=c.width*s,H=c.height*s,X=(w/2+(B.x-x0)*k)*q-W/2,Y=(h/2+(B.z-z0)*k)*q-H/2;x.save();x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=true;if(Math.abs(s-1)<.001)x.drawImage(c,Math.round(X),Math.round(Y));else x.drawImage(c,X,Y,W,H);x.restore()}
function bmDraw(){const V=BM.V,x=BM.x,q=BM.q,w=BM.w,h=BM.h,k=BM.k,X=v=>w/2+(v-BM.x0)*k,Z=v=>h/2+(v-BM.z0)*k,t=performance.now(),pts=BM.cv._pts=[];x.setTransform(q,0,0,q,0,0);x.fillStyle=V.bg;x.fillRect(0,0,w,h);bmBase(x,V,q,w,h,k);if(V.over){x.save();x.translate(X(0),Z(0));x.scale(k,k);V.over(x);x.restore()}
 const s=Math.max(.66,Math.min(1.12,Math.pow(k/V.min0,.45)*(isTouch()?1.04:1))),L=BM.L=V.marks(),O={foe:0,res:1,pet:2,dot:2,lot:3,hm:3,poi:3,pw:4,ch:5,gt:5,st:5,q:6,bo:6,fr:7},A=L.filter(m=>(m.kn||!m.it)&&X(m.x)>-30&&X(m.x)<w+30&&Z(m.z)>-30&&Z(m.z)<h+30).sort((a,b)=>O[a.k]-O[b.k]);
 if(BM.fx){const e=(t-BM.fx.t)/2600;if(e>1)BM.fx.o=1;else{const r=14+((e*3)%1)*26;x.beginPath();x.arc(X(BM.fx.x),Z(BM.fx.z),r,0,7);x.strokeStyle=`rgba(255,215,122,${1-(e*3)%1})`;x.lineWidth=3.5;x.stroke();BM.t=Math.min(BM.t,.03)}}
 const bx=[];for(const m of A){const mx=X(m.x),my=Z(m.z)-(m.k==='q'?11*s:0),r=mDraw(x,m,mx,my,1,s);pts.unshift({x:mx,y:my,r,t:m.t});m._r=r;if(m.k==='poi'||m.k==='hm'||m.k==='lot')bx.push([mx-r,my-r,mx+r,my+r])}
 // имена под значками, только те, что ни на что не наезжают
 x.font=`600 ${Math.round(12.5*Math.min(1.08,s+.06)*2)/2}px Rubik,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const lb=[];for(const m of A.filter(m=>m.n).sort((a,b)=>(b.me?1:0)-(a.me?1:0)||O[b.k]-O[a.k])){const lx=X(m.x),ly=Z(m.z)+m._r+9,hw=x.measureText(m.n).width/2+3,b=[lx-hw,ly-7,lx+hw,ly+7];if(lb.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]&&(m.k==='poi'||m.k==='hm'||m.k==='lot'||m.n===c[4]))||bx.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]+3<c[3]&&b[3]-3>c[1]))continue;b[4]=m.n;lb.push(b);x.strokeStyle='#120d08e6';x.lineWidth=3.4;x.strokeText(m.n,lx,ly);x.fillStyle=m.me?'#ffd77a':'#f7ecd2';x.fillText(m.n,lx,ly)}
 if(FSA&&FSL[S.fs]){const a=X(FSA[0]),b=Z(FSA[1])-22,u=10+Math.sin(t/220)*1.6;mStar(x,a,b,u);pts.unshift({x:a,y:b,r:11,t:'Первые шаги: '+FSL[S.fs].t.toLowerCase()})}
 {const a=X(P.pos.x),b=Z(P.pos.z),e=(t/1500)%1;x.beginPath();x.arc(a,b,9+e*13,0,7);x.strokeStyle=`rgba(255,243,207,${(1-e)*.75})`;x.lineWidth=2;x.stroke();mArrow(x,a,b,1.45);pts.unshift({x:a,y:b,r:8,t:'Вы здесь'})}
 x.textAlign='start';x.textBaseline='alphabetic'}
