// ===== Вход в подземелье без свитка возврата: игра переспрашивает =====
const SCRP=40;
function runGo(fn){if(!S)return;if((S.store.scroll||0)>0){fn();return}const g=gold();
 modal('Точно идти без свитка возврата?',`<p>Свиток в любой момент вернёт героя домой вместе с добычей. Без него из подземелья выводят только портал на 5-м этаже и победа над боссом.</p><p>Погибший герой теряет всю добычу похода.</p>${g<SCRP?`<p class="sm dim">Свиток стоит ${SCRP} золота, у вас ${g}. Его продаёт лавочница Ута.</p>`:''}`,
  [['Да, без свитка',fn],...(g>=SCRP?[[`Купить свиток за ${SCRP} золота`,()=>{S.store.gold-=SCRP;S.store.scroll=(S.store.scroll||0)+1;sfx('coin');toast('Свиток возврата с вами. В подземелье он на клавише (R)');save();fn()}]]:[]),['Отмена',null,'ghost']])}

// ===== Первые шаги нового игрока: что делать сейчас, стрелка к цели и награда =====
// t: что сделать, d: пояснение, city и home: где цель, ok: шаг уже сделан
const FSST=()=>views.home.spot('stone'),FSPO=()=>views.city.spot('portal'),fsNeed=n=>DB.acc.seals>=n?`Стоит ${n} ${plS(n)}, у вас ${DB.acc.seals}`:`Нужно ${n} ${plS(n)}, у вас ${DB.acc.seals}. Печати дают задания и новые этажи`;
const FSL=[
 {t:'Поговорите с Вестой',d:'Хранительница очага ждёт у южных ворот',city:()=>views.city.spot('hearth'),ok:()=>S.fsv},
 {t:'Выучите кулинарию у Бруно',d:'Он держит таверну. Учёба стоит 30 золота',city:()=>views.city.spot('tavern'),ok:()=>hasProf('cook')},
 {t:'Вернитесь домой через портал',d:'Он стоит у южных ворот, рядом с Вестой',ok:()=>cur===views.home},
 {t:'Купите огород',get d(){return fsNeed(HOMEB.g1[1])},home:()=>views.home.spot('g1'),ok:()=>own('g1')||own('g2')||own('g3')},
 {t:'Посадите редис на грядке',d:'Он вырастет за две с половиной минуты',home:()=>views.home.spot('bed'),ok:()=>S.fsp||(S.beds||[]).some(t=>t>=0)&&(S.fsp=1)},
 {t:'Купите костёр',get d(){return fsNeed(HOMEB.cook[1])},home:()=>views.home.spot('cook'),ok:()=>own('cook')},
 {t:'Приготовьте мясо на костре',d:'Снимите его, когда метка в зелёной зоне',home:()=>views.home.spot('fire'),ok:()=>(S.xp.cook||0)>0},
 {t:'Отправляйтесь в подземелье',get d(){return cur===views.home?'Камень телепорта перенесёт в город':'Портал у южных ворот ведёт в пещеры'},home:FSST,ok:()=>cur===views.dungeon}];
let FST=0,FSK='',FSA=null,FSW=null,FSG=null;
const fsOn=()=>!!(S&&S.fs>=0&&!S.fsh&&S.fs<FSL.length);
function fsDone(){FST=0}
function fsAim(){if(!fsOn()||!cur||!cur.walk||cur===views.dungeon)return null;const q=FSL[S.fs];try{return cur===views.city?(q.city||FSPO)():(q.home||FSST)()}catch(e){return null}}
function fsEnd(){if(DB.acc.fs){toast('Первые шаги пройдены');return}DB.acc.fs=1;addSeals(10,'первые шаги пройдены')}
function fsTick(dt){const el=$('#fsb');if(!el)return;FST-=dt;
 if(FST<=0){FST=.25;if(cur&&cur.walk&&S&&S.fs>=0&&S.fs<FSL.length){let n=S.fs;while(n<FSL.length&&FSL[n].ok())n++;if(n!==S.fs){S.fs=n;if(!S.fsh)sfx('quest');if(n>=FSL.length)fsEnd();save()}}
  const on=fsOn()&&!!cur&&!!cur.walk&&cur!==views.dungeon,q=on?FSL[S.fs]:null,k=on?S.fs+q.d:'';if(k!==FSK){FSK=k;el.hidden=!on;document.body.classList.toggle('fson',on);if(on){el.innerHTML=`<b>Первые шаги<span>${S.fs+1} из ${FSL.length}</span></b><p>${q.t}</p><i>${q.d}</i><div>${FSL.map((_,i)=>`<u class="${i<S.fs?'ok':i===S.fs?'on':''}"></u>`).join('')}</div><button aria-label="Скрыть подсказки">✕</button>`;el.classList.remove('nw');void el.offsetWidth;el.classList.add('nw');
    el.querySelector('button').onclick=()=>modal('Скрыть подсказки?','<p>Вернуть их можно у хранительницы Весты: она стоит у южных ворот столицы.</p>',[['Скрыть',()=>{S.fsh=1;save();FST=0}],['Оставить',null,'ghost']])}}
  FSA=on?fsAim():null;FSW=FSA&&cur.way?cur.way(FSA):null}
 fsArrow(dt)}
// золотая стрелка над целью и три уголка под ногами героя: куда идти
function fsArrow(dt){if(!FSA){if(FSG&&FSG.g.parent)FSG.g.parent.remove(FSG.g);return}
 if(!FSG){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({vertexColors:true,depthTest:false,transparent:true,fog:false}),m2=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false,fog:false});m.color.setScalar(1);
  const v=VB();v.b(-1,4,-1,2,4,2,0xffd860).b(-3,3,-1,6,1,2,0xffc23a).b(-2,2,-1,4,1,2,0xffb02a).b(-1,1,-1,2,1,2,0xff9a1a);const top=vmesh(v,m,1/9);top.renderOrder=55;top.castShadow=false;const w=VB();for(let i=0;i<4;i++)for(const s of[0,1])w.b(s?i:-i-1,0,-i,1,1,2,0xffd860);const cg=[0,1,2].map(()=>{const c=vmesh(w,m2,1/9);c.castShadow=false;c.scale.y=.25;c.renderOrder=3;g.add(c);return c});
  g.add(top);g.userData.dyn=1;FSG={g,top,cg,t:0}}
 const G=FSG,sc=cur.sc;if(G.g.parent!==sc)sc.add(G.g);G.t+=dt;const[x,z,h]=FSA,gy=(px,pz)=>typeof groundH==='function'?groundH(px,pz)||0:0;G.top.position.set(x,gy(x,z)+h+Math.abs(Math.sin(G.t*3.2))*.32,z);G.top.rotation.y+=dt*1.8;
 const w=FSW||FSA,dx=w[0]-P.pos.x,dz=w[1]-P.pos.z,l=Math.hypot(dx,dz),far=Math.hypot(x-P.pos.x,z-P.pos.z)>3.2&&l>.8;for(let i=0;i<3;i++){const c=G.cg[i];c.visible=far;if(!far)continue;const q=(G.t*.9+i/3)%1,r=1.05+q*1.5,px=P.pos.x+dx/l*r,pz=P.pos.z+dz/l*r,s=Math.sin(q*PI);c.position.set(px,Math.max(gy(px,pz),gy(P.pos.x,P.pos.z))+.06,pz);c.rotation.y=Math.atan2(dx,dz);c.scale.set(.55+.45*s,.25,.55+.45*s)}}
// отметка цели на круглых картах: если цель далеко, звезда стоит у края
function fsMark(x,px,pz,W,pts){if(!FSA||!S||!FSL[S.fs])return;const a=px(FSA[0])-W/2,b=pz(FSA[1])-W/2,L=Math.hypot(a,b),m=W/2-12,q=L>m?m/L:1,X=W/2+a*q,Y=W/2+b*q,r=6.5+Math.sin(performance.now()/220)*1.2;x.beginPath();for(let i=0;i<10;i++){const t=i*PI/5-PI/2,d=i%2?r*.46:r;x[i?'lineTo':'moveTo'](X+Math.cos(t)*d,Y+Math.sin(t)*d)}x.closePath();x.fillStyle='#ffe27a';x.strokeStyle='#5a2a00';x.lineWidth=2;x.stroke();x.fill();if(pts)pts.unshift({x:X,y:Y,r:9,t:'Первые шаги: '+FSL[S.fs].t.toLowerCase()})}

// ===== Печати за дела дня и достижения: одни на всех героев =====
// за вход одна печать в день, за ежедневные задания по две, до трёх заданий в день
function daySeal(k,test){const a=DB.acc,d=dayKey();if(!a.dd||a.dd.d!==d){if(test)return k==='l'?1:2;a.dd={d,n:0,l:0}}if(k==='l'){if(a.dd.l)return 0;if(!test)a.dd.l=1;return 1}if(a.dd.n>=3)return 0;if(!test)a.dd.n++;return 2}
const ASL={k1:1,k100:3,k1000:10,f10:5,f30:8,f50:12,f80:20,b1:3,b5:8,ball:20,h1:10,g50:2,g500:8,c10:3,c100:10,l5:2,l10:5,l20:12,m1000:3,p2:2,z5:3,dl7:5};
// первый вход в дом после перехода на печати: что изменилось
function helloOld(){const n=DB.acc.seals;delete DB.acc.hello;save();modal('Двор теперь покупается за печати',`<p>Огороды, загоны, костёр и верстаки можно купить у табличек «Продаётся». Платят <b>печатями очага</b> ${SEAL}, они общие для всех ваших героев.</p><p>Вы ничего не потеряли: всё, чем пользовались ваши герои, уже стоит.${n?` А на остальное у вас есть <b>${n}</b> ${plS(n)}.`:''}</p>`,[['Осмотреть двор',null],['Где взять печати',()=>sealsInfo(),'ghost']])}
