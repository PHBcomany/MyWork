# боссы: восемь разных тел на том же движке, что и враги, у каждого свои движения, снаряды, появление и гибель
import sys
src,out=sys.argv[1:3]
s=open(src,encoding='utf-8').read()
D='/tmp/qa/town/src43/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:140])
    s=s.replace(a,b)
i=s.index('function golem(BK){');j=s.index('// ===== Декор =====',i);s=s[:i]+rd('bosses.js').rstrip()+'\n\n'+s[j:]
# босс рисуется одним вызовом: сетка своя, при уходе с этажа она освобождается
rep("o=SV(1,()=>golem(BK));$('#bossbar h3')","o=SV(1,()=>rigCopy(rigBake(golem(BK)),1.28));o.children[0].userData.keep=0;$('#bintro').classList.remove('on');$('#bossbar h3')")
rep("u.core.material.emissiveIntensity=(ph>1?3:2)+Math.sin(T*(ph>1?10:6))*.8;","u.gw.value=(ph>1?1.2:1)+Math.sin(T*(ph>1?10:4))*(ph>1?.25:.12);")
# повадки, рёв при встрече
rep(" function updBoss(dt){",rd('bossfx.js').rstrip('\n')+"\n function updBoss(dt){")
rep("if(d<16)b.agg=1;const dg=","if(d<11.5)b.agg=1;if(!b.int&&!P.dead&&dM<11.5)bossIntro(b);const dg=")
rep("busy=b.sl||b.sw||b.cast||b.stun>0;","busy=b.sl||b.sw||b.cast||b.stun>0||b.roar>0;")
rep("  const km=Math.min(1,dt*13);u.aL.rotation.x+=","  if(b.roar>0){const r=bossRoar(b,dt);if(!b.sl&&!b.sw&&!b.cast){aL=aR=r[0];lean=r[1]}}\n  const km=Math.min(1,dt*13);u.aL.rotation.x+=")
rep("if(own&&!b.sl&&!b.sw&&!b.cast&&!(b.stun>0)&&d<4.6&&!hd)","if(own&&!b.sl&&!b.sw&&!b.cast&&!(b.stun>0)&&!(b.roar>0)&&d<4.6&&!hd)")
rep("const ht=b.cast?-.35:","const ht=b.cast||b.roar>0?-.35:")
rep("u.hd.rotation.y+=(Math.sin(T*.7)*.15-u.hd.rotation.y)*km*.3}\n","u.hd.rotation.y+=(Math.sin(T*.7)*.15-u.hd.rotation.y)*km*.3}\n  bossPose(b,u,dt,walking,ph);\n")
# гибель длиннее, сундук появляется после неё
rep("const p=boss.pos.clone();boss.dy=1.2;","const p=boss.pos.clone();boss.dy=1.9;")
rep("  for(let i=0;i<3;i++)later(i*.25,()=>burst(lvl,p.clone().setY(1.5),pick([0xff5a2a,0x4a4652,0xffa040]),20,4,5,.2,1.2));\n  later(1.2,()=>{lvl.remove(boss.o);","  for(let i=0;i<3;i++)later(i*.25,()=>burst(lvl,p.clone().setY(1.5),pick([boss.bk.core,boss.bk.st2,0xffd070]),14,4,5,.18,1.2));\n  later(1.9,()=>{lvl.remove(boss.o);")
rep("if(boss&&boss.dead&&boss.dy>0){boss.dy-=dt;const u=boss.o.userData;u.bd.rotation.x=lerp(u.bd.rotation.x,-1.3,dt*2);u.bd.position.y-=dt*.8;flash(boss.mats,0xff5a2a,Math.max(0,boss.dy))}","if(boss&&boss.dead&&boss.dy>0)bossDie(boss,dt)")
# цвета и слова приёмов под босса
rep("new THREE.MeshBasicMaterial({color:0xff4a1a,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false}));au.rotation","new THREE.MeshBasicMaterial({color:boss.bk.core,transparent:true,opacity:.25,side:THREE.DoubleSide,depthWrite:false}));au.rotation")
rep("burst(lvl,b.pos.clone().setY(2),0xff5a2a,40,5,6,.18,1.2);","burst(lvl,b.pos.clone().setY(2),b.bk.core,40,5,6,.18,1.2);sfx('roar',{k:b.bk.k});")
rep("Math.sin(a)*r)),0xff6a2a,1,.2,2,.08,.6,-1);}" if False else "Math.sin(a)*r)),0xff6a2a,1,.2,2,.08,.6,-1)}","Math.sin(a)*r)),b.bk.core,1,.2,2,.08,.6,-1)}")
rep("castB('Пульс жара: прыгайте!',1.5,'pulse')","castB(b.bk.pul+': прыгайте!',1.5,'pulse')")
rep("toast('Фаза 3 (30%): камнепад и Обвал свода, ищите зелёный круг!')","toast(`Фаза 3 (30%): ${b.bk.rn} и Обвал свода, ищите зелёный круг!`)")
rep("new THREE.MeshBasicMaterial({color:0xff7a2a,transparent:true,opacity:.9,side:THREE.DoubleSide}));g.rotation.x=-PI/2;g.position.copy(b.pos)","new THREE.MeshBasicMaterial({color:b.bk.core,transparent:true,opacity:.9,side:THREE.DoubleSide}));g.rotation.x=-PI/2;g.position.copy(b.pos)")
rep("if(Math.random()<dt*20)burst(lvl,b.pos.clone().setY(2.6),0xff8a3a,1,1,2,.1,.5,-1);","if(Math.random()<dt*20)burst(lvl,b.pos.clone().setY(3),b.bk.core,1,1,2,.1,.5,-1);")
rep("pick([0x5a5462,0xff7a3a]),1,1,4,.18,.8)}lvl.remove(s.m)","pick([0x5a5462,b.bk.core]),1,1,4,.18,.8)}lvl.remove(s.m)")
rep(",.3,Math.cos(b.sw.a)*3)),0xff6a2a,18,4,3,.12,.6);",",.3,Math.cos(b.sw.a)*3)),b.bk.core,18,4,3,.12,.6);")
rep("floater(P.pos,'Проклятие пепла','hurt');toast('Проклятие пепла: выпейте зелье или используйте лечение, чтобы снять')","const cn=boss&&boss.bk?boss.bk.cur:'Проклятие пепла';floater(P.pos,cn,'hurt');toast(cn+': выпейте зелье или используйте лечение, чтобы снять')")
rep("floater(P.pos,'Метка жара','crit')","floater(P.pos,'Метка! Отбегите от луж','crit')")
# опасные круги всегда красно-оранжевые, на любом полу их видно
rep("const zc={soak:0xffc23a,safe:0x4aff8a,mark:0xb05aff}[kind]","const zc={soak:0xffc23a,safe:0x4aff8a,mark:0xb05aff,rock:0xff5a2a}[kind]")
# снаряды: у каждого босса свои, геометрия общая и не создаётся заново на каждый круг
rep("if(kind==='rock'){z.rock=vprop(VB().b(-3,0,-3,6,5,6,0x5a5462).b(-2,5,-2,4,2,4,0x6a6676),1/8);z.rock.position.copy(p).setY(9);lvl.add(z.rock)}","if(kind==='rock'){z.K=boss&&boss.bk?boss.bk.k:'stone';if(!HAZ[z.K].up){z.rock=hazMesh(z.K);z.rock.position.copy(p).setY(9);z.rock.scale.setScalar(.7+r*.35);lvl.add(z.rock)}}")
rep("burst(lvl,z.p.clone().setY(.3),pick([0x5a5462,0x7a7686]),16,3,4,.16,.8);if(z.rock)lvl.remove(z.rock);","{const hc=HAZ[z.K||'stone'].c;burst(lvl,z.p.clone().setY(.3),hc[0],10,3,4,.15,.8);burst(lvl,z.p.clone().setY(.4),hc[1],6,3,4,.12,.8)}if(z.rock)lvl.remove(z.rock);else if(z.K)hazUp(z.p,z.K,z.r);")
rep("if(z.rock)z.rock.position.y=Math.max(0,9*(1-ease(k)));","if(z.rock)z.rock.position.y=Math.max(0,9*(1-ease(k)));else if(z.K&&Math.random()<dt*14*k)burst(lvl,z.p.clone().add(new V3(rnd(-z.r,z.r)*.6,.1,rnd(-z.r,z.r)*.6)),HAZ[z.K].c[0],1,.4,1.6,.09,.5);")
rep("if(z.kind==='pool'){z.fill.material.color.setHex(0xff7a1a);","if(z.kind==='pool'){z.fill.material.color.setHex(boss&&boss.bk?boss.bk.pool:0xff7a1a);")
rep("Math.random()<dt*8)burst(lvl,z.p.clone().add(new V3(rnd(-z.r,z.r)*.7,.1,rnd(-z.r,z.r)*.7)),pick([0xff6a1a,0xffb040]),1,.2,2,.08,.6,-1);","Math.random()<dt*8)burst(lvl,z.p.clone().add(new V3(rnd(-z.r,z.r)*.7,.1,rnd(-z.r,z.r)*.7)),boss&&boss.bk?boss.bk.core:0xff6a1a,1,.2,2,.08,.6,-1);")
# звук: у каждого свой рёв
rep("  alert:()=>{tone(880,'square',.002,.05,.05,1320);","""  roar:o=>{const k=o&&o.k,f=({stone:46,spore:62,ice:54,fire:50,bone:74,shadow:58,root:44,crystal:66})[k]||50,L=1.3;for(const d of[1,1.013,1.49])tone(f*2*d,'sawtooth',.12,L,.14,f*d,0,drive);tone(f,'sine',.05,L,.7,f*.55);noise('bandpass',k==='shadow'?1400:520,1.4,.14,L,.55,k==='shadow'?300:170,0,drive);
   if(k==='stone'||k==='root')for(let i=0;i<5;i++)noise('lowpass',rnd(240,520),1,.01,.16,.5,80,.15+i*.2,drive);if(k==='bone')for(let i=0;i<9;i++)noise('bandpass',rnd(1500,2600),6,.001,.04,.4,null,.1+i*.09);if(k==='ice'||k==='crystal')[1319,1760,2217,2637].forEach((q,i)=>tone(q*(k==='ice'?.75:1),'sine',.004,.7,.07,null,.1+i*.12));if(k==='fire')for(let i=0;i<8;i++)noise('highpass',rnd(2200,4200),.8,.002,.06,.25,null,rnd(.1,1.1));if(k==='spore')for(let i=0;i<6;i++)tone(rnd(160,260),'sine',.01,.12,.2,rnd(300,460),.1+i*.17)},
  alert:()=>{tone(880,'square',.002,.05,.05,1320);""")
# имя босса на экране
rep("""<div id="bossbar" class="pn">""","""<div id="bintro"></div><div id="bossbar" class="pn">""")
rep("#bossbar h3{font-size:20px;color:#ff9a7a}","""#bossbar h3{font-size:20px;color:#ff9a7a}
#bintro{position:absolute;left:50%;top:62%;transform:translateX(-50%);text-align:center;pointer-events:none;z-index:7;opacity:0;white-space:nowrap}
#bintro.on{animation:bin 3.2s ease-out forwards}
#bintro b{display:block;font:700 48px Philosopher,Georgia,serif;color:#fff3dc;letter-spacing:2px;line-height:1.1;text-shadow:0 0 26px var(--bc),0 3px 0 #2a1208,0 6px 18px #000}
#bintro span{display:block;margin-top:2px;font:600 15px Rubik,sans-serif;color:#f4dcb4;letter-spacing:3px;text-transform:uppercase;text-shadow:0 2px 6px #000,0 0 2px #000}
#bintro i{display:block;height:3px;width:min(440px,70vw);margin:9px auto;background:linear-gradient(90deg,transparent,var(--bc),transparent);box-shadow:0 0 12px -2px var(--bc)}
body.touch #bintro{top:60%}body.touch #bintro b{font-size:28px}body.touch #bintro span{font-size:11px;letter-spacing:2px}body.touch #bintro i{margin:5px auto;height:2px}
@keyframes bin{0%{opacity:0;transform:translateX(-50%) scale(.84)}12%{opacity:1;transform:translateX(-50%) scale(1)}78%{opacity:1}100%{opacity:0;transform:translateX(-50%) scale(1.05)}}""")
# в логове полоска босса встаёт на место заголовка этажа, пассивки переезжают в неё, панели не накладываются
rep("$('#bossbar').style.display='block';$('#bph')","bossUI(1);$('#bph')")
rep("else $('#bossbar').style.display='none';","else bossUI(0);")
rep("if(quiet){$('#bossbar').style.display='none';","if(quiet){bossUI(0);")
rep("sfx('boss');$('#bossbar').style.display='none';","sfx('boss');bossUI(0);")
rep(" const pasRow=()=>{"," const bossUI=on=>{$('#bossbar').style.display=on?'block':'none';$('#ui-dungeon').classList.toggle('bossing',!!on);const p=$('#pas');if(on)$('#bossbar').append(p);else if(p.parentNode.id==='bossbar')$('#cph').after(p)};\n const pasRow=()=>{")
rep("#bossbar h3{font-size:20px;color:#ff9a7a}\n","""#bossbar h3{font-size:20px;color:#ff9a7a}
#ui-dungeon.bossing .top{display:none}#bossbar .pas-row{justify-content:center;margin-top:7px}#bossbar .pas-row:empty,body.touch #bossbar .pas-row{display:none}
body:not(.touch) #ui-dungeon.bossing #bossbar{top:12px}
@media(max-width:1180px){body:not(.touch) #ui-dungeon.bossing #bossbar{left:calc(50% + 65px);width:min(480px,calc(100% - 566px));min-width:240px}}
""")
# кошелёк и портрет обновляются в первый же кадр после входа, а не через долю секунды
rep("function useChar(i){","function useChar(i){PGLD=PSEA=null;UIT0=1;")
rep("if((UIT-=dt)<=0){UIT=.2;","if((UIT-=dt)<=0||UIT0){UIT=.2;UIT0=0;")
rep("let PGLD=null,PSEA=null;function purse(){","let PGLD=null,PSEA=null,UIT0=1;function purse(){")
open(out,'w',encoding='utf-8').write(s);print('p12 ok',len(s))
