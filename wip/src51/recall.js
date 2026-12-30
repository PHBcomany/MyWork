 // ===== Свиток возврата: чтение в круге. rcl: круги на полу, свой и друзей. k: 0 читает, 1 дочитал, 2 прервано =====
 let rcl=[];const RCC=new THREE.Color();
 function rcAdd(who){for(const c of rcl)if(c.who===who&&!c.k)c.k=2;const o=new THREE.Group(),a=flat(fxT('runes'),0xc4a8ff),b=flat(fxT('ring'),0x8a6aff),g=flat(fxT('glow'),0x7a5aff);a.scale.setScalar(.01);b.scale.setScalar(.01);g.scale.setScalar(RECALL_R*1.05);g.material.opacity=0;o.add(g,b,a);
  const c={who,t:0,k:0,q:0,x:who.pos.x,z:who.pos.z,o,a,b,g};o.position.set(c.x,GH(c.x,c.z)+.07,c.z);lvl.add(o);rcl.push(c);return c}
 const rcIn=(c,H)=>Math.hypot(H.pos.x-c.x,H.pos.z-c.z)<=RECALL_R;
 const rcTeam=c=>[c.who,...CO.hs.filter(H=>H!==c.who&&!H.dead&&rcIn(c,H)).sort((a,b)=>a.pos.distanceTo(c.who.pos)-b.pos.distanceTo(c.who.pos)).slice(0,RECALL_MAX-1)];
 function readGo(){const c=rcAdd(P);rch={c,t:0,n:0};P.hold=false;P.gather=null;P.h.userData.rd=1;CO.push('rs');sfx('read');P.vel.set(0,0,0);rcUI(c,1)}
 function readStop(why){if(!rch||rch.go)return;const c=rch.c;rch=null;c.k=2;P.h.userData.rd=0;CO.push('rx');rcUI(null);sfx('readx');floater(P.pos,'Чтение прервано','hurt');toast(`Чтение прервано: ${why}. Свиток цел`)}
 // полоса чтения: своего или друга, в чьём круге стоит герой
 let rcL='';function rcUI(c,me){const el=$('#rcast'),k=c?(me?'m':'f')+c.who.nm:'';if(k!==rcL){rcL=k;el.style.display=c?'block':'none'}if(!c)return;const n=rcTeam(c).length,q=Math.max(0,Math.ceil(RECALL_T-c.t)),t=(me?'Свиток возврата':`${c.who.nm} читает свиток`)+`|осталось ${q} с`+(CO.list.length?` · в круге ${n} из ${RECALL_MAX}`:'');if(el._t!==t){el._t=t;const s=t.split('|');el.querySelector('h3').textContent=s[0];el.querySelector('span').textContent=s[1]}el.querySelector('i').style.width=Math.min(1,c.t/RECALL_T)*100+'%'}
 // дочитал: столб света поднимает всех, кто стоял в круге
 function rcLift(fn){if(P.dead||P.step)return fn();if(P.h.userData.tq)P.h.userData.tq=null;P.hold=false;P.gather=null;P.dodge=0;P.step={k:'lift',x:P.pos.x,z:P.pos.z,A:P.face,fn,y:2.3,t:0,a0:0,da:0,r0:0,r1:0,a:0,b:.75,n:0,sc:1}}
 function rcDone(c){c.k=1;c.q=0;const m=new THREE.Mesh(RCP(),fxAdd({color:0xa88aff,vertexColors:true}));m.userData.keep=1;m.renderOrder=3;addFx(m,1.15,(o,k)=>{o.position.set(c.x,GH(c.x,c.z)+.05,c.z);o.scale.set(RECALL_R*(1-.35*k),.2+1.1*Math.min(1,k*3.2),RECALL_R*(1-.35*k));o.rotation.y=k*1.6;o.material.opacity=k<.2?k*4:.8*(1-(k-.2)/.8)});wave(new V3(c.x,0,c.z),RECALL_R*1.15,0xc4a8ff,.7);lightHit(0xa88aff,2.2,.9);burst(lvl,new V3(c.x,.4,c.z),0xd8c8ff,34,3.4,5.4,.11,1.2,-1.2);shake=Math.max(shake,.25)}
 function updRecall(dt){
  if(rch&&!rch.go){const r=rch,u=P.h.userData;if(P.dead||P.step){rch=null;r.c.k=2;u.rd=0;CO.push('rx');rcUI(null)}
   else if(Math.hypot(P.pos.x-r.c.x,P.pos.z-r.c.z)>.3||P.dodge>0||P.y>.12)readStop('герой сдвинулся');else if(P.hold||P.gather||u.tq||u.sw>0||u.cs>0)readStop('герой отвлёкся');
   else{r.t+=dt;r.c.t=r.t;if(r.t>r.n+1){r.n++;sfx('readt',{n:r.n})}rcUI(r.c,1);
    if(r.t>=RECALL_T){const T=rcTeam(r.c),ids=T.slice(1).map(H=>H.peer),n=ids.length;r.go=1;u.rd=0;rcUI(null);CO.push('rd',ids);MPR=[++rcN,ids,F];S.store.scroll--;sfx('recall');rcDone(r.c);rcLift(()=>{rch=null;scrollHome();if(n)toast(`Свиток вернул вместе с вами: ${T.slice(1).map(H=>H.nm).join(', ')}`)})}}}
  // чужой круг: полоса видна тому, кто стоит внутри
  let mine=null;for(let i=rcl.length-1;i>=0;i--){const c=rcl[i];if(c.k===0){if(c.who!==P){c.t+=dt;if(c.t>RECALL_T+2||!CO.list.includes(c.who)||c.who.dead){c.k=2;if(c.who.h)c.who.h.userData.rd=0}else if(!P.dead&&rcIn(c,P))mine=c}c.q=Math.min(1,c.q+dt*2.6)}else c.q-=dt*(c.k===1?1.1:3);
   if(c.q<=0&&c.k){lvl.remove(c.o);rcl.splice(i,1);continue}
   const f=Math.min(1,c.t/RECALL_T),e=c.k?c.q:1-Math.pow(1-c.q,3);c.a.scale.setScalar(RECALL_R*(c.k===2?.7+.3*e:e));c.a.rotation.y+=dt*(.25+.9*f+(c.k===1?3:0));c.a.material.opacity=(.62+.3*f+.08*Math.sin(T*6))*e;c.b.scale.setScalar(Math.max(.01,RECALL_R*.8*f*e));c.b.material.opacity=.42*e;c.g.material.opacity=(.1+.24*f)*e;
   if(c.k===0){if(Math.random()<dt*(9+22*f)){const a=rnd(0,PI*2),r=RECALL_R*(Math.random()<.6?.9:rnd(.2,.8));burst(lvl,new V3(c.x+Math.cos(a)*r,.1,c.z+Math.sin(a)*r),pick([0xc4a8ff,0xe8dcff,0x9a7aff]),1,.15,1.5+f*1.6,.07,1.1,-.9)}if(c.who===P&&GFXT!=='low')lightHit(0x9a7aff,.35+.75*f,.3)}}
  if(!rch)rcUI(mine)}
 // друг дочитал: проверяем у себя, что круг был, время прошло и герой правда стоит в нём
 function rcPull(p,ids,f){if(f!=null&&f!==F||P.dead||rch&&rch.go||P.step&&P.step.k==='lift'||!Array.isArray(ids)||!ids.slice(0,RECALL_MAX-1).includes(CO.me))return;const c=rcl.find(q=>q.who===p&&q.k<2);if(!c||c.t<RECALL_T-2||Math.hypot(P.pos.x-c.x,P.pos.z-c.z)>RECALL_R+1.6)return;if(rch){rch=null;P.h.userData.rd=0}rcUI(null);sfx('recall');if(!c.k)rcDone(c);rcLift(()=>{scrollHome();toast(`${p.nm} возвращает вас домой свитком`)})}
