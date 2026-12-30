 // ===== Сундуки на этаже. У каждого героя своя добыча: друг, открыв сундук, не забирает её у вас =====
 // it: ch 1, kd 0 деревянный, 1 окованный, 2 золотой, mim внутри мимик, hid пока за стеной тайной комнаты
 const CHN=['Деревянный сундук','Окованный сундук','Золотой сундук'],CHL=['деревянный','окованный','золотой'];
 let chs=[];
 const addChest=(kd,x,z,rot,o)=>SV(7000+chs.length,()=>addChest0(kd,x,z,rot,o||{}));
 function addChest0(kd,x,z,rot,o){const g=new THREE.Group(),lid=new THREE.Group(),b=propM('fchB',kd),l=propM('fchL',kd),y=kd===2?1/16:0;lid.position.set(0,8/16+y,-7/16);lid.add(l);g.add(b,lid);g.position.set(x,0,z);g.rotation.y=rot;lvl.add(g);
  const it={p:new V3(x,0,z),r:1.75,o:g,lid,ch:1,kd,mim:o.mim?1:0,hid:o.hid?1:0,rot,br:rnd(2,7),label:`Открыть ${CHL[kd]} сундук`,act(){chestAct(it)}};
  it.so=[x,z,.62,null,g,null,0];solid.push(it.so);if(kd===2)LTS.push(it.lt=it.so[5]={x,z:z+.3,y:.7,c:0xffc860,k:.8,r:3,g:2});inter.push(it);chs.push(it);return it}
 // стоит у стены, лицом к проходу. Чем дальше от входа, тем вероятнее. Второй сундук далеко от первого
 function placeChest(L,edge,f){if(f%10===0)return;const op=(k,a,b)=>grid[k+b*N+a]?1:0,busy=new Set(nodes.concat(traps).map(n=>ci(n.p.z)*N+ci(n.p.x))),rk=new Set();for(const r of L.rooms)for(const k of r.ks)rk.add(k);
  const bad=k=>dcell.has(k)||busy.has(k)||k===L.far||L.dist[k]<8||obst.some(o=>Math.hypot(wx(k%N)-o[0],wx(k/N|0)-o[1])<o[2]+1.3)||inter.some(o=>o.p&&Math.hypot(wx(k%N)-o.p.x,wx(k/N|0)-o.p.z)<(o.ch?o.hid?0:30:o.t?1.9:3.4)),
   ok=(x,z,r)=>cell(x-r,z-r)&&cell(x+r,z-r)&&cell(x-r,z+r)&&cell(x+r,z+r)&&!onLava({x,z})&&Math.abs(GH(x,z))<.05&&!solid.some(o=>Math.hypot(o[0]-x,o[1]-z)<o[2]+r+.15);
  const E=edge.filter(k=>op(k,0,-1)+op(k,1,0)+op(k,-1,0)<3).map(k=>[L.dist[k]*.05+(rk.has(k)?1.2:0)+(op(k,0,-1)?0:1.3)+(op(k,1,0)&&op(k,-1,0)?0:.5)+Math.random()*2.6,k]).sort((a,b)=>b[0]-a[0]);
  const n=(Math.random()<(f<2?1:.75)?1:0)+(f>2&&Math.random()<.35?1:0);
  for(let i=0;i<n;i++)for(const[,k]of E){if(bad(k))continue;const p=cpos(k),N0=!op(k,0,-1),W0=!op(k,-1,0),dx=N0?0:W0?-1:1,x=p.x+(dx?dx*.5:rnd(-.25,.25)),z=p.z+(N0?-.5:rnd(-.2,.2));if(!ok(x,z,.46))continue;
   const q=Math.random(),kd=q<.03+Math.max(0,f-10)*.0022?2:q<.42+f*.004?1:0,mim=kd===1&&f>2&&Math.random()<.32;addChest(kd,x,z,(dx?-dx*PI/2:0)+rnd(-.1,.1),{mim});break}}
 // сундук, который закрывал проход, этаж уже убрал: убираем и дело
 const numChest=()=>{for(const it of chs.slice())if(!solid.includes(it.so)){chs.splice(chs.indexOf(it),1);const i=inter.indexOf(it);if(i>=0)inter.splice(i,1);lvl.remove(it.o)}};
 function chestAct(it){if(it.off||P.gather||P.dead)return;
  // в полной сумке вещь пропала бы: предупреждаем один раз
  if(S.inv.length>=BAGN&&!it.fw&&!it.mim){it.fw=1;sfx('click');toast('Сумка полна: вещь из сундука вы продадите на месте. Нажмите ещё раз, чтобы открыть',4200);return}
  P.gather={it,t:0,d:[.9,1.15,1.5][it.kd],chip:0};P.face=Math.atan2(it.p.x-P.pos.x,it.p.z-P.pos.z);sfx('chlock',{k:it.kd})}
 // крышка: 0 закрыта, 1 открыта. now: сразу, без движения
 function lidTo(it,now){const o=it.lid;if(now){o.rotation.x=-1.9;return}const m=new THREE.Object3D();fx.push({m,t:0,d:.5,f:(q,k)=>{o.rotation.x=-1.9*(1-(1-k)**3)+Math.sin(k*PI)*.14},e(){}})}
 const chestDone=it=>{if(it.mim){mimGone(it);it.mt=-99}else{it.off=1;lidTo(it,1)}};
 function openChest(it){if(it.off)return;if(it.mim){wakeMim(it,0);return}it.off=1;const kd=it.kd,p=it.p.clone();p.y=GH(p.x,p.z);lidTo(it);sfx('chopen',{k:kd});shake=Math.max(shake,[.08,.12,.2][kd]);
  const c=kd===2?0xffd860:kd?0xffe2a0:0xf0d8a8,up=p.clone().setY(p.y+.75);later(.14,()=>{star(lvl,up,0xfff2c8,[1.6,2.2,3.4][kd],.2);puff(lvl,up,c,.4,[1.6,2.1,3][kd],.35);burst(lvl,up,c,[10,16,26][kd],1.8,4.6,.09,1,8);if(kd===2){wave(p.clone(),3.4,0xffd860,.7);lightHit(0xffd060,1.6,.5);for(let i=0;i<4;i++)later(i*.14,()=>burst(lvl,up,i&1?0xffe9a0:0xffc83a,9,1.6,5.6,.09,1.1,9))}});
  later(.2,()=>chestLoot(kd,p,it.sec));progEv('chest',kd,1);feat('chest'+kd)}
 // добыча: монеты летят к герою, вещь и ресурсы сразу в сумке
 function chestLoot(kd,p,sec){const q=Math.random,L=[],b={x:p.x,y:p.y+.5,z:p.z},add=(k,n)=>{S.bag[k]=(S.bag[k]||0)+n;L.push(`+${n} ${rname(k)}`);qProg('gather',k,n)};
  coins(b,Math.max(3,Math.round((rnd(6,12)+F*1.2)*[1,1.6,3][kd]*RMX()*luckM())),[7,11,18][kd]);
  const R=B.res.filter(k=>RES[k]);for(let i=0;i<[1,2,3][kd];i++){let k=pick(R);if(kd===2&&i===0)k=F>20?'star':'mithril';add(k,1+(q()<.35?1:0)+(kd===2?1:0))}
  if(q()<[.3,.42,.7][kd])add('potion',1);if(q()<[.22,.2,.3][kd])add(pick(['meat','apple','potato','egg','wheat']),1+(q()*2|0));
  if(q()<[.4,.65,1][kd]){let it=lootItem(F+(kd===2?1:0),F*.008+[0,.12,.34][kd]);if(kd===2&&it.r<2)it=makeItem(it.s,it.l,2,it.c);const col=parseInt(RAR[it.r][1].slice(1),16);
   if(S.inv.length>=BAGN){const g=Math.max(1,Math.round(itemVal(it)*.25));S.bag.gold=(S.bag.gold||0)+g;toast(`Сумка полна: ${it.n} продана за ${g} золота`)}else{addItem(it,1);later(.35,()=>floater(p.clone().add(new V3(0,.7,0)),it.n,'loot'));burst(lvl,p.clone().setY(p.y+1),col,14+it.r*4,1.5,4,.1,.9,-1);if(it.r>2)wave(p.clone(),2.6,col,.6);toast(`В сундуке: ${it.n} (${RAR[it.r][0].toLowerCase()}, ур. ${it.l})`,3800)}}
  L.forEach((t,i)=>later(.12+i*.24,()=>floater(p.clone().add(new V3(0,.2,0)),t,'loot')));
  if(q()<[.05,.12,.4][kd]*(sec?1.3:1))later(.7,()=>{addSeals(1);floater(p.clone().add(new V3(0,.4,0)),`+1 печать очага`,'crit')});renderBag()}
 // ---- мимик ----
 // проснулся: сундук исчезает у всех на этаже, а живого мимика заводит тот, кто ведёт врагов. hit: его ударили первым, и он растерялся
 function wakeMim(it,hit,p){if(it.off)return;const q=it.p.clone(),near=Math.hypot(q.x-P.pos.x,q.z-P.pos.z)<18;mimGone(it);it.mt=TC;if(!p)CO.push('mm',I0.indexOf(it),hit?1:0);
  if(near){const u=q.clone().setY(GH(q.x,q.z)+.7);sfx('mimic');shake=Math.max(shake,.35);puff(lvl,u,0xc0a080,.7,2.8,.4);burst(lvl,u,0xb8385a,14,2.6,4,.12,.8,9);chips('pcwood',{x:q.x,y:u.y-.4,z:q.z},7,5);toast(hit?'Это мимик! Удар застал его врасплох':'Это мимик!',2600);later(3.2,()=>tip1('mimic','Мимик притворяется окованным сундуком, но дышит: крышка приоткрывается сама. Ударьте его первым, и он растеряется'))}
  if(CO.own)mimFoe(it,hit,p)}
 const mimGone=it=>{it.off=1;const i=solid.indexOf(it.so);if(i>=0)solid.splice(i,1);reRing({x:it.p.x,z:it.p.z,r:.62});lvl.remove(it.o)};
 function mimFoe(it,hit,p){const e=addFoe('mimic',it.p,true);e.o.rotation.y=it.rot;e.cd=.15;e.tg=p||P;if(hit)e.stun=2;else e.wind=e.D.wind}
 // разбудил друг. Если наш мимик уже погиб, а у друга сундук ещё стоял, драться будет с кем
 function mimEv(it,hit,p){if(!it.off){wakeMim(it,hit,p);return}if(CO.own&&!(TC-it.mt<4)&&(it.mn=(it.mn||0)+1)<4){it.mt=TC;mimFoe(it,hit,p)}}
 // друг, который пришёл позже, видит уже разбуженных мимиков пустым местом
 const mimMask=()=>chs.filter(c=>c.mim).map(c=>c.off?1:0).join(''),mimApply=s=>chs.filter(c=>c.mim).forEach((c,i)=>{if(s[i]==='1'&&!c.off){mimGone(c);c.mt=TC}});
 // удар по спящему мимику будит его
 function hitMim(test){let n=0;for(const it of chs)if(it.mim&&!it.off&&!it.hid&&test({pos:it.p,x:it.p.x,z:it.p.z,r:.62})){n++;wakeMim(it,1)}return n}
 // убит: всё, что он проглотил, достаётся героям рядом
 function mimLoot(e){feat('mimk');const p=e.pos.clone();p.y=GH(p.x,p.z);chestLoot(1,p,1);if(Math.random()<.5){addSeals(1);floater(p.clone().add(new V3(0,.9,0)),'+1 печать очага','crit')}}
 // каждый кадр: мимик дышит, над золотым сундуком мерцает пыль, подсказка у первого сундука
 let chT=0;function updChest(dt){for(const it of chs){if(it.off||it.hid)continue;const d=Math.hypot(it.p.x-P.pos.x,it.p.z-P.pos.z);if(d>17)continue;
   if(it.mim){it.br-=dt;const k=it.br<0?Math.min(1,-it.br/.62):0;it.lid.rotation.x=k?-Math.abs(Math.sin(k*PI*2))*.2:0;it.o.scale.y=k?1+Math.sin(k*PI*2)*.035:1;if(it.br<0&&!it.sn){it.sn=1;if(d<8)sfx('mimb')}if(it.br<-.62){it.br=rnd(3.4,7);it.sn=0}}
   if(it.kd===2&&Math.random()<dt*5)burst(lvl,new V3(it.p.x+rnd(-.6,.6),GH(it.p.x,it.p.z)+rnd(.3,1),it.p.z+rnd(-.4,.4)),pick([0xffe9a0,0xffc83a]),1,.15,.7,.05,.9,-.5)}
  chT-=dt;if(chT<=0){chT=.5;for(const it of chs)if(!it.off&&!it.hid&&Math.hypot(it.p.x-P.pos.x,it.p.z-P.pos.z)<6){tip1('chest',isTouch()?'Сундук: подойдите ближе и нажмите «Открыть». Добыча своя у каждого героя':'Сундук: подойдите ближе и нажмите F. Добыча своя у каждого героя');break}}}
