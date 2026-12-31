# p_hud.py <вход> <выход> : интерфейс боя: ряд временных усилений, щит на полосе здоровья, запасные заряды, щит друга
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'hud')
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()

d.rep(' let HE=null;const setP=(s,v)=>{', rd('hud54.js') + ' let HE=null;const setP=(s,v)=>{')
d.rep("P.cd[i]/C.sk[i][2];setP(s,v);", "P.cd[i]/C.sk[i][2];setP(s,v);if(i>=0)chgBadge(s,i);")
d.rep("HE.t.forEach(s=>setP(s,(P.tnc||0)/TNCD));", "HE.t.forEach(s=>setP(s,(P.tnc||0)/TNCD));chips();")
d.rep('<div class="hint p" id="dhint"></div>', '<div class="hint p" id="dhint"></div><div id="bfs"></div>')
# запас щита на полосе здоровья
d.rep('<i id="uhp"></i><s id="uhpt"></s>', '<i id="uhp"></i><u id="ushd" hidden></u><s id="uhpt"></s>')
d.rep("$('#uhpt').textContent=`${Math.ceil(hp)} / ${Math.round(P.max)}`;", "{const q=cur===views.dungeon&&!ANON&&P.shd>0?P.shd:0,u=$('#ushd');u.hidden=!q;if(q){const w=Math.min(60,q/P.max*100);u.style.width=w+'%';u.style.left=Math.min(100-w,hp/P.max*100)+'%'}$('#uhpt').textContent=`${Math.ceil(hp)} / ${Math.round(P.max)}${q?' · щит '+Math.ceil(q):''}`}")
d.rep('</style>', """
/* временные усиления у ног героя */
#bfs{position:absolute;left:50%;bottom:104px;transform:translateX(-50%);display:flex;gap:6px;z-index:3}.hint.on+#bfs{bottom:160px}
.bf{position:relative;width:40px;height:40px;border-radius:10px;border:2px solid #b8873a;background:#15101a;box-shadow:0 2px 8px #000a,inset 0 0 6px #000c;flex:none;animation:bfin .18s ease-out}@keyframes bfin{from{transform:scale(.5);opacity:0}}
.bf .ic{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:8px}.bf .ic svg{width:56%;height:56%;margin-top:-8px}.bf .cd{border-radius:8px}
.bf b{position:absolute;left:0;right:0;bottom:0;text-align:center;font:700 12px/13px Rubik,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000,0 0 4px #000}
.bf .n{position:absolute;right:-8px;top:-8px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#1b1624;border:1px solid #ffffff50;font:700 11px/15px system-ui,sans-serif;color:#ffe9a8;font-style:normal;text-align:center}
.bf::after{content:attr(data-n);position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);white-space:nowrap;background:#000d;padding:4px 8px;border-radius:6px;font-size:12px;opacity:0;pointer-events:none;transition:opacity .15s}.bf:hover::after{opacity:1}
body.touch #bfs{bottom:74px;transform:translateX(-50%) scale(.84);transform-origin:50% 100%;pointer-events:none}body.touch .hint.on+#bfs{bottom:128px}body.arn #bfs,body.dmode #bfs{display:none}
.slot.chg .cd,.mb.chg .cd{opacity:.42}.mb.sk .n{right:auto;left:50%;top:1px;transform:translateX(-50%)}
.ubar u{position:absolute;top:0;bottom:0;text-decoration:none;background:linear-gradient(#fff4cc,#ecca62 50%,#b8882a);opacity:.92;box-shadow:inset 1px 0 0 #fff8,0 0 6px #ffd87080;transition:left .15s,width .15s}
.ubar u[hidden]{display:none}
/* у танков на кнопку больше: в небольшом окне панель умений не должна прятаться под меню справа и под кнопкой чата */
@media(min-width:821px) and (max-width:1080px){body:not(.touch) .slot{width:51px;height:51px}body:not(.touch) .slot.big{width:56px;height:56px}body:not(.touch) #bar{gap:4px;left:calc(50% - 22px)}}
/* свободные и вложенные очки: на узком телефоне блок сжимался, и слова выезжали за край окна */
.talhd .pts{flex:none;white-space:nowrap}
</style>""")
# щит виден и у друга
d.rep("if(q)o.dn=q}", "if(q)o.dn=q}if(P.shd>0&&!ANON)o.sh=P.shc|0;")
d.rep("p.nw=1;p.cp=Array.isArray(r.cp)?", "p.nw=1;p.dn=N1(r.dn,0,20);p.sh=N1(r.sh,0,0xffffff)|0;p.cp=Array.isArray(r.cp)?")
d.save(sys.argv[2])
