# post.py <рисунок> <название.png|-> <итог.png> <ширина> <высота> [y названия] [сила свечения] : свечение ярких мест, виньетка, затемнение под названием, уменьшение
import sys
from PIL import Image, ImageFilter, ImageChops, ImageEnhance, ImageDraw
import numpy as np
a=sys.argv; im=Image.open(a[1]).convert('RGB'); W,H=int(a[4]),int(a[5]); ty=float(a[6]) if len(a)>6 else .80; gl=float(a[7]) if len(a)>7 else .55; co=float(a[8]) if len(a)>8 else 1.06; sa=float(a[9]) if len(a)>9 else 1.10
w,h=im.size; A=np.asarray(im).astype(np.float32)/255
lum=A.max(2); sat=lum-A.min(2); k=np.clip((lum-.72)/.28,0,1)*np.clip(.25+sat*1.6,0,1)
br=Image.fromarray((A*k[...,None]*255).astype(np.uint8)); S=w/1600
g=np.zeros_like(A)
for r,f in((8,.5),(22,.45),(60,.4)): g+=np.asarray(br.filter(ImageFilter.GaussianBlur(r*S))).astype(np.float32)/255*f
B=1-(1-A)*(1-np.clip(g*gl*1.6,0,1))
# чуть контраста и насыщенности
m=B.mean(2,keepdims=True); B=np.clip(m+(B-m)*sa,0,1); B=np.clip((B-.5)*co+.5,0,1)
# виньетка
yy,xx=np.mgrid[0:h,0:w]; d=np.sqrt(((xx-w/2)/(w*.62))**2+((yy-h*.46)/(h*.72))**2); v=1-np.clip(d-.62,0,1)*.75; B*=v[...,None]
if a[2]!='-':
    # тёмная подложка снизу
    t=np.clip((yy/h-(ty-.16))/.22,0,1); t=t*t*(3-2*t); B=B*(1-t[...,None]*.80)+np.array([.045,.022,.10])*(t[...,None]*.80)
o=Image.fromarray((np.clip(B,0,1)*255).astype(np.uint8)).convert('RGBA')
if a[2]!='-':
    T=Image.open(a[2]).convert('RGBA'); o.alpha_composite(T,((w-T.width)//2,int(h*ty-T.height/2)))
o.convert('RGB').resize((W,H),Image.LANCZOS).save(a[3]); print(a[3],W,H)
