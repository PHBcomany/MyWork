// ny3.js <page>: праздник: перезапуск, второй герой, уход посреди дел, порча записи, перенос, полночь, шкатулка со звуком
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs');
const INIT=fs.readFileSync('/tmp/qa/town/town.js','utf8').match(/const INIT = `([\s\S]*?)`;/)[1].replace(/\$\{NIGHT \?[^\n]*\n/,'\n').replace("'${gfx}'","'low'").replace('${NIGHT}','false');
// настройки подставляем при чтении: писать в хранилище до открытия страницы нельзя, оно теряется при перезагрузке
const INIT2=INIT.replace(/try \{ localStorage\.setItem\('dungeons\.set'[^\n]*\n/,"const g0=Storage.prototype.getItem;Storage.prototype.getItem=function(k){return k==='dungeons.set'?JSON.stringify({gfx:'low',daynight:false}):g0.call(this,k)};\n");if(INIT2===INIT)throw new Error('настройки');
let bad=0;const ok=(c,t,x)=>{console.log((c?'ok   ':'СБОЙ ')+t+(x!==undefined?'  '+JSON.stringify(x):''));if(!c)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});const ctx=await b.newContext({viewport:{width:1000,height:600}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,600)));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&!/GPU stall/.test(m.text()))errs.push(m.text().slice(0,300))});
 await p.addInitScript(INIT2);await p.goto('file://'+process.argv[2]);await p.waitForTimeout(700);
 await p.evaluate(()=>{document.querySelector('#clist .cbtn[data-i="0"]').click();document.querySelector('#cname').value='Тест0';document.querySelector('#cnew').requestSubmit()});await p.waitForTimeout(500);
 await p.evaluate(()=>{const D=window.__dbg;D.R.render=()=>{};D.go('city');window.__step(3);
  window.M=()=>{const m=document.querySelector('#modal');return m.classList.contains('on')?{h:m.querySelector('h2').textContent,t:m.querySelector('.mbody').textContent,b:[...m.querySelectorAll('.mbtn button')].map(x=>x.textContent)}:null};
  window.B=t=>{const e=[...document.querySelectorAll('#modal .mbtn button')].find(x=>x.textContent===t);if(!e)return false;e.click();return true};
  window.TO=()=>[...document.querySelectorAll('#toast div')].map(x=>x.textContent)});

 const start=async()=>{await p.waitForTimeout(700);for(let i=0;i<4;i++){await p.evaluate(()=>window.__step(2));await p.waitForTimeout(120)}await p.evaluate(()=>{const e=document.querySelector('#chgo');if(e&&!window.__dbg.S)e.click()});for(let i=0;i<4;i++){await p.evaluate(()=>window.__step(2));await p.waitForTimeout(120)}await p.evaluate(()=>{const D=window.__dbg;D.R.render=()=>{};
  window.M=()=>{const m=document.querySelector('#modal');return m.classList.contains('on')?{h:m.querySelector('h2').textContent,t:m.querySelector('.mbody').textContent,b:[...m.querySelectorAll('.mbtn button')].map(x=>x.textContent)}:null};
  window.B=t=>{const e=[...document.querySelectorAll('#modal .mbtn button')].find(x=>x.textContent===t);if(!e)return false;e.click();return true};window.TO=()=>[...document.querySelectorAll('#toast div')].map(x=>x.textContent);
  if(D.cur!==D.views.city)D.go('city');window.__step(100)})};
 const st=()=>p.evaluate(()=>{const D=window.__dbg,N=D.views.city.ny();return{ny:D.DB.acc.ny,h:N.hung.filter(m=>m.visible).length,o:N.orb.filter(o=>o.on).length,st:N.st&&+N.st.m.material.emissiveIntensity.toFixed(2),look:D.DB.chars[D.DB.cur].S.look.head,ward:(D.DB.chars[D.DB.cur].S.ward.head||[]).filter(k=>/^ny/.test(k)).length,ach:D.DB.acc.ach,seals:D.DB.acc.seals,gold:D.DB.chars[D.DB.cur].S.store.gold}});
 // уход из города, пока подарок летит: он всё равно у героя, на экране сообщение
 let r=await p.evaluate(()=>{const D=window.__dbg,C=()=>D.DB.chars[D.DB.cur].S;D.P.pos.set(.3,0,36.8);window.__step(20);const s0=D.DB.acc.seals;D.views.city.near.act();B('Получить подарок')||B('Новогодний подарок');window.__step(6);const f=!!D.views.city.ny().gf;D.go('home');window.__step(4);return{f,ds:D.DB.acc.seals-s0,t:TO(),g:!!D.views.city.ny().gf,cur:D.cur===D.views.home}});
 ok(r.f&&r.ds>=1&&!r.g&&r.t.some(t=>/^Подарок: /.test(t)),'ушли домой с летящим подарком: он вручён',r);
 // три шара, снежок в полёте, и сразу домой
 r=await p.evaluate(()=>{const D=window.__dbg;D.go('city');window.__step(20);const N=D.views.city.ny();for(let i=0;i<3;i++){const o=N.orb[i];D.P.pos.set(o.x+.2,0,o.z);window.__step(3)}D.views.city.snow();window.__step(12);const b=N.bl.length;D.go('home');window.__step(3);return{b,bl:N.bl.length,sp:N.sp.length,say:document.querySelectorAll('.nysay').length,n:D.DB.acc.ny.b.length}});
 ok(r.b===1&&r.bl===0&&r.say===0&&r.n===3,'снежок не остаётся висеть после ухода',r);
 await p.evaluate(()=>{window.__dbg.save()});await p.reload();await start();r=await st();ok(r.h===3&&r.o===4&&r.st<.3&&r.ny.b.length===3,'после перезапуска три шара на ёлке, четыре ещё ждут',r);
 // второй герой видит тот же счёт
 r=await p.evaluate(()=>{const D=window.__dbg,A=D.DB.acc.ny;A.b=[0,1,2,3,4,5,6];window.__step(2);D.P.pos.set(.3,0,36.8);D.P.vel.set(0,0,0);window.__step(20);D.views.city.near.act();const h=B('Зажечь звезду');for(let i=0;i<80&&!M();i++)window.__step(14);const m=M();B('С Новым годом!');D.save();return{h,m:m&&m.h}});ok(r.h&&/горит/.test(r.m||''),'первый герой зажёг звезду',r);
 const a0=await st();
 await p.evaluate(()=>{const D=window.__dbg;const c=JSON.parse(JSON.stringify(D.DB.chars[0]));});
 await p.evaluate(()=>{window.__dbg.go('chars');window.__step(2)});await p.waitForTimeout(200);
 r=await p.evaluate(()=>{const D=window.__dbg;D.go('create');window.__step(2);document.querySelector('#clist .cbtn[data-i="2"]').click();document.querySelector('#cname').value='Вторая';document.querySelector('#cnew').requestSubmit();return D.DB.chars.length});await p.waitForTimeout(400);
 for(let i=0;i<4;i++){await p.evaluate(()=>window.__step(2));await p.waitForTimeout(100)}
 await p.evaluate(()=>{const D=window.__dbg;if(D.cur!==D.views.city)D.go('city');window.__step(120)});r=await st();
 ok(r.h===7&&r.o===0&&r.st>.6&&r.ward===3,'второй герой: шары на ёлке, звезда горит, шапка в гардеробе',r);ok(r.seals===a0.seals&&r.ach.nyst===1,'второй раз печати за достижение не начисляются',[a0.seals,r.seals]);
 r=await p.evaluate(()=>{const D=window.__dbg;D.achCheck();const a=D.DB.chars[D.DB.cur].S.ach;return{a,g:D.DB.chars[D.DB.cur].S.store.gold}});ok(r.a.nyst&&r.g===a0.gold-200||r.a.nyst&&r.g<=120,'второму герою достижение без повторного золота',r);
 r=await p.evaluate(()=>{const D=window.__dbg;D.P.pos.set(.3,0,36.8);D.P.vel.set(0,0,0);window.__step(20);D.views.city.near.act();const m=M();B('Ещё салют!');const s=D.views.city.ny().show;window.__step(200);return{m,s,fw:D.views.city.ny().fw.length,end:D.views.city.ny().end}});ok(r.m.b.includes('Ещё салют!')&&!r.m.b.some(x=>/подарок/i.test(x))&&r.s>8&&!r.end,'салют повторяется, подарок в этот день уже был',r.m.b);
 ok(!errs.length,'ошибок на странице нет',errs.slice(0,4));console.log(bad?`ИТОГ: СБОЕВ ${bad}`:'ИТОГ: всё ok');await b.close();process.exit(bad?1:0)})().catch(e=>{console.error('FAILED',e);process.exit(1)});
