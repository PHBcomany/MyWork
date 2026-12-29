# версия 50, часть 1: разбиваемые предметы подземелий, модели
import sys,os
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
j=open(D+'/brkprop.js',encoding='utf-8').read()
a="for(const[k,q]of Object.entries({stal:.4,rock:.52,"
i=s.index(a);i=s.index('\n',i)+1;assert s.count(a)==1
s=s[:i]+j+s[i:]
open(sys.argv[2],'w',encoding='utf-8').write(s)
