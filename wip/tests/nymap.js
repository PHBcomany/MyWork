// nymap.js <page> <префикс> : большая карта столицы в праздник: круги поиска, легенда, метки; на компьютере и телефоне
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const [,,page,out]=process.argv;
const INIT=fs.readFileSync('/tmp/qa/town/town.js','utf8').match(/const INIT = `([\s\S]*?)`;/)[1].replace(/\$\{NIGHT \?[^\n]*\n/,'\n').replace("'${gfx}'","'low'").replace('${NIGHT}','false');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const errs=[];
 for(const[n,o]of[['pc',{viewport:{width:1280,height:720}}],['ph',{viewport:{width:852,height:393},hasTouch:true,isMobile:true,deviceScaleFactor:2}]]){const p=await (await b.newContext(o)).newPage();p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,400)));await p.addInitScript(INIT);await p.goto('file://'+page);await p.waitForTimeout(700);
  await p.evaluate(()=>{document.querySelector('#clist .cbtn[data-i="0"]').click();document.querySelector('#cname').value='Тест0';document.querySelector('#cnew').requestSubmit()});await p.waitForTimeout(400);await p.addStyleTag({content:'*{transition:none!important;animation:none!important}#fsteps,#fst{display:none!important}'});
  await p.evaluate(()=>{const D=window.__dbg;D.__rr=D.R.render.bind(D.R);D.R.render=()=>{};D.go('city');window.__step(3);const q=D.DB.acc.ny;q.s=1;q.b=[5,6];D.P.pos.set(-20,0,47);window.__step(30)});
  await p.evaluate(()=>{const D=window.__dbg;D.R.render=(s,c)=>D.__rr(s,c);window.__step(1);D.R.getContext().finish();D.R.render=()=>{}});await p.waitForTimeout(250);await p.evaluate(()=>window.__step(2));await p.screenshot({path:`${out}_${n}0.jpg`,type:'jpeg',quality:88,timeout:90000});
  await p.keyboard.press('m');await p.waitForTimeout(500);await p.evaluate(()=>window.__step(4));await p.waitForTimeout(300);await p.evaluate(()=>window.__step(4));await p.screenshot({path:`${out}_${n}1.jpg`,type:'jpeg',quality:88,timeout:90000});
  if(n==='pc'){await p.mouse.move(420,380);for(let i=0;i<4;i++){await p.mouse.wheel(0,-240);await p.waitForTimeout(60)}await p.evaluate(()=>window.__step(6));await p.waitForTimeout(200);await p.screenshot({path:`${out}_${n}2.jpg`,type:'jpeg',quality:88})}
  await p.context().close()}
 console.log(JSON.stringify(errs));await b.close()})().catch(e=>{console.error('FAILED',e);process.exit(1)});
