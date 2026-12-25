// ny4.js <page>: испорченная запись праздника приводится в порядок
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
 // порча записи
 const cases=[['строка','"abc"'],['массив','[1,2]'],['мусор внутри','{"y":"x","g":5,"b":[0,0,9,"1",2,-1,1.5],"s":"да","d":{},"h":1,"q":"zz"}'],['другой год','{"y":2020,"g":"2020-1-1","b":[0,1,2,3,4,5,6],"s":1,"d":1,"h":1,"q":{"d":"2020-1-1","n":8,"g":1}}'],['нет записи','null']];
 for(const[n,v]of cases){await p.evaluate(v=>{window.__dbg.save();const d=JSON.parse(localStorage.getItem('dungeons.v2'));d.acc.ny=JSON.parse(v);window.__k=JSON.stringify(d);Storage.prototype.setItem.call(localStorage,'dungeons.v2',window.__k);Storage.prototype.setItem=function(){}},v);await p.reload();await start();r=await st();
  const want=n==='мусор внутри'?r.ny.b.length===0&&r.ny.h===1:n==='другой год'?r.ny.b.length===0&&r.ny.d===0&&r.ny.h===1&&r.ny.y>2020:r.ny.b.length===0&&r.ny.h===0;ok(want&&r.h===0&&r.o===7&&r.st<.3,'запись испорчена: '+n,r.ny)}
 ok(!errs.length,'ошибок на странице нет',errs.slice(0,4));console.log(bad?`ИТОГ: СБОЕВ ${bad}`:'ИТОГ: всё ok');await b.close();process.exit(bad?1:0)})().catch(e=>{console.error('FAILED',e);process.exit(1)});
