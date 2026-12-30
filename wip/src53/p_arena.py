# p_arena.py <вход> <выход> : арена внутри замыкания подземелья и все места игры, которые должны о ней знать
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d=Doc(sys.argv[1],'arena')
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
code=''.join(rd(f) for f in ('arhall.js','arfight.js','arplay.js','arflow.js','arnet.js','arhud.js'))
d.rep(" views.dungeon={coop,",code+" views.dungeon={coop,")
i=d.s.rfind('</style>')
i=d.s.find('</style>'); d.s=d.s[:i]+rd('arena.css')+d.s[i:]
d.rep('<div id="bar" class="pn p"></div>','<div id="bar" class="pn p"></div>\n    <div id="anui"><div id="ant"><div id="ansa"></div><div class="antm"><b id="ansk"></b><span id="anrd"></span></div><div id="ansb"></div></div><button id="anq" aria-label="Сдаться" title="Сдаться (Esc)"><svg viewBox="0 0 24 24"><path d="M5 2.500h2.200v1.300h12.300l-3 4.400 3 4.400H7.200v8.900H5z"/></svg></button><div class="anc" id="anl"></div><div class="anc" id="anr"></div><div id="anf"></div><div id="anm"></div></div>')
# ---- общие для игры места ----
d.rep("const views={};let cur=null,","// ANON: герой на арене\nconst views={};let ANON=0,cur=null,")
d.rep("function modsB(){const m={atk:1,def:1,spd:1,regen:0};if(S&&(nz(S.hunger,100))<25)","function modsB(){const m={atk:1,def:1,spd:1,regen:0};if(!ANON&&S&&(nz(S.hunger,100))<25)")
d.rep("if(S&&(nz(S.hunger,100))<=0){m.atk*=.7;","if(!ANON&&S&&(nz(S.hunger,100))<=0){m.atk*=.7;")
d.rep("if(P.bf&&cur===views.dungeon)for(const k in P.bf)","if(P.bf&&(ANON||cur===views.dungeon))for(const k in P.bf)")
d.rep("if(S&&S.eq){const w=S.eq.weapon,b=S.eq.feet,c=S.eq.chest;if(w&&w.ench==='fire')m.atk*=1.08;","if(!ANON&&S&&S.eq){const w=S.eq.weapon,b=S.eq.feet,c=S.eq.chest;if(w&&w.ench==='fire')m.atk*=1.08;")
d.rep("function mods(){const m=modsB();m.spd*=1+tal('spdp')/100;return m}","function mods(){const m=modsB();m.spd*=1+Math.min(ANON?5:99,tal('spdp'))/100;return m}")
d.rep("function jump(){if(!cur||!cur.walk||paused||","function jump(){if(!cur||!cur.walk||paused||ANON&&!cur.free()||")
d.rep("function dodge(){if(!cur||!cur.walk||paused||","function dodge(){if(!cur||!cur.walk||paused||ANON&&!cur.free()||")
d.rep("P.dcd=Math.max(.45,DCD-tal('dcd'));","P.dcd=ANON?ANDC:Math.max(.45,DCD-tal('dcd'));")
d.rep("const DCD=1.3;","const DCD=1.3,ANDC=2.6;")
d.rep("if(cur===views.dungeon){P.hold=true;views.dungeon.attack()}","if(ANON||cur===views.dungeon){P.hold=true;views.dungeon.attack()}")
d.rep("if(TRD.on){if(e.code==='Escape')TRD.close();return}if(cur===views.home&&!paused&&cur.dec.key(e))return;","if(TRD.on){if(e.code==='Escape')TRD.close();return}if(ANON){keys[e.code]=1;if(['KeyW','KeyA','KeyS','KeyD'].includes(e.code))setTouch(false);cur.key(e);return}if(cur===views.home&&!paused&&cur.dec.key(e))return;")
# ---- бой ----
d.rep(" const cell=(x,z)=>{const i=ci(x)"," const cell=(x,z)=>{if(AN)return x*x+z*z<AN.R*AN.R;const i=ci(x)")
d.rep(" const blocked=(x,z)=>{const r=.32;"," const blocked=(x,z)=>{if(AN)return anBlk(x,z);const r=.32;")
d.rep(" function hurtFoe(e,d){if(e.hp<=0)return;"," function hurtFoe(e,d){if(e.ar)return anOwn(e,d);if(e.hp<=0)return;")
d.rep(" function aggro(e,H){if("," function aggro(e,H){if(e.ar||")
d.rep(" function wProc(e,dmg,pk){pk=pk||1;"," function wProc(e,dmg,pk){if(e.ar)return;pk=pk||1;")
d.rep("if(paused||P.dead||P.step||P.acd>0||cur!==views.dungeon||P.dodge>0)return;const mel=","if(paused||P.dead||P.step||P.acd>0||(ANON?!anCan():cur!==views.dungeon)||P.dodge>0)return;const mel=")
d.rep("function cast(i){if(paused||P.dead||P.step||cur!==views.dungeon||P.cd[i]>0)return;","function cast(i){if(paused||P.dead||P.step||(ANON?!anCan():cur!==views.dungeon)||P.cd[i]>0)return;")
d.rep("for(const h of q.hit)later(h.t*d,()=>{if(P.dead)return;Object.assign(HD,","for(const h of q.hit)later(h.t*d,()=>{if(P.dead||anOff())return;Object.assign(HD,")
d.rep("shotShow(P,id,d,col,(a,k)=>{if(P.dead)return;const f0=P.face;","shotShow(P,id,d,col,(a,k)=>{if(P.dead||anOff())return;const f0=P.face;")
d.rep("const at=f=>later(h,()=>{if(P.dead)return;f()}),sk=","const at=f=>later(h,()=>{if(P.dead||anOff())return;f()}),sk=")
d.rep("P.cd[i]=s[2]*(1-Math.min(50,tal('cdr'))/100);","P.cd[i]=s[2]*(1-Math.min(ANON?10:50,tal('cdr'))/100);")
d.rep("const a=Math.min(P.max-P.hp,P.max*.3*s[4]);P.hp+=a;floater(P.pos,'+'+Math.round(a),'heal');if(S.cpet)healCP(S.cpet.max*.3*s[4])}","const a=Math.min(P.max-P.hp,P.max*.3*s[4]*(AN?anHL(s):1));P.hp+=a;if(AN)AN.ME.s.heal+=a;floater(P.pos,'+'+Math.round(a),'heal');if(S.cpet&&!AN)healCP(S.cpet.max*.3*s[4])}")
d.rep("const R0=big?7:3.2,dur=big?2.5:3;at(()=>{const L=[];if(big)c1.copy(P.pos);","const R0=big?7:3.2,dur=AN?ANCC.root[0]:big?2.5:3;at(()=>{const L=[];if(big)c1.copy(P.pos);")
d.rep("else at(()=>{hitPath(p0,P.pos,1.2,2.4,dmg);sk(.25)})}}}","else at(()=>{hitPath(p0,P.pos,1.2,2.4,dmg);sk(.25)})}}\n  if(AN)anMine(i)}")
d.rep("HE.d.forEach(s=>setP(s,P.dcd/DCD));","HE.d.forEach(s=>setP(s,P.dcd/(ANON?ANDC:DCD)));")
# полёт снаряда: картинка одна и та же в подземелье и на арене
A="s.m.position.addScaledVector(s.dir,s.sp*dt);{const o=s.m.userData.ori;if(o===1)"
Z="   if(CO.own)for(const e of foes){if(!e.D.agile||e.dg>0||(s.ck||(s.ck=new Set())).has(e))continue;"
old=d.cut(A,Z,"shotFly(s,dt);\n")
U=" function upd(dt){T+=dt;const co=CO.list.length>0;"
d.rep(U," function shotFly(s,dt){"+old.rstrip()+"}\n"+U)
# отпечаток собранного героя: одна сетка в застывшей позе
d.rep("g=new THREE.Group();A.h.updateMatrixWorld(true);A.h.traverse(m=>{if(!m.isMesh||!m.visible||m.isInstancedMesh","g=new THREE.Group();A.h.updateMatrixWorld(true);if(A.h.userData.hb)g.add(hbGhost(A.h,mat));else A.h.traverse(m=>{if(!m.isMesh||!m.visible||m.isInstancedMesh")
# мышь на арене: выстрел у самого соперника чуть доводится, как у ботов и на телефоне
d.rep("if(proj)return{a:Math.atan2(P.aim.x-P.pos.x,P.aim.z-P.pos.z),t:null};","if(proj)return{a:Math.atan2(P.aim.x-P.pos.x,P.aim.z-P.pos.z),t:AN?nearFoe(1.7,P.aim):null};")
# ---- переходы и общий кадр ----
d.rep("function go(v,arg){if(v==='back')v=S?lastWalk:'chars';","function go(v,arg){if(v==='back')v=S?lastWalk:'chars';if(ANON&&v!=='arena'&&arg!=='tp'){cur.quit();return}")
d.rep("cur=views[v];if(cur.walk){lastWalk=v;","cur=views[v];if(cur.walk&&!cur.tmp){lastWalk=v;")
d.rep("if(S&&S.daily&&!S.daily.login&&!S.daily.shown){S.daily.shown=1;","if(S&&!ANON&&S.daily&&!S.daily.login&&!S.daily.shown){S.daily.shown=1;")
d.rep("SFX.setAmb(['city','home','dungeon'].includes(v)?v:'')","SFX.setAmb(['city','home','dungeon','arena'].includes(v)?v:'')")
d.rep("if(cur.walk&&!paused&&cur!==views.dungeon){hungerTick(dt);","if(cur.walk&&!paused&&!ANON&&cur!==views.dungeon){hungerTick(dt);")
d.rep("cur===views.dungeon?'dungeon':'',cur===views.dungeon&&cur.mapInfo?","ANON?'arena':cur===views.dungeon?'dungeon':'',ANON?cur.heat():cur===views.dungeon&&cur.mapInfo?")
d.rep("const t=v==='dungeon'?`${biome(arg).n}: этаж ${arg}`:v==='city'","const t=v==='arena'?'Арена':v==='dungeon'?`${biome(arg).n}: этаж ${arg}`:v==='city'")
d.rep("if(TRD.on||$('#inv').classList.contains('on')||$('#modal').classList.contains('on'))return;const i=KEYS.indexOf(e.key);","if(ANON||TRD.on||$('#inv').classList.contains('on')||$('#modal').classList.contains('on'))return;const i=KEYS.indexOf(e.key);")
# ---- звуки ----
d.rep("  hit:o=>impact(1,o&&o.crit),","  hit:o=>impact(1,o&&o.crit),\n"+rd('arsnd.js').rstrip('\n'))
d.rep("  if(k==='dungeon')amb.push(loopN('lowpass',150,.8,.035,[.04,50]))}","  if(k==='arena')amb.push(loopN('bandpass',620,.7,.05,[.21,260]),loopN('bandpass',1500,.9,.02,[.33,420]));\n  if(k==='dungeon')amb.push(loopN('lowpass',150,.8,.035,[.04,50]))}")
d.rep("dungeon:{root:57,mode:[0,3,5,7,10],prog:[[0,3,7],[8,12,15],[5,8,12],[7,10,14]],bpm:118}};","dungeon:{root:57,mode:[0,3,5,7,10],prog:[[0,3,7],[8,12,15],[5,8,12],[7,10,14]],bpm:118},arena:{root:52,mode:[0,3,5,7,10],prog:[[0,7,12],[0,7,12],[8,12,15],[10,14,17]],bpm:126}};")
d.rep("  if(k==='city'){evT=rnd(1,3);","  if(k==='arena'){evT=rnd(2.5,6);play('cheer',{v:.28})}\n  else if(k==='city'){evT=rnd(1,3);")
d.rep("if(k==='dungeon'||I>.2){if(s%8===0)","if(k==='dungeon'||k==='arena'||I>.2){if(s%8===0)")
d.rep("if(I>.3||k==='dungeon'&&I>.1){if(s%4===0)kick","if(k==='arena'&&I<.3){if(s===0||s===6||s===8)kick(t,.42)}\n   else if(I>.3||k==='dungeon'&&I>.1){if(s%4===0)kick")
d.save(sys.argv[2])
