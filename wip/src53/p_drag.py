# p_drag.py <вход> <выход> : вещь из сумки тянется мышью и не застревает на экране
import sys,os
D=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,D)
from lib import Doc
d=Doc(sys.argv[1],'drag')
d.rep("body.touch{user-select:none;-webkit-user-select:none}","body{user-select:none;-webkit-user-select:none}input,textarea{user-select:text;-webkit-user-select:text}img{-webkit-user-drag:none}")
d.rep(".cell.dropok{box-shadow:",".hside.dropok{box-shadow:0 0 0 6px rgba(255,215,106,.07),0 0 0 8px rgba(255,215,106,.85);border-radius:4px}.cell.dropok{box-shadow:")
s=d.s
new=open(D+'/drag.js',encoding='utf-8').read().rstrip('\n')
A,B=new.split('\n//====\n')
# общая часть: одна иконка у курсора, и она исчезает при любом конце движения
a="// перетаскивание мышкой: сумка, сундук, слоты экипировки\nlet drag=null,dragJust=false;\nfunction dragStart(e,b){"
assert s.count(a)==1
i=s.index(a);j=s.index("\nfunction dropAt(x,y){",i)
s=s[:i]+A+s[j:]
a="function resDrag(e,b){"
assert s.count(a)==1
i=s.index(a);j=s.index("\n// вещь тянут мышью",i)
s=s[:i]+B+s[j:]
d.s=s
d.rep("function closeInv(){$('#inv').classList.remove('on');","function closeInv(){if(dragOff)dragOff();$('#inv').classList.remove('on');")
d.save(sys.argv[2])
