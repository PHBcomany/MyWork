// ===== Герой v44: суставы прежние, у каждого места своя деталь. Кто одет одинаково, пользуется одной и той же формой =====
const HV='b',H3=HZP[HV],H3E=new THREE.BufferGeometry();H3E.setAttribute('position',new THREE.BufferAttribute(new Float32Array(0),3));H3E.userData.keep=1;
const H3G=new Map();
function h3Geo(k,f){let e=H3G.get(k);if(!e){const v=VB();f(v);let g=null;if(v.m.size){g=vgeo(hEdge(v,k[0]==='c'?.08:.13),HZ,.035);g.userData.keep=1}H3G.set(k,e={g,n:0,k})}e.n++;return e}
// вещи примеряют туда и обратно, поэтому последние 60 форм ждут в запасе, остальные уходят из памяти видеокарты
function h3Rel(e){if(!e||e.n<=0||--e.n>0)return;H3G.delete(e.k);H3G.set(e.k,e);let z=0;for(const q of H3G.values())if(q.n<=0)z++;if(z>60)for(const q of H3G.values())if(q.n<=0){H3G.delete(q.k);if(q.g)q.g.dispose();break}}
function h3Set(u,sl,k,f){const m=u.v3[sl];if(!m||m.hk===k)return;const e=k?h3Geo(k,f):null;h3Rel(m.he);m.he=e;m.hk=k;m.geometry=e&&e.g||H3E;m.visible=!!(e&&e.g)}
const h3Drop=h=>{const u=h&&h.userData;if(u&&u.v3)for(const k in u.v3){const m=u.v3[k];h3Rel(m.he);m.he=null;m.hk=null}};
// облик вещи: кайма золотая у лат, бронзовая у кожи, светлая у ткани. Цвет редкости остаётся камням
const H3L={},H3TR={plate:0xd2a146,leather:0xb0864e,cloth:0xe0c684,cape:0xd2a146};
function h3Look(k){if(typeof k!=='string')return k||null;let L=H3L[k];if(!L){L=H3L[k]=lookParse(k);L.k=k;const g=H3TR[L.a]||H3TR.plate;L.tr=L.D?g:hMix(sd(g,.8),0x8a8078,.35)}return L}
// внешность: чего герой не выбирал, то берётся у класса
const HBRW={warrior:1,rogue:1,paladin:0,priest:-1,bard:-1},HSKN={warrior:1,paladin:0,mage:0,priest:0,hunter:1,bard:1,rogue:0,druid:2},
 HSHR={warrior:[0xa8483a,0x54443a,0x4a3222],paladin:[0xe8dcc0,0x5a6070,0x5a4632],mage:[0x4a62b8,0x343a5e,0x4a3a5a],priest:[0xf0e6cc,0x8a7450,0x6a5238],hunter:[0x6a8a48,0x5c4630,0x4e3420],bard:[0xb8508c,0x4a3450,0x5a2f3a],rogue:[0x5a5270,0x37323f,0x2e2734],druid:[0x8a9a52,0x5a4a34,0x4a3a28]};
const h3App=(c,a)=>{a=a||{};const D=HAIR[c.id]||HAIR.warrior,Q=HSHR[c.id]||HSHR.warrior;return{h:a.h||D[1],hc:a.hc!=null?a.hc:D[0],ec:a.ec!=null?a.ec:EYEC[c.id]||0x5a8ad0,b:a.b!=null?a.b:D[2],sk:(APSK[a.sk!=null?a.sk:HSKN[c.id]|0]||APSK[0])[0],brow:HBRW[c.id]|0,cs:Q[0],cp:Q[1],cb:Q[2]}};
function hero3(c,ap,mt){const P=H3,g=new THREE.Group(),root=new THREE.Group(),up=new THREE.Group(),mat=mt||VM({roughness:.78}),M={},u={up,upY:P.hip*HZ,s:HZ,v3:M,ap};
 g.add(root);up.position.y=u.upY;root.add(up);
 const put=(par,x,y,z,sl)=>{const q=grp(x*HZ,y*HZ,z*HZ);if(sl){const m=M[sl]=new THREE.Mesh(H3E,mat);m.castShadow=m.receiveShadow=true;m.visible=false;m.userData.keep=1;q.add(m)}par.add(q);return q};
 for(const sg of[-1,1]){const S=sg<0?'R':'L',T=u['l'+S]=put(root,3.35*sg,P.hip,0,'l'+S),N=u['k'+S]=put(T,0,-P.th,0,'k'+S),U=u['a'+S]=put(up,P.ax*sg,P.sh,0,'a'+S),F=u['e'+S]=put(U,0,-P.ua,0,'e'+S);u['h'+S]=put(F,0,-7.6,0)}
 u.bd=put(up,0,0,0,'bd');u.hd=put(up,0,P.sh+2,.4,'hd');u.hd.scale.setScalar(P.hs);u.skF=put(up,0,0,0,'skF');u.skB=put(up,0,0,0,'skB');
 if(HV==='b'){M.kL.scale.y=M.kR.scale.y=(P.hip-P.th)/10;M.bd.scale.y=12.6/12}
 // каждая деталь на волосок толще или тоньше соседней: стенки не совпадают и не мерцают на локтях, коленях и поясе
 for(const S of['L','R'])for(const[k,q]of[['a',1.011],['l',.992],['k',S==='R'?.973:.978],['e',.984]])M[k+S].scale.x=M[k+S].scale.z=q;M.kR.scale.y*=.996;M.skF.scale.x=M.skF.scale.z=1.017;M.skB.scale.x=M.skB.scale.z=1.008;M.skB.scale.y=1.004;
 // плащ: четыре полосы, каждая висит на предыдущей
 const n=P.hip+P.sh-7,seg=Math.ceil((n+1)/4);let par=u.capeG=put(up,0,P.sh+1,-4.6);u.slg=new THREE.Group();par.add(u.slg);u.capeS=[];u.capeN=[n,seg];for(let i=0;i<4;i++){par=put(par,0,i?-seg:0,0,'c'+i);u.capeS.push(par)}
 Object.assign(u,{cape:u.capeS[0],ca:[0,0,0,0],cv:[0,0,0,0],t:0,run:0,sw:0,cs:0,hi:0,fl:0,air:0,land:0,mats:[mat],cls:c.id,naked:true,root,rb:0});g.userData=u;return g}
// под шлемом видна чёлка, под капюшоном и шляпой ещё и длинные волосы сзади
function hUnder(v,o,L){const w=VB(),A=HZA[L.a],cut=A.cuts&&A.cuts[L.c]||A.cut;hHair(w,o);for(const[x,y,z,c]of w.m.values()){if(cut<0){if(z<4||y>12)continue}else if(cut){if(y>cut||L.a==='scarf'&&z<-1)continue}else if(L.a==='cloth'){if(y>13)continue}else if(L.a==='plate'){if(!(z>=5&&y<=10&&y>=6)&&!(y<0&&z<-3))continue}else if(z<3||y>13||Math.abs(x+.5)>6.9-Math.max(0,y-8)*.75)continue;v.s(x,y,z,c)}}
function hLegB(v,o){const w=VB();hLegS(w,o);for(const[x,y,z,c]of w.m.values())if(y<=-3)v.s(x,y,z,c)}
// E: что надето, по местам. Собираются только те детали, у которых сменился ключ
function h3Wear(u,E){const ap=u.ap,P=H3,L={},A={},K=s=>L[s]?L[s].k:'';for(const s of ARMSL){L[s]=E[s]?h3Look(E[s]):null;A[s]=L[s]&&s!=='back'?HZA[L[s].a]||null:null}
 const ho={K:TSK(ap.sk),H:TN(ap.hc),ic:ap.ec,sty:ap.h,brow:ap.brow||0,P,cs:ap.cs,cp:ap.cp,cb:ap.cb},CH=A.chest,HD=A.head,HA=A.hands,LG=A.legs,FT=A.feet;
 for(const sg of[-1,1]){const S=sg<0?'R':'L',mr=f=>v=>{f(v);hMir(v,sg)};
  h3Set(u,'l'+S,`l${sg}|${LG?K('legs'):ap.cp}`,mr(v=>LG?LG.leg(v,L.legs,ho,sg):hLegU(v,ho)));
  h3Set(u,'k'+S,`k${sg}|${LG?K('legs'):ap.cp}|${FT?K('feet'):ap.cb}`,mr(v=>{if(LG)LG.shin(v,L.legs,ho,sg);else hLegS(v,ho);if(FT)FT.boot(v,L.feet,ho,sg);else if(LG)hLegB(v,ho)}));
  h3Set(u,'a'+S,`a${sg}|${CH?K('chest'):ap.cs}|${ap.sk}`,mr(v=>{if(CH&&CH.arm)CH.arm(v,L.chest,ho,sg);else hArmU(v,ho)}));
  h3Set(u,'e'+S,`e${sg}|${CH&&CH.sleeve?K('chest'):''}|${K('hands')}|${ap.sk}`,mr(v=>{hArmF(v,ho);if(CH&&CH.sleeve)CH.sleeve(v,L.chest,ho,sg);if(HA)HA.hand(v,L.hands,ho,sg)}))}
 h3Set(u,'bd',`b|${K('chest')}|${ap.cs}|${ap.cp}|${ap.sk}`,v=>{hBody(v,ho);if(CH)CH.chest(v,L.chest,ho)});
 h3Set(u,'hd',`h|${K('head')}|${ap.sk}|${ap.hc}|${ap.ec}|${ap.h}|${ap.b?1:0}|${ap.brow}`,v=>{hFace(v,ho);if(HD)hUnder(v,ho,L.head);else hHair(v,ho);if(ap.b)hBeard(v,ho);if(HD)HD.head(v,L.head,ho)});
 for(const f of[1,-1])h3Set(u,f>0?'skF':'skB',CH&&CH.skirt?`s${f}|${K('chest')}`:null,v=>CH.skirt(v,L.chest,ho,f));
 const[n,seg]=u.capeN;let w=null;for(let i=0;i<4;i++)h3Set(u,'c'+i,L.back?`c${i}|${K('back')}`:null,v=>{if(!w){w=VB();hCape(w,L.back,n)}for(const[x,y,z,c]of w.m.values())if(Math.max(0,Math.min(3,Math.floor(-y/seg)))===i)v.s(x,y+i*seg,z,c)});
 u.capeG.position.z=(CH?-6.2:-4.6)*HZ;u.cz=(L.back?CH?-9.3:-7.7:CH?-6.9:-5.4);u.wear=L;if(u.quiv)hSlg(u,u.quiv,HQUI);if(u.sheath&&u.hold){sheathe(u,false);sheathe(u,true)}}
function hero(c,vox){if(vox&&vox.v&&vox.v.length)try{return heroFromVox(c,vox)}catch(e){console.warn(e)}
 const g=hero3(c,h3App(c,HAPP||(S&&S.app))),u=g.userData;h3Wear(u,{});weapon(c,u);return g}
function dressHero(h,bare,noHd){if(!h||(!S&&!bare)||!window.THREE)return;const u=h.userData;if(!u||!u.bd)return;const we=bare?null:S.eq&&S.eq.weapon,of=bare?null:S.eq&&S.eq.off,wk=we?we.k|0:0,wr=we?we.r|0:0,or=of?of.r|0:0;
 if(u.cls&&((u.wk|0)!==wk||(u.wr|0)!==wr||(u.or|0)!==or))rebuildWeapon(u,wk,wr,or);
 if(u.v3){const E={};if(bare)Object.assign(E,typeof bare==='object'?bare:{});else for(const s of ARMSL){const k=noHd&&s==='head'?null:slotLook(s);if(k)E[s]=k}h3Wear(u,E)}
 u.noOH=!bare&&['warrior','paladin','rogue'].includes(u.cls)&&!of;(u.OH||[]).forEach(m=>m.visible=!u.noOH)}
// оружие вне боя: за спиной поверх плаща или на поясе, в бою в руках. x, y, z в кубиках от пояса
const SHTH={
 warrior:[[[-4.6,12.5,-1.6,0,0,PI-.62],[-4.6,12.5,-1.6,0,0,PI-.62],[2.6,-3,-1.6,0,0,.5]],[0,6.5,-3.2,0,PI,0]],
 paladin:[[[2.4,-1.5,-2.6,0,0,.5],[2.4,-1,-2.6,0,0,.5],[-4.6,13,-1.6,0,0,PI-.6]],[0,6,-4.2,0,PI,0]],
 rogue:[[[-6.4,1.5,0,PI+.35,0,.2],[-6.4,1.5,0,PI+.35,0,.2],[-6.4,1.5,0,PI+.35,0,.2]],[6.4,1.5,0,PI+.35,0,-.2]],
 hunter:[null,[1.5,6,-3.6,0,PI/2,.5]],
 mage:[[[2.4,-1,-2,0,0,.42],[-6.6,0,0,PI+.25,0,.16],[2.4,-1,-2,0,0,.42]]],
 priest:[[[2.4,-1,-2,0,0,.42],[-6.6,0,0,PI+.25,0,.16],[2.4,-1,-2,0,0,.42]]],
 druid:[[[2.4,-1,-2,0,0,.42],[-6.6,0,0,PI+.25,0,.16],[2.4,-3,-3,0,0,.42]]]};
// ремень за спиной: вещи висят поверх плаща и отходят от спины вместе с ним
const HQUI=[-2.4,7,-1.2,0,0,.5],hSlg=(u,m,q)=>{u.slg.add(m);m.position.set(q[0]*HZ,(q[1]-H3.sh-1)*HZ,(u.cz+q[2])*HZ-u.capeG.position.z);m.rotation.set(q[3],q[4],q[5])};
function sheathe(u,on){if(!u.W||!u.bd||u.sheath===on)return;if(!u.hold)u.hold=[u.W,...(u.OH||[])].map(m=>[m,m.parent,m.position.clone(),m.rotation.clone()]);u.sheath=on;
 if(!on){for(const[m,p,pos,rot]of u.hold){p.add(m);m.position.copy(pos);m.rotation.copy(rot);m.visible=!(u.noOH&&(u.OH||[]).includes(m))}return}
 const Q=SHTH[u.cls],belt=u.cls==='rogue',put=(m,q)=>{if(!m||!q)return;if(u.slg&&Math.abs(q[0])<=6)return hSlg(u,m,q);u.bd.add(m);const s=u.v3?HZ:.05;m.position.set(q[0]*s,q[1]*s,((Math.abs(q[0])>6?0:u.v3?u.cz:-5)+q[2])*s);m.rotation.set(q[3],q[4],q[5])};
 if(Q){put(u.W,Q[0]&&Q[0][u.wk|0]);put((u.OH||[])[0],Q[1]);if(u.cls==='hunter')u.W.visible=false}
 if(u.noOH)(u.OH||[]).forEach(m=>m.visible=false)}
