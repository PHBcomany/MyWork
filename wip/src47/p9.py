# версия 47, часть 9: карточка друга коротко говорит, что сделает нажатие; старые телефоны: кнопки, где содержимое стоит сеткой
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
# на телефоне длинное название съедало конец строки, и слово «войти» не было видно
rep("go=run(p)&&!same;return`<button class=\"pm","r=run(p),go=r&&!same;return`<button class=\"pm")
rep("go?where(p)+' · войти':where(p)","go?`Войти: этаж ${r.f} · ${biome(r.f).n}`:where(p)")
# Android 8: кнопка не умеет быть сеткой
rep("'#mtog,#micro button,.mx{align-items:center;justify-content:center}#micro button,.mx{display:flex}","'#mtog,#micro button,.mx,#mg .rn{align-items:center;justify-content:center}#micro button,.mx,#mg .rn{display:flex}.pm{position:relative;display:block}.pm b,.pm i,.pm em{display:block}.pm b{padding-right:22px}.pm span{position:absolute;right:10px;top:6px}.sdc{display:flex}.sdc>.fdi{flex:none;margin-right:10px}")
open(f,'w',encoding='utf-8').write(s);print('p9 ok',len(s))
