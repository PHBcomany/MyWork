# p_misc.py <вход> <выход> : номер версии и мелкие исправления
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d = Doc(sys.argv[1], 'misc')
d.rep("const GAMEV=54;", "const GAMEV=55;")
d.save(sys.argv[2])
