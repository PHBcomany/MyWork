# Обмен между игроками: окно, приглашение, сеть, подсказки
import re, sys
sys.path.insert(0, '/tmp/qa/town/src52')
from lib import Doc
d = Doc(sys.argv[1], 'обмен')
rep = d.rep
S = '/tmp/qa/town/src52/'

# ---------------------------------------------------------------- само окно и правила
rep("makeGroup,joinGroup,joinLan,openLan,closeLan,_gp:gp}})();\n", "makeGroup,joinGroup,joinLan,openLan,closeLan,_gp:gp,push:()=>{if(!grp)return;lastG='';send()},get card(){return!!card}}})();\n" + open(S + 'trade.js', encoding='utf-8').read())

# ---------------------------------------------------------------- сеть: что говорим и слышим
rep("say1(p,r,'g'+q.peer,'grp');\n", "say1(p,r,'g'+q.peer,'grp');try{TRD.got(p,r.tr)}catch(e){console.warn(e)}\n")
rep("if(P.dead)o.dd=1;if(MPR)o.rc=MPR;if(plan)", "if(P.dead)o.dd=1;{const t=TRD.net();if(t)o.tr=t}if(MPR)o.rc=MPR;if(plan)")
rep("if((gtT-=rd)<=0){gtT=.35;gateSync();cardTick(now)}}", "if((gtT-=rd)<=0){gtT=.35;gateSync();cardTick(now)}try{TRD.tick()}catch(e){console.warn(e)}}")
# позвали в подземелье посреди обмена: обмен закрываем
rep("// открытые окна закрываем: герой уходит в подземелье с любого места\n", "// открытые окна закрываем: герой уходит в подземелье с любого места\n   TRD.close();")

# ---------------------------------------------------------------- друг рядом: подсказка, список друзей, окно «Играть вместе»
rep("const n=nearest(inter);this.near=n;showHint($('#chint'),n)}};", "const n=nearest(inter)||TRD.near();this.near=n;showHint($('#chint'),n)}};")
rep("else toast(p.v==='city'&&cur===views.city?`${p.nm} где-то здесь, в столице`:", "else if(p.v==='city'&&cur===views.city){closeModal();TRD.call(p)}else toast(")
rep("where(p),p.dead,p.aw,p.fk===CO.fk&&cur===views.dungeon].join('|')", "where(p),p.dead,p.aw,p.fk===CO.fk&&cur===views.dungeon,TRD.can(p)].join('|')")
rep("go=r&&!same;return`<button class=\"pm${p.dead?' dead':''}${go?' go':''}", "tr=TRD.can(p),go=r&&!same;return`<button class=\"pm${p.dead?' dead':''}${go||tr?' go':''}")
rep(":same?'рядом':go?`Войти:", ":same?'рядом':tr?'рядом · обменяться':go?`Войти:")
rep("`<button class=\"btn\" data-go=\"${esc(p.peer)}\">К нему</button>`:''}</div>`).join('');let h;", "`<button class=\"btn\" data-go=\"${esc(p.peer)}\">К нему</button>`:TRD.can(p)?`<button class=\"btn\" data-go=\"${esc(p.peer)}\">Обмен</button>`:''}</div>`).join('')+(fr.length?`<p class=\"sm dim\">В столице подойдите к другу, чтобы обменяться вещами, золотом и ресурсами${isTouch()?'':': клавиша X'}.</p>`:'');let h;")

# ---------------------------------------------------------------- клавиши: пока меняемся, остальные окна не открываются
rep("addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.repeat)return;if(cur===views.home", "addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.repeat)return;if(TRD.on){if(e.code==='Escape')TRD.close();return}if(cur===views.home")
rep("else if(NYR&&e.code==='KeyQ'&&cur===views.city)cur.snow();", "else if(cur===views.city){if(NYR&&e.code==='KeyQ')cur.snow();if(e.code==='KeyX')TRD.key()}")
rep("addEventListener('keydown',e=>{if(e.key==='Enter'&&!dwOn()&&", "addEventListener('keydown',e=>{if(e.key==='Enter'&&!TRD.on&&!dwOn()&&")
rep("if($('#inv').classList.contains('on')||$('#modal').classList.contains('on'))return;const i=KEYS.indexOf(e.key)", "if(TRD.on||$('#inv').classList.contains('on')||$('#modal').classList.contains('on'))return;const i=KEYS.indexOf(e.key)")

# ---------------------------------------------------------------- сумка, достижение, подсказки
rep("ресурсы лежат здесь же · вещи можно перетаскивать</span></h3><div class=\"grid6\">", "ресурсы лежат здесь же · вещи можно перетаскивать</span></h3>${TRD.kept()}<div class=\"grid6\">")
rep("['mv5','Новая планировка',", "['tr1','По рукам','Обменяйтесь с другом в столице','trd',1,50],['mv5','Новая планировка',")
rep("const ASL={hb1:5,mv5:1,", "const ASL={hb1:5,mv5:1,tr1:1,")
rep("const TIPS=[", "const TIPS=['С другом можно меняться вещами, золотом и ресурсами: подойдите к нему в столице.',")

# ---------------------------------------------------------------- вид
css = '''/* обмен между игроками */
.tdb{position:relative;display:flex;flex-direction:column;gap:10px;width:min(930px,100%);height:590px;max-height:calc(100vh - 24px);padding:14px 17px 16px}
.tdh{display:flex;align-items:baseline;gap:12px;padding-right:46px}.tdh h2{font-size:26px;line-height:1.1;color:var(--gold)}.tdh span{font-size:14.5px;color:#d9cbb2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tdw{display:flex;gap:17px;flex:1 1 auto;min-height:0}.tdl{flex:1.12 1 0;min-width:0;display:flex;flex-direction:column;gap:9px}.tdr{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:9px}
.tdt{display:flex;gap:6px}.tdt button{flex:1 1 0;min-width:0;height:40px;padding:0 6px;border-radius:9px;border:1px solid var(--ln);background:#1b1624;color:var(--dim);font-size:14.5px}.tdt button.on{border-color:var(--gold);background:#2c2230;color:var(--gold)}
.tdg{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,54px);grid-auto-rows:54px;gap:8px;align-content:start;padding:7px;border:1px solid #ffffff14;border-radius:12px;background:#0c0912a6}.tdg>p{grid-column:1/-1;margin:6px 4px}
.tdc{position:relative;width:54px;height:54px;padding:0;border-radius:10px;border:2px solid var(--r,#6a4a28);background:radial-gradient(circle at 35% 30%,#2e2430,#141016);overflow:hidden;font-size:0}.tdc img{position:absolute;left:12%;top:12%;width:76%;height:76%;image-rendering:pixelated}.tdc>b{position:absolute;right:3px;bottom:1px;font:700 12px/15px Rubik,sans-serif;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}.tdc .enx{position:absolute;left:5px;bottom:5px;width:7px;height:7px;border-radius:2px;transform:rotate(45deg);background:var(--c);box-shadow:0 0 6px var(--c)}.tdc .fdi{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:0}
.tdc.e{border:1px dashed #6a543a80;background:#0c091266}.tdg .tdc.in{border-color:#e9b961;box-shadow:0 0 0 2px #e9b96155}.tdg .tdc.in img,.tdg .tdc.in .fdi{opacity:.5}.tdg .tdc.in::after{content:"";position:absolute;left:19px;top:11px;width:11px;height:20px;border:solid #ffd77a;border-width:0 4px 4px 0;transform:rotate(42deg);filter:drop-shadow(0 1px 1px #000)}.tdc.sel{box-shadow:0 0 0 2px #fff3c0}
.tdi{flex:none;height:98px;display:flex;flex-direction:column;gap:2px;justify-content:center;font-size:13.5px;line-height:1.3;color:#e9dcc4;overflow:hidden}.tdi>b{font-size:16px;line-height:1.2}.tdi .gd,.tdn .gd{color:#8fe08a}.tdi p{margin:0}.tdq{display:flex;align-items:center;gap:6px;margin-top:5px}.tdq>b{min-width:40px;text-align:center;font-size:18px}.tdq button,.tdm button{height:36px;min-width:38px;padding:0 9px;border-radius:9px;border:1px solid #8a6634;background:linear-gradient(#3a2c3e,#231a28);color:#f4e6cc;font-weight:600;font-size:15px;touch-action:manipulation}
.tdo{border:1px solid #8a663480;border-radius:12px;padding:8px 11px 9px;background:#0c0912a6;transition:border-color .2s,background .2s}.tdo.ok{border-color:#7fd67a;background:#14301aa6}.toh{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:7px}.toh b{font-size:15.5px;color:var(--gold);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.toh i{flex:none;font-style:normal;font-size:13px;color:#c9bba2}.tdo.ok .toh i{color:#8fe08a;font-weight:600}
.tos{display:flex;gap:7px}.tos.nw .tdc:not(.e){animation:tdnw .5s ease-out}@keyframes tdnw{0%{transform:scale(.55);opacity:0}60%{transform:scale(1.12)}}
.tdm{display:flex;align-items:center;gap:6px;margin-top:9px;min-height:36px;font-size:13.5px}.tdm .coin{width:16px;height:16px;flex:none;margin-right:2px}.tdm b{font-size:18px}.tdm.z b{color:var(--dim)}#tdm{width:78px;height:36px;padding:0 6px;border-radius:9px;border:1px solid #8a6634;background:#120d18;color:#ffe7b0;font:700 17px Rubik,sans-serif;text-align:center}
.tdn{flex:1 1 auto;min-height:38px;display:flex;align-items:center;font-size:14px;line-height:1.3;color:#e9dcc4}.tdn .rd{color:#ff9a7a}.tdn .yl{color:#ffd77a}.tdy{display:flex;gap:9px}.tdy .btn{flex:1 1 0;min-height:46px;font-size:16.5px}.tdy .btn.ghost{flex:.62 1 0}.tdy #tdy.ghost{flex:1 1 0}
.tdz{display:grid;grid-template-columns:1fr 1fr;gap:16px}.tdz h3{font-size:16.5px;color:var(--gold);margin-bottom:6px}.tdz ul{list-style:none;margin:0;padding:0}.tdz li{display:flex;align-items:center;gap:9px;padding:4px 0;font-size:14px;line-height:1.25}.tdz li img{width:30px;height:30px;flex:none;image-rendering:pixelated}.tdz li span{flex:1 1 auto;min-width:0}.tdz em{font-style:normal;font-weight:600}.tdz .tdv{width:30px;flex:none;text-align:center}.tdz .tdv .coin{width:20px;height:20px}
.tdk{margin:0 0 8px;padding:7px 10px;border-radius:9px;border:1px solid #8a663480;background:#2c2230a6;font-size:13.5px;line-height:1.35}
#tcall>i{display:grid;place-items:center;background:#1b1624}#tcall>i svg{width:34px;height:34px;fill:var(--gold)}#call.on~#tcall{display:none}
@media(max-height:520px){.tdb{gap:6px;padding:7px 11px 9px;max-height:calc(100vh - 14px)}#vend:has(.tdb){padding:7px}.tdh h2{font-size:20px}.tdh{min-height:34px;align-items:center}.tdh span{font-size:13px}.tdb .mx{top:5px;right:8px;width:36px;height:36px}.tdw{gap:11px}.tdl,.tdr{gap:6px}.tdt button{height:36px;font-size:13.5px}.tdg{grid-template-columns:repeat(auto-fill,minmax(46px,1fr));grid-auto-rows:48px;gap:6px;padding:5px}.tdg .tdc{width:100%;height:48px}.tdg .tdc.in::after{left:50%;top:9px;margin-left:-8px}.tdi{height:76px;font-size:12px;line-height:1.24;gap:1px}.tdi>b{font-size:13.5px}.tdq{margin-top:2px;gap:5px}.tdq button{height:34px;min-width:36px}.tdo{padding:4px 8px 6px}.toh{margin-bottom:3px}.toh b{font-size:13.5px}.toh i{font-size:12px}.tos{gap:5px}.tos .tdc{flex:1 1 0;min-width:0;max-width:44px;height:41px}.tdm{margin-top:5px;min-height:32px;gap:5px;font-size:12px}.tdm button,#tdm{height:32px}.tdm button{min-width:34px;padding:0 7px;font-size:14px}#tdm{width:62px;font-size:15px}.tdm b{font-size:16px}.tdn{min-height:29px;font-size:12px;line-height:1.2}.tdy .btn{min-height:40px;padding:4px 8px;font-size:15px}.tdz li{padding:2px 0;font-size:13px}.tdz li img,.tdz .tdv{width:24px;height:auto}}
@media(max-height:385px){.tos .tdc{height:37px}.tdo.he .tdm{min-height:20px;margin-top:3px}.tdi{height:70px}.tdn{min-height:28px}.tdy .btn{min-height:38px}.tdr{gap:5px}.tdo{padding:3px 8px 5px}}
@media(max-width:560px){.tdw{flex-direction:column}.tdl,.tdr{flex:none}.tdg{flex:none;height:180px}.tdb{overflow:auto}}
'''
# карточка приглашения такая же, как у похода
L = [l for l in d.s.split('\n') if l.startswith('#call') or l.startswith('body.touch #call') or l.startswith('@media(max-width:760px){body.touch #call')]
assert len(L) >= 7, len(L)
css = '\n'.join(re.sub(r'#call\b', '#tcall', re.sub(r'@keyframes (cll|clt)\{.*$', '', l)) for l in L) + '\n' + css
rep('</style>', css + '</style>')
d.save(sys.argv[2])
