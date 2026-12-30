# p_arwin.py <вход> <выход> : рейтинг, награды, окно арены, достижения и задания дня
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d=Doc(sys.argv[1],'arwin')
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
import base64
pic='data:image/webp;base64,'+base64.b64encode(open(os.path.join(H,'arpic.webp'),'rb').read()).decode()
a="function dungeonGate(d,md){if(!S)return;"
d.rep(a,rd('arwin.js')+a)
i=d.s.find('</style>'); d.s=d.s[:i]+rd('arwin.css').replace('@PIC@',pic)+d.s[i:]
d.rep(" ['nyst','Звезда Арвендела',"," ['ar1','Выход на песок','Победите на арене','arw',1,60],['ar25','Гладиатор','Победите на арене 25 раз','arw',25,400],['ar100','Любимец трибун','Победите на арене 100 раз','arw',100,1200],['ars','Без поражений','Победите на арене 5 раз подряд','ars',5,300],['arg','Золотая лига','Наберите на арене рейтинг 1300','arr',1300,600],['arz','Легенда арены','Наберите на арене рейтинг 1900','arr',1900,2500],\n ['nyst','Звезда Арвендела',")
d.rep("const ASL={hb1:5,","const ASL={ar1:2,ar25:5,ar100:12,ars:4,arg:8,arz:20,hb1:5,")
d.rep("['boss','Победите босса',1,150]];","['boss','Победите босса',1,150],['arena','Победите на арене',2,90]];")
# портал столицы и распорядитель арены у портала
d.rep("[['В подземелья',()=>dungeonGate()],['Домой',()=>goL('home'),'ghost']]),['Отмена',null,'ghost']])}})}","[['В подземелья',()=>dungeonGate()],['На арену',()=>arnWin(),'ghost'],['Домой',()=>goL('home'),'ghost']]),['Отмена',null,'ghost']])}})}")
d.rep(" const mkMark=ch=>{const v=VB();(ch==='!'?",rd('arnpc.js')+" const mkMark=ch=>{const v=VB();(ch==='!'?")
d.rep("в любое открытое подземелье или домой.</p>'","в любое открытое подземелье, на арену или домой.</p>'")
d.rep("label:'Портал: подземелья и дом',act()","label:'Портал: подземелья, арена и дом',act()")
d.rep("'gate','Портал: подземелья и дом']","'gate','Портал: подземелья, арена и дом']")
d.rep("Портал у южных ворот ведёт в подземелья и домой.</div>","Портал у южных ворот ведёт в подземелья, на арену и домой.</div>")
d.rep(" const SHOPS={"," const GNG={g:null,t:0,k:0};function gongTick(dt){if(!GNG.g||GNG.t<=0)return;GNG.t=Math.max(0,GNG.t-dt*.4);GNG.k+=dt;GNG.g.rotation.x=-Math.sin(GNG.k*7)*.34*GNG.t*GNG.t}\n const SHOPS={\n  arena(){const n=npcs.find(q=>q.shop==='arena');if(n)n.m.userData.cs=.32;GNG.t=1;GNG.k=0;sfx('gong',{v:.45});arnWin()},")
d.rep(" function updNPC(dt){"," function updNPC(dt){gongTick(dt);")
d.rep("gate:'gate',hearth:'fire'}","gate:'gate',hearth:'fire',arena:'gong'}")
d.rep('gate:[["...ssssss..."','gong:[["wwwwwwwwwwww",".w........w.",".w..gggg..w.",".w.goooog.w.",".wgooyyoogw.",".wgoyyyyogw.",".wgoyyyyogw.",".wgooyyoogw.",".w.goooog.w.",".w..gggg..w.",".w........w.","www......www"],{w:0x9a6236,g:0xa86a24,o:0xe8ac3c,y:0xffeaa0}],\ngate:[["...ssssss..."')
d.rep("['Службы',['hearth',","['Службы',['hearth','arena',")
d.rep(" hearth:{ap:FKA("," arena:{ap:FKA('tail',1,0x8a3a1e,2,{brow:1}),E:Object.assign(fkPl(0xd0a050,0x2f56b8,1),{head:null,back:FKT('cape',0xa8283a,{D:1,tr:0xe8b84a})}),tool:'hammer',tc:0xe8b84a},\n hearth:{ap:FKA(")
d.save(sys.argv[2])
