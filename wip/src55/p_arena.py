# p_arena.py <вход> <выход> : герой на арене стоит на полу. Высота земли оставалась от столицы: там, где в городе дом, терраса или мостик, герой висел в воздухе
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d = Doc(sys.argv[1], 'arena')
d.rep("const H=anHall(W.R);sc.add(H.g);anLight(1);\n   setHero(sc);fxWarm();", "const H=anHall(W.R);sc.add(H.g);anLight(1);\n   groundH=null;P.gh=0;setHero(sc);fxWarm();")
d.save(sys.argv[2])
