# версия 48, часть 3: звери двора и питомец-медведь в стиле нового героя
import sys,os
f=sys.argv[1];s=open(f,encoding='utf-8').read();D=os.path.dirname(os.path.abspath(__file__))
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
a=s.index("// глаз с бликом на передней стенке головы\nconst EYE=");b=s.index("// готовые тела вида хранится одно" if "// готовые тела вида хранится одно" in s else "// готовое тело вида хранится одно",a)
s=s[:a]+open(os.path.join(D,'beast.js'),encoding='utf-8').read().rstrip()+"\n"+s[b:]
# длина ноги: у детёныша своя, шаг подогнан под неё
rep("boar:{v:.7,st:.32,","boar:{v:.7,st:.333,");rep("sheep:{v:.6,st:.38,","sheep:{v:.6,st:.375,")
rep("u.ph+=u.sp*dt*PI/(2*q.st*sc*Math.sin(q.am));","u.ph+=u.sp*dt*PI/(2*(u.st||q.st)*sc*Math.sin(q.am));")
# когда зверь щиплет траву, опускается и шея, а не только голова
rep("u.go=a.rotation.y;u.tm=rnd(0,9);u.rf=rnd(4,12)}","u.go=a.rotation.y;u.tm=rnd(0,9);u.rf=rnd(4,12);u.nk=0;u.h0=u.hd.position.y}")
rep("u.hd.rotation.x=u.hx;u.hd.rotation.y=u.hy;\n u.bd.rotation.x+=(bx","u.hd.rotation.x=u.hx;u.hd.rotation.y=u.hy;u.nk+=((eat&&!hun?1:0)-u.nk)*e*.8;u.hd.position.y=u.h0-u.nk*(q.nd||0);\n u.bd.rotation.x+=(bx")
rep("hg:.98,r:.95,h:1.85}","hg:.98,r:.95,h:1.85,nd:.25}");rep("hg:.82,r:.72,h:1.5}","hg:.82,r:.72,h:1.5,nd:.17}");rep("am:.55,hg:.5,r:.74,h:1.4}","am:.55,hg:.5,r:.74,h:1.4,nd:.09}")
open(f if len(sys.argv)<3 else sys.argv[2],'w',encoding='utf-8').write(s);print('p3 ok',len(s))
