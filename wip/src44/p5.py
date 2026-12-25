# v44, часть 5: свои значки вместо смайлов (карта, список мест, спутник), стрелки кнопок
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src44/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
i=s.index("const pxImg=(t,a,o)=>");j=s.index("\n",i)+1;s=s[:j]+open(D+'mico.js',encoding='utf-8').read().rstrip('\n')+'\n'+s[j:]
i=s.index(" const ICO={auction:");j=s.index("hearth:'🔥'};\n",i)+len("hearth:'🔥'};\n");s=s[:i]+s[j:]
# знаки на вывесках и на карте одни и те же; тёмные на тёмном круге не видны, поэтому светлее
rep(" const emblem=e=>{"," for(const k in EMB)if(!MIP[k])MIP[k]=[EMB[k][0],Object.assign({},EMB[k][1],{mask:{k:0xb58af0},note:{k:0x6ad8f0},guild:{k:0xf0c060,b:0xb03a4c},pick:{k:0x8a94a4,s:0xdfe6f0,w:0xb07c44},hammer:{k:0x6a7486,s:0xc8d0dc,w:0xb07c44},axe:{k:0x6a7486,s:0xdfe6f0,w:0xb07c44},flask:{k:0x9ab0c0,w:0xe8f4fa,g:0x6ad86a},gem:{k:0x6a3ab0,w:0xf0e0ff,y:0xb070ff},bag:{k:0x7a5230,b:0xc89a64,g:0xf0c050}}[k]||{})];\n const emblem=e=>{")
rep(" EMB.crown=["," MIP.crown=EMB.crown=[")
rep("ctx.arc(x0,z0,mine?9:7.5,0,7);ctx.fill();pts.push({x:x0,y:z0,r:8,t:q[3]});ctx.font='10px sans-serif';ctx.fillText(ICO[q[2]]||'•',x0,z0+1)}","ctx.arc(x0,z0,mine?10:8.5,0,7);ctx.fill();pts.push({x:x0,y:z0,r:9,t:q[3]});miDraw(ctx,q[2],x0,z0,14)}")
rep("x.arc(X(q[0]),Z(q[1]),mine?17:14,0,7);x.fill();pts.push({x:X(q[0]),y:Z(q[1]),r:16,t:q[3]});x.font='17px sans-serif';x.fillText(ICO[q[2]]||'•',X(q[0]),Z(q[1])+1);}","x.arc(X(q[0]),Z(q[1]),mine?21:18,0,7);x.fill();pts.push({x:X(q[0]),y:Z(q[1]),r:18,t:q[3]});miDraw(x,q[2],X(q[0]),Z(q[1]),28)}")
rep("ly=Z(q[1])+30,","ly=Z(q[1])+33,")
rep("${ICO[id]} ${esc(q[3])}","${mico(id)}${esc(q[3])}")
rep(".bleg span.me{color:var(--gold);font-weight:600}",".bleg span.me{color:var(--gold);font-weight:600}.pix.mi{width:18px;height:18px;vertical-align:-4px;margin-right:6px;filter:none}")
# карта: список мест справа от карты в три столбца, а не под ней
rep("#bigmap{position:absolute;left:50%;top:50%;","#bigmap{position:absolute;left:50%;top:50%;width:max-content;")
rep(".bleg{font-size:13px;min-width:190px;max-width:240px}.bleg div{margin-bottom:8px}",".bleg{font-size:13px;display:flex;flex-wrap:wrap;gap:4px 18px;flex:1 1 0;min-width:190px}.bleg div{margin-bottom:8px}.bmh{float:right;font:400 13px Rubik,sans-serif;margin:4px 0 0 24px}.bmw{flex-wrap:nowrap}@media(max-width:760px){.bmw{flex-wrap:wrap}}")
rep("ch2=Math.min(ch,innerHeight-150)","ch2=Math.min(ch,innerHeight-100)")
rep('<h2>Столица Арвендел</h2><div class="bmw">','<h2>Столица Арвендел<span class="sm dim bmh">${isTouch()?"Нажмите, чтобы закрыть":"Клик или M: закрыть"}</span></h2><div class="bmw">')
rep('${leg}<p class="sm dim">Клик или M: закрыть</p></div>','${leg}</div>')
rep("""$('#cpn').textContent=`${c.k==='bear'?'🐻':'🐺'} ${c.n} · ${Math.max(0,Math.round(c.hp))}/${Math.round(c.max)}`;""","""const t=`${c.n} · ${Math.max(0,Math.round(c.hp))}/${Math.round(c.max)}`;if(el._t!==t+c.k){el._t=t+c.k;$('#cpn').innerHTML=mico(c.k==='bear'?'bear':'wolf')+esc(t)}""")
rep(""" aria-label="Показать всю серию">▶</button>"""," aria-label=\"Показать всю серию\"><i class=\"ply\"></i></button>")
rep("disabled'}>◀</button>","disabled'} aria-label=\"Назад\"><i class=\"ply l\"></i></button>")
rep("disabled'}>▶</button>","disabled'} aria-label=\"Дальше\"><i class=\"ply\"></i></button>")
rep(".pix{image-rendering:pixelated;width:70%;height:70%}",".ply{display:inline-block;width:0;height:0;border:solid transparent;border-width:.42em 0 .42em .7em;border-left-color:currentColor;vertical-align:-.05em}.ply.l{transform:scaleX(-1)}.mvc .ply{display:inline-block;width:0;height:0;border-radius:0;background:none;margin:0 2px 0 4px}.pix{image-rendering:pixelated;width:70%;height:70%}")
# портрет: пустая картинка (видеокарта была занята) не запоминается, рисуем ещё раз
rep("let portKey=null;function makePortrait(){","let portKey=null,portN=0;function makePortrait(){")
rep("R.readRenderTargetPixels(rt,0,0,N,N,px);R.setRenderTarget(null);rt.dispose();","R.readRenderTargetPixels(rt,0,0,N,N,px);R.setRenderTarget(null);rt.dispose();{let k=0;for(let i=0;i<px.length&&!k;i+=388)k=px[i]!==px[0]||px[i+1]!==px[1];if(k)portN=0;else if(++portN<6)portKey=null}")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p5 ok',len(s.encode()))
