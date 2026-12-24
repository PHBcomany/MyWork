// раскадровка прыжка и ходьбы: node jump.js <page> <out.png> <mode: stand|run|walk> [класс 0..] [frames через запятую] [вид: side|front]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const {execFileSync}=require('child_process');
const [,,page,out,mode='stand',cls='0',frames='0,3,6,9,13,17,21,25,29,33,37,42',view='side']=process.argv;
const INIT=`(()=>{try{localStorage.setItem('dungeons.set',JSON.stringify({gfx:'low',daynight:false}))}catch(e){}let T=0;const q=[];let s=20241224;Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};performance.now=()=>T;window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};window.__step=(n=1)=>{for(let k=0;k<n;k++){T+=1000/60;const c=q.splice(0);for(const cb of c)cb(T)}}})();`;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});try{const p=await (await b.newContext({viewport:{width:300,height:300}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,300)));await p.addInitScript(INIT);await p.goto('file://'+page);await p.waitForTimeout(800);
await p.evaluate(c=>{document.querySelector('#clist .cbtn[data-i="'+c+'"]').click();document.querySelector('#cname').value='Т';document.querySelector('#cnew').requestSubmit()},cls);await p.waitForTimeout(500);
await p.addStyleTag({content:'body *{visibility:hidden!important}.__main{visibility:visible!important}'});await p.evaluate(()=>window.__dbg.R.domElement.classList.add('__main'));
await p.evaluate(([mode,view])=>{const D=window.__dbg;D.__rr=D.R.render.bind(D.R);D.R.render=()=>{};D.go('city');window.__step(2);const o=D.views.city.__off||window.__cityOff;if(view==='side')o.set(7.4,1.5,0);else o.set(0,2.2,7);D.P.pos.set(0,0,52);D.P.face=0;for(const n of D.views.city.__npcs())n.m.visible=false;window.__step(200)},[mode,view]);
const fr=frames.split(',').map(Number),files=[];
const key=(t,c)=>p.evaluate(([t,c])=>window.dispatchEvent(new KeyboardEvent(t,{code:c,key:c==='Space'?' ':c.slice(-1).toLowerCase(),bubbles:true})),[t,c]);
if(mode!=='stand'){await key('keydown','KeyS');if(mode==='walk')await p.evaluate(()=>{window.__walk=.45});await p.evaluate(()=>window.__step(50))}
if(mode==='roll')await key('keydown','ShiftLeft');else if(mode!=='walk')await key('keydown','Space');let cur=0;for(const f of fr){await p.evaluate(n=>{const D=window.__dbg;if(n>1)window.__step(n-1);D.R.render=(s,c)=>D.__rr(s,c);window.__step(1);D.R.getContext().finish();D.R.render=()=>{}},Math.max(1,f-cur));if(f===fr[0]&&mode!=='walk')await key('keyup','Space');cur=Math.max(f,cur+1);const fn=out.replace('.png','_'+f+'.png');await p.screenshot({path:fn,timeout:60000});files.push(fn)}
console.log('errs',errs.slice(0,3));execFileSync('python3',['-c',`import sys
from PIL import Image
fs=sys.argv[2:];n=len(fs);c=6;W=300
im=Image.new('RGB',(W*c,W*((n+c-1)//c)))
for i,f in enumerate(fs): im.paste(Image.open(f).convert('RGB'),((i%c)*W,(i//c)*W))
im.save(sys.argv[1])
import os
for f in fs: os.remove(f)`,out,...files])}finally{await b.close()}})().catch(e=>{console.error('FAILED',e.stack||e);process.exit(1)});
