// кнопка «Назад» и Escape: node back.js <page>
const { chromium } = require('/opt/node22/lib/node_modules/playwright');const page=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});try{const c=await b.newContext({viewport:{width:800,height:360},hasTouch:true,isMobile:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,300)));
await p.addInitScript(`try{localStorage.setItem('dungeons.set',JSON.stringify({gfx:'low',daynight:true}))}catch(e){};let T=0;const q=[];performance.now=()=>T;window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.__step=(n,ms)=>{for(let i=0;i<n;i++){T+=ms||33;const a=q.splice(0);for(const f of a)f(T)}}`);
await p.goto('file://'+page);await p.waitForTimeout(700);const r=(n,v)=>console.log((v?'ok  ':'ПЛОХО ')+n);
const bk=()=>p.evaluate(()=>window.dgBack());const on=q=>p.evaluate(q=>{const e=document.querySelector(q);return !!e&&e.classList.contains('on')},q);
await p.evaluate(()=>{document.querySelector('#cname').focus()});r('поле имени: клавиатура закрывается, игра остаётся',await bk()===1&&await p.evaluate(()=>document.activeElement.tagName!=='INPUT'));
await p.evaluate(()=>{document.querySelector('#cname').value='Тест';document.querySelector('#cnew').requestSubmit()});await p.waitForTimeout(300);await p.evaluate(()=>__step(20));
r('первое нажатие показывает подсказку',await bk()===1&&await p.evaluate(()=>document.querySelector('#toast').textContent.includes('ещё раз')));r('второе сворачивает',await bk()===0);
await p.waitForTimeout(2600);
await p.evaluate(()=>document.querySelector('#mtog').click());r('меню закрывается',await bk()===1&&!await p.evaluate(()=>document.body.classList.contains('mopen')));
await p.evaluate(()=>document.querySelector('#mbag').click());const i0=await on('#inv');r('инвентарь закрывается',i0&&await bk()===1&&!await on('#inv'));
await p.evaluate(()=>document.querySelector('#mset')&&document.querySelector('#mset').click());let m0=await on('#modal');if(!m0){await p.evaluate(()=>{const e=[...document.querySelectorAll('#micro button')].find(x=>/астрой/.test(x.title+x.getAttribute('aria-label')));e&&e.click()});m0=await on('#modal')}
if(m0){r('в настройках видна версия',await p.evaluate(()=>/Версия игры: \d+/.test(document.querySelector('#modal').textContent)));await p.screenshot({path:'back_set.png'})}r('настройки закрываются',m0&&await bk()===1&&!await on('#modal'));
if(await p.evaluate(()=>!!window.__dbg)){await p.evaluate(()=>{const D=__dbg;D.go('dungeon',1);__step(10);D.views.dungeon.__hurt(99999)});await p.waitForTimeout(1400);await p.evaluate(()=>__step(20));const d0=await on('#modal');const t=await p.evaluate(()=>document.querySelector('#modal h2').textContent);
 await p.keyboard.press('Escape');r('окно смерти ('+t+') не закрывается Escape',d0&&await on('#modal'));r('и кнопкой «Назад» тоже',await bk()===1&&await on('#modal'));
 await p.evaluate(()=>{document.querySelector('#modal .mbtn button').click();__step(20)});r('кнопка в окне смерти работает',!await on('#modal'));
 await p.evaluate(()=>{const D=__dbg;D.go('city');__step(10);bmOpen_()});r('большая карта закрывается',await on('#bigmap')&&await bk()===1&&!await on('#bigmap'));
 await p.evaluate(()=>{__dbg.go('prof');});r('из профессий назад туда, где был герой',await bk()===1&&await p.evaluate(()=>__dbg.cur===__dbg.views.city))}
console.log('ошибки:',errs.length?errs.join('\n'):'нет')}finally{await b.close()}})().catch(e=>{console.error('FAILED',e.stack||e);process.exit(1)});
