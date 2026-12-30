# p_arnet.py <вход> <выход> : бой с друзьями на арене: сбор, приглашение, обмен состоянием
import sys,os,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d=Doc(sys.argv[1],'arnet')
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
pic='data:image/webp;base64,'+base64.b64encode(open(os.path.join(H,'arpic.webp'),'rb').read()).decode()
# одна картинка на весь стиль: переменная вместо двух копий
s=d.s; n=s.count('url('+pic+')'); assert n==1,n
d.s=s.replace('url('+pic+')','var(--arp)')
i=d.s.find('</style>'); d.s=d.s[:i]+':root{--arp:url('+pic+')}\n'+rd('arlob.css').replace('url(@PIC@)','var(--arp)')+d.s[i:]
# модуль сбора стоит рядом с окном арены
d.rep("function arnFr(){",rd('arlob.js')+"function arnFr(){")
# ---- сеть ----
d.rep("const vname=()=>cur===views.city?'city'","const vname=()=>ANON?'arena':cur===views.city?'city'")
d.rep("p.v=['city','home','dungeon'].includes(r.v)?r.v:'menu';","p.v=['city','home','dungeon','arena'].includes(r.v)?r.v:'menu';")
d.rep("p.evn=a[0];if(here)try{co.event(p,a)}catch(e){console.warn(e)}}","p.evn=a[0];if(here)try{co.event(p,a)}catch(e){console.warn(e)}else if(ANON&&CO.list.includes(p))try{views.arena.ev(p,a)}catch(e){console.warn(e)}}")
d.rep("function readG(r,p){readP(r,p);","function readG(r,p){readP(r,p);p.an=p.v==='arena'?views.arena.read(r.an):null;ARB.got(p,r.ar);")
d.rep("function party(now,dt){if(cur!==views.dungeon){","function party(now,dt){if(ANON&&views.arena.party())return;if(cur!==views.dungeon){")
d.rep("for(const p of gp.values()){if(dl&&CO.list.includes(p))place(p,dl,sd);","for(const p of gp.values()){if(ANON&&CO.list.includes(p))continue;if(dl&&CO.list.includes(p))place(p,dl,sd);")
d.rep("else{if(CO.hits.length)o.hits=CO.hits;o.to=CO.ow.peer}}}\n","else{if(CO.hits.length)o.hits=CO.hits;o.to=CO.ow.peer}}}\n   if(v==='arena'){const a=views.arena.out();if(a){o.an=a;o.q=++seq;if(CO.list.length&&CO.ev.length)o.ev=CO.ev}}{const a=ARB.net();if(a)o.ar=a}\n")
d.rep("try{TRD.tick()}catch(e){console.warn(e)}}","try{TRD.tick()}catch(e){console.warn(e)}try{ARB.tick()}catch(e){console.warn(e)}}")
d.rep("this.ev.push(a);if(this.ev.length>90)this.ev.shift();","this.ev.push(a);if(this.ev.length>(ANON?220:90))this.ev.shift();")
d.rep("const where=p=>p.v==='dungeon'?","const where=p=>p.v==='arena'?'сражается на арене':p.arh&&!p.arh.g?'собирает бой на арене':p.v==='dungeon'?")
d.rep("if(!r||!S||!cur||!cur.walk||P.dead||plan||p.aw)return;","if(!r||!S||!cur||!cur.walk||ANON||ARB.on||P.dead||plan||p.aw)return;")
d.rep("||!cur||!cur.walk||P.dead||plan||(card.kd==='go')===(cur===views.dungeon)","||!cur||!cur.walk||ANON||P.dead||plan||(card.kd==='go')===(cur===views.dungeon)")
d.rep("function follow1(p){if(!S||!p||!cur||!cur.walk)return;const r=run(p);","function follow1(p){if(!S||!p||!cur||!cur.walk||ANON)return;if(ARB.can(p)){closeModal();ARB.join(p);return}const r=run(p);")
d.rep("where(p),p.dead,p.aw,p.fk===CO.fk&&cur===views.dungeon,TRD.can(p)].join('|')","where(p),p.dead,p.aw,p.fk===CO.fk&&cur===views.dungeon,TRD.can(p),ARB.can(p)].join('|')")
d.rep("tr=TRD.can(p),go=r&&!same;return`","tr=TRD.can(p),ar=ARB.can(p),go=ar||r&&!same;return`")
d.rep(":tr?'рядом · обменяться':go?`Войти: этаж",":ar?'Зовёт на арену: войти':tr?'рядом · обменяться':go?`Войти: этаж")
d.rep("${run(p)&&!(cur===views.dungeon&&p.fk===CO.fk)||p.v==='city'&&cur===views.home?","${ARB.can(p)?`<button class=\"btn\" data-go=\"${esc(p.peer)}\">На арену</button>`:run(p)&&!(cur===views.dungeon&&p.fk===CO.fk)||p.v==='city'&&cur===views.home?")
d.rep("чтобы обменяться вещами, золотом и ресурсами${isTouch()?'':': клавиша X'}.</p>`:'')","чтобы обменяться вещами, золотом и ресурсами${isTouch()?'':': клавиша X'}. На арене можно сразиться вместе или друг против друга: распорядитель ждёт у южного портала.</p>`:'')")
# тело друга для арены: та же модель, что и в городе
d.rep("  // герой друга в сцене: плавное движение, прыжок, кувырок, падение\n","  function model(p){fresh1(p);if(!p.h){p.h=friendHero(p);p.h.rotation.order='YXZ';p.h.userData.mate=1;p.lb=label(p.lbl,'#bfe8ff');p.h.add(p.lb);p.h.traverse(o=>{if(o.isMesh)o.castShadow=true})}return p.h}\n  // герой друга в сцене: плавное движение, прыжок, кувырок, падение\n")
d.rep("  return{near:s=>[...gp.values(),...peers.values()]","  return{model,near:s=>[...gp.values(),...peers.values()]")
# ---- достижение ----
d.rep(" ['nyst','Звезда Арвендела',"," ['arf','Дружеский поединок','Проведите бой на арене с другом','arf',1,100],\n ['nyst','Звезда Арвендела',")
d.rep("const ASL={ar1:2,","const ASL={arf:2,ar1:2,")
d.save(sys.argv[2])
