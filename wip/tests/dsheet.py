import sys
from PIL import Image
import numpy as np
pre,out,names,cols=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]) if len(sys.argv)>4 else 2
ims=[]
for f in names:
    im=Image.open(f'{pre}_{f}.png').convert('RGB');a=np.asarray(im).astype(float).mean(2);print(f,'mean',round(a.mean(),1),'median',round(float(np.median(a)),1),'p95',round(float(np.percentile(a,95)),1));ims.append(im)
w,h=ims[0].size;r=(len(ims)+cols-1)//cols;o=Image.new('RGB',(cols*(w+6),r*(h+6)),(255,255,255))
for k,i in enumerate(ims): o.paste(i,(k%cols*(w+6),k//cols*(h+6)))
o.save(out)
