// лист иконок: node iconsheet.js <page> <out>
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:760}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.setContent('<body style="background:#2a2236;color:#eee;font:13px sans-serif;margin:12px"><div id=o style="display:grid;grid-template-columns:repeat(11,1fr);gap:8px"></div></body>');
await p.addScriptTag({content:`const hexs=c=>'#'+c.toString(16).padStart(6,'0');const sd=(c,k)=>{const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return f(c>>16&255)<<16|f(c>>8&255)<<8|f(c&255)};const PLANTS={},RES={};`+require('fs').readFileSync('/tmp/qa/town/src43/icons.js','utf8')+`
const o=document.getElementById('o');const add=(n,h)=>{o.insertAdjacentHTML('beforeend','<div style="text-align:center;background:#1b1624;border:1px solid #3a3046;border-radius:8px;padding:6px">'+h.replace('<img','<img style="width:64px;height:64px;image-rendering:pixelated"')+'<br>'+n+'</div>')};
const CO={seed:0xff8a2a,ore:0xc8743a,spore:0x7affd0,wing:0x7a6a8a,gel:0x6ad07a,potion:0xff4a6a,hide:0x9b6b45};
for(const k of Object.keys(PXI).slice(0,27))add(k,pxImg(k,CO[k]));for(const k in DISHPX)add(k,dishIc(k));
for(const k in PXI){const L=PXI[k].split('|');if(L.length!==14||L.some(r=>r.length!==14))console.log('BAD',k,L.length,L.map(r=>r.length).join())}`});
p.on('console',m=>console.log(m.text()));await p.waitForTimeout(200);
const bad=await p.evaluate(()=>{const r=[];for(const k in PXI){const L=PXI[k].split('|');if(L.length!==14||L.some(r=>r.length!==14))r.push(k+':'+L.length+':'+L.map(r=>r.length).join())}return r});console.log('bad',bad,er);
await p.screenshot({path:process.argv[2]||'/tmp/qa/town/icons.png'});await b.close()})()
