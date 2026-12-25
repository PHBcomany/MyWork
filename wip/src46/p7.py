# v46, часть 7: рядом с огнём камень не выгорает в одно пятно: свет нескольких огней складывается мягко
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rep("const D=LTX.image.data;for(let i=0,n=M*M;i<n;i++){for(let j=0;j<3;j++)D[i*4+j]=Math.min(255,L[i*3+j]*85);","const D=LTX.image.data;for(let i=0,n=M*M;i<n;i++){const m=Math.max(L[i*3],L[i*3+1],L[i*3+2]),t=m>.95?(.95+.75*(1-Math.exp((.95-m)/.75)))/m*85:85;for(let j=0;j<3;j++)D[i*4+j]=Math.min(255,L[i*3+j]*t);")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p7 ok',len(s.encode()))
