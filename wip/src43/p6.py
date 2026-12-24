# версия 43: королевская аллея между рекой и замком
import sys
src=open(sys.argv[1],encoding='utf-8').read()
a=" // парк: пруд с камышом, круговая дорожка, скамьи, клумбы и беседка\n"
assert src.count(a)==1
src=src.replace(a,open('/tmp/qa/town/src43/avenue.js',encoding='utf-8').read()+a)
open(sys.argv[2],'w',encoding='utf-8').write(src)
