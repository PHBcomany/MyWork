# v45, часть 3: старый Android без обновлений. Понятный совет, если просмотрщик совсем старый, и ровное меню на просмотрщиках 2020-2022 годов
import sys,re
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
# «если пусто, то …» без знаков ??, которых не знают просмотрщики до 2020 года
k=len(re.findall(r'\?\?',s));s,n=re.subn(r'([A-Za-z_$][\w$.]*(?:\([^()]*\))?)\?\?([\w$.]+)',r'nz(\1,\2)',s);assert n==k and '??' not in s,(n,k);print('?? заменено',n)
rep("const $=s=>document.querySelector(s),","const nz=(a,b)=>a==null?b:a;\nconst $=s=>document.querySelector(s),")
a="<script>\n// игра не смогла открыться: говорим об этом, а не крутим загрузку без конца\n";assert s.count(a)==1
O=open('/tmp/qa/town/src45/oldview.js',encoding='utf-8').read()
rep(" L.classList.add('on','bad');L.onclick=()=>location.reload()},true);\n</script>"," L.classList.add('on','bad');L.onclick=()=>location.reload()},true);\n"+O+"</script>")
rep("'Закройте лишние программы и нажмите на экран. Герой сохранён.'","/SyntaxError/.test(e.message)&&/Android/.test(navigator.userAgent)?'Телефону нужны свежие программы «Android System WebView» и «Google Chrome». Обновите их в Google Play и откройте игру снова. Герой сохранён.':'Закройте лишние программы и нажмите на экран. Герой сохранён.'")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p3 ok',len(s.encode()))
