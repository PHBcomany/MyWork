# p_misc.py <вход> <выход> : номер версии и мелкие исправления
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d = Doc(sys.argv[1], 'misc')
d.rep("const GAMEV=53;","const GAMEV=54;")
# список заданий есть у героя сразу: карта столицы могла спросить о нём раньше, чем герой войдёт в город, и игра замирала
d.rep("order:[],xp:{},beds:[-1,-1,-1],bag:{}});","order:[],xp:{},beds:[-1,-1,-1],bag:{},quests:[]});")
d.rep("S=ch?ch.S:null;avFix(S);if(S){","S=ch?ch.S:null;avFix(S);if(S){qInit();")
d.rep("continue;const h=S.quests.find(q=>q.src===n.qid);if(h&&!qReady(h)","continue;const h=(S.quests||[]).find(q=>q.src===n.qid);if(h&&!qReady(h)")
d.save(sys.argv[2])
