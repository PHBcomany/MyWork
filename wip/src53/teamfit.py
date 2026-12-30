# teamfit.py <файлы...> : вклад каждого класса в победу команды (логистическая регрессия)
import sys,json,math
N=['воин','паладин','маг','жрец','охотник','бафер','ассасин','друид']; L=[]
for f in sys.argv[1:]:
    for l in open(f,encoding='utf-8'):
        if l.startswith('#'): L.append(json.loads(l[1:]))
L=[q for q in L if q['w']>=0]; X=[]; Y=[]
for q in L:
    v=[0]*8
    for c in q['A']: v[c]+=1
    for c in q['B']: v[c]-=1
    X.append(v+[1]); Y.append(1 if q['w']==0 else 0)
w=[0]*9; lam=1.0
for it in range(4000):
    g=[0]*9
    for x,y in zip(X,Y):
        p=1/(1+math.exp(-sum(a*b for a,b in zip(w,x)))); 
        for i in range(9): g[i]+=(y-p)*x[i]
    for i in range(9): w[i]+=.3*(g[i]-lam*(w[i] if i<8 else 0))/len(X)
print('боёв',len(L),'слева побед',sum(Y),'средняя длина %.0f'%(sum(q['t'] for q in L)/len(L)),'дольше 100 с:',sum(q['t']>100 for q in L))
m=sum(w[:8])/8
for i in range(8):
    n=sum(abs(x[i]) for x in X); print('%-8s вклад %+.2f  (шанс с одним таким против среднего %d%%)'%(N[i],w[i]-m,round(100/(1+math.exp(-(w[i]-m))))),end='\n')
print('сторона %+.2f'%w[8])
