# p_agg.py <вход> <выход> : танки собирают врагов на себя, умение «Вызов»
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'agg')
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()

# поза: оружие к небу, грудь вперёд, голова откинута
d.rep(" // ---- паладин ----\n kHammer:{", " // вызов на бой: оружие к небу, грудь вперёд\n kTaunt:{d:.74,k:[{t:0,b:[.05,-.1,0],R:GR,L:GL,G:[-.15,.2,.3,.3]},{t:.2,b:[.24,-.35,0],H:[-.2,.2],R:[.2,0,-.35,-1.7,1],L:[-.9,-.4,.1,-1.7,1],G:[-.4,.25,.7,.6]},{t:.4,b:[-.32,.1,0],H:[.36,0],R:[-2.75,0,-.42,-.2,1.2],L:[-.35,.25,1.5,-.45,.3],G:[-.2,.35,.35,.45]},{t:.76,b:[-.3,.1,.02],H:[.34,0],R:[-2.7,0,-.46,-.22,1.2],L:[-.4,.25,1.45,-.5,.3]},{t:1,b:[.05,0,0],H:[0,0],R:GR,L:GL,G:[-.2,.2,.3,.3]}]},\n // ---- паладин ----\n kHammer:{")
# звук: боевой рог, у паладина выше и светлее
d.rep("  alert:()=>{tone(880,", "  taunt:o=>{const p=o&&o.k==='paladin'?1.5:1,v=o&&o.v||1;for(const q of[1,1.012,1.5])tone(98*p*q,'sawtooth',.07,.62,(q===1.5?.05:.1)*v,131*p*q,.12,drive);tone(49*p,'sine',.02,.6,.32*v,62*p,.12);noise('bandpass',620*p,1.1,.05,.5,.26*v,340,.12,drive);if(p>1)tone(1175,'sine',.004,.7,.05*v,1175,.16)},\n  alert:()=>{tone(880,")

d.rep(" // ===== Таланты в бою =====\n", rd('agg54.js') + " // ===== Таланты в бою =====\n")
d.rep("bubTick(dt);stSend();if(P.dead)return;", "bubTick(dt);tnTick(dt);stSend();if(P.dead)return;")

# выбор цели: вызванный враг бьёт того, кто вызвал, а танк притягивает и без вызова
d.rep(" function foeT(e){if(CO.list.length===0)return P;", " const tnOf=e=>{const T=e.tnT>TT?e.tnH:null;return T&&!T.dead&&!(T.hidT>TT)&&(T===P||CO.hs.includes(T))?T:null};\n function foeT(e){const T=tnOf(e);if(T)return e.tg=T;if(CO.list.length===0)return P;")
d.rep("let d=H.pos.distanceTo(e.pos);if(H===e.tg)d*=.75;if(H===e.hb)d*=.7;", "let d=H.pos.distanceTo(e.pos);const tk=d<11&&tankH(H);if(tk)d*=.55;if(H===e.tg)d*=.75;if(H===e.hb)d*=tk?.5:.7;")
d.rep("function bossT(b,dt){if(CO.list.length===0)return b.tg=P;", "function bossT(b,dt){const T=tnOf(b);if(T)return b.tg=T;if(CO.list.length===0)return b.tg=P;")
d.rep("const d=H.pos.distanceTo(b.pos)*(Math.random()<.3?.6:1);", "const d=H.pos.distanceTo(b.pos)*(Math.random()<.3?.6:1)*(tankH(H)?.55:1);")
d.rep("e.st==='chase'&&(e.taunt>0||H===P&&CP.p.distanceTo(e.pos)+1.5<e.pos.distanceTo(P.pos)))", "e.st==='chase'&&!(e.tnT>TT)&&(e.taunt>0||H===P&&CP.p.distanceTo(e.pos)+1.5<e.pos.distanceTo(P.pos)*(TNK[C.id]?.6:1)))")

# кнопки: X на клавиатуре, рог на телефоне
d.rep(".join('')\n   +`<span class=\"sep\"></span><button class=\"slot\" data-x=\"j\"", ".join('')\n   +(TNK[C.id]&&!ANON?`<button class=\"slot\" data-x=\"t\" data-n=\"Вызов: враги в ${TNR} метрах ${TNT} секунд бьют только вас, урон по вам ниже на ${TNK[C.id]}%\"><span class=\"ic\" style=\"--c:#a03a22\">${svg('taunt')}</span><span class=\"cd\"></span><b>X</b></button>`:'')\n   +`<span class=\"sep\"></span><button class=\"slot\" data-x=\"j\"")
d.rep("   +utilBtn('j','jump','#3a5a8a','Прыжок',262,34,50)", "   +(TNK[C.id]&&!ANON?`<button class=\"mb sk\" data-x=\"t\" style=\"--s:54px;--x:209px;--y:209px\" aria-label=\"Вызов\"><span class=\"ic\" style=\"--c:#a03a22\">${svg('taunt')}</span><span class=\"cd\"></span></button>`:'')\n   +utilBtn('j','jump','#3a5a8a','Прыжок',262,34,50)")
d.rep("k:$$(\"#bar [data-k],#ms [data-k]\"),d:$$('[data-x=\"d\"]')}}", "k:$$(\"#bar [data-k],#ms [data-k]\"),d:$$('[data-x=\"d\"]'),t:$$('#bar [data-x=\"t\"],#ms [data-x=\"t\"]')}}")
d.rep("  HE.d.forEach(s=>setP(s,P.dcd/(ANON?ANDC:DCD)));", "  HE.d.forEach(s=>setP(s,P.dcd/(ANON?ANDC:DCD)));HE.t.forEach(s=>setP(s,(P.tnc||0)/TNCD));")
d.rep("if('srge'.includes(x))useCtx(x);updUtil()}))}", "if('srge'.includes(x))useCtx(x);if(x==='t'&&cur&&cur.taunt)cur.taunt();updUtil()}))}")
d.rep("'srge'.includes(x)?useCtx(x):potion();updUtil()});", "'srge'.includes(x)?useCtx(x):x==='t'?tauntGo():potion();updUtil()});")
d.rep("if(e.code==='KeyQ')views.dungeon.potion()}", "if(e.code==='KeyQ')views.dungeon.potion();if(e.code==='KeyX'&&!e.repeat)views.dungeon.taunt()}")
d.rep(" views.dungeon={coop,", " views.dungeon={coop,taunt:()=>tauntGo(),")
d.rep("tkx=t=>isTouch()?String(t).replace(/ \\((?:J|I|M|C|T|H|P|G|R|Y|Q|O|B)\\)/g,''):t;", "tkx=t=>isTouch()?String(t).replace(/ \\((?:J|I|M|C|T|H|P|G|R|Y|Q|O|B|X)\\)/g,''):t;")

# друзья видят и слышат вызов
d.rep("if(t==='st'){stGot(p,a);return}", "if(t==='tn'){tauntFx(p);return}\n   if(t==='st'){stGot(p,a);return}")

# окно приёмов
d.rep(" ['lunge','Выпад','бег, затем ЛКМ','бег, затем атака','Колющий удар с разбега достаёт дальше обычного','blade']]:[",
      " ['lunge','Выпад','бег, затем ЛКМ','бег, затем атака','Колющий удар с разбега достаёт дальше обычного','blade'],...(TNKT[C.id]?[['kTaunt','Вызов','клавиша X','кнопка с рогом',TNKT[C.id],'taunt']]:[])]:[")
d.rep("// особые приёмы: ключ, название,", "const TNKT={warrior:'Враги рядом 5 секунд бьют только вас, а не друзей и питомца. Урон по вам в это время ниже на 12%',paladin:'Враги рядом 5 секунд бьют только вас, а не друзей и питомца. Урон по вам в это время ниже на 10%'};\n// особые приёмы: ключ, название,")
# создание героя: у танков отдельная строка
d.rep("  <div class=\"sec\">2 пассивные способности</div>", "  ${TNKT[C.id]?`<div class=\"sec\">Роль танка</div><div class=\"sk\"><span class=\"ic\" style=\"--c:#a03a22\">${svg('taunt')}</span><div>Вызов<em>Враги рядом бьют только вас · перезарядка 10\\u00a0с. Без вызова враги тоже охотнее бросаются на вас</em></div></div>`:''}\n  <div class=\"sec\">2 пассивные способности</div>")
d.save(sys.argv[2])
