# p_tal.py <вход> <выход> : свои ветки талантов у каждого класса, новое окно, общие ветки и «Промысел» убраны
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'tal')
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()

d.cut("// таланты\nconst GEN=[", "\n// ===== Окно сумки, экипировки и талантов =====", rd('tal54.js').rstrip('\n') + '\n')

# значки: лапа питомца и рог вызова
d.rep("const IP={snowb:", "const IP={paw:'M12 11.500c3 0 6 3.200 6 6.300 0 2.400-1.900 3.200-3.600 2.700-1.600-.5-3.200-.5-4.800 0-1.700.5-3.600-.3-3.600-2.700 0-3.100 3-6.300 6-6.300zM5.200 8.500a2.100 2.800 0 1 0 .01 0zM9.300 2.800a2.100 3 0 1 0 .01 0zM14.700 2.800a2.100 3 0 1 0 .01 0zM18.800 8.500a2.100 2.800 0 1 0 .01 0z',taunt:'M3 10v4l3 1 1 5h3l-1-4.500L18 19V5L6 9zM20 8.500c1.300.9 2 2.100 2 3.500s-.7 2.600-2 3.500z',\nsnowb:")

# окно талантов
d.cut(" if(invTab==='tal'){const fr=talFree();\n", " const it=selItem();\n",
""" if(invTab==='tal'){const fr=talFree(),spent=talSpent(),tot=spent+fr,nx=talNext(S.lv||1);
  el.innerHTML=`<div class="talhd"><div><h3>Таланты · ${esc(DB.chars[DB.cur].name)}</h3><div class="sm dim">${nx?`Очко таланта даётся раз в ${TALENT_EVERY} уровня, следующее на ${nx} уровне`:'Все очки за уровни получены'}. Ещё очки даёт тренировка в оплоте класса. Чем больше очков в ветке, тем глубже она открывается.${talPool()>talEarned(S.lv||1)+(S.trn||0)+(S.tb||0)?' Очки из прежних версий сохранены, новые добавятся, когда уровень их догонит.':''}</div><div class="tbar"><i style="width:${tot?Math.round(spent/tot*100):0}%"></i></div></div><div class="pts"><b>${fr}</b> свободно<br><span class="sm">вложено ${spent}</span></div></div>
  <div class="tal" style="--cc:${hx(C.col)}">${TALS().map(br=>{const bs=brSpent(br);return `<div class="br"><div class="brh"><span class="ic" style="--c:${hx(C.col)}">${svg(br.ic)}</span><span class="brn"><b>${br.b}</b><i>${br.s}</i></span><em>${bs}</em></div>${br.t.map((tt,k)=>{const r=talRank(tt),ok=talOk(tt),n=tt.need-bs,lock=n>0;
   return `${k?`<div class="lnk ${lock?'':'on'}"></div>`:''}<button class="tn ${r?'has':''} ${r>=tt.max?'full':''} ${lock?'lock':''} ${ok&&!r?'can':''} ${tt.max===1?'one':''}" data-tal="${tt.id}" ${ok?'':'aria-disabled="true"'}><span class="tic">${talIc(tt)}<em class="rk">${r}/${tt.max}</em></span><span class="ttx"><b>${tt.n}</b><span>${talTxt(tt,r)}</span>${lock?`<i>Откроется через ${n} ${ruN(n,'очко','очка','очков')} в этой ветке</i>`:''}</span></button>`}).join('')}</div>`}).join('')}</div>
  <div class="mbtn"><button class="btn ghost" id="talreset">Сбросить таланты</button></div>`;
  el.querySelectorAll('[data-tal]').forEach(b=>b.onclick=()=>{const tt=TBY[b.dataset.tal],br=TALS()[tt.b],n=tt.need-brSpent(br);if(!talOk(tt)){toast(talRank(tt)>=tt.max?'Этот талант изучен полностью':n>0?`Сначала вложите в ветку «${br.b}» ещё ${n} ${ruN(n,'очко','очка','очков')}`:`Нет свободных очков.${nx?` Следующее на ${nx} уровне`:''}`);return}sfx('click');S.tal[tt.id]=talRank(tt)+1;save();renderInv();updDot()});
  $('#talreset').onclick=()=>{if(!talSpent())return;S.tal={};save();renderInv();updDot();toast('Все очки талантов снова свободны')};return}
""")
d.rep("const talNum=v=>", "const ruN=(n,a,b,c)=>{const q=n%100,w=n%10;return q>10&&q<20?c:w===1?a:w>1&&w<5?b:c};\nconst talNum=v=>")

# вид окна: три ветки рядом
d.rep(".tal{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:14px;align-items:start}@media(max-width:1299px){.tal{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:1300px){#inv.wtal .ibox{width:min(1440px,96vw)}}@media(max-width:700px){.tal{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:480px){.tal{grid-template-columns:1fr!important}}",
      ".tal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px;align-items:start}@media(min-width:1180px){#inv.wtal .ibox{width:min(1160px,96vw)}}@media(max-width:699px){.tal{grid-template-columns:1fr!important}}")
d.rep(".brh em{margin-left:auto;", ".brn{display:flex;flex-direction:column;min-width:0;line-height:1.15}.brn b{font-weight:700}.brn i{font:400 12.5px/1.3 Rubik;color:var(--dim)}.ttx span b{color:var(--gold);font-weight:600;font-size:inherit!important}.ttx u{text-decoration:none;color:#9be08a;font-weight:600;white-space:nowrap}.ttx u::before{content:'\\2192';margin:0 3px;color:var(--dim)}.tsk{display:block;width:100%;height:100%;border-radius:8px;overflow:hidden}.tn .tic .tsk svg{width:100%;height:100%;display:block}.tn:not(.has) .tsk{filter:grayscale(.75) brightness(.75)}.tn.one .tic{border-radius:50%}.tn.one .tic .tsk{border-radius:50%}\n.brh em{margin-left:auto;")
d.rep(".aspect-ratio:1}.tal{grid-template-columns:repeat(3,minmax(0,1fr))}.tal .br{", ".aspect-ratio:1}.tal{gap:8px}.tal .br{") if d.s.count(".aspect-ratio:1}.tal{grid-template-columns:repeat(3,minmax(0,1fr))}.tal .br{") else d.rep("aspect-ratio:1}.tal{grid-template-columns:repeat(3,minmax(0,1fr))}.tal .br{", "aspect-ratio:1}.tal{gap:8px}.tal .br{")

# прежние прибавки, которых больше нет: опыт, пауза между рунами, долгие эликсиры, сытость, сила зелий, чутьё спуска, скорость сбора, радиус
d.rep("(tal('xpp')+czXP()", "(czXP()")
d.rep("RCD-tal('rcdr')", "RCD", 2)
d.rep("t:b.t*(1+tal('elt')/100)}", "t:b.t}")
d.rep("dHun=d=>Math.round((d.hun||40)*(1+tal('foodp')/100)),rHun=k=>Math.round(FOODV[k]*(1+tal('foodp')/100));", "dHun=d=>Math.round(d.hun||40),rHun=k=>Math.round(FOODV[k]);")
d.rep("+Math.round(dd.hun*(1+tal('foodp')/100)))", "+Math.round(dd.hun))")
d.rep("const hun=Math.round(r.hun*(1+tal('foodp')/100));", "const hun=Math.round(r.hun);")
d.rep("if(hole>=0&&tal('sight'))for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)seenA[hole+j*N+i]=1;", "")
d.rep("P.max*.4*(1+tal('potp')/100)", "P.max*.4", 2)
d.rep("Rr=(wt.r||1)*(1+tal('aoep')/100);", "Rr=wt.r||1;")
d.rep("g.t+=dt*(g.it.rv?1:1+tal('gsp')/100);", "g.t+=dt;")
d.rep("+Math.round(FOODV[k]*(1+tal('foodp')/100)))", "+FOODV[k])")

# арена: там таланты молчат, чтобы бой решало умение
d.rep("Зелья, еда, руны и питомцы не участвуют.</p>`", "Зелья, еда, руны, таланты и питомцы не участвуют.</p>`")
d.save(sys.argv[2])
