# телефон: окна без кнопки меню поверх, панель этажа не налезает на героя, кнопки для свитка, руны и питомца, тексты без клавиш
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
rep("body.touch:has(#modal.on) #mtog{display:none}","body.touch:has(#modal.on) #mtog,body.touch:has(#inv.on) #mtog,body.touch:has(#crw.on) #mtog,body.touch:has(#craft.on) #mtog,body.touch:has(#vend.on) #mtog,body.touch:has(#bigmap.on) #mtog{display:none}[data-x][hidden]{display:none!important}body:has(#modal.on) #chatb,body:has(#inv.on) #chatb,body:has(#crw.on) #chatb,body:has(#craft.on) #chatb,body:has(#vend.on) #chatb,body:has(#bigmap.on) #chatb{display:none!important}body.touch .tabs kbd,body.touch .hbtn kbd{display:none}")
rep("body.touch #ui-dungeon .top{top:6px;bottom:auto;left:50%;right:auto;transform:translateX(-50%) scale(.72);transform-origin:50% 0;max-width:none;width:auto}",
"body.touch #ui-dungeon .top{top:6px;bottom:auto;left:calc(50% + 36px);right:auto;transform:translateX(-50%) scale(.72);transform-origin:50% 0;max-width:calc((100% - 480px)/.72);min-width:0;width:max-content}body.touch #bossbar{top:8px;left:calc(50% + 36px);width:max-content;min-width:170px;max-width:min(400px,calc(100% - 480px))}body.touch #ui-dungeon:has(#bossbar[style*=block]) .top{display:none}body.touch #toast{top:84px}@media(max-width:1500px){body:not(.touch) #ui-dungeon .help{bottom:104px!important}}")
rep("function toast(t){","const tkx=t=>isTouch()?String(t).replace(/ \\((?:J|I|M|C|T|H|P|G|R|Y|Q)\\)/g,''):t;\nfunction toast(t){t=tkx(t);")
rep("$('#toast').appendChild(d);","{const q=$('#toast');while(q.children.length>(isTouch()?1:3))q.firstChild.remove();q.appendChild(d)}")
rep("function modal(title,html,btns){","function modal(title,html,btns){html=tkx(html);")
rep("вещи можно перетаскивать мышкой","вещи можно перетаскивать")
rep("d:'В подземелье клавиша R: герой","d:'В подземелье клавиша R или кнопка «Свиток»: герой")
rep("d:'В подземелье клавиша Y: +25%","d:'В подземелье клавиша Y или кнопка «Руна»: +25%")
rep("Нажмите на товар, чтобы купить. Shift: купить 5 раз.","Нажмите на товар, чтобы купить.${isTouch()?'':' Shift: купить 5 раз.'}")
rep("'Вы в онлайне. Нажмите Enter, чтобы написать'","isTouch()?'Вы в онлайне. Нажмите на значок чата, чтобы написать':'Вы в онлайне. Нажмите Enter, чтобы написать'")
# свиток возврата, руна силы и мясо для питомца: кнопка появляется, когда вещь есть
rep("function updUtil(){if(!S)return;","""let CTXT=0;
function useCtx(x){if(cur!==views.dungeon||P.dead)return;if(x==='r')useRune();if(x==='g')cur.feedPet();if(x==='s')modal('Свиток возврата','<p>Герой вернётся домой, вся добыча похода уйдёт на склад. Свиток исчезнет.</p>',[['Вернуться домой',()=>useScroll()],['Остаться',null,'ghost']]);CTXT=0}
function updCtx(){const t=performance.now();if(t-CTXT<250)return;CTXT=t;const c=[];if(cur===views.dungeon&&!P.dead){const q=S.cpet,m=(S.bag.meat||0)+(S.store.meat||0);if((S.store.scroll||0)>0)c.push(['s',S.store.scroll]);if((S.store.rune||0)>0||P.rune)c.push(['r',P.rune?Math.ceil(P.rune.t)+'с':S.store.rune]);if(q&&q.hp<q.max*.7&&m>0)c.push(['g',m])}
 for(const x of['s','r','g']){const i=c.findIndex(a=>a[0]===x),k=i<0?'':i+':'+c[i][1];$$(`[data-x="${x}"]`).forEach(b=>{if(b._k===k)return;b._k=k;b.hidden=i<0;if(i>=0){b.style.setProperty('--x',(502+60*i)+'px');const n=b.querySelector('.n');if(n)n.textContent=c[i][1]}})}}
function updUtil(){if(!S)return;updCtx();""")
rep("if(x==='f')eatSnack();updUtil()}))}","if(x==='f')eatSnack();if(x==='s'||x==='r'||x==='g')useCtx(x);updUtil()}))}")
rep("x==='j'?jump():x==='d'?dodge():x==='f'?eatSnack():potion();updUtil()});","x==='j'?jump():x==='d'?dodge():x==='f'?eatSnack():x==='s'||x==='r'||x==='g'?useCtx(x):potion();updUtil()});")
rep("""${x==='p'||x==='f'?`<i class="n">""","""${x==='s'||x==='r'||x==='g'?'<i class="n"></i>':x==='p'||x==='f'?`<i class="n">""")
rep("+utilBtn('f','pot','#7a5a2a','Еда',442,34,50);","+utilBtn('f','pot','#7a5a2a','Еда',442,34,50)+[['s','scroll','#4a5a9a','Свиток'],['r','rune','#9a5a2a','Руна'],['g','heart','#8a3a3a','Питомец']].map(a=>utilBtn(a[0],a[1],a[2],a[3],502,34,50).replace('<button ','<button hidden ')).join('');")
rep("""<i class="n">${foodN()}</i><i class="key">H</i></button>`;""","""<i class="n">${foodN()}</i><i class="key">H</i></button>`+[['s','scroll','#4a5a9a','Свиток возврата: домой вместе с добычей','R'],['r','rune','#9a5a2a','Руна силы: +25% к урону на 60 секунд','Y'],['g','heart','#8a3a3a','Накормить питомца мясом: +50% здоровья','G']].map(a=>`<button class="slot" hidden data-x="${a[0]}" data-n="${a[3]}"><span class="ic" style="--c:${a[2]}">${svg(a[1])}</span><i class="n"></i><i class="key">${a[4]}</i></button>`).join('');""")
open(p,'w',encoding='utf-8').write(s);print('patch8 ok',len(s))
