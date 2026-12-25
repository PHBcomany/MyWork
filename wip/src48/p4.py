# версия 48, часть 4: клавиатура телефона больше не закрывает поле ввода
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
rep("let BKT=0;window.dgBack=()=>{","""// клавиатура телефона ложится поверх игры: сдвигаем страницу вверх ровно настолько, чтобы поле ввода осталось видно. k: какая доля экрана снизу закрыта, её сообщает программа телефона
let KBK=0,KBU=0;const kbFix=()=>{const a=document.activeElement,V=window.visualViewport,t=KBK>0&&a&&a.tagName==='INPUT'&&!/^(range|checkbox|radio|file)$/.test(a.type);let d=0;
 if(t){const r=a.getBoundingClientRect(),o=V?V.offsetTop:0,H=Math.min(innerHeight*(1-KBK),V?V.height:1e9);d=Math.max(0,Math.round(Math.min(r.bottom+KBU-o-H+12,r.top+KBU-o-8)))}
 if(d!==KBU){KBU=d;document.body.style.transform=d?`translateY(${-d}px)`:''}};
window.dgKb=k=>{KBK=k>.12&&k<1?k:0;kbFix();setTimeout(kbFix,250)};addEventListener('focusin',kbFix);addEventListener('focusout',()=>setTimeout(kbFix,200));addEventListener('resize',kbFix);
let BKT=0;window.dgBack=()=>{""")
# клавиша ввода на клавиатуре телефона делает то же, что кнопка рядом с полем
rep('<input id="cname" maxlength="16" autocomplete="off"','<input id="cname" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done"')
rep('<input maxlength="120" placeholder="Написать сообщение…" autocomplete="off">','<input maxlength="120" placeholder="Написать сообщение…" autocomplete="off" enterkeyhint="send">')
rep('maxlength="11" autocomplete="off" inputmode="numeric">','maxlength="11" autocomplete="off" inputmode="numeric" enterkeyhint="go">')
rep('maxlength="21" autocomplete="off" inputmode="decimal">','maxlength="21" autocomplete="off" inputmode="decimal" enterkeyhint="go">',2)
open(f if len(sys.argv)<3 else sys.argv[2],'w',encoding='utf-8').write(s);print('p4 ok',len(s))
