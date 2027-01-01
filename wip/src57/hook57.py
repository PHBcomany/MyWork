# hook57.py <страница> : крючки проверки рекламы
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
for a, b in (("return{hop,show,st}})();", "return{hop,show,st}})();window.__ADV=ADV;"), ("try{ac=new A()}catch(e){return null}", "try{window.__ac=ac=new A()}catch(e){return null}")):
    assert s.count(a) == 1, a; s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
