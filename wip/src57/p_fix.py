# p_fix.py <вход> <выход> : исправления после версии 56. Правила, мир и сохранение прежние, с версией 56 можно играть вместе
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'fix')
# название удара босса стояло на строке обычной высоты и наполовину уходило под рамку полоски
d.rep("#bcast{height:22px}#bcast span{line-height:14px}", "#bcast{height:22px;line-height:14px}#bcast span{display:block;line-height:14px}@media(max-width:700px){body.touch #bcast{height:auto}body.touch #bcast span{white-space:normal}}")
# сообщения закрывали нижнюю часть панели босса на телефоне: пока она на экране, они стоят под ней, с запасом на полоску удара
d.rep("let TOMX=3;function toast(t,ms){", """let TOMX=3;
const toMax=()=>!isTouch()?TOMX:$('#fallen').classList.contains('on')||innerWidth<=840&&(TOMX<2||document.body.classList.contains('arn'))||innerWidth<=700&&cur===views.dungeon?0:1;
function toTop(){const q=$('#toast'),w=innerWidth,at=s=>{const r=$(s).getBoundingClientRect();return r.height?r.bottom+6:0};q.style.top='';if(document.body.classList.contains('arn'))return;let y=at('#bossbar');if(y&&!$('#bcast').classList.contains('on'))y+=isTouch()&&w<=700?42:28;y=Math.max(y,at('#fallen'));if(!y)return;const t=q.getBoundingClientRect().top;if(y>t)q.style.top=parseFloat(getComputedStyle(q).top)+y-t+'px'}
function toast(t,ms){""")
d.rep("while(q.children.length>(isTouch()?1:TOMX))", "while(q.children.length>toMax())")
d.rep("q.firstChild.remove();q.appendChild(d)}setTimeout(()=>d.remove(),ms||2900)}", "q.firstChild.remove();toTop();q.appendChild(d)}setTimeout(()=>d.remove(),ms||2900)}")
d.rep("if(on)$('#bossbar').append(p);else if(p.parentNode.id==='bossbar')$('#cph').after(p)};", "if(on)$('#bossbar').append(p);else if(p.parentNode.id==='bossbar')$('#cph').after(p);toTop()};")
d.rep("function fallen(on){const el=$('#fallen');el.classList.toggle('on',!!on);if(on){", "function fallen(on){const el=$('#fallen');el.classList.toggle('on',!!on);if(!on)toTop();if(on){")
d.rep("el.querySelector('button').onclick=()=>dieEnd(1)}}", "el.querySelector('button').onclick=()=>dieEnd(1);toTop()}}")
# на арене с телефона сообщение внизу наезжало на кнопку прыжка: теперь оно между кругом движения и кнопками
d.rep("body.arn.touch #toast{top:auto;bottom:12px}", "body.arn.touch #toast{top:auto;bottom:12px;left:calc(50% - 40px)}")
d.rep("body.touch #toast div{padding:2px 9px 3px;font-size:13px;line-height:1.3}", "body.touch #toast div{padding:2px 9px 3px;font-size:13px;line-height:1.3;max-width:calc(100vw - 460px)}@media(max-width:700px){body.touch #toast div{font-size:12px}body.arn.touch #toast{left:calc(50% - 44px)}body.arn.touch #toast div{max-width:186px}}")
# на узком экране фаза босса стоит отдельной строкой: без точки в её начале, а на самом узком ещё и короче, чтобы не рвалась пополам
d.rep("t=`· фаза ${ph} · ${b.rage?'ЯРОСТЬ':`ярость через ${mm/60|0}:${String(mm%60).padStart(2,'0')}`}`,el=$('#bph')",
      "tc=isTouch(),t=`${innerWidth<=(tc?900:1180)?'':'· '}фаза ${ph} · ${b.rage?'ЯРОСТЬ':`ярость ${tc&&innerWidth<=700?'':'через '}${mm/60|0}:${String(mm%60).padStart(2,'0')}`}`,el=$('#bph')")
d.rep("body.touch #bcast span{white-space:normal}}", "body.touch #bcast span{white-space:normal}}@media(max-width:900px){body.touch #bossbar h3 .sm{display:block}}@media(max-width:700px){body.touch #bossbar{padding:4px 4px 6px}body.touch #bossbar h3{font-size:12px}}@media(max-width:1180px){body:not(.touch) #bossbar h3 .sm{display:block}}")
# номер обновления виден в настройках. По сети сверяется только номер версии: 56 и 56.1 играют вместе
d.rep("const GAMEV=56;", "const GAMEV=56,GAMEU=1;")
d.rep("Версия игры: ${GAMEV}${window.dgAds", "Версия игры: ${GAMEV}.${GAMEU}${window.dgAds")
d.save(sys.argv[2])
