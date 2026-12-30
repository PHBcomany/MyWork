# p_arwin.py <вход> <выход> : рейтинг, награды, окно арены, достижения и задания дня
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d=Doc(sys.argv[1],'arwin')
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
a="function dungeonGate(d,md){if(!S)return;"
d.rep(a,rd('arwin.js')+a)
i=d.s.find('</style>'); d.s=d.s[:i]+rd('arwin.css')+d.s[i:]
d.rep(" ['nyst','Звезда Арвендела',"," ['ar1','Выход на песок','Победите на арене','arw',1,60],['ar25','Гладиатор','Победите на арене 25 раз','arw',25,400],['ar100','Любимец трибун','Победите на арене 100 раз','arw',100,1200],['ars','Без поражений','Победите на арене 5 раз подряд','ars',5,300],['arg','Золотая лига','Наберите на арене рейтинг 1300','arr',1300,600],['arz','Легенда арены','Наберите на арене рейтинг 1900','arr',1900,2500],\n ['nyst','Звезда Арвендела',")
d.rep("const ASL={hb1:5,","const ASL={ar1:2,ar25:5,ar100:12,ars:4,arg:8,arz:20,hb1:5,")
d.rep("['boss','Победите босса',1,150]];","['boss','Победите босса',1,150],['arena','Победите на арене',2,90]];")
# портал столицы
d.rep("[['В подземелья',()=>dungeonGate()],['Домой',()=>goL('home'),'ghost']]),['Отмена',null,'ghost']])}})}","[['В подземелья',()=>dungeonGate()],['На арену',()=>arnWin(),'ghost'],['Домой',()=>goL('home'),'ghost']]),['Отмена',null,'ghost']])}})}")
d.save(sys.argv[2])
