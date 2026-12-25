# версия 49, часть 5: Дед Мороз, Снегурочка, праздничные дела
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
D='/tmp/qa/town/src49/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
rep("const folk=id=>{const q=FKP[id]",open(D+'frost.js',encoding='utf-8').read()+"const folk=id=>{const q=FKP[id]")
rep("const LOOKX={cape:","const LOOKX={ny:[[0xc8323a,0x7a1a24],[0x2c62ba,0x1c3a78],[0x2f8a4e,0x1a5430]],cape:")
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p5 ok',len(s))
