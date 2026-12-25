// ny1.js <page>: что происходит с камерой и праздничным состоянием у ёлки
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs');
const INIT=fs.readFileSync('/tmp/qa/town/town.js','utf8').match(/const INIT = `([\s\S]*?)`;/)[1].replace(/\$\{NIGHT \?[^\n]*\n/,'\n').replace("'${gfx}'","'low'").replace('${NIGHT}','false');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await (await b.newContext({viewport:{width:900,height:520}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.text().slice(0,300))});
 await p.addInitScript(INIT);await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);
 await p.evaluate(()=>{document.querySelector('#clist .cbtn[data-i="0"]').click();document.querySelector('#cname').value='Тест0';document.querySelector('#cnew').requestSubmit()});await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const D=window.__dbg;D.R.render=()=>{};D.go('city');window.__step(3);D.P.pos.set(.4,0,37.4);const out=[];for(let i=0;i<5;i++){window.__step(40);const o=D.views.city.__off;const q=D.views.city.ny();out.push([o.x,+o.y.toFixed(2),+o.z.toFixed(2),D.P.pos.x.toFixed(2),D.P.pos.z.toFixed(2),document.body.className,q.cam,q.gl,q.orb.length,q.hung.length,q.hung.map(m=>m.visible).join()])}return out});
 console.log(r.map(x=>JSON.stringify(x)).join('\n'));console.log(JSON.stringify(errs.slice(0,5)));await b.close()})().catch(e=>{console.error('FAILED',e);process.exit(1)});
