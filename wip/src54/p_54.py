# p_54.py <вход> <выход> : номер версии
import sys
s=open(sys.argv[1],encoding='utf-8').read();a='GAMEV=53';assert s.count(a)==1,s.count(a);s=s.replace(a,'GAMEV=54')
open(sys.argv[2],'w',encoding='utf-8').write(s)
