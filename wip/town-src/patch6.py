# телефон: подсказка-кнопка стоит под героем между джойстиком и умениями и срабатывает, даже когда джойстик зажат
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
ICON="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffe0a0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 13V5.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V12m0-.5a1.5 1.5 0 0 1 3 0V16c0 3-2 5-5 5h-1.500c-2 0-3-1-4-2.500L5 15.500a1.500 1.500 0 0 1 2.500-1.600L9 15.500V11'/%3E%3C/svg%3E"
rep("body.touch .hint{bottom:auto;top:40%;font-size:15px}body.touch #ui-home .hint,body.touch #ui-city .hint,body.touch #ui-dungeon .hint{bottom:auto}",
"body.touch .hint{padding:9px 16px 9px 12px;font-size:15px;line-height:1.25;white-space:normal;text-align:left;align-items:center;gap:8px;max-width:calc(100% - 430px);width:max-content;background:linear-gradient(180deg,#5a3f17f2,#33230df2);box-shadow:0 0 0 3px #0006,0 4px 14px #000a;touch-action:manipulation}body.touch .hint.on{display:flex}body.touch .hint::before{content:'';flex:none;width:24px;height:24px;background:url(\""+ICON+"\") center/contain no-repeat}body.touch .hint:active{filter:brightness(1.35)}body.touch #ui-home .hint,body.touch #ui-city .hint,body.touch #ui-dungeon .hint{bottom:64px;left:calc(50% - 15px)}")
rep("el.classList.add('on');el.onclick=()=>it.act()}else el.classList.remove('on')}",
"el.classList.add('on');el.onclick=()=>it.act();if(!el._tb){el._tb=1;el.addEventListener('touchend',e=>{const t=e.changedTouches[0],r=el.getBoundingClientRect();if(!t||t.clientX<r.left-14||t.clientX>r.right+14||t.clientY<r.top-14||t.clientY>r.bottom+14)return;e.preventDefault();if(el.onclick)el.onclick()},{passive:false})}}else el.classList.remove('on')}")
open(p,'w',encoding='utf-8').write(s);print('patch6 ok',len(s))
