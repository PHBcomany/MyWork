# plusx.py файл.json : только точные плюсы из отчёта plus46.js
import json,sys,collections
r=json.load(open(sys.argv[1]));ex=collections.defaultdict(list)
def isplus(p):
    g=p.split('/');h=len(g);w=len(g[0])
    for aw in range(1,w):
        if (w-aw)%2: continue
        xs=(w-aw)//2
        if xs<1: continue
        for ah in range(1,h):
            for ys in range(1,h-ah):
                if all((g[i][j]=='#')==((xs<=j<xs+aw) or (ys<=i<ys+ah)) for i in range(h) for j in range(w)): return True
    return False
for k,best,c,d,at,n in r['list']:
    tg,part,dr,pic=k.split('|')
    if isplus(pic) and dr!='z-': ex[part].append((dr,d,at,pic,c))
for k,v in ex.items(): print(k,len(v),v[:7])
