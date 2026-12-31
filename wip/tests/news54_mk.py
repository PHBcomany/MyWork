from PIL import Image
import numpy as np, colorsys
from collections import deque
N='/tmp/qa/w54u/news/'
i=Image.open('/tmp/qa/w54u/pet/all.png').convert('RGB'); a=np.asarray(i).astype(float); H,W=a.shape[:2]
r,g,b=a[...,0],a[...,1],a[...,2]; mx=a.max(2); mn=a.min(2); d=np.maximum(mx-mn,1)
hue=np.where(mx==g,60*(b-r)/d+120,np.where(mx==r,60*((g-b)/d%6),60*(r-g)/d+240)); sat=d/np.maximum(mx,1)
green=(hue>62)&(hue<112)&(sat>.3)&(mx>60)
# только то, что связано с краем клетки: ошейники и глаза не трогаем
seen=np.zeros((H,W),bool); q=deque()
for cy in range(0,H,220):
    for cx in range(0,W,220):
        for k in range(220):
            for y,x in ((cy,cx+k),(cy+219,cx+k),(cy+k,cx),(cy+k,cx+219)):
                if y<H and x<W and green[y,x] and not seen[y,x]: seen[y,x]=True; q.append((y,x))
while q:
    y,x=q.popleft()
    for Y,X in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
        if 0<=Y<H and 0<=X<W and green[Y,X] and not seen[Y,X]: seen[Y,X]=True; q.append((Y,X))
base=np.median(mx[seen]); k=np.clip(mx/base,.25,1.1)[...,None]; o=np.where(seen[...,None],np.array([74,62,108])*k,a)
i=Image.fromarray(o.clip(0,255).astype('uint8')); C=220; out=Image.new('RGB',(C*10,C*3))
for kind in range(6):
    s=i.crop((0,kind*C,C*5,kind*C+C)); out.paste(s,((kind%2)*C*5,(kind//2)*C))
out.save(N+'coats.png'); print(out.size)
Image.open(N+'t/tal_2_1280.png').crop((110,24,2450,1130)).save(N+'tal.png')
Image.open(N+'p/win5.png').crop((370,110,2200,1330)).save(N+'petwin.png')
