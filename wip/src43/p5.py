# версия 43: торговая площадь: фонтан и прилавки в том же стиле, что дома
import sys
src=open(sys.argv[1],encoding='utf-8').read()
a=src.index(" // ---- фонтан торговой площади: те же каменные блоки, что у стен и домов ----");b=src.index(" // фонари\n const CELLB={}",a);src=src[:a]+src[b:]
a=src.index(" // ---- рынок: прилавки с полосатыми навесами вокруг фонтана ----");b=src.index(" // ---- знамёна на стенах ----",a);src=src[:a]+open('/tmp/qa/town/src43/market.js',encoding='utf-8').read()+src[b:]
open(sys.argv[2],'w',encoding='utf-8').write(src)
