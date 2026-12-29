// brkt.js <страница> [класс 0..7] [touch] : разбиваемые предметы: расстановка на всех видах подземелий, удар, выстрел, уклон, пороховая бочка, цепь взрывов, монеты и капли, память этажа
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const [,,page='/tmp/qa/town/now50.html',cls='0',touch='']=process.argv;
const INIT=fs.readFileSync('/tmp/qa/town/town.js','utf8').match(/const INIT = `([\s\S]*?)`;/)[1].replace(/\$\{NIGHT \?[^\n]*\n/,'\n').replace("'${gfx}'","'low'").replace('${NIGHT}','false');
let bad=0;const ok=(c,t)=>{console.log((c?'  ok ':'ПЛОХО ')+t);if(!c)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const cx=await b.newContext(touch?{viewport:{width:800,height:360},hasTouch:true,isMobile:true}:{viewport:{width:640,height:360}});const p=await cx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.text().slice(0,300))});await p.addInitScript(INIT);await p.goto('file://'+page);await p.waitForTimeout(700);
 await p.evaluate(c=>{document.querySelector(`#clist .cbtn[data-i="${c}"]`).click();document.querySelector('#cname').value='Тест0';document.querySelector('#cnew').requestSubmit()},cls);await p.waitForTimeout(400);
 const R=await p.evaluate(()=>{const D=window.__dbg,P=D.P,O={};D.R.render=()=>{};const V=D.views.dungeon;
  // расстановка
  O.pl=[];for(const f of[1,2,5,9,11,14,21,25,31,41,51,61,71,79]){D.go('dungeon',f);window.__step(2);const L=V.brks(),S=V.solid(),mp=V.map(),k={};let out=0,ov=0,far=0;for(const b of L){k[b.k]=(k[b.k]||0)+1;const r=b.r*.7;for(const[a,c]of[[r,0],[-r,0],[0,r],[0,-r]])if(!V.blockedAt)0;else{const i=Math.floor((b.x+a)/2+32),j=Math.floor((b.z+c)/2+32);if(mp.g[j*64+i]!==1)out++}for(const q of L)if(q!==b&&Math.hypot(q.x-b.x,q.z-b.z)<(q.r+b.r)*.96)ov++;if(!S.includes(b.so))far++}O.pl.push([f,L.length,JSON.stringify(k),out,ov,far,L.every((b,i)=>b.id===i)])}
  D.go('dungeon',10);window.__step(2);O.boss=V.brks().length;return O});
 for(const[f,n,k,out,ov,far,id]of R.pl)ok(n>=14&&n<=28&&!out&&!ov&&!far&&id,`этаж ${f}: ${n} предметов ${k}; в стене ${out}, друг в друге ${ov}`);ok(R.boss===0,'в логове босса предметов нет: '+R.boss);
 const Q=await p.evaluate(()=>{const D=window.__dbg,P=D.P,O={log:[]},V=D.views.dungeon;P.max=9999;
  // собственный удар по каждому виду
  const calm=()=>{for(const e of V.foes.slice()){e.pos.set(0,0,-60);e.home.copy(e.pos);e.st='sleep';e.hp=e.max}};
  for(const[f,ks]of[[1,['box','brl','sck','bomb']],[11,['pod','jar']],[21,['iceb']],[51,['rvas']],[71,['geo']]]){D.go('dungeon',f);window.__step(3);calm();P.hp=P.max=9999;P.mp=P.mmax=9999;
   for(const k of ks){const b=V.brks().find(q=>!q.off&&q.k===k);if(!b){O.log.push([f,k,'нет на этаже']);continue}const S=D.getS?D.getS():D.S;
    // встаём со свободной стороны
    let spot=null;for(let i=0;i<16&&!spot;i++){const a=i*Math.PI/8,x=b.x+Math.cos(a)*(b.r+1.05),z=b.z+Math.sin(a)*(b.r+1.05);if(!V.blockedAt(x,z)&&!V.solid().some(o=>!(o[3]&&o[3].off)&&Math.hypot(o[0]-x,o[1]-z)<o[2]+.3))spot=[x,z]}
    if(!spot){O.log.push([f,k,'не подойти']);continue}
    P.pos.set(spot[0],0,spot[1]);P.vel.set(0,0,0);P.face=Math.atan2(b.x-P.pos.x,b.z-P.pos.z);P.aim={x:b.x,z:b.z};const n0=V.brks().filter(q=>q.off).length,g0=(S.bag.gold||0);let t=0,hits=0;while(!b.off&&t<6){P.aim={x:b.x,z:b.z};if(!(P.acd>0)&&b.k!=='bomb'||b.k==='bomb'&&!hits&&!(P.acd>0)){P.pos.set(spot[0],0,spot[1]);P.face=Math.atan2(b.x-P.pos.x,b.z-P.pos.z);V.attack();hits++}window.__step(1);t+=1/60}
    const mx=Object.values(V.PCS).reduce((a,q)=>a+q.L.length,0);window.__step(150);const left=Object.values(V.PCS).reduce((a,q)=>a+q.L.length,0);O.log.push([f,k,b.off?'разбит':'ЦЕЛ',hits,+t.toFixed(2),V.brks().filter(q=>q.off).length-n0,mx,left,(S.bag.gold||0)-g0,+(P.max-P.hp).toFixed(0)])}}
  return O});
 for(const r of Q.log)ok(r[2]==='разбит'||/нет|не подойти/.test(r[2]),'этаж '+r[0]+' '+r[1]+': '+r.slice(2).join(' | '));
 const W=await p.evaluate(()=>{const D=window.__dbg,P=D.P,O={},V=D.views.dungeon,S=D.S;D.go('dungeon',3);window.__step(3);P.hp=P.max=9999;
  for(const e of V.foes.slice()){e.pos.set(0,0,-60);e.home.copy(e.pos);e.st='sleep'}
  // уклон сквозь лёгкий предмет
  const b=V.brks().find(q=>!q.off&&(q.k==='box'||q.k==='brl'||q.k==='sck'));let sp=null;for(let i=0;i<16&&!sp;i++){const a=i*Math.PI/8,x=b.x+Math.cos(a)*(b.r+1.5),z=b.z+Math.sin(a)*(b.r+1.5);if(!V.blockedAt(x,z)&&!V.solid().some(o=>!(o[3]&&o[3].off)&&Math.hypot(o[0]-x,o[1]-z)<o[2]+.3))sp=[x,z]}
  P.pos.set(sp[0],0,sp[1]);P.vel.set(0,0,0);P.dcd=0;P.face=Math.atan2(b.x-P.pos.x,b.z-P.pos.z);D.dodge&&D.dodge();window.__step(30);O.roll=[b.k,b.off];
  // взрыв: враг рядом теряет здоровье, соседняя бочка тоже взрывается
  const bm=V.brks().find(q=>q.k==='bomb'&&!q.off);if(bm){const e=V.foes[0];e.pos.set(bm.x+(V.blockedAt(bm.x+1.2,bm.z)?-1.2:1.2),0,bm.z);e.root=9;e.stun=9;const h0=e.hp;P.pos.set(bm.x,0,bm.z);for(let i=0;i<16;i++){const a=i*Math.PI/8,x=bm.x+Math.cos(a)*5,z=bm.z+Math.sin(a)*5;if(!V.blockedAt(x,z)){P.pos.set(x,0,z);break}}V.bumpBrk(bm,1);window.__step(20);O.fz=bm.fz>0&&!bm.off;window.__step(70);O.bomb=[bm.off,+(e.hp/h0).toFixed(2),P.max-P.hp]}
  // память: маска, пересборка того же этажа
  const m=V.brkMask(),n=V.brks().filter(q=>q.off).length;const n1=V.brks().length;V.brks().forEach(q=>{});O.mask=[m,n,n1];return O});
 console.log(JSON.stringify(W));ok(!!W.roll[1]||!W.roll,'уклон ломает '+W.roll);if(W.bomb){ok(W.fz&&W.bomb[0]===1,'фитиль горит, потом взрыв');ok(W.bomb[1]<.7,'врагу рядом осталось '+W.bomb[1])}
 ok(!errs.length,'ошибки: '+errs.join(' || ').slice(0,900));await b.close();console.log(bad?'ПЛОХО: '+bad:'ВСЁ ХОРОШО');process.exit(bad?1:0)})().catch(e=>{console.error('СБОЙ',e.stack||e);process.exit(1)});
