# p_arena.py <вход> <выход> : арена внутри замыкания подземелья
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d=Doc(sys.argv[1],'arena')
H=os.path.dirname(os.path.abspath(__file__))
code=''.join(open(os.path.join(H,f),encoding='utf-8').read() for f in ('arhall.js','arfight.js') if os.path.exists(os.path.join(H,f)))
d.rep(" views.dungeon={coop,",code+" views.dungeon={coop,")
d.save(sys.argv[2])
