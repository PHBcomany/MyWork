 // ---- дела у украшений: посидеть, собрать яблоки, бросить монету, сменить огонь или позу ----
 function decInter(){for(const t of DIT){const a=t.D.a;if(!a)continue;const o={p:new V3(t.x,0,t.z),r:decR(t.D),dq:t.q,dec:t,act(){DAC[a](t)}};Object.defineProperty(o,'label',{get(){return DLB[a](t)}});inter.push(o)}}
 const dClk=()=>{const d=new Date();return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`},dSun=()=>{const h=(Date.now()/1000%1200/1200*24+6)%24;return[h,`${Math.floor(h)}:${String(Math.floor(h%1*6)*10).padStart(2,'0')}`]},
  SPOSE=['стоит на страже','поднимает оружие','ведёт за собой','празднует победу'];
 const DLB={sit:t=>t.k==='swing'?'Качели: покачаться':`${t.D.n}: посидеть`,lie:()=>'Гамак: прилечь',appl:t=>{const u=unRipe(t.q);return u>0?`Яблоня: новые яблоки через ${u>=5400?Math.round(u/3600)+' ч':Math.ceil(u/60)+' мин'}`:`Яблоня: собрать яблоки (${APN})`},
  fount:()=>DB.acc.fc===dayKey()?'Фонтан: желание загадано, новое завтра':'Фонтан: загадать желание (10 золота)',braz:()=>'Жаровня: сменить цвет огня',stat:()=>'Памятник: сменить позу',sund:()=>{const[h,s]=dSun();return`Солнечные часы: ${s}, ${h>=5&&h<11?'утро':h>=11&&h<17?'день':h>=17&&h<22?'вечер':'ночь'}`},
  clock:()=>`Часы: ${dClk()}`,elka:()=>DB.acc.el===dayKey()?'Ёлка: подарок открыт, новый завтра':'Ёлка: открыть подарок',aqua:()=>'Аквариум: покормить рыбок',trophy:t=>`Трофей: ${t.D.n}`};
 const DAC={sit:t=>decSit(t),lie:t=>decSit(t),
  appl(t){if(unRipe(t.q)>0){toast('Яблоки ещё зелёные');return}t.q[4]=Math.floor(Date.now()/1000);S.store.apple=(S.store.apple||0)+APN;P.h.userData.cs=.32;sfx('sow');for(let i=0;i<4;i++)burst(sc,new V3(t.x+rnd(-.9,.9),rnd(1.6,2.4),t.z+rnd(-.7,.9)),i%2?0xd83a38:0x62a94c,6,1.2,1.6,.09,.8,5);decBody(t,PRM);toast(`Яблоки ×${APN} · травничество +${addXP('herb',10)}`);renderStore();save()},
  fount(t){if(DB.acc.fc===dayKey()){sfx('water');toast('Сегодня желание уже загадано. Приходите завтра');return}if(gold()<10){toast('Для желания нужно 10 золота');return}S.store.gold-=10;DB.acc.fc=dayKey();renderStore();P.h.userData.cs=.32;sfx('coin');save();dThrow(P.pos.clone().setY(1.5),new V3(t.x,t.y+.45,t.z),0xffd04a,()=>{sfx('water');for(let i=0;i<3;i++)burst(sc,new V3(t.x+rnd(-.4,.4),.6,t.z+rnd(-.4,.4)),i?0xbfeaff:0xffe08a,10,1.4,3,.08,.8,6);addSeals(1,'фонтан исполнил желание');renderStore()})},
  braz(t){t.q[4]=((t.q[4]||0)+1)%4;decBody(t,PRM);yardLight();const c=BRZ[t.q[4]];sfx('cast');burst(sc,new V3(t.x,1.3,t.z),c[1],16,1.4,2.6,.1,.7,-.6);toast(`Пламя теперь ${c[2]}`);save()},
  stat(t){t.q[4]=((t.q[4]||0)+1)%4;decBody(t,PRM);sfx('stone');for(let i=0;i<3;i++)burst(sc,new V3(t.x+rnd(-.4,.4),rnd(1.3,2.6),t.z+rnd(-.3,.3)),0xb8b0a2,7,1.2,1.2,.1,.6,4);toast(`Памятник ${SPOSE[t.q[4]]}`);save()},
  sund(){const[h]=dSun(),n=h>=6.5&&h<18.5,m=((n?18.5:h<6.5?6.5:30.5)-h)/24*20;sfx('click');toast(`${n?'До темноты':'До рассвета'} примерно ${Math.max(1,Math.round(m))} мин`)},
  clock(){sfx('chime');toast(`Сейчас ${dClk()}`)},
  elka(t){if(DB.acc.el===dayKey()){toast('Новый подарок появится завтра');return}DB.acc.el=dayKey();const g=pick([['gold',40],['meat',3],['berry',4],['seed_pumpkin',2],['apple',4],['potion',2],['ess',2]]);S.store[g[0]]=(S.store[g[0]]||0)+g[1];P.h.userData.cs=.32;sfx('seal');for(let i=0;i<5;i++)burst(sc,new V3(t.x+rnd(-.8,.8),rnd(.4,2.8),t.z+rnd(.2,1)),pick([0xff5a5a,0xffd25a,0x5ac8ff,0x7aff9a]),8,1.6,2.6,.09,.9,3);toast(`Подарок под ёлкой: ${rname(g[0]).toLowerCase()} ×${g[1]}`);renderStore();save()},
  aqua(t){t.fd=5;sfx('water');P.h.userData.cs=.32;for(let i=0;i<6;i++)burst(sc,new V3(t.x+rnd(-.5,.5),t.y+1.72,t.z+rnd(-.1,.1)),0xe8b04a,1,.2,.1,.05,.8,1.6);toast('Рыбки плывут к корму')},
  trophy(t){t.gl=1;sfx('growl');shake=Math.max(shake,.1);burst(sc,new V3(t.x,2,t.z),BOSSES[t.D.bi].core,18,1.8,2.4,.1,.8,-.4);toast(`${t.D.n} побеждён!`)}};
 // брошенная вещь летит по дуге
 const DFL2=[],dThrow=(a,b,c,fn)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.04),new THREE.MeshBasicMaterial({color:c}));m.userData.dyn=1;m.position.copy(a);sc.add(m);DFL2.push({m,a,b,t:0,fn})};
 // ---- посидеть: герой запрыгивает на место, любое движение поднимает его ----
 function decSit(t){if(P.seat||P.step||P.dead||HOPA||P.y>.02||DM)return;const D=t.D,a=rot4(t.r,D.st[0],D.st[2]),u=P.h.userData;P.hold=false;P.gather=null;P.dodge=0;P.pre=0;u.tq=null;u.sw=u.cs=0;try{sheathe(u,true)}catch(e){}u.lf=99;const vis=[u.W,...(u.OH||[]),u.quiv].filter(m=>m&&m.visible);vis.forEach(m=>m.visible=false);
  P.seat={t,x0:P.pos.x,z0:P.pos.z,x:t.x+a[0],z:t.z+a[1],y:t.y+D.st[1],f:t.r*PI/2,q:0,lie:D.a==='lie',vis};sfx('jump')}
 const SEATI={label:'Встать',act(){seatOut()}};
 function seatOut(){const s=P.seat;if(!s||s.out)return;s.out=true;const a=rot4(s.t.r,s.t.D.st[0],s.t.D.d+.5),x=s.t.x+a[0],z=s.t.z+a[1];if(!blocked(x,z)){s.x0=x;s.z0=z}sfx('jump')}
 function seatEnd(){const s=P.seat;if(!s)return;P.seat=null;P.pos.x=s.x0;P.pos.z=s.z0;P.y=0;P.vy=0;const h=P.h;if(h){const u=h.userData;u.sit=0;s.vis.forEach(m=>m.visible=true);h.rotation.x=0}if(blocked(P.pos.x,P.pos.z))decHop()}
 function seatTick(dt){const s=P.seat,u=P.h.userData;P.vel.set(0,0,0);P.vy=0;P.mv=0;P.inv-=dt;P.dcd=Math.max(0,P.dcd-dt);if(!DB.acc.dec.includes(s.t.q)){seatEnd();return 0}if(P.pre>0||!paused&&!s.out&&s.q>.6&&inputDir()){P.pre=0;seatOut()}
  s.q=Math.max(0,Math.min(1,s.q+dt*(s.out?-3:2.5)));const e=ease(s.q);P.pos.x=lerp(s.x0,s.x,e);P.pos.z=lerp(s.z0,s.z,e);P.y=Math.sin(s.q*PI)*.42;P.face=lerpA(P.face,s.f,Math.min(1,dt*12));u.sit=ease(Math.max(0,Math.min(1,(s.q-.3)/.7)));u.lie=s.lie;u.lf=99;if(s.out&&s.q<=0)seatEnd();return 0}
 // после обычной позы: тело на высоте сиденья, на качелях герой летит вместе с ними, в гамаке лежит
 function decSeatPose(){const s=P.seat;if(!s)return;const h=P.h,e=ease(s.q),u=h.userData,hp=(u.lL?u.lL.position.y:.9),t=s.t,g=P.gh||0;
  if(s.lie){h.position.y=lerp(g,s.y+.16,e)+P.y;h.rotation.y=lerpA(P.face,s.f+PI/2,e);h.rotation.x=-PI/2*e*.95;const q=.92*e;h.position.x+=Math.cos(s.f)*q;h.position.z-=Math.sin(s.f)*q;h.position.y+=Math.sin(DTT*1.2)*.012*e;return}
  h.position.y=lerp(g,s.y+.1-hp,e)+P.y;
  if(t.sw){const a=t.sw.rotation.x*e,py=t.y+37/16-h.position.y,c=Math.cos(a),n=Math.sin(a),dz=-py*n;h.position.y+=py-py*c;h.position.x+=Math.sin(s.f)*dz;h.position.z+=Math.cos(s.f)*dz;h.rotation.x=a}}
 // ---- жизнь: качели, огонь, рыбки, маятник. Одинаково во дворе и в окне каталога ----
 function decAnim(t,dt){const T=t.tm==null?DTT:t.tm+=dt;
  if(t.sw){const on=t.on||P.seat&&P.seat.t===t&&P.seat.q>.8&&!P.seat.out;t.am=lerp(t.am||.03,on?.34:.03,Math.min(1,dt*(on?.7:.9)));t.sw.rotation.x=Math.sin(T*1.9+(t.ph||0))*t.am}
  if(t.fl)t.fl.forEach((f,i)=>{const s=f.userData.s,w=T*(9+i*2.3)+(t.ph||0)+i*2;f.scale.set(s*(1+Math.sin(w)*.07),s*(1+Math.sin(w*1.31)*.16),s*(1+Math.cos(w)*.07));f.rotation.y=Math.sin(T*(1.7+i)+i)*.5});
  if(t.k==='pond'&&t.fs)t.fs.forEach((f,i)=>{const s=i%2?-1:1,w=T*(.34+i*.07)*s+i*2.1,rx=1.02-i*.16,rz=.62-i*.12;f.position.set(Math.cos(w)*rx,.128,Math.sin(w)*rz);f.rotation.y=Math.atan2(-Math.cos(w)*rz*s,-Math.sin(w)*rx*s)+Math.sin(T*7+i)*.12});
  if(t.k==='aqua'&&t.fs){t.fd=Math.max(0,(t.fd||0)-dt);t.fs.forEach((f,i)=>{const w=T*(.55+i*.16)+i*2.4,dr=Math.cos(w)>0?0:PI;f.position.set(Math.sin(w)*(.56-i*.05),lerp(1.02+i*.17+Math.sin(T*.9+i*2)*.05,1.5-i*.06,Math.min(1,t.fd)),-.06+i*.08);f.rotation.y+=(dr-f.rotation.y)*Math.min(1,dt*7)})}
  if(t.pd){t.pd.rotation.z=Math.sin(T*PI)*.17;if(!(t.hr>0)){t.hr=1;const n=new Date(),m=n.getMinutes()+n.getSeconds()/60;t.mh.rotation.z=-m/30*PI;t.hh.rotation.z=-(n.getHours()%12+m/60)/6*PI}t.hr-=dt}
  if(t.k==='flag')t.main.rotation.y=Math.sin(T*1.1+(t.ph||0))*.07;
  if(t.gl>0){t.gl=Math.max(0,t.gl-dt*1.4);t.main.scale.setScalar(1+Math.sin(t.gl*PI)*.07)}}
 // раз в кадр: падение на место, капли, искры, лепестки и звуки. Далёкое стоит
 let dSec=0,dWat=0,dCrk=0,dTik=0;
 function decTick(dt){DTT+=dt;for(let i=DFL2.length-1;i>=0;i--){const f=DFL2[i];f.t+=dt*2.1;const q=Math.min(1,f.t);f.m.position.lerpVectors(f.a,f.b,q);f.m.position.y+=Math.sin(q*PI)*1.3;f.m.rotation.x+=dt*18;if(q>=1){sc.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();DFL2.splice(i,1);f.fn()}}
  if(GT){const u=GT.userData;u.spin.rotation.z+=dt*1.4;u.spin2.rotation.z+=dt*2;if(P.pos.z>4&&Math.random()<dt*7){const a=rnd(0,PI*2);burst(sc,new V3(Math.cos(a)*1.5,.6,17.5+Math.sin(a)),0xc49aff,1,.1,1.7,.07,1.1,-.8)}}
  dSec-=dt;const sec=dSec<=0;if(sec)dSec=1;let wat=99,fir=99,tik=99;const inn=sc.userData.inn,Q=GFXT==='low'?.5:1,ch=n=>Math.random()<dt*n*Q;
  for(const t of DIT){const g=t.g;
   if(t.t<1){t.t=Math.min(1,t.t+dt*3);const q=t.t,a=q<.5?1-(q/.5)**2:0,b=q<.5?0:Math.sin((q-.5)*2*PI)*(1-q)*.5;g.position.y=t.y+a*1.6;g.scale.set(1+b*.4,1-b*.7,1+b*.4);if(q>=.5&&!t.hit){t.hit=1;sfx('place');shake=Math.max(shake,.09);for(let i=0;i<6;i++)burst(sc,new V3(rnd(t.F[0],t.F[1]),t.y+.1,rnd(t.F[2],t.F[3])),t.D.in?0xb89a78:0xa89878,3,1.4,1.2,.13,.5,3)}if(q>=1){g.position.y=t.y;g.scale.set(1,1,1)}}
   if(t.D.in?!inn:false)continue;const dx=t.x-P.pos.x,dz=t.z-P.pos.z;if(Math.abs(dx)>18||dz>9||dz<-17)continue;const d=Math.hypot(dx,dz),k=t.k,far=inn&&!t.D.in;decAnim(t,dt);
   if(t.fl){if(d<fir&&!far)fir=d;if(ch(2.6))burst(sc,new V3(t.x+rnd(-.2,.2),1.5,t.z+rnd(-.2,.2)),BRZ[(t.q[4]||0)%4][1],1,.25,1.7,.05,1,-.7)}
   else if(k==='pond'){if(ch(.35))burst(sc,new V3(t.x+rnd(-1,1),.18,t.z+rnd(-.6,.6)),0xcff2ff,3,.7,1.2,.05,.4,5);if(d<wat&&!far)wat=d+3}
   else if(k==='fount'){if(d<wat&&!far)wat=d;for(let i=0;i<6;i++)if(ch(5)){const a=i*1.047+.4-t.r*PI/2,q=Math.random();if(q<.6)burst(sc,new V3(t.x+Math.cos(a)*1.03,.52,t.z+Math.sin(a)*1.03),pick([0xe6faff,0xa4e2fa]),2,.7,1.5,.05,.38,7);else{const r=.62+q*.36;burst(sc,new V3(t.x+Math.cos(a)*r,1.75-(q-.6)*1.6,t.z+Math.sin(a)*r),0xd6f4ff,1,.2,.2,.05,.4,7)}}}
   else if(k==='aqua'){if(ch(1.4))burst(sc,new V3(t.x+rnd(-.5,.5),t.y+1,t.z+.05),0xd8f4ff,1,.05,.7,.04,.7,-.5)}
   else if(k==='clock'){if(d<tik)tik=d}
   else if(k==='cher'){if(ch(1.5))burst(sc,new V3(t.x+rnd(-1.3,1.3),rnd(1.7,2.8),t.z+rnd(-1,1.1)),pick([0xffc6dc,0xf7a6c6,0xffe4ee]),1,.45,.1,.07,2.1,.55)}
   else if(k==='elka'){if(ch(3)){const y=rnd(.7,3),r=(3.5-y)*.34,a=rnd(0,6.28);burst(sc,new V3(t.x+Math.cos(a)*r,y,t.z+Math.sin(a)*r),pick([0xff7a7a,0xffe08a,0x7ad8ff,0xb0ffb8]),1,.1,.15,.06,.7,0)}}
   else if(k==='appl'){if(sec&&!t.rp&&unRipe(t.q)<=0){decBody(t,PRM);burst(sc,new V3(t.x,2.2,t.z),0xf06a50,14,1.4,1.4,.09,.8,3)}}}
  if(!paused){dWat-=dt;if(wat<11&&dWat<=0){dWat=.55;sfx('water',{v:Math.max(.1,1-wat/11)})}dCrk-=dt;if(fir<9&&dCrk<=0){dCrk=rnd(.12,.6);sfx('crack')}dTik-=dt;if(tik<7&&dTik<=0){dTik=1;sfx('tick',{v:1-tik/8})}}}
 // строка под именем: звание двора, уют и прибавка опыта
 const homeSub=()=>{const v=cozy(),L=CZL[czLv(v)];$('#hsub').textContent=`${C.n} · ${v?`${L[1].toLowerCase()}, уют ${v}${L[2]?`, опыт +${L[2]}%`:''}`:(n=>n<1?'двор ждёт хозяина':n<4?'двор понемногу оживает':n<8?'хозяйство растёт':n<12?'крепкое хозяйство':'настоящая усадьба')(HOMEK.filter(own).length)}`};
