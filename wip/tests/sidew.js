// sidew.js <page> [сколько] : герой сам обходит небольшие помехи в столице и во дворе; не попадает внутрь предметов, не дрожит, у широкой стены стоит
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const [,,page='/tmp/qa/town/now49.html',cnt='260']=process.argv;
const INIT=fs.readFileSync('/tmp/qa/town/town.js','utf8').match(/const INIT = `([\s\S]*?)`;/)[1].replace(/\$\{NIGHT \?[^\n]*\n/,'\n').replace("'${gfx}'","'low'").replace('${NIGHT}','false');
let bad=0;const ok=(c,t)=>{console.log((c?'  ok ':'ПЛОХО ')+t);if(!c)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await (await b.newContext({viewport:{width:640,height:360}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,400)));await p.addInitScript(INIT);await p.goto('file://'+page);await p.waitForTimeout(700);
 await p.evaluate(()=>{document.querySelector('#clist .cbtn[data-i="0"]').click();document.querySelector('#cname').value='Тест0';document.querySelector('#cnew').requestSubmit()});await p.waitForTimeout(400);
 const R=await p.evaluate(n=>{const D=window.__dbg,P=D.P,O={};D.R.render=()=>{};
  const key=(a,on)=>{for(const k of a)dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:k,key:k,bubbles:true}))};
  const DIR=[['KeyW'],['KeyS'],['KeyA'],['KeyD'],['KeyW','KeyA'],['KeyW','KeyD'],['KeyS','KeyA'],['KeyS','KeyD']],VEC=[[0,-1],[0,1],[-1,0],[1,0],[-.707,-.707],[.707,-.707],[-.707,.707],[.707,.707]];
  // прогулка: t секунд в одну сторону
  const walk=(V,bl,x,z,k,t)=>{P.pos.set(x,0,z);P.vel.set(0,0,0);P.wt=0;window.__step(2);P.pos.set(x,0,z);key(DIR[k],1);let len=0,still=0,inn=0,fast=0,flip=0,pd=[0,0],stop=null;let px=P.pos.x,pz=P.pos.z;for(let i=0;i<t*60;i++){window.__step(1);const dx=P.pos.x-px,dz=P.pos.z-pz,l=Math.hypot(dx,dz);len+=l;if(l>.2)fast++;if(l<.004&&i>20){still++;if(still===20&&!stop)stop=[+P.pos.x.toFixed(2),+P.pos.z.toFixed(2)]}else if(l>.02)still=0;if(l>.02&&pd[2]>.02&&(dx*pd[0]+dz*pd[1])<-.3*l*pd[2])flip++;pd=[dx,dz,l];if(bl(P.pos.x,P.pos.z))inn++;px=P.pos.x;pz=P.pos.z}key(DIR[k],0);window.__step(4);return{x:+P.pos.x.toFixed(2),z:+P.pos.z.toFixed(2),len:+len.toFixed(1),inn,fast,flip,stop}};
  D.go('city');window.__step(3);const C=D.cur,cb=C.blocked,I=C.info();
  O.lane=[-1.9,0,3.2].map(x=>[x,walk(C,cb,x,79,0,8.4)]);
  // прямо на каждый круглый предмет с четырёх сторон: герой должен оказаться за ним
  const near=(x,z)=>C.inter().some(i=>cb(i.p.x,i.p.z)&&Math.hypot(i.p.x-x,i.p.z-z)<1.9);
  let T=0,G=0;const no=[];for(const c of I.cC){if(c[2]>.85||near(c[0],c[1]))continue;for(let k=0;k<4;k++){const v=VEC[k],R0=c[2]+.9,x=c[0]-v[0]*R0,z=c[1]-v[1]*R0;if(cb(x,z))continue;
    // есть ли за предметом свободное место и проход хотя бы с одной стороны
    const fx=c[0]+v[0]*(c[2]+.75),fz=c[1]+v[1]*(c[2]+.75);if(cb(fx,fz))continue;const side=q=>{for(let a=0;a<=12;a++){const w=Math.atan2(-v[1],-v[0])+q*a*Math.PI/12,X=c[0]+Math.cos(w)*(c[2]+.36),Z=c[1]+Math.sin(w)*(c[2]+.36);if(cb(X,Z))return false}return true};if(!side(1)&&!side(-1))continue;T++;const r=walk(C,cb,x,z,k,1.1),pr=(r.x-c[0])*v[0]+(r.z-c[1])*v[1];if(pr>c[2]+.2&&!r.inn&&!r.fast)G++;else no.push([c.map(q=>+q.toFixed(2)),k,r.x,r.z,r.inn,r.fast])}if(T>=n)break}
  O.round=[T,G,no.slice(0,12)];
  // случайные прогулки по столице
  let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;let W=0,inn=0,fast=0,flip=0,stops=0;const fl=[];for(let i=0;i<n;i++){const x=(rn()*2-1)*84,z=-88+rn()*168;if(cb(x,z))continue;const k=rn()*8|0,r=walk(C,cb,x,z,k,1.6);W++;inn+=r.inn;fast+=r.fast;flip+=r.flip;if(r.flip>1)fl.push([+x.toFixed(1),+z.toFixed(1),k,r.flip]);if(r.stop)stops++}
  O.rand=[W,inn,fast,flip,stops,fl.slice(0,8)];
  // широкая стена: герой стоит
  let wl=null;for(const r of I.cW){const w=r[1]-r[0];if(w<5||w>16)continue;const x=(r[0]+r[1])/2,z=r[3]+1;let free=1;for(let a=-2.6;a<=2.6;a+=.2)if(cb(x+a,r[3]+.45)||!cb(x+a,r[3]-.1))free=0;if(!free||near(x,r[3]))continue;const q=walk(C,cb,x,z,0,1);wl=[+x.toFixed(1),+r[3].toFixed(1),q.x,q.z];break}O.wall=wl;
  // двор
  D.go('home');window.__step(3);const H=D.cur,hb=H.blk;let hw=0,hi=0,hf=0,hs=0,hfl=0;const hl=[];for(let i=0;i<n;i++){const x=(rn()*2-1)*25,z=-11+rn()*39;if(hb(x,z))continue;const k=rn()*8|0,r=walk(H,hb,x,z,k,1.3);hw++;hi+=r.inn;hf+=r.fast;hfl+=r.flip;if(r.flip>1)hl.push([+x.toFixed(1),+z.toFixed(1),k,r.flip]);if(r.stop)hs++}O.home=[hw,hi,hf,hfl,hs,hl.slice(0,8)];return O},+cnt);
 for(const[x,r]of R.lane)ok(r.z<37.5,`от ворот прямо на север по дорожке x=${x}: пришёл в (${r.x}, ${r.z})`);
 ok(R.round[0]>10&&R.round[1]>=R.round[0]*.97,`прямо на круглый предмет: обошёл ${R.round[1]} из ${R.round[0]} ${JSON.stringify(R.round[2])}`);
 ok(R.rand[1]===0&&R.rand[2]===0,`прогулки по столице: ${R.rand[0]}, внутри предметов кадров ${R.rand[1]}, слишком быстрых ${R.rand[2]}, остановок ${R.rand[4]}`);
 ok(R.rand[3]<=R.rand[0]*.06,`дрожание в столице: ${R.rand[3]} ${JSON.stringify(R.rand[5])}`);
 ok(R.wall&&Math.abs(R.wall[2]-R.wall[0])<.2&&R.wall[3]<R.wall[1]+.6,`у широкой стены стоит: ${JSON.stringify(R.wall)}`);
 ok(R.home[1]===0&&R.home[2]===0,`прогулки по двору: ${R.home[0]}, внутри предметов кадров ${R.home[1]}, слишком быстрых ${R.home[2]}, остановок ${R.home[4]}`);
 ok(R.home[3]<=R.home[0]*.06,`дрожание во дворе: ${R.home[3]} ${JSON.stringify(R.home[5])}`);
 ok(!errs.length,'ошибок нет '+JSON.stringify(errs.slice(0,2)));await b.close();console.log(bad?'ПЛОХО: '+bad:'всё хорошо');process.exit(bad?1:0)})().catch(e=>{console.error('СБОЙ',e);process.exit(1)});
