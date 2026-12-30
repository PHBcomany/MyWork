# tuneteam.py <n> <повторов> <секунд> <файл ct> [страница] : подбирает силу классов в командных боях
import json,math,os,subprocess,sys,time
IDS=['warrior','paladin','mage','priest','hunter','bard','rogue','druid']
n,it,tl,F=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4]; page=sys.argv[5] if len(sys.argv)>5 else 'now53.html'; ct=json.load(open(F)); ALL=[]
def fit(L):
    X=[];Y=[]
    for q in L:
        v=[0]*8
        for c in q['A']: v[c]+=1
        for c in q['B']: v[c]-=1
        X.append(v); Y.append(1 if q['w']==0 else 0)
    w=[0]*8
    for _ in range(3000):
        g=[0]*8
        for x,y in zip(X,Y):
            p=1/(1+math.exp(-sum(a*b for a,b in zip(w,x))))
            for i in range(8): g[i]+=(y-p)*x[i]
        for i in range(8): w[i]+=.3*(g[i]-2*w[i])/len(X)
    m=sum(w)/8; return [a-m for a in w]
seed=int(time.time())%100000
for k in range(it):
    env=dict(os.environ,CT=json.dumps(ct),TL=tl); ps=[subprocess.Popen(['node','team53.js',page,n,'9999',str(seed+k*3+j)],cwd='/tmp/qa/town',env=env,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True) for j in range(int(os.environ.get('NP','3')))]
    L=[]
    for p in ps:
        for l in p.communicate()[0].split('\n'):
            if l.startswith('#'): L.append(json.loads(l[1:]))
            elif 'СБОЙ' in l or 'ОШИБКА' in l: print(l,flush=True)
    L=[q for q in L if q['w']>=0]; w=fit(L); lf=sum(q['w']==0 for q in L)
    print(k+1,len(L),'боёв, слева %d%%, %.0f с |'%(100*lf/len(L),sum(q['t'] for q in L)/len(L)),' '.join('%s %d%%'%(IDS[i][:4],round(100/(1+math.exp(-w[i])))) for i in range(8)),flush=True)
    r=(.07 if n=='2' else .09)/(1+k*.35)
    for i,c in enumerate(IDS): q=math.exp(-w[i]*r); ct[c]=[round(max(.6,min(1.7,ct[c][0]*q)),3),round(max(.6,min(1.7,ct[c][1]*q)),3)]
    json.dump(ct,open(F,'w'))
print(json.dumps(ct))
