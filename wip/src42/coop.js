 // ---- друг на этом этаже: его удары и умения видны всем, лечение и усиления помогают тем, кто рядом ----
 function allyHeal(A,k){if(P.dead||P.hp<=0||A.pos.distanceTo(P.pos)>8)return;if(P.curse>0){P.curse=0;floater(P.pos,'Проклятие снято','heal')}const a=Math.min(P.max-P.hp,P.max*k);if(a>=1){P.hp+=a;floater(P.pos,'+'+Math.round(a),'heal');burst(lvl,P.pos.clone().setY(.3),0x9bff8a,14,1.2,4,.1,1,-1)}}
 function attackVis(A,q){const u=A.h&&A.h.userData;if(!u)return;A.face=q[4];
  if(!q[2]){u.alt=q[3];u.sw=.34;if(q[7])u.spin=.4;later(.1,()=>slash(q[3]===2?.42:.3,(q[3]===2?2.6:2.2)*q[5],q[6],A))}
  else{const hun=A.C.id==='hunter';u.cs=hun?.5:.32;u.csD=u.cs;if(q[3])magicCircle(A.pos.clone(),1,.5,false,A);later(hun?.29:.08,()=>shoot(null,0,q[6],q[5],q[7],BASEK[A.C.id]||'orb',A))}}
 const BASEK={mage:'arcane',priest:'light',bard:'wave',hunter:'arrow',druid:'thorn'};
 function castVis(A,i,f,x,z){const s=A.C.sk[i],u=A.h&&A.h.userData;if(!s||!u)return;const t=s[3],col=fxColOf(A.C),c0=new V3(x,0,z);A.face=f;
  castRune(col,['heal','buff','debuff','nova','tree','root','thorns'].includes(t)||s[2]>=10,A);if(A.C.id==='druid')leafSwirl(A);
  if(t==='arc'){u.alt=1;u.sw=.34;later(.1,()=>slash(.45,2.8,col,A))}
  if(t==='nova'){u.hi=.5;later(.25,()=>novaFx(A,s[4]>2?4.5:3.4,col))}
  if(t==='bolt'){u.cs=.32;const K=boltK(A.C.id,i);if(K!=='chain'&&K!=='beam')later(.1,()=>shoot(null,0,col,.26,K==='ice'?20:15,K,A))}
  if(t==='heal'){u.hi=.5;healFx(A);allyHeal(A,.3*s[4]*.75)}
  if(t==='root'){u.hi=.5;const big=s[4]>2,R0=big?7:3.2,dur=big?2.5:3;rootsFx(c0,R0,big?26:12);for(const e of foes)if(e.hp>0&&e.pos.distanceTo(c0)<=R0){e.root=dur;aggro(e,A);rootOn(e,dur)}}
  if(t==='vine'){u.cs=.32;later(.1,()=>{slash(.4,4.6,0x7ad04a,A);vineWhip(A.face,A)})}
  if(t==='tree'){u.hi=.5;addTree(c0)}
  if(t==='thorns'){u.hi=.5;addThorns(c0,0,1)}
  if(t==='buff'){u.hi=.5;buffFx(A,s[4]);if(!P.dead&&A.pos.distanceTo(P.pos)<9){P.bf=P.bf||{};P.bf[s[4]]=buffV(s[4]);if(s[4]==='spd')P.dcd=0;floater(P.pos.clone().add(new V3(0,.8,0)),s[0],'crit')}}
  if(t==='debuff'){u.hi=.5;debuffFx(A,s[4]);debuffOn(A,s[4])}
  if(t==='dash'){u.sw=.34;for(let k=0;k<12;k++)burst(lvl,A.pos.clone().add(new V3(Math.sin(f)*k*.4,rnd(.3,1.5),Math.cos(f)*k*.4)),col,1,.3,.5,.12,.4,0)}}
 // сон, слабость и уязвимость: один раз у того, кто колдует, и у того, кто ведёт врагов
 function debuffOn(A,kind){const R0=kind==='sleep'?6:7,dc=kind==='sleep'?0x9a8aff:0xd04aff;let n=0;
  for(const e of foes){if(e.hp<=0||e.pos.distanceTo(A.pos)>R0)continue;n++;if(kind==='dis'){e.slow=8;e.vuln=8;floater(e.pos.clone().add(new V3(0,1,0)),'Надлом воли','')}else{e.stun=3.5*1.15;e.wind=0;floater(e.pos.clone().add(new V3(0,1.2,0)),'Сон','');aggro(e,A)}burst(lvl,e.pos.clone().setY(1),dc,8,1,1.5,.09,.6,-.5)}
  if(boss&&!boss.dead&&boss.pos.distanceTo(A.pos)<R0+2&&kind==='dis'){boss.vuln=8;floater(boss.pos.clone().add(new V3(0,2,0)),'Уязвим','crit')}return n}
 // павший друг: рядом с ним появляется действие «Поднять»
 function updFallen(dt){for(const H of CO.list){if(H.dead&&!H.up){const p=H;H.up={p:p.pos,r:2.1,rv:p.peer,label:`Поднять героя: ${esc(p.nm)}`,act(){if(P.dead||P.gather)return;P.gather={it:H.up,t:0,d:2.4,chip:0};P.face=Math.atan2(p.pos.x-P.pos.x,p.pos.z-P.pos.z)}};H.upL=inter;inter.push(H.up)}
   else if(H.up&&(!H.dead||H.upL!==inter)){const i=inter.indexOf(H.up);if(i>=0)inter.splice(i,1);if(P.gather&&P.gather.it===H.up)P.gather=null;H.up=null}}
  for(let i=inter.length-1;i>=0;i--)if(inter[i].rv&&!CO.list.some(H=>H.up===inter[i]))inter.splice(i,1);
  // помочь некому: все упали, или друга нет на этаже дольше четырёх секунд (за это время связь успевает вернуться)
  if(P.dead&&CO.wait){if(CO.list.some(H=>!H.dead))CO.wt=0;else if(CO.list.length||(CO.wt+=dt)>4)dieEnd()}}
 // боевой питомец друга: здесь только его вид, укусы считает хозяин
 const mpet=new Set();
 function matePets(dt){for(const H of CO.list){const c=H.cp;if(!c)continue;let o=H.co;if(!o||H.cok!==c[0]||o.parent!==lvl){o=H.co=cpModel(c[0]?'bear':'wolf');H.cok=c[0];H.cph=H.cat=0;o.position.set(c[1],0,c[2]);sh(o);lvl.add(o);mpet.add(o)}
    const u=o.userData,dx=c[1]-o.position.x,dz=c[2]-o.position.z,L=Math.hypot(dx,dz),k=L>6?1:Math.min(1,dt*11),mv=L>.06,w=H.cph+=dt*(mv?11:3);o.position.set(o.position.x+dx*k,GH(o.position.x,o.position.z),o.position.z+dz*k);o.rotation.y=lerpA(o.rotation.y,c[3],Math.min(1,dt*10));
    u.legs4.forEach((l,i)=>l.rotation.x=mv?Math.sin(w+(i%2?0:PI)+(i>1?.7:0))*.8:0);u.bd.position.y=mv?Math.abs(Math.sin(w))*.06:0;u.tail.rotation.y=Math.sin(w)*.5;if(c[4]&&H.cat<=0)H.cat=.3;H.cat-=dt;const q=Math.max(0,H.cat/.3);u.bd.rotation.x=-Math.sin(q*PI)*.35;u.bd.position.z=Math.sin(q*PI)*.25}
   for(const o of mpet)if(o.parent!==lvl||!CO.list.some(H=>H.cp&&H.co===o)){o.parent&&o.parent.remove(o);mpet.delete(o)}}
 function fallen(on){const el=$('#fallen');el.classList.toggle('on',!!on);if(on){el.innerHTML='<h3>Герой упал</h3><p>Друг может вас поднять: пусть подойдёт и нажмёт «Поднять». Добыча пока при вас.</p><button class="btn bad">Очнуться в городе</button>';el.querySelector('button').onclick=()=>dieEnd(1)}}
 function riseUp(from){if(!P.dead||!CO.wait)return;CO.wait=0;fallen(0);P.dead=false;P.hp=P.max*.4;P.inv=2;P.curse=0;P.vel.set(0,0,0);P.h.rotation.set(0,P.face,0);floater(P.pos,'Снова в бою!','heal');burst(lvl,P.pos.clone().setY(.5),0xfff0a0,30,2,5,.12,1,-1);sfx('c_priest',{i:2});toast(`Вас поднял друг: ${from}`)}
 // молния и луч: рисуются по точкам, без урона
 function boltsVis(L){for(let i=0;i+3<L.length;i+=2){const a=new V3(L[i],i?.9:1.3,L[i+1]),b=new V3(L[i+2],.9,L[i+3]);bolt3(a,b,i?.09:.13,0x7ab8ff);burst(lvl,b,0xbfe4ff,8,2.5,2,.08,.35)}}
 const told=new Set();
 const num=(v,a,b)=>{v=+v;return v>a?v<b?v:b:a};
 const coop={get lvl(){return lvl},get F(){return F},get inst(){return CO.sd+':'+CO.md},
  // состояние этажа: враги рядом с героями, погибшие, босс
  snap(){const a=[],q=(v,m)=>Math.round(v*m);
   for(const e of foes){if(e.hp<=0)continue;if(e.id<=fbase&&e.st!=='chase'&&e.hp>=e.max&&!CO.hs.some(H=>Math.abs(H.pos.x-e.pos.x)<32&&Math.abs(H.pos.z-e.pos.z)<28))continue;
    const s=(e.st==='chase'?1:e.st==='return'?2:e.st==='sleep'?3:0)|(e.stun>0?4:0)|(e.root>0?8:0)|(e.tel>0?16:0)|(e.slow>0?32:0)|(e.fled&&e.el?64:0);
    const r=[e.id,q(e.pos.x,20),q(e.pos.z,20),Math.max(1,Math.ceil(e.hp/e.max*1000)),s,q(Math.atan2(Math.sin(e.o.rotation.y),Math.cos(e.o.rotation.y)),20),e.wind>0?Math.ceil(e.wind*100):0];if(e.id>fbase)r.push(e.t,e.summ?1:0);a.push(r)}
   let k='';for(let i=1;i<=fbase;i+=4){let v=0;for(let j=0;j<4;j++)if(gone.has(i+j))v|=1<<j;k+=v.toString(16)}
   const b=boss?boss.dead?0:[q(boss.pos.x,20),q(boss.pos.z,20),Math.max(1,Math.ceil(boss.hp/boss.max*1e4)),q(Math.atan2(Math.sin(boss.o.rotation.y),Math.cos(boss.o.rotation.y)),20),boss.phase,boss.stun>0?q(boss.stun,10):0,boss.rage?1:0,Math.ceil(boss.en==null?360:boss.en)]:null;
   return{t:q(TC,10),a,k,b}},
  apply(w,ack){if(!w||!Array.isArray(w.a))return;const t=num(w.t,0,1e7)/10;if(Math.abs(t-TC)>.25)TC=t;
   const pend=new Map();for(const h of CO.hits)pend.set(h[1],(pend.get(h[1])||0)+h[2]);const K=String(w.k||''),kk=CO.k();
   const kd=id=>parseInt(K[(id-1)>>2]||'0',16)>>((id-1)&3)&1;for(const e of foes.slice())if(e.id<=fbase&&kd(e.id))killFoe(e,1);
   // пока связи не было, у нас могли погибнуть разные враги: погибший у одного погибает у всех
   for(const id of gone){if(CO.hits.length>40)break;if(!kd(id)&&!told.has(id)){told.add(id);CO.hit(id,0,4)}}
   const by=new Map(foes.map(e=>[e.id,e])),seen=new Set();
   for(const r of w.a.slice(0,110)){if(!Array.isArray(r))continue;const id=r[0]|0,x=num(r[1],-1300,1300)/20,z=num(r[2],-1300,1300)/20;let e=by.get(id);if(e&&id>fbase&&e.t!==r[7]){killFoe(e,1);e=null}
    if(!e){if(id<=fbase||id>1e5||!Object.prototype.hasOwnProperty.call(MOB,r[7]))continue;e=addFoe(r[7],new V3(x,0,z),true);e.id=id;fid=Math.max(fid,id);if(r[8])e.summ=1;by.set(id,e)}
    seen.add(id);e.q={x,z,r:num(r[5],-70,70)/20};if(!e.sy){e.sy=1;e.pos.set(x,0,z)}
    e.hp=Math.max(1,num(r[3],1,1000)/1000*e.max-(pend.get(id)||0)/kk);const s=r[4]|0,st=['idle','chase','return','sleep'][s&3];
    if(st==='chase'&&e.st!=='chase'&&!alone(e)){sfx('alert');floater(e.pos.clone().add(new V3(0,e.D.h-1.8,0)),'!','crit')}e.st=st;
    e.stun=s&4?Math.max(e.stun||0,.25):0;e.root=s&8?Math.max(e.root||0,.25):0;e.slow=s&32?Math.max(e.slow||0,.25):0;if(s&16){if(!(e.tel>0)){floater(e.pos.clone().add(new V3(0,1.2,0)),'Рывок!','crit')}e.tel=.25}else e.tel=0;
    if(s&64&&!e.fled){e.fled=1;floater(e.pos.clone().add(new V3(0,1,0)),'Ярость!','crit')}
    const wd=num(r[6],0,500)/100;e.wind=wd>0?(e.wind>0?Math.min(e.wind,wd):Math.min(wd,e.D.wind)):0}
   for(const e of foes.slice())if(e.id>fbase&&!seen.has(e.id))killFoe(e,1);
   if(boss&&boss.dead&&Array.isArray(w.b)&&!told.has(0)){told.add(0);CO.hit(0,0,4)}
   if(boss&&!boss.dead){const b=w.b;if(b===0){killBoss(!boss.sy)}else if(Array.isArray(b)){const en=num(b[7],0,360);if(boss.en==null||Math.abs(boss.en-en)>1.5)boss.en=en;boss.q={x:num(b[0],-1300,1300)/20,z:num(b[1],-1300,1300)/20,r:num(b[3],-70,70)/20,ph:Math.round(num(b[4],1,3))};if(!boss.sy){boss.sy=1;boss.pos.set(boss.q.x,0,boss.q.z);boss.o.rotation.y=boss.q.r}boss.hp=Math.max(1,num(b[2],1,1e4)/1e4*boss.max-(pend.get(0)||0)/kk);const sn=num(b[5],0,99)/10;if(sn>0&&!(boss.stun>0)){boss.cast=null;$('#bcast').classList.remove('on')}boss.stun=sn;if(b[6]&&!boss.rage){boss.rage=1;shake=1}}}},
  // события от друга p. Ход врагов принимаем только от того, кто ведёт этаж
  event(p,a){const t=a[1],n=(i,lo,hi)=>num(a[i],lo==null?-1e6:lo,hi==null?1e6:hi),v=(i,j)=>new V3(n(i,-70,70),0,n(j,-70,70));
   if(t==='at'){attackVis(p,[0,0,n(2)|0,n(3,0,2)|0,n(4,-10,10),n(5,.05,3),n(6,0,0xffffff)|0,n(7,0,40)]);return}
   if(t==='ca'){castVis(p,n(2,0,4)|0,n(3,-10,10),n(4,-70,70),n(5,-70,70));return}
   if(t==='bz'){boltsVis((Array.isArray(a[2])?a[2]:[]).slice(0,12).map(q=>num(q,-70,70)));return}
   if(t==='bm'){const c=v(2,3),d=v(4,5);beamFx(c.setY(1.1),d.setY(1.1));return}
   if(t==='dg'){p.dodge=.3;p.face=n(2,-10,10);return}
   if(t==='rv'){if(a[2]===CO.me)riseUp(p.nm);return}
   if(p!==CO.ow||CO.own)return;const f=['a','k'].includes(t)?foes.find(e=>e.id===(a[2]|0)):null;
   if(t==='a'){if(!f)return;f.wind=0;if(f.D.aoe)foeBlast(f);else if(a[3]===CO.me){if(a[4])foeRam(f);else foeBite(f)}}
   else if(t==='k'){if(f)killFoe(f)}
   else if(t==='s'){sfx('eshot');if(a[11]&&boss)boss.thr=.45;eshot(n(2,-70,70),n(3,0,4),n(4,-70,70),new V3(n(5,-1,1),0,n(6,-1,1)),n(7,1,20),n(8,0,5000),n(9,.1,5),n(10,0,0xffffff)|0,a[11])}
   else if(t==='z'){const w=a[9]===CO.me?P:CO.list.find(q=>q.peer===a[9]);addZone(v(2,3),n(4,.5,10),n(5,.01,8),['soak','safe','mark','rock','pool'].includes(a[6])?a[6]:'rock',n(7,0,5000),n(8,0,20),w,1)}
   else if(t==='m')toast(String(a[2]||'').slice(0,120));
   else if(!boss||boss.dead)return;
   else if(t==='bd')killBoss();
   else if(t==='sl')bossSlam(v(2,3));
   else if(t==='sw')bossSwipe(n(2,-1e4,1e4));
   else if(t==='c')castB(String(a[2]||'').slice(0,60),n(3,.2,10),Object.prototype.hasOwnProperty.call(CF,a[4])?a[4]:'none',a[5]?1e9:0);
   else if(t==='ci')castStop();
   else if(t==='cu')cursed()},
  // удар друга по врагу, которого веду я
  hitFrom(p,id,d,fl){d=num(d,0,1e5);if(id===0){if(boss&&!boss.dead){if(fl&4)killBoss();else if(d>0)bossTake(d)}return}const e=foes.find(x=>x.id===id);if(!e||e.hp<=0)return;if(fl&4){killFoe(e,1);return}e.hb=p;if(e.stun>0&&e.stunWake)e.stun=0;if(fl&2)e.stun=Math.max(e.stun||0,.9);if(!(d>0))return;
   e.hp-=d/CO.k();e.hit=.18;e.sq=.15;aggro(e,p);e.kb.copy(e.pos).sub(p.pos).setY(0).normalize().multiplyScalar(fl&1?6:3.5);if(e.wind&&fl&1)e.wind=0;burst(lvl,e.pos.clone().setY(.8),0xffffff,3,2.5,2.5,.07,.3);if(e.hp<=0)killFoe(e)},
  tick(dt){updFallen(dt);matePets(dt)},
  // перейти на этаж друга в том же походе: добыча остаётся при герое
  goFloor(f){loadS(`${biome(f).n}: этаж ${f}`,()=>build(f))},
  // этаж теперь веду я: враги продолжают с того места, где их видел
  take(){told.clear();for(const e of foes){e.wind=0;e.tel=0;e.dash=0;e.chg=0;e.tg=null;e.hb=null;e.cd=rnd(.4,1.2)}if(boss){boss.tg=null;boss.agg=boss.hp<boss.max?1:0}},
  get wait(){return CO.wait},floor(){return biome(F).n}};
 function alone(e){return e.pos.distanceTo(P.pos)>16}
