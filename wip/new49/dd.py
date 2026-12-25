import sys
from PIL import Image,ImageChops
import numpy as np
o=[]
for n in sys.argv[1].split(','):
    a=Image.open(f'ca_{n}.png').convert('RGB');b=Image.open(f'cb_{n}.png').convert('RGB');d=np.asarray(ImageChops.difference(a,b)).max(2)
    m=(d>6).astype(np.uint8)
    # крупные пятна: по клеткам 40 на 40
    H,W=m.shape;c=[(int(m[y:y+40,x:x+40].sum()),x,y) for y in range(0,H,40) for x in range(0,W,40)];c.sort(reverse=True)
    print(n,c[:8]);k,x,y=c[0];q=(max(0,min(W-240,x-100)),max(0,min(H-160,y-60)));bx=(q[0],q[1],q[0]+240,q[1]+160)
    o.append((a.crop(bx),b.crop(bx),Image.fromarray(m*255).convert('RGB').crop(bx)))
g=Image.new('RGB',(240*3*2+20,164*len(o)))
g=Image.new('RGB',(732,164*len(o)))
for i,r in enumerate(o):
    for j,im in enumerate(r):g.paste(im,(j*244,i*164))
g.resize((g.width*3//2,g.height*3//2)).save('dd.png')
