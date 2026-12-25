# картинки камня подземелий: сияние за спиной стража вместо пустой темноты, сжатие. Ответ: src47/gpic.js
from PIL import Image,ImageFilter
import numpy as np,base64,io,sys
G=[(0x8a,0x5a,0xc8),(0x3a,0xc8,0xa8),(0x7a,0xc0,0xff),(0xff,0x7a,0x34),(0x6a,0xc8,0x8a),(0xa0,0x5a,0xff),(0xc8,0xb0,0x4a),(0x5a,0xc0,0xff)]
out=[];tot=0
for i in range(8):
    m=Image.open(f'/tmp/qa/v47/gate/g{i}.png').convert('RGB').resize((704,264),Image.LANCZOS)
    a=np.asarray(m).astype(np.float32);bg=a[2:6,2:60].mean((0,1));h,w=a.shape[:2]
    d=np.abs(a-bg).max(2);sky=np.clip(1-(d-3)/9,0,1)
    # пустота только сверху: тёмные щели в камне внизу не трогаем
    yy,xx=np.mgrid[0:h,0:w];sky*=np.clip((h*.66-yy)/(h*.12),0,1)
    r=np.hypot((xx-w*.665)/(w*.42),(yy-h*.36)/(h*.75));g=np.clip(1-r,0,1)**1.6
    lin=np.clip(1-(h*.5-yy)/(h*.62),0,1)*.16
    glow=(g*.62+lin)[...,None]*np.array(G[i],np.float32)
    a=a+sky[...,None]*glow
    # лёгкая яркость и мягкие края
    v=np.clip(1.08-.32*np.hypot((xx-w*.55)/(w*.62),(yy-h*.45)/(h*.9))**2,.55,1.08)
    a=np.clip(a*v[...,None]*1.06,0,255).astype(np.uint8)
    q=Image.fromarray(a);b=io.BytesIO();q.save(b,'WEBP',quality=int(sys.argv[1]) if len(sys.argv)>1 else 62,method=6);tot+=len(b.getvalue());out.append(base64.b64encode(b.getvalue()).decode());q.save(f'/tmp/qa/v47/gate/p{i}.png')
open('/tmp/qa/town/src47/gpic.js','w').write('// картинки для камня подземелий: страж в своём логове, по одной на подземелье\nconst GPIC=['+','.join("'"+x+"'" for x in out)+'];\n')
print('всего байт',tot,'в тексте',sum(map(len,out)))
S=Image.new('RGB',(704*2,264*4))
for i in range(8):S.paste(Image.open(f'/tmp/qa/v47/gate/p{i}.png'),((i%2)*704,(i//2)*264))
S.save('/tmp/qa/v47/gate/all.png')
