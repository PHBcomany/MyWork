# tune53.py <повторов> <раундов> [ум] [файл] : подбирает силу и прочность классов боями один на один
import json,math,os,subprocess,sys,time
IDS=['warrior','paladin','mage','priest','hunter','bard','rogue','druid']
it=int(sys.argv[1]); rounds=sys.argv[2]; sk=sys.argv[3] if len(sys.argv)>3 else '.7'; F=sys.argv[4] if len(sys.argv)>4 else '/tmp/qa/w53/ct.json'
ct=json.load(open(F)) if os.path.exists(F) else {k:[1,1] for k in IDS}
t0=time.time()
for n in range(it):
    env=dict(os.environ,CT=json.dumps(ct)); ps=[]
    # каждая пара один раз: классы первого поделены между тремя браузерами
    for a,b in (('0,3','1,2,4,5,6,7,0,3'),('1,4','2,3,5,6,7,0,1,4'),('2,5,6,7','0,1,3,4,5,6,7,2')):
        ps.append(subprocess.Popen(['node','sim53.js',(sys.argv[5] if len(sys.argv)>5 else 'now53.html'),a,rounds,sk,'1'],cwd='/tmp/qa/town',env=env,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True))
    W=[0]*8; K=[0]*8; D=[0]*8; M={}
    for p in ps:
        out=p.communicate()[0]
        for l in out.split('\n'):
            if l.startswith('#'):
                for a,b,x,y,d in json.loads(l[1:]):
                    W[a]+=x; W[b]+=y; K[a]+=x+y; K[b]+=x+y; D[a]+=d; D[b]+=d; M[(a,b)]=(x,y)
            elif 'СБОЙ' in l or 'ОШИБКА' in l: print(l)
    w=[W[i]/max(1,K[i]) for i in range(8)]
    print('%d (%.0f с)'%(n+1,time.time()-t0),' '.join('%s %d%%'%(IDS[i][:4],round(w[i]*100)) for i in range(8)),'средний бой %.0f с'%(sum(D)/sum(1 for _ in M)/2 if M else 0),flush=True)
    if n<it-1 or it==1 and False:
        for i,k in enumerate(IDS):
            q=math.exp(-(w[i]-.5)*(.2 if n<2 else .12)); ct[k]=[round(max(.6,min(1.6,ct[k][0]*q)),3),round(max(.6,min(1.6,ct[k][1]*q)),3)]
        json.dump(ct,open(F,'w'))
print(json.dumps(ct))
