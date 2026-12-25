# трофеи: палитра, заливка внутри, сжатие в строку. tropenc.py <trop.json> <куда.js> [цветов]
import json,sys,numpy as np
src,out=sys.argv[1:3];NC=int(sys.argv[3]) if len(sys.argv)>3 else 14
A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
R=json.load(open(src));res=[];tot=0
def kmeans(c,k,seed=1):
    rng=np.random.RandomState(seed);k=min(k,len(np.unique(c.round(3),axis=0)))
    m=c[rng.choice(len(c),1)].astype(float)
    while len(m)<k:
        d=((c[:,None]-m[None])**2).sum(2).min(1);m=np.vstack([m,c[rng.choice(len(c),p=d/d.sum())]]) if d.sum()>0 else np.vstack([m,c[:1]])
    for _ in range(30):
        l=((c[:,None]-m[None])**2).sum(2).argmin(1)
        for j in range(len(m)):
            if (l==j).any():m[j]=c[l==j].mean(0)
    return m,((c[:,None]-m[None])**2).sum(2).argmin(1)
for r in R:
    c=np.array(r['cells'],float);xyz=c[:,:3].astype(int);lo=xyz.min(0);xyz=xyz-lo;hi=xyz.max(0)+1
    col=c[:,3:6].clip(0,1);gl=c[:,6]>0
    pal=[];lab=np.zeros(len(c),int)
    m,l=kmeans(col[~gl],NC);order=np.argsort(-np.bincount(l,minlength=len(m)));inv=np.argsort(order);m=m[order];l=inv[l]
    lab[~gl]=l+1;pal+= [('%02x%02x%02x'%tuple(int(round(v*255)) for v in q)) for q in m];n0=len(pal)
    if gl.any():
        m2,l2=kmeans(col[gl],4);lab[gl]=l2+1+n0;pal+=[('%02x%02x%02x'%tuple(int(round(v*255)) for v in q)) for q in m2]
    G=np.zeros(hi,int);G[xyz[:,0],xyz[:,1],xyz[:,2]]=lab
    # заливка: пустоты, куда снаружи не попасть
    out_=np.zeros(np.array(G.shape)+2,bool);S=np.pad(G>0,1);st=[(0,0,0)];out_[0,0,0]=1
    while st:
        x,y,z=st.pop()
        for a,b,d in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)):
            q=(x+a,y+b,z+d)
            if min(q)<0 or any(q[i]>=S.shape[i] for i in range(3)) or out_[q] or S[q]:continue
            out_[q]=1;st.append(q)
    ins=~out_[1:-1,1:-1,1:-1]&(G==0)
    # одинокие щели на поверхности закрываем
    s=[];W,H,D=G.shape;runs=0
    for y in range(H):
        for z in range(D):
            row=G[:,y,z].copy();last=0
            for x in range(W):
                if ins[x,y,z]:row[x]=last if last else -1
                last=row[x]
            for x in range(W-1,-1,-1):
                if row[x]==-1:row[x]=row[x+1] if x+1<W and row[x+1]>0 else 1
            # строка: пары цвет, длина; хвост пустоты не пишем, конец строки точка
            x=0;t='';e=W
            while e>0 and row[e-1]==0:e-=1
            while x<e:
                n=x
                while n<e and row[n]==row[x]:n+=1
                k=n-x
                t+=A[row[x]]*k if k<2 else (A[row[x]]+'!'[0]+A[k] if k>2 else A[row[x]]*2)
                x=n;runs+=1
            s.append(t)
    # одинаковые строки подряд
    body='.'.join(s)
    import re
    body=re.sub(r'\.{3,63}',lambda q:'~'+A[len(q.group())] if len(q.group())<64 else q.group(),body)
    tot+=len(body)+7*len(pal);res.append([int(W),int(H),int(D),n0,pal,body]);print(r['n'],G.shape,'цветов',len(pal),'светится',int(gl.sum()),'строка',len(body),'отрезков',runs)
print('всего',tot)
open(out,'w').write('const TRPD='+json.dumps([[a,b,c,n,' '.join(p),s] for a,b,c,n,p,s in res],separators=(',',':'))+';\n')
