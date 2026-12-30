 // ---- бой с друзьями ----
 // Каждый ведёт своего героя, ботов ведёт первый из списка. Удар считает тот, кто бьёт, а принимает тот, кто ведёт цель:
 // он проверяет уклон и защиту и говорит остальным, сколько здоровья осталось. f.far: бойца ведёт другой игрок
 const ANCK=['stun','root','sleep','slow','vuln'],ANBK=['atk','def','spd'],ANST=['wait','in','go','end','res'],r1=v=>Math.round(v*10)/10;let anSeq=0;
 function anPeer(tm,p){const c=p.C||CL[0],f=anBase({i:0,tm,ci:p.ci||0,C:c,peer:p.peer,p,far:1,lv:p.lv||1,nm:p.nm,ap:p.ap||'',sk:.7,inv:0,bf:{},lk:0,nt:{x:0,z:0,y:0,f:0,m:0}}),t=anCh(c.id);f.A=p;p.vel=new V3();p.y=p.yy=p.ln=p.vy=p.gh=0;p.dodge=0;f.pos=p.pos;f.m=anMods(c);f.cr=.12;f.ka=t[1];f.max=Math.round(ANHP*t[0]);f.hp=f.max;f.mel=c.ba==='melee';f.mm=100;return f}
 // тело друга собирает сеть, арене остаётся своё имя над головой
 function anBody(f){const h=MP.model(f.p);if(h.parent!==lvl)lvl.add(h);h.visible=true;h.rotation.order='YXZ';if(f.lb){if(f.lb.parent)f.lb.parent.remove(f.lb);h.add(f.lb)}else anLabel(f);return h}
 function anNetStart(net){const A=AN,o=net.L.map(q=>q[0]);A.net={id:net.id,ord:[net.host,...o.filter(q=>q!==net.host).sort()],sv:{},sn:0,last:0,m:null};A.own=false;for(const f of A.F)if(f.bot)f.far=1;
  A.st='wait';A.t=0;anClean();for(const f of A.F)anPlace(f);foes=A.F.filter(f=>f.tm!==A.ME.tm);P.inv=0;lastReady=[];ANH.door=1;for(const f of A.F){f.pos.x+=(f.tm?1:-1)*5.6;f.pos.z*=.3}anHudAll();anMsg('Ждём друзей','rd',20)}
 // друг вышел или пропал: его место занимает бот с той же внешностью
 function anLeft(f){const A=AN,p=f.p,q=p.pos,nm=f.nm;if(f.lb){if(f.lb.parent)f.lb.parent.remove(f.lb);f.lb.material.map.dispose();f.lb.material.dispose();f.lb=null}if(p.h&&p.h.parent===lvl)lvl.remove(p.h);if(p.lb)p.lb.visible=true;
  f.A={C:f.C,ci:f.ci,h:null,pos:new V3(q.x,0,q.z),vel:new V3(),face:p.face||0,y:0,vy:0,gh:0,dodge:0,ln:0,nm};f.pos=f.A.pos;f.p=f.peer=null;f.bot=1;f.far=A.own?0:1;f.sk=A.o.sk||.5;f.mm=80+f.C.st[2]*6;f.mp=f.mm;f.ac=[1,2,2,3,2];f.acd=.4;f.gc=.4;f.w={x:0,z:0};f.th=f.tt=0;f.dg=1;f.cmb=0;f.sd=1;f.sdT=1;f.bf={};f.tg=null;anModel(f);if(f.dead)f.A.h.visible=false;lvl.add(f.A.h);if(A.n<=5)anLabel(f);if(A.st!=='res')toast(`${nm}: связь прервана, дальше сражается бот`)}
 // герой сам выходит из боя: дальше за него сражается бот
 function anOut(t){const A=AN;if(!A||!A.net)return;A.net=null;A.st='res';closeModal();ARB.leave(1);goL1('city','tp');if(t)toast(t,5200)}
 function anFlags(f,q){for(let i=0;i<5;i++){const k=ANCK[i],b=1<<(i===2?4:i>2?i-1:i);f.q[k]=q&b?Math.max(f.q[k],.3):0}if(q&16)f.q.stun=Math.max(f.q.stun,.3)}
 const anBits=f=>(f.q.stun>0?1:0)|(f.q.root>0?2:0)|(f.q.slow>0?4:0)|(f.q.vuln>0?8:0)|(f.q.sleep>0?16:0)|(f.dead?32:0);
 function anNet(dt){const A=AN,N=A.net;if(!N)return;const now=performance.now(),G=MP._gp;
  if(N.last&&now-N.last>3000&&A.st!=='res'&&A.F.some(f=>f.peer)){anOut('Игра была свёрнута, дальше за вас сражается бот');return}N.last=now;
  for(const f of A.F)if(f.peer){const p=f.p,has=G.get(f.peer)===p,q=has&&p.v==='arena'&&p.an&&p.an.i===N.id?p.an:null;if(q)f.was=1;f.awy=q&&!p.aw&&now-p.at<1500?0:(f.awy||0)+dt;
   if(!has||f.was&&!q||f.awy>(f.was?2:16)){if(A.st!=='res'){if(f.was&&p.an&&p.an.s)N.sv[f.peer]=p.an.s;anLeft(f)}continue}
   if(!q)continue;if(q.b&&A.st!=='res'&&q.b.some(b=>b[0]===A.ME.i)){anOut('Связь прерывалась, дальше за вас сражается бот');return}if(q.s)N.sv[f.peer]=q.s;const t=f.nt,sm=q.r===A.rd;t.x=p.tx;t.z=p.tz;t.y=p.ty||0;t.f=p.tf;t.m=p.m;if(sm&&A.st!=='in'&&A.st!=='wait'){f.hp=f.dead?0:Math.max(1,p.hp*f.max);anFlags(f,q.q);anGone(f,q.q&32,dt)}}
  const ld=N.ord.find(id=>id===CO.me||A.F.some(f=>f.peer===id))||CO.me,own=ld===CO.me;if(own!==A.own){A.own=own;for(const f of A.F)if(f.bot)f.far=own?0:1}
  if(!own){const p=G.get(ld),q=p&&p.v==='arena'&&p.an&&p.an.i===N.id?p.an:null;if(q){if(q.n!==N.sn){N.sn=q.n;if(q.b)for(const b of q.b){const f=A.F[b[0]];if(!f)continue;if(f.me)continue;if(f.peer){anLeft(f)}const t=f.nt||(f.nt={});t.x=b[1];t.z=b[2];t.y=b[3];t.f=b[4];t.m=b[5];f.nq=b[7];f.nr=q.r;if(q.r===A.rd&&!f.dead)f.hp=Math.max(1,b[6]/1000*f.max)}anSync(q)}
    if(A.net&&A.st==='go')for(const f of A.F)if(f.bot&&f.far&&f.nr===A.rd){anFlags(f,f.nq);anGone(f,f.nq&32,dt)}}}
  if(A.net&&A.st==='res'){const k=JSON.stringify(N.sv);if(k!==N.sk){N.sk=k;anTabNow()}}}
 // весть о павшем могла не дойти: через полсекунды верим его здоровью
 function anGone(f,d,dt){if(d&&!f.dead&&AN.st==='go'){f.gn=(f.gn||0)+dt;if(f.gn>.5){f.gn=0;anKill(f,null,1)}}else f.gn=0}
 // ход матча задаёт тот, кто ведёт ботов
 function anSync(q){const A=AN,m=q.m;if(!m)return;const st=ANST[m[0]];if(q.r>A.rd&&A.st!=='res'){A.sc[0]=m[3];A.sc[1]=m[4];A.rd=q.r-1;anRound(q.r===1)}
  if(q.r!==A.rd)return;if(A.st==='in'){if(st==='in'&&Math.abs(A.t-m[1])>.3)A.t=m[1];else if(st==='go')A.t=Math.min(A.t,.02)}
  if(A.st==='go'&&st==='go'&&Math.abs(A.tt-m[2])>.4)A.tt=m[2];if((A.st==='go'||A.st==='in')&&(st==='end'||st==='res')){const w=m[3]>A.sc[0]?0:m[4]>A.sc[1]?1:-1;anRoundEnd(w)}if(A.st==='end'&&st==='res')anFinish()}
 // кого ведёт другой игрок: плавно идём туда, где он сейчас
 function anFar(f,dt){const A=f.A,h=f.peer&&(!A.h||A.h.parent!==lvl)?anBody(f):A.h;if(!h)return;const u=h.userData,t=f.nt;if(f.p&&f.p.lb&&f.p.lb.visible)f.p.lb.visible=false;if(f.dead){f.dt+=dt;h.rotation.x=Math.max(-PI/2,h.rotation.x-dt*5);h.position.set(A.pos.x,.15-Math.max(0,f.dt-3)*.25,A.pos.z);h.visible=f.dt<5.4;return}
  h.visible=true;let d=0,m=0;if(t&&AN.st!=='in'&&AN.st!=='wait'){const x0=A.pos.x,z0=A.pos.z,dx=t.x-x0,dz=t.z-z0;d=Math.hypot(dx,dz);if(d>6)A.pos.set(t.x,0,t.z);else{const k=Math.min(1,dt*13);A.pos.x+=dx*k;A.pos.z+=dz*k}const g=Math.min(1,dt*9)/Math.max(dt,.004);A.vel.x+=(A.pos.x-x0)*g-A.vel.x*Math.min(1,dt*9);A.vel.z+=(A.pos.z-z0)*g-A.vel.z*Math.min(1,dt*9);A.y+=(t.y-A.y)*Math.min(1,dt*16);A.face=lerpA(A.face,t.f,Math.min(1,dt*14));m=t.m}else A.y=0;
  h.position.set(A.pos.x,A.y,A.pos.z);h.rotation.y=A.face;u.air=A.y>.12?1:0;u.vy=0;u.pre=0;u.danger=1;u.roll=A.dodge>0?1:0;
  if(A.dodge>0){A.dodge-=dt;const k=Math.min(1,1-Math.max(0,A.dodge)/.3),th=ease(k)*2*PI,pv=.85,o=-pv*Math.sin(th);h.rotation.x=A.dodge>0?th:0;h.position.y+=pv-pv*Math.cos(th);h.position.x+=Math.sin(A.face)*o;h.position.z+=Math.cos(A.face)*o;u.air=1}else h.rotation.x=0;
  h.rotation.z=f.q.sleep>0?Math.sin(T*2+f.i)*.09:f.q.stun>0?Math.sin(T*13+f.i)*.05:0;anPose(f,h,dt,f.q.stun>0?0:m>.05?Math.min(1.3,m):d>.12?.7:0)}
 // умение бойца, которого ведёт другой: здесь только вид, деревья и заросли. Удары приходят отдельно
 function anSee(f,i,fc,x,z){const A=f.A,s=f.C.sk[i],K=SKTM[f.C.id][i],h0=A.h;if(!s||!K||!h0||f.dead)return;const t=s[3],h=K[2],c0=new V3(x,0,z),big=s[4]>2;A.face=fc;skFx(A,i,c0);if(anNearCam(A.pos))sfx('c_'+f.C.id,{i,h,v:anVol(A.pos)});const at=fn=>later(h,()=>{if(AN&&!f.dead)fn()});
  if(t==='bolt'){const k=boltK(f.C.id,i);if(k!=='chain'&&k!=='beam')at(()=>{const q=A.face;A.face=fc;shoot(null,0,fxColOf(f.C),.26,k==='ice'?20:k==='arrow'||k==='poison'||k==='dagger'?19:15,k,A);A.face=q})}
  if(t==='root')at(()=>{const R=big?7:3.2;rootAll(anEn(f).filter(e=>e.pos.distanceTo(c0)<=R&&e.q.root>0),ANCC.root[0])});if(t==='tree')at(()=>{addTree(c0);trees[trees.length-1].f=f});if(t==='thorns')at(()=>{addThorns(c0,0,1);const q=thz[thz.length-1];q.f=f;q.u=(+s[4]||1)*f.m.atk});
  if(t==='debuff')at(()=>{for(const e of anEn(f))if(e.pos.distanceTo(A.pos)<(s[4]==='sleep'?6:7))burst(lvl,e.pos.clone().setY(1),s[4]==='sleep'?0x9a8aff:0xd04aff,8,1,1.5,.09,.6,-.5)});if(t==='dash'&&f.C.id==='mage'){blinkFx(A,c0);later(.12,()=>{if(AN)blinkFx(A,A.pos)})}}
 // вести от других игроков. Числам не верим: всё приводим к правилам арены
 function anEv(p,a){const A=AN,N=A&&A.net;if(!N)return;const t=a[1],n=(i,lo,hi)=>num(a[i],lo,hi),F=i=>A.F[n(i,-1,19)|0]||null,me=A.F.find(f=>f.p===p),byP=f=>!!f&&(f===me||f.bot);if(!me)return;
  const att=(f,o)=>{if(f.dead||!f.A.h)return;attackVis(f.A,[0,0,n(o,0,1)|0,n(o+1,0,TQL.length-1)|0,n(o+2,-10,10),n(o+3,.05,3),n(o+4,0,0xffffff)|0,n(o+5,0,40),n(o+6,.1,2)])};
  if(t==='at'){att(me,2);return}if(t==='ca'){anSee(me,n(2,0,4)|0,n(3,-10,10),n(4,-20,20),n(5,-20,20));return}if(t==='dg'){p.dodge=.3;p.face=n(2,-10,10);return}
  if(t==='bz'){boltsVis((Array.isArray(a[2])?a[2]:[]).slice(0,12).map(q=>num(q,-20,20)));return}if(t==='bm'){beamFx(new V3(n(2,-20,20),1.1,n(3,-20,20)),new V3(n(4,-20,20),1.1,n(5,-20,20)));return}
  if(t==='bt'||t==='bc'||t==='bd'){const f=F(2);if(!f||!f.bot||!f.far||f.dead)return;if(t==='bt')att(f,3);else if(t==='bc')anSee(f,n(3,0,4)|0,n(4,-10,10),n(5,-20,20),n(6,-20,20));else{f.A.dodge=.3;f.A.face=n(3,-10,10);if(anNearCam(f.pos))sfx('dash',{v:anVol(f.pos)*.7})}return}
  if(t==='ad'){const v=F(2);if(v&&v.far&&!v.dead&&A.n<3)anTxt(v,'Уклонение','heal');return}
  if(t==='ak'){const v=F(2),k=F(3);if(v&&v.far&&!v.dead&&a[4]===A.rd&&A.st!=='in')anKill(v,k,1);return}
  const v=F(2),f=F(3);if(!v||v.far||v.dead||!byP(f)||A.st!=='go'||a[4]!==A.rd)return;
  if(t==='ah'){if(f.tm===v.tm)return;if(v.inv>0){v.s.dg++;anTxt(v,'Уклонение','heal');CO.push('ad',v.i);return}const kb=n(7,-4,4),d=anTake(f,v,n(5,0,420),a[6]?1:0,{});if(d&&kb&&!v.dead){const x=v.pos.x-f.pos.x,z=v.pos.z-f.pos.z,l=Math.hypot(x,z)||1;v.kb.set(x/l*kb,0,z/l*kb)}}
  else if(t==='ac'){if(f.tm!==v.tm)anCC(v,ANCK[n(5,0,4)|0],f)}
  else if(t==='al'){if(f.tm===v.tm)anHeal(v,n(5,0,v.max*.6),f)}
  else if(t==='af'){if(f.tm===v.tm)anGive(v,ANBK[n(5,0,2)|0],n(6,.4,1.7),n(7,0,14),String(a[8]||'').slice(0,24))}}
 // усиление бойцу, которого ведём мы
 function anGive(e,k,m,d,nm){e.bf[k]=[d,m];if(k==='spd'){if(e.me)P.dcd=0;else e.dg=Math.min(e.dg,.3)}if(nm&&(e.me||AN.n<3))anTxt(e,nm,'crit',.7)}
 // что рассказываем друзьям о бое и что читаем от них
 function anTell1(){const A=AN,N=A&&A.net;if(!N)return null;const o={i:N.id,r:A.rd,q:anBits(A.ME)};if(A.own){o.m=[ANST.indexOf(A.st),r1(A.t),r1(A.tt),A.sc[0],A.sc[1]];o.b=A.F.filter(f=>f.bot).map(f=>[f.i,r2(f.pos.x),r2(f.pos.z),r2(f.A.y),r2(f.A.face),r1(Math.min(1.3,Math.hypot(f.A.vel.x,f.A.vel.z)/5.6)),Math.round(f.hp/f.max*1000),anBits(f)])}
  if(A.st==='end'||A.st==='res'||(N.sm=(N.sm||0)+1)%12===0)o.s=A.F.map(f=>[f.i,Math.round(f.s.dmg),Math.round(f.s.heal),f.s.kill,f.s.die]).filter(q=>q[1]||q[2]||q[3]||q[4]);return o}
 function anRead(r){if(!r||typeof r!=='object')return null;const I=(v,b)=>num(v,0,b)|0,o={n:++anSeq,i:String(r.i||'').slice(0,80),r:I(r.r,99),q:I(r.q,63)};if(Array.isArray(r.m))o.m=[I(r.m[0],4),num(r.m[1],-9,30),num(r.m[2],0,900),I(r.m[3],3),I(r.m[4],3)];
  if(Array.isArray(r.b))o.b=r.b.slice(0,20).filter(Array.isArray).map(b=>[I(b[0],19),num(b[1],-24,24),num(b[2],-20,20),num(b[3],0,4),num(b[4],-1e3,1e3),num(b[5],0,1.3),num(b[6],0,1000),I(b[7],63)]);if(Array.isArray(r.s))o.s=r.s.slice(0,20).filter(Array.isArray).map(b=>[I(b[0],19),I(b[1],1e6),I(b[2],1e6),I(b[3],99),I(b[4],99)]);return o}
 // итоги складываем: каждый считал то, что досталось его бойцам
 const anTot=f=>{const s=Object.assign({},f.s),N=AN&&AN.net;if(N)for(const k in N.sv)for(const q of N.sv[k])if(q[0]===f.i){s.dmg+=q[1];s.heal+=q[2];s.kill+=q[3];s.die+=q[4]}return s};
 const anParty=()=>{const A=AN;if(!A||!A.net)return false;CO.list=A.F.filter(f=>f.peer&&f.was).map(f=>f.p);return true};
