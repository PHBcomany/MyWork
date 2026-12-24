// значок игры: рыцарь перед порталом. fg.png (рыцарь на прозрачном), bg.png (портал)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const page='/tmp/qa/town/now.html';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});try{const p=await (await b.newContext({viewport:{width:900,height:600}})).newPage();p.on('pageerror',e=>console.log('ERR',String(e.stack||e).slice(0,400)));
await p.addInitScript(`window.requestAnimationFrame=cb=>{(window.__q=window.__q||[]).push(cb);return 1};`);await p.goto('file://'+page);await p.waitForTimeout(700);
await p.evaluate(()=>{document.querySelector('#clist .cbtn[data-i="0"]').click();document.querySelector('#cname').value='Т';document.querySelector('#cnew').requestSubmit()});await p.waitForTimeout(500);
await p.evaluate(()=>{const q=window.__q.splice(0);for(const c of q)c(performance.now())});
const shots=await p.evaluate(()=>{const D=window.__dbg,T=THREE,out={},EYEY=1.93,EYEZ=.245;
 const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(1536,1536);r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene();sc.add(new T.HemisphereLight(0xaeb8f0,0x241c38,.34));
 const key=new T.DirectionalLight(0xeef2ff,.7);key.position.set(3.4,4.6,4.2);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-2.5,right:2.5,top:3.5,bottom:-1.5,near:.1,far:20});key.shadow.bias=-.0012;sc.add(key);
 const rimL=new T.DirectionalLight(0x38d8ff,.75);rimL.position.set(-4,1.6,-1.2);sc.add(rimL);const rimR=new T.DirectionalLight(0x9060ff,.7);rimR.position.set(4,1.2,-3);sc.add(rimR);
 const g=D.npcModel('paladin',0,{hat:'helm',plume:0xd8283c,liv:'royal',steel:0xa9b4c6});for(let k=0;k<30;k++)D.animHero(g,.033,0,false);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.rotation.y=.42;sc.add(g);const H=g.userData.parts&&g.userData.parts.head||null;const hb=new T.Box3().setFromObject(g);out.keys=Object.keys(g.userData).join(',');{const V=hb.max.y/40.;out.V=V;const dk=new T.Mesh(new T.BoxGeometry(.46,.3,.02),new T.MeshBasicMaterial({color:0x07060e}));dk.position.set(0,EYEY,EYEZ);g.add(dk);for(const e of[-1,1]){const m=new T.Mesh(new T.BoxGeometry(.062,.055,.03),new T.MeshBasicMaterial({color:0x9ffcff}));m.position.set(e*.1,EYEY-.025,EYEZ+.02);g.add(m)}}
 const bx=new T.Box3().setFromObject(g);out.top=bx.max.y;
 const cam=new T.PerspectiveCamera(2*Math.atan(1.5*Math.tan(11*Math.PI/180))*180/Math.PI,1,.1,50);const Y=bx.max.y-.62;cam.position.set(0,Y+.12,4.1);cam.lookAt(0,Y,0);r.render(sc,cam);out.fg=r.domElement.toDataURL('image/png');
 // портал
 const c=document.createElement('canvas');c.width=c.height=1536;const x=c.getContext('2d');x.fillStyle='#0c0816';x.fillRect(0,0,1536,1536);x.translate(256,256);let gr=x.createRadialGradient(512,500,40,512,512,820);gr.addColorStop(0,'#3a2a6a');gr.addColorStop(.45,'#251a45');gr.addColorStop(1,'#0c0816');x.fillStyle=gr;x.fillRect(-256,-256,1536,1536);
 // камни арки
 const R0=402,N=22;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,a2=(i+1)/N*Math.PI*2-.02,k=[0,.12,-.08,.05,.16,-.04,.09][i%7];x.beginPath();x.arc(512,512,R0+88,a,a2);x.arc(512,512,R0,a2,a,true);x.closePath();const v=Math.round(74*(1+k)),lit=Math.max(0,Math.cos(a+Math.PI*.35));x.fillStyle=`rgb(${v+lit*34|0},${v*.92+lit*26|0},${v*1.18+lit*30|0})`;x.fill()}
 x.lineWidth=10;x.strokeStyle='#0c0816';x.beginPath();x.arc(512,512,R0+88,0,7);x.stroke();
 gr=x.createRadialGradient(512,512,30,512,512,R0);gr.addColorStop(0,'#e8ffff');gr.addColorStop(.28,'#7af6ff');gr.addColorStop(.62,'#2f9fe8');gr.addColorStop(1,'#3a2aa8');x.fillStyle=gr;x.beginPath();x.arc(512,512,R0,0,7);x.fill();
 x.save();x.beginPath();x.arc(512,512,R0,0,7);x.clip();x.globalCompositeOperation='lighter';x.lineCap='round';for(let k=0;k<5;k++){x.beginPath();for(let t=0;t<=1.001;t+=.02){const a=k/5*Math.PI*2+t*4.4,q=40+t*(R0-20);const X=512+Math.cos(a)*q,Y2=512+Math.sin(a)*q;t?x.lineTo(X,Y2):x.moveTo(X,Y2)}x.lineWidth=30;x.strokeStyle='rgba(120,240,255,.30)';x.stroke();x.lineWidth=10;x.strokeStyle='rgba(220,255,255,.35)';x.stroke()}x.restore();
 // свечение вокруг
 x.globalCompositeOperation='lighter';gr=x.createRadialGradient(512,512,R0-60,512,512,R0+240);gr.addColorStop(0,'rgba(60,200,255,.0)');gr.addColorStop(.28,'rgba(60,200,255,.34)');gr.addColorStop(1,'rgba(80,60,220,0)');x.fillStyle=gr;x.fillRect(-256,-256,1536,1536);
 out.bg=c.toDataURL('image/png');return out});
const fs=require('fs');for(const k of['fg','bg'])fs.writeFileSync('/tmp/icon/'+k+'.png',Buffer.from(shots[k].split(',')[1],'base64'));console.log('top',shots.top,shots.keys,shots.V)}finally{await b.close()}})().catch(e=>{console.error('FAILED',e.stack||e);process.exit(1)});
